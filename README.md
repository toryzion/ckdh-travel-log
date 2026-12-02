# CKDH Travel Log

관광지 대신 동네에서 여행하는 가족의 기록. 빌드 도구 없이 HTML, CSS, JSON만으로 돌아가는 정적 사이트입니다.

## 구조

```
index.html              랜딩 (경로 패널, 여행 카드, 렌즈, 나비에게 묻기, 원칙)
trip.html               도시 일정 페이지. trip.html#tokyo 처럼 주소 뒤 이름으로 불러옴
og.png, og-src.html     공유 썸네일과 그 원본 (og-src.html을 열어 1200x630으로 캡처)
favicon.svg
assets/site.css         공통 스타일
assets/common.js        고양이 나비 그림, 상단 메뉴, 푸터, 렌즈 분류 규칙
trips/index.json        나라와 도시 목록
trips/<나라>/<도시>.json  도시별 일정 데이터
```

## 새 여행 추가하기

1. `trips/<나라>/<도시>.json` 파일을 만듭니다. 기존 `trips/japan/sendai.json`을 복사해 고치는 게 가장 빠릅니다.
2. `trips/index.json`의 해당 나라 `trips` 배열에 한 줄 추가합니다. 새 나라라면 `countries`에 나라를 하나 추가합니다.
   ```json
   {"id":"fukuoka","path":"trips/japan/fukuoka.json","city":"후쿠오카","en":"Fukuoka",
    "nights":"2박 3일","lat":33.59,"lon":130.40,"tags":["소도시","야타이"],"one":"한 줄 소개"}
   ```
3. `assets/common.js`의 `CITYCOL`에 도시 색을 하나 추가합니다.
4. 랜딩 지도는 위도와 경도로 자동 배치됩니다. 일본 밖 나라라면 `index.html`의 `proj` 범위(경도 124.5~142.5, 위도 32~40.5)를 넓혀 주세요.

렌즈 분류는 일정의 `k` 값과 시간으로 자동으로 정해집니다. 10시 전 `food`는 동네 아침, 이름에 "이자카야"가 들어간 `food`는 이자카야 하루, `poke`는 아이 취향입니다.

## GitHub Pages 배포

1. 이 폴더 전체를 저장소 루트에 올립니다.
2. 저장소 Settings, Pages에서 Source를 `Deploy from a branch`, 브랜치 `main`, 폴더 `/ (root)`로 저장합니다.
3. 1~2분 뒤 `https://<계정>.github.io/<저장소>/` 로 열립니다.

카카오톡 미리보기에 썸네일이 뜨게 하려면 배포 주소가 정해진 뒤 `index.html`과 `trip.html`의 `og:image` 값을 전체 주소(`https://<계정>.github.io/<저장소>/og.png`)로 바꿔 주세요. 카카오는 상대 경로 이미지를 읽지 못합니다.

로컬에서 볼 때는 파일을 더블클릭하지 말고 `python3 -m http.server` 로 띄워서 여세요. JSON을 fetch로 읽기 때문입니다.

## 나비 채팅 (우하단 AI)

모든 페이지 오른쪽 아래 고양이 버튼이 채팅을 엽니다. `assets/chat.js` 하나로 동작하고, 답변 경로는 세 가지 중 되는 것 하나를 씁니다.

| 어디서 열었나 | 답하는 쪽 |
|---|---|
| claude.ai 아티팩트 미리보기 | Claude (설정 없음) |
| GitHub Pages + Worker 주소 입력 | Gemini 무료 키 (아래 설정) |
| GitHub Pages, Worker 없음 | 기록 검색 모드 (키워드로 일정 안에서만 찾음) |

질문할 때마다 `trips/` 의 모든 일정을 요약해 AI에게 함께 보냅니다. 그래서 새 도시를 추가하면 나비도 바로 그 도시를 압니다.

### Gemini 무료 키 연결 (약 10분)

API 키를 HTML에 넣으면 누구나 훔쳐 쓸 수 있습니다. 그래서 Cloudflare Worker를 중간에 둡니다.

1. https://aistudio.google.com 에서 API 키를 발급합니다. 결제 등록 없이 무료 등급으로 씁니다.
2. Cloudflare 가입 후 Workers & Pages, Create, Worker를 만들고 `worker/worker.js` 내용을 붙여넣어 Deploy 합니다.
3. Worker의 Settings, Variables and Secrets에 아래를 넣습니다.
   - `GEMINI_API_KEY` : Secret으로, 1번 키
   - `ALLOWED_ORIGIN` : `https://<계정>.github.io` (끝에 / 없이)
