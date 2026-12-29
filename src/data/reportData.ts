export interface ReferenceItem {
  number: number;
  citation: string;
  url: string;
}

export interface TableRowSimple {
  cells: string[];
}

export const PDF_ASSET_URL = '/assets/aistudio/______2758_2021_2026__________5a0ad452.pdf';

export const REPORT_META = {
  kicker: 'CORPORATE STRATEGY ANALYSIS REPORT',
  title: '路易莎咖啡 (2758)',
  subtitle: '2021–2026年企業策略分析報告',
  baseDateLabel: '報告日',
  baseDate: '2026年12月30日',
  subjectLabel: '分析對象',
  subject: '路易莎咖啡及其所屬路易莎集團',
  overviewTitle: '報告整體架構與分析邏輯',
  overviewBody:
    '本報告以路易莎咖啡及其所屬路易莎集團為分析對象，從台灣咖啡及餐飲產業的外部環境出發，逐步分析產業競爭、企業內部資源與能力，再透過 SWOT/TOWS 整合企業的優勢、劣勢、機會與威脅，最後歸納現行策略所面臨的問題，提出具體改善建議。本報告也揭露路易莎近年最重要的發展方向：多品牌布局、從咖啡業跨足全時段餐飲、直營與加盟並行、海外市場拓展，以及 AI 餐飲平台建置。',
};

export const TABLE_1_1 = {
  title: '表1-1 台灣咖啡市場規模變化與預測',
  headers: ['年度', '市場規模（新台幣億元）', '數據性質說明'],
  rows: [
    { year: '2025年', scaleText: '1,121.0', scale: 1121.0, note: '資料所列市場規模' },
    { year: '2026年', scaleText: '1,177.1', scale: 1177.1, note: '基準情境預估' },
    { year: '2030年', scaleText: '1,406.6', scale: 1406.6, note: '基準情境預估' },
  ],
  source: '資料來源：未來流通研究所（2026）；食力 foodNEXT（2026）。',
};

export const TABLE_1_2 = {
  title: '表1-2 台灣餐飲業者面臨之主要經營困境（2025年5月）',
  headers: ['經營困境', '業者占比'],
  rows: [
    { issue: '食材成本波動大', shareText: '66.4%', share: 66.4 },
    { issue: '人力短缺', shareText: '62.8%', share: 62.8 },
    { issue: '人事成本過高', shareText: '58.5%', share: 58.5 },
    { issue: '人員流動率高', shareText: '57.0%', share: 57.0 },
    { issue: '同業競爭激烈', shareText: '53.3%', share: 53.3 },
    { issue: '毛利降低', shareText: '38.7%', share: 38.7 },
  ],
  source: '資料來源：經濟部統計處《批發、零售及餐飲業經營實況調查報告》（2025）。',
};

export const CHAPTER_1_3_CHANNELS = [
  { name: '便利商店', share: 29.1, shareText: '29.1%' },
  { name: '咖啡館', share: 19.6, shareText: '19.6%' },
  { name: '非現煮咖啡', share: 18.4, shareText: '18.4%' },
];

export const TABLE_1_3 = {
  title: '表1-3 總體環境（PESTEL）影響總結',
  headers: ['外部環境', '主要變化', '對產業的影響'],
  rows: [
    { dimension: '政治與法律', changes: '食安法規、勞動法規、環保規範', impact: '營運成本增加、法規遵循' },
    { dimension: '經濟', changes: '市場成長、食材漲價、人事成本上升', impact: '市場機會、獲利壓力' },
    { dimension: '社會', changes: '咖啡普及、消費多元化、品牌體驗、永續意識', impact: '消費需求提升、品牌差異化' },
    { dimension: '科技', changes: '行動支付、線上點餐、大數據、AI應用', impact: '效率提升、數位轉型' },
    { dimension: '環境', changes: '氣候變遷、原料價格波動、減塑、節能減碳', impact: '原料供應風險、永續經營' },
  ],
};

export const CHAPTER_2_1_COMPETITORS = [
  { name: '星巴克', description: '以品牌形象、門市空間及消費體驗建立市場定位。' },
  { name: '85度C', description: '結合咖啡、蛋糕及烘焙商品。' },
  { name: 'CAFE!N', description: '透過品牌設計及產品特色建立差異化。' },
  { name: 'cama café', description: '以咖啡產品及品牌特色吸引消費者。' },
];

export const CHAPTER_2_1_STORE_COUNTS = [
  { brand: '星巴克', count: 600, label: '約600家' },
  { brand: '路易莎', count: 560, label: '約560家' },
  { brand: '85度C', count: 400, label: '近400家' },
];

export const TABLE_2_1 = {
  title: '表2-1 咖啡市場主要替代品與競爭方式',
  headers: ['替代品類型', '代表品牌／產品', '主要競爭優勢'],
  rows: [
    {
      type: '手搖飲與現萃茶',
      brands: '五十嵐、清心福全、得正',
      advantage: '口味多元、價格選擇多、社交需求',
    },
    {
      type: '能量飲料與機能飲品',
      brands: 'Red Bull、Monster、蠻牛、B群飲品',
      advantage: '提神效果、功能性需求',
    },
    {
      type: '即飲包裝飲料（RTD）',
      brands: '伯朗、貝納頌、無糖茶、氣泡水',
      advantage: '便利性高、價格較低、容易取得',
    },
    {
      type: '居家自製設備',
      brands: 'Nespresso膠囊咖啡機、全自動義式機、手沖器材',
      advantage: '自主沖煮、長期成本控制、減少外購需求',
    },
  ],
};

export const TABLE_2_2 = {
  title: '表2-2 波特五力分析總結表',
  headers: ['五力分析項目', '競爭程度', '主要原因'],
  rows: [
    {
      force: '現有競爭者的競爭程度',
      level: '高',
      reasons: '星巴克、路易莎及85度C等主要品牌皆具一定門市規模，且面臨便利商店咖啡的競爭，使市場競爭相當激烈。',
    },
    {
      force: '潛在進入者的威脅',
      level: '中',
      reasons: '咖啡產業初期進入門檻較低，但若要擴大經營規模，仍須投入大量資金並克服品牌建立與供應鏈管理等挑戰。',
    },
    {
      force: '替代品的威脅',
      level: '高',
      reasons: '手搖飲、茶類、能量飲料及便利商店飲品皆可取代咖啡，消費者具有多元的飲品選擇。',
    },
    {
      force: '供應商的議價能力',
      level: '中',
      reasons: '路易莎透過中央工廠、集中採購及部分自製模式提升供應鏈整合能力，降低對外部供應商的依賴。',
    },
    {
      force: '消費者的議價能力',
      level: '高',
      reasons: '消費者可依價格、便利性及飲品需求自由轉換品牌，且便利商店APP寄杯服務進一步提高消費者的選擇彈性。',
    },
  ],
};

