// 全站設定：診所資訊、醫療服務、醫師。改這裡就好，頁面版型不用動。
export { url, fmtDate } from 'site-theme/lib';

// 生效日前後要換的文字用這個判斷（台灣時間）；1/1 凌晨 deploy.yml 會重新建置
const since = (d: string) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()) >= d;

export const NOINDEX = true; // 試運行期間不讓搜尋引擎收錄，上線時改 false

export const SITE = {
  name: '木子澄安診所',
  short: '木子澄安診所',
  brand: '木子澄安診所',
  sub: '消化內科・急診外傷科',
  // 首頁標題上方的亮點（YT 2026-12-16 定）。分兩組：腸胃肝膽、門診與傷口；手機上一組一行，行首不會出現「・」
  highlight: [['腸胃鏡', '超音波', '肝膽腸胃門診'], ['三高門診', '旅遊醫學', '急慢性傷口照護']],
  tagline: '位於高雄仁武，由肝膽胃腸專科與急診醫學專科醫師看診。',
  description: '木子澄安診所位於高雄市仁武區，提供清醒與鎮靜（舒眠）胃鏡、大腸鏡，腹部與甲狀腺超音波，肝膽腸胃門診、三高追蹤、減重評估、傷口照護與門診手術。',
  lang: 'zh-Hant-TW',
};

export const CLINIC = {
  name: '木子澄安診所',
  address: '高雄市仁武區仁孝路 282 號',
  addressParts: { region: '高雄市', locality: '仁武區', street: '仁孝路282號', country: 'TW' },
  tel: '07-3739496',
  telLink: 'tel:+88673739496',
  booking: 'https://adigu2025.github.io/book/',
  // 看診進度：目前連到展望雲端候診中心。官網直接顯示號碼要等展望授權（見主 repo 診所官網/官網四項功能評估-2026-12-16.pdf）
  queue: 'https://wroom.vision.com.tw/MainPage/ClinicInfo.aspx?CliID=W7lTf0wrhMSX20uUn%2fWONg==#WInfos',
  map: 'https://www.google.com/maps/search/?api=1&query=%E6%9C%A8%E5%AD%90%E6%BE%84%E5%AE%89%E8%A8%BA%E6%89%80',
};

export const LINKS = {
  line: 'https://lin.ee/tozJQav',
};

// 醫療服務。featured 是首頁「看診項目」的六項，順序照 YT 2026-12-16 列的診所特色；其餘列在「其他檢查與治療」
// summary 是卡片的一行說明；頁面不寫價格與比較性字眼（醫療法第 85、86 條）
// doctor：負責的醫師 id（對照 DOCTORS），both 是兩位都看
export const SERVICES = [
  { id: 'endoscopy', name: '胃鏡與大腸鏡', icon: 'scope', doctor: 'lin', featured: true, summary: '可選清醒或鎮靜（舒眠）檢查，看食道、胃、十二指腸與大腸。' },
  { id: 'ultrasound', name: '腹部與甲狀腺超音波', icon: 'wave', doctor: 'both', featured: true, summary: '檢查肝臟、膽囊、胰臟、脾臟、腎臟與甲狀腺。' },
  { id: 'gi-clinic', name: '肝膽腸胃門診', icon: 'clinic', doctor: 'lin', featured: true, summary: '胃痛、火燒心、脹氣、排便改變，以及肝功能異常與肝炎追蹤。' },
  { id: 'chronic', name: '三高門診追蹤', icon: 'heart', doctor: 'both', featured: true, summary: '高血壓、高血糖、高血脂的定期檢查與用藥調整。' },
  { id: 'obesity', name: '減重評估與治療', icon: 'scale', doctor: 'both', featured: true, summary: '減重前先做身體組成分析、腹部超音波與抽血，再安排飲食、藥物與追蹤。' },
  { id: 'wound', name: '傷口照護與門診手術', icon: 'bandage', doctor: 'lee', featured: true, summary: '急慢性傷口換藥與照護，以及縫合等門診小手術。' },
  { id: 'therapeutic-endoscopy', name: '治療性內視鏡', icon: 'tool', doctor: 'lin', featured: false, summary: '內視鏡止血、異物移除與複雜瘜肉切除。' },
  { id: 'capsule', name: '膠囊內視鏡', icon: 'capsule', doctor: 'lin', featured: false, summary: '吞下膠囊相機拍攝小腸，找胃鏡與大腸鏡看不到的地方。' },
  { id: 'hemorrhoids', name: '微創痔瘡治療', icon: 'drop', doctor: 'lin', featured: false, summary: '依痔瘡的分級與症狀，評估適合的治療方式。' },
  { id: 'checkup', name: '成人健檢', icon: 'check', doctor: 'lin', featured: false, summary: '國健署成人預防保健與自費健康檢查。' },
] as const;

