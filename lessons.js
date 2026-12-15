"use strict";

// [slug, level, ISO codes, source URLs, Traditional Chinese, English]
// Each translation contains a title, practical method and a worked check.
const mapSenseiGuide = slug => `https://mapsensei.com/zh/${slug}/`;
const guideLevels = {
  basics: {label: ["入門", "Beginner"], goal: ["先把世界縮小到幾個候選。", "Narrow the world down to a few candidates."]},
  compare: {label: ["進階", "Intermediate"], goal: ["比對長得像的國家，找出能分勝負的線索。", "Separate look-alike countries with a clue that distinguishes them."]},
  locate: {label: ["區域定位", "Regional pinpointing"], goal: ["從猜對國家，進一步找出省分、道路或路口。", "Go from the right country to a province, road or junction."]},
};

const guideLessons = [
  [
    "moving-or-stationary", "basics", [], ["https://www.worldguessr.com/"],
    ["開局先決定要找什麼", "先轉一圈找兩種不同來源的線索。市區從路牌、店家地址和車流下手。鄉間先看路線、道路構造和地形。能移動時朝有路口或招牌的位置走，每走一步都要能換來新資訊。", "練習時先玩 Country Guesser，只記下最有效的一個線索。換到 Classic 再練找路號或城鎮，避免每回合都漫無目的移動。"],
    ["Decide what to look for first", "Pan once for two independent clues. In towns, start with signs, shop addresses and traffic. In rural rounds, start with markings, roadside objects and terrain. When moving is available, head toward a junction or sign likely to reveal new information.", "Start in Country Guesser and write down the one clue that mattered most. Use Classic to practise finding a route number or a town, then place a more precise pin."],
  ],
  [
    "driving-side", "basics", ["JP", "TW", "KR"], [mapSenseiGuide("japan"), mapSenseiGuide("taiwan"), mapSenseiGuide("south-korea")],
    ["確認行車方向", "看行駛中的車、地面車道箭頭或有方向的交通標誌。單一停車、單行道和出入口都可能誤導。沒有車流時，先用文字或標線保留兩三個候選。", "東亞街景若有漢字和假名，而且雙向車流靠左，優先看日本。若是繁體中文並有靠右車流，優先查臺灣。"],
    ["Confirm the driving side", "Check moving traffic, painted lane arrows or one-way signs. A parked car, a one-way street or a driveway can mislead you. If traffic is missing, use writing or markings to keep a short candidate list.", "In East Asia, kana alongside kanji plus left-hand traffic points to Japan. Traditional Chinese with right-hand traffic points to Taiwan among these candidates."],
  ],
  [
    "read-a-sign", "basics", ["JP", "KR", "TW", "VN"], [mapSenseiGuide("japan"), mapSenseiGuide("south-korea"), mapSenseiGuide("vietnam")],
    ["先辨文字，再找地名", "文字用來縮小國家，地址和地名用來找地圖。留意日文假名、韓文的方塊字形，以及越南文在拉丁字母上使用的多重附加符號。", "看到韓文後，找一個能讀出的地名或道路編號再縮小位置。若只在觀光招牌看到多語並列，回頭查政府路牌或街名。"],
    ["Identify the script, then read place names", "A script helps narrow the country, while addresses and names place you on the map. Look for Japanese kana, the block shapes of Hangul and Vietnamese diacritics on Latin letters.", "Once you see Hangul, find a readable place name or number to narrow your guess. If the evidence comes from a multilingual tourist sign, check an official road or street sign."],
  ],
  [
    "license-plate-basics", "basics", ["GB", "IE", "CO"], [mapSenseiGuide("united-kingdom"), mapSenseiGuide("ireland"), mapSenseiGuide("colombia")],
    ["車牌模糊也能比對", "看比例、底色和前後配色。盡量比較兩三輛一般自用車，計程車、商用車或外地車牌的樣式可能不同。", "黃色後牌在不同大洲都能出現。先把車牌和文字、行車方向合併，例如英文加靠左，再比較英國和愛爾蘭。"],
    ["Compare plates through the blur", "Look at plate proportions, base color and front-to-rear combinations. Compare two or three ordinary private cars. Commercial, taxi and foreign plates may look different.", "Yellow rear plates occur on multiple continents. Combine plate color with language and driving side before deciding between places such as the UK and Ireland."],
  ],
  [
    "landscape-evidence", "basics", ["IS", "FO", "AU", "NZ", "CL", "PE"], [mapSenseiGuide("iceland"), mapSenseiGuide("faroe-islands"), mapSenseiGuide("chile")],
    ["用地景排除，保留替代答案", "先描述是有森林的濕潤山谷、無樹高原，還是乾燥海岸。接著列兩個有類似景觀的候選，找與氣候無關的道路或文字線索。", "無樹的北方海島景觀可能讓你想到冰島或法羅群島。兩地部分指路牌都有黃色，接著看語言，例如冰島文的 Þ 或法羅文的 Ø。"],
    ["Use landscapes to narrow, then cross-check", "Describe the terrain as a wet forested valley, treeless upland or dry coast. Keep two candidates with similar landscapes and look for a road or language clue independent of climate.", "A treeless northern island could suggest Iceland or the Faroe Islands. Both can have yellow signs. Look for Icelandic Þ or Faroese Ø to separate them."],
  ],
  [
    "bollards", "compare", ["PL", "DE", "FR"], ["https://www.pinpointme.net/learn/guides/beginners-guide-to-road-bollards", mapSenseiGuide("poland"), mapSenseiGuide("france")],
    ["反光柱要同時比形狀與顏色", "依序看柱身是圓形、方形或三角形，再看柱頂、色塊和反光片位置。沿同一條路找第二根確認，避免把轉彎警示柱或施工柱當成標準款。", "波蘭的白色柱常見紅帶，德國常見大黑色區塊，法國可見尖頂圓柱。看不清反光片時，用文字或另一個道路設施驗證。"],
    ["Compare bollard shape and color together", "Check the body shape, cap, color blocks and reflector placement in that order. Find a second example along the same road so a temporary marker or hazard post does not throw you off.", "Poland commonly has white posts with red bands, Germany uses prominent black blocks and parts of France use pointed round posts. Cross-check with signs if the reflector is blurred."],
  ],
  [
    "britain-ireland", "compare", ["GB", "IE"], [mapSenseiGuide("united-kingdom"), mapSenseiGuide("ireland")],
    ["英國／愛爾蘭：先看後牌與邊線", "兩地都靠左，也都常看到英文。英國一般車輛是白前牌、黃後牌，愛爾蘭常見前後白牌。愛爾蘭部分道路還會出現黃色虛線外側線與黃色菱形警告牌。", "若畫面只有一輛黃後牌，就繼續看同向車流或路標，不要在邊境一帶只靠單一車牌下結論。"],
    ["UK / Ireland: rear plates and edge lines", "Both drive on the left and commonly show English. Ordinary UK cars often have a white front plate and yellow rear plate. Irish cars generally have white plates front and rear. Dashed yellow edge lines and yellow diamond warnings can also point to Ireland.", "If you see only one yellow rear plate near the border, confirm with more vehicles or road signs before committing."],
  ],
  [
    "australia-nz", "compare", ["AU", "NZ"], [mapSenseiGuide("australia"), mapSenseiGuide("new-zealand")],
    ["澳洲／紐西蘭：看兩種常見路牌", "兩地都有英文和靠左行駛。澳洲讓路牌常見黑字，紐西蘭常見紅字。澳洲速限數字的紅圈常印在白色矩形底板上，紐西蘭常單獨用圓牌。", "先找讓路牌或速限牌，再看地形。遇到看似紐西蘭的草坡，但牌面都是澳洲式樣，優先用路牌重新判斷。"],
    ["Australia / New Zealand: two everyday signs", "Both commonly use English and drive on the left. GIVE WAY text is often black in Australia and red in New Zealand. Australia often puts its speed-limit circle on a rectangular white backing. New Zealand usually uses a standalone circle.", "Check a speed or give-way sign before settling on a place from rolling pasture alone. Reassess if the sign format points the other way."],
  ],
  [
    "north-america-signs", "compare", ["US", "CA"], [mapSenseiGuide("united-states"), mapSenseiGuide("canada")],
    ["美國／加拿大：看限速文字與單位", "在英文地區，兩地的道路配置可能相近。美國的限速牌常寫 SPEED LIMIT，加拿大常寫 MAXIMUM。找到里程或速限單位時，英里偏向美國，公里偏向加拿大。", "只有 50 或 80 這個數字時先不要下針。等看到文字、路線標誌或省名、州名，再選國家。"],
    ["US / Canada: speed wording and units", "Road layouts can look similar in English-speaking areas. US signs commonly say SPEED LIMIT. Canadian ones often say MAXIMUM. Look for explicit mile or kilometer units when possible.", "A number like 50 or 80 alone is weak. Wait for wording, a highway shield or a state or province name before committing."],
  ],
  [
    "southeast-signs", "compare", ["KH", "LA", "TH", "MY", "ID", "VN"], [mapSenseiGuide("cambodia"), mapSenseiGuide("laos"), mapSenseiGuide("thailand"), mapSenseiGuide("malaysia"), mapSenseiGuide("indonesia")],
    ["東南亞：文字分群，再看車流", "看到圓弧較多的文字時，比對泰文、寮文和高棉文，再看行車方向。泰國靠左，寮國和柬埔寨靠右。馬來西亞和印尼都靠左、常用拉丁字母，可找 BERHENTI 或印尼地址中的 Kabupaten 與價格 Rp。", "如果招牌只寫英文，不用硬猜。找下一個政府路牌、地方商標或完整地址，並確認行車線索。"],
    ["Southeast Asia: group scripts, then check traffic", "Compare Thai, Lao and Khmer when you see rounded scripts, then check the driving side. Thailand drives left, while Laos and Cambodia drive right. Both Malaysia and Indonesia drive left and widely use Latin letters. Look for BERHENTI in Malaysia and Kabupaten or Rp in Indonesia.", "An English-only shop sign is weak. Find a public road sign, a local brand or a full address and confirm the driving side."],
  ],
  [
    "east-africa", "compare", ["KE", "UG", "RW"], [mapSenseiGuide("kenya"), mapSenseiGuide("uganda"), mapSenseiGuide("rwanda")],
    ["東非：先把共享線索拿掉", "肯亞與烏干達都靠左，也都可能有黃色後牌。可找肯亞的 Safaricom 招牌，或讀烏干達街景裏的 Kampala、Entebbe 等地名。盧安達靠右，紅土和丘陵本身無法把三地分開。", "看見白前牌、黃後牌時，先把肯亞和烏干達保留在候選。找到品牌或城鎮名後，再把圖釘移到有把握的一側。"],
    ["East Africa: remove the clues countries share", "Kenya and Uganda both drive on the left and can show yellow rear plates. Look for Safaricom in Kenya or names such as Kampala and Entebbe in Uganda. Rwanda drives on the right. Red soil and hills alone cannot separate the three.", "Keep both Kenya and Uganda in play after seeing white front and yellow rear plates. Use a brand or place name to make the final call."],
  ],
  [
    "japan-route-shields", "locate", ["JP"], [mapSenseiGuide("japan")],
    ["日本：路號加方向牌縮到市町村", "先辨識是國道或都道府縣道。日本的國道編號常出現在倒三角盾牌，地方道路常見六角盾牌。地方道路號碼可跨都道府縣重複，用同一面指示牌上的城鎮名限定範圍。", "若只看見六角形路號 30，先找旁邊的地名或第二個路號，避免在全日本找第一個 30 號。"],
    ["Japan: pair route shields with town names", "Distinguish national routes from prefectural roads. National routes often use inverted triangular shields and prefectural roads use hexagons. Prefectural numbers can repeat across jurisdictions, so use a destination name from the same sign.", "If the only clue is a hexagonal Route 30 shield, look for a town or a second route number before matching the first Route 30 you find."],
  ],
  [
    "taiwan-route-eight", "locate", ["TW"], [mapSenseiGuide("taiwan")],
    ["臺灣：從台 8 線找到路段", "找盾牌路號、里程標或指路牌。看到台 8 線時，先確認路牌上的地名指向哪一側，再比對地圖上主線、支線與河谷的關係。", "花蓮側部分路段可見黃色護欄。可以當作輔助線索，並用路號和下一個路口確認，不必單靠護欄顏色猜位置。"],
    ["Taiwan: locate a section of Provincial Highway 8", "Look for a route shield, kilometer marker or destination sign. On Provincial Highway 8, use the destination names to identify the side of the mountains, then match the main road, side roads and river valley.", "Some Hualien-side sections have yellow guardrails. Treat them as supporting evidence and confirm with the route number and next junction."],
  ],
  [
    "iceland-junctions", "locate", ["IS"], [mapSenseiGuide("iceland")],
    ["冰島：判斷牌面是本路還是連接路", "在黃色方向牌上找白底路號框。虛線框通常表示可從這個方向接上附近道路。先找同時出現在牌上的兩個號碼和地名，再看箭頭關係。", "比對地圖時不要把虛線框的道路當成腳下這條路。先定位轉進去會接哪條路，再用交會位置核對。"],
    ["Iceland: separate the current route from connecting roads", "Find the white route-number boxes on yellow directional signs. A dashed border typically points to a nearby connecting road. Note both route numbers, any destinations and the arrow directions.", "On the map, check where you would join the dashed-box route. The number does not necessarily name the road under the camera."],
  ],
  [
    "indonesia-districts", "locate", ["ID"], [mapSenseiGuide("indonesia")],
    ["印尼：店家地址可查到縣", "找地址中的 Kabupaten 或縮寫 Kab.，它指的是縣。Utara、Timur、Selatan、Barat 和 Tengah 分別對應北、東、南、西、中。抄下方位詞與後面的名稱，避免漏掉同名的區域差異。", "如果看見 Kabupaten 後接一個熟悉地名，先在地圖找同名行政區。再讀下一行較小的聚落或街道名稱，才能縮小到城鎮。"],
    ["Indonesia: use a shop address to find the regency", "Look for Kabupaten or Kab., meaning regency. Utara, Timur, Selatan, Barat and Tengah mean north, east, south, west and central. Keep directional words when transcribing the name.", "Find the named regency on the map first. Then use the smaller locality or street name on the address to narrow it down further."],
  ],
  [
    "malaysia-state-routes", "locate", ["MY"], [mapSenseiGuide("malaysia")],
    ["馬來西亞：拆開州道字母與道路號碼", "發現字母加數字的州道標記時，要把字母一起記下。州道字母可用來縮小到州，純數字公路不適合硬套這個方法。", "兩側路牌出現不同地名時，先用共同的州道編號圈出一段，再用兩個城鎮的排列和行進方向找路口。"],
    ["Malaysia: read the state prefix as well as the route number", "When a state route has a letter followed by numbers, record the letter too. It can help narrow the state. Do not apply the state-prefix method to a purely numeric route.", "If signs point to two destinations, use the state route to find a candidate stretch, then compare the order of the towns and their directions."],
  ],
  [
    "pin-the-junction", "locate", [], ["https://www.worldguessr.com/"],
    ["靠道路走向找最後一個路口", "先用指南針記下道路大致走向。到北向地圖找相符路段，再看岔路是在左還是右、彎道在哪一側，以及橋梁和路口誰先出現。", "如果東北向道路先右彎再過橋，優先保留同時符合三點的路段。只吻合其中一點時，先找第二個可確認的交叉線索。"],
    ["Use road bearings to find the final junction", "Note the road’s general compass bearing. Check a north-up map, then compare which side the branch is on, which direction the road bends and whether the bridge comes before or after the junction.", "If a northeast-bound road turns right and immediately crosses a bridge, look for all three features in the same order. One matching feature alone is weak."],
  ],
];