export const CHAPTER_3_1_PHASES = [
  {
    title: '第一階段（2021–2022年）：鞏固連鎖咖啡市場及擴大營運規模。',
    body: '此階段受到 COVID-19 疫情、餐飲內用限制、原物料成本上漲及人力短缺等因素影響，但路易莎仍持續拓展門市、開發新品及發展新事業群。2022年合併營收達21.70億元，較2021年成長15.51%，顯示企業在疫情環境下仍維持營運成長。',
  },
  {
    title: '第二階段（2023–2024年）：從咖啡連鎖經營轉向多元化發展。',
    body: '企業持續發展既有咖啡門市，同時投入產品、服務及品牌升級，並嘗試拓展海外市場，在海外市場方面，路易莎新加坡首店於2023年12月21日開幕（在2026年已先後將品牌輸出至柬埔寨金邊與美國洛杉磯，並以「輕資產、品牌授權＋異業複合經營」為主軸推進海外市場）。然而，隨著咖啡市場競爭加劇、原物料成本波動及展店市場逐漸成熟，2024年營收首次出現年度衰退，獲利也受到影響。公司於2024年撤回上櫃申請，表示需要進一步調整組織及營運架構。',
  },
  {
    title: '第三階段（2025–2026年）：推動多品牌集團化、供應鏈整合及數位轉型。',
    body: '自2025年起，路易莎加速整合集團旗下多元餐飲品牌，從以咖啡為核心的連鎖企業，拓展至早午餐、蔬食、火鍋、牛排、泰式料理、烘焙及生活服務等領域，截至2026年已有10個品牌，全年營收目標40億元，餐飲營收占比預計超過三成。通路規模方面，截至2026年7月約有220間直營店及330間加盟店，合計約550家。為強化集團化經營，路易莎持續投資基礎建設，截至2026年3月已建置10座中央工廠（含6座蛋糕及麵包廠），整合標準化生產、跨品牌設備共用、自製與委外生產及集中倉儲物流，建立跨品牌採購、生產與配送體系；同時於2026年投入約7,000萬至8,000萬元建置AI餐飲平台，整合ERP、POS、庫存及營運系統，並規劃未來發展SaaS商業模式，以提升營運效率並開創新的營收來源。',
  },
];

export const TABLE_3_1 = {
  title: '表3-1 路易莎集團旗下品牌與主要經營類型',
  headers: ['品牌名稱', '主要經營類型'],
  rows: [
    { name: '路易莎咖啡（Louisa Coffee）', type: '核心連鎖咖啡品牌' },
    { name: '青焰炭火熟成牛排', type: '主打牛排與自助餐／半自助餐型態' },
    { name: '初泰（初泰 Pikul）', type: '泰式料理與吃到飽餐飲品牌' },
    { name: '玖仰茶食文化', type: '茶飲與茶食餐飲品牌' },
    { name: '丹生炊事', type: '火鍋／鍋物品牌' },
    { name: '光焙若蔬食（SUN BERNO）', type: '蔬食／義式蔬食品牌' },
    { name: 'Louisa Bakery', type: '烘焙麵包品牌' },
    { name: '白霧時光（White Mist）', type: '結合咖啡、烘焙與義料等元素的全時段生活餐飲品牌' },
    { name: '隱岳閣港式料理', type: '港式料理品牌' },
    { name: '傑克兄弟牛排', type: '美式牛排與西餐品牌（由路易莎併購納入）' },
    { name: 'Selfroom Workoutplace', type: '健身房品牌' },
    { name: '時筵鐵板燒', type: '鐵板燒餐飲品牌' },
  ],
};

export const TABLE_3_2 = {
  title: '表3-2 路易莎2024–2025年度財務表現比較',
  headers: ['財務項目', '2024年', '2025年'],
  rows: [
    { item: '營業收入', y2024: '23.92億元', y2025: '29.06億元' },
    { item: '營業毛利', y2024: '11.07億元', y2025: '12.72億元' },
    { item: '毛利率', y2024: '46.27%', y2025: '43.76%' },
    { item: '營業利益', y2024: '1.53億元', y2025: '1.07億元' },
    { item: '營業利益率', y2024: '6.40%', y2025: '3.69%' },
    { item: '稅後淨利', y2024: '資料未列', y2025: '0.38億元' },
  ],
  chartAmounts: [
    { item: '營業收入', '2024年': 23.92, '2025年': 29.06 },
    { item: '營業毛利', '2024年': 11.07, '2025年': 12.72 },
    { item: '營業利益', '2024年': 1.53, '2025年': 1.07 },
  ],
  chartMargins: [
    { item: '毛利率', '2024年': 46.27, '2025年': 43.76 },
    { item: '營業利益率', '2024年': 6.40, '2025年': 3.69 },
  ],
  source: '資料來源：路易莎咖啡2025年度財務報告及公開資訊（Goodinfo!, 2025）。',
  analysis:
    '2025年營業收入較2024年增加約21.5%，但營業利益由1.53億元下降至1.07億元，毛利率亦由46.27%下降至43.76%，顯示營運規模擴大之同時，獲利並未同步提升。',
};

export const TABLE_3_3 = {
  title: '表3-3 路易莎2025年與2026年上半年財務表現比較',
  headers: ['財務項目', '2025上半年', '2026上半年'],
  rows: [
    { item: '營業收入', h1_2025: '13.64億元', h1_2026: '15.71億元' },
    { item: '營業毛利', h1_2025: '5.96億元', h1_2026: '6.96億元' },
    { item: '毛利率', h1_2025: '43.65%', h1_2026: '44.30%' },
    { item: '營業費用', h1_2025: '5.45億元', h1_2026: '6.62億元' },
    { item: '營業利益', h1_2025: '0.51億元', h1_2026: '0.34億元' },
    { item: '稅後淨利', h1_2025: '資料未列', h1_2026: '660萬元' },
    { item: '每股盈餘（EPS）', h1_2025: '資料未列', h1_2026: '0.33元' },
  ],
  chartAmounts: [
    { item: '營業收入', '2025上半年': 13.64, '2026上半年': 15.71 },
    { item: '營業毛利', '2025上半年': 5.96, '2026上半年': 6.96 },
    { item: '營業費用', '2025上半年': 5.45, '2026上半年': 6.62 },
    { item: '營業利益', '2025上半年': 0.51, '2026上半年': 0.34 },
  ],
  source:
    '資料來源：路易莎咖啡2026年第二季合併財務報告（玉山證券，2026）。註：2026年上半年營業利益四捨五入顯示約0.34億元，媒體引述精確值約3,429萬至3,430萬元。',
  analysis:
    '財務數據顯示：2026年上半年營業收入較去年同期增加約15.1%，毛利率由43.65%提升至44.30%；然而營業費用增加約1.17億元，增幅高於營業毛利的增加幅度，導致營業利益由約5,084萬元下降至約3,430萬元，稅後淨利為660萬元，EPS為0.33元。',
};

