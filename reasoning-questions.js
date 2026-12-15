// Each pair is the same question in Traditional Chinese and English.
// The first option in each row is the correct answer. The quiz shuffles all options.
const extraStreetQuestions = [
  [
    ["街上是繁體中文，機車很多，車流靠右。你會先選哪裡？", ["臺灣", "香港", "日本"], "繁體字在臺灣和香港都看得到，哪個地方靠右？", "臺灣靠右行駛，香港靠左。繁體字加上車流方向，比只看文字可靠。"],
    ["You see Traditional Chinese, many scooters and right-hand traffic. What is your best guess?", ["Taiwan", "Hong Kong", "Japan"], "Which Traditional Chinese–using location drives on the right?", "Taiwan drives on the right and Hong Kong drives on the left. The two clues work together."],
  ],
  [
    ["鄉間路肩有黃色路樁，路口又看到黃色方向牌和白色路號框。是哪一國？", ["冰島", "瑞典", "挪威"], "把反光柱的顏色和指路牌一起看。", "冰島常見帶白色反光片的黃色路樁，也常見黃色方向牌。"],
    ["Yellow roadside posts line a rural route. A junction sign is yellow with a white route-number box. Which country fits best?", ["Iceland", "Sweden", "Norway"], "Use the post and the direction sign together.", "Iceland commonly has yellow posts with white reflectors and yellow direction signs."],
  ],
  [
    ["左側通行，路邊的八角停車牌寫 BERHENTI。不遠處有黃色六角路線牌。是哪一國？", ["馬來西亞", "印尼", "泰國"], "停車牌文字與路線牌形狀都能排除候選。", "馬來西亞的 BERHENTI 停車牌和黃色六角路線牌相互印證。"],
    ["Traffic keeps left. A stop sign reads BERHENTI, and there is a yellow hexagonal route shield. Which country fits?", ["Malaysia", "Indonesia", "Thailand"], "Use both the stop-sign wording and the shield shape.", "BERHENTI stop signs and yellow hexagonal route shields point to Malaysia."],
  ],
  [
    ["招牌上看得到高棉文，車流靠右，公路有黃色中央線。你會先猜哪裡？", ["柬埔寨", "泰國", "馬來西亞"], "注意文字系統，再確認行車方向。", "高棉文字與靠右行駛的組合支持柬埔寨。泰國和馬來西亞靠左。"],
    ["You see Khmer script, right-hand traffic and a yellow centerline. What is your best guess?", ["Cambodia", "Thailand", "Malaysia"], "Identify the script and check the driving side.", "Khmer script and right-hand traffic point to Cambodia. Thailand and Malaysia drive on the left."],
  ],
  [
    ["店家地址用西班牙文，路上好幾輛自用汽車掛黃牌，路牌背面有十字形支撐。你會猜哪個國家？", ["哥倫比亞", "秘魯", "智利"], "比較自用車的車牌和路標結構。", "常見的黃色私人車牌，加上路標背面的十字支撐，支持哥倫比亞。"],
    ["Signs are in Spanish, several private cars have yellow plates, and signs have cross-shaped rear supports. Which country fits?", ["Colombia", "Peru", "Chile"], "Compare the private plates and the backs of the signs.", "Yellow private plates and cross-shaped sign supports both point toward Colombia."],
  ],
  [
    ["街牌寫 Rua，地址有兩字母州名縮寫和 CEP。沿路還看到紅土與梯狀電桿。哪裡最合理？", ["巴西", "葡萄牙", "烏拉圭"], "Rua 只能確定葡萄牙語線索，看看地址的郵遞區號寫法。", "CEP 和巴西州名縮寫是更具體的地址線索。紅土與梯狀電桿可再交叉確認。"],
    ["A street sign says Rua. An address has a two-letter state abbreviation and CEP. You also see red soil and ladder-shaped utility poles. Where are you?", ["Brazil", "Portugal", "Uruguay"], "Rua alone only points to Portuguese. Look at the address format.", "CEP and the state abbreviation point to Brazil, with red soil and ladder-style poles as supporting clues."],
  ],
  [
    ["路肩是黃色虛線，行車靠左，警告牌是黃色菱形。你會先猜哪裡？", ["愛爾蘭", "英國", "德國"], "同為靠左行駛的地方，可以用警告牌與邊線區分。", "黃色菱形警告牌加上黃色虛線路肩，是辨認愛爾蘭的組合。"],
    ["Traffic keeps left, the road has dashed yellow edge lines, and warnings use yellow diamonds. Which country fits?", ["Ireland", "United Kingdom", "Germany"], "Look beyond the driving side. Compare the warning signs and edge markings.", "Yellow diamond warning signs and dashed yellow edges are a useful combination for Ireland."],
  ],
  [
    ["遠處是森林和湖泊，街牌出現 vägen，路上標線是白色。哪個候選吻合？", ["瑞典", "芬蘭", "挪威"], "森林與湖泊很普遍。哪個線索比景觀更具體？", "瑞典語街名常以 vägen 或 gatan 結尾。白色標線可以用來交叉比對。"],
    ["You see a forest and a lake. A street name ends in vägen, and the road lines are white. Which country fits?", ["Sweden", "Finland", "Norway"], "Forests and lakes are widespread. Which clue is more specific?", "Swedish street names often end in vägen or gatan. White road markings support the guess."],
  ],
  [
    ["招牌寫 Safaricom，車輛靠左，路牌還標出縣名。你會先猜哪裡？", ["肯亞", "迦納", "塞內加爾"], "本地品牌比單看土色更具判斷力。", "Safaricom 招牌和靠左行駛一起指向肯亞。路牌上的縣名可用來找區域。"],
    ["You see Safaricom signs, left-hand traffic and a county name on a sign. Where would you guess?", ["Kenya", "Ghana", "Senegal"], "A local brand can be more useful than soil color.", "Safaricom branding and left-hand traffic point to Kenya. The county name can narrow the region."],
  ],
  [
    ["街上多見阿拉伯語和法語，部分車掛黑底白字牌，郊外還有大片橄欖園。你會猜哪裡？", ["突尼西亞", "肯亞", "南非"], "把文字、車牌和植被一起看。", "阿拉伯語和法語、黑底白字車牌與橄欖園的組合支持突尼西亞。"],
    ["You see Arabic and French, black plates with white lettering, and olive groves nearby. What is the best guess?", ["Tunisia", "Kenya", "South Africa"], "Combine the languages, plates and vegetation.", "Arabic and French, black plates with white lettering, and olive groves all support Tunisia."],
  ],
  [
    ["兩個候選都靠左、招牌也是英文。讓路牌是紅字，遠處有起伏牧場。澳洲或紐西蘭？", ["紐西蘭", "澳洲"], "看讓路牌的文字顏色。", "紐西蘭的讓路牌常見紅字。在澳洲更常見黑字。"],
    ["Both candidates drive on the left and use English. A GIVE WAY sign has red lettering, with rolling pasture nearby. Australia or New Zealand?", ["New Zealand", "Australia"], "Look at the lettering color on the GIVE WAY sign.", "Red GIVE WAY lettering supports New Zealand. Black lettering is more common in Australia."],
  ],
  [
    ["遠處是多山的紅色岩壁，前方車流靠右。限速牌寫 SPEED LIMIT，公路牌是紅藍盾形。較可能是哪裡？", ["美國", "加拿大", "澳洲"], "山色可能重複，先比對道路制度。", "SPEED LIMIT 牌和紅藍州際公路盾牌共同支持美國。"],
    ["Traffic keeps right, a sign reads SPEED LIMIT, and the highway has a red-and-blue shield. Which country fits?", ["United States", "Canada", "Australia"], "Identify the highway system before relying on scenery.", "The SPEED LIMIT sign and red-and-blue Interstate shield point to the United States."],
  ],
  [
    ["在冰島鄉間路口，方向牌上的路號被虛線框住。接下來怎麼用這個線索？", ["在地圖找附近可接上的那條路", "直接認定你正在那條路上", "只找跟數字相同的門牌"], "虛線框提醒你那是連接道路。", "被虛線框起的路號可指向附近可連接的道路。比對分岔與箭頭方向再下針。"],
    ["At an Icelandic junction, a route number is inside a dashed box. How should you use it?", ["Look for a nearby connecting route", "Assume you are already on that route", "Look for an address with the same number"], "The dashed box points to a connecting road.", "Use the boxed number to find a connecting route, then compare junction geometry and arrow directions."],
  ],
  [
    ["道路往東北延伸，接著向右彎，彎道後立即有橋。已找到三條同編號路段，怎麼確認？", ["把方向、彎向和橋的順序一起比對", "挑最靠近首都的一段", "選看起來最寬的一段"], "把街景裡看到的三個條件都用上。", "同一條道路可能很長。方向、彎向和橋的順序可以排除相似路段。"],
    ["The road heads northeast, turns right, then crosses a bridge. Three candidate segments share its route number. How do you choose?", ["Match the bearing, turn and bridge sequence", "Choose the segment closest to the capital", "Choose the widest-looking segment"], "Use all three observations, not just the route number.", "A route can cover a long distance. The bearing, bend and bridge sequence narrow it down."],
  ],
  [
    ["看到彎曲的寮文、黃色車牌，前車靠右。這些線索指向哪裡？", ["寮國", "泰國", "新加坡"], "先用行車方向排除不符合的候選。", "寮文與黃色車牌能支持寮國，靠右行駛則能進一步和泰國區分。"],
    ["You see rounded Lao writing, yellow plates and right-hand traffic. Which country fits?", ["Laos", "Thailand", "Singapore"], "Use the driving side to rule out alternatives.", "Lao script and yellow plates support Laos, and right-hand traffic helps separate it from Thailand."],
  ],
];

