"use strict";

function regionalControls(panel, areaLabel, divisionLabel) {
  const intro = makeElement("p", {class: "regional-intro"});
  const area = areaLabel ? makeElement("select", {"data-area": ""}) : null;
  const areaClue = makeElement("p", {class: "regional-hint", "data-area-clue": "", hidden: ""});
  const division = divisionLabel ? makeElement("select", {"data-division": ""}) : null;
  const title = makeElement("h4");
  const mapClue = makeElement("p");
  const confirm = makeElement("p", {class: "regional-confirm", hidden: ""});
  const sources = makeElement("div", {class: "regional-sources"});
  panel.append(intro);
  if (area) panel.append(makeElement("label", {class: "regional-select"}, makeElement("span", null, areaLabel), area));
  panel.append(areaClue);
  if (division) panel.append(makeElement("label", {class: "regional-select"}, makeElement("span", null, divisionLabel), division));
  panel.append(makeElement("div", {class: "regional-result", "aria-live": "polite"}, title, mapClue, confirm), sources);
  return {intro, area, areaClue, division, title, mapClue, confirm, sources};
}

function selectOptions(select, labels) {
  select.replaceChildren(...labels.map((label, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = label;
    return option;
  }));
}

function regionalSource(container, text, url) {
  const link = sourceAnchor(url, `${text} ↗`);
  if (link) container.append(link);
  return link;
}

function renderProfile(panel, profile, country) {
  const controls = regionalControls(panel, t("先選區域", "Choose a region"), t("再選行政區", "Choose a division"));
  controls.intro.textContent = `${t(...profile.count)} · ${t(...profile.method)}`;
  selectOptions(controls.area, profile.groups.map(group => t(...group.name)));
  controls.areaClue.hidden = false;
  controls.confirm.hidden = false;
  const displayMember = ([zh, en]) => t(zh, en);

  function showDivision() {
    const group = profile.groups[controls.area.selectedIndex] ?? profile.groups[0];
    const member = group.members[controls.division.selectedIndex] ?? group.members[0];
    controls.title.textContent = displayMember(member);
    const mapLabel = country.code === "US" ? t("地名與州碼", "Map anchors and state abbreviations") : t("可辨地名", "Map anchors");
    const anchors = t(member[2], member[2].replaceAll("、", ", ").replace("，不屬於任何州", " (a federal district)"));
    controls.mapClue.textContent = t(`${mapLabel}：${anchors}`, `${mapLabel}: ${anchors}`);
    const check = divisionChecks[member[0]];
    controls.confirm.textContent = check ? t(...check) : t("看到其中一個目的地時，先找你所在道路的路號，再對照沿途下一個路口。方向牌上的目的地可能跨區。", "When you see one of these destinations, match your current route number and the next junction. A direction sign can point across the boundary.");
  }

  function showArea() {
    const group = profile.groups[controls.area.selectedIndex] ?? profile.groups[0];
    controls.areaClue.textContent = t(...group.clue);
    selectOptions(controls.division, group.members.map(displayMember));
    showDivision();
  }

  for (const [zh, en, url] of profile.sources) regionalSource(controls.sources, t(zh, en), url);
  controls.area.addEventListener("change", showArea);
  controls.division.addEventListener("change", showDivision);
  showArea();
}

function renderRegionalGuide(panel, country) {
  const profile = regionalProfiles[country.code];
  if (profile) {
    renderProfile(panel, profile, country);
    return;
  }

  const divisions = administrativeDivisions[country.code] ?? [];
  if (divisions.length) {
    const controls = regionalControls(panel, null, t("選擇一級行政區", "Choose a first-level division"));
    controls.intro.textContent = t(
      "看到省、州或相當層級的地名時，先選該區核對常見拼法，再用路牌上的城鎮或公路編號縮小。",
      "Match a province, state or equivalent to its mapped spelling, then narrow down with a town or road number."
    );
    controls.confirm.hidden = false;
    const ordered = [...divisions].sort(([one], [two]) => one.localeCompare(two, t("zh-Hant", "en")));
    selectOptions(controls.division, ordered.map(([name]) => name));

    function showSelection() {
      const [name, asciiName] = ordered[controls.division.selectedIndex] ?? ordered[0];
      controls.title.textContent = name;
      controls.mapClue.textContent = t(`在地圖搜尋「${name}」${asciiName === name ? "" : `或「${asciiName}」`}，再比對店家地址、道路編號與鄰近城鎮。`, `Search the map for ${name}${asciiName === name ? "" : ` or ${asciiName}`}, then match the address, route number or nearby towns.`);
      controls.confirm.textContent = t("路牌若列出遠方城市，對照箭頭和路口排列，再決定你位於行政區的哪一側。", "If a sign points to a distant city, use the arrows and junction layout to decide which side of the boundary you are on.");
    }

    controls.division.addEventListener("change", showSelection);
    showSelection();
    return;
  }

  const controls = regionalControls(panel, null, null);
  controls.intro.textContent = t("先找專有地名、港口、車站或研究站，接著用海岸線、道路或主要地標確認位置。", "Start with a named place, port, station or research base. Then confirm the location with the coastline, roads or major landmarks.");
  controls.title.textContent = country.name;
  controls.mapClue.textContent = country.clues[2][0] ?? country.clues[4][0];
  if (country.clues[4][0] && country.clues[4][0] !== controls.mapClue.textContent) {
    controls.confirm.textContent = country.clues[4][0];
    controls.confirm.hidden = false;
  }
  regionalSource(controls.sources, t("官方資料", "Official reference"), country.source);
}
