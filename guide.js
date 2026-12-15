const clueButtons = [...document.querySelectorAll(".clue button")];

function expandClue(selected) {
  for (const button of clueButtons) {
    const expanded = button === selected;
    button.setAttribute("aria-expanded", String(expanded));
    button.closest(".clue").classList.toggle("active", expanded);
    document.getElementById(button.getAttribute("aria-controls")).hidden = !expanded;
  }
}

clueButtons.forEach((button, index) => {
  button.addEventListener("click", () => expandClue(button));
  button.addEventListener("keydown", (event) => {
    const last = clueButtons.length - 1;
    const offsets = {
      ArrowLeft: (index + last) % clueButtons.length,
      ArrowUp: (index + last) % clueButtons.length,
      ArrowRight: (index + 1) % clueButtons.length,
      ArrowDown: (index + 1) % clueButtons.length,
      Home: 0,
      End: last,
    };
    if (!Object.hasOwn(offsets, event.key)) return;
    event.preventDefault();
    clueButtons[offsets[event.key]].focus();
  });
});

const baseQuestions = t([
  {
    prompt: "車輛靠左行駛，招牌上同時看見「入口」和「ひらがな」。你會先猜哪裡？",
    options: ["日本", "南韓", "英國"],
    hint: "哪個選項的文字會把假名和漢字混著寫？",
    answer: 0,
    explanation: "「ひらがな」是日文假名，配合靠左行駛，日本是最合理的選項。",
  },
  {
    prompt: "車輛靠左行駛，路牌使用英文，許多車子是白色前牌、黃色後牌。你會先猜哪裡？",
    options: ["法國", "澳洲", "英國"],
    hint: "這三個地點裡，有兩個都靠左。再比較車牌。",
    answer: 2,
    explanation: "靠左行駛和英文同時適用於澳洲與英國。白色前牌、黃色後牌的組合更支持英國。",
  },
  {
    prompt: "你只看到草地和遠處的山，前方有個路口。下一步最值得做什麼？",
    options: ["地形像紐西蘭就直接下針", "去路口讀路標並觀察行車方向", "選地圖上最近的首都"],
    hint: "優先找能縮小國家範圍的新證據。",
    answer: 1,
    explanation: "許多地區有相似地形。指標上的地名與行車方向能幫你縮小候選範圍。",
  },
], [
  {
    prompt: "Cars drive on the left and signs contain both 入口 and ひらがな. Where would you guess?",
    options: ["Japan", "South Korea", "United Kingdom"],
    hint: "Which option mixes kana and kanji?",
    answer: 0,
    explanation: " The word ひらがな is written in Japanese kana. Combined with left-hand traffic, it points to Japan.",
  },
  {
    prompt: "Cars drive on the left, signs use English, and vehicles often have white front plates and yellow rear plates. Where would you guess?",
    options: ["France", "Australia", "United Kingdom"],
    hint: "Two of these countries drive on the left. Compare their plates.",
    answer: 2,
    explanation: " English and left-hand traffic fit both Australia and the UK. The white front and yellow rear plates point to the UK.",
  },
  {
    prompt: "You see grassland, distant mountains and a junction ahead. What would you do next?",
    options: ["Pin New Zealand based on the terrain", "Read signs and check the driving side at the junction", "Pick the nearest capital on the map"],
    hint: "Look for new evidence that can rule out countries.",
    answer: 1,
    explanation: " Many countries have similar terrain. Place names and the driving side help narrow the options.",
  },
]);

const questionBank = [...baseQuestions, ...extraStreetQuestions.map(([zh, en]) => {
  const [prompt, options, hint, explanation] = t(zh, en);
  return {prompt, options, hint, answer: 0, explanation: t("", " ") + explanation};
})];

