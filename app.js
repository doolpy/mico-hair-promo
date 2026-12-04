// Kakao Developers JavaScript key: public browser key restricted by the registered SDK domain.
const KAKAO_JAVASCRIPT_KEY = "e90a5f0f838ac52493c2f4ae88421f13";
const SITE_URL = "https://doolpy.github.io/mico-hair-promo/";
const POSTER_URL = `${SITE_URL}assets/anniversary-poster.jpg`;
const INSTAGRAM_URL = "https://www.instagram.com/mico_hair_johor/";
const WHATSAPP_URL = "https://wa.me/60172412011";

const copy = {
  en: {
    brand:"SALON de MICO", copyright:"© SALON de MICO", discountSuffix:"OFF", eyebrow:"A CELEBRATION OF BEAUTY & YOU",
    anniversary:"8TH ANNIVERSARY", special:"SPECIAL", offer:"Follow us on Instagram, book via WhatsApp and visit us to enjoy 20% OFF.",
    exclude:"Haircut excluded.", instagram:"Follow on Instagram", whatsapp:"Book via WhatsApp", artLine:"EIGHT YEARS\nOF YOUR BEAUTY",
    posterNote:"ANNIVERSARY SPECIAL · VISIT US", shareEyebrow:"CELEBRATE WITH US", shareTitle:"Share the anniversary offer",
    shareButton:"Share on KakaoTalk", visitEyebrow:"YOUR SALON IN JOHOR", location:"Iskandar Puteri, Johor Bahru, Malaysia",
    hours:"9:00 AM – 6:00 PM", preferred:"Appointments Preferred", footer:"Eight years of beauty, made together.",
    cardTitle:"SALON de MICO | 8TH ANNIVERSARY",
    cardDescription:"20% OFF when you follow us on Instagram, book via WhatsApp and visit. Haircut excluded.",
    followButton:"Follow on Instagram", bookButton:"Book via WhatsApp",
    shareError:"KakaoTalk sharing could not initialize. Check the JavaScript key and registered site domain."
  },
  ko: {
    brand:"살롱 드 미코", copyright:"© 살롱 드 미코", discountSuffix:"할인", eyebrow:"아름다움과 함께한 8년",
    anniversary:"8주년 기념", special:"특별 이벤트", offer:"인스타그램을 팔로우하고 WhatsApp으로 예약 후 방문하시면 20% 할인해 드립니다.",
    exclude:"커트 제외", instagram:"인스타그램 팔로우", whatsapp:"WhatsApp 예약", artLine:"아름다움과 함께한\n8년",
    posterNote:"8주년 특별 이벤트 · 매장 방문", shareEyebrow:"함께 축하해 주세요", shareTitle:"8주년 혜택 공유하기",
    shareButton:"카카오톡으로 공유", visitEyebrow:"조호르 미용실", location:"말레이시아 조호르바루 이스칸다르 푸트리",
    hours:"오전 9:00 – 오후 6:00", preferred:"예약을 권장합니다", footer:"함께 만들어 온 아름다움의 8년.",
    cardTitle:"살롱 드 미코 | 8주년 기념",
    cardDescription:"인스타그램 팔로우 후 WhatsApp 예약 및 방문 시 20% 할인됩니다. 커트 제외.",
    followButton:"인스타그램 팔로우", bookButton:"WhatsApp 예약",
    shareError:"카카오톡 공유를 시작하지 못했습니다. JavaScript 키와 등록 도메인을 확인해 주세요."
  },
  zh: {
    brand:"SALON de MICO", copyright:"© SALON de MICO", discountSuffix:"优惠", eyebrow:"与你共度美丽时光",
    anniversary:"八周年庆典", special:"周年特惠", offer:"关注我们的 Instagram，通过 WhatsApp 预约并到店，即可享受 20% 折扣。",
    exclude:"剪发项目除外。", instagram:"关注 Instagram", whatsapp:"WhatsApp 预约", artLine:"与你共同创造\n美丽的八年",
    posterNote:"周年特惠 · 欢迎到店", shareEyebrow:"与我们一同庆祝", shareTitle:"分享周年优惠",
    shareButton:"分享到 KakaoTalk", visitEyebrow:"柔佛州的美发沙龙", location:"马来西亚柔佛州新山依斯干达公主城",
    hours:"上午 9:00 – 下午 6:00", preferred:"建议提前预约", footer:"与你共同创造美丽的八年。",
    cardTitle:"SALON de MICO | 八周年庆典",
    cardDescription:"关注 Instagram、通过 WhatsApp 预约并到店，即享 20% 折扣。剪发项目除外。",
    followButton:"关注 Instagram", bookButton:"WhatsApp 预约",
    shareError:"无法启动 KakaoTalk 分享，请检查 JavaScript 密钥和已登记的网站域名。"
  }
};

let currentLanguage = "ko";

function setLanguage(lang) {
  currentLanguage = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
  document.querySelectorAll("[data-i18n]").forEach(node => {
    const value = copy[lang]?.[node.dataset.i18n];
    if (value) node.textContent = value;
  });
  document.querySelectorAll("[data-lang]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.lang === lang)));
}

document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));

const shareButton = document.getElementById("kakao-share");
const shareError = document.getElementById("share-error");
shareButton.addEventListener("click", () => {
  if (!window.Kakao || !Kakao.isInitialized()) {
    shareError.textContent = copy[currentLanguage].shareError;
    return;
  }
  const message = copy[currentLanguage];
  Kakao.Share.sendDefault({
    objectType: "feed",
    content: {
      title: message.cardTitle,
      description: message.cardDescription,
      imageUrl: POSTER_URL,
      link: { mobileWebUrl: SITE_URL, webUrl: SITE_URL }
    },
    buttons: [
      { title: message.followButton, link: { mobileWebUrl: INSTAGRAM_URL, webUrl: INSTAGRAM_URL } },
      { title: message.bookButton, link: { mobileWebUrl: WHATSAPP_URL, webUrl: WHATSAPP_URL } }
    ]
  });
});

if (window.Kakao) Kakao.init(KAKAO_JAVASCRIPT_KEY);
setLanguage("ko");
