const english = new URLSearchParams(window.location.search).get("lang") === "en";
const t = (traditional, translated) => english ? translated : traditional;

const staticTranslations = new Map([
  ["跳至主要內容", "Skip to main content"],
  ["WorldGuessr 攻略首頁", "WorldGuessr guide home"],
  ["街景觀測手冊", "Street View Field Guide"],
  ["主要導覽", "Main navigation"],
  ["遊戲介紹", "How to play"],
  ["國家攻略", "Countries"],
  ["辨識技巧", "Field notes"],
  ["推理練習", "Practice"],
  ["練習工具", "Practice tools"],
  ["街景線索", "Street clues"],
  ["辨識手冊導覽", "Field notes navigation"],
  ["練習工具導覽", "Practice navigation"],
  ["街景攻略", "Street View Guide"],
  ["遊戲怎麼玩？", "How do you play?"],
  ["看街景", "Look around"],
  ["猜位置", "Guess the location"],
  ["下針看分數", "Drop a pin and see your score"],
  ["看完整玩法", "Read the full rules"],
  ["搜尋國家或線索", "Search countries or clues"],
  ["試試「法國」或「黃牌」", "Try France or yellow plates"],
  ["找攻略", "Search"],
  ["各國街景特色", "Country guides"],
  ["地理辨識技巧", "Reading the clues"],
  ["分層攻略", "Strategy by level"],
  ["攻略層級", "Guide levels"],
  ["入門", "Beginner"],
  ["進階", "Intermediate"],
  ["區域定位", "Regional pinpointing"],
  ["網站功能", "Tools"],
  ["前往遊戲", "Play"],
  ["攻略網站", "Field Guide"],
  ["用文字、道路、車牌和地形辨識國家。查找各地街景線索，再用測驗練習推理。", "Identify countries from writing, roads, plates and terrain. Look up local clues, then put your reasoning to the test."],
  ["精選地區攻略", "Featured guides"],
  ["瀏覽所有攻略", "Browse all guides"],
  ["換一批", "Show another set"],
  ["互動 ASCII 地球儀。移入查看國名，點一下或按 Enter 選取，再選同一國開啟攻略。可拖曳或用方向鍵轉動。", "Interactive ASCII globe. Hover for a country name. Click or press Enter to highlight it and open its guide. Drag or use the arrow keys to rotate."],
  ["WorldGuessr 會把你放進一個街景。你可以環顧四周，根據文字、道路及地形猜出所在位置。Classic 模式會依你下針的位置與答案之間的距離計分。", "WorldGuessr drops you into Street View. Look around and use writing, roads and terrain to work out where you are. Classic mode scores your guess by how far your pin is from the actual location."],
  ["第一輪怎麼玩？", "Your first round"],
  ["環顧街景", "Look around"],
  ["轉一圈看道路、建築和地形。有移動空間時，往路口找指標，或放大招牌看文字。", "Scan the road, buildings and terrain. If you can move, look for signs at the next junction or zoom in to read a shop sign."],
  ["交叉比對", "Cross-check clues"],
  ["用文字、行車方向縮小範圍，再找第二個線索。新手可先玩 Country Guesser，練習辨認國家。", "Use language or the driving side to narrow your options, then look for a second clue. Country Guesser is a good starting mode."],
  ["下針與回顧", "Place a pin and review"],
  ["在 Classic 模式把圖釘放在你推測的位置。結果會顯示真實位置、距離與分數。回頭找一個下次能認出的線索。", "In Classic mode, place a pin where you think you are. Check the actual location, distance and score, then pick one clue to remember next time."],
  ["依地區篩選", "Filter by region"],
  ["全部", "All"], ["亞洲", "Asia"], ["東南亞", "Southeast Asia"], ["歐洲", "Europe"], ["非洲", "Africa"],
  ["美洲", "Americas"], ["大洋洲", "Oceania"], ["南極地區", "Antarctica"],
  ["搜尋國家或街景線索", "Search for a country or street clue"],
  ["搜尋國家或線索，例如黃牌", "Search countries or clues, e.g. yellow plates"],
  ["顯示更多", "Show more"],
  ["攻略瀏覽模式", "Guide views"],
  ["所有攻略", "All guides"],
  ["最近瀏覽", "Recently viewed"],
  ["快速切換比較組合", "Quick comparison pairs"],
  ["日本／南韓", "Japan / South Korea"],
  ["澳洲／紐西蘭", "Australia / New Zealand"],
  ["英國／愛爾蘭", "UK / Ireland"],
  ["作答進度", "Quiz progress"],
  ["複習錯題", "Review missed questions"],
  ["選一張線索卡，展開辨識方法。", "Expand a clue card to see what to look for."],
  ["街景線索手風琴", "Expandable street clues"],
  ["地景與植被", "Terrain and plants"],
  ["先看地形與植被，縮小到可能的氣候帶。無樹的苔原或乾燥的紅土能幫你列出候選地區，再用道路或文字交叉比對。", "Start with terrain and vegetation to narrow down the climate. Treeless tundra or dry red soil can suggest a region. Check road details or writing to confirm it."],
  ["文字與招牌", "Writing and signs"],
  ["從文字系統下手。看到假名就優先考慮日本，看到韓文可優先考慮南韓。網址的 .jp 或 .kr 也值得留意，再找地名驗證。", "Start with the writing system. Kana suggests Japan, and Hangul suggests South Korea. Look for .jp or .kr on web addresses, then confirm with place names."],
  ["道路與行車", "Roads and traffic"],
  ["用行駛中的車輛或車道箭頭判斷靠左或靠右，再看路線顏色、路肩與反光柱。反光柱可以比對柱身、頂部和反光片形狀。", "Use moving vehicles or lane arrows to determine the driving side. Check line colors, shoulders and bollards. Compare the bollard body, top and reflector shape."],
  ["車牌與細節", "License plates"],
  ["即使號碼模糊，仍可觀察比例、底色和兩側色帶。英國常見白色前牌、黃色後牌。搭配靠左行駛及英文地名，判斷會更穩。", "Blurred plates can still reveal their proportions, base color and side bands. White front plates and yellow rear plates suggest the UK. Check for left-hand traffic and English place names."],
  ["從認出線索、排除相似國家，到把圖釘落在正確路段。", "Build from reading a clue to distinguishing countries and pinpointing a road."],
  ["美東／美西怎麼分？", "Eastern or western United States?"],
  ["美東美西比較項目", "Compare eastern and western US clues"],
  ["猜美東", "Guess East"],
  ["猜美西", "Guess West"],
  ["下一題 →", "Next question →"],
  ["雙國比較", "Compare countries"],
  ["← 返回攻略列表", "← Back to country guides"],
  ["← 返回分層攻略", "← Back to lessons"],
  ["推理測驗", "Street View quiz"],
  ["雙國街景比較", "Compare street clues"],
  ["從已收錄線索的國家或地區選兩個，並排看六類線索。", "Choose two places with documented clues and compare six categories side by side."],
  ["選擇國家 A", "Choose country A"],
  ["選擇國家 B", "Choose country B"],
  ["交換國家 A 和 B", "Swap countries A and B"],
  ["交換", "Swap"],
  ["兩國六類線索的數量雷達圖", "Radar chart showing clue counts in six categories"],
  ["每軸 0–3 為本站收錄的例子數。0 表示尚未收錄，數值僅反映本站資料量。", "Each axis counts the examples in this guide, from 0 to 3. A zero means no examples have been added for that category."],
  ["選擇比較線索類別", "Choose a clue category to compare"],
  ["查看六類比較表", "View all six categories"],
  ["街景推理練習", "Street View reasoning quiz"],
  ["第 1 題，共 3 題", "Question 1 of 3"],
  ["給我提示", "Show hint"],
  ["請啟用 JavaScript 以使用練習題。", "Enable JavaScript to use the quiz."],
  ["自主學習攻略", "An independent learning guide"],
  ["參考資料", "Sources"],
  ["請啟用 JavaScript 以搜尋攻略。", "Enable JavaScript to search the guide."],
  ["交通部公路局省道路線 ↗", "Taiwan Highway Bureau provincial routes ↗"],
  ["美國人口普查局地理分區 ↗", "US Census Bureau geographic divisions ↗"],
  ["英國交通部路牌指南 ↗", "UK Department for Transport sign guide ↗"],
  ["聯合國 M49 地區索引 ↗", "UN M49 region index ↗"],
]);

