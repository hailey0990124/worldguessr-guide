// Six columns in order: text, road markings, signs, vehicles, landscape, roadside fixtures.
// A vertical bar separates examples within one category. An empty entry has no examples in this guide.
const clueAxes = t(["文字", "道路", "路牌", "車輛與車牌", "地景", "路側設施"], ["Writing", "Roads", "Signs", "Vehicles and plates", "Terrain", "Roadside fixtures"]);
const regionNames = t({
  asia: "亞洲", europe: "歐洲", africa: "非洲", america: "美洲", oceania: "大洋洲", antarctica: "南極及亞南極地區",
}, {
  asia: "Asia", europe: "Europe", africa: "Africa", america: "Americas", oceania: "Oceania", antarctica: "Antarctica and subantarctic areas",
});

const countryRows = [
  ["日本", "Japan", "🇯🇵", "asia", "japan", [
    "招牌常混用漢字和假名", "靠左行駛", "縣道常用藍色六角形路牌|國道可找藍色倒三角路線牌",
    "輕型車可見黃色短牌|一般私家車常用白色短牌", "北海道可見白樺林", "圓形混凝土電線桿|道路旁可見白色護欄|常見白色護柱配圓形反光片",
  ]],
  ["臺灣", "Taiwan", "🇹🇼", "asia", "taiwan", [
    "招牌常見繁體中文", "靠右行駛", "省道路線可找藍色盾形牌",
    "機車密集的街道很常見", "中東部有茂密山林|東部花東縱谷兩側是山脈|中西部常見平原農田", "可看電線桿底部的黑黃斜紋",
  ]],
  ["南韓", "South Korea", "🇰🇷", "asia", "south-korea", [
    "韓文字形常見圓圈與方框", "靠右行駛|道路中央常見黃線", "可找黃底三角警告牌|街牌常見藍色箭頭形",
    "", "多山地形|濟州島可見深色火山土", "部分電線桿有黑黃斜紋|楔形反光柱可見圓形黃色反光片",
  ]],
  ["泰國", "Thailand", "🇹🇭", "asia", "thailand", [
    "泰文字形常帶小圓圈", "靠左行駛|可見黃色中央線|鄉間可見分塊式混凝土道路", "停車牌上可讀到泰文 หยุด|可找帶迦樓羅圖案的路線牌",
    "普通車多見白牌|部分商用車採黃牌", "西北部多山|東北一些地方平坦乾燥", "方形帶孔電線桿|黑白條紋方形反光柱",
  ]],
  ["馬來西亞", "Malaysia", "🇲🇾", "asia", "malaysia", [
    "馬來語採拉丁字母|一些招牌也出現漢字", "靠左行駛|常見雙白中央線", "停車牌寫 BERHENTI|高速公路可找六角形黃色路線牌",
    "", "", "部分電線桿有黑白貼紙|一些路緣石塗成黑白相間",
  ]],
  ["印尼", "Indonesia", "🇮🇩", "asia", "indonesia", [
    "地名資訊常出現 Kabupaten 或 Kecamatan|價格標示可見 Rp", "靠左行駛|白色與黃色中線均可能出現", "",
    "可觀察機車前方是否也裝有車牌", "", "常見圓形水泥或鋼製電線桿|可見黑白或黃黑路樁",
  ]],
  ["菲律賓", "Philippines", "🇵🇭", "asia", "philippines", [
    "招牌常見英文|招牌地址可能寫出省名", "靠右行駛|常見混凝土道路|中線有時黃白搭配", "可找紅底白箭頭的轉彎導向牌",
    "部分舊車牌帶綠色|三輪計程車常入鏡", "呂宋北部可見乾燥山坡|民答那峨可找香蕉種植園", "可見八角形金屬電線桿|路旁有時可見方形黃色路石",
  ]],
  ["新加坡", "Singapore", "🇸🇬", "asia", "singapore", [
    "方向指示牌常用英文", "靠左行駛|可見醒目的路面警示字樣|巴士站旁可見黃色離站標線", "街牌可見綠底圓角|部分路牌有方形白色背板",
    "部分車輛用黑底白字車牌|可見亮綠色巴士", "主要道路可見大片樹冠的雨樹", "巴士站可見黑黃色混凝土短柱",
  ]],
  ["越南", "Vietnam", "🇻🇳", "asia", "vietnam", [
    "越南語使用帶多種附加符號的拉丁字母|店家招牌常列完整地址", "靠右行駛|可見很短的黃色虛線|小巷有時用混凝土塊鋪面", "警告牌常用黃橙底|里程碑頂部可見不同顏色",
    "一般民用車常見白牌|部分街景拍攝於機車上", "紅河三角洲有開闊農田|湄公河三角洲可見筆直運河", "路牌立桿常見紅白條紋|可看方形柱身和紅白頂部|可見帶孔電線桿",
  ]],
  ["英國", "United Kingdom", "🇬🇧", "europe", "united-kingdom", [
    "多見英文|威爾斯一些牌面有雙語", "靠左行駛", "高速公路常見藍色指示牌|主要道路常用綠色方向牌",
    "一般車輛前牌白色、後牌黃色", "部分鄉間道路旁可見濃密樹籬", "",
  ]],
  ["冰島", "Iceland", "🇮🇸", "europe", "iceland", [
    "地名可留意 ð、þ 等冰島語字母", "靠右行駛|道路標線多見白色", "方向牌常見黃色底|轉彎導向牌可見黑底黃箭頭",
    "", "大片無樹開闊地|可見深色火山地表", "鄉間常見黃色路樁配白色反光片",
  ]],
  ["德國", "Germany", "🇩🇪", "europe", "germany", [
    "找德文街名及 ß 等字母", "靠右行駛", "可見黃色城鎮入口牌|高速公路方向牌多為藍色",
    "常見左側藍帶的白色歐盟長牌", "", "鄉間可見帶黑色區塊的白色反光柱",
  ]],
  ["法國", "France", "🇫🇷", "europe", "france", [
    "街名常見 rue|留意法語重音字母", "靠右行駛|部分道路可見很長的中央虛線", "地方道路可找黃色 D 字路號牌",
    "車牌常見左右兩側藍帶", "", "部分鄉道可見圓形尖頭路樁|混凝土電線桿有階梯狀款式",
  ]],
  ["西班牙", "Spain", "🇪🇸", "europe", "spain", [
    "街名可找 Calle|部分地區有地方語言", "靠右行駛|部分鄉間道路的外側線是虛線", "方向牌的路號置於彩色框內|部分彎道牌為黑底白箭頭",
    "可見標準白色歐盟長牌", "內陸有乾燥丘陵|北部部分地區林木茂密", "可見中空的黃色或橘色反光片|一些水泥電線桿呈梯形",
  ]],
  ["義大利", "Italy", "🇮🇹", "europe", "italy", [
    "車庫前可見 passo carrabile 字樣|南提洛爾部分路牌有德語", "靠右行駛|有些小路只有白色外側線", "普通道路常見藍色方向標誌|可找使用羅馬數字的公里標記",
    "常見較短前牌|長車牌兩側可見藍帶", "部分地區可見起伏的地中海農田|波河平原較平坦", "可見黑頂白色三角路樁|一些電線桿頂部呈三叉形",
  ]],
  ["挪威", "Norway", "🇳🇴", "europe", "norway", [
    "城市限速區牌可能寫 Sone", "靠右行駛|不少雙向道路以黃色中央線分隔", "方向牌可見黃色或黃邊款式|會車點可見藍底白色 M",
    "部分商用車使用綠色車牌", "沿海常見陡峭峽灣|部分鄉間可見木屋", "可見橘色雪樁|部分木電線桿頂端有金屬蓋",
  ]],
  ["瑞典", "Sweden", "🇸🇪", "europe", "sweden", [
    "瑞典文常見 å、ä、ö|街名常以 vägen 或 gatan 結尾", "靠右行駛|道路標線多為白色", "警告牌常為紅邊黃底|轉彎導向牌可見藍底黃箭頭",
    "", "常見森林與湖泊交錯|鄉間可見深紅色木屋", "黑白路樁|部分木電線桿頂端有黑色套帽",
  ]],
  ["荷蘭", "Netherlands", "🇳🇱", "europe", "netherlands", [
    "荷蘭語常見 ij 字母組合", "靠右行駛|常見紅色自行車道|部分道路有綠色中央色帶", "城鎮入口常見藍牌|自行車方向牌可另列目的地",
    "常見黃色車牌", "許多地區地勢平坦|可見密集的水道和堤岸", "可見帶紅色反光片的白色路樁",
  ]],
  ["南非", "South Africa", "🇿🇦", "africa", "south-africa", [
    "英文和南非荷蘭語都可能出現在地名與招牌", "靠左行駛|可見黃色外側線|部分公路中央可見多條白線", "綠色方向牌上可見黃色路號|轉彎有紅白導向牌",
    "", "內陸可見開闊草地與半乾旱地貌|部分郊區住宅有高牆", "部分電線桿頂部有形似鳥翼的結構",
  ]],
  ["波札那", "Botswana", "🇧🇼", "africa", "botswana", [
    "路牌常見英文|地名可出現 Setswana 語拼法", "靠左行駛|可見黃色路肩線", "可見綠底方向牌|舊式路牌有藍底款式",
    "可見白前牌及黃後牌", "常見平坦乾燥的灌木地", "路緣和防撞柱可見條紋",
  ]],
  ["肯亞", "Kenya", "🇰🇪", "africa", "kenya", [
    "看招牌是否寫有縣名|常見 Safaricom 品牌招牌", "靠左行駛", "方向牌可見綠底|部分路標使用紅白配色",
    "常見長白色前牌|部分街景可見車頂裝置|路上可見改裝載客廂型車", "可見成片桉樹", "",
  ]],
  ["迦納", "Ghana", "🇬🇭", "africa", "ghana", [
    "招牌常見英文", "靠右行駛|常見白色道路標線", "",
    "可見白牌與黃牌|部分街景車頂架可見黑色膠帶|計程車車身可見拼色", "可見紅土和熱帶植被", "木電線桿可見三個絕緣子|路牌立柱有時塗黑白條紋",
  ]],
  ["塞內加爾", "Senegal", "🇸🇳", "africa", "senegal", [
    "招牌與公共指示常用法語", "靠右行駛", "城鎮入口牌可見粉紅色邊框|里程柱可見紅白頂部",
    "可見黃橘色計程車|部分街景車有可見的車頂架", "不少地區可見乾燥淺色土地", "部分路邊可見法式路樁|可見裝太陽能板的黑色路燈",
  ]],
  ["烏干達", "Uganda", "🇺🇬", "africa", "uganda", [
    "城市街牌可見英文", "靠左行駛", "",
    "部分車輛後牌可能為紅白或黃色|公共小巴可見藍色圖樣|坎帕拉部分影像可見白色街景車", "坎帕拉市區起伏明顯|可見紅土", "坎帕拉部分市中心路緣採黑白相間",
  ]],
  ["突尼西亞", "Tunisia", "🇹🇳", "africa", "tunisia", [
    "招牌常見阿拉伯語與法語", "靠右行駛", "可見白色方向牌|部分停車牌可見阿拉伯文",
    "可找黑底白字車牌|部分街景車後可見隨行車", "可見成片橄欖園|建築有時可見藍色門窗", "部分路緣塗成紅白條紋",
  ]],
  ["美國", "United States", "🇺🇸", "america", "united-states", [
    "路牌多為英文|距離常以英里表示", "靠右行駛|雙向車流常由黃色中央線分隔", "限速牌常寫 SPEED LIMIT|讓路牌常寫 YIELD|州際公路使用紅藍盾牌",
    "州別通常反映在車牌的圖案或色彩", "西南部部分地區可見乾旱地景", "",
  ]],
  ["加拿大", "Canada", "🇨🇦", "america", "canada", [
    "多數地區使用英文|魁北克可見法語路牌", "靠右行駛|常見黃色中央線", "限速牌部分寫 MAXIMUM|部分省級公路使用省別盾牌",
    "車牌樣式隨省份變化", "", "亞伯達部分道路有黑白圓柱形路樁|魁北克部分路段有紅色護欄標記",
  ]],
  ["墨西哥", "Mexico", "🇲🇽", "america", "mexico", [
    "招牌多用西班牙語|可留意 OXXO 招牌", "靠右行駛|部分道路可見單條黃色實線", "方向牌常見白色大寫字|可找白色公里標記",
    "路上常可見皮卡車", "部分地區可見大型仙人掌|哈利斯科州部分地區有龍舌蘭田", "可見八角形電線桿|部分鄉道可見圓柱形路樁",
  ]],
  ["巴西", "Brazil", "🇧🇷", "america", "brazil", [
    "多見葡萄牙語|地址可見兩字母州名縮寫|郵遞區號可見 CEP 字樣", "靠右行駛|常見雙黃中線與白色外側線", "一些路標背面為黑色|彎路導向牌常見黃底黑箭頭",
    "部分街景可見短天線", "多處可見紅土|北部可見熱帶雨林|東北部分地區有乾燥灌木地", "可見帶梯狀開孔的電線桿",
  ]],
  ["阿根廷", "Argentina", "🇦🇷", "america", "argentina", [
    "道路與商家常使用西班牙語", "靠右行駛", "彎路可見紅白導向牌|部分里程柱有黑色頂部",
    "部分較早街景影像可見黑色拍攝車", "西部可見安地斯山脈|中南部常見開闊乾燥地景|東北部米西奧內斯等地可見紅土", "部分水泥桿頂部的電線配置交錯",
  ]],
  ["智利", "Chile", "🇨🇱", "america", "chile", [
    "招牌多用西班牙語", "靠右行駛|一般道路可見白色標線", "區域道路編號常帶字母|部分路牌頂部有固定插槽",
    "常見白色車牌", "北部可見阿塔卡馬沙漠|中部有乾燥丘陵|南部可見蔥鬱山谷", "可見西班牙式路樁|部分橋梁護欄為紅色",
  ]],
  ["秘魯", "Peru", "🇵🇪", "america", "peru", [
    "多見西班牙語|價目可見 S/ 貨幣符號", "靠右行駛", "部分路標立柱以黑白條紋辨識",
    "一般車輛常見白牌|部分地區常見三輪計程車", "西部沿海有乾旱沙漠|內陸可見安地斯高地", "可見三角水泥路樁|部分護欄塗黑黃條紋|電線桿底部有時有漆色",
  ]],
  ["哥倫比亞", "Colombia", "🇨🇴", "america", "colombia", [
    "招牌多用西班牙語", "靠右行駛", "可查看路牌背面的十字形支撐",
    "私人車常見黃色車牌", "部分城市和公路位於多山地區", "",
  ]],
  ["澳洲", "Australia", "🇦🇺", "oceania", "australia", [
    "多見英文", "靠左行駛|常見白色道路標線", "讓路牌常為黑字|速限圓圈常印在白色矩形牌上|方向牌常為綠底",
    "車牌樣式隨州而變|部分街景可能看見長天線", "內陸一些地區可見乾旱紅土", "路樁可見紅色反光片|南澳可留意兩條鋼梁夾混凝土的 Stobie 電桿",
  ]],
  ["紐西蘭", "New Zealand", "🇳🇿", "oceania", "new-zealand", [
    "多見英文，也可留意毛利語地名", "靠左行駛|路面有時可見白色讓路三角形", "讓路牌常用紅字|速限圓牌通常無外加白色矩形背板",
    "多見白底車牌", "北島部分地區有起伏草丘|南島可見雪山|南島部分西部地區有溫帶雨林", "可見白色路樁與紅色條帶|常見混凝土電線桿",
  ]],
  ["萬那杜", "Vanuatu", "🇻🇺", "oceania", "vanuatu", [
    "", "安布里姆島的部分影像可見未鋪裝泥土車轍", "",
    "安布里姆島部分影像使用第三代街景車拍攝", "可見火山形成的深色土壤|東側部分海岸有黑沙灘|可見茂密的熱帶雨林", "",
  ]],
  ["北馬里亞納群島", "Northern Mariana Islands", "🇲🇵", "oceania", "northern-mariana-islands", [
    "一些商業招牌可見東亞文字", "部分道路可見密集的路面反光片", "可留意藍色街牌",
    "部分街景天線接近鏡頭", "熱帶植被茂密|可見開鮮紅花的鳳凰木", "部分木電線桿頂端有橫桿",
  ]],
  ["美屬薩摩亞", "American Samoa", "🇦🇸", "oceania", "american-samoa", [
    "", "村內小路可見水泥鋪面", "",
    "圖圖伊拉島部分街景可見生鏽的黑色貨車|馬努阿群島部分街景可見銀灰色貨車", "熱帶山地|大片棕櫚樹|村落常見單層鐵皮屋頂建築", "",
  ]],
  ["柬埔寨", "Cambodia", "🇰🇭", "asia", "cambodia", [
    "招牌可見高棉文字，留意字母下方的附標", "靠右行駛|常見黃色中央線|鄉間可見未鋪裝路面", "部分轉彎指示牌使用黑底黃箭頭|路旁有時可見石質標記", "部分街景可見拍攝車天線", "", "各地路樁外型不一，可搭配文字與路牌比對",
  ]],
  ["寮國", "Laos", "🇱🇦", "asia", "laos", [
    "招牌可見筆畫圓潤的寮文", "靠右行駛", "停車牌可見寮文", "常見黃色車牌|部分街景可見銀色拍攝車的車頂架", "城鎮與鄉間都可留意佛寺", "方形水泥電線桿可見小孔|路緣可見彩色條紋",
  ]],
  ["波蘭", "Poland", "🇵🇱", "europe", "poland", [
    "波蘭語可見 ł、ą、ę", "常見雙白實線", "警告牌可見黃底細紅框|方向牌可見綠底", "", "", "部分白色護柱有一圈紅色條帶|有多孔水泥電線桿",
  ]],
  ["葡萄牙", "Portugal", "🇵🇹", "europe", "portugal", [
    "找葡萄牙語常見的 ã 或 ção|街名可見 Rua", "", "可見白底黑箭頭的方向牌|轉彎可見黑底黃箭頭", "", "部分鄉郊可見桉樹林", "可見梯狀開孔的混凝土電線桿",
  ]],
  ["芬蘭", "Finland", "🇫🇮", "europe", "finland", [
    "街名常以 tie 或 katu 結尾", "外側線可見實心白線", "警告牌可見黃底", "", "", "可見黑白長條路樁|雪樁可見窄白條",
  ]],
  ["瑞士", "Switzerland", "🇨🇭", "europe", "switzerland", [
    "不同地區可見德語、法語或義大利語", "可留意黃色行人穿越道", "部分城鎮入口牌帶金屬外框", "白色前牌常較小|部分街景影像的鏡頭位置較低", "一些地區可見阿爾卑斯山與狹長山谷", "路樁可見黑白相間的款式",
  ]],
  ["捷克", "Czechia", "🇨🇿", "europe", "czechia", [
    "捷克文常見 ř；和斯洛伐克文對照時可優先找它", "", "彎道可見紅白箭頭牌", "", "部分建築可見菱形屋瓦", "路樁正面可見兩片橘色反光片|與斯洛伐克同樣可見並排的水泥電線桿",
  ]],
  ["丹麥", "Denmark", "🇩🇰", "europe", "denmark", [
    "街名常以 vej 結尾|可看 æ、ø、å", "可見雙白實線|外側線有時是小白方塊", "一些方向牌較低，外面包有管框", "", "部分街區常見紅磚房屋", "白色路樁可見橘色條紋",
  ]],
  ["希臘", "Greece", "🇬🇷", "europe", "greece", [
    "招牌常用希臘字母，有時附拉丁字母拼法", "可留意褪色的雙白實線", "彎道可見黑底白箭頭", "", "", "可見高大的深棕色木電線桿|少數桿頂呈豎琴形",
  ]],
  ["克羅埃西亞", "Croatia", "🇭🇷", "europe", "croatia", [
    "留意克羅埃西亞文中的 č、ć、đ", "", "可見黃底黑框方向牌|彎道導向牌可見紅箭頭", "部分車輛可見 HR 國別標記", "", "可見有交錯掛鉤的電線桿",
  ]],
  ["羅馬尼亞", "Romania", "🇷🇴", "europe", "romania", [
    "招牌可見 ă、ș、ț 等字母", "部分道路外側可見短虛線|中線有時特別粗", "可找黃色城鎮入口牌|可見藍色箭頭方向牌", "", "", "有些水泥電桿底部開孔|部分樹木或電線桿根部塗白",
  ]],
  ["愛爾蘭", "Ireland", "🇮🇪", "europe", "ireland", [
    "雙語指示牌常用斜體顯示愛爾蘭語", "靠左行駛|路肩可見黃色虛線", "警告牌可見黃色菱形|讓路牌可寫 YIELD", "一般車前後都常見白牌，可和英國的黃色後牌比較", "", "可見綠白相間的路樁",
  ]],
  ["斯洛伐克", "Slovakia", "🇸🇰", "europe", "slovakia", [
    "留意斯洛伐克文的 ľ 或 ô", "", "可見紅白轉彎箭頭牌", "", "鄉間部分屋頂用菱形瓦片", "常見橙色雙反光片|部分道路用加寬 B 型護欄",
  ]],
  ["斯洛維尼亞", "Slovenia", "🇸🇮", "europe", "slovenia", [
    "路牌可出現 č、š、ž", "部分道路可見較長的外側虛線", "可見黃底黑邊方向牌|里程牌有時以黃色框標路號", "", "部分地區常見森林與阿爾卑斯式木屋", "路樁正面可見鮮紅反光片",
  ]],
  ["納米比亞", "Namibia", "🇳🇦", "africa", "namibia", [
    "", "靠左行駛|外側可見單黃線，中央可見白線", "綠底方向牌可配黃色路號", "", "溫荷克周邊常見乾燥起伏的丘陵|部分北部地區植被更濃密", "有些路段可見小石柱",
  ]],
  ["奈及利亞", "Nigeria", "🇳🇬", "africa", "nigeria", [
    "店家橫幅有時會列出州名或城市", "部分道路標線不清楚或缺失", "", "一些車牌模糊後呈綠色與短形|部分拍攝畫面可見隨行警車", "可見單層房屋搭配金屬屋頂", "可見柱身有凹槽的混凝土電桿",
  ]],
  ["盧安達", "Rwanda", "🇷🇼", "africa", "rwanda", [
    "", "靠右行駛", "", "一些街景影像中，拍攝車車身大面積被模糊", "不少地區可見連續丘陵", "可見紅白圓柱路樁|部分市區路緣塗成黑白相間",
  ]],
  ["賴索托", "Lesotho", "🇱🇸", "africa", "lesotho", [
    "", "靠左行駛|可見黃外線配白中線|部分公路有三重中央線", "", "部分車牌使用藍色字樣", "多山且常見開闊短草地|可見圓形茅草屋", "",
  ]],
  ["史瓦帝尼", "Eswatini", "🇸🇿", "africa", "eswatini", [
    "", "公路可見黃色外側線和三白中線", "幹線路號可找 MR 開頭", "部分車可見長形綠牌", "西部有金黃色長草山坡|有些路段可見松林種植區", "可見深棕木電線桿|路旁有時可見混凝土公車站",
  ]],
  ["坦尚尼亞", "Tanzania", "🇹🇿", "africa", "tanzania", [
    "", "", "", "", "吉力馬札羅山影像可見高海拔裸岩|貢貝低處可見茂密叢林|坦干伊喀湖有從船上拍攝的視角", "",
  ]],
  ["馬達加斯加", "Madagascar", "🇲🇬", "africa", "madagascar", [
    "可留意法語和馬拉加斯語", "部分島上聚落可見沙土路", "", "", "西部一些沿岸可見棕櫚、沙地與低矮灌木", "",
  ]],
  ["埃及", "Egypt", "🇪🇬", "africa", "egypt", [
    "標誌常可見阿拉伯文", "", "", "", "一些徒步全景可辨認吉薩金字塔|古蹟周邊常見淺色砂岩", "",
  ]],
  ["馬利", "Mali", "🇲🇱", "africa", "mali", [
    "", "", "", "", "部分街景在乾燥沙質地帶|可留意泥磚牆伸出木樑的清真寺", "",
  ]],
  ["聖多美普林西比", "São Tomé and Príncipe", "🇸🇹", "africa", "sao-tome-and-principe", [
    "文字常用葡萄牙語", "", "", "部分普林西比島影像可見藍色車頂與銀色架", "多處為熱帶雨林，路旁可留意香蕉樹|聖多美島南部可見油棕種植區", "些許木電桿底部有藍色與 CST 字樣",
  ]],
];