export const CHAPTER_4_MEASURES = [
  {
    number: 1,
    title: '暫停新品牌拓展：',
    body: '停止從零發展新品牌，集中資源改善既有品牌營運。',
  },
  {
    number: 2,
    title: '重新整頓原有品牌及管理團隊：',
    body: '與原有團隊重新合作，調整部分品牌人事及產品結構。',
  },
  {
    number: 3,
    title: '調整產品與採購管理：',
    body: '調整曾因自助吧升級導致成本上升的品牌模式，並重新檢討未依總倉制度採購之問題。',
  },
  {
    number: 4,
    title: '集中發展具有營運基礎的品牌：',
    body: '資源收斂至「白霧時光」及獲利穩定的健身房，未來新品牌改採購併為主。',
  },
  {
    number: 5,
    title: '從追求營收轉向重視淨利：',
    body: '專訪指出經過約三個月整頓後，多品牌事業於2026年8月單月淨利已超過1,000萬元（註：此為多品牌事業單月數據，不能直接等同於集團合併淨利）。',
  },
];

export const TABLE_5_1 = {
  title: '表4-1 路易莎咖啡 SWOT 矩陣整理（依據前述章節分析結果重整）',
  headers: ['構面', '正面因素', '負面因素'],
  internal: {
    dimension: '內部因素',
    strengthsTitle: '優勢（S）',
    strengths: [
      { code: 'S1', title: '門市規模與本土品牌基礎：', text: '成立20年，全台約550–560家門市，具品牌知名度與門市空間優勢。' },
      { code: 'S2', title: '完整的中央工廠與供應鏈彈性：', text: '擁有10座中央工廠，具備集中採購、自製生產及供應鏈整合能力。' },
      { code: 'S3', title: '多品牌延伸與生活型態布局：', text: '跨足咖啡、餐飲、烘焙及健身等領域，拓展多元營收來源。' },
      { code: 'S4', title: '輕資產海外輸出模式：', text: '透過品牌授權與異業合作拓展海外市場，降低投資風險。' },
      { code: 'S5', title: '全面啟動數位轉型：', text: '建置 AI 餐飲平台，整合門市、物流及管理系統，提升營運效率。' },
    ],
    weaknessesTitle: '劣勢（W）',
    weaknesses: [
      { code: 'W1', title: '增收不增利，營業費用失控：', text: '營收持續成長，但營業費用增加，導致獲利能力下降。' },
      { code: 'W2', title: '資本支出沉重：', text: '展店、購置不動產、中央工廠及 ERP 系統投資，增加固定成本與折舊壓力。' },
      { code: 'W3', title: '跨品牌管理與組織整合困難：', text: '品牌業態多元，管理制度與採購流程不一致，增加營運管理難度。' },
    ],
  },
  external: {
    dimension: '外部因素',
    opportunitiesTitle: '機會（O）',
    opportunities: [
      { code: 'O1', title: '台灣咖啡市場穩健擴張：', text: '咖啡市場規模持續成長，帶動產業發展機會。' },
      { code: 'O2', title: '數位支付、大數據與 AI 應用普及：', text: '透過數位科技提升營運效率、降低人力成本並改善管理。' },
    ],
    threatsTitle: '威脅（T）',
    threats: [
      { code: 'T1', title: '原物料波動與氣候變遷風險：', text: '咖啡生豆及食材價格波動，增加成本控制難度。' },
      { code: 'T2', title: '缺工與勞動法規推升人事成本：', text: '人力短缺、薪資調整及高流動率，提高營運成本。' },
      { code: 'T3', title: '價格敏感度及消費體驗：', text: '消費者重視價格、品質、環境及服務，增加品牌競爭壓力。' },
      { code: 'T4', title: '咖啡日常化與全時段餐飲需求：', text: '消費需求延伸至早餐、工作、社交及正餐時段。' },
      { code: 'T5', title: '消費場景逐漸多元化：', text: '咖啡消費通路增加，面臨便利商店、外帶及居家咖啡等競爭。' },
      { code: 'T6', title: '永續信任挑戰：', text: '消費者重視永續發展，品牌需提升資訊透明度與消費者信任。' },
    ],
  },
};

export const TABLE_5_2 = {
  title: '表4-2 路易莎 TOWS 交叉策略矩陣',
  headers: ['策略編號', '交叉因素', '具體策略'],
  groups: [
    {
      key: 'SO',
      heading: 'SO 策略（優勢 × 機會）：利用內部優勢掌握外部市場機會，積極擴大市場與營收。',
      items: [
        {
          id: 'SO1',
          factors: 'S1 × O1',
          strategy:
            '利用既有門市的品牌規模與通路優勢，掌握台灣咖啡市場持續成長的機會，透過商圈評估、精準選址及不同店型布局，提高市場覆蓋率與品牌市占率。',
        },
        {
          id: 'SO2',
          factors: 'S5 × O2',
          strategy:
            '運用中央工廠、集中烘豆及跨品牌供應鏈優勢，導入 AI 需求預測、智慧排班及自動化採購，降低庫存浪費與採購成本，提升整體營運效率。',
        },
      ],
    },
    {
      key: 'WO',
      heading: 'WO 策略（劣勢 × 機會）：利用外部市場機會改善內部劣勢，強化企業經營體質。',
      items: [
        {
          id: 'WO1',
          factors: 'W3 × O2',
          strategy:
            '建立集團統一的資訊管理系統，整合各品牌營運數據，制定標準化採購、庫存、人力及成本管理制度，改善跨品牌管理落差。',
        },
      ],
    },
    {
      key: 'ST',
      heading: 'ST 策略（優勢 × 威脅）：運用企業內部優勢降低外部威脅，建立市場競爭優勢。',
      items: [
        {
          id: 'ST1',
          factors: 'S1 × T3',
          strategy:
            '持續維持門市作為第三方生活空間的優勢，營造舒適且具吸引力的消費環境，藉此提升顧客體驗與品牌認同感。',
        },
        {
          id: 'ST2',
          factors: 'S3 × T4',
          strategy:
            '透過集團旗下多品牌的布局，可擴大市場覆蓋率，滿足不同客群的消費需求，進一步提升消費者對日常咖啡及全時段餐飲的需求與接受度。',
        },
        {
          id: 'ST3',
          factors: 'S2 × T1',
          strategy:
            '憑藉規模化採購、中央工廠及垂直整合的優勢，有效提升成本管控能力，降低營運成本並強化供應鏈管理效率。',
        },
      ],
    },
    {
      key: 'WT',
      heading: 'WT 策略（劣勢 × 威脅）：降低內部劣勢並避免外部威脅，採取防禦性及風險控管策略。',
      items: [
        {
          id: 'WT1',
          factors: 'W1、W2 × T4',
          strategy:
            '暫緩多品牌擴張及展店計畫，將資源集中投入「白霧時光」，打造結合咖啡、烘焙與義式料理的全時段生活餐飲品牌，以滿足消費者日常咖啡飲用及不同時段的餐飲需求，進一步拓展品牌市場定位與營運效益。',
        },
      ],
    },
  ],
};

