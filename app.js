// 카카오톡 공유에 사용하는 공개 JavaScript 키입니다.
const KAKAO_JAVASCRIPT_KEY = "e90a5f0f838ac52493c2f4ae88421f13";
const SITE_URL = "https://mico-hair-promo.pages.dev/";
const POSTER_URL = `${SITE_URL}assets/anniversary-poster.png`;
const INSTAGRAM_URL = "https://www.instagram.com/mico_hair_johor/";
const WHATSAPP_URL = "https://wa.me/60172412011";

const shareButton = document.getElementById("kakao-share");
const shareError = document.getElementById("share-error");

shareButton.addEventListener("click", () => {
  if (!window.Kakao || !Kakao.isInitialized()) {
    shareError.textContent = "카카오톡 공유를 시작하지 못했습니다. 카카오 앱 키와 등록 도메인을 확인해 주세요.";
    return;
  }

  Kakao.Share.sendDefault({
    objectType: "feed",
    content: {
      title: "살롱 드 미코 | 8주년 기념",
      description: "인스타그램 팔로우 후 왓츠앱으로 예약하고 방문하시면 20% 할인됩니다. 커트 제외.",
      imageUrl: POSTER_URL,
      link: { mobileWebUrl: SITE_URL, webUrl: SITE_URL }
    },
    buttons: [
      { title: "인스타그램 팔로우", link: { mobileWebUrl: INSTAGRAM_URL, webUrl: INSTAGRAM_URL } },
      { title: "왓츠앱으로 예약", link: { mobileWebUrl: WHATSAPP_URL, webUrl: WHATSAPP_URL } }
    ]
  });
});

if (window.Kakao) Kakao.init(KAKAO_JAVASCRIPT_KEY);