const extraUSQuestions = [
  [
    ["在乾燥台地旁看到 Carl’s Jr.，附近又有深色裸露山脊。先猜哪裡？", "west", "乾燥台地加上西岸與西南部常見的品牌，較支持美西。"],
    ["A Carl’s Jr. sits near a dry mesa and exposed ridges. East or West?", "west", "The dry mesa and a chain common in the West and Southwest point west."],
  ],
  [
    ["森林山稜起伏圓緩，附近指標寫著 Appalachian Trail。先查哪一側？", "east", "Appalachian Trail 是比樹種更直接的地名線索，應先查美東的阿巴拉契亞山區。"],
    ["A sign reads Appalachian Trail beside rounded, wooded ridges. Which side should you check first?", "east", "The trail name directly points to the Appalachian region of the eastern US."],
  ],
  [
    ["小鎮地址出現 300 North 與 500 West 的交叉路口，鎮外是半乾燥的高地。哪邊更符合？", "west", "數字搭配方位的街名加上半乾燥高地，較符合猶他州或愛達荷州等美西內陸地區。"],
    ["A town has streets called 300 North and 500 West, with semi-arid uplands outside town. Which side fits?", "west", "Numbered directional streets and dry uplands fit parts of the inland West, including Utah and Idaho."],
  ],
  [
    ["街景靠海、地勢低平，看到標著 Atlantic Ocean 的海灘入口。哪邊比較符合？", "east", "海灘和低地兩岸都有。Atlantic Ocean 的文字足以把範圍縮到東岸。"],
    ["A low coastal plain has a beach sign naming the Atlantic Ocean. East or West?", "east", "Low coastal terrain occurs on both sides. The Atlantic name identifies the eastern coast."],
  ],
  [
    ["一片森林背後有一座火山，路口牌寫 Mount Rainier National Park。先猜哪裡？", "west", "雷尼爾山位於華盛頓州。森林茂密也可以出現在太平洋西北。"],
    ["A forest frames a volcano, and a sign names Mount Rainier National Park. East or West?", "west", "Mount Rainier is in Washington state. The Pacific Northwest can be heavily forested."],
  ],
];
