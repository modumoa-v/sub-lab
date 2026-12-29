# sub-lab — 구독료 절약 랩 (dev)

`sub.modumoai.com` 정식 오픈 전 **dev 미리보기** 저장소입니다. 모두모아(`modumoai.com`)의 서브 프로젝트로, OTT·AI·클라우드 구독료를 2026년 12월 공식 요금 기준으로 비교하고 통신사 결합·번들·연간 결제·카드 할인을 겹친 최적 조합을 계산합니다.

- dev URL: https://modumoa-v.github.io/sub-lab/
- 모든 페이지 `<meta name="robots" content="noindex, nofollow">` — 서브도메인 연결 전까지 색인 금지
- 순수 정적 HTML/CSS/JS, 외부 요청 0, 의존성 0

## 구성 (12페이지)

| 페이지 | 내용 |
|---|---|
| `index.html` | 홈 — 내 구독료 진단 & 최적 조합 계산기 (`?s=` 공유 URL) |
| `compare.html` | OTT·AI·클라우드 요금표 한눈에 비교 |
| `youtube.html` | 유튜브 프리미엄 가이드 |
| `netflix.html` | 넷플릭스 가이드 |
| `disney.html` | 디즈니+ 가이드 |
| `tving.html` | 티빙·웨이브 가이드 |
| `ai.html` | AI 구독 (ChatGPT·Claude·Gemini·Perplexity) |
| `cloud.html` | iCloud+·Google One |
| `telecom.html` | 통신사 결합 (SKT T우주·KT 구독·LG U+ 유독) |
| `cards.html` | 카드 정기결제 할인 (+ `modumoai.com/cards/` 크로스 링크) |
| `inapp-vs-web.html` | 인앱 결제 vs 웹 결제 |
| `about.html` | 소개·개인정보처리방침·면책·출처 |

## 가격 데이터

- 모든 가격은 `assets/data.js`에 있으며, 2026-12-30 KST 기준 공개 공식 요금(부가세 포함, 웹 결제)입니다.
- 출처 URL과 기준일은 각 페이지 표에 적혀 있습니다. 가격이 바뀌면 `assets/data.js`와 해당 페이지 표·확인일을 함께 갱신하세요.

## 로컬 확인 · 테스트

```sh
python3 -m http.server 8080
# http://localhost:8080/

python3 tests/test_calc.py   # 계산기 로직 회귀 테스트 (QuickJS mock DOM, pip install quickjs)
```

- 테스트 7개: 정가→최적 계산, 티빙&웨이브 T우주패스, SKT 베스트109 포함형, 디즈니+ 트리오 번들, 카드 50% 할인(한도 보정), 공유 URL 왕복.

## 배포

`main`에 푸시하면 `.github/workflows/pages.yml`이 GitHub Pages로 그대로 배포합니다.

## 개인정보

로그인·결제·쿠키·분석 도구 없음. 계산 입력값은 브라우저에서만 처리합니다.