export const TABLE_5_3 = {
  title: '表5-1 TOWS 策略與管理層五項改善措施對應表',
  headers: ['項目', '對應策略編號', 'TOWS 具體策略敘述'],
  rows: [
    {
      item: '暫停新品牌拓展：停止從零發展新品牌，集中資源改善既有品牌營運。',
      code: 'WT1（W1、W2 × T4）',
      description:
        '暫緩多品牌擴張及展店計畫，將資源集中投入「白霧時光」，打造結合咖啡、烘焙與義式料理的全時段生活餐飲品牌，以滿足消費者日常咖啡飲用及不同時段的餐飲需求，進一步拓展品牌市場定位與營運效益。',
    },
    {
      item: '重新整頓原有品牌及管理團隊：與原有團隊重新合作，調整部分品牌人事及產品結構。',
      code: 'WO1（W3 × O2）',
      description:
        '建立集團統一的資訊管理系統，整合各品牌營運數據，制定標準化採購、庫存、人力及成本管理制度，改善跨品牌管理落差。',
    },
    {
      item: '調整產品與採購管理：調整曾因自助吧升級導致成本上升的品牌模式，並重新檢討未依總倉制度採購之問題。',
      code: 'WO1（W3 × O2）',
      description:
        '建立集團統一的資訊管理系統，整合各品牌營運數據，制定標準化採購、庫存、人力及成本管理制度，改善跨品牌管理落差。',
    },
    {
      item: '集中發展具有營運基礎的品牌：資源收斂至「白霧時光」及獲利穩定的健身房，未來新品牌改採購併為主。',
      code: 'WT1（W1、W2 × T4）',
      description:
        '暫緩多品牌擴張及展店計畫，將資源集中投入「白霧時光」，打造結合咖啡、烘焙與義式料理的全時段生活餐飲品牌，以滿足消費者日常咖啡飲用及不同時段的餐飲需求，進一步拓展品牌市場定位與營運效益。',
    },
    {
      item: '從追求營收轉向重視淨利：專訪指出經過約三個月整頓後，多品牌事業於2026年8月單月淨利已超過1,000萬元（此為多品牌事業單月數據，非集團合併淨利）。',
      code: '—',
      description: '—',
    },
  ],
};

export const REFERENCES_SECTION_1: ReferenceItem[] = [
  {
    number: 1,
    citation: '中央社 CNA（2026）。《路易莎20週年加速轉型，品牌輸出柬埔寨、美國》（2026年6月24日）。',
    url: 'https://www.cna.com.tw/news/afe/202606240150.aspx',
  },
  {
    number: 2,
    citation: '中央社 CNA（2026）。《路易莎從咖啡轉型，餐飲品牌營收拚3成占比》（2026年7月9日）。',
    url: 'https://www.cna.com.tw/news/afe/202607090114.aspx',
  },
  {
    number: 3,
    citation: 'Goodinfo!台灣股市資訊網（2025）。《路易莎咖啡（2758）2024年度財務報告公告》（2025年4月28日）。',
    url: 'https://goodinfo.tw/tw/StockAnnounceDetail.asp?CLAIM_TIME=2025%2F04%2F28+21%3A45%3A05&STOCK_ID=2758&SUBJECT=%E5%85%AC%E5%91%8A%E6%9C%AC%E5%85%AC%E5%8F%B8%E8%91%A3%E4%BA%8B%E6%9C%83%E9%80%9A%E9%81%8E113%E5%B9%B4%E5%BA%A6%E8%B2%A1%E5%8B%99%E5%A0%B1%E5%91%8A',
  },
  {
    number: 4,
    citation: 'Goodinfo!台灣股市資訊網（2026）。《路易莎咖啡（2758）2025年度財務報告公告》（2026年4月24日）。',
    url: 'https://goodinfo.tw/tw/StockAnnounceDetail.asp?CLAIM_TIME=2026%2F04%2F24+19%3A39%3A21&STOCK_ID=2758&SUBJECT=%E5%85%AC%E5%91%8A%E6%9C%AC%E5%85%AC%E5%8F%B8%E8%91%A3%E4%BA%8B%E6%9C%83%E9%80%9A%E9%81%8E114%E5%B9%B4%E5%BA%A6%E8%B2%A1%E5%8B%99%E5%A0%B1%E5%91%8A',
  },
  {
    number: 5,
    citation: '路易莎咖啡（2026）。《路易莎咖啡投資人專區 財務報告》。',
    url: 'https://www.louisacoffee.co/shareHolder/4?CatlogType=Msg',
  },
  {
    number: 6,
    citation: '鉅亨網（2026）。《路易莎咖啡：公告本公司董事會決議通過115年第二季合併財務報告案》（2026年8月14日）。',
    url: 'https://news.cnyes.com/news/print/6577334',
  },
  {
    number: 7,
    citation: 'Goodinfo!台灣股市資訊網（2026）。《路易莎咖啡（2758）公司基本資料及財務資訊》。',
    url: 'https://goodinfo.tw/tw/BasicInfo.asp?STOCK_ID=2758',
  },
];