function shuffle(items) {
  const order = [...items];
  for (let index = order.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  return order;
}

function readList(storage, key, accept, limit) {
  try {
    const store = window[storage];
    const raw = store.getItem(key);
    if (!raw || raw.length > 4096) return [];
    const value = JSON.parse(raw);
    return Array.isArray(value) ? [...new Set(value.filter(accept))].slice(0, limit) : [];
  } catch {
    return [];
  }
}

function writeList(storage, key, values) {
  try {
    window[storage].setItem(key, JSON.stringify(values));
  } catch {
    // The current page remains usable when browser storage is unavailable.
  }
}

function quizIndexIn(bank, index) {
  return Number.isInteger(index) && index >= 0 && index < bank.length;
}

function roundPicker(bank, storageKey, size = 3) {
  const key = `worldguessr:last-round:${storageKey}`;
  let previous = readList("sessionStorage", key, index => quizIndexIn(bank, index), size);
  return () => {
    const order = shuffle(bank.map((_, index) => index));
    previous = [...order.filter(index => !previous.includes(index)),
      ...order.filter(index => previous.includes(index))].slice(0, size);
    writeList("sessionStorage", key, previous);
    return previous.map(index => bank[index]);
  };
}

const drawStreetRound = roundPicker(questionBank, "street");
function shuffleAnswers(items) {
  return items.map(item => {
    const choices = shuffle(item.options);
    return {...item, bankIndex: questionBank.indexOf(item), options: choices, answer: choices.indexOf(item.options[item.answer])};
  });
}

const mistakesKey = "worldguessr:missed-questions:v1";
const mistakes = new Set(readList("localStorage", mistakesKey, index => quizIndexIn(questionBank, index), questionBank.length));
let questions = shuffleAnswers(drawStreetRound());
let reviewing = false;
let quizStarted = false;

const question = document.querySelector("#question");
const options = document.querySelector("#options");
const feedback = document.querySelector("#feedback");
const next = document.querySelector("#next");
const quizIndex = document.querySelector("#quiz-index");
const hint = document.querySelector("#hint");
const hintText = document.querySelector("#hint-text");
const review = document.querySelector("#review-mistakes");
const progress = document.querySelector("#quiz-progress");

function setHint(expanded) {
  hint.setAttribute("aria-expanded", String(expanded));
  hint.textContent = expanded ? t("收起提示", "Hide hint") : t("給我提示", "Show hint");
  hintText.hidden = !expanded;
}

hint.addEventListener("click", () => setHint(hintText.hidden));
let round = 0;
let score = 0;

function updateReviewButton() {
  review.hidden = !mistakes.size || (quizStarted && round < questions.length);
  review.textContent = t(`複習錯題（${mistakes.size}）`, `Review missed questions (${mistakes.size})`);
}

function startQuiz(items, isReview = false) {
  quizStarted = false;
  reviewing = isReview;
  round = 0;
  score = 0;
  questions = shuffleAnswers(items);
  showRound();
  question.focus();
}

review.addEventListener("click", () => {
  if (!mistakes.size) return;
  const pool = shuffle([...mistakes]).slice(0, 3).map(index => questionBank[index]);
  startQuiz(pool, true);
});

function showRound() {
  const item = questions[round];
  quizIndex.textContent = reviewing
    ? t(`錯題複習 · ${round + 1}／${questions.length}`, `Review · ${round + 1} of ${questions.length}`)
    : t(`第 ${round + 1} 題，共 ${questions.length} 題`, `Question ${round + 1} of ${questions.length}`);
  progress.max = questions.length;
  progress.value = round;
  updateReviewButton();
  question.textContent = item.prompt;
  hint.hidden = false;
  hintText.textContent = item.hint;
  setHint(false);
  feedback.textContent = "";
  next.hidden = true;
  options.replaceChildren();

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => {
      const correct = index === item.answer;
      quizStarted = true;
      if (correct) {
        score++;
        mistakes.delete(item.bankIndex);
      } else {
        mistakes.add(item.bankIndex);
      }
      writeList("localStorage", mistakesKey, [...mistakes]);
      progress.value = round + 1;
      updateReviewButton();
      hint.hidden = true;
      setHint(false);
      options.children[item.answer].classList.add("correct");
      if (!correct) button.classList.add("incorrect");
      for (const choice of options.children) choice.disabled = true;
      feedback.textContent = `${correct ? t("答對了！", "Correct!") : t(`答案是「${item.options[item.answer]}」。`, `The answer is ${item.options[item.answer]}.`)}${item.explanation}`;
      next.textContent = round === questions.length - 1 ? t("查看成績 →", "See score →") : t("下一題 →", "Next question →");
      next.hidden = false;
      next.focus();
    });
    options.append(button);
  });
}