const featuredCountries = countryRows.map(([name, english, flag, region, slug, entries]) => ({
  name, english, flag, region, slug,
  clues: entries.map(entry => entry ? entry.split("|") : []),
  source: `https://mapsensei.com/zh/${slug}/`,
}));

// ISO 3166-1 entries grouped for the atlas. South and North America share one filter.
const atlasCodes = {
  asia: "AF AM AZ BD BH BN BT CC CN CX CY GE HK ID IL IN IO IQ IR JO JP KG KH KP KR KW KZ LA LB LK MM MN MO MV MY NP OM PH PK PS QA SA SG SY TH TJ TL TM TR TW AE UZ VN YE ZZ",
  europe: "AD AL AT AX BA BE BG BY CH CZ DE DK EE ES FI FO FR GB GG GI GR HR HU IE IM IS IT JE LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS RU SE SI SJ SK SM UA VA XK",
  africa: "AO BF BI BJ BW CD CF CG CI CM CV DJ DZ EG EH ER ET GA GH GM GN GQ GW KE KM LR LS LY MA MG ML MR MU MW MZ NA NE NG RE RW SC SD SH SL SN SO SS ST SZ TD TG TN TZ UG YT ZA ZM ZW",
  america: "AG AI AR AW BB BL BM BO BQ BR BS BZ CA CL CO CR CU CW DM DO EC FK GD GF GL GP GT GY HN HT JM KN KY LC MF MQ MS MX NI PA PE PM PR PY SR SV SX TC TT US UY VC VE VG VI",
  oceania: "AS AU CK FJ FM GU KI MH MP NC NF NR NU NZ PF PG PN PW SB TK TO TV UM VU WF WS",
  antarctica: "AQ BV GS HM TF",
};