export const REFERENCES_SECTION_2: ReferenceItem[] = [
  {
    number: 1,
    citation: '路易莎職人咖啡股份有限公司（2022年6月16日）。《110年度年報》。',
    url: 'https://www.louisacoffee.co/upload/shareholder/20220616_085505.pdf',
  },
  {
    number: 2,
    citation: '路易莎職人咖啡股份有限公司（2023年11月29日）。《111年度年報》。',
    url: 'https://www.louisacoffee.co/upload/shareholder/20231129_073651.pdf',
  },
  {
    number: 3,
    citation: '路易莎職人咖啡股份有限公司（2026年1月28日）。《董事會組成與運作（2026年更新版）》。',
    url: 'https://www.louisacoffee.co/upload/shareholder/20260128_092947.pdf',
  },
  {
    number: 4,
    citation: '路易莎職人咖啡股份有限公司。《投資人專區 財務報告》。',
    url: 'https://www.louisacoffee.co/shareHolder/4',
  },
  {
    number: 5,
    citation: '路易莎職人咖啡股份有限公司。《投資人專區 股東會及年報》。',
    url: 'https://www.louisacoffee.co/shareHolder/5',
  },
  {
    number: 6,
    citation: '路易莎集團。《關於我們 品牌發展歷程》。',
    url: 'https://www.louisagroup.com/about',
  },
  {
    number: 7,
    citation: '公開資訊觀測站（MOPS）／路易莎職人咖啡股份有限公司。《公開資訊觀測站——財務報告及重大訊息》。',
    url: 'https://mops.twse.com.tw/',
  },
  {
    number: 8,
    citation: '中華民國經濟部統計處（2026年9月23日）。《115年8月批發、零售及餐飲業營業額統計》。',
    url: 'https://www.moea.gov.tw/MNS/populace/news/News.aspx?kind=1&menu_id=40&news_id=124050',
  },
  {
    number: 9,
    citation: '財政部統計處（2025年1月23日）。《第2號 咖啡服務產業》（財政統計通報）。',
    url: 'https://service.mof.gov.tw/public/Data/statistic/bulletin/114/第2號-咖啡服務產業.pdf',
  },
  {
    number: 10,
    citation: '經濟部。《黑金商機持續發酵，咖啡館家數穩定成長》。',
    url: 'https://www.moea.gov.tw/MNS/populace/news/wHandNewsFile.ashx?file_id=98561',
  },
  {
    number: 11,
    citation: '經濟部統計處（2026年1月23日）。《114年12月批發、零售及餐飲業營業額統計》。',
    url: 'https://www.moea.gov.tw/MNS/POPULACE/news/News.aspx?kind=1&menu_id=40&news_id=121685',
  },
  {
    number: 12,
    citation: '台灣連鎖暨加盟協會（TCFA）（2026年4月22日）。《TCFA：內需景氣趨緩、全台連鎖品牌總數與總店數均小幅下滑》。',
    url: 'http://www.tcfa.org.tw/announce_detail.asp?id=9213076',
  },
  {
    number: 13,
    citation: '未來流通研究所（2026年4月13日）。《【市場預測圖解】台灣「咖啡經濟」產業規模與趨勢動向》。',
    url: 'https://www.mirai.com.tw/taiwans-coffee-economy-market-size-and-emerging-trends/',
  },
  {
    number: 14,
    citation: '食力 foodNEXT（2026年8月13日）。《台灣一年喝掉44.3億杯咖啡！56%消費者曾遇永續誤導品牌下一戰是「信任」》（Kantar 凱度洞察授權）。',
    url: 'https://www.foodnext.net/column/columnist/paper/6351191092',
  },
  {
    number: 15,
    citation: 'LINE TODAY（2026年9月29日）。《台灣人一年喝掉44.3億杯咖啡！千億市場進入成熟期品牌下一步搶的是…》。',
    url: 'https://today.line.me/tw/v3/article/3N1Q08B',
  },
  {
    number: 16,
    citation: 'i-Buzz 網路口碑研究中心（2024年9月23日）。《台灣連鎖咖啡廳市場全景分析：星巴克、路易莎與85度C面臨挑戰》。',
    url: 'https://www.i-buzz.com.tw/article/article?atype=industry&id=512',
  },
  {
    number: 17,
    citation: '食力 foodNEXT（2025年1月11日）。《台灣連鎖咖啡廳競爭白熱化！星巴克、路易莎與85度C面臨市場挑戰》。',
    url: 'https://www.foodnext.net/column/columnist/paper/6591046972',
  },
  {
    number: 18,
    citation: '上報（2026年6月7日）。《連鎖咖啡品牌2026十大排行星巴克、85度C誰是霸主？》（引述《網路溫度計 DailyView KEYPO大數據》）。',
    url: 'https://www.upmedia.mg/tw/lifestyle/food/260563',
  },
  {
    number: 19,
    citation: '聯合新聞網（2026年11月1日）。《餐飲業五年業績增近六成市場持續擴張》（引述經濟部商業發展署）。',
    url: 'https://udn.com/news/story/7241/9849472',
  },
  {
    number: 20,
    citation: '經濟日報（2026年4月22日）。《連鎖業警訊！全台店數一年蒸發超過4,000店直營首度超車》。',
    url: 'https://money.udn.com/money/story/5612/9458060',
  },
  {
    number: 21,
    citation: '經濟日報（2026年4月23日）。《連鎖業警訊總家數萎縮去年減3.7%直營店占比超越加盟店》。',
    url: 'https://money.udn.com/money/story/5612/9458634',
  },
  {
    number: 22,
    citation: '經濟日報（2026年3月26日）。《路易莎展店、蓋總部、拚40億年營收黃銘賢揭多品牌布局策略》。',
    url: 'https://money.udn.com/money/story/5612/9404976',
  },
  {
    number: 23,
    citation: '經濟日報（2026年3月26日）。《路易莎全年業績衝40億目標 今年新開30家直營店》。',
    url: 'https://money.udn.com/money/story/11074/9405368',
  },
  {
    number: 24,
    citation: '食力 foodNEXT（2026年6月24日）。《2026年店數挑戰600家、營收瞄準40億元路易莎以多品牌布局轉型生活餐飲集團》。',
    url: 'https://www.foodnext.net/news/industry/paper/6971174931',
  },
  {
    number: 25,
    citation: '就享知 DigiKnow（2026年6月18日）。《拆解路易莎靠多品牌布局與海外展店打造的「第二曲線」》。',
    url: 'https://www.digiknow.com.tw/knowledge/d40d78d0a2ab4',
  },
  {
    number: 26,
    citation: '數位時代（2026年10月30日）。《路易莎黃銘賢：我們很賺錢！不開那麼多品牌，怎麼知道要做AI大平台？》。',
    url: 'https://www.bnext.com.tw/article/92861/louisa-coffee-ai-platform',
  },
  {
    number: 27,
    citation: 'YesAlly 台灣加盟網（2026年）。《【咖啡加盟】2026最新品牌列表》。',
    url: 'https://yesally.com.tw/list.php?res_title=%E5%92%96%E5%95%A1',
  },
  {
    number: 28,
    citation: '好也策略設計（2026年9月11日）。《9個副牌之後，路易莎還要不要平價？品牌定位案例拆解》。',
    url: 'https://www.goodalso.com/post/louisa-coffee-brand-positioning-multi-brand-case',
  },
  {
    number: 29,
    citation: '工商時報（2026年8月27日）。《火鍋自助吧再+1！路易莎新品牌推「吃到飽520元起」…王品、築間、馬辣都卡位 600億商機有多香？》。',
    url: 'https://www.ctee.com.tw/news/20260827700191-439901',
  },
  {
    number: 30,
    citation: '經濟日報（2026年8月26日）。《路易莎和牛火鍋品牌來了！新品牌吃到飽520元起百道料理任你吃》。',
    url: 'https://money.udn.com/money/story/122328/9714686',
  },
  {
    number: 31,
    citation: '104學習精靈（2025年5月19日）。《路易莎IPO喊卡！擬升級營運架構待「佈局效益顯現後」重新送件》。',
    url: 'https://nabi.104.com.tw/posts/nabi_post_f09392d6-8e28-4263-8429-5a7ec1befb03',
  },
  {
    number: 32,
    citation: 'CMoney（2026年11月11日）。《美食-KY美國成為主市場，美國展店能快過中國收縮？（2026Q3財報解析）》。',
    url: 'https://www.cmoney.tw/forum/article/188390150',
  },
  {
    number: 33,
    citation: '財報狗 StatementDog（2026年9月1日）。《2758路易莎咖啡股票的投資亮點和風險（觀光餐旅產業）》。',
    url: 'https://statementdog.com/analysis/2758',
  },
  {
    number: 34,
    citation: '經理人月刊（2026年10月9日）。《淨利卻腰斬！路易莎董事長黃銘賢首度認錯：犯了2大關鍵錯誤》。',
    url: 'https://www.managertoday.com.tw/articles/view/73087',
  },
  {
    number: 35,
    citation: '時代熱搜（2026年10月5日）。《營收創高、獲利卻薄如紙路易莎的轉型考驗》。',
    url: 'https://www.sdareso.com/food/6421/營收創高、獲利卻薄如紙-路易莎的轉型考驗',
  },
  {
    number: 36,
    citation: '聯合新聞網（2026年10月11日）。《路易莎營收創新高、淨利卻暴跌56%！董事長坦言犯了2個錯》。',
    url: 'https://udn.com/news/story/7241/9808010',
  },
  {
    number: 37,
    citation: '經濟日報（2026年8月20日）。《美食財報／獲利大躍進！第2季稅後純益年增188% EPS創五年單季新高》。',
    url: 'https://money.udn.com/money/story/5710/9704329',
  },
  {
    number: 38,
    citation: 'Multivac42 研究平台（2025年12月1日）。《路易莎咖啡研究：台灣最大本土咖啡連鎖的獲利下滑與多品牌轉型》。',
    url: 'https://multivac42.com/company-research/louisa-coffee/2025-12-02-louisa-coffee-research',
  },
  {
    number: 39,
    citation: 'Persona Media（2026年5月29日）。《人流不等於營收？從路易莎沙龍山寺店關閉，看加盟店最容易被忽略的風險》。',
    url: 'https://persona-media.com/column-franchise-location-trap/',
  },
  {
    number: 40,
    citation: 'MoneyDJ理財網（2024年4月3日）。《路易莎咖啡112年獲利，每股稅後6.28元》。',
    url: 'https://www.moneydj.com/kmdj/news/newsviewer.aspx?a=a80ddd4a-84ce-4117-a7ec-843f125a2c9a',
  },
  {
    number: 41,
    citation: 'MoneyDJ理財網（2025年4月29日）。《路易莎咖啡113年綜合損益表，每股盈餘4.64元》。',
    url: 'https://www.moneydj.com/kmdj/news/newsviewer.aspx?a=a48c3b96-930e-4f8f-a945-3d7d914ac2e8',
  },
  {
    number: 42,
    citation: 'Goodinfo!台灣股市資訊網（2025年4月28日）。《公告路易莎咖啡董事會通過113年度財務報告案》。',
    url: 'https://goodinfo.tw/tw/StockAnnounceDetail.asp?CLAIM_TIME=2025%2F04%2F28+21%3A45%3A05&STOCK_ID=2758',
  },
  {
    number: 43,
    citation: '中央通訊社（2026年7月9日）。《路易莎從咖啡轉型，餐飲品牌營收拚3成占比》。',
    url: 'https://www.cna.com.tw/news/afe/202607090114.aspx',
  },
  {
    number: 44,
    citation: 'MoneyDJ理財網。《路易莎咖啡115年上半年度綜合損益表，每股盈餘0.33元》。',
    url: 'https://www.moneydj.com/kmdj/news/newsviewer.aspx?a=03b0a18c-6815-4551-adfb-3b42a347cf1b',
  },
  {
    number: 45,
    citation: 'MoneyDJ理財網（2026年8月14日）。《路易莎咖啡上半年合併獲利671萬元，每股稅後0.33元》。',
    url: 'https://www.moneydj.com/KMDJ/News/NewsViewer.aspx?a=f8add08a-831b-48ef-b608-c4d38fd67d26&menu_id=40&news_id=124663',
  },
  {
    number: 46,
    citation: '經濟部統計處（2026年11月24日）。《115年10月批發、零售及餐飲業營業額統計》。',
    url: 'https://www.moea.gov.tw/Mns/Populace/news/News.aspx?kind=1',
  },
  {
    number: 47,
    citation: '經濟部統計處。《批發、零售及餐飲業營業額統計月報》。',
    url: 'https://www.moea.gov.tw/Mns/dos/content/ContentLink.aspx?menu_id=9425',
  },
  {
    number: 48,
    citation: '經濟部統計處。《餐飲業營業額及年增率統計》。',
    url: 'https://service.moea.gov.tw/EE520/common/CommonQuery.aspx?code=EA&pcode=E',
  },
  {
    number: 49,
    citation: '台灣連鎖暨加盟協會（TCFA）。《2026台灣連鎖店年鑑及2025年台灣連鎖加盟產業普查相關資料》。',
    url: 'https://www.tcfa.org.tw/announce_detail.asp?id=9213159',
  },
];