next.addEventListener("click", () => {
  if (round === questions.length) {
    startQuiz(drawStreetRound());
    return;
  } else if (++round === questions.length) {
    quizIndex.textContent = t("練習完成", "Quiz complete");
    question.textContent = t(`答對 ${score}／${questions.length} 題`, `${score} of ${questions.length} correct`);
    options.replaceChildren();
    feedback.textContent = "";
    next.textContent = t("再練一次 ↻", "Try again ↻");
    updateReviewButton();
  } else {
    showRound();
  }
  question.focus();
});

showRound();

const search = document.querySelector("#country-search");
const regionButtons = [...document.querySelectorAll(".filters button")];
const more = document.querySelector("#more-countries");
const countryList = document.querySelector("#country-list");
const viewButtons = [...document.querySelectorAll("[data-atlas-view]")];
const recentKey = "worldguessr:recent-guides";
const knownCodes = new Set(countries.map(country => country.code));
let recentCountries = readList("localStorage", recentKey, code => knownCodes.has(code), 12);
let atlasView = "all";

function recordCountry(code) {
  if (recentCountries[0] === code) return;
  recentCountries = [code, ...recentCountries.filter(entry => entry !== code)].slice(0, 12);
  writeList("localStorage", recentKey, recentCountries);
}
const searchAliases = {
  "黃色車牌": "黃牌",
  "白牌": "白色車牌",
  "黃色短牌": "黃牌",
  "後牌黃色": "黃牌",
  "黃後牌": "黃牌",
  "黃牌": "黃色車牌",
};

function clueList(clues) {
  return clues.length
    ? makeElement("ul", null, ...clues.map(clue => makeElement("li", null, clue)))
    : makeElement("p", null, t("本站尚未收錄這類例子。", "No examples have been added for this category."));
}

const regionGroups = Object.keys(regionNames).map(key =>
  countries.filter(country => country.region === key).sort((a, b) => Number(b.featured) - Number(a.featured)));
const largestGroup = Math.max(...regionGroups.map(group => group.length));
const catalog = Array.from({length: largestGroup}, (_, index) =>
  regionGroups.flatMap(group => group[index] ? [group[index]] : [])).flat()
  .sort((a, b) => Number(b.featured) - Number(a.featured));

