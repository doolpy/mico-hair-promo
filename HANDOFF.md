# 작업 재개 메모 — SALON de MICO 카카오톡 공유 프로모션
기준일: 2026-12-04 (Asia/Seoul)

## 목표
SALON de MICO 8주년 20% 할인 홍보 페이지 및 KakaoTalk Feed 공유 카드를 완성하고, 기존 이벤트 포스터를 적용해 실제 공유 및 버튼 링크를 검증한다.

## 완료한 작업
- 전용 공개 저장소 생성: https://github.com/doolpy/mico-hair-promo
- GitHub Pages + HTTPS 배포 구성 및 초기 페이지 게시: https://doolpy.github.io/mico-hair-promo/
- 워크플로: `.github/workflows/pages.yml`
- 모바일 반응형 랜딩 페이지, 영어/한국어/중국어 문구, Instagram/WhatsApp 바로가기, 전화/위치/영업시간, Open Graph 메타정보 구성
- Kakao JavaScript SDK의 `Kakao.Share.sendDefault()` Feed 템플릿 구현. 최대 2개 버튼으로 Instagram과 WhatsApp을 연결하도록 작성
- 계정/개인정보/광고 추적 수집 기능은 추가하지 않음
- 직접 확인 당시 랜딩 페이지와 CSS는 HTTPS 200, Instagram은 200, WhatsApp 예약 링크는 연결됨. poster 경로는 404였음.
- 이전 배포에서 브라우저용 JavaScript 키 자리는 `YOUR_KAKAO_JAVASCRIPT_KEY` 상태였으며 공유 기능은 비활성화. Admin 키 등 비밀값은 저장하지 않음.

## 계속 진행할 때 우선 받을 항목
1. 기존 8주년 이벤트 포스터 이미지 파일 (대화에 첨부하거나 경로 제공). 저장 위치는 `assets/anniversary-poster.jpg`로 맞추고 Open Graph와 카카오 카드에 사용한다.
2. JavaScript 키는 2026-12-04에 사용자로부터 받아 `app.js`에 반영하고 공개 Pages 사이트에 재배포 완료. 이 값은 브라우저에서 공개되는 키이다. Admin 키나 비밀번호는 받지 않는다.
3. Kakao Developers 앱 설정에서 사용자가 직접 완료했는지 확인할 항목: 앱 생성/필요한 이용약관 승인, 로고/사업자 정보 등록, JavaScript 플랫폼 도메인 `https://doolpy.github.io` 등록, Product Link 웹 도메인 `https://doolpy.github.io`, `https://www.instagram.com`, `https://wa.me` 등록, 무료 쿼터만 사용하고 유료 추가 사용을 활성화하지 않음.

## 재개 절차
- 포스터와 JavaScript 키가 들어오면 `assets/anniversary-poster.jpg`를 추가하고 `app.js`의 `KAKAO_JAVASCRIPT_KEY` 값을 설정한다.
- `index.html`의 OG 이미지와 `app.js`의 `POSTER_URL`이 실제 이미지로 열리는지 확인한다.
- 변경을 공개 저장소에 반영하고 Pages 배포 완료를 확인한다.
- 실제 공유 버튼으로 KakaoTalk 대상 선택/메시지 전송과 카드 이미지·두 외부 버튼 링크를 검증한다. 실제 카카오톡 앱/단체방 확인이 이 환경에서 불가능하면 사용자 직접 확인 항목으로 표시한다.
- Android/iPhone 실기기 검증은 별도로 수행하거나 미검증 상태를 보고한다.

## 제약 및 정책 메모
- 작업 당시 연결된 Google Drive 검색과 관련 로컬 프로젝트 폴더에서 포스터를 찾지 못했다.
- 이 세션에는 로그인된 개발자 콘솔을 직접 조작할 브라우저/Computer Use 도구가 노출되지 않았다. 사용자가 인증·앱 생성·콘솔 설정을 해야 한다.
- Kakao Developers 문서의 당시 공개 안내: KakaoTalk Share 일일 무료 쿼터 30,000회이며 추가 사용량은 과금될 수 있다.
- GitHub Pages 무료 공개 저장소 제공은 확인했으나, GitHub 정책은 Pages를 온라인 비즈니스 운영용 무료 호스팅으로 쓰는 것을 제한한다고 안내한다. 미용실 예약 홍보 사이트의 정책 적합성을 확인하고, 불가하면 별도 무료 정적 호스팅으로 전환 검토가 필요하다.