const southeastCodes = new Set("BN KH ID LA MY MM PH SG TH TL VN".split(" "));
const zhNames = new Intl.DisplayNames(["zh-Hant-TW"], {type: "region"});
const enNames = new Intl.DisplayNames(["en"], {type: "region"});
const geographicNotes = {
  BN: ["汶萊", "汶萊官方語言是馬來語，英語也廣泛使用。遇到馬來文時可再找 Bandar Seri Begawan 等地名。", "https://www.information.gov.bn/Pages/AboutBrunei.aspx"],
  MM: ["緬甸", "可留意緬甸文，例如「မြန်မာ」。地名也可能以 Yangon 或 Nay Pyi Taw 等拉丁字母拼寫出現。", "https://www.myanmarmissionnewyork.org/about-myanmar"],
  TL: ["東帝汶", "德頓語與葡萄牙語都是官方語言。遇到葡萄牙文時，可以再找 Díli 等當地地名。", "https://timor-leste.gov.tl/?lang=en&p=547"],
};
const flagOffset = 0x1f1a5;

function flagFor(code) {
  return String.fromCodePoint(...[...code].map(letter => flagOffset + letter.charCodeAt(0)));
}

const featuredByFlag = new Map(featuredCountries.map(country => [country.flag, country]));
const referenceSource = "https://github.com/mariuspatru/restcountries/blob/main/all-countries-v3.1.json";
const referenceByCode = new Map(countryReferenceRows.map(row => [row[0], row]));
const alpha2ByAlpha3 = new Map(countryReferenceRows.map(([code, alpha3]) => [alpha3, code]));
const languageNames = new Intl.DisplayNames([t("zh-Hant-TW", "en")], {type: "language", fallback: "none"});
const listNames = new Intl.ListFormat(t("zh-Hant-TW", "en"), {style: "long", type: "conjunction"});
function chineseRegionName(code) {
  return code === "CN" ? "中國" : zhNames.of(code);
}
const subregionsZh = {
  "Northern Africa": "北非", "Eastern Africa": "東非", "Middle Africa": "中部非洲", "Southern Africa": "南部非洲", "Western Africa": "西非",
  "Central America": "中美洲", "North America": "北美洲", "South America": "南美洲", Caribbean: "加勒比海",
  "Central Asia": "中亞", "Eastern Asia": "東亞", "South-Eastern Asia": "東南亞", "Southern Asia": "南亞", "Western Asia": "西亞",
  "Central Europe": "中歐", "Eastern Europe": "東歐", "Northern Europe": "北歐", "Southern Europe": "南歐", "Southeast Europe": "東南歐", "Western Europe": "西歐",
  "Australia and New Zealand": "澳紐地區", Melanesia: "美拉尼西亞", Micronesia: "密克羅尼西亞", Polynesia: "玻里尼西亞", Antarctic: "南極地區",
};

