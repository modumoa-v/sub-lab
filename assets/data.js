/* 구독료 절약 랩 — 가격 데이터 (2026-12-30 KST 확인, 부가세 포함 월 요금, 원)
   각 가격의 출처·확인일은 compare.html 및 각 서비스 페이지의 표에 적혀 있습니다.
   이 파일은 계산기용 최소 데이터만 담습니다. */
window.SUBLAB = {
  asOf: "2026-12-30",
  items: {
    youtube: {
      name: "유튜브 프리미엄", cat: "ott",
      plans: [
        { id: "lite", name: "프리미엄 라이트 8,500원", price: 8500, ios: 10900, note: "음악·Shorts 제외" },
        { id: "premium", name: "프리미엄 14,900원", price: 14900, ios: 19500, note: "유튜브 뮤직 포함" }
      ]
    },
    netflix: {
      name: "넷플릭스", cat: "ott",
      plans: [
        { id: "ad", name: "광고형 스탠다드 7,000원", price: 7000 },
        { id: "std", name: "스탠다드 13,500원", price: 13500 },
        { id: "prem", name: "프리미엄 17,000원", price: 17000 }
      ]
    },
    disney: {
      name: "디즈니+", cat: "ott",
      plans: [
        { id: "ad", name: "광고형 스탠다드 7,000원", price: 7000 },
        { id: "std", name: "스탠다드 11,500원", price: 11500, annual: 115000 },
        { id: "prem", name: "프리미엄 16,500원", price: 16500, annual: 165000 }
      ]
    },
    tving: {
      name: "티빙", cat: "ott",
      plans: [
        { id: "ad", name: "광고형 스탠다드 5,500원", price: 5500, ios: 6300 },
        { id: "basic", name: "베이직 9,500원", price: 9500, annual: 95000, ios: 10900 },
        { id: "std", name: "스탠다드 13,500원", price: 13500, annual: 135000, ios: 15500 },
        { id: "prem", name: "프리미엄 17,000원", price: 17000, annual: 169000, ios: 19500 }
      ]
    },
    wavve: {
      name: "웨이브", cat: "ott",
      plans: [
        { id: "ad", name: "광고형 스탠다드 5,500원", price: 5500, ios: 6300 },
        { id: "basic", name: "베이직 7,900원", price: 7900, annual: 79000, ios: 9000 },
        { id: "std", name: "스탠다드 10,900원", price: 10900, annual: 109000, ios: 12500 },
        { id: "prem", name: "프리미엄 13,900원", price: 13900, annual: 139000, ios: 16000 }
      ]
    },
    coupang: {
      name: "쿠팡플레이", cat: "ott",
      plans: [
        { id: "free", name: "무료(광고형) 0원", price: 0 },
        { id: "wow", name: "쿠팡 와우 포함 7,890원", price: 7890 }
      ]
    },
    chatgpt: {
      name: "ChatGPT", cat: "ai",
      plans: [
        { id: "go", name: "Go 13,000원", price: 13000 },
        { id: "plus", name: "Plus 29,000원", price: 29000 },
        { id: "pro", name: "Pro 159,000원", price: 159000 }
      ]
    },
    claude: {
      name: "Claude", cat: "ai",
      plans: [
        { id: "pro", name: "Pro 약 29,500원", price: 29500, ios: 33000, annual: 295460, note: "웹 연 $200(부가세 포함 환산)" },
        { id: "max", name: "Max 약 147,400원", price: 147400, ios: 199000 },
        { id: "ultra", name: "Ultra 약 294,800원", price: 294800, ios: 449000 }
      ]
    },
    gemini: {
      name: "Gemini (Google AI)", cat: "ai",
      plans: [
        { id: "aiplus400", name: "Google AI Plus 400GB 7,500원", price: 7500, annual: 75000 },
        { id: "aiplus2t", name: "Google AI Plus 2TB 11,900원", price: 11900, annual: 119000 },
        { id: "aipro", name: "Google AI Pro 5TB 29,000원", price: 29000, annual: 290000 },
        { id: "ultra5", name: "Google AI Ultra 5x 119,000원", price: 119000 },
        { id: "ultra20", name: "Google AI Ultra 20x 300,000원", price: 300000 }
      ]
    },
    perplexity: {
      name: "Perplexity", cat: "ai",
      plans: [
        { id: "pro", name: "Pro 약 29,550원", price: 29550, ios: 29000, annual: 295460, note: "앱스토어 29,000/33,000원 중복 등재·웹 연 $200" },
        { id: "max", name: "Max 약 295,460원", price: 295460, ios: 349000 }
      ]
    },
    icloud: {
      name: "iCloud+", cat: "cloud",
      plans: [
        { id: "50", name: "50GB 1,100원", price: 1100 },
        { id: "200", name: "200GB 4,400원", price: 4400 },
        { id: "2t", name: "2TB 14,000원", price: 14000 },
        { id: "6t", name: "6TB 44,000원", price: 44000 },
        { id: "12t", name: "12TB 88,000원", price: 88000 }
      ]
    },
    gdrive: {
      name: "Google One", cat: "cloud",
      plans: [
        { id: "100", name: "Basic 100GB 2,400원", price: 2400, annual: 24000 },
        { id: "200", name: "Standard 200GB 3,700원", price: 3700, annual: 37000 }
      ]
    },
    spotify: {
      name: "Spotify", cat: "music",
      plans: [
        { id: "basic", name: "베이직 8,690원", price: 8690 },
        { id: "std", name: "개인 11,990원", price: 11990 },
        { id: "duo", name: "듀오 17,985원", price: 17985 },
        { id: "student", name: "학생 6,600원", price: 6600 }
      ]
    }
  },

  /* 통신사 요금제 포함형(택1). price: 추가 부담(원/월) */
  carriers: {
    none: { name: "해당 없음 / 알뜰폰·기타", plans: [] },
    skt: {
      name: "SKT", plans: [
        { id: "best109", name: "베스트 109 (월 109,000원)", options: [
          { label: "넷플릭스 스탠다드 (월 1,000원)", cost: 1000, items: [["netflix", "std"]] },
          { label: "티빙&웨이브 스탠다드 (월 1,000원)", cost: 1000, items: [["tving", "std"], ["wavve", "std"]] },
          { label: "유튜브 프리미엄 (월 1,000원)", cost: 1000, items: [["youtube", "premium"]] },
          { label: "디즈니+ 프리미엄 (월 1,000원)", cost: 1000, items: [["disney", "prem"]] }
        ] }
      ]
    },
    kt: {
      name: "KT", plans: [
        { id: "choice90", name: "초이스 90 (월 90,000원)", options: [
          { label: "유튜브 프리미엄 라이트 (포함)", cost: 0, items: [["youtube", "lite"]] },
          { label: "유튜브 프리미엄 (라이트에서 변경 +4,450원)", cost: 4450, items: [["youtube", "premium"]] },
          { label: "티빙 베이직 (포함)", cost: 0, items: [["tving", "basic"]] },
          { label: "넷플릭스 광고형 스탠다드 (포함)", cost: 0, items: [["netflix", "ad"]] },
          { label: "넷플릭스 프리미엄 (광고형에서 변경 +10,000원)", cost: 10000, items: [["netflix", "prem"]] },
          { label: "디즈니+ 스탠다드 (포함)", cost: 0, items: [["disney", "std"]] },
          { label: "디즈니+ 프리미엄 (스탠다드에서 변경 +4,000원)", cost: 4000, items: [["disney", "prem"]] }
        ] },
        { id: "choice110", name: "초이스 110 (월 110,000원)", options: [
          { label: "유튜브 프리미엄 라이트 (포함)", cost: 0, items: [["youtube", "lite"]] },
          { label: "유튜브 프리미엄 (라이트에서 변경 +4,450원)", cost: 4450, items: [["youtube", "premium"]] },
          { label: "티빙 스탠다드 (포함)", cost: 0, items: [["tving", "std"]] },
          { label: "넷플릭스 광고형 스탠다드 (포함)", cost: 0, items: [["netflix", "ad"]] },
          { label: "넷플릭스 프리미엄 (광고형에서 변경 +10,000원)", cost: 10000, items: [["netflix", "prem"]] },
          { label: "디즈니+ 스탠다드 (포함)", cost: 0, items: [["disney", "std"]] },
          { label: "디즈니+ 프리미엄 (스탠다드에서 변경 +4,000원)", cost: 4000, items: [["disney", "prem"]] }
        ] },
        { id: "choice130", name: "초이스 130 (월 130,000원)", options: [
          { label: "유튜브 프리미엄 라이트 (포함)", cost: 0, items: [["youtube", "lite"]] },
          { label: "유튜브 프리미엄 (라이트에서 변경 +4,450원)", cost: 4450, items: [["youtube", "premium"]] },
          { label: "티빙 스탠다드 (포함)", cost: 0, items: [["tving", "std"]] },
          { label: "넷플릭스 스탠다드 (포함)", cost: 0, items: [["netflix", "std"]] },
          { label: "넷플릭스 프리미엄 (스탠다드에서 변경 +3,500원)", cost: 3500, items: [["netflix", "prem"]] },
          { label: "디즈니+ 스탠다드 (포함)", cost: 0, items: [["disney", "std"]] },
          { label: "디즈니+ 프리미엄 (스탠다드에서 변경 +4,000원)", cost: 4000, items: [["disney", "prem"]] }
        ] }
      ]
    },
    lgu: {
      name: "LG U+", plans: [
        { id: "plus130", name: "플러스플랜 130 (월 130,000원)", options: [
          { label: "넷플릭스 스탠다드 (포함)", cost: 0, items: [["netflix", "std"]] },
          { label: "넷플릭스 프리미엄 (스탠다드에서 변경 +3,500원)", cost: 3500, items: [["netflix", "prem"]] },
          { label: "디즈니+ 스탠다드 (포함)", cost: 0, items: [["disney", "std"]] },
          { label: "티빙 베이직 (포함)", cost: 0, items: [["tving", "basic"]] },
          { label: "유튜브 프리미엄 라이트 (포함)", cost: 0, items: [["youtube", "lite"]] },
          { label: "유튜브 프리미엄 (10,900원 혜택, 본인 부담 4,000원)", cost: 4000, items: [["youtube", "premium"]] }
        ] }
      ]
    }
  },

  /* 단품 통신 결합 (통신사 무관 'all' 포함) */
  singles: [
    { carrier: "all", item: "youtube", plan: "lite", cost: 7900, label: "SKT T우주 YouTube Premium Lite 7,900원" },
    { carrier: "all", item: "tving", plan: "ad", cost: 4500, label: "T우주 티빙 이용권 (광고형) 4,500원" },
    { carrier: "all", item: "tving", plan: "std", cost: 12500, label: "T우주 티빙 이용권 (스탠다드) 12,500원" },
    { carrier: "all", item: "tving", plan: "prem", cost: 16000, label: "T우주 티빙 이용권 (프리미엄) 16,000원" },
    { carrier: "all", item: "youtube", plan: "premium", cost: 13900, label: "LG U+ 유독Pick 유튜브 프리미엄 13,900원" },
    { carrier: "all", item: "netflix", plan: "ad", cost: 6500, label: "LG U+ 유독 넷플릭스 광고형 스탠다드 6,500원" },
    { carrier: "all", item: "netflix", plan: "std", cost: 12825, label: "LG U+ 유독 넷플릭스 스탠다드 12,825원" },
    { carrier: "all", item: "netflix", plan: "prem", cost: 16150, label: "LG U+ 유독 넷플릭스 프리미엄 16,150원" },
    { carrier: "all", item: "disney", plan: "std", cost: 9405, label: "LG U+ 유독 디즈니+ 스탠다드 9,405원" },
    { carrier: "all", item: "disney", plan: "prem", cost: 13205, label: "LG U+ 유독 디즈니+ 프리미엄 13,205원" },
    { carrier: "kt", item: "youtube", plan: "premium", cost: 13900, label: "KT 구독 유튜브 프리미엄 13,900원" },
    { carrier: "kt", item: "youtube", plan: "lite", cost: 8000, label: "KT 구독 유튜브 프리미엄 라이트 8,000원" },
    { carrier: "kt", item: "netflix", plan: "ad", cost: 6500, label: "KT 구독 넷플릭스 광고형 6,500원" },
    { carrier: "kt", item: "netflix", plan: "std", cost: 12500, label: "KT 구독 넷플릭스 스탠다드 12,500원" },
    { carrier: "kt", item: "netflix", plan: "prem", cost: 16000, label: "KT 구독 넷플릭스 프리미엄 16,000원" },
    { carrier: "kt", item: "tving", plan: "ad", cost: 5000, label: "KT 구독 티빙 광고형 5,000원" },
    { carrier: "kt", item: "tving", plan: "basic", cost: 8500, label: "KT 구독 티빙 베이직 8,500원" },
    { carrier: "kt", item: "tving", plan: "std", cost: 12500, label: "KT 구독 티빙 스탠다드 12,500원" },
    { carrier: "kt", item: "tving", plan: "prem", cost: 16000, label: "KT 구독 티빙 프리미엄 16,000원" },
    { carrier: "kt", item: "disney", plan: "std", cost: 10500, label: "KT 구독 디즈니+ 스탠다드 10,500원" },
    { carrier: "kt", item: "disney", plan: "prem", cost: 15500, label: "KT 구독 디즈니+ 프리미엄 15,500원" }
  ],

  /* 여러 서비스를 묶는 결합 상품 */
  bundles: [
    { id: "udouble", label: "LG U+ 유독 더블 스트리밍 (유튜브 프리미엄 + 넷플릭스 광고형, 12개월 약정)", cost: 18900, contract: true, items: [["youtube", "premium"], ["netflix", "ad"]] },
    { id: "tw_pass_ad", label: "T우주패스 티빙&웨이브 (광고형) 6,500원", cost: 6500, items: [["tving", "ad"], ["wavve", "ad"]] },
    { id: "tw_pass_std", label: "T우주패스 티빙&웨이브 (스탠다드) 13,900원", cost: 13900, items: [["tving", "std"], ["wavve", "std"]] },
    { id: "tw_pass_prem", label: "T우주패스 티빙&웨이브 (프리미엄) 17,900원", cost: 17900, items: [["tving", "prem"], ["wavve", "prem"]] },
    { id: "dplus_tving", label: "디즈니+·티빙 번들 (스탠다드) 18,000원", cost: 18000, items: [["disney", "std"], ["tving", "std"]] },
    { id: "dplus_trio", label: "디즈니+·티빙·웨이브 번들 (스탠다드) 21,500원", cost: 21500, items: [["disney", "std"], ["tving", "std"], ["wavve", "std"]] },
    { id: "tving_wavve_ad", label: "티빙·웨이브 더블 이용권 (더블 광고형 스탠다드) 7,000원", cost: 7000, items: [["tving", "ad"], ["wavve", "ad"]] },
    { id: "tving_wavve_slim", label: "티빙·웨이브 더블 이용권 (더블 슬림) 9,500원", cost: 9500, items: [["tving", "ad"], ["wavve", "basic"]] },
    { id: "tving_wavve_basic", label: "티빙·웨이브 더블 이용권 (더블 베이직) 13,500원", cost: 13500, items: [["tving", "basic"], ["wavve", "basic"]] },
    { id: "tving_wavve_std", label: "티빙·웨이브 더블 이용권 (더블 스탠다드) 15,000원", cost: 15000, items: [["tving", "std"], ["wavve", "std"]] },
    { id: "tving_wavve_prem", label: "티빙·웨이브 더블 이용권 (더블 프리미엄) 19,500원", cost: 19500, items: [["tving", "prem"], ["wavve", "prem"]] }
  ],

  /* 카드 정기결제 할인 (2026-12 기준 확인된 것만 숫자 반영, 대상=OTT 5종 정기결제) */
  cards: [
    { id: "none", name: "해당 없음", rate: 0, cap: 0 },
    { id: "zplay60", name: "현대카드 Z play (전월 50만~80만, 한도 6,000원)", rate: 0.10, cap: 6000 },
    { id: "zplay100", name: "현대카드 Z play (전월 100만+, 한도 10,000원)", rate: 0.10, cap: 10000 },
    { id: "select30", name: "삼성 iD SELECT ON (전월 30만~60만, 한도 5,000원)", rate: 0.50, cap: 5000 },
    { id: "select60", name: "삼성 iD SELECT ON (전월 60만+, 한도 약 7,450원)", rate: 0.50, cap: 7450 }
  ],
  cardEligible: ["youtube", "netflix", "tving"]
};