export type ServiceId = (typeof SERVICES)[number]['id'];

// 服務頁的固定段落（設計借鏡對照表第一節），內容撰寫中的頁面先列出這些段落
export const SERVICE_SECTIONS = ['這是什麼', '適合誰', '風險', '檢查前準備', '檢查當天', '檢查後與報告', '常見問題'];

// 醫師。code 對照 book 預約頁排班表的 A／B；學經歷只寫學歷、經歷與專科資格（醫療法第 85 條）
export const DOCTORS = [
  {
    id: 'lin',
    code: 'B',
    name: '林彥廷 醫師',
    en: 'Yan-Ting Lin, MD',
    dept: '消化內科（肝膽胃腸科）',
    title: '肝膽胃腸專科醫師',
    intro: '我是消化內科醫師林彥廷，負責診所的腸胃與肝膽門診、腹部超音波，以及胃鏡與大腸鏡檢查和治療。',
    note: '胃鏡、大腸鏡等內視鏡檢查需要預約安排。',
    conditions: ['胃食道逆流', '肝膽胃腸疾病', '急慢性肝炎', '三高慢性病', '肥胖照護'],
    procedures: [
      ['胃鏡與大腸鏡', 'endoscopy'],
      ['治療性內視鏡：止血、瘜肉切除、異物移除', 'therapeutic-endoscopy'],
      ['膠囊內視鏡', 'capsule'],
      ['腹部與甲狀腺超音波', 'ultrasound'],
      ['微創痔瘡治療', 'hemorrhoids'],
    ],
    education: [
      '長庚大學醫學院 西醫中醫雙學士',
      '林口長庚醫院 肝膽胃腸科主治醫師',
    ],
    boards: [
      '台灣內科醫學會 專科醫師',
      '台灣消化系醫學會 專科醫師',
      '台灣消化系內視鏡醫學會 專科醫師',
      '台灣腸道醫學會 會員',
      '台灣肥胖醫學會 會員',
    ],
  },
  {
    id: 'lee',
    code: 'A',
    name: '李品翰 醫師',
    en: '',
    dept: '急診外傷科',
    title: '急診醫學專科醫師',
    intro: '',
    note: since('2027-01-01')
      ? '週二早診與午診，以及週三、週四午診，是李醫師的門診手術與約診時段，請先來電預約。'
      : '週四早診，以及週二、週四午診，是李醫師的門診手術與約診時段，請先來電預約。',
    conditions: ['旅遊醫學', '輕症急診', '急慢性傷口照護', '門診手術與縫合', '急慢性疼痛', '三高慢性病整合醫學', '科學減重', 'POCUS 重點式超音波'],
    procedures: [
      ['傷口照護與門診手術', 'wound'],
      ['腹部與甲狀腺超音波', 'ultrasound'],
      ['三高門診追蹤', 'chronic'],
      ['減重評估與治療', 'obesity'],
    ],
    education: [
      '長庚大學醫學院 西醫中醫雙學士',
      '義大醫院 急重症醫學部總醫師',
    ],
    boards: [
      '台灣急診醫學會 急診專科醫師',
      '台灣燒傷暨傷口照護學會 會員',
      '台灣疼痛醫學會 會員',
      '台灣肥胖醫學會 會員',
    ],
  },
] as const;