function referenceClues(code, region) {
  const [, , languages, placeNames, domains, side, landlocked, borders, subregion] =
    referenceByCode.get(code) ?? [code, "", [], [], [], null, false, [], ""];
  const [supplementSource, examples] = supplementaryClues[code] ?? [];
  const languagesOnSigns = listNames.format(languages.map(([id, label]) => languageNames.of(id) ?? label).slice(0, 4));
  const localNames = listNames.format(placeNames);
  const domainNames = listNames.format(domains);
  const neighbors = borders.map(alpha3 => alpha2ByAlpha3.get(alpha3)).filter(Boolean).map(alpha2 => {
    return alpha2 === "TW" ? t("臺灣", "Taiwan") : t(chineseRegionName(alpha2), enNames.of(alpha2));
  });
  const area = t(subregionsZh[subregion] ?? regionNames[region], subregion || regionNames[region]);
  const localExamples = examples?.map(([zh, en]) => t(zh, en)) ?? [];
  const writing = languagesOnSigns ? [
    t(`語言線索可先留意${languagesOnSigns}，再找地名交叉確認。`, `Look for ${languagesOnSigns}, then check a place name to confirm the location.`),
  ] : [];
  const road = side ? [side === "left" ? t("行車靠左。", "Traffic keeps left.") : t("行車靠右。", "Traffic keeps right.")] : [];
  const signs = [];
  if (localNames) signs.push(t(`路牌或地址出現 ${localNames} 時，可先在地圖查這個地名。`, `If a road sign or address mentions ${localNames}, look up the place name on the map.`));
  if (domainNames) signs.push(t(`店家招牌的網址可能以 ${domainNames} 結尾。`, `Check shop signs and printed web addresses for ${domainNames}.`));
  const terrain = [landlocked ? t(`位於${area}，沒有海岸線。`, `This is a landlocked location in ${area}.`) : t(`地圖定位可從${area}開始查找。`, `Start your map search in ${area}.`)];
  if (neighbors.length) terrain.push(t(`地圖上可用陸上鄰地（例如${listNames.format(neighbors.slice(0, 3))}）縮小範圍。`, `Use nearby borders, such as those with ${listNames.format(neighbors.slice(0, 3))}, to narrow your map search.`));
  if (localExamples.length) {
    if (localExamples.length === 3) {
      writing.unshift(localExamples[0]);
      signs.unshift(localExamples[1]);
    } else {
      signs.unshift(localExamples[0]);
    }
    terrain.unshift(localExamples[localExamples.length - 1]);
  }
  return {axes: [writing, road, signs, [], terrain, []], supplementSource};
}