const countryCards = catalog.map(country => {
  const card = document.createElement("details");
  card.className = "country-card";
  card.id = `country-${country.code.toLowerCase()}`;
  function describeAxes(indices) {
    return indices.filter(index => country.clues[index].length).flatMap(index => [
      makeElement("dt", null, clueAxes[index]),
      makeElement("dd", null, clueList(country.clues[index])),
    ]);
  }
  const firstAxes = [0, 1, 2];
  const otherAxes = [3, 4, 5];
  const first = firstAxes.some(index => country.clues[index].length) ? firstAxes : otherAxes;
  const other = otherAxes.some(index => country.clues[index].length) ? otherAxes : firstAxes;
  const relatedLinks = relatedGuideLessons(country.code).map(([slug, level, , , zh, en]) =>
    makeElement("li", null,
      makeElement("a", {href: `#lesson-${slug}`}, t(zh, en)[0]),
      makeElement("small", null, t(...guideLevels[level].label))
    )
  );
  const tabs = Object.entries(guideLevels).map(([level, info]) =>
    makeElement("button", {
      type: "button", "data-country-level": level,
      "aria-pressed": level === "basics", "aria-controls": `${card.id}-${level}`,
    }, t(...info.label))
  );
  const panels = Object.keys(guideLevels).map(level => {
    const panel = makeElement("section", {id: `${card.id}-${level}`, "data-country-panel": level});
    panel.hidden = level !== "basics";
    return panel;
  });
  const [basicPanel, comparePanel, regionalPanel] = panels;
  basicPanel.append(
    makeElement("h3", {class: "country-layer-title"}, t("快速辨識", "First clues")),
    makeElement("dl", null, ...describeAxes(first))
  );
  comparePanel.append(
    makeElement("h3", {class: "country-layer-title"}, t("交叉驗證", "Cross-check the clues")),
    makeElement("p", {class: "section-note country-level-note"}, t("先用文字或行車方向縮小範圍，再挑一個不同類型的線索確認。", "Narrow the possibilities with writing or the driving side, then confirm with a different kind of clue.")),
    makeElement("dl", null, ...describeAxes(other))
  );
  if (relatedLinks.length) {
    comparePanel.append(makeElement("div", {class: "country-lesson-links"},
      makeElement("h3", {class: "country-layer-title"}, t("延伸判讀", "Go deeper")),
      makeElement("ul", null, ...relatedLinks)
    ));
  }
  regionalPanel.className = "regional-guide";
  const compare = makeElement("button", {class: "button secondary", type: "button", "data-compare-country": ""},
    t("設為比較國家 A", "Set as country A")
  );
  const sourceLinks = [
    country.slug === "united-states" ? makeElement("a", {href: "#us-regions"}, t("美東／美西分辨 ↗", "East vs. West ↗")) : null,
    sourceAnchor(country.source, t("官方資料 ↗", "Official reference ↗")),
  ].filter(Boolean);
  const sources = sourceLinks.length ? makeElement("div", {class: "country-sources"}, ...sourceLinks) : null;
  card.append(
    makeElement("summary", null,
      makeElement("span", {class: "flag", "aria-hidden": true}, country.flag),
      makeElement("span", {class: "country-name"},
        makeElement("strong", null, country.name),
        makeElement("small", null, `${t(country.english, country.code)} · ${regionNames[country.region]}`)
      ),
      makeElement("span", {class: "country-toggle", "aria-hidden": true})
    ),
    makeElement("div", {class: "country-detail"},
      makeElement("div", {class: "country-levels", role: "group", "aria-label": t("國家攻略層級", "Country guide level")}, ...tabs),
      ...panels,
      makeElement("div", {class: "country-actions"}, compare, sources)
    )
  );
  let regionalLoaded = false;
  tabs.forEach(tab => tab.addEventListener("click", () => {
    const level = tab.dataset.countryLevel;
    tabs.forEach(button => button.setAttribute("aria-pressed", String(button === tab)));
    panels.forEach(panel => { panel.hidden = panel.dataset.countryPanel !== level; });
    if (level === "locate" && !regionalLoaded) {
      renderRegionalGuide(regionalPanel, country);
      regionalLoaded = true;
    }
  }));
  compare.addEventListener("click", () => {
    selectCountryA(country.slug);
    window.location.hash = "compare";
  });
  card.addEventListener("toggle", () => {
    if (card.open) recordCountry(country.code);
  });
  return card;
});
countryList.append(...countryCards);

const searchableCountries = catalog.map(country => {
  const terms = [country.alternateName, country.english, regionNames[country.region], ...country.clues.flat()];
  if (country.southeast) terms.push("東南亞", "Southeast Asia");
  const text = terms.join(" ").toLowerCase();
  const aliases = Object.entries(searchAliases).filter(([term]) => text.includes(term)).map(([, alias]) => alias);
  if (aliases.includes("黃牌")) aliases.push("黃色車牌");
  if (country.slug === "south-korea") aliases.push("韓國");
  if (country.slug === "ghana") aliases.push("加納");
  if (country.code === "TW") aliases.push("台灣");
  return [text, ...aliases].join(" ");
});