export const REFERENCES_SECTION_3: ReferenceItem[] = [
  {
    number: 50,
    citation: 'YT-1：天下雜誌／聽天下（2026年5月15日）。《CAFE!N單店營收是路易莎兩倍，台灣最大咖啡烘焙廠怎麼做品牌？》。',
    url: 'https://www.youtube.com/watch?v=1ofsTEp8LXk',
  },
  {
    number: 51,
    citation: 'YT-2：YouTube 公開專訪（2023年12月20日）。《【路易莎咖啡的創業歷程及經營理念】專訪黃銘賢》。',
    url: 'https://www.youtube.com/watch?v=Lm4SqlCQXQ',
  },
  {
    number: 52,
    citation: 'YT-3：YouTube 公開專訪（2018年3月21日）。《路易莎創辦人：學3、4年的咖啡這輩子唯一後悔的就是開店那天》。',
    url: 'https://www.youtube.com/watch?v=GfFrYMMvJQA',
  },
  {
    number: 53,
    citation: 'YT-4：商業周刊（懂商業看商周）（2023年10月27日）。《#路易莎終於發現自己是全台最大K書中心了？怎麼跟星巴克拚？》。',
    url: 'https://www.youtube.com/watch?v=qvD8nvByXL0',
  },
  {
    number: 54,
    citation: 'YT-5：商業周刊（懂商業看商周）（2025年6月20日）。《路易莎猛開吃到飽、泰國菜，野心竟是轉型餐飲開店…》。',
    url: 'https://www.youtube.com/watch?v=dm_q1qopeWA',
  },
  {
    number: 55,
    citation: 'YT-6：ETtoday（2024年11月28日）。《一杯咖啡的小心機與大學問，路易莎VS星巴克，誰更勝一籌？》。',
    url: 'https://www.youtube.com/watch?v=jLT3mX77F0',
  },
  {
    number: 56,
    citation: 'YT-7：YouTube 財報解析頻道（2026年11月6日）。《營收創新高，路易莎半年卻只賺670萬》（Shorts）。',
    url: 'https://www.youtube.com/shorts/bBYQKcPFTg',
  },
  {
    number: 57,
    citation: 'YT-8：YouTube 財報解析頻道（2026年12月12日）。《5–15坪輕資產小店 vs 多品牌大店（2026H1財報實算）》（Shorts）。',
    url: 'https://www.youtube.com/shorts/4kJa4AMqM4',
  },
];

