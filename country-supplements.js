// Local examples checked against the linked country or territory guide.
const supplementaryClues = {
  KZ: ["https://www.gov.kz/article/19305?lang=en", [
    ["Astana 和舊名 Nur-Sultan 指同一座城市，可用來查不同時期的招牌。", "Astana and the former name Nur-Sultan refer to the same city. Look for either spelling in imagery from different years."],
    ["看到 .kz 可以把搜尋範圍縮到中亞的哈薩克。", "A .kz address on a sign points to Kazakhstan in Central Asia."],
  ]],
  XK: ["https://omik.osce.org/kosovo/49905", [
    ["阿爾巴尼亞語和塞爾維亞語可能並列出現在公共標誌上", "Albanian and Serbian can appear together on public signs."],
    ["查找 Prishtinë、Priština 或 Pristina 的不同拼法", "Look for the spellings Prishtinë, Priština or Pristina."],
  ]],
  ZZ: ["https://science.nasa.gov/earth/earth-observatory/siachen-glacier-152572/", [
    ["在地圖上用 Siachen Glacier 或 Nubra River 定位", "Locate Siachen Glacier or the Nubra River on the map."],
    ["主冰川在喀喇崑崙山中延伸，數條較小的支冰川匯入冰河谷", "Several tributary glaciers join the main ice valley in the Karakoram."],
  ]],
  MN: ["https://mapsensei.com/zh/mongolia/", [
    ["找西里爾字母中的 Ө 和 Ү", "Look for Ө and Ү in Cyrillic text."], ["白色車牌左側可能有紅帶", "Look for a red strip at the left of a white plate."],
    ["開闊草原可見圓形白色蒙古包", "Look for round white gers on open steppe."],
  ]],
  BD: ["https://mapsensei.com/zh/bangladesh/", [
    ["孟加拉文字常有連接字母的頂線", "Bengali letters often share a horizontal top line."], ["可見綠色機動三輪車", "Look for green motorized rickshaws."],
    ["低平農田與路旁水塘可同時出現", "Low fields and roadside ponds can appear together."],
  ]],
  BT: ["https://mapsensei.com/zh/bhutan/", [
    ["宗喀語使用藏文字母，可搭配地名確認", "Dzongkha uses Tibetan script. Cross-check a place name."], ["留意黃頂白底的里程標記", "Look for white milestones with yellow tops."],
    ["山區公路沿途可見彩色經幡", "Look for colorful prayer flags along mountain roads."],
  ]],
  NP: ["https://mapsensei.com/zh/nepal/", [
    ["天城文也用於印度，須再找地名或區域線索", "Devanagari also appears in India. Check a local place name."], ["可見黃色外側線及黑白條紋路樁", "Look for yellow edge lines and black-and-white bollards."],
    ["南部有低平農區，往北可見山路及梯田", "Low farmland is common in the south, while mountain roads and terraces appear farther north."],
  ]],
  JO: ["https://mapsensei.com/zh/jordan/", [
    ["阿拉伯文可搭配安曼等地名比對", "Cross-check Arabic writing with a place name such as Amman."], ["部分道路可見黃外線和白中線", "Some roads have yellow edge lines and white centerlines."],
    ["可見乾旱地形與淺色石造建築", "Look for dry terrain and pale stone buildings."],
  ]],
  AQ: ["https://www.antarctica.gov.au/about-antarctica/", [
    ["辨識科考站全景時，優先找站名並在地圖查位置", "In research-station panoramas, look for the station name and locate it on the map."],
    ["大片冰雪可提示極地，但應再找岩岸、冰棚或研究站標記", "Extensive ice suggests a polar scene. Look for a rocky coast, an ice shelf or a station marker to confirm."],
  ]],
  BV: ["https://www.npolar.no/en/bouvetoya/", [
    ["地圖可在南大西洋約南緯 54°、東經 3° 找到 Bouvetøya", "Look for Bouvetøya near 54°S, 3°E in the South Atlantic."],
    ["辨認時比對孤立的冰雪覆蓋島嶼輪廓和陡峭海岸", "Match the isolated ice-covered island and its steep shoreline."],
  ]],
  HM: ["https://www.antarctica.gov.au/antarctic-operations/stations-and-field-locations/heard-island/", [
    ["在南印度洋找島名 Heard Island，主島可辨出 Big Ben 火山", "Find Heard Island in the southern Indian Ocean. Big Ben is the volcano on the main island."],
    ["冰川覆蓋的火山山體和海岸線比道路特徵更可用", "Use the glaciated volcanic massif and coastline as map clues."],
  ]],
  GS: ["https://gov.gs/", [
    ["看到 Grytviken 或 King Edward Point，優先查南喬治亞主島北岸海灣", "Grytviken and King Edward Point point to a bay on the north shore of South Georgia."],
    ["辨識畫面時留意海灣背後的冰川與陡峭山地", "Look for glaciers and steep mountains behind the bays."],
  ]],
  TF: ["https://taaf.fr/missions-et-activites/protection-de-lenvironnement/conservation-des-territoires/rnn-australe/", [
    ["看到 Kerguelen、Crozet、Amsterdam 或 Saint-Paul 時，在南印度洋比對島群", "Look for Kerguelen, Crozet, Amsterdam or Saint-Paul in the southern Indian Ocean."],
    ["用海灣和島形確認位置。Port-aux-Français 是凱爾蓋朗群島的地名線索", "Check bay and island shapes. Port-aux-Français is a clue to the Kerguelen Islands."],
  ]],
  UM: ["https://www.fws.gov/refuge/midway-atoll", [
    ["若看見 Midway Atoll 或 Sand Island，先在北太平洋找相對位置", "If you see Midway Atoll or Sand Island, locate them in the North Pacific."],
    ["可用低平環礁、潟湖與島上跑道的配置交叉比對中途島", "Cross-check Midway using the atoll, lagoon and runway arrangement."],
  ]],
};