function matchesRegion(country, key) {
  if (key === "southeast") return country.southeast;
  return key === "all" || country.region === key;
}

let region = "all";
const countryPageSize = 12;
const catalogIndices = catalog.map((_, index) => index);
const catalogIndex = new Map(catalog.map((country, index) => [country.code, index]));
let displayLimit = countryPageSize;
let renderedOrder = "all";

function filterCountries() {
  const query = search.value.slice(0, search.maxLength).trim();
  const terms = query.toLowerCase().split(/\s+/);
  const codeQuery = /^[A-Z]{2}$/.test(query) ? query : "";
  const order = atlasView === "recent" ? recentCountries.map(code => catalogIndex.get(code)) : catalogIndices;
  const orderKey = atlasView === "recent" ? recentCountries.join(",") : "all";
  if (renderedOrder !== orderKey) {
    countryList.append(...order.map(index => countryCards[index]));
    renderedOrder = orderKey;
  }
  const matches = order.filter(index => {
    const entry = catalog[index];
    return matchesRegion(entry, region)
      && (codeQuery ? entry.code === codeQuery : terms.every(term => searchableCountries[index].includes(term)));
  });
  const visible = new Set(matches.slice(0, displayLimit));
  const firstNewCard = matches.slice(0, displayLimit).map(index => countryCards[index]).find(card => card.hidden);
  countryCards.forEach((card, index) => { card.hidden = !visible.has(index); });

  const count = matches.length;
  let emptyText = t("找不到符合的攻略。試試其他關鍵字或切換到「全部」。", "No matching guides. Try a different search or select All.");
  if (atlasView === "recent" && !recentCountries.length) {
    emptyText = t("開過的攻略會出現在這裡。", "Guides you open will appear here.");
  }
  document.querySelector("#atlas-count").textContent = count
    ? t(`找到 ${count} 筆攻略${visible.size < count ? `，目前顯示 ${visible.size} 筆` : ""}`, `${count} ${count === 1 ? "entry" : "entries"} found${visible.size < count ? `, showing ${visible.size}` : ""}`)
    : emptyText;
  more.hidden = visible.size >= count;
  more.textContent = t(`再顯示 ${Math.min(countryPageSize, count - visible.size)} 筆 ↓`, `Show ${Math.min(countryPageSize, count - visible.size)} more ↓`);
  return firstNewCard;
}
function resetCatalogPage() {
  displayLimit = countryPageSize;
  filterCountries();
}
function selectAtlasView(view) {
  atlasView = view;
  region = "all";
  search.value = "";
  viewButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.atlasView === view)));
  regionButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.region === "all")));
}

viewButtons.forEach(button => button.addEventListener("click", () => {
  if (atlasView !== button.dataset.atlasView) selectAtlasView(button.dataset.atlasView);
  resetCatalogPage();
}));
search.addEventListener("input", resetCatalogPage);
regionButtons.forEach(button => {
  const key = button.dataset.region;
  const count = countries.filter(country => matchesRegion(country, key)).length;
  const tally = document.createElement("span");
  tally.className = "filter-count";
  tally.textContent = String(count);
  button.append(tally);
  button.addEventListener("click", () => {
    region = key;
    displayLimit = countryPageSize;
    regionButtons.forEach(filter => filter.setAttribute("aria-pressed", String(filter === button)));
    filterCountries();
  });
});
more.addEventListener("click", () => {
  displayLimit += countryPageSize;
  filterCountries()?.querySelector("summary").focus();
});
filterCountries();

let activeCountryCard = null;