export const TOC_ITEMS = [
  { id: 'overview', label: '報告總覽與分析邏輯', level: 1 },
  { id: 'chapter-1', label: '第一章 總體環境分析', level: 1 },
  { id: 'sec-1-1', label: '1.1 政治與法律環境', level: 2 },
  { id: 'sec-1-2', label: '1.2 經濟環境', level: 2 },
  { id: 'sec-1-3', label: '1.3 社會文化環境', level: 2 },
  { id: 'sec-1-4', label: '1.4 科技環境', level: 2 },
  { id: 'sec-1-5', label: '1.5 環境與永續因素', level: 2 },
  { id: 'sec-1-6', label: '1.6 總體環境分析小結', level: 2 },
  { id: 'chapter-2', label: '第二章 產業分析：波特五力', level: 1 },
  { id: 'sec-2-1', label: '2.1 現有競爭者的競爭程度', level: 2 },
  { id: 'sec-2-2', label: '2.2 潛在進入者的威脅', level: 2 },
  { id: 'sec-2-3', label: '2.3 替代品的威脅', level: 2 },
  { id: 'sec-2-4', label: '2.4 供應商的議價能力', level: 2 },
  { id: 'sec-2-5', label: '2.5 消費者的議價能力', level: 2 },
  { id: 'sec-2-6', label: '2.6 波特五力分析總結', level: 2 },
  { id: 'chapter-3', label: '第三章 內部環境分析', level: 1 },
  { id: 'sec-3-1', label: '3.1 企業基本概況', level: 2 },
  { id: 'sec-3-2', label: '3.2 財務與營運表現分析', level: 2 },
  { id: 'sec-3-3', label: '3.3 內部環境分析小結', level: 2 },
  { id: 'chapter-4', label: '第四章 SWOT / TOWS', level: 1 },
  { id: 'sec-4-1', label: '4.1 SWOT 分析', level: 2 },
  { id: 'sec-4-2', label: '4.2 TOWS 交叉策略分析', level: 2 },
  { id: 'chapter-5', label: '第五章 策略問題與改善措施', level: 1 },
  { id: 'sec-5-1', label: '5.1 現行策略問題診斷與五項改善措施', level: 2 },
  { id: 'sec-5-2', label: '5.2 五項改善措施對應說明', level: 2 },
  { id: 'references', label: '參考文獻與公開資料', level: 1 },
  { id: 'ref-1', label: '一、網路文獻及補充公開資料', level: 2 },
  { id: 'ref-2', label: '二、公司年報、政府統計與媒體', level: 2 },
  { id: 'ref-3', label: '三、YouTube 影音資料', level: 2 },
];

export const HERO_SNAPSHOTS = [
  { label: '2025年台灣咖啡市場規模', value: '1,121億元', note: '預估2030年達1,406.6億元' },
  { label: '全台門市規模（2026年7月）', value: '約550家', note: '直營約220間 · 加盟約330間' },
  { label: '2025年營業收入', value: '29.06億元', note: '營業利益 1.07億元' },
  { label: '2025年台灣咖啡消費總杯數', value: '約44.3億杯', note: '平均每人每年消費約190杯' },
  { label: '中央工廠（至2026年3月）', value: '10座', note: '含6座蛋糕及麵包廠' },
  { label: '2026上半年營業收入', value: '15.71億元', note: '每股盈餘（EPS）0.33元' },
];

export const CHAPTER_1_1_PILLARS = [
  {
    code: '食安規範',
    title: '食品安全',
    text: '首先，在食品安全方面，業者須遵守《食品安全衛生管理法》及食品良好衛生規範（GHP），確保食材來源、食品保存、製作流程、人員衛生及產品標示符合相關規定。',
  },
  {
    code: '勞動管理',
    title: '勞動基準',
    text: '其次，在勞動管理方面，須遵守《勞動基準法》、《職業安全衛生法》及《勞工保險條例》，妥善管理員工工時、排班、加班費、薪資及職場安全，以保障勞工權益。',
  },
  {
    code: '環境消防',
    title: '環境保護',
    text: '此外，環境保護方面須符合《空氣污染防制法》、《水污染防治法》、《廢棄物清理法》及《消防法》等規定，妥善處理油煙、廢水、廚餘及一次性用品，並落實節能減碳與消防安全。',
  },
  {
    code: '消費公平',
    title: '消費者權益',
    text: '最後，在消費者權益方面，業者須遵守《消費者保護法》及《公平交易法》，確保價格資訊透明、促銷廣告真實及消費交易公平。',
  },
];

export const CHAPTER_1_3_ITEMS = [
  {
    number: 1,
    title: '咖啡逐漸成為日常生活消費',
    body: '隨著咖啡飲用習慣普及，咖啡已不再只是提神飲品，也逐漸成為消費者日常生活的一部分。消費者購買咖啡的目的包括早餐搭配、工作提神、讀書、休閒、社交及商務交流等，不同需求使咖啡消費逐漸呈現多元化。',
  },
  {
    number: 2,
    title: '消費場景逐漸多元化',
    body: '過去咖啡消費主要集中於咖啡館，但目前消費者也能透過便利商店、餐飲店、外帶門市及居家咖啡等管道取得咖啡。根據未來流通研究所的資料，2025年台灣咖啡市場通路中，便利商店占29.1%、咖啡館占19.6%、非現煮咖啡占18.4%，顯示咖啡市場已形成多元通路競爭。',
  },
  {
    number: 3,
    title: '消費者對品牌體驗與品質的重視',
    body: '消費者選擇咖啡品牌時，除了價格，也會考量飲品品質、門市環境、服務效率及品牌形象。不同品牌透過產品特色、空間設計及服務方式建立差異化，使咖啡消費逐漸從單純的商品購買，延伸至整體消費體驗。',
  },
  {
    number: 4,
    title: '消費者價格敏感度與消費支出考量',
    body: '在物價及生活成本增加的環境下，消費者對餐飲支出的考量逐漸提高；不同價格定位的咖啡品牌，因產品品質、消費場景及服務內容不同，形成不同的客群區隔。平價咖啡主要滿足日常飲用及便利性需求，中高價咖啡則較重視品牌形象、產品品質及空間體驗。',
  },
  {
    number: 5,
    title: '健康與永續消費意識提升',
    body: '台灣消費者對咖啡產業永續發展的意識逐漸提升，但對品牌永續資訊的信任仍面臨挑戰，高達56%的消費者曾接觸過誤導或不實的永續宣傳，顯示品牌透明度與資訊可信度已成為重要競爭關鍵。此外，近6成消費者因了解咖啡產業的環境與社會影響而改變消費習慣，部分消費者減少或停止購買相關產品，也有消費者更傾向選擇永續品牌。然而，近4成消費者認為缺乏足夠資訊判斷產品是否真正永續，約3成則難以理解產品的實際影響。',
  },
];

