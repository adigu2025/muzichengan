// 全站設定：診所資訊、醫療服務、醫師。改這裡就好，頁面版型不用動。
export { url, fmtDate } from 'site-theme/lib';

export const NOINDEX = true; // 試運行期間不讓搜尋引擎收錄，上線時改 false

export const SITE = {
  name: '木子澄安診所',
  short: '木子澄安診所',
  brand: '木子澄安診所',
  sub: '消化內科・急診外傷科',
  tagline: '高雄仁武的消化內科專科診所，胃鏡、大腸鏡、腹部超音波與腸胃門診。',
  description: '木子澄安診所位於高雄市仁武區，提供消化內科門診、胃鏡與大腸鏡、治療性內視鏡、膠囊內視鏡、腹部超音波、肥胖症治療、微創痔瘡治療與成人健檢。',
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

// 8 個醫療服務。summary 是首頁卡片的一行說明；頁面不寫價格與比較性字眼（醫療法第 85、86 條）
// doctor：負責的醫師 id（對照 DOCTORS）
export const SERVICES = [
  { id: 'gi-clinic', name: '消化內科門診', icon: 'clinic', doctor: 'lin', summary: '胃痛、火燒心、脹氣、排便改變，以及肝功能異常與肝炎追蹤。' },
  { id: 'endoscopy', name: '胃鏡與大腸鏡', icon: 'scope', doctor: 'lin', summary: '檢查食道、胃、十二指腸與大腸，可選擇鎮靜麻醉。' },
  { id: 'therapeutic-endoscopy', name: '治療性內視鏡', icon: 'tool', doctor: 'lin', summary: '內視鏡止血、異物移除與複雜瘜肉切除。' },
  { id: 'capsule', name: '膠囊內視鏡', icon: 'capsule', doctor: 'lin', summary: '吞下膠囊相機拍攝小腸，找胃鏡與大腸鏡看不到的地方。' },
  { id: 'ultrasound', name: '腹部超音波', icon: 'wave', doctor: 'lin', summary: '檢查肝臟、膽囊、胰臟、脾臟與腎臟。' },
  { id: 'obesity', name: '肥胖症治療', icon: 'scale', doctor: 'both', summary: '藥物、飲食與定期追蹤，把肥胖當成慢性病來治療。' },
  { id: 'hemorrhoids', name: '微創痔瘡治療', icon: 'drop', doctor: 'lin', summary: '依痔瘡的分級與症狀，評估適合的治療方式。' },
  { id: 'checkup', name: '成人健檢', icon: 'check', doctor: 'lin', summary: '國健署成人預防保健與自費健康檢查。' },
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
      ['腹部超音波', 'ultrasound'],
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
    note: '週四早診，以及週二、週四午診，是李醫師的門診手術與約診時段，請先來電預約。',
    conditions: ['旅遊醫學', '輕症急診', '急慢性傷口照護', '門診手術與縫合', '急慢性疼痛', '三高慢性病整合醫學', '科學減重', 'POCUS 重點式超音波'],
    procedures: [] as [string, string][],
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