function showCountryGuide(hash) {
  const fragment = /^#country-([a-z]{2})(?:-(basics|compare|locate))?$/.exec(hash);
  const code = fragment?.[1].toUpperCase();
  const nextCard = countryCards[catalogIndex.get(code)] ?? null;
  if (activeCountryCard && activeCountryCard !== nextCard) {
    activeCountryCard.open = false;
    activeCountryCard.removeAttribute("data-guide-page");
    filterCountries();
  }
  activeCountryCard = nextCard;
  if (!nextCard) return null;
  countryCards.forEach(card => { card.hidden = card !== nextCard; });
  nextCard.dataset.guidePage = "";
  nextCard.open = true;
  recordCountry(code);
  if (fragment[2]) nextCard.querySelector(`[data-country-level="${fragment[2]}"]`)?.click();
  return nextCard;
}

countryList.addEventListener("click", event => {
  const summary = event.target.closest(".country-card > summary");
  if (!summary || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  if (!activeCountryCard) window.location.hash = summary.parentElement.id;
});

const selectA = document.querySelector("#compare-a");
const selectB = document.querySelector("#compare-b");
const radar = document.querySelector("#radar-chart");
const axisButtons = document.querySelector("#axis-buttons");
const axisResult = document.querySelector("#axis-result");
const table = document.querySelector("#compare-table");
const presets = [...document.querySelectorAll("[data-compare-pair]")];
const countriesBySlug = new Map(countries.map(country => [country.slug, country]));
for (const select of [selectA, selectB]) {
  for (const [key, label] of Object.entries(regionNames)) {
    const options = countries.filter(country => country.region === key).map(country =>
      makeElement("option", {value: country.slug}, `${country.flag} ${t(`${country.name} · ${country.english}`, country.name)}`)
    );
    if (options.length) select.append(makeElement("optgroup", {label}, ...options));
  }
}
selectA.value = "japan";
selectB.value = "south-korea";
let selectedAxis = 0;

function axisPoint(index, radius) {
  const angle = (index * Math.PI) / 3 - Math.PI / 2;
  return [190 + Math.cos(angle) * radius, 160 + Math.sin(angle) * radius];
}

function polygon(radii) {
  return radii.map((radius, index) => axisPoint(index, radius).map(coord => coord.toFixed(1)).join(",")).join(" ");
}

function radarElement(tag, attributes, ...children) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, String(value));
  element.append(...children);
  return element;
}

function drawRadar(first, second) {
  const radius = 113;
  const maximum = 3;
  function shape(country, series) {
    const radii = country.clues.map(clues => radius * clues.length / maximum);
    const dots = radii.map((length, index) => {
      const [x, y] = axisPoint(index, length);
      return series === "series-a"
        ? radarElement("circle", {cx: x, cy: y, r: 5})
        : radarElement("rect", {x: x - 3, y: y - 3, width: 6, height: 6});
    });
    return radarElement("g", {class: series}, radarElement("polygon", {points: polygon(radii)}), ...dots);
  }
  const grid = [1, 2, 3].map(level => {
    const length = radius * level / maximum;
    return radarElement("polygon", {class: "radar-ring", points: polygon(clueAxes.map(() => length))});
  });
  const spokes = clueAxes.flatMap((axis, index) => {
    const [x, y] = axisPoint(index, radius);
    const [textX, textY] = axisPoint(index, radius + 26);
    return [
      radarElement("line", {class: "radar-spoke", x1: 190, y1: 160, x2: x, y2: y}),
      radarElement("text", {class: "radar-label", x: textX, y: textY, "text-anchor": "middle", "dominant-baseline": "middle"}, axis),
    ];
  });
  const summary = country => `${country.name} ${country.clues.map((clues, index) => `${clueAxes[index]} ${clues.length}`).join(t("、", ", "))}`;
  radar.setAttribute("aria-label", `${summary(first)}${t("；", "; ")}${summary(second)}`);
  radar.replaceChildren(...grid, ...spokes, shape(first, "series-a"), shape(second, "series-b"));
}

