// Region entries list a local name, English name, and searchable map anchors.
function divisionRows(rows) {
  return rows.trim().split("\n").map(line => line.trim().split("|"));
}

const regionalProfiles = {
  TW: {
    count: ["22 縣市", "22 cities and counties"],
    method: [
      "先讀地址上的「市／縣」，再讀「區／鄉／鎮」。街牌只顯示同名路段時，在招牌找完整地址。以下分區供遊戲查找，縣市名以內政部名錄為準。",
      "Read the city or county first, followed by the district or township. If the street name is common, look for a complete address on a sign. The groups below are for practice, while the city and county names follow the Ministry of the Interior.",
    ],
    sources: [
      ["內政部縣市名錄", "Ministry of the Interior city and county list", "https://www.moi.gov.tw/News_toggle3.aspx?_CSN=1631&n=8359&sms=9015"],
      ["公路局省道路線表", "Highway Bureau route table", "https://www.thb.gov.tw/News.aspx?PageSize=200&n=455&page=1&sms=13741"],
      ["MapSensei 臺灣街景", "MapSensei Taiwan guide", "https://mapsensei.com/zh/taiwan/"],
    ],
    groups: [
      {
        name: ["北部", "North"],
        clue: ["先辨臺北、新北和基隆的行政區名。山海交界常讓三地看起來相似，看到「中山路」這種常見路名時，改找地址開頭、交流道或車站名。", "Start with the district name to separate Taipei, New Taipei and Keelung. Mountains and coast can look similar. With a common street name, look for the city at the start of the address, an interchange or a station."],
        members: divisionRows(`
          臺北市|Taipei City|信義 Xinyi、士林 Shilin、文山 Wenshan
          新北市|New Taipei City|板橋 Banqiao、淡水 Tamsui、瑞芳 Ruifang
          基隆市|Keelung City|仁愛 Ren’ai、中正 Zhongzheng、八斗子 Badouzi
          桃園市|Taoyuan City|中壢 Zhongli、大溪 Daxi、龍潭 Longtan
          新竹市|Hsinchu City|東區 East District、香山 Xiangshan
          新竹縣|Hsinchu County|竹北 Zhubei、湖口 Hukou、內灣 Neiwan
          宜蘭縣|Yilan County|礁溪 Jiaoxi、羅東 Luodong、蘇澳 Su’ao
        `),
      },
      {
        name: ["中部", "Central"],
        clue: ["西側平原和內陸山區的地貌能先限縮方向，但臺中同時有海線和山區。找「清水」「東勢」等地名再看地圖。若地址寫「市」，還要確認前一層是縣還是直轄市。", "Use coastal plain versus inland mountains as a starting point. Taichung has both, so look up names such as Qingshui or Dongshi. Check the parent jurisdiction when an address ends with City."],
        members: divisionRows(`
          苗栗縣|Miaoli County|頭份 Toufen、三義 Sanyi、卓蘭 Zhuolan
          臺中市|Taichung City|清水 Qingshui、豐原 Fengyuan、東勢 Dongshi
          彰化縣|Changhua County|鹿港 Lukang、員林 Yuanlin、二林 Erlin
          南投縣|Nantou County|埔里 Puli、草屯 Caotun、水里 Shuili
          雲林縣|Yunlin County|斗六 Douliu、虎尾 Huwei、北港 Beigang
        `),
      },
      {
        name: ["南部", "South"],
        clue: ["嘉義市與嘉義縣要先讀地址全名。台 18 線從嘉義縣太保經嘉義市往阿里山，單靠台 18 路號無法分市、縣。去找太保、東區、番路等下層地名。", "Read the full address to separate Chiayi City from Chiayi County. Provincial Highway 18 runs from Taibao in the county through the city toward Alishan. Look for lower-level names such as Taibao, East District or Fanlu."],
        members: divisionRows(`
          嘉義市|Chiayi City|東區 East District、西區 West District
          嘉義縣|Chiayi County|太保 Taibao、朴子 Puzi、阿里山 Alishan
          臺南市|Tainan City|安平 Anping、新營 Xinying、玉井 Yujing
          高雄市|Kaohsiung City|左營 Zuoying、旗山 Qishan、美濃 Meinong
          屏東縣|Pingtung County|潮州 Chaozhou、恆春 Hengchun、枋寮 Fangliao
        `),
      },
      {
        name: ["花東", "Hualien and Taitung"],
        clue: ["台 9 線沿花東縱谷南下，台 11 線較靠海。兩條路都跨花蓮與臺東，海岸或縱谷只回答你在哪條走廊。再找瑞穗、玉里、池上或成功等地名確認縣界的哪一側。", "Provincial Highway 9 follows the East Rift Valley and Highway 11 stays closer to the coast. Both cross Hualien and Taitung. Use names like Ruisui, Yuli, Chishang or Chenggong to identify which side of the county line you are on."],
        members: divisionRows(`
          花蓮縣|Hualien County|秀林 Xiulin、瑞穗 Ruisui、玉里 Yuli
          臺東縣|Taitung County|池上 Chishang、成功 Chenggong、太麻里 Taimali
        `),
      },
      {
        name: ["離島", "Outlying islands"],
        clue: ["先找港口、島名或鄉鎮名，再用岸線確認。馬公、西嶼指向澎湖，金城、烈嶼指向金門，南竿、北竿指向連江。只看到海岸時先不要猜島。", "Look for a port, island or township name, then check the coastline. Magong and Xiyu point to Penghu. Jincheng and Lieyu point to Kinmen. Nangan and Beigan point to Lienchiang."],
        members: divisionRows(`
          澎湖縣|Penghu County|馬公 Magong、西嶼 Xiyu、白沙 Baisha
          金門縣|Kinmen County|金城 Jincheng、金沙 Jinsha、烈嶼 Lieyu
          連江縣|Lienchiang County|南竿 Nangan、北竿 Beigan、東引 Dongyin
        `),
      },
    ],
  },
  JP: {
    count: ["47 都道府縣", "47 prefectures"],
    method: [
      "先在店家地址、警察署或消防署名稱找「都／道／府／県」，再用市町村名查地圖。藍色六角路牌常是地方道路，號碼可能跨都道府縣重複，別跳過地名。分組把沖繩獨立列出，方便練習。",
      "Find the prefecture in an address or on a police or fire station sign, then match the municipality. Blue hexagonal prefectural route numbers may repeat across prefectures, so keep the destination name. Okinawa is grouped separately for practice.",
    ],
    sources: [
      ["日本政府 47 都道府縣圖", "Japan government prefecture map", "https://www.e-stat.go.jp/stat-search/file-download?fileKind=2&statInfId=000031369035"],
      ["日本觀光局地區指南", "Japan National Tourism Organization region guide", "https://faq.japan-travel.jnto.go.jp/en/destinations/"],
      ["MapSensei 日本道路與地景", "MapSensei Japan roads and landscapes", "https://mapsensei.com/zh/japan/"],
    ],
    groups: [
      {
        name: ["北海道", "Hokkaido"],
        clue: ["農地開闊、冬季設施或高架路肩箭頭可先考慮北海道，但東北也常下雪。用札幌、旭川、帯広等地名鎖定道內區域。", "Open farmland and overhead snow-country road-edge markers can suggest Hokkaido. Tohoku is also snowy, so verify with names such as Sapporo, Asahikawa or Obihiro."],
        members: divisionRows(`
          北海道|Hokkaido|札幌 Sapporo、旭川 Asahikawa、帯広 Obihiro、函館 Hakodate
        `),
      },
      {
        name: ["東北", "Tohoku"],
        clue: ["本州北部的積雪與農地可提示東北。先用青森、仙台、盛岡等路牌目標定位，再看你是在日本海側或太平洋側。", "Snow and farmland in northern Honshu can suggest Tohoku. Use destinations like Aomori, Sendai and Morioka, then check whether the route is on the Sea of Japan or Pacific side."],
        members: divisionRows(`
          青森縣|Aomori|青森 Aomori、弘前 Hirosaki、八戸 Hachinohe
          岩手縣|Iwate|盛岡 Morioka、釜石 Kamaishi
          宮城縣|Miyagi|仙台 Sendai、石巻 Ishinomaki
          秋田縣|Akita|秋田 Akita、横手 Yokote
          山形縣|Yamagata|山形 Yamagata、酒田 Sakata
          福島縣|Fukushima|郡山 Koriyama、会津若松 Aizuwakamatsu
        `),
      },
      {
        name: ["關東", "Kanto"],
        clue: ["密集通勤鐵路與住宅只能先猜首都圈。東京都的區、横浜、千葉市或さいたま市的地址，比建築密度更能分出都縣。", "Dense railway suburbs can suggest Greater Tokyo, but they do not identify the prefecture. Read Tokyo ward names or look for Yokohama, Chiba or Saitama in the address."],
        members: divisionRows(`
          東京都|Tokyo|新宿 Shinjuku、八王子 Hachioji
          神奈川縣|Kanagawa|横浜 Yokohama、川崎 Kawasaki
          埼玉縣|Saitama|さいたま Saitama、川越 Kawagoe
          千葉縣|Chiba|千葉 Chiba、成田 Narita
          茨城縣|Ibaraki|水戸 Mito、つくば Tsukuba
          栃木縣|Tochigi|宇都宮 Utsunomiya、日光 Nikko
          群馬縣|Gunma|前橋 Maebashi、高崎 Takasaki
        `),
      },
      {
        name: ["中部", "Chubu"],
        clue: ["先把日本海側、中央山區、太平洋側分開。新潟、富山和金沢可幫你找日本海側，松本與甲府可查山區，静岡與浜松可查太平洋側。", "Separate the Sea of Japan coast, central mountains and Pacific side. Names like Niigata, Toyama and Kanazawa point to the western coast, while Matsumoto and Kofu point inland and Shizuoka or Hamamatsu toward the Pacific."],
        members: divisionRows(`
          新潟縣|Niigata|新潟 Niigata、長岡 Nagaoka
          富山縣|Toyama|富山 Toyama、高岡 Takaoka
          石川縣|Ishikawa|金沢 Kanazawa、輪島 Wajima
          福井縣|Fukui|福井 Fukui、敦賀 Tsuruga
          山梨縣|Yamanashi|甲府 Kofu、富士吉田 Fujiyoshida
          長野縣|Nagano|長野 Nagano、松本 Matsumoto
          岐阜縣|Gifu|岐阜 Gifu、高山 Takayama
          靜岡縣|Shizuoka|静岡 Shizuoka、浜松 Hamamatsu
          愛知縣|Aichi|名古屋 Nagoya、豊田 Toyota
        `),
      },
      {
        name: ["近畿", "Kansai"],
        clue: ["大阪和京都各是一個府，神戸在兵庫縣。高速公路和鐵路牌會把遠處城市列為方向目標，要再用路邊地址判斷所在地。此處將三重歸入近畿分組。", "Osaka and Kyoto are prefectures, while Kobe is in Hyogo. Rail and highway signs can list destinations far away, so verify with a roadside address. Mie is grouped with Kansai here."],
        members: divisionRows(`
          大阪府|Osaka|大阪 Osaka、堺 Sakai
          京都府|Kyoto|京都 Kyoto、舞鶴 Maizuru
          兵庫縣|Hyogo|神戸 Kobe、姫路 Himeji
          滋賀縣|Shiga|大津 Otsu、彦根 Hikone
          奈良縣|Nara|奈良 Nara、橿原 Kashihara
          和歌山縣|Wakayama|和歌山 Wakayama、新宮 Shingu
          三重縣|Mie|津 Tsu、四日市 Yokkaichi、伊勢 Ise
        `),
      },
      {
        name: ["中國地方", "Chugoku"],
        clue: ["這是本州西端的日本地區。山陰側可用鳥取、松江等目的地索引，山陽側可用岡山、広島、下関等方向確認。", "This is western Honshu. Tottori and Matsue are useful Sea of Japan anchors. Okayama, Hiroshima and Shimonoseki help you narrow the southern corridor."],
        members: divisionRows(`
          鳥取縣|Tottori|鳥取 Tottori、米子 Yonago
          島根縣|Shimane|松江 Matsue、出雲 Izumo
          岡山縣|Okayama|岡山 Okayama、倉敷 Kurashiki
          廣島縣|Hiroshima|広島 Hiroshima、尾道 Onomichi
          山口縣|Yamaguchi|山口 Yamaguchi、下関 Shimonoseki
        `),
      },
      {
        name: ["四國", "Shikoku"],
        clue: ["先找島內四個主要方向點：東側德島、北側高松、西側松山、南側高知。橋樑方向可以提示跨海聯絡線，但要用你所在一側的街道地址確認。", "Use Tokushima in the east, Takamatsu in the north, Matsuyama in the west and Kochi in the south as map anchors. A bridge can help identify a crossing, but check the address on your side."],
        members: divisionRows(`
          德島縣|Tokushima|徳島 Tokushima、鳴門 Naruto
          香川縣|Kagawa|高松 Takamatsu、丸亀 Marugame
          愛媛縣|Ehime|松山 Matsuyama、今治 Imabari
          高知縣|Kochi|高知 Kochi、四万十 Shimanto
        `),
      },
      {
        name: ["九州", "Kyushu"],
        clue: ["先從北側福岡、中央熊本，到南側鹿児島定位。火山和溫泉可能出現在多縣，看到阿蘇、別府、桜島等地名才足以縮小。", "Use Fukuoka in the north, Kumamoto in the center, and Kagoshima in the south as anchors. Volcanoes and hot springs span several prefectures. Look for names such as Aso, Beppu or Sakurajima."],
        members: divisionRows(`
          福岡縣|Fukuoka|福岡 Fukuoka、北九州 Kitakyushu
          佐賀縣|Saga|佐賀 Saga、唐津 Karatsu
          長崎縣|Nagasaki|長崎 Nagasaki、佐世保 Sasebo
          熊本縣|Kumamoto|熊本 Kumamoto、阿蘇 Aso
          大分縣|Oita|大分 Oita、別府 Beppu
          宮崎縣|Miyazaki|宮崎 Miyazaki、延岡 Nobeoka
          鹿兒島縣|Kagoshima|鹿児島 Kagoshima、桜島 Sakurajima
        `),
      },
      {
        name: ["沖繩", "Okinawa"],
        clue: ["亞熱帶植被只能把候選縮到南方。找到那覇或名護時查沖繩本島，看到石垣或宮古島時就要改查其他島嶼。", "Subtropical vegetation only narrows the guess southward. Naha or Nago points to Okinawa’s main island. Ishigaki or Miyakojima points to a different island."],
        members: divisionRows(`
          沖繩縣|Okinawa|那覇 Naha、名護 Nago、石垣 Ishigaki、宮古島 Miyakojima
        `),
      },
    ],
  },
  US: {
    count: ["50 州＋華盛頓特區", "50 states + Washington, DC"],
    method: [
      "先在商家地址找「城市＋兩字母州碼」或在路牌找州名。州道號碼可以重複。紅藍州際公路盾牌也常跨多州，用出口、目的地與里程縮到路段。以下採美國人口普查局九分區。",
      "Start with a city and two-letter state abbreviation in a business address, or a state name on a road sign. State route numbers repeat, and Interstate shields often recur across states. Use exits, destinations and mile markers to identify the segment. The groups follow the nine Census divisions.",
    ],
    sources: [
      ["美國人口普查局九分區", "US Census regions and divisions", "https://www.census.gov/programs-surveys/economic-census/geographies/levels/2022-levels.html"],
      ["USPS 州名縮寫", "USPS state abbreviations", "https://pe.usps.com/text/pub28/28apb.htm"],
      ["FHWA 州際公路編號", "FHWA Interstate numbering", "https://www.fhwa.dot.gov/programadmin/interstate.cfm"],
      ["MapSensei 美國州別街景", "MapSensei US roadside and state clues", "https://mapsensei.com/zh/united-states/"],
    ],
    groups: [
      {
        name: ["新英格蘭", "New England"],
        clue: ["沿岸小鎮和森林丘陵常見於多州。優先看 MA、ME、VT 等州碼。Boston 與 Providence 都在大西洋沿岸走廊附近，州碼比房屋外觀更能分辨。", "Coastal towns and wooded hills recur across states. Look for MA, ME or VT in an address. Boston and Providence are both on the Atlantic corridor, so the state abbreviation is more useful than the house style."],
        members: divisionRows(`
          康乃狄克州|Connecticut|CT · Hartford、New Haven
          緬因州|Maine|ME · Portland、Bangor
          麻薩諸塞州|Massachusetts|MA · Boston、Worcester
          新罕布夏州|New Hampshire|NH · Manchester、Concord
          羅德島州|Rhode Island|RI · Providence、Newport
          佛蒙特州|Vermont|VT · Burlington、Montpelier
        `),
      },
      {
        name: ["中大西洋", "Middle Atlantic"],
        clue: ["同一片大型都市圈可能跨 NY、NJ、PA。先找地址州碼、橋樑與州界牌。只看見 New York 的方向牌時，仍有可能位於紐澤西州。", "Urban areas can straddle NY, NJ and PA. Check the state abbreviation, bridge names and state-line signs. A directional sign for New York can stand in New Jersey."],
        members: divisionRows(`
          紐澤西州|New Jersey|NJ · Newark、Trenton
          紐約州|New York|NY · Albany、Buffalo、New York City
          賓夕法尼亞州|Pennsylvania|PA · Philadelphia、Pittsburgh
        `),
      },
      {
        name: ["東北中部", "East North Central"],
        clue: ["大湖區先找湖岸與城市相對位置。芝加哥、密爾瓦基、底特律和克里夫蘭都靠近大湖，但分屬不同州。若沒看到湖，利用城市名和州碼即可縮小。", "In the Great Lakes region, start with the lake and its position relative to the city. Chicago, Milwaukee, Detroit and Cleveland are near the lakes in different states. Inland, use the city and state abbreviation."],
        members: divisionRows(`
          伊利諾州|Illinois|IL · Chicago、Springfield
          印第安納州|Indiana|IN · Indianapolis、Fort Wayne
          密西根州|Michigan|MI · Detroit、Lansing
          俄亥俄州|Ohio|OH · Columbus、Cleveland
          威斯康辛州|Wisconsin|WI · Milwaukee、Madison
        `),
      },
      {
        name: ["西北中部", "West North Central"],
        clue: ["大平原上相似的農田能延伸幾個州。用州碼、城市與公路編號組合。Kansas City 可能指密蘇里州或堪薩斯州一側，務必看 MO／KS 或州界指示。", "Similar farm scenery can cross several Great Plains states. Combine a state abbreviation, town and highway number. Kansas City can refer to either side of the Missouri–Kansas line. Check MO, KS or a state-line marker."],
        members: divisionRows(`
          愛荷華州|Iowa|IA · Des Moines、Cedar Rapids
          堪薩斯州|Kansas|KS · Wichita、Topeka
          明尼蘇達州|Minnesota|MN · Minneapolis、Duluth
          密蘇里州|Missouri|MO · St. Louis、Kansas City
          內布拉斯加州|Nebraska|NE · Omaha、Lincoln
          北達科他州|North Dakota|ND · Fargo、Bismarck
          南達科他州|South Dakota|SD · Sioux Falls、Rapid City
        `),
      },
      {
        name: ["南大西洋", "South Atlantic"],
        clue: ["先分沿海平原與阿巴拉契亞內陸，再查州名。I‑95 通過多個東岸地區，限速、車牌或棕櫚樹各自不足以確認州別。", "Separate coastal plain from the inland Appalachians, then check the state. I‑95 crosses multiple East Coast states. Speed signs, plates or palm trees alone cannot settle the state."],
        members: divisionRows(`
          德拉瓦州|Delaware|DE · Dover、Wilmington
          華盛頓哥倫比亞特區|Washington, DC|DC · Washington，不屬於任何州
          佛羅里達州|Florida|FL · Miami、Orlando
          喬治亞州|Georgia|GA · Atlanta、Savannah
          馬里蘭州|Maryland|MD · Baltimore、Annapolis
          北卡羅萊納州|North Carolina|NC · Raleigh、Charlotte
          南卡羅萊納州|South Carolina|SC · Columbia、Charleston
          維吉尼亞州|Virginia|VA · Richmond、Norfolk
          西維吉尼亞州|West Virginia|WV · Charleston、Morgantown
        `),
      },
      {
        name: ["東南中部", "East South Central"],
        clue: ["丘陵、闊葉林與農地在各州交界很難分。留意 TN、KY、AL、MS，加上城市名再定位。河岸街景可用橋名和兩岸道路比對。", "Hills, broadleaf forests and farms near state borders are hard to separate. Find TN, KY, AL or MS with a city name. For river scenes, use the bridge name and the connecting roads on each bank."],
        members: divisionRows(`
          阿拉巴馬州|Alabama|AL · Birmingham、Montgomery
          肯塔基州|Kentucky|KY · Louisville、Lexington
          密西西比州|Mississippi|MS · Jackson、Gulfport
          田納西州|Tennessee|TN · Nashville、Memphis
        `),
      },
      {
        name: ["西南中部", "West South Central"],
        clue: ["德州公路與氣候差異很大，無法靠乾燥地景判定。看到 I‑35E 或 I‑35W 時也要查地名，達拉斯與沃斯堡附近有這組分線，別把裸路號當作州別。", "Texas spans many landscapes, so dryness alone is weak. I‑35E and I‑35W split through Dallas and Fort Worth, but always check the destination as well as the number."],
        members: divisionRows(`
          阿肯色州|Arkansas|AR · Little Rock、Fayetteville
          路易斯安那州|Louisiana|LA · New Orleans、Baton Rouge
          奧克拉荷馬州|Oklahoma|OK · Oklahoma City、Tulsa
          德克薩斯州|Texas|TX · Dallas、Houston、El Paso
        `),
      },
      {
        name: ["山地", "Mountain"],
        clue: ["沙漠、盆地和高山跨州延伸。看到乾燥和裸岩時，先找路線盾牌的類型，再查 AZ、UT、NM 等州碼。地名與道路走向通常比土色可靠。", "Desert, basins and high mountains cross state lines. When the landscape is dry and rocky, identify the route shield and look for AZ, UT, NM or another state abbreviation. A named destination or road bearing is stronger than soil color."],
        members: divisionRows(`
          亞利桑那州|Arizona|AZ · Phoenix、Flagstaff
          科羅拉多州|Colorado|CO · Denver、Colorado Springs
          愛達荷州|Idaho|ID · Boise、Idaho Falls
          蒙大拿州|Montana|MT · Billings、Missoula
          內華達州|Nevada|NV · Las Vegas、Reno
          新墨西哥州|New Mexico|NM · Albuquerque、Santa Fe
          猶他州|Utah|UT · Salt Lake City、Moab
          懷俄明州|Wyoming|WY · Cheyenne、Casper
        `),
      },
      {
        name: ["太平洋", "Pacific"],
        clue: ["I‑5 可把候選放在加州、奧勒岡、華盛頓，不能只靠這個號碼分州。用出口和下一個城市確認。阿拉斯加及夏威夷同屬普查太平洋分區，但要另查各自道路與島名。", "I‑5 can narrow the contiguous West Coast to California, Oregon or Washington, but it does not settle the state. Check the exit and next city. Alaska and Hawaii also belong to the Census Pacific division and have their own road networks."],
        members: divisionRows(`
          阿拉斯加州|Alaska|AK · Anchorage、Fairbanks
          加利福尼亞州|California|CA · Los Angeles、Sacramento
          夏威夷州|Hawaii|HI · Honolulu、Hilo
          奧勒岡州|Oregon|OR · Portland、Eugene
          華盛頓州|Washington|WA · Seattle、Spokane
        `),
      },
    ],
  },
};