export const CHAPTER_1_4_ITEMS = [
  {
    number: 1,
    title: '數位化消費與行動支付普及',
    body: '行動支付、線上點餐、外送平台及會員系統逐漸成為餐飲業的重要服務工具。消費者可以透過數位平台完成點餐及付款，提升消費便利性。',
  },
  {
    number: 2,
    title: '大數據與消費者資料分析',
    body: '透過會員消費紀錄、產品銷售資料及消費者偏好，企業可以掌握不同商品的銷售情形與客群特徵。相關數據也能應用於商品開發、庫存管理及消費需求預測。',
  },
  {
    number: 3,
    title: '人工智慧與自動化技術發展',
    body: '人工智慧及自動化技術逐漸應用於餐飲業，包括需求預測、庫存管理、排班、採購及營運分析。對於具有多門市及多品牌特性的餐飲企業而言，資訊整合及數據管理的重要性也隨之提高。',
  },
];

export const CHAPTER_2_FORCES = [
  {
    id: 'rivalry',
    secId: 'sec-2-1',
    shortLabel: '現有競爭者',
    fullTitle: '2.1 現有競爭者的競爭程度（競爭程度：高）',
    level: '高',
    summaryReason: '品牌眾多、門市競爭、價格競爭、產品差異化',
    paragraphs: [
      '消費者選擇路易莎的主要原因，在於其提供舒適的內用空間及良好的消費體驗，使顧客即使只點一杯咖啡，也能長時間待在店內，滿足讀書、工作或休閒等需求。因此，我認為路易莎的主要競爭對手，應是同樣提供內用空間，並能滿足顧客長時間停留需求的咖啡品牌，而不僅僅是販售咖啡的業者。',
      '路易莎連鎖咖啡市場具有多品牌競爭的特性，主要競爭者包括：',
      '根據2026年5月的市場資料，台灣主要連鎖咖啡品牌皆具備一定的市場規模，其中星巴克約有600家門市、路易莎約560家，85度C則近400家，顯示各品牌均具有相當的市場競爭力。產業競爭主要集中於價格、產品、門市展店及品牌形象等面向，而便利商店咖啡的發展也進一步加劇市場競爭。由於主要競爭品牌在門市規模及市場布局上皆具備一定優勢，使市場競爭更加激烈。因此，現有競爭者之間的競爭程度屬於高度競爭。',
    ],
  },
  {
    id: 'entrants',
    secId: 'sec-2-2',
    shortLabel: '潛在進入者',
    fullTitle: '2.2 潛在進入者的威脅（威脅程度：中）',
    level: '中',
    summaryReason: '初期投資低、品牌建立、資金需求、展店門檻',
    paragraphs: [
      '相較於大型製造業，咖啡產業的初期進入門檻相對較低，小型咖啡店或特色咖啡品牌可透過租賃店面、購置咖啡設備及建立原料供應來源進入市場。然而，若要進一步發展成具有一定規模的連鎖品牌，仍須投入較多資金，並面臨品牌建立、供應鏈管理、門市營運及商圈據點取得等挑戰。因此，雖然特色咖啡店及小型連鎖品牌仍有機會進入市場，進而增加產業競爭，但要擴大經營規模並建立品牌優勢仍具有一定難度。因此，潛在進入者的威脅程度屬於中等。',
    ],
  },
  {
    id: 'substitutes',
    secId: 'sec-2-3',
    shortLabel: '替代品威脅',
    fullTitle: '2.3 替代品的威脅（威脅程度：高）',
    level: '高',
    summaryReason: '手搖飲、超商咖啡、能量飲料、無糖茶、居家咖啡',
    paragraphs: [
      '消費者飲用咖啡的目的不僅是提神，也包含解渴、社交、工作空間及生活儀式感等需求。在台灣手搖飲與便利商店文化盛行的環境下，手搖飲、茶類、能量飲料及超商飲品皆可能成為咖啡的替代選擇。此外，對咖啡因較敏感或有減糖需求的消費者，也可能轉向無糖茶、氣泡水、麥茶、黑豆茶及國寶茶等飲品。因此，替代品的威脅程度屬於高等。',
    ],
  },
  {
    id: 'suppliers',
    secId: 'sec-2-4',
    shortLabel: '供應商議價能力',
    fullTitle: '2.4 供應商的議價能力（議價能力：中）',
    level: '中',
    summaryReason: '原物料價格波動、集中採購、中央工廠、供應鏈整合',
    paragraphs: [
      '咖啡及餐飲產業所需原物料種類繁多，其中咖啡生豆容易受到國際供需、產地氣候、運輸成本及匯率變動影響，使企業難以完全掌握原物料價格。此外，鮮奶、茶葉、糖及其他食品原料也可能因市場價格波動或供應不穩定而增加採購成本，因此供應商仍具有一定的議價能力。',
      '然而，路易莎透過中央烘豆廠及多座中央工廠進行集中生產，並採取「精緻自製、一般品項委外代工」的經營模式，能夠整合採購資源、降低部分中間採購與加工成本，並透過長期合作及集中採購提高供應穩定性。此外，自有中央工廠也有助於提升生產效率及供應鏈管理能力，降低對單一外部加工供應商的依賴。雖然路易莎仍會受到國際原物料價格及外部供應商影響，但憑藉採購規模、中央工廠及垂直整合優勢，具有一定的成本控制能力，使供應商難以完全主導其採購條件。因此，供應商的議價能力屬於中等。',
    ],
  },
  {
    id: 'buyers',
    secId: 'sec-2-5',
    shortLabel: '消費者議價能力',
    fullTitle: '2.5 消費者的議價能力（議價能力：高）',
    level: '高',
    summaryReason: '品牌選擇多、轉換成本低、價格敏感、替代選擇多',
    paragraphs: [
      '咖啡市場的品牌及產品選擇相當多元，消費者轉換品牌的成本相對較低，加上網路評價、社群媒體及消費者評論的普及，使消費者能夠快速比較不同品牌的產品、價格與服務。我個人平時購買咖啡時，大多會選擇全家或 7-ELEVEN，主要是因為兩家便利商店皆提供 APP 寄杯服務，消費者可以事先購買咖啡，並在有需求時兌換，不僅方便，也能享有較優惠的價格。此外，若想購買其他茶類飲品，我通常會優先選擇手搖飲料店，而非路易莎咖啡，顯示消費者會依據不同的飲品需求及消費情境選擇適合的品牌。由此可見，咖啡市場的消費者具有較高的選擇自由，品牌轉換容易，且替代選擇相當多元。因此，消費者的議價能力屬於高等。',
    ],
  },
];

export const CHAPTER_3_1_STORE_STAGES = [
  { period: '2006–2015年', desc: '以小坪數外帶店為主' },
  { period: '2015–2017年', desc: '發展中型內用門市，增加座位及插座' },
  { period: '2017年至今', desc: '發展結合地方特色的生活型門市' },
];