function updateAxisDetails() {
  const first = countriesBySlug.get(selectA.value);
  const second = countriesBySlug.get(selectB.value);
  if (!first || !second) return;
  [...axisButtons.children].forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === selectedAxis));
  });
  const panel = (country, series) => {
    const clues = country.clues[selectedAxis];
    const source = sourceAnchor(country.source, t("官方資料 ↗", "Official reference ↗"));
    return makeElement("section", {class: "axis-result-card"},
      makeElement("h3", null,
        makeElement("span", {class: `legend ${series.toLowerCase()}`, "aria-hidden": "true"}, series),
        ` ${country.name} `, makeElement("small", null, `${clues.length}${t(" 筆", "")}`)
      ),
      clueList(clues), source
    );
  };
  axisResult.replaceChildren(makeElement("div", {class: "axis-pair"}, panel(first, "A"), panel(second, "B")));
}

function updateComparison() {
  const first = countriesBySlug.get(selectA.value);
  const second = countriesBySlug.get(selectB.value);
  if (!first || !second || first === second) return;
  for (const option of selectA.options) option.disabled = option.value === second.slug;
  for (const option of selectB.options) option.disabled = option.value === first.slug;
  for (const preset of presets) {
    preset.setAttribute("aria-pressed", String(preset.dataset.comparePair === `${first.slug},${second.slug}`));
  }
  drawRadar(first, second);
  updateAxisDetails();
  const header = makeElement("tr", null, ...[t("線索", "Clues"), first.name, second.name].map(label =>
    makeElement("th", {scope: "col"}, label)
  ));
  const rows = clueAxes.map((axis, index) => makeElement("tr", null,
    makeElement("th", {scope: "row"}, axis),
    makeElement("td", null, clueList(first.clues[index])),
    makeElement("td", null, clueList(second.clues[index]))
  ));
  table.replaceChildren(makeElement("table", null, makeElement("thead", null, header), makeElement("tbody", null, ...rows)));
}

function selectCountryA(slug) {
  if (!countriesBySlug.has(slug)) return;
  if (slug === selectB.value) selectB.value = selectA.value;
  selectA.value = slug;
  updateComparison();
}

clueAxes.forEach((axis, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = axis;
  button.addEventListener("click", () => {
    selectedAxis = index;
    updateAxisDetails();
  });
  axisButtons.append(button);
});
presets.forEach(preset => preset.addEventListener("click", () => {
  const [first, second] = preset.dataset.comparePair.split(",");
  selectA.value = first;
  selectB.value = second;
  updateComparison();
}));
selectA.addEventListener("change", updateComparison);
selectB.addEventListener("change", updateComparison);
document.querySelector("#compare-swap").addEventListener("click", () => {
  selectCountryA(selectB.value);
});
updateComparison();

const usFeatures = t([
  ["地形", "阿巴拉契亞山區常見連綿的圓緩山稜，坡面多有森林覆蓋。沿大西洋及墨西哥灣也有低平沿海地區。", "落磯山脈與內華達山脈的一些區段可見較高山體和裸岩。西南部還可見乾燥的台地與峽谷。"],
  ["植被", "阿巴拉契亞可看到橡樹、山毛櫸等闊葉樹，秋季可留意沿山坡連續的變色樹冠。", "大盆地常有矮小的灰綠色鼠尾草。不過太平洋西北沿海也可能是茂密森林，樹多不能單獨判成美東。"],
  ["招牌", "Sheetz 可提示中大西洋和阿巴拉契亞部分地區。Hardee’s 也常見於中部與東部。", "Carl’s Jr. 常見於西海岸與西南部。猶他州與愛達荷州的一些城鎮常見「600 South」這類數字加方向的街名。"],
], [
  ["Terrain", "The Appalachians often have rounded ridges covered in forest. Low coastal plains also stretch along the Atlantic and Gulf coasts.", "The Rockies and Sierra Nevada include high peaks and bare rock. Dry mesas and canyons are common in parts of the Southwest."],
  ["Vegetation", "Look for broadleaf trees such as oak and beech in the Appalachians. In autumn, fall colors often spread across entire hillsides.", "The Great Basin has low, gray-green sagebrush. Coastal forests can also be dense in the Pacific Northwest, so tree cover alone does not point east."],
  ["Signs", "Sheetz can suggest the Mid-Atlantic or parts of Appalachia. Hardee’s is also common in the central and eastern US.", "Carl’s Jr. is common on the West Coast and in the Southwest. Some towns in Utah and Idaho use numbered street names such as 600 South."],
]);