const divisionChecks = {
  "臺北市": ["看到「中山區」不能單獨判定臺北市，基隆市也有中山區。找完整市名，或比對附近車站。", "Zhongshan District alone does not identify Taipei: Keelung also has one. Read the city name or match a nearby station."],
  "新北市": ["臺北市和新北市的都市街景可以連成一片。板橋、三重、新莊是判斷新北的地址線索。", "Urban Taipei and New Taipei blend together. Banqiao, Sanchong and Xinzhuang are useful New Taipei address clues."],
  "新竹縣": ["「新竹」同時可能是市或縣。若看到竹北或湖口，先查新竹縣。只看到園區名稱時，找側邊門牌的縣市全名。", "Hsinchu can mean the city or county. Zhubei and Hukou point to the county. If a science-park sign is all you have, find the full jurisdiction in a nearby address."],
  "嘉義市": ["台 18 經過嘉義市與嘉義縣。只有路號時兩個都保留，看到地址是嘉義市東區或西區再下結論。", "Highway 18 crosses both Chiayi City and Chiayi County. Keep both possibilities until an address confirms East or West District in Chiayi City."],
  "嘉義縣": ["看到太保、番路、阿里山時，可先查嘉義縣。行駛方向標「嘉義」只代表目的地，仍要確認所在地。", "Taibao, Fanlu and Alishan point to Chiayi County. A sign pointing toward Chiayi names a destination, so confirm where you are now."],
  "花蓮縣": ["台 9 線沿縱谷找光復、瑞穗、玉里。台 11 線沿海則找豐濱。兩條路都會延伸到臺東縣，路號本身不能分縣。", "On Highway 9, check Guangfu, Ruisui and Yuli in the valley. On coastal Highway 11, look for Fengbin. Both roads continue into Taitung County."],
  "臺東縣": ["看到池上、關山，先查台 9 線的縱谷；看到長濱、成功，先查台 11 線海岸。用路號和聚落順序一起比對。", "Chishang and Guanshan suggest the Highway 9 valley corridor. Changbin and Chenggong suggest the Highway 11 coastal corridor. Match both the road number and the order of the towns."],
  "東京都": ["「東京」可能只是通往市中心的方向。看到東京都加八王子市，或新宿區的門牌，再確認你在東京都內。", "Tokyo may be a destination rather than your location. An address that names Tokyo and Hachioji, or a Shinjuku ward address, is more useful."],
  "神奈川縣": ["東京南側的都會區連成一片。若路牌寫川崎或横浜，先在神奈川找同名市，再看街上門牌確認是不是前往該市的方向。", "The metro area south of Tokyo is continuous. Kawasaki and Yokohama are Kanagawa anchors. Confirm with a local address because a sign may only be pointing toward the city."],
  "大阪府": ["大阪市和堺市都在大阪府。看到「大阪」方向牌時，再找市町村、出口或河川名，因為相鄰的兵庫與奈良也可能寫上大阪。", "Osaka and Sakai are both in Osaka Prefecture. Osaka appears as a destination from nearby Hyogo and Nara too, so look for a municipality, exit, or river name."],
  "加利福尼亞州": ["I‑5 會往北穿越俄勒岡和華盛頓。看到 Sacramento 或 Los Angeles 時，可先查加州對應出口，再看地址是否有 CA。", "I‑5 continues north through Oregon and Washington. Sacramento or Los Angeles gives you a California exit to check. Look for CA in a local address."],
  "奧勒岡州": ["Portland 也可能是緬因州的地名。遇到 I‑5、Eugene 或 OR 州碼時，三者能支持奧勒岡州。", "Portland could also refer to Maine. I‑5, Eugene, or an OR address helps confirm Oregon."],
  "華盛頓州": ["地址中的 WA 指華盛頓州，DC 指哥倫比亞特區。若方向牌只寫 Washington，找兩字母州碼或 Seattle、Spokane 等城市佐證。", "WA means Washington state, while DC means the District of Columbia. If you see Washington on its own, look for the two-letter code or a city such as Seattle or Spokane."],
  "德克薩斯州": ["達拉斯與沃斯堡可用 I‑35E／I‑35W 分線輔助定位。注意 I‑35 同樣跨很多州，還要看出口所指城市或 TX 州碼。", "I‑35E through Dallas and I‑35W through Fort Worth can help narrow the metro area. I‑35 crosses many states, so check the destination or a TX address."],
};