if (english) {
  document.documentElement.lang = "en";
  document.title = "WorldGuessr Field Guide";
  document.querySelector('meta[name="description"]').content = "Learn to identify locations in WorldGuessr from street signs, roads, plates and natural landscapes.";
  const textNodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = textNodes.nextNode(); node; node = textNodes.nextNode()) {
    const original = node.textContent.trim();
    if (staticTranslations.has(original)) node.textContent = node.textContent.replace(original, staticTranslations.get(original));
  }
  for (const element of document.querySelectorAll("[aria-label], [placeholder]")) {
    for (const attribute of ["aria-label", "placeholder"]) {
      const original = element.getAttribute(attribute);
      if (staticTranslations.has(original)) element.setAttribute(attribute, staticTranslations.get(original));
    }
  }
}

const languageSwitch = document.querySelector("#language-switch");
function updateLanguageLink() {
  const destination = new URL(window.location.href);
  const previewVersion = destination.searchParams.get("view");
  destination.search = "";
  if (/^\d{1,3}$/.test(previewVersion ?? "")) destination.searchParams.set("view", previewVersion);
  if (!english) destination.searchParams.set("lang", "en");
  const fragment = destination.hash.slice(1);
  const guideFragment = /^(?:country-[a-z]{2}(?:-(?:basics|compare|locate))?|lesson-[a-z0-9-]{1,60})$/;
  if (fragment && !document.getElementById(fragment) && !guideFragment.test(fragment)) destination.hash = "";
  languageSwitch.href = destination.href;
}
languageSwitch.textContent = t("English", "中文");
languageSwitch.lang = t("en", "zh-Hant");
languageSwitch.hreflang = languageSwitch.lang;
languageSwitch.setAttribute("aria-label", t("Switch to English", "切換成繁體中文"));
updateLanguageLink();
window.addEventListener("hashchange", updateLanguageLink);