const usTabs = document.querySelector("#us-tabs");
const usReading = document.querySelector("#us-reading");
function showUsFeature(selectedIndex) {
  const [label, east, west] = usFeatures[selectedIndex];
  [...usTabs.children].forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === selectedIndex));
  });
  usReading.replaceChildren(...[[t("美東", "East"), east], [t("美西", "West"), west]].map(([direction, description]) =>
    makeElement("article", null,
      makeElement("h4", null, `${direction} `, makeElement("small", null, label)),
      makeElement("p", null, description)
    )
  ));
}

usFeatures.forEach(([label], index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", () => showUsFeature(index));
  usTabs.append(button);
});
showUsFeature(0);

const baseUSQuestions = t([
  ["低矮山稜披著秋色闊葉林，附近又看見 Sheetz 加油站。先猜美東還是美西？", "east", "連綿林丘與 Sheetz 一起出現，較支持中大西洋或阿巴拉契亞一帶。"],
  ["開闊乾地長滿灰綠矮灌木，遠處有裸露山脊，路牌寫著 600 South。先猜哪邊？", "west", "灰綠鼠尾草的乾地景觀與數字加方向的街名，共同指向美西內陸。"],
  ["這裡有大片濃密森林，但已確認在太平洋沿岸。先猜哪邊？", "west", "美西也有森林。太平洋西北沿海的氣候濕潤，應優先使用已確認的海岸位置。"],
], [
  ["You see low ridges covered in autumn foliage and a nearby Sheetz gas station. East or West?", "east", "Forested ridges and Sheetz together point toward the Mid-Atlantic or Appalachia."],
  ["You see dry open ground, low gray-green shrubs, bare ridges and a sign that says 600 South. East or West?", "west", "The sagebrush landscape and numbered street both suggest the inland West."],
  ["The area is densely forested, but you have confirmed it is on the Pacific coast. East or West?", "west", "The Pacific Northwest is wet and can be heavily forested. The confirmed coastline is the stronger clue."],
]);
const usQuestionBank = [...baseUSQuestions, ...extraUSQuestions.map(([zh, en]) => t(zh, en))];
const drawUSRound = roundPicker(usQuestionBank, "us");
let usQuestions = drawUSRound();

const usQuestion = document.querySelector("#us-question");
const usFeedback = document.querySelector("#us-feedback");
const usNext = document.querySelector("#us-next");
const usAnswers = [...document.querySelectorAll("#us-options button[data-guess]")];
let usRound = 0;

function showUsQuestion() {
  usQuestion.textContent = usQuestions[usRound][0];
  usFeedback.textContent = "";
  usNext.hidden = true;
  usAnswers.forEach(button => { button.disabled = false; });
}
usAnswers.forEach(button => button.addEventListener("click", () => {
  const [, answer, explanation] = usQuestions[usRound];
  usFeedback.textContent = `${button.dataset.guess === answer ? t("答對了！", "Correct! ") : t("再看看線索。", "Take another look. ")}${explanation}`;
  usAnswers.forEach(choice => { choice.disabled = true; });
  usNext.textContent = usRound === usQuestions.length - 1 ? t("再練一次 ↻", "Try again ↻") : t("下一題 →", "Next question →");
  usNext.hidden = false;
  usNext.focus();
}));
usNext.addEventListener("click", () => {
  if (++usRound === usQuestions.length) {
    usRound = 0;
    usQuestions = drawUSRound();
  }
  showUsQuestion();
  usAnswers[0].focus();
});
showUsQuestion();