const countries = Object.entries(atlasCodes).flatMap(([region, codes]) => codes.split(" ").map(code => {
  const flag = code === "ZZ" ? "⛰" : flagFor(code);
  const note = geographicNotes[code];
  const featured = featuredByFlag.get(flag);
  const entry = featured ?? {
    name: code === "ZZ" ? "錫亞琴冰川" : note?.[0] ?? chineseRegionName(code),
    english: code === "ZZ" ? "Siachen Glacier" : enNames.of(code), flag, region,
    slug: code.toLowerCase(), clues: clueAxes.map((_, index) => index === 0 && note ? [note[1]] : []),
    source: note?.[2] ?? null,
  };
  const localizedClues = english ? englishCountryClues[entry.slug] : null;
  const curated = localizedClues ? localizedClues.map(clue => clue ? clue.split("|") : []) : entry.clues;
  const {axes, supplementSource} = referenceClues(code, region);
  return {
    ...entry,
    name: t(entry.name, entry.english),
    alternateName: entry.name,
    clues: curated.map((clues, index) => clues.length ? clues : axes[index]),
    source: entry.source ?? supplementSource ?? referenceSource,
    supplementSource,
    referenceSource: referenceByCode.has(code) ? referenceSource : supplementSource,
    featured: Boolean(entry.source || supplementSource),
    code,
    southeast: southeastCodes.has(code),
  };
}));