function relatedGuideLessons(countryCode) {
  return guideLessons.filter(([, level, codes]) => level !== "basics" && codes.includes(countryCode));
}

const lessonContainer = document.querySelector("#guide-lessons");
const levelButtons = [...document.querySelectorAll("[data-guide-level]")];
const countriesForLesson = new Map(countries.map(country => [country.code, country.name]));
const lessonPanels = new Map();
const lessonCards = new Map();
const plateRulesUrl = "https://www.gov.uk/displaying-number-plates/rules-number-plates";

for (const [key, level] of Object.entries(guideLevels)) {
  const panel = document.createElement("section");
  panel.className = "lesson-panel";
  panel.append(makeElement("p", {class: "section-note lesson-goal"}, t(...level.goal)));
  lessonPanels.set(key, panel);
  lessonContainer.append(panel);
}

for (const [slug, level, codes, sources, zh, en] of guideLessons) {
  const [title, method, example] = t(zh, en);
  const card = document.createElement("details");
  card.className = "study-lesson";
  card.id = `lesson-${slug}`;
  const countryLinks = codes.filter(code => countriesForLesson.has(code)).map(code =>
    makeElement("a", {href: `#country-${code.toLowerCase()}`}, `${countriesForLesson.get(code)} ↗`)
  );
  const officialSources = ["license-plate-basics", "britain-ireland"].includes(slug)
    ? [...sources, plateRulesUrl] : sources;
  const sourceLinks = officialSources.map(url => sourceAnchor(url,
    url === plateRulesUrl ? t("英國政府車牌規範 ↗", "UK government plate rules ↗") : t("官方資料 ↗", "Official reference ↗"),
    {class: "lesson-source"}
  )).filter(Boolean);
  const links = [...countryLinks, ...sourceLinks];
  card.append(
    makeElement("summary", null, title),
    makeElement("div", {class: "lesson-body"},
      makeElement("p", null, method),
      makeElement("p", {class: "lesson-example"}, makeElement("strong", null, t("實戰", "In a round")), ` ${example}`),
      links.length ? makeElement("div", {class: "lesson-links"}, ...links) : null
    )
  );
  lessonCards.set(card.id, {card, level});
  lessonPanels.get(level).append(card);
}

function showGuideLevel(level) {
  for (const [key, panel] of lessonPanels) panel.hidden = key !== level;
  levelButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.guideLevel === level));
  });
}

levelButtons.forEach(button => button.addEventListener("click", () => {
  showGuideLevel(button.dataset.guideLevel);
}));

function revealLinkedLesson() {
  const lesson = lessonCards.get(window.location.hash.slice(1));
  if (!lesson) return;
  showGuideLevel(lesson.level);
  lesson.card.open = true;
  return lesson.card;
}

showGuideLevel("basics");