4. `index.html`, `trip.html` 의 `<meta name="ckdh-ai-endpoint" content="">` 에 Worker 주소(`https://xxx.workers.dev`)를 넣고 푸시합니다.

알아둘 점
- 무료 등급은 분당, 일당 요청 수 제한이 있습니다. 가족이 쓰는 정도는 충분하지만 링크가 퍼지면 금방 찹니다. Worker에 IP당 분당 12회 제한을 걸어 두었습니다.
- Gemini 무료 등급은 입력 내용이 Google 제품 개선에 쓰일 수 있습니다. 개인정보(여권번호, 예약번호 등)는 채팅에 넣지 마세요.
- 키가 노출됐다고 느끼면 AI Studio에서 바로 삭제하고 새로 발급해 Secret만 교체하면 됩니다.

## 여행 중 도구 (1단계)

- **오프라인**: `sw.js`가 페이지, 스타일, 모든 도시 일정을 휴대폰에 저장합니다. 출발 전에 와이파이에서 한 번 열어 두면 지하철에서 끊겨도 열립니다. 휴대폰 브라우저 메뉴에서 "홈 화면에 추가"를 누르면 앱처럼 쓸 수 있습니다. 새 파일을 추가했다면 `sw.js`의 `SHELL` 목록과 `VERSION`을 같이 올려 주세요. 도시 일정 파일은 `trips/index.json`에서 자동으로 읽어 저장합니다.
- **오늘 모드**: 도시 페이지에서 여행 첫날을 넣으면 오늘 몇 일차인지, 지금과 다음 장소, 다음 장소 길찾기가 맨 위에 뜹니다. 지난 장소는 흐리게, 지금 장소는 표시됩니다. 기기 시계 기준이라 일본에서는 일본 시간으로 계산됩니다.
- **길찾기**: 장소마다 구글 지도 대중교통 길찾기와 지도 버튼이 있습니다. API 키가 필요 없습니다.
- **비상 카드**: 숙소 이름과 현지어 주소를 넣어 두면 택시 기사에게 크게 보여줄 수 있습니다. 숙소 정보는 도시마다 따로, 그 휴대폰에만 저장됩니다.
- **환율과 면세 계산기**: 가격표 금액을 넣으면 원화, 카드 청구 예상액, 면세 환급 대상 여부를 보여줍니다. 환율은 open.er-api.com, 실패하면 frankfurter.dev에서 받아 6시간 동안 저장해 쓰고, 인터넷이 없으면 마지막 환율을 씁니다.

새 나라를 추가할 때는 `trips/index.json`의 나라 항목에 `currency`, `symbol`, `lang`, `tax`, `emergency`, `phrases`를 넣어야 계산기와 비상 카드가 그 나라에 맞게 바뀝니다. 일본 항목을 복사해서 고치면 됩니다.

## 번역 (2단계)

도시 페이지 왼쪽 아래 "번역" 버튼에서 엽니다. 채팅과 같은 AI를 씁니다(`assets/ai.js`). 그래서 claude.ai 미리보기에서는 Claude가, GitHub Pages에서는 Worker의 Gemini가 처리합니다.

- **말하기**: "내가 말하기"를 누르고 한국어로 말하면 일본어로 번역해서 소리 내어 읽어 줍니다. 한글 발음도 같이 보여줍니다. "상대가 말하기"는 직원이 일본어로 말한 걸 한국어로 보여줍니다. 음성 인식은 브라우저 기능을 씁니다(크롬, 사파리 지원. 파이어폭스는 안 됨). 처음 누를 때 마이크 권한을 허용해야 합니다.
- **글자**: 직접 입력해서 양방향으로 번역합니다.
- **사진**: 메뉴판, 안내문, 일반 글자 세 가지 모드가 있습니다. 메뉴판 모드는 메뉴 정리, 아이 추천 메뉴, 매운 것과 날것 표시, 주문 문장까지 한 번에 만들어 줍니다. 사진은 보내기 전에 긴 변 1280px로 줄여서 데이터를 아낍니다.
- 번역 결과마다 "듣기"와 "크게 보여주기" 버튼이 있습니다.

사진 번역을 쓰려면 Worker를 이번 버전(`worker/worker.js`)으로 다시 배포해야 합니다. 이전 버전은 사진을 받지 않습니다.
