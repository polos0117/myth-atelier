# 패치 기록

파일을 고친 쪽이 직접 한 칸 적는다. 규칙은 `AGENTS.md` 의 "고쳤으면 적는다" 에 있다.
집 화면(`index.html`)의 **패치 기록** 단추가 이 파일을 그대로 읽어 보여 준다.

모양은 두 줄이 전부다. 한 칸은 `##` 으로 시작하고 `날짜 · 누가 · 무엇을 바꿨나` 를
가운뎃점으로 나눈다. 그 아래 `-` 줄에 `파일 — 왜/무엇` 을 파일마다 하나씩 적는다.
날짜는 `2026-09-21` 꼴, 누가는 `claude` 또는 `gpt`, 새 칸이 위로 간다.
이 안내글은 첫 `##` 앞이라 화면이 읽지 않는다. `node tests/patch.cjs` 가 모양을 본다.






## 2026-12-14 · claude · 동물 무늬 · 가죽 · 페이크 퍼 옷 열일곱(사용자 「레오파드 가죽이랑 털옷 넣어줘. 비슷한 계열 옷 더 넣어도 좋을거 같은데」)
- data/casual-tree.json · data/casual-tree-v2.json — 화풍공방 공통 원본 동기화(동물 무늬 · 가죽 · 퍼 옷 열 — 파티 · 스트리트 · 겨울 · 동탄 갈래가 없어 일곱은 건너뜀)

## 2026-12-14 · claude · 공통 옷 11 · 장소 4 · 자세 · 세계 원단 · 배색 위치(사용자 xlsx 검토 「응 순서대로 진행해줘」 2번)
- data/casual-tree.json · data/casual-tree-v2.json — 화풍공방 공통 원본 동기화(장소 넷 · 옷 열하나, start_median) — 버전2 자세 칸은 버전2 공방만

## 2026-12-13 · claude · 공방 공통 일상컷 장소 16 · 옷 20 넣기
- data/casual-tree.json — 공통 장소 16(라벤더 들판 · 벚꽃 길 · 은행나무 길 · 과수원 · 포도밭 · 등대 절벽 · 항구 잔교 · 갯바위 · 도예 공방 · 피아노 연습실 · 레코드 가게 · 빈티지 옷가게 · 옥상 영화관 · 천문관 · 와인 셀러 · 향초 공방)을 같은 묶음 뒤에, 하는 일 places 에 그 장소, 옷 갈래 끝에 공통 옷(작업복 · 실내복 · 평상복 — 비옷 둘 · 계절 넷). 사용자 「공통 배경이랑 의상도 다른 공방에 넣어줘」. 원본은 화풍공방 shared/data/casual-common.json, node shared/sync-casual.cjs 가 쓴다 — 손으로 고치지 않는다
- data/casual-tree-v2.json — 그 장소의 장소 특징(places), 옷의 손 · 활동 특징(outfit_features.add)

## 2026-12-09 · claude · 즐겨찾기 removeMany · restore — 공방 모음의 골라서 빼기

- lib/favorites.js — 화풍공방 shared 원본에서 맞춤(sync.cjs). 여러 칸을 한 번에 빼고(한 번 읽고 한 번 쓴다 · 사건 한 번) 되돌리는 removeMany · restore 를 더했다. 허브 favorites.html 「골라서 빼기」 가 쓴다 — 공방 도감 동작은 그대로

## 2026-12-06 · claude · core v15 — 나이 baby_faced(동안)
- 사용자 「설계표에 19세랑 동안 값도 같이 넣고 기존 이미지 있는것도 포함해서 재분배 시켜줘. 다른 공방도 마찬가지야」
- lib/prompt-spec.js — style-atelier core v15 블록(나이 baby_faced), prompt.html ?v=core15

## 2026-12-06 · claude · core v14 — 나이 nineteen(열아홉 성인)
- 사용자 「성인 나이 지시에 nineteen years old adult 도 만들어줘」
- lib/prompt-spec.js — style-atelier core v14 블록(나이 nineteen — 이 공방 나이 표엔 열쇠가 없어 글은 그대로), prompt.html ?v=core14

## 2026-12-02 · claude · core v13 — 갈색 눈(노랗게 그리지 않게)
- 사용자 「4개공방 눈 색에 노란색이 왜 이렇게 많은거 같아?」 → 「응 대전 먼저 올리고 눈 색 작업해줘」
- lib/prompt-spec.js — style-atelier core v13 블록: dark_brown 「…, not amber or gold」, hazel 「green-brown, not yellow」(이 공방 표에 있는 열쇠만 덮는다 — 새 열쇠 chestnut_brown · black_brown · soft_brown · grey_brown 은 공방 표에 넣을 때 쓴다)
- prompt.html — ?v=core13

## 2026-11-30 · claude · core v12 — 길고 가는 눈은 뜬 눈으로
- 사용자 「이거봐봐 완전 못생겼잖아」(GPT 세션 베이징 사이버펑크 · 제갈량 메카 1안 — 긴 홑꺼풀 눈이 실눈 · 눈 감은 웃음으로) → 「응 고쳐서 다시 그리는데 gpt 세션에서도 그려봐야겠어」
- lib/prompt-spec.js — style-atelier core v12 블록(core/sync.cjs): 눈 monolid_long · fox · phoenix 에 「fully open … not squinting」, half_smile 에 「eyes open」, 인상 decadent 의 heavy-lidded → 뜬 눈
- prompt.html — prompt-spec.js · look-spec.js ?v=core12

## 2026-11-30 · claude · core v11 블록
- lib/prompt-spec.js — core v11(체형 여섯 · 헤어스타일 열둘) 블록. 이 공방 표에 없는 열쇠는 들이지 않아 지시문은 그대로
- prompt.html — ?v=worldx

## 2026-11-29 · claude · core v10 블록
- lib/prompt-spec.js — core v10(가르마 · 머리 길이 칸) 블록. 이 공방 표에 없는 열쇠는 들이지 않아 지시문은 그대로
- prompt.html — ?v=hair10

## 2026-11-29 · claude · core v9 블록
- lib/prompt-spec.js — core v9(외형 문구 늘리기 — 새 값 · 광대 · 눈 간격 · 눈매 디테일) 블록. 이 공방 표에 없는 열쇠는 들이지 않아 지시문은 그대로
- prompt.html — ?v=face9

## 2026-11-29 · claude · core v8 블록
- lib/prompt-spec.js — core v8 얼굴 낱말 블록(화풍공방 core/v8)
- prompt.html — ?v=face8 · casual-tree-v2.js ?v=far1(앞서 바뀐 공용 모듈 캐시)

## 2026-11-26 · claude · 공용 casual-tree.js 받기(세계 장면 장소)
- lib/casual-tree.js — 공용(style-atelier/shared) 그대로: isRequired 가 required.world.scene_places 를 본다(삼국지 2026-11-26). 이 공방 표엔 그 칸이 없어 하는 일은 같다
- prompt.html — casual-tree.js ?v=req1

## 2026-11-26 · claude · 새 판 살피기 — 주소에 시각 붙이지 않기
- lib/fresh.js — 사용자 「공방에서 뒤로가기로 허브 이동한때마다 떠」(GitHub Pages 「Rate limit exceeded」): 새 판을 묻는 HEAD 주소에서 `?_=시각` 을 뺐다. 시각을 붙이면 CDN 캐시를 건너뛰어 화면을 열 때마다 원본까지 갔다. 브라우저 캐시는 그대로 no-store 로 건너뛴다(Pages 가 십 분 캐시하므로 새 판은 늦어도 십 분 안에 보인다)
- *.html — lib/fresh.js ?v=cdn1

## 2026-11-25 · claude · 즐겨찾기 알림 말 — 공용 파일에서 빼서 낱말 표로
- lib/words.js · lib/favorites.js(공용 사본) · ?v — 공용 favorites.js 에 박혀 「화면 코드에 한글 금지」 검사(words)를 깨던 가득 · 저장 공간 알림 말을 빼고, 낱말 표 dex.fav.full · dex.fav.quota 로

## 2026-11-25 · claude · 허브 즐겨찾기 — 크게 보기 꽉 채우기 · 가로 보기 · 한도
- lib/favorites.js — style-atelier shared 판(원본이 공방 모음에서 shared 로): 3000칸, 가득이면 오래된 것을 빼지 않고 거절 · error() · message() · room(), 저장 공간 모자람(QuotaExceededError)은 'quota'(담아 둔 칸 그대로)
- dex.html — 상세 · 크게 보기 하트 알림이 가득 · 저장 공간이면 그 말(FAV.message()), favorites ?v=2
- AGENTS.md — favorites.js 원본은 style-atelier shared

## 2026-11-25 · claude · 공용 파일 한 곳에서 — style-atelier shared · sync
- lib/casual-tree.js — style-atelier shared 판(`animals` 함수 하나 더함 — 동물이 배경에 나오는 장소, 이 공방은 아직 안 씀). 계획기 출력(네 카드 × 씨앗 둘) 앞뒤 같다
- lib/casual-tree-v2.js — 그대로: shared 판(도시 · 삼국지 · 원소 · 포켓몬)과 갈라진 뒤 쌓인 규칙이 이 공방 검사기(`tools/casual-tree-v2.py`)와 지시문 검사(뒷모습 돌아보기 손 줄)와 어긋나 sync 밖 — 옮기려면 검사기 · 검사를 같이
- AGENTS.md — `lib/casual-tree.js` 는 style-atelier `shared/` 에서만 고치고 `node shared/sync.cjs` 로 옮긴다
- prompt.html — casual-tree ?v=4

## 2026-11-23 · claude · 인상 열네 개 더함 — 섹시 · 도발 · 퇴폐 · 팜파탈 · 새침 · 도도 · 여우 · 몽환 · 신비 · 당당 · 냉미녀 · 수줍음 · 당찬 · 아련함
- lib/prompt-spec.js — 화풍공방 core v7 블록 다시 옮김(FACE_DESIGN.impression 에 열네 열쇠 — 이 공방은 얼굴 설계 표가 없어 지시문은 그대로). 사용자 2026-11-23 「인상중에 뭔가 섹시,도발, 퇴폐 느낌이 없네」 → 「다 넣어주고 공방 다 적용해줘. 설계 있는거에서도 옮겨주고」. prompt-spec ?v= 올림

## 2026-11-23 · claude · core v7 나이 문장 — 20대 초 youthful · 중반 young-adult · 후반 clear adult
- lib/prompt-spec.js — 화풍공방 core v7 블록 다시 옮김(나이 문장: 20대 초 youthful · 중반 young-adult · 후반 clear adult). prompt-spec ?v= 올림

## 2026-11-20 · claude · core v7 — 얼굴 낱말에서 크기 말을 빼고 모양 · 방향만
- 사용자 「이건 공통적으로 손볼 부분 같긴한데」 → 「이건 지금 고치자」 → 「옮겨주고」. style-atelier core/v7 — VOCAB_EN 얼굴 낱말(face_shape · eyes · brows · nose · lips 스물다섯)과 FACE_DESIGN.eye_size 에서 크기 말을 빼고, 이목구비 크기는 자연스러운 범위 · 차이는 눈꼬리 · 눈썹 곡선 · 입꼬리 · 턱선으로(예: square_soft · broad_soft · wide_smile · round_large). 도시 공방 해치 스팀펑크 시험에서 각진 얼굴 · 넓은 코 · 넓은 입 · 긴 아몬드 눈이 겹쳐 넓적하게 나왔다. 열쇠는 그대로 — 이 공방 lib/ 끝 core 블록을 node core/sync.cjs 로 v7 로 옮겼다(블록은 손으로 고치지 않는다). 이미 그린 그림은 그대로.

## 2026-11-13 · claude · core v6 · 체형 선택지 둘(슬림 근육형 · 아담한 풍만형)
- lib/prompt-spec.js — VOCAB_EN.body(lean_toned · petite_voluptuous, core 블록이 덮는다)를 새로 두고 체형 선택지 · 견본 줄에 두 값(영어 글 그대로). 사용자 「pkm,myth은 그림 없어도 추가해줘」
- lib/prompt-spec.js FIGURE_NOPIC · lib/prompt-myth.js figureURL · prompt.html — 견본 그림이 없는 값은 주소를 만들지 않고 견본 칸에 글자만
- lib/prompt-spec.js — core:v6 블록. prompt.html ?v= 올림(prompt-spec · prompt-myth)

## 2026-11-12 · claude · 검사 정리 — 겹치는 검사 둘 지우고 느린 검사 반복 줄이기
- 사용자 2026-11-12 「각 공방별로 필요없고 쓸데없이 시간만 잡아먹는 검사들 좀 없애줘」 — 보는 것(단언의 종류)은 남기고 반복만 줄였다
- tests/core-sync.cjs 지움 — 화풍공방 tests/core.cjs 가 이 저장소 core 블록을 같은 sync --check 로 본다. AGENTS.md 검사 표 · IMAGE_RULES.md 를 그쪽으로
- tests/casual-tree-v2.py 지움 — 검사기 tools/casual-tree-v2.py 는 game-atelier 원본 그대로, 변형 검사도 game 쪽과 한 줄만 달랐다. 이 저장소 표는 python3 tools/casual-tree-v2.py check 가 본다
- tests/casual-tree-v2.cjs — 랜덤 2000 · 바꾸기 1500 → 300 · 200(공방 공통 수), 무기마다 랜덤 33자루 × 40 → 10자루 × 20. 83초 → 13초
- tests/theme-screen.cjs — 결 13개 색 · 대비는 집에서 다 보고, 화면 일곱마다는 결 둘(처음 · 마지막) · 크기 둘(덮개 · PC). 56초 → 10초
- tests/header-layout.cjs — 크기 다섯 → 셋(덮개 · PC · 낮은 가로 화면 — 제목이 숨는 갈래). 36초(한 번은 120초 넘김) → 21초
- tests/gallery-screen.cjs — 폭 넷 → 둘(344 · 1440, 사이 크기는 dex-favorites 가 본다). 14초 → 3초
- tests/museum-screen.cjs — 휴대폰 손잡이 · 두 번 누르기 단계 뺌(헤드리스 소프트웨어 GL 에서 2분 넘고 흔들렸다). 이 환경에선 전처럼 명판 기다리기에서 시간 넘김 — 그건 그대로
- tests/museum-grow.cjs — 새 방 안 키보드 걷기 뺌(걷기는 museum-screen), 한 장 그릴 때마다 오래 기다리던 evaluate 넷을 하나로. 55~83초 → 35~40초
- AGENTS.md — draft-sim 을 검사 표에 --quick 으로(규칙 0.3초, 빼면 600판 균형 표 41초)

## 2026-11-12 · claude · 도감 크게 보기에 즐겨찾기 하트
- 사용자 「크게보기에도 즐겨찾기 추가 다 해야돼. 지금까지 그게 없었어」 — 하트가 상세에만 있었다(포켓몬 도감 37a75ef 와 같은 일)
- dex.html — Zoom 위 띠에 하트(#zoom-fav, 「♡ 즐겨찾기」): 지금 넘겨 보는 그림 한 장을 담고 뺀다, 넘기면 그 그림의 상태, 닫으면 상세 하트와 같다. 담는 칸 만들기를 favEntry() 하나로(상세 하트와 같이 쓴다 — 칸 모양 · link ?card=&pic= 그대로). 알림(aria-live)은 띠 바로 밑에 붙어 띠가 두 줄인 폰에서도 아래 넘기기 단추를 안 가린다. 저장이 막히면 상세와 같은 「못 담았어요」. 폰에서는 원본 크기와 같은 둘째 줄. 담기면 분홍. 화면 안 style 이라 ?v 올릴 공용 파일 없음
- tests/dex-favorites.cjs — 크게 보기 하트(344×882: 담김 · 상세와 같은 칸 · 넘기면 그 그림 상태 · 닫으면 상세와 같음 · 44px · 띠 안 · 알림이 넘기기 단추를 안 가림, 저장이 막힌 브라우저). 그림이 체크아웃에 없으면 큰 그림이 안 떠 멈춘다 — img/ 에 가다 그림(아무 webp)을 같은 이름으로 두고 돌린다

## 2026-11-12 · claude · 공방 지도의 문에서 넘어올 때 페이드
- index.html · dex.html · prompt.html · auto.html · museum.html · draft.html · duel.html · run.html — 머리(`<title>` 바로 아래)에 한 줄: `@view-transition { navigation: auto; }`(동작 줄이기면 꺼진다)와, 여기서 나갈 때는 전환을 그만두는 `pageswap` · 끊긴 전환의 콘솔 오류를 받아 두는 `pagereveal` 한 마디씩. 공방 지도(polos0117.github.io)의 대미궁에서 문을 누르면 이 페이지가 페이드로 들어온다 — 공방 안에서 쪽을 옮길 때는 전과 같다. 문서 간 전환을 모르는 브라우저도 전과 같다
- 사용자 2026-11-12 「각 공방 저장소에도 한 줄 넣고 VT_READY 에 더해줘」 — 약속은 공방 지도 README 「방에 들어가는 연출」

## 2026-11-11 · claude · core v5 블록
- core 블록 판만 v5(표식 red_lip 을 연하게) — 이 공방엔 표식 표가 없어 지시문 변화 없음

## 2026-11-11 · claude · 일상컷 화풍 지시 한 방향으로 · 저주 「은색」 고침(감사 M1 · M2)
- M1 일상컷: 맨 앞 STYLE 줄(첨부 그림의 그림체 그대로)과 반대로 「고른 화풍으로」 를 말하던 네 곳 — 입력 줄 「Render her in the selected style rather than copying the attached image’s rendering(첨부 그림체를 베끼지 말고 고른 화풍으로)」 빼기, 카메라 줄 「The selected rendering style still controls lighting and surfaces(고른 화풍이 빛과 질감을 정한다)」 → 「Lighting follows the scene(빛은 장면을 따른다)」, 마지막 확인 「…and the selected rendering style」 → 「…and the attached image’s rendering(첨부 그림의 그림체)」, 프레임 줄의 「and the selected rendering style controls lighting and surfaces」 빼기
- M2 저주: 「the silver plates stay silver(은색 판은 은색으로)」 → 「her armor keeps its own base colors(갑옷은 자기 원래 색을 지킨다)」 — 무기 색이 은색이 아닌 151장(묠니르 등)에 없는 은색 장갑을 불렀다. 스킨 저주의 SKIN NOTE 괄호 「(where the text below says silver, read it as the skin’s base armor color)」 도 같이 뺐다
- tests/prompt-engine.cjs · tests/prompt-sections.cjs 저주 검사를 새 글로, prompt.html prompt-spec · prompt-myth ?v 하나씩 올림. 검사 — 처음부터 깨져 있던 넷(도감 · 박물관) 말고 통과
- 사용자 2026-11-11 「m1,m2는 다 고쳐줘」

## 2026-11-11 · claude · 지시문을 칸 꼴로 — 액션 · 각성 · 저주 · 스킨이 삼국지와 같은 「머리말 + 다섯 칸」
- lib/prompt-myth.js — 일상컷이 아닌 지시문(액션 · 각성 · 저주 · 스킨 · 스킨의 각성 · 저주)을 칸 꼴로 짓는 buildSections 를 더했다. 글은 예전 문단 꼴 그대로이고 자리만 옮긴다 — 옛 조립은 문단에 이름표만 붙여 남겼고(스위치를 끄거나 설정에 _long 을 주면 예전 글자 그대로), 외형 묶음은 identityGroups 로 두 꼴이 같은 값을 쓴다. 일상컷(refLock 포함)은 손대지 않았다. 까닭: 사용자 2026-11-11 「초안 없이 다 진행해줘」(3단계 — 칸 꼴 통일)
- lib/prompt-spec.js — SECTIONS 표(스위치 on · 3칸 머리에 넣는 말 costume/genre · 삼국지와 같은 줄 머리 · OUTPUT 문장을 보내는 칸 · 외형 묶음의 줄 · 옛 줄 이름을 가리키던 말)를 더했다. 칸 머리 · 해부 줄 · Avoid 줄은 여기 없고 파일 끝 core 블록의 CORE_FRAME 에서 온다(블록은 손대지 않았다). 화풍 문장 · 다른 표는 그대로
- 칸 대조 — 머리말: WEAPON(전설 앞까지) · SUBJECT 첫 문장 · OUTPUT 첫 문장 / 1 STYLE: STYLE / 2 CHARACTER: IDENTITY 머리 · Age · Face —(얼굴 계통 + FACE 묶음) · Body and hair(BUILD + HAIR 묶음) · Expression · Legend(WEAPON 줄의 전설) · ANATOMY 첫 문장 · BODY 나머지 · core 해부 줄 / 3 ARMOR|COSTUME — 갈래: WEAPON LOOK · 방어구의 입는다 줄 · SKIN LOOK · SKIN NOTE · OUTPUT 의 Change only this/Replace 문장 · EMBODIMENT · SILHOUETTE · 신화권 언어 · Outfit direction / 4 SCENE: OUTPUT 의 Keep the attached image … · The pair must … · Default stance(Pose) · POSTURE · Vertical 2:3 …(Composition) · SHOT 묶음 · SCENE NOTE / 5 CONSTRAINTS: ONE FIGURE ONLY. · She does NOT hold … · 손 줄 · HANDS(각성 · 저주 · 스킨) · Avoid
- 바뀐 글 — 줄 머리는 첫 글자만 대문자(WEAPON LOOK → Weapon look …), 외형 묶음 머리 BASE · BUILD · FACE · HAIR · SHOT → Age · Face — · Body and hair · Expression · Shot —, 나이 「Apparent age: 20s.」 → 「Age: 20s.」 / 「No …」 금지 문장 셋(ONE FIGURE ONLY 뒤 · ANATOMY 뒤 · 스킨의 No text, logos, emblems or names.)은 5칸 Avoid 한 줄로(text · logo 는 한 번) / 「(see WEAPON LOOK)」 → 「(see the weapon look above)」, 「the SKIN LOOK above」 → 「the skin look above」 / BODY 줄의 「— one head, two arms and two legs, each joined at its natural joint」 는 core 해부 줄과 겹쳐 뺐다. 그 밖의 글은 그대로 — 방어구의 입는다 줄은 「; no shield, no other gear, nothing in her hands」 까지 한 줄로 3칸 무기 모양 밑에 둔다
- tests/prompt-sections.cjs — 새 검사: 전 카드 × 액션(기본 · 천 · 다 켠 것 자세마다) · 각성 · 저주 · 스킨 세 상태 1701장이 여섯 덩어리 · 칸 머리 = core 칸 틀 · 2칸 끝 해부 줄 · Avoid 는 5칸 맨 끝 · Avoid 밖 「No …」 없음 · 옛 줄 이름 · 찌꺼기 없음 · 옛 꼴의 마디를 하나도 잃지 않음(달라진 마디는 검사 안 목록) · 낱말 265~718 · 스위치 · 일상컷 그대로
- tests/core-sync.cjs — 새 검사: lib/prompt-spec.js 끝 core 블록이 있고 CORE_VERSION · CORE_FRAME 이 서며, 옆에 style-atelier 가 있으면 그 core/sync.cjs --check 로 원본과 같다
- tests/prompt-engine.cjs — 옛 꼴 조건은 스위치를 끈 판(st._long)으로 그대로 보고, 지금 나가는 칸 꼴에도 같은 조건(이름 · 화풍 · 출력 · 몸 줄 · 빈손 · 스킨 · 방어구 · 선택 문단 · 고른 외형 · 낱말 예산 +12)을 칸 꼴 말로 더했다. 손가락 개수는 core 해부 줄에만 있다
- tests/prompt-screen.cjs · tests/prompt-pack-screen.cjs — 화면 · 묶음의 지시문이 칸 꼴이라 줄 머리 말(Weapon: · Weapon look · Silhouette: · Posture: · Scene note:)을 칸 꼴 기준으로 고치고, 화면이 여섯 덩어리인지 · 묶음의 일상 자리만 옛 꼴인지를 더 본다
- prompt.html — prompt-spec.js?v=28 · prompt-myth.js?v=19
- IMAGE_RULES.md · AGENTS.md — 칸 꼴 한 단락(칸마다 무엇 · 달라진 글 · 스위치 · 검사)과 검사 두 줄

## 2026-11-11 · claude · 비교용 화풍 열셋 내림
- data/style.json — game_keyart 말고 열셋(cinematic_semi_real · glossy_kr_game · game_cgi · semi_real_paint · glossy_promo · mecha_cinematic_keyart · photoreal · anime_illust · cel_anime · painterly · retro_anime · ink_wash · bright_catalog)에 retired 2026-11-11 · retired_why. data/img.json 기준 궁니르 한 자루에 세 장씩(glossy_promo 만 미스틸테인 네 장까지), game_keyart 는 197자루. 사용자 「비교용도 지금은 무의미해서 … 다 내려줘」
- lib/prompt-spec.js — RETIRED_STYLES · LIVE_STYLES. 문장은 STYLES 에 그대로(옛 기록을 열면 같은 지시문) · prompt.html 화풍 고르개는 LIVE_STYLES 만, 저장된 설정 · 옛 기록이 내린 화풍이면 「· 내린 화풍」 하나만 더 보인다
- tools/prompt-pack.cjs · tools/casual-plan.cjs · tools/upload-art.py — 새 작업에 내린 화풍을 주면 막는다(계획기의 기본 화풍 고르기도 내린 것은 건너뛴다). 등록기(register-images.py)는 옛 그림을 계속 받는다
- dex.html · lib/words.js(style.retired) — 도감은 옛 비교 그림을 그대로 보여 주되 화풍 이름 뒤에 「· 내린 화풍」. words.js ?v=myth53 · prompt-spec.js ?v=27
- tests/prompt-engine.cjs · tests/data.cjs · tests/prompt-screen.cjs — RETIRED_STYLES 와 style.json 의 retired 가 같은지, 살아 있는 목록, 생성기 고르개가 살아 있는 것만 · 옛 화풍 기록 열기
- IMAGE_RULES.md · PROMPT_IMAGE_WORKFLOW.md · .claude/skills/upload-art/SKILL.md — 새 그림은 살아 있는 화풍(game_keyart)만

## 2026-11-03 · claude · 일상컷 얼굴 · 화풍은 첨부 그림에 맡긴다
- lib/prompt-myth.js — 일상컷 지시문 끝에서 refLock: 화풍 문장 → 「STYLE: keep the attached image's rendering exactly …」, 나이 줄 → 「FACE: exactly the face of the attached image …」(없으면 CHARACTER 밑에), 표정 줄 끝에 「눈썹 · 눈꺼풀 · 입꼬리로만」, FINAL CHECK 줄 뺌. 사용자 「일상컷 저거 너무 이상해」 → 「이제 좀 낫네」 → 「응 다 적용해줘」 — 화풍 · 얼굴 문장을 새로 주면 GPT 세션이 첨부 그림의 얼굴을 다시 그렸다(헬륨 메카 일상)
- tests — 일상컷 화풍 · 얼굴 · 표정 줄 검사로 바꾸고 일상컷 낱말 상한을 올렸다
- IMAGE_RULES.md — 일상컷 규칙 한 줄
## 2026-11-03 · gpt · 쌍둥이의 공놀이 허리띠 화풍 재작업 8장
- myth-atelier-img/img/쌍둥이의_공놀이_허리띠_game_keyart_f*.webp · records/쌍둥이의_공놀이_허리띠/ — 사용자 재작업 승인에 따라 기본·각성·저주·일상 5장을 최신 game_keyart 문장으로 교체. 기본은 기존 이미지의 인물·장비·구도를 참조하고 얼굴의 입체 명암과 옅은 윤곽을 적용; 파생컷은 새 기본 원본을 참조. 생성기 원문·실제 제출문·선택값·검수 기록 보존. 각성/저주 구도 일치 0.775/0.932, 기본 명암 57.3.
- data/img.json — 기존 8개 파일명과 도감 연결 유지 확인. 동일 슬롯 교체이므로 등록 구조 변경 없음. 일상1 몸 방향·크롭, 일상2 접안 위치·인물 비중, 일상4 시대 소품·돌아보기 방향의 이탈은 QA에 명시.

## 2026-11-02 · claude · 기본 화풍 game_keyart 문장 보정 — 평면 2D 애니로 넘어가지 않게
- lib/prompt-spec.js — STYLES game_keyart 문장. 원소 공방에서 「clean linework · anime facial design · cel-to-soft shading」 이 어리고 귀여운 얼굴과 겹쳐 평면 셀 2D 애니로 나와 v3 로 고친 것과 같은 뜻(사용자 「3번은 신화쪽도 수정」). 신화 지시문은 짧게 두는 몫이라 줄여 실었다(53낱말). 옛 문장은 주석에
- tests/prompt-engine.cjs — 낱말 예산을 그 몫만큼(초상 395 · 각성 330 · 저주 370 · 스킨 385)
- IMAGE_RULES.md — 화풍 줄에 보정 까닭

## 2026-11-02 · gpt · 니혼고 이미지 8장 추가
- myth-atelier-img/img/니혼고_game_keyart_f*.webp · records/니혼고/ — 기본·각성·저주와 일상컷 다섯 장. 생성기 원문·선택값·검수 기록 보존. 각성·저주 구도 일치 0.861·0.859. 일상2 안전 차단 후 단일 슬롯 재계획; 일상컷 일부 복식·크롭·모티프 이탈 및 일상5 손가락 추가 의심을 QA에 명시

## 2026-11-02 · gpt · 등갑 이미지 8장 추가
- myth-atelier-img/img/등갑_game_keyart_f*.webp · records/등갑/ — 기본·각성·저주와 일상컷 다섯 장. 생성기 원문·선택값·AI 검수를 함께 보존. 각성·저주 구도 일치 0.830·0.901; 메카 요소와 일부 일상컷 크롭·자세·의상 모티프의 계획 이탈은 검수 기록에 명시

## 2026-11-02 · claude · 공용 트리 모듈 복사 — 코스튬 컷의 안 쓰는 프레이밍 칸
- lib/casual-tree.js · lib/casual-tree-v2.js — 공용 트리 모듈(game 원본)을 그대로 복사. 표에 costume_required.not_frames 가 있으면 그 옷 계열 컷에 그 프레이밍을 안 쓴다(이유 code costume). 이 공방 표엔 그 칸이 없어 동작은 그대로
- tools/casual-tree.py — 같이 복사(코스튬 칸이 있을 때만 보는 검사)

## 2026-11-02 · claude · 카드마다 시대 칸(era)
- data/card.json — 198장 모두에 era(그 무기 전승의 시대와 땅, 영어 한 구): 신들의 무기는 그 신화가 섬겨지던 무렵(바이킹 시대 스칸디나비아 · 고졸기 그리스 · 신왕국 이집트 …), 사람 · 영웅의 무기는 그 사람의 시대(관창의 창 = 660년 황산벌의 7세기 신라, 이순신의 활 = 임진왜란의 1590년대 조선, 니혼고 = 16세기 말 센고쿠 …). note 에 칸 뜻. 사용자 「일상 1번이 무기의 시대 배경인건가?」 → 「카드마다 시대 칸 넣어줘」
- lib/prompt-spec.js · lib/prompt-myth.js — 일상컷 「신화의 옛 땅」 ERA 줄이 신화권(「the Korea world in the age of its myths」) 대신 카드의 era 를 쓴다(eraLine — 없으면 예전 말). 버전1 · 버전2 둘 다
- tests/data.cjs — 카드마다 era(영어 한 구). tests/prompt-engine.cjs · tests/prompt-casual-v2.cjs — ERA 줄이 카드의 시대, 관창의 창은 7세기 신라, era 없는 카드는 예전 말
- prompt.html — 캐시 판 올림

## 2026-11-02 · claude · 각성 · 저주 · 스킨도 빈손 줄
- lib/prompt-spec.js · lib/prompt-myth.js — 각성 · 저주 · 스킨 지시문에 KEEP_HANDS(첨부 그림의 빈손 그대로, 무기를 따로 — 손에 · 옆에 기대 · 떠서 — 더하지 않는다). 이 셋은 SUBJECT 줄(「무기를 들지 않는다」)을 싣지 않아 무기 모양 줄과 「무기가 깨어난다」 만 남았고, 관창의 창 각성 · 저주가 둘 다 창을 쥐었다. 사용자 「2번으로 고치고 여덟 장 같이 올려줘」
- tests/prompt-engine.cjs — 각성 · 저주 · 스킨에 빈손 줄, 낱말 한도를 그만큼(각성 305 · 저주 345 · 스킨 360 · 스킨 상태 440)
- prompt.html — 캐시 판 올림

## 2026-11-02 · claude · 일상컷은 무기마다 다섯 장
- tools/image-claim.cjs — 한 무기의 빈 자리를 일상컷 세 장 → 다섯 장(다른 공방과 같다). 사용자 「다섯장으로 바꿔줘」
- tools/casual-plan.cjs — 칸을 안 주면 다섯 장까지 모자란 번호(가장 작은 번호부터 — 잠금 도구의 빈 자리와 같다), --count 를 주면 그만큼. 벌써 다섯 장이면 멈추고 --count · --slots 를 달라고 한다
- docs/IMAGE_AUTOMATION.md · IMAGE_RULES.md — 다섯 장으로

## 2026-11-02 · claude · 권마다 열여덟 — 열한 자루
- data/card.json · skill.json — 권마다 한 자루, 모자란 종류 쪽으로(영웅인 값 5 는 결투 시작 덱 영웅 4장 규칙 때문에 뺐다): 군나르의 아트게이르(북유럽 창 3) · 테세우스의 검(그리스 검 2) · 관창의 창(한국 첫 창 2) · 등갑(중국 방어구 2) · 니혼고(일본 창 4) · 벨(인도 창 2) · 베스의 방패(이집트 방어구 1) · 훔바바의 일곱 광채(서아시아 방어구 4) · 막 언 루인(켈트 검 4) · 쌍둥이의 공놀이 허리띠(아메리카 방어구 1) · 리틀 존의 육척봉(기사 둔기 3). 기술 열하나(있는 효과만). 카드 198. 사용자 「myth쪽에도 무기 좀 더 추가할까?」 → 「A로 진행해줘」(권마다 하나씩)
- data/wielder.json — 주인 열(군나르 · 테세우스 · 관창 · 올돌골 · 모리 다헤에 · 무루간 · 베스 · 훔바바 · 핀 막 쿨 · 리틀 존 — 허리띠는 있던 익스발란케). data/draft.json — 쌍둥이 영웅에 허리띠, 새 인연 「셔우드의 무법자」, 악연 「삼나무 숲」(길가메시 · 훔바바) · 「그라냐」(핀 막 쿨 · 디어뮈드)
- 균형(바꾸기 전 → 뒤, 같은 시험): 오토 배틀 권별 1단 48~57% → 47~53%, 방어구 1단 46% → 42%, 결투 권별 37~57% → 35~52%. 결투는 덱 수를 코드가 셈해 시작 덱이 주 권 열여덟 + 날씨 하나 + 다른 권 여섯, 주인은 열여덟 + 이웃 일곱
- tests/duel-sim.cjs — 「주 권 기본판 17 · 다른 권 7 · 이웃 8」 을 권의 장수에서 셈하게
- lib/words.js · docs/DUEL_GAME.md — 결투 시작 덱 · 주인 덱 말을 열여덟 · 여섯 · 일곱으로. 화면 캐시 판 올림(words myth52)
- docs/GAME_CONCEPT.md — 카탈로그 「열여덟로」 · 한국 창 0장 할 일 끝, README · SCENE_MOTION(입자 분포 198) · upload-art 스킬(커버리지 n/198)
- 그림은 아직 없다 — 새 열한 자루는 기본 · 각성 · 저주 · 일상 그림이 빈 자리(tools/image-claim.cjs next 가 차례대로 알려 준다)

## 2026-11-02 · claude · GPT 세션 이미지 규칙 — 잠금 · 문서 · 기록 올리기
- tools/image-claim.cjs — 새 도구(book · game · element 와 같은 잠금 도구, 위 몇 줄만 신화 몫): 차례는 카드 표, 한 무기의 빈 자리는 기본 그림 화풍의 액션 · 각성 · 저주 · 일상컷 세 장(지금 무기마다 한두 장, 많아야 셋 — 스킨 · 특별컷은 안 든다), 실행마다 하나 · 하루 열둘, 잠금 파일은 그림 저장소 records/automation/claims/<카드>.json
- docs/IMAGE_AUTOMATION.md — 새 문서: GPT 세션 순서(준비 → 잠금 → 계획 · 지시문 묶음 → 그리기 · 검수 → 멈춤 → 올리기 · 끝), 묻지 않고 올리기, 신화 검수 항목(무기를 들지 않았나 · 손은 손 · 각성 · 저주 구도 일치 · curse.text · 일상 계획 칸), 기록 꼴
- tools/upload-art.py — --new-only(그림 저장소에 같은 이름이 있으면 멈춘다 — 덮지 않는다), --records <폴더>(올리는 칸의 기록 · 검수 · 계획을 같은 커밋으로 records/<카드>/ 에)
- IMAGE_RULES.md — GPT 세션 안내, 「일상컷 — 트리 버전2 · 묶음」(계획기 규칙 · 고정값), 「필터에 막히면」(같은 지시문 한 번 → 노출 한 단계씩 → 계획 바꾸기 한 번 — 다른 공방과 같게, 액션 · 각성 · 저주는 장면 한 줄), 「기록」
- PROMPT_IMAGE_WORKFLOW.md — 화면 대신 지시문 묶음, 일상컷 트리 버전2 · 묶음 계획기, 필터 순서, 기록을 같은 커밋으로
- AGENTS.md — 문서 표에 IMAGE_AUTOMATION, 일상컷 버전2 · 계획기 · 지시문 묶음 · 검사 명령
- .claude/skills/upload-art/SKILL.md — --records · --new-only
- tests/image-claim.cjs — 새 시험(book 과 같다): 잡기 · 겹침 · 실행마다 하나 · push 경합 되돌림 · 멈춤 · 끝 검사 · 하루 몫

## 2026-11-01 · claude · 지시문 묶음 — 브라우저 없이 생성기와 같은 지시문 · 기록(GPT 세션용)
- tools/prompt-pack.cjs — 새 도구(book 의 같은 도구를 신화 꼴로): init <카드> 가 settings.json(고칠 칸만 — 디자인 · 선택 문단 · 외형 · 액션 자세 · 장면 글 · 일상 추가 연출 · 노출 낮추기)을 만들고, build 가 자리(등록부에 없는 액션 · 각성 · 저주 + 계획기 plan.json 의 일상 칸 + --skins 의 스킨 셋)마다 지시문 · 기록과 차례표 INDEX.md(첨부 · 올릴 파일 · 기록 자리 · sha256)를 쓴다. 표에 없는 값 · 사유 없는 직접 입력 · 계획에 없는 컷 · 없는 스킨이 하나라도 있으면 아무것도 안 쓴다
- lib/prompt-myth.js — record · slotName: 생성기 · 계획기 · 지시문 묶음이 같은 기록 꼴(storage = 생성기 localStorage myth_prompt_v1 꼴, 그림 저장소 records/<카드>/<자리>-ui.json)
- prompt.html — 「기록 내보내기」 단추(그 기록 JSON 을 보이고 복사), 캐시 판 올림
- tools/casual-plan.cjs — 기록은 lib/prompt-myth.js 의 record 로
- lib/words.js — 기록 내보내기 낱말
- tests/prompt-pack-screen.cjs — 새 시험: 두 카드(액션 · 각성 · 저주 · 일상 셋 · 스킨 셋, 외형 · 장면 · 노출을 고친 설정) 열다섯 자리의 기록 storage 를 생성기에 넣으면 같은 지시문 · 같은 파일 이름, 기록 내보내기도 같다, 틀린 설정 · 빈 묶음은 안 쓴다

## 2026-11-01 · claude · 일상컷 묶음 계획기 — 한 무기 여러 장을 겹치지 않게(버전2)
- tools/casual-plan.cjs — 새 도구(book 계획기 버전2 를 신화 꼴로): 카드 이름 · 화풍(기본은 카드의 기본 그림 화풍) · 칸(기본 등록부에 없는 번호 세 칸, --count · --slots) → 필수 갈래 한 장(카드 차례로 란제리풍 · 수영복 · 역할극 · 신화 세계 안 돌리기), 프레이밍 · 자세 추천 · 장소 서로 다르게, 먼 컷 · 가까운 컷, 시대 · 몸 방향 · 돌아보기 · 소품 · 마실 것 · ⚠ 한도, 무기를 소품으로 들지 않기. 다른 카드 기록(--usage)의 장소 · 옷 · 표정 · 자세 추천 · 자세 · 소품 횟수로 안 쓴 값 먼저. --out 이면 칸마다 생성기 저장 상태 꼴 기록(casualN-ui.json)과 지시문, --check 는 올리기 전 묶음 검사. 옛 일상컷(기록 없음)은 겹침 검사에 안 들어간다
- data/casual-tree-v2.json · tools/casual-tree-v2-from-game.py — 어색한 조합 하나 더: 직업복으로 운동 · 물가 · 목욕 · 무대 · 밤 · 격식 · 도장 · 제례 자리(계획기 시험에 「실내 암벽에 꽃집 앞치마」)
- tests/casual-plan.cjs — 새 시험: 카드 열하나 × 씨앗 둘 × 세 장 · 다섯 장 묶음 규칙 · 트리 위 · 기록 storage 로 지은 지시문이 기록과 같다 · 필수 갈래 돌리기 · 있는 컷 위에 더 짜기 · 규칙 검사 · 안 쓴 값 먼저 · 등록부 · 화풍

## 2026-11-01 · claude · 일상컷 트리 버전2 2단계 — 신화 지시문 줄 · 생성기 화면 · 장면 랜덤
- lib/prompt-myth.js — casualLinesV2 · casualDetailsV2(book 의 buildCasualV2 를 신화 꼴로): 장면 treeV 2 + 버전2 표면 몸 자세 · 받침 · 구도 · 오른손 · 왼손 · PROP 한 줄 · 다리 · 시선 · 표정(시선 말 뗌)을 한 줄씩, 뒷모습 돌아보기는 왼쪽 어깨 · 화면 쪽 손. 하는 일이 없어 수련 도구 · 세시 줄은 도장 · 제례 장소면 붙는다(수련 도구는 바닥 · 걸이에, 들지 않는다). 무기는 들지 않으니 알아볼 거리 소품은 없다. 버전1 기록은 버전1 줄 그대로
- lib/prompt-spec.js — 버전2 줄(OUTPUT · FRAME · CROP · BODY · HANDS · PROP · LOOK-BACK · 수련 도구 · 세시), 버전2 축(액션 비중 뺌), 표정 윙크(버전2 표에 있다). 카메라 줄은 버전2 에서 빼고 FRAME 줄에 「카드 그림 구도를 따르지 않는다」
- lib/prompt-random.js — 버전2 길(book 에서): 칸 차례는 버전2 모듈, 다 뽑기는 버전2 random 뒤 표정 · 축, 한 칸은 set 으로 뒤 칸을 고친다, 잠근 칸은 그대로. 얼굴이 안 보이면 표정은 안 뽑는다
- prompt.html — 새 일상 장면은 버전2 칸(시대 · 장소 · 날씨 · 의상 · 옷 · 안경 · 자세 추천 · 몸 자세 · 받침 · 프레이밍 · 몸 · 머리 · 카메라 · 두 손 · 소품 동작 · 다리 · 시선 · 표정 · 글 셋 · 세부 축), 🔓 해방, 필수 갈래 표시, 맞지 않는 칸 경고. 하는 일로 고른 버전1 기록은 버전1 그대로 열고 「버전2로 다시 고르기」. 캐시 판 올림
- lib/words.js — 버전2 칸 · 까닭 · 해방 · 필수 갈래 낱말(book 에서, 신화 몫으로 몇 줄)
- tests/prompt-casual-v2.cjs — 새 시험: 버전2 줄 · 버전1 기록 · PROP · 도장 · 제례 · 시대 · 돌아보기 · 표정 · 축 · 추천 × 카드 · 랜덤 400(가장 긴 것 923낱말, 한도 940) · 랜덤 잠금
- tests/prompt-screen.cjs — 일상컷 화면 시험을 버전2 로(신화 세계 · 해방 · 잠금 · 도장 · 자세 추천 · 클로즈업 · 축 · 윙크), 버전1 기록 옮기기

## 2026-11-01 · claude · 일상컷 트리 버전2 1단계 — 신화 몫 표 · 모듈 · 검사기 · 시험
- data/casual-tree-v2.json — game 표에서 변환한 신화 몫 버전2 표(구도 · 몸 자세 · 받침 · 두 손 · 다리 · 소품 동작 · 시선 · 추천 마흔일곱). 게임 장소 → 신화 세계 장소(myth_*), 일터 · 공방 · 도장 · 제례 · 전설의 자리 서른다섯 곳의 받침과 소품(책 · 등불 · 사진기 · 꽃 · 활 · 수건 …), 시대 release → heritage · in_game → in_myth, 오락실 소품 · 휴대용 게임기 뺌, 새 장소 다섯(열람실 · 수선실은 신화 표의 도서관 서가 · 재단 공방과 겹쳐 뺌), 일터 옷의 손 자세 특징, 일터 · 공방 · 도장 · 제례 · 전설의 자리에 수영복 · 목욕 차림 ⚠. 사용자 「MYTH 쪽이 다른 저장소에 비해 생성기랑 GPT 자동화 쪽이 뒤쳐져 있지?」 → 「1번부터 끝까지 순서대로」
- tools/casual-tree-v2-from-game.py — 위 변환기(book 변환기를 신화 몫으로). game 표가 바뀌면 다시 돌린다
- lib/casual-tree-v2.js · tools/casual-tree-v2.py — game 원본 그대로 복사(공방마다 같은 파일)
- tests/casual-tree-v2.cjs · tests/casual-tree-v2.py — book 시험을 신화 몫으로: 무기를 들지 않으니 알아볼 거리 동작 없음, 신화 장소의 받침 · 소품 · ⚠

## 2026-11-01 · claude · 일상컷 의상 계열 「할로윈 코스튬」
- data/casual-tree.json — 의상 계열 할로윈 코스튬(halloween) 열여섯 벌: 마녀 · 뱀파이어 · 검은 고양이 · 악마 · 서큐버스 · 미라 · 유령 신부 · 해골 · 호박 · 늑대 · 해적 · 거미 여왕 · 타락 천사 · 박쥐 · 시스루 유령 · 메두사(수위 있게 — 코르셋 · 하이 슬릿 · 바디수트 · 사이하이). 시대는 지금 · 무대·환상(옛 시대 줄 「그 시대 평상복만」 과 부딪혀 뺐다), 장소는 무대 의상을 받는 곳 + 거실 · 바 · 옥상 파티 · 축제 거리, 무대 의상을 받는 하는 일. 필수 갈래는 아니다. 사용자 「각 공방에 일상컷 의상중에 할로윈 코스튬 의상 등 좀 더 추가해줘. 수위가 좀 있는걸로」

## 2026-10-29 · claude · 헤엄치기 문장·컷
- data/casual-tree.json — 하는 일 swim 의 en 「swimming through the water mid-stroke」 → 「swimming breaststroke, her head and shoulders above the water」, not_frames 에 three_quarter 를 더했다. game 리니지 일상4 가 두 번 다 물속에 앉아 기댔다 — 무릎까지 담는 3/4 컷이 수평으로 누운 헤엄과 부딪혀 몸을 세웠다

## 2026-10-29 · claude · 하는 일 「화장대 앞 치장」 문장을 동작 하나로
- data/casual-tree.json — makeup 의 en 「putting on earrings and makeup」 → 「fastening one earring」(game 워크래프트 III 일상4 에서 팔이 가슴 사이로 튀어나왔다 — 두 동작이라 두 손이 다 얼굴로)

## 2026-10-29 · claude · 일상컷 트리 모듈 — game 원본 다시 복사, 잠근 칸을 지키는 랜덤
- lib/casual-tree.js — game 원본 다시 복사: 허브 통합 생성기(polos0117.github.io/prompt.html)의 「해방」 몫 `why`(트리 밖 값의 까닭 code, 안이면 null — 안 쓰는 값은 `banned` 가 먼저)와 `unlocked`(장면의 `unlocked` 칸은 repair 가 고치지 않는다). prompt.html casual-tree v=3.
- tests/casual-tree.cjs — 트리 안 값은 까닭이 없고, 다른 시대 장소·없는 값·계열 밖 자세엔 까닭이 붙고, 해방한 자세는 고치기에도 남는지.
- lib/casual-tree.js · tools/casual-tree.py — 트리 표마다의 규칙 칸 넷을 더했다(pkm 일상컷 트리, 2026-10-29): 안 쓰는 값 `banned`(방향·프레이밍 — 메뉴·랜덤·고치기에서 빠진다), 프레이밍 규칙 `not_required`(필수 갈래 컷엔 안 씀 — frameOk 에 장면을 주면 본다), 동료 자세 `companion`(동료가 있는 하는 일에서만), 세대의 해 `gen_years`(year(tree, 대상) — 카드의 gen). 이 표엔 그 칸이 없어 지금과 같다. 동료 묶음 companion() 을 더했다. 검사기는 새 칸을 본다.
- lib/prompt-random.js — 일상컷 랜덤은 잠근 칸이 살아남는 값만 뽑는다(시대를 뽑았는데 잠근 장소가 그 시대에 없으면 다른 시대 — 전에는 잠근 장소가 풀렸다). 세부 축을 뽑아도 추천 조합 표시를 안 지운다. prompt.html casual-tree v=2 · prompt-random v=3.

## 2026-10-29 · claude · 일상컷 트리 — game-atelier 의 구조를 신화 무기로
- data/casual-tree.json · lib/casual-tree.js — 일상컷을 갈래·예시 대신 시대 → 장소 → 하는 일 → 의상 → 구도 한 줄로(사용자 「이 구조로 다른 저장소도」, 범위는 「트리 화면·조립만」 — 무기당 일상컷이 보통 한 장이라 묶음 계획기는 안 옮겼다). 트리 모듈은 game 원본 그대로, 표는 신화 무기 몫: 시대 넷(지금 · 신화의 옛 땅 · 신화 세계 안 · 무대·환상), 게임 몫 장소를 빼고 직업 현장·대장간·공방·수련장·세시·제례·신화 유적 묶음과 신화 세계의 장소, 직업복 계열. 수련장 하는 일엔 practice(무기 종류의 연습 도구 줄), 세시엔 rite(신화 지역 명절 줄). 예전 갈래·예시 465개는 추천 조합 305개·변환표 434줄로(빠진 것 0). 무기 모티브 에디토리얼은 화보(무대·환상)로 — 무기 모양을 옷에 옮기지 않는다.
- lib/prompt-spec.js — 예전 갈래·예시·설명 표(CASUAL_CATS·CASUAL_EXAMPLES·CASUAL_EX_NOTE)를 지우고, 일상컷 프레이밍·렌즈 고르개(CASUAL_FRAMES·CASUAL_LENSES)·CROP_EDGE·가까운 컷 노출 풀이, 자세 쉿·엄지 척·간식 건네기·물 주기, 일상컷 줄 WARDROBE(가까운 컷 판)·CROP·ERA·WORLD·SETTING·SCREENS·PRACTICE TOOL·RITES. 무기는 옷이 아니라 장신구·주변 사물로(사용자 2026-10-29, game·book 과 같게) — 출력·투영 줄과 무기 반영 축 풀이를 고쳤다. prompt-spec v=23.
- lib/prompt-myth.js — 일상컷을 트리 길로: CROP·시대 줄·수련 도구·세시를 고른 장면 앞에, 고른 장면 → 옷 줄 → 우선 → 뒤돌아보기. 프레이밍·렌즈는 장면 칸(비면 예전 외형 칸 그대로). 전통 의상은 고른 전통이 신화 지역을 이긴다. prompt-myth v=14.
- lib/prompt-random.js · prompt.html · lib/words.js 외 여섯 화면 — 장면 랜덤을 트리 차례로(앞 칸을 잠그면 뒤 칸만 그 안에서), 생성기 일상컷 칸을 트리로(추천 조합·시대·장소·하는 일·의상 계열·옷·프레이밍·렌즈·자세·방향·표정 — 칸끼리 규칙으로 거름). 외형 칸의 일상컷 촬영 묶음은 장면 칸으로 옮겼다. prompt-random v=2, words v=myth49.
- tools/casual-tree.py — 트리 검사기(book·game 과 같은 파일).
- tests/prompt-engine.cjs · tests/prompt-screen.cjs · tests/casual-tree.cjs · tests/casual-tree.py — 트리·칸끼리 규칙·시대 줄·수련·세시·예전 기록·랜덤. 일상컷 낱말 한도 560 → 640(WARDROBE·장면 줄), 다 채우면 740 → 800.
- AGENTS.md · PROMPT_IMAGE_WORKFLOW.md — 일상컷 트리, 무기는 옷에 넣지 않는다, 명령.

## 2026-10-28 · claude · 도트 재생기 복사 — 머리말(여섯 공방)
- lib/sprite-actor.js — 공방 모음 원본 복사. 머리말만 바뀜(게임 공방이 여섯째로 붙어 「여섯 공방 저장소」) — 동작 그대로라 캐시 꼬리표는 안 올림

## 2026-10-28 · claude · 도트 둘 더 — 묠니르·레바테인 4K
- data/sprites.json — mjolnir(묠니르)·laevateinn(레바테인) 인물 칸. 사용자 「삼국지는 빼고 공방별로 둘씩 더」 — 신화 무기 그림 중 내가 고른 둘. book 공방의 4K 길(2160×3840 원본 격자 그대로 · 칸 192×256 · dot 0.5 · 발 96,254)로 뽑아 그림 저장소 myth-atelier-img 의 sprites/<id>/ 에 올렸다(원본 gen1, 기록 records/sprites/<id>/*_4k.json). 묠니르 대기 2·4칸의 떠 있던 둘째 망치는 정리 뒤 지웠다(기록 touched). 대장간 무대 바닥·도감 상세에 저절로 선다

## 2026-10-28 · claude · 도트 재생기 복사 — floor 가 카드마다 한 명
- lib/sprite-actor.js — 공방 모음 원본 복사(같은 카드의 다른 도트가 있어도 바닥엔 하나만 — 여기 자료엔 아직 그런 쌍이 없다). index·dex.html 의 ?v=4

## 2026-10-28 · claude · 도트 재생기 v3 복사
- lib/sprite-actor.js — 공방 모음 원본 v3 그대로(인물 칸의 dot — 4K 인물을 같은 화면 크기로). index·dex.html 의 ?v=3

## 2026-10-28 · claude · 던전 길을 평면도로 — 갈림길·계단·둘째 층(책 공방 지도 생성기 공용)
- lib/shelf-gen.wasm · lib/shelf-gen.js — 책 공방(book-atelier rust/shelf-gen)의 지도 생성기를 글자 그대로 복사. 규칙 표(JSON)를 받아 층 평면도를 짜는 꼴(planSpec)이라 책 규칙은 그 표의 한 예고, 신화 던전은 다른 표를 준다. 고치는 쪽은 책 저장소
- data/run.json — map 규칙 표: 두 층, 층마다 여섯 열(들어온 자리 · 가운데 넷은 방 1~3개 · 계단/보스), 계단 앞 열은 모두 싸움, 첫 층 제단 · 둘째 층 상점과 저주의 문 · 휴식, 남는 방은 싸움·싸움·휴식. nodes 는 생성기를 못 실었을 때의 옛 길로 남긴다
- lib/run.js — 평면도 모드(newRun 의 opt.plan → st.plan·floor·room·visited). proceed(st, data, roomId) 는 길이 닿는 방만 받고, 이긴 뒤엔 길 화면으로, 계단은 다음 층 들어온 자리로, 보스는 마지막 층에만. nextRooms·floorOf·roomOf·mapSpec. 평면도가 없으면 nodes 차례 그대로(옛 저장·검사). 걸음 수는 옛 길과 같아 상대 세기·금화 식 그대로(v7)
- run.html — 길 화면이 SVG 평면도(FloorMap: 금테 = 갈 수 있는 방, 흐림 = 다녀온 방, 열린 길 점선) + 아래 방 단추 줄. 머리에 n / 2층. 휴대폰은 평면도만 옆으로 민다. 새 길에 lib/shelf-gen.wasm 을 실어 씨앗으로 평면도를 짠다(못 실으면 옛 길). 이긴 뒤 단추는 「길로 돌아간다」
- lib/words.js — run.node.entry·stairs, run.map.note(평면도)·note.line(옛 길)·floor·here·next, run.result.map(myth49)
- tests/run-sim.cjs — 평면도 42가지(표·두 층·열·길·종류·갈림길·계단·보스·맡긴 손·옛 길) + 평면도 300판 완주율 셋(첫 방 65% · 싸움 피함 76% · 싸움 찾음 70%) · tests/run-screen.cjs — 평면도 화면·계단·2층·보스·끝·옛 저장 · tests/skin-screen.cjs — 던전 들어가는 길을 평면도로 · tests/browser-harness.cjs — .wasm MIME
- docs/GAME_CONCEPT.md · AGENTS.md — 던전 길 절, 「아직 없는 것」에서 갈림길·둘째 층을 뺐다, 검사 둘 추가

## 2026-10-27 · claude · 헤어스타일 — 여성 머리 여섯 더하기
- lib/prompt-spec.js — 생성기 헤어스타일에 아프로 · 아프로 퍼프 · 박스 브레이드 · 콘로 · 피시테일 땋기 · 비치 웨이브를 더했다(라벨). pkm 과 같은 말이다 — 아프로·브레이드 계열이 표에 없었다(사용자). prompt.html 판 올림.

## 2026-10-27 · claude · 가벼운 조깅 — 자세에서 빼고 액티브 갈래 예시로
- lib/prompt-spec.js — 자세 「가벼운 조깅」(small_jog)을 뺐다. 자세로 고르면 어느 갈래에서든 옷까지 조깅복으로 바뀌었다(사용자). 대신 일상 갈래 「액티브 / 무브먼트 패션」에 예시 「가벼운 아침 조깅」(light_jog — 공원 길을 러닝웨어 차림으로 가볍게 뛴다)을 더했다. 조깅복은 그 갈래에서만 나온다. 옛 기록의 small_jog 값은 그대로 둔다(읽기만 한다). prompt.html 판 올림.

## 2026-10-27 · claude · 가벼운 조깅 자세 — 옷차림은 그대로
- lib/prompt-spec.js — 자세 「가벼운 조깅」 영어 문장 "Jog lightly with compact arm movement and a believable running step." 이 의상까지 조깅복으로 바꿨다(사용자). "Move at a light, quick jog … ; her outfit stays exactly as described." 로 — 금지어 대신 옷은 고른 그대로라고 적는다. 한국어 설명도 맞췄다. 걷기·스트레칭·댄스 스텝 문장에는 운동복을 부르는 말이 없어 그대로. prompt.html 판 올림.

## 2026-10-27 · claude · 그림 규칙 — 배경 속 사람은 괜찮다
- IMAGE_RULES.md — "인물은 그녀 한 명" 을 "주인공은 그녀 한 명" 으로. 배경 속 사람(흐릿한 손님·행인·객석)은 나와도 괜찮다(사용자). 다시 만드는 것은 주인공을 다투는 사람·몸에 닿은 사람·같은 얼굴 하나 더. pkm·game 과 같은 기준.

## 2026-10-27 · claude · 생성 프롬프트 — 몸 개수 줄, 손 줄은 다 보이라 하지 않게, 일상컷 손 규칙
- lib/prompt-spec.js · lib/prompt-myth.js — pkm·book·game 과 같게. 카드·각성·저주·스킨·일상컷 모두에 BODY 줄(머리 하나·팔 둘·다리 둘, 제 관절에 붙고 사람처럼 굽음, 손·발은 자세·쥔 것·화면에 가려져도 된다). 각성은 ANATOMY 줄이 빠져 있어 몸 줄만 싣는다. 손 줄 "free and fully visible" 을 "hold nothing" 으로 — 다 보이라는 말이 쥐거나 가려져야 할 구도에서 손을 억지로 끌어냈다(pkm 그림 저장소의 팔·다리·손 고침이 10-21 부터 늘었다). 일상컷에 HAND TASK 줄(자세·장면대로, 쉬는 손은 편하게, 가려져도 된다 — 사용자 문장), 일상컷 금지 문장의 "두 팔·두 다리, 손·얼굴 겹침 없음" 은 몸 줄과 겹쳐 "One face and one coherent body." 로 줄였다.
- tests/prompt-engine.cjs — 모든 출력에 몸 줄, 일상컷에 손 규칙, 손 줄에 다 보이라는 말·손가락 개수 없음. 낱말 예산 카드 330 → 370 · 각성 260 → 270 · 저주 290 → 310 · 스킨 300 → 320 · 스킨 상태 360 → 400 · 일상컷 다 채우면 700 → 740(일상컷 560 그대로). prompt.html 판 올림.

## 2026-10-26 · claude · 일상컷 갈래 여덟 — 레트로 글래머·서브컬처 패션과 세부 갈래 여섯
- lib/prompt-spec.js — 일상컷 갈래 여덟을 더했다. 큰 갈래 둘은 레트로 글래머(18 — 20년대 플래퍼부터 50년대 핀업·70년대 디스코·80년대 에어로빅·Y2K까지)·서브컬처 패션(17 — 고스·펑크·록·갸루·데코라·사이버고스·그런지·스팀펑크·고딕 로리타·비주얼계 …)이다. 세부 갈래 여섯은 나이트라이프(10)·댄스 무대(12)·스파·온천·사우나(9)·판타지 코스튬(10)·웨딩·브라이덜(10)·레드카펫·갈라(9)다. 갈래마다 영어 지시·한국어 설명, 예시마다 한국어 설명을 달았고 생성기의 선(불투명·가슴과 골반 가림·한 명)은 그대로다. 오늘 넣은 예시 가운데 아직 안 쓴 열 개(50년대 비키니·핀업 란제리·옥상 파티·재즈 바·인어 쇼·발레·카바레 쇼걸·사우나 라운지·뱀파이어·브라이덜 레이스)를 새 갈래로 옮겼다 — 핼러윈 마녀는 pkm 엘레이드 일상2가 이미 써서 역할극에 둔다. 그 전부터 있던 예시는 기록·장부가 「갈래/예시」 짝으로 쥐고 있어 옮기지 않는다. prompt.html 판 spec 18.

## 2026-10-26 · claude · 수영복·역할극·란제리·홈웨어·이브닝 예시 더하기
- lib/prompt-spec.js — 수위 높은 갈래에 예시 33개를 더했다(한국어 설명 포함). 수영복 10(컷아웃·딥 플런지·50년대 하이웨이스트·링 장식·크로셰·요트 갑판·폭포 웅덩이·비치발리볼·패들보드·튜브), 역할극 10(카바레 쇼걸·핼러윈 마녀·뱀파이어 백작 부인·마조렛·세일러 무대·라이프가드·고양이 카페·크리스마스 파티·인어 쇼·발레 무대), 란제리 8(브라이덜 레이스·새틴 테디·레트로 핀업·벨벳·스트랩 등판·스포티 코튼·실크 슈미즈·앞 끈 코르셋), 홈웨어 3(사우나 라운지·발코니 해먹·침대 위 아침), 프라이빗 이브닝 2(옥상 파티·재즈 바 피아노)다. 생성기의 기존 선(안감 댄 불투명 소재, 가슴·골반 가림)은 그대로다. 역할극 문구에서 'corset' 은 빼고 'bodice'·'cinched waist' 로 썼다 — pkm 계획기의 옷 종류 셈이 란제리로 읽는다. prompt.html 판 spec 17.

## 2026-10-26 · claude · 일상컷 예시 설명 빈칸 채우기
- lib/prompt-spec.js — 한국어 설명(CASUAL_EX_NOTE)이 없던 옛 예시 27개(축제 셋·직업 열둘·유적 일곱·모티브 다섯)에 설명을 달았다. 직업 기본·섹시는 같은 예시를 같이 쓴다. prompt.html 판 spec 16.
- tests/prompt-engine.cjs — 예시마다 설명이 있는지 본다.

## 2026-10-26 · claude · 일상컷 예시가 적은 갈래 늘리기
- lib/prompt-spec.js — 예시를 31개 더했다(한국어 설명 포함). 취미는 3개에서 12개(창가 독서·풍경 스케치·부적 만들기·보드게임·낚시·탐조·종이접기·뜨개질·별 보기), 여행은 6개에서 11개(페리·산장·케이블카·온천 족욕·사막 나침반), 축제는 6개에서 11개(꽃차 퍼레이드·고리 던지기·겨울 조명·꽃관·춤판)로 늘었다. 신화 유적 나들이는 7개에서 11개(야외 전설극·전설의 숲·옛 샘터·박물관 기념품점), 무기 모티브 에디토리얼은 6개에서 11개(두 색 정장·모티브 니트·이브닝 케이프·리조트 프린트·아틀리에 가봉)가 됐다. 취미·여행·축제는 pkm 에 넣은 것을 옮겼다. prompt.html 판 spec 15.

## 2026-10-26 · claude · 일상컷 갈래 셋 — 대장간·공방, 무예 수련, 세시·제례
- lib/prompt-spec.js — 일상컷 갈래 셋과 예시 여섯씩(한국어 설명 포함)을 더했다. 대장간·공방은 칼날 연마·대장간 수업·은세공·가마·유물 보존실·가죽 공방이다(완성된 무기는 손에 들지 않는다). 무예 수련은 새벽 공원·도장·궁도장·펜싱 살·방패 연습·수련 뒤 손 감기로, 연습 도구만 쓰고 상대 없이 한다. 세시·제례는 제사상·등잔·모닥불·등롱·제단 꽃·새해 참배다. 무기 종류별 연습 도구(CASUAL_PRACTICE)와 신화 지역별 명절(CASUAL_RITES)도 두었다. 지금까지 그 세계관에서만 나오는 갈래는 「신화 유적 나들이」·「무기 모티브 에디토리얼」 둘뿐이었다.
- lib/prompt-myth.js — 무예 수련이면 그 무기 종류의 PRACTICE TOOL 줄을, 세시·제례이면 그 신화 지역의 RITES OF HER REGION 줄을 싣는다. prompt.html 판 spec 14·myth 12.
- tests/prompt-engine.cjs — 두 줄이 맞는 갈래에만 실리는지, 종류·지역마다 문장이 있는지 본다.

## 2026-10-25 · claude · 뒤돌아보는 일상컷 — 등 위에 정면 얼굴이 붙던 것
- lib/prompt-spec.js · lib/prompt-myth.js · prompt.html — prompt-spec.js ?v=13, prompt-myth.js ?v=11. 등이 카메라를 보는 각도 넷(뒤 3/4·뒤 강조·어깨 너머·뒷태)과 돌아보는 자세의 문장에 "고개는 어깨 너머로 4분의 1까지, 얼굴은 옆얼굴이나 3/4" 를 적고, 그 각도·자세를 골랐을 때만 일상컷에 LOOK-BACK 줄을 싣는다 — 턱은 가까운 어깨 위, 목 옆선이 돌아간 것이 보이고, 카메라 쪽으로 오는 것은 얼굴이 아니라 눈. pkm 공방에서 등과 날개뼈가 보이는데 얼굴은 정면인 그림이 되풀이된 것과 같은 문장이다
- tests — 네 각도·자세에는 LOOK-BACK 줄이 있고, 다른 각도·자세에는 없다

## 2026-10-25 · claude · 바닥에 앉는 자세 — 다리·발이 뭉개지던 것
- lib/prompt-spec.js · prompt.html — prompt-spec.js ?v=12. 일상컷의 바닥에 앉는 자세 다섯(바닥에 앉기·무릎 대기·한쪽 무릎 세우기·옆으로 앉기·책상다리) 문장에 무릎이 향하는 쪽·정강이가 놓이는 곳·두 발의 자리를 적었다. "다리를 한쪽으로 접어 앉는다" 처럼 접는다는 말만 있으면 뒤에서 본 각도에서 다리가 몸에 가려 모델이 짐작해 그렸고, 다리가 방석에 섞이거나 발이 무릎 옆에 튀어나왔다(pkm 공방과 같은 문장)

## 2026-10-22 · claude · 폴드·150% 화면에서 도트 머리가 잘리던 것
- lib/sprite-actor.js — 공방 모음 원본 그대로(grow: 공간이 실제 도트 크기만큼 늘어난다 — 화소 배율 2.625 면 도트가 1.14배, 1.5 면 1.33배로 커진다). index.html · dex.html 의 ?v=2
- index.html — 대장간 무대 바닥이 grow 를 쓴다(도감 상세 무대는 mount 가 기본으로 늘린다)
- tests/dot-screen.cjs — 폴드 겉·속(2.625)·150% 노트북(1.5)에서 바닥·무대 모두 머리가 안 잘리는지

## 2026-10-22 · claude · 첫 도트 무기 — 브류나크
- data/sprites.json — 브류나크(brionac) 인물 칸: 정지·대기 4칸·걷기 6칸(빠르기 75, 칸마다 dy)·반응 4칸, 96×128 칸·발 기준선 126. 도트 공방(dot.html)에서 만든 인물 칸 그대로. 대장간 무대 바닥을 거닐고 도감 상세·목록 「도트」 표에 뜬다
- 그림 저장소 myth-atelier-img — sprites/brionac/ 정리본 넷, raw/ 생성 원본 넷, records/sprites/brionac/ 기록 넷(원본 sha256·정리본 sha1 이 기록과 같고, 원본을 기록의 인자로 다시 정리하면 화소 하나 다르지 않다)

## 2026-10-22 · claude · 도트 무기 — 대장간 무대 바닥·도감 상세
- index.html — 대장간 무대(.hall-stage) 아래쪽 띠(.hall-dots)에 도트가 있는 무기가 서서 거닌다(좁으면 둘·넓으면 셋, 날마다 차례가 돈다). 띠는 누름을 지나 보내고, 인물을 누르면 그 무기의 도감(?card=). 도트가 없으면 띠째 없다
- dex.html — 상세의 도트 줄(작은 무대, 누르면 반응)·목록 칸의 「도트」 표(오른쪽 아래)
- data/sprites.json — 새 자료(인물은 아직 없다 — 도트 공방의 「인물 칸 복사」를 actors 에 넣는다, 그림은 myth-atelier-img/sprites/)
- lib/words.js — dex.dot.* · home.dot.*, 여덟 화면 words.js ?v=myth48, lib/sprite-actor.js — 공방 모음 원본
- tests/dot-screen.cjs — 새 검사(시험 자료 둘, tests/fixtures/make-sprites.py) · tests/browser-harness.cjs — files·imgRoot(sprites/)·reducedMotion · AGENTS.md

## 2026-10-22 · claude · 도트 재생기 v2 를 받아 둔다
- lib/sprite-actor.js · lib/sprite-actor.css — 공방 모음 원본 v2(floor·popOut·actorFor/forCard 더함) 그대로 복사. 아직 부르는 화면은 없다
- tests/sprite-actor-copy.cjs — v2 의 내보내기 일곱

## 2026-10-22 · claude · 도트 재생기 공용 모듈을 받아 둔다
- lib/sprite-actor.js · lib/sprite-actor.css — 다섯 공방이 같이 쓰는 도트 인물 재생기(판 v1). 원본은 공방 모음(polos0117.github.io)의 sprite-actor.js·.css, 글자 하나 다르지 않게 복사했다. 아직 부르는 화면은 없다 — 도트 인물은 공방 모음의 도트 공방(dot.html)에서 만들고 data/sprites.json 을 두면 세운다
- tests/sprite-actor-copy.cjs — 새 검사: 복사본이 원본과 같다 · AGENTS.md — 공용 모듈 한 줄과 검사 목록

## 2026-10-21 · claude · 도감 즐겨찾기 — 지금 보이는 그림을 하트로 담고, 공방 모음에서 모아 본다
- lib/favorites.js — 공방 넷과 공방 모음(polos0117.github.io)이 같이 쓰는 즐겨찾기 모듈(판 v1). 원본은 공방 모음의 favorites.js, 글자 하나 다르지 않게 복사했다. 열쇠 atelier_favorites_v1(한 출처라 공방끼리 같은 목록), 약속은 그쪽 README 「즐겨찾기」절
- dex.html — 상세의 신전 줄 위에 하트 「즐겨찾기」(aria-pressed) — 무기가 아니라 큰 그림에 떠 있는 그 그림(기본·각성·저주·일상·스킨)을 담는다. 담은 수 「즐겨찾기 n」 은 /favorites.html 로, 담았다·뺐다·저장이 막혔다는 알림(aria-live). ?card=&pic= 로 오면 그 그림의 화풍·컷으로 연다
- lib/words.js — dex.fav.* 낱말 여섯
- tests/dex-favorites.cjs — 새 검사: 하트·저장된 칸의 모양·그림마다 따로·새로고침·link 로 열기·저장 막힘·다섯 크기 44px·넘침·초점, 공방 모음 원본과 같은 파일인가 · AGENTS.md — 공용 모듈 한 줄과 검사 목록

## 2026-10-21 · claude · 움직임 — 도감 각성이 그 무기의 입자와 함께 열린다

- lib/scene-motion.js · lib/scene-motion.css — book-atelier 의 공용 모듈(판 1)을 글자 그대로 옮겼다. 켄 번스·입자·열리기·넘기기, 스위치 열쇠 atelier_motion_v1(네 공방 공용), 동작 줄이기가 이긴다
- data/motion.json — 무기마다 입자 종류를 고르는 표. 원소 칸이 없어 look·skill·en 글에 정규식 줄을 위에서부터 대고(번개 sparks · 불·태양·대장간 embers · 얼음 snow · 바다 bubbles · 바람·안개 mist · 죽음·저주 ash · 달·별 stars · 원소 없는 북유럽 snow · 꽃 petals · 숲 leaves · 신성 gold · 전쟁·땅 dust), 없으면 신화권 기본. 신전 홀 각성 gold · 저주 ash
- lib/img.js — particlesOf(card, table): 표를 대는 손잡이 하나. 판 myth7 (모든 화면의 img.js·words.js 판을 올렸다)
- dex.html — 상세 큰 그림에 켄 번스, 기본 ↔ 각성(같은 스킨의 기본 ↔ 각성도)은 reveal + 각성으로 갈 때 그 무기의 입자 터짐, 각성 그림 위엔 옅게 떠도는 입자, 다른 컷·화풍은 turn. 크게 보기에는 없고 그동안 큰 그림도 쉰다. 신전 단추 아래 "움직임 켜기·끄기"(#dex-motion)
- index.html — 신전 홀의 각성·저주 보기를 켤 때 장면 가운데서 입자가 한 번 터진다(그림은 원래 CSS 겹침 그대로)
- lib/words.js — motion.on · motion.off · motion.note · motion.reduced
- docs/SCENE_MOTION.md — 모듈 계약(book 과 같은 1~4절)과 이 저장소의 고르는 표·붙인 자리
- tests/scene-motion.cjs — 모듈(입자·켄 번스·열리기·끊기·넘기기·스위치·동작 줄이기), 입자 표, 도감 상세·크게 보기·신전 홀, 다섯 크기 넘침·오류. 그림은 검사가 만드는 단색 PNG
- AGENTS.md — 검사 목록에 움직임 검사, 읽을 문서에 SCENE_MOTION

## 2026-10-21 · claude · 테마를 공방마다 따로

- lib/workspace-theme.js — 다섯 공방이 한 주소(polos0117.github.io) 아래라 localStorage 를 같이 쓰는데, 건담·pkm·신화가 테마를 같은 열쇠 `atelier_theme_v1` 에 적어 한 공방에서 고르면 다른 공방 테마가 바뀌었다(건담은 이름이 달라 기본으로 되돌아갔다). 이 공방 열쇠 `myth_theme_v1` 로. 처음 한 번만 옛 열쇠의 값이 이 공방 테마이면 옮겨 오고, 옛 열쇠는 지우지 않는다. 화면 밀도는 그대로 함께 쓴다
- tests/workspace-theme.cjs — 새 열쇠, 옛 값 한 번 옮기기, 다른 공방 이름은 안 옮김, 여기서 바꿔도 옛 열쇠는 그대로

## 2026-10-21 · claude · 스킨 해금 — 신기 결투에서 그 무기로 이겨야 입는다

- dex.html — 스킨 칸·입는 단추가 결투 저장(myth_duel_v1 의 stats.cards — 기본·각성·저주판 어느 것이든 won > 0)을 읽어 잠금. 잠긴 스킨은 흐리게 '잠김', 단추엔 푸는 법. 벗기는 늘 된다
- lib/today.js — v2(다섯 저장소 공통): bump 가 atelier_record_v1:myth 에 통산 {n, w, streak, best, days, dstreak, dbest} 도 같이 쌓는다. 공방 지도가 문 패널에 보인다
- lib/words.js — dex.skin.locked · dex.skin.locked.how
- tests/dex-screen.cjs — 결투 승이 없으면 티르핑 스킨은 잠기고 단추도 잠긴다 · tests/skin-screen.cjs — 결투 1승을 심고 입힌다. (두 검사는 그림 파일이 있어야 돈다 — 이 세션엔 그림 저장소가 없어 잠금만 따로 확인했다)
- docs/GAME_CONCEPT.md — 스킨 해금을 한 것으로, 던전 기록 조건은 아직

## 2026-10-21 · claude · 말풍선 — 판에 들어온 무기가 제 글을 한마디

- lib/speech.js — 새 파일(원본은 지도 저장소 speech.js, 다섯 저장소에 같은 파일). 요소 위에 꼬리 달린 풍선 — 둘까지, 글 길이만큼, 움직임 줄이기면 애니메이션 없이. 화면 말 없음
- duel.html — 카드를 내면(내 것도 상대 것도) card.json 의 text 가 그 카드 위 풍선으로. 옛 저장엔 played 가 없을 수 있어 비어도 돈다
- tests/duel-screen.cjs — 타격 카드를 내면 그 글이 풍선으로

## 2026-10-21 · claude · 도감 「최근 추가」 줄과 「새」 표시 — img.json 에 들어온 날

- tools/register-images.py — data/img.json 에 added {파일 이름: "YYYY-MM-DD"}. 이번 실행에 새로 등록한 파일만 오늘 날짜, 이미 적힌 날짜는 그대로, --prune 으로 지운 파일은 날짜도 지운다. 날짜를 지어내지 않는다 — 옛 파일은 --backfill <그림 저장소> --ref <갈래> 로 그 저장소 git 기록의 추가 날짜(--diff-filter=A, %cs)만 채우고, 얕은 저장소의 경계 커밋 날짜는 버린다. 등록·실패 동작은 예전 그대로
- data/img.json — 한 번 채웠다. 그림 저장소를 --depth=3000 으로 더 받아 보니 얕지 않은 전체 기록(450 커밋)이라 1039장 모두 git 기록의 날짜(2026-09-21~10-06). 머리말 note 에 모양
- .github/workflows/register-images.yml — 고치지 않았다. 그림 저장소 체크아웃이 얕아(기본 depth 1) CI 에서는 --backfill 없이 새 파일만 오늘(UTC) 날짜를 받는다
- dex.html — 목록 맨 위(소개 아래)에 「최근 추가」 줄: 오늘까지 7일 안에 든 그림, 새것부터 24장, 누르면 그 무기 상세가 그 컷(각성·일상·스킨…)에서 열린다. 든 것이 없으면 줄이 없다. 거르기와 무관하게 도감 전체의 새것. 줄은 제 안에서만 가로로 구른다
- dex.html — 「새」 표시: 지난번 다녀간 때 본 자료의 가장 늦은 날짜와 그날 이미 있던 파일을 이 브라우저(myth_dex_seen_v1)에 적어 두고 그 뒤에 든 그림의 목록 칸·줄 칸·상세 컷 단추·특별/일상/스킨 칸에 붙인다. 시계가 아니라 자료 날짜끼리 견주어 시간대가 달라도 안 어긋난다. 처음 오면 없고, 떠날 때(pagehide·숨김) 적으므로 머무는 동안은 그대로. 새 표시가 있으면 「새 그림만」 단추(이 방문 동안만, 조건 초기화로 풀림, 무기 넘기기 차례도 따른다)
- lib/words.js — dex.recent · dex.recent.count · dex.recent.when · dex.new · dex.new.only. 모든 화면의 words.js 캐시 번호를 myth46 으로
- tests/register-images.cjs — 새 검사. 임시 자리에서 새 파일만 오늘·옛 날짜 유지·지어내지 않음·git 기록 채우기·얕은 사본 경계 커밋 버림·실패하면 안 씀·--prune
- tests/dex-recent.cjs — 새 검사. 줄 차례·창 밖 날짜·날짜 없는 그림 빠짐, 누르면 그 컷, 첫 방문 표시 없음, 다음 방문엔 그 뒤에 든 것만(같은 날 이미 있던 것 제외), 새 그림만, 다섯 크기에서 가로 넘침 없음·44px·포커스 테
- tests/data.cjs — added 는 img.json 이 가리키는 파일 몫, YYYY-MM-DD 꼴만
- AGENTS.md — 검사 목록에 둘

## 2026-10-21 · claude · 결투 「오늘의 판」과 오늘 기록 — 공방 지도가 읽는 칸

- lib/today.js — 새 파일. 다섯 공방이 한 출처(polos0117.github.io)라 localStorage 를 같이 쓴다: 판이 끝나면 atelier_today_v1:myth 에 {d, n, w, daily, at, seen} 한 칸(bump), 다녀가면 seen(visit), 날짜 씨앗(seed), ?daily(isDaily). 모양의 약속은 지도 저장소 README 「오늘 기록」절, 다섯 저장소에 같은 파일
- duel.html — 로비에 「오늘의 판」 단추(날짜 씨앗으로 열한 주인 가운데 하나, 같은 씨앗이라 하루 동안 같은 덱 순서)와 오늘 n판 w승·끝냈나 글, ?daily 로 오면 덱이 갖춰졌을 때 바로 시작, 정산할 때 오늘 기록 한 칸, 결과 머리에 「오늘의 판」 표, 열면 다녀간 자국
- lib/words.js — duel.daily · daily.note · daily.done · today · result.daily
- tests/duel-screen.cjs — 단추에 오늘의 주인, 단추로 연 판 = 엔진에 날짜 씨앗을 준 판(손패·덱·상대 덱), 짧게 심은 오늘의 판을 끝내면 결과 표·오늘 기록(n 1·daily)·로비의 끝냈다 표시
- AGENTS.md — 검사 설명

## 2026-10-20 · claude · 크게 보기 「원본 열기」를 「원본 크기」로

- dex.html — 크게 보기의 「원본 열기」는 그림 파일을 새 창으로 열었는데, 홈 화면 앱(허브 범위 `/`)에서는 같은 앱 창에 그림만 떠서 돌아올 길이 없었다. 새 창 대신 크게 보기 안에서 제 픽셀 크기로 펼쳐 손가락·휠로 미는 「원본 크기」 단추로(다시 누르면 「화면에 맞추기」, 넘기면 다시 맞춘다). 원본 크기에서는 넘기기 손짓을 끈다
- lib/words.js · lib/gallery.css — 단추 말, 원본 크기 칸(가로·세로로 굴림)
- tests/gallery-screen.cjs — 새 창이 안 열리고, 제 픽셀 크기로 펼치고, 다시 누르면 맞추는지

## 2026-10-20 · claude · 도감 상세·거르기를 주소에, 상점·프롬프트 칸에 무기 이름

- dex.html — 상세를 열면 ?card=<이름> 으로 기록 한 칸(pushState), 무기를 넘기면 그 칸의 주소만 고쳐 쓴다(replaceState), 닫거나 뒤로 가면 card 가 빠진다. 앞으로 가기면 다시 연다. 거르기(검색·신화권·종류·값·화풍·그림·스킨)도 기본값이 아닌 것만 주소에 — 나눈 주소나 새로 고침이 같은 화면이고, 주소의 거르기가 이 브라우저에 남은 거르기보다 앞선다. 박물관에서 ?card= 로 바로 연 상세도 뒤로 가면 card 없는 목록 주소. 검색 칸에 name·autocomplete="off"·spellcheck
- auto.html — 상점 그림 단추는 "{무기} 정보", 사기 단추는 "{무기} 사기 · {값}금" 을 접근 가능한 이름으로. 다섯 칸이 모두 "정보 열기"·"사기"로 들려 구별이 안 됐다
- prompt.html — 결과 칸(textarea)에 "{무기} 프롬프트" 라는 이름. placeholder 만 있었다
- lib/words.js — auto.info.open.n · auto.buy.n · prompt.result.n
- tests/dex-nav.cjs · tests/auto-screen.cjs · tests/prompt-screen.cjs — 주소의 card(열기·넘기기·닫기·앞으로 가기·바로 열기), 거르기 주소를 새 창으로 열면 같은 거르기, 상점·결과 칸 이름에 무기 이름

## 2026-10-20 · claude · 영문 대문자 장식·번호 라벨·한글 자간·모노 라벨 걷기

- lib/words.js — app.brand(MYTHIC ARMS × ATELIER)·app.code(MYTH / 001)·workspace.signature(ARMORY OF LEGENDS)·gallery.kicker·home.*.code(01 / CODEX … 06 / STUDIO)를 지웠다. 한국어 화면에 정보가 없는 장식이었고, 공방 바로가기는 차례가 아닌데 번호가 붙어 있었다
- lib/workspace-ui.js · index.html · dex.html — 제목 위 영문 줄, 문장 옆 영문 서명, 바로가기 번호, 도감 머리의 영문 kicker 를 뺐다
- lib/workspace.css · lib/gallery.css — 한글 라벨(신전 이름·신화권·항해·홀·던전·드래프트 머리)에 주던 .08~.28em 자간과 대문자 변환을 걷었다. 모노스페이스 라벨 23곳은 본문 글꼴(--face)에 같은 폭 숫자로, 홀 카드 이름은 명조에 낱말 단위 줄바꿈
- auto.html · dex.html · duel.html — 구역 머리(.sec)도 모노·자간 대신 명조. 체력·금 같은 화면 안 숫자 칸의 모노는 그대로 두었다
- tests/words.cjs · tests/workspace-theme.cjs — 낱말 표에 영문 대문자·번호 장식 라벨이 다시 생기면, 제목 위 eyebrow 가 돌아오면 실패

## 2026-10-20 · claude · 결투·박물관 창을 진짜 창으로

- duel.html — 카드 상세·진영 능력·규칙(판 위의 ?) 셋을 창(Modal)으로. aria-modal, 열면 포커스가 닫기로 가고 Tab 은 창 안을 돌며, Esc·어두운 막 누르기로 닫히면 연 단추로 돌아간다(lib/gallery.js 의 modalFocus). 시트에 overscroll-behavior:contain. 로비의 「배우기」 규칙은 그 자리에 펼친 그대로
- museum.html — 자세히도 같은 창. 따로 걸던 Esc 듣기는 modalFocus 가 맡는다. 전시실 canvas 의 outline:none 을 걷고 :focus-visible 에 안쪽 금 테. 자세히 그림에 width/height
- tests/duel-screen.cjs · tests/museum-screen.cjs — aria-modal, 열면 닫기에 포커스, Tab 이 창 밖으로 안 새나, Esc 로 닫으면 연 단추로, 바깥 누르기, 전시실 포커스 테

## 2026-10-20 · claude · 신전 홀 — 제목을 장면 아래로

- index.html — 홀을 장면(.hall-stage)과 글(.hall-copy) 두 칸으로 나눴다. PC 에서 큰 제목과 소개가 도는 카드 그림 위에 얹혀, 어떤 카드가 뒤로 지나가느냐에 따라 글자 대비가 계속 바뀌었다
- lib/workspace.css — 장면 높이는 PC clamp(320px,46vh,520px), 세로 화면 420px·360px. 세로 화면에서 쓰던 padding-top 으로 글을 내리던 우회를 같은 짜임으로 바꿨다. 1280×900·1920×1080 에서 첫 화면에 제목과 소개가 다 보인다
- tests/hall-screen.cjs — 세 크기에서 제목·소개가 장면 아래, 카드가 장면 안에 있나

## 2026-10-20 · claude · 판 버리기·신전 비우기에 되돌리기

- auto.html — 「새 판」을 「대신 두기」 곁(머리띠)에서 상점 아래 맨 끝 줄로 옮겼다. 누르면 판을 버리되 위에 되돌리기 띠가 열 초 뜬다. 다른 수를 두면 띠가 사라진다
- dex.html — 「{신전} 비우기」도 같은 되돌리기 띠. 내린 자루 수를 알리고, 단추가 막혀 포커스를 잃으면 띠의 되돌리기가 받는다
- lib/workspace-ui.js · lib/workspace.css — 되돌리기 띠(UndoToast). 손이 올라가 있거나 포커스가 안에 있으면 시간이 멈춘다
- lib/words.js — ui.undo · ui.undo.dismiss · auto.new.done · dex.hall.cleared
- index·draft·duel·museum·prompt·run.html — 공용 파일 셋의 캐시 번호만 올렸다(?v=myth14 · myth35 · myth43)
- tests/auto-screen.cjs · tests/hall-screen.cjs — 새 판이 대신 두기와 떨어져 있나, 되돌리면 판·모신 무기가 돌아오나, 닫으면 그대로인가

## 2026-10-20 · claude · 화면 다듬기 스킬 둘

- .claude/skills/frontend-design/ — 화면을 새로 만들거나 손볼 때 흔한 기본값을 피하고 주제에 맞는 색·서체·배치를 정하게 하는 지침. anthropics/skills 의 것을 그대로(Apache 2.0, LICENSE.txt 같이)
- .claude/skills/web-design-guidelines/ — "UI 검토해 줘" 에 화면 코드를 Vercel Web Interface Guidelines(접근성·포커스·터치 자리·대비)로 검사. 쓸 때마다 지침 원문을 GitHub 에서 받는다. vercel-labs/agent-skills 의 것을 그대로

## 2026-10-20 · claude · find-skills 스킬

- .claude/skills/find-skills/SKILL.md — "이런 일 하는 스킬 있나" 를 물으면 공개 스킬 모음(skills.sh, `npx skills find`)에서 찾아 설치까지 돕는 스킬. vercel-labs/skills v1.7.4 의 것을 그대로(MIT)

## 2026-10-20 · gpt · book-atelier의 감상 중심 갤러리를 도감에 적용

- dex.html — 문화권 바로가기와 접힌 상세 필터, 큰 그림 옆 전설·상태·화풍·신전 조작, 아래 일상·스킨과 상세 정보로 재배치. 기존 스킨·신전·각성·저주·무기 넘기기를 유지
- lib/gallery.css — 테마 색상은 유지하고 2:3 이미지 자리 예약·contain, 데스크톱 펼침면·모바일 한 열, 갤러리 여백과 서체를 적용
- lib/gallery.js — 전체화면의 배경 inert·Tab 순환·Esc·닫은 뒤 포커스 복귀를 공통 처리
- lib/words.js — 갤러리 안내·감상 조작·이미지 실패 문구를 낱말 표로 관리
- tests/gallery-screen.cjs — 344·390·690·1440px에서 로딩 전후 배치·탐색·큰 이미지·키보드·복귀 검사. 원본 도감에서는 실패 확인
- tests/dex-screen.cjs — 접힌 필터를 먼저 열고, 첫 화면에 보이는 무기 탐색 줄을 중앙으로 굴려 위치 보존 검사
- tests/hall-screen.cjs — 모든 무기의 그림이 등록된 현재 데이터에서도 그림 없는 사례를 시험 자료로 만들고 접힌 신전 도구 검사

## 2026-10-08 · claude · 도감 — 목록 자리 되돌리기, 휴대폰 뒤로 가기는 목록으로

- dex.html — 상세를 열 때 목록이 굴러 있던 자리를 적어 두고 "목록으로"에서 그 자리로(무기를 넘겨 다른 것을 봤으면 그 칸이 보이게 한 번 더 민다). 전엔 첫 칸으로 튀었다
- dex.html — 상세를 열면 기록을 한 칸 쌓고 popstate 면 목록으로, "목록으로"도 그 칸을 내린다. 무기를 넘겨도 칸은 하나, 박물관에서 ?card= 로 바로 연 상세도 같다. 전엔 휴대폰 뒤로 가기가 앞 화면으로 나갔다 (pkm 도감과 같은 손)
- tests/dex-nav.cjs (새) — 굴린 자리 되돌리기(단추·뒤로 가기), 넘겨도 기록 한 칸과 마지막에 본 칸, 바로 연 상세의 뒤로 가기. 옛 dex.html 에서는 실패한다. AGENTS.md 검사 목록에 한 줄

## 2026-10-06 · claude · 무기 주인 초상을 검토안에

- docs/GAME_CONCEPT.md — "아직 시험할 것"에 주인 초상 한 칸: 메카 시험 세 장(길가메시·세종·아서)에서 본 것과 글자 문제, 흉상·주화·옛 화풍 갈래, 정할 것

## 2026-10-06 · claude · 머리 — 접어도 덮개에서는 항해 한 줄, 제목 한 줄이 공방 링크
- lib/workspace.css — 바로 앞 칸의 "접으면 공방 탭을 되살려 두 줄" 은 항해가 두 줄로 늘어 보기 불편했다(공방 탭을 숨긴 까닭이 그것). 대신 접어도 덮개에서는 제목을 아예 숨기지 않고 문양 + 제목 한 줄(40px)만 남긴다 — 그 줄이 공방 링크. 항해는 여섯 한 줄 그대로. 넓은 화면은 전처럼 제목이 숨는다. 모든 화면의 workspace.css 를 v=myth34 로
- tests/header-layout.cjs — 접은 뒤 덮개는 제목이 48px 이하 한 줄로 남고 공방 링크가 보이며 항해도 한 줄, 넓은 화면은 제목이 숨는다
- docs/superpowers/specs/2026-10-02-duel-game-design.md — §8 머리 메뉴 글을 그대로

## 2026-10-06 · claude · 머리 — 덮개에서 접으면 공방 탭을 되살린다
- lib/workspace.css — 덮개(599px 이하)는 공방 탭을 숨기고 문양·제목이 공방 링크인데, 머리를 접으면 그 제목도 숨어 공방으로 가는 길이 없었다. 접힌 머리에서만 공방 탭을 되살리고 일곱을 두 줄(4 + 3)로. 모든 화면의 workspace.css 를 v=myth33 으로
- tests/header-layout.cjs — 접은 뒤 공방 탭이 보이고 가로로 넘치지 않는지
- docs/superpowers/specs/2026-10-02-duel-game-design.md — §8 머리 메뉴 글을 구현대로(덮개 한 줄·접으면 두 줄)

## 2026-10-03 · claude · 생성기 — 방패가 팔에서 떠 버리던 것
- lib/prompt-spec.js — 스발린을 뽑으니 방패가 팔에서 떨어져 몸 옆에 떠 있었다. 방패 줄("팔에 찬다")과 공통 줄("두 손은 비어 있다")이 부딪혀 모델이 둘 다 지키려고 방패를 띄웠다. 방패 줄을 "왼팔에 납작하게 묶는다, 옆에 띄우지도 손잡이를 쥐지도 않는다" 로, 방패 카드만 손 줄을 "방패 쪽 손은 편다" 로 바꾼다(ARMOR_HANDS, v11)
- lib/prompt-myth.js — 방어구 wear 에 ARMOR_HANDS 가 있으면 손 줄을 갈아 끼운다(v10)
- tests/prompt-engine.cjs — 방패 카드엔 "never floating" 과 방패 손 줄이 있고 "두 손은 비어 있다" 가 없다, 다른 카드는 손 줄 그대로

## 2026-10-03 · claude · 도감 — 다른 무기로 넘기기
- dex.html — 상세에서 다른 무기로 넘어간다. 차례는 지금 거르기의 목록 차례(신화권 → 값 → 이름)에서 그림(기본 또는 스킨)이 있는 무기만, 거른 목록에 없는 무기(박물관에서 바로 연 것)면 전체 목록. 큰 그림의 컷 줄 끝에서 다음은 다음 무기의 첫 컷, 처음에서 앞은 앞 무기의 마지막 컷이고 그때 화살표가 금빛(to-card)이 된다. 크게 보기는 열린 채 넘어간다. 큰 그림 바로 아래 한 줄에 ‹ 앞 무기 · 무기 몇 / 전체 · 다음 무기 › 단추(이름이 길면 이름만 줄임). 굴러가지 않는 머리에 두면 휴대폰에서 긴 이름의 머리가 두 배로 높아져 그림 자리가 줄어서 본문에 둔다. 무기를 넘기면 상세가 새로 그려지므로 누른 자리(큰 그림 또는 무기 줄)를 화면의 같은 높이에 다시 둔다(맨 위로 튀지 않게)
- lib/words.js — dex.card.prev·next·count. 모든 화면의 words.js 를 v=myth42 로
- tests/dex-screen.cjs — 무기 몇 번째·첫/끝 잠김·컷 끝에서 다음 무기 첫 컷·앞 무기 마지막 컷·무기 단추·크게 보기 열린 채 넘기·거르기를 따르는지·휴대폰 단추 44px·머리 높이·넘긴 뒤 무기 줄이 같은 높이에 남는지

## 2026-10-03 · claude · 도감 — 큰 그림 넘기기(화살표·방향키·밀기)
- dex.html — 상세의 큰 그림에 좌우 화살표(44px)와 "몇 / 전체" 표시를 얹고, 방향키와 손가락 밀기로 같은 화풍의 컷 줄(액션 → 각성 → 저주 → 특별 → 일상 → 스킨)을 넘긴다. 크게 보기 덮개도 밀어 넘긴다. 밀기는 useSwipe 하나 — 가로 40px 넘게·세로보다 1.5배 끌면 한 칸, 10px 넘게 끈 뒤의 click 은 삼켜 크게 보기를 열거나 닫지 않고, 새 손가락이 닿으면 삼키기를 풀어 터치로 민 뒤의 탭이 먹힌다. 세로 굴림은 touch-action:pan-y 로 그대로
- tests/dex-screen.cjs — 화살표·방향키·마우스 밀기·살짝 끌기·덮개 안 밀기, 휴대폰에서 화살표 44px·pan-y, 터치 화면에서 CDP 손가락 밀기 뒤 탭이 크게 보기를 여는지 본다

## 2026-10-02 · claude · 결투 — 뒤집기 손가락 가로채기·상점 정렬 고침
- duel.html — 뒤집힌 장의 빛 연출(::before/::after 가 카드 밖 18%+1.4배로 번진다)이 왼쪽·위 옆 장의 가장자리를 덮어 손가락을 가로채던 것을 pointer-events:none 으로 막는다. 뒷장 앞면 width:100%·캡션 글자는 .du-reveal 에만 있어 상점의 앞면이 좁고 뒷장이 앞면 키를 따라 어긋나던 것을 .du-flipcard 전체로 옮기고, 권·줄 글은 한 줄로 잘라 여섯 자리 키를 맞춘다
- tests/duel-screen.cjs — 1번을 뒤집은 뒤 0번 가장자리를 elementFromPoint 로 짚어 0번이 잡히고 거기를 눌러 뒤집히는지, 상점 여섯 자리와 앞면·뒷장이 같은 크기인지 본다

## 2026-10-02 · claude · 결투 — 금과 상점
- lib/duel.js — 판이 끝나면 금(승리 신참 10·숙련 20·에이스 35, 패배·무승부 3). 상점: 뒷장 여섯 장 진열(shopFill — 아직 없는 카드, 15% 희귀 자리는 변형판 4~5금), 값(shopPrice — 기본 15~30·각성/저주 40~60·날씨 45·영웅 +20), 사기(shopBuy)·판마다 한 칸 돌림(shopRotate — 산 자리부터)·10금에 새로 깔기(shopReroll)·닫힘(shopClosed). 프로필에 gold·shop{rngState, stock}, upgradeProfile(profile, data) 가 옛 저장에도 채운다
- duel.html — 로비 머리에 금, "상점" 단추와 상점 화면(뒷장에 값표, 희귀 자리 금빛, 사면 그 자리에서 뒤집히며 등급·종류 연출), 결과 제목 옆 +금
- lib/words.js — 금·상점 낱말 · 설계 §6 · docs/DUEL_GAME.md · docs/GAME_CONCEPT.md
- tests/duel-sim.cjs — 값·사기·희귀 비율(1800장)·금·돌림·새로 깔기·닫힘·옛 저장 · tests/duel-screen.cjs — 0금엔 전부 잠김, 결과의 금, 사면 뒤집혀 내 것·금 줄어듦·자리 잠김, 새로 깔기 10금

## 2026-10-02 · claude · 결투 — 보상 뒤집기
- lib/duel.js — 이기면 뒷장 5장(buildRewardPool: 난이도별 종류 비율 신참 65·20·10·5 / 숙련 35·30·20·15 / 에이스 15·25·25·35%, 값 가중치 신참 0·숙련 1·에이스 2 지수, 그 주인의 권 먼저, 아직 없는 카드만), 첫 승 3장·재대결 1장을 pickReward 로 골라 뒤집고 finishRewards 가 안 뒤집은 몫을 자동으로. settle 은 이제 판을 깔기만 한다(outcome.pool/picks/taken)
- duel.html — 결과 화면에 뒷장 다섯이 깔리고 눌러서 뒤집는다. 값(1·2금 흰빛·3금 푸른빛·4금 보랏빛·5금 금빛+고리)·종류(각성판 금빛 햇살·저주판 진홍 맥동과 떨림·날씨판 줄 색)에 따라 연출이 다르다. 다 고르면 나머지는 흐리게 뒤집혀 놓친 카드로. 로비로·다시는 남은 몫을 자동으로. 판 위에 각성판·저주판·영웅이 놓일 때도 같은 결의 연출
- lib/words.js — 뒤집기 안내 글(열쇠만 늘었다) · 설계 §6 · docs/DUEL_GAME.md · docs/GAME_CONCEPT.md — 같은 내용
- tests/duel-sim.cjs — 뒷장 5장·고르기·같은 자리 두 번 금지·자동 마무리·난이도별 비율(120판씩)·그 권이 다 차면 다른 권 · tests/duel-screen.cjs — 뒷장 → 누른 장만 뒤집힘·값/종류 표시·새로고침·놓친 카드·자동 마무리

## 2026-10-02 · claude · 맵을 네 놀이에 — 공용 IMG.mapURL
- lib/img.js — mapURL(group, 권)(맵 → 박물관 끝 벽 그림 → 없음)·mapStage(group, 권)(판을 감싸는 요소에 붙일 속성)를 결투에서 옮겨 공용으로(myth6)
- lib/workspace.css — .map-stage: 그림을 어둡게 깔고 비네트, 판의 칸(.at-cell·.rn-fig·.df-card·.du-row)은 살짝 비친다(myth32)
- auto.html — 상점 단계의 두 판과 싸움 다시 보기의 두 판 뒤에 이번 판 첫 권의 맵 · run.html — 길 화면은 첫 동료 무기의 권, 싸움 화면은 첫 상대 무기의 권 · draft.html — 판 뒤에 판의 첫 권 · duel.html — 공용 함수로
- docs/MAP_ART.md — 어디에 어느 권이 깔리는지 표, 지금 상태(열한 장 다 올라옴) · docs/GAME_CONCEPT.md — 가리킴
- tests/auto-screen.cjs · run-screen.cjs · draft-screen.cjs — 판 뒤에 맵이 있다

## 2026-10-02 · claude · 맵 그림 — 켈트·아메리카·기사 전설, 열한 권 끝
- data/group.json — museum.maps 에 celtic·america·knight. 열한 권 전부 맵이 있다(그림 저장소 img/ui/map_<권>.webp, 1024×1536). 박물관 그림이 없던 아메리카·기사 전설도 이제 결투 판 배경이 있다
- docs/MAP_ART.md — 지금 상태: 열한 권 끝, 다음은 다른 놀이로 넓히기

## 2026-10-02 · claude · 맵 그림 — 인도·이집트·서아시아
- data/group.json — museum.maps 에 india·egypt·westasia. 그림 저장소 img/ui/map_<권>.webp(1024×1536, docs/MAP_ART.md 문장)
- docs/MAP_ART.md — 지금 상태: 여덟 권 있음, 켈트·아메리카·기사 전설 남음

## 2026-10-02 · claude · 맵 그림 — 그리스·한국·중국·일본
- data/group.json — museum.maps 에 greek·korea·china·japan. 그림 저장소 img/ui/map_<권>.webp(1024×1536, docs/MAP_ART.md 문장). 결투에서 그 권 주인의 판 뒤에 깔린다
- docs/MAP_ART.md — 지금 상태: 다섯 권 있음, 여섯 권 남음
- tests/duel-screen.cjs — 그리스에 맵이 생겨 "맵 없는 권은 끝 벽 그림" 검사가 깨졌다. group.json 의 maps 를 읽어 있으면 맵, 없으면 끝 벽 그림을 기대한다

## 2026-10-02 · claude · 맵 그림 — 북유럽
- data/group.json — museum.maps 에 norse. 그림 저장소 img/ui/map_norse.webp(1024×1536, docs/MAP_ART.md 문장으로 생성). 결투에서 북유럽 주인의 판 뒤에 끝 벽 그림 대신 이 맵이 깔린다
- docs/MAP_ART.md — 지금 상태에 북유럽 한 장

## 2026-10-02 · claude · 결투 — 판 배경(맵)
- duel.html — 판 뒤에 그 주인의 권 그림을 어둡게 깔고 가장자리를 비네트로. 줄은 살짝 비친다. map_<권>.webp(group.json museum.maps)가 있으면 그것, 없으면 박물관 끝 벽 그림, 둘 다 없으면 테마 바탕
- data/group.json — museum.maps(비어 있음)와 note
- docs/MAP_ART.md — 맵 그림 규격(세로 2:3, 가운데 비움, 밝게), 열한 권 생성 문장, 올리는 법, 다른 놀이로 넓히는 길 · docs/GAME_CONCEPT.md — 가리킴
- tests/duel-screen.cjs — 판 배경이 주인의 권, 맵이 없으면 끝 벽 그림

## 2026-10-02 · claude · 결투 — 재대결 보상도 난이도가 정한다
- lib/duel.js — 규칙이 바뀌기 전에 이미 이긴 주인은 첫 승 보너스가 소진돼 에이스를 다시 이겨도 날씨판이 안 나왔다. 재대결 1장도 그 난이도의 종류(신참 기본판 · 숙련 각성판·저주판 · 에이스 날씨판)를 먼저, 없으면 보통 차례
- docs/superpowers/specs/2026-10-02-duel-game-design.md · docs/DUEL_GAME.md · docs/GAME_CONCEPT.md · lib/words.js — 같은 내용
- tests/duel-sim.cjs — 세 난이도의 재대결, 그 종류가 아무 데도 없으면 보통 차례

## 2026-10-02 · claude · 결투 — 카드 뒷면은 박물관 깃발
- duel.html — 카드 뒷면(.du-back): 그 권의 박물관 깃발(museum_<권>_banner.webp)을 권 색 바탕·금테에 세운다. 깃발이 없는 권과 오프라인은 문양만. 내 쪽은 주 권, 상대 쪽은 그 주인의 권(둘 다 공개 정보). 상대 띠의 손패는 뒷면 부채, 손패 칸에 내 덱 더미와 남은 수, 상대 카드는 부채에서 뒷면으로 날아와 반 바퀴 돌며 공개, 보상 공개는 뒷면이 뒤집히며 나온다
- lib/words.js — 덱 {n}
- tests/duel-screen.cjs — 부채 열 장(주인의 권)·덱 더미 열다섯·상대 카드가 뒷면으로 날아옴·내면 부채가 줄어듦·보상의 뒷면

## 2026-10-02 · claude · 결투 — 날씨판을 얻는 길
- lib/duel.js — 날씨판이 보상 차례의 맨 뒤라 한 권의 첫 날씨판까지 40판 넘게 이겨야 했다. 첫 승 3장의 종류를 난이도가 정한다(신참 기본판 · 숙련 각성판·저주판 · 에이스 날씨판, 그 권에 없으면 다른 권에서 같은 종류). 재대결 1장은 그대로 없는 것 차례. 시작 덱에 주 권 날씨판 1장(다른 권 기본판은 8 → 7)
- docs/superpowers/specs/2026-10-02-duel-game-design.md · docs/DUEL_GAME.md · docs/GAME_CONCEPT.md · lib/words.js — 같은 내용
- tests/duel-sim.cjs — 시작 덱의 날씨판 1, 난이도별 첫 승, 그 권 날씨판을 다 가졌으면 다른 권 · tests/duel-screen.cjs — 시작 덱의 날씨판 하나. 균형 보고: 선공 51% · 권별 31~54%

## 2026-10-02 · claude · 결투 — 덱 짜기를 쉽게
- duel.html — 카드 그림을 누르면 대결과 같은 상세(능력 글·변형·전승)에 넣기/빼기 단추, 카드 아래 44px 넣기/빼기 단추, 거르개 칩 세 줄(보기 전체·덱에 든 것·안 든 것 / 줄 / 권 주 권·나머지), 규칙 줄 아래 줄별 장 수 띠(근접·중거리·원거리, 줄 색), 자동 채우기 단추
- lib/duel.js — autoFill(data, profile): 모르는·안 가진·겹친 카드를 빼고, 영웅·날씨 상한과 25장을 약한 것(주 권 아닌 것)부터 빼서 맞추고, 모자라면 주 권 15 를 먼저 센 카드부터 채운다. 결과 {ok, added, removed}
- lib/words.js — 넣기·빼기·보기·줄·권·줄별·자동 채우기 낱말(열쇠만 늘었다)
- tests/duel-sim.cjs — 자동 채우기(빈 덱·전부 가짐·35장·겹침·주 권 모자람) · tests/duel-screen.cjs — 상세에서 빼기, 거르개, 줄별 합, 아래 단추, 자동 채우기

## 2026-10-02 · claude · 결투 — 진영 능력 설명
- duel.html — 설명이 단추의 마우스 올림 글에만 있었다. 첫 고르기의 권마다 설명 한 줄, 로비 머리에 주 권의 진영 능력 한 줄, 대결의 진영 능력 단추는 바로 쓰지 않고 이름·설명·쓰기가 든 확인 창을 연다(상대 띠의 이름을 누르면 상대 능력 설명), 규칙 한눈에에 열한 진영 능력 표
- lib/words.js — 내/상대의 진영 능력·쓰기·한 판에 한 번·표 제목(열쇠만 늘었다)
- tests/duel-screen.cjs — 고르기 설명 11, 로비 한 줄, 확인 창 열기만으로는 안 쓴다, 상대 설명엔 쓰기 없음, 표 11

## 2026-10-02 · claude · 결투 — 카드 연출
- duel.html — 능력별 선(2차): 타격은 베는 선, 난사는 가는 선 여럿, 휩쓸기는 상대 줄을 가로지르는 파동, 처형은 붉은 ✕, 봉인은 상대 손패에 ⊘, 흡혈은 상대에서 자신으로 흐르는 띠
- duel.html — 낸 카드가 손패(상대는 초상)에서 제 줄로 날아가 착지하고, 날씨판은 줄 머리로 날아가며 그 줄이 번쩍인다. 피해는 흔들림과 붉은 번쩍임, 파괴는 제자리에서 조각나 떨어짐, 보호막은 푸른 고리, 강화는 초록 빛과 불꽃, 영생은 금빛 고리. 날씨가 깔린 줄은 서리(얼음빛 테두리)·안개(흐르는 안개)·비(떨어지는 빗금)가 계속 돈다. 진영 능력은 판 가운데로 이름 띠가 지나가고, 라운드 결과 띠는 두 합이 세어 올라간 뒤 이긴 쪽이 빛난다. 전부 st.last.fx 와 CSS 애니메이션 — 규칙 무관, 움직임 줄이기면 꺼진다
- lib/words.js — 라운드 결과 띠의 짧은 말 셋(myth41 그대로 — 열쇠만 늘었다)
- tests/duel-screen.cjs — 첫 내기에 유령 카드가 날아가고 날씨 줄이 번쩍이는 것(움직임 켠 채), 그 뒤 움직임을 끈다

## 2026-10-02 · claude · 머리 — 덮개에서 항해 한 줄, 문양·제목이 공방 링크
- lib/workspace.css — 결투가 더해져 일곱 탭이 덮개에서 두 줄이 됐다. 599px 이하에서는 '공방' 탭을 숨겨 여섯을 한 줄에(좁고 낮은 화면은 제목이 숨으므로 공방 탭을 되살린다). css myth31
- lib/workspace-ui.js — 문양·제목(.workspace-title)이 index.html 로 가는 링크. ui myth13
- tests/header-layout.cjs — 덮개에서 항해 한 줄, 집으로 가는 길이 하나는 있다, 집으로는 보이는 쪽(탭 또는 문양)으로

## 2026-10-02 · claude · 결투 — 배우기·첫 판 길잡이·카드의 줄 표시
- duel.html — 로비 "배우기" 와 대결의 ? 가 여는 규칙 한눈에(네 장). 첫 판에는 위 막대에 길잡이 여섯 단계가 판의 상태를 따라 넘어가고, "그만 보기" 나 첫 판이 끝나면 꺼진다(profile.tutorial). 카드마다 줄 표시(근접 붉은빛 · 중거리 노란빛 · 원거리 푸른빛)를 붙이고 판의 줄 머리도 같은 색으로
- lib/words.js — 규칙 네 장·길잡이 여섯 단계·배우기 낱말(myth41). 모든 화면의 words.js 를 myth41 로
- tests/duel-screen.cjs — 규칙 패널 넷, 길잡이 1단계 → 넘어감 → 그만 보기 저장, 카드마다 줄 표시

## 2026-10-02 · claude · 신기 결투 — 다섯째 놀이
- data/duel.json — 덮어쓰기(빈)·진영 능력 열하나·주인 열하나
- lib/duel.js — 엔진 뼈대와 derive(): 줄=range, 힘=atk/8, 능력=effect→9종, 영웅=5금, 변형판은 img.json 에 그림이 있는 카드만
- tests/duel-sim.cjs — 파생 검사 · tests/data.cjs — duel.json 이 자료와 맞나
- lib/duel.js — 프로필(시작 덱 17+8 — 다른 권 8장은 비영웅에서, 영웅 4장 규칙 때문)·덱 규칙 다섯·주인 덱 난이도별 구성(아메리카처럼 그림이 적은 권은 변형판을 있는 만큼)
- lib/duel.js — 판 진행: 멀리건·선공·내기·패스·라운드·합산(날씨 1·결속·영웅)
- lib/duel.js — 능력 아홉(타격·휩쓸기·난사·처형·봉인·강화·결집·보호막·흡혈), 영웅 면역·보호막·봉인·저주 출혈·아스트라 배율
- lib/duel.js — 진영 능력 열하나(한 판에 한 번, 턴을 쓴다)
- lib/duel.js — AI 세 난이도·보상(첫 승 3장·재대결 1장)·통계·statsView. 선공 보너스 8(1라운드, 카드 한 장 값) — 후공이 늘 마지막에 답해 선공 승률이 36% 라 더했다 → 48%
- tests/duel-sim.cjs — 균형 보고 297판: 선공 48% · 무승부 46 · 평균 2.51 라운드 · 권별 30(기사 전설)~50%(그리스)
- docs/superpowers/specs/2026-10-02-duel-game-design.md — §1 에 선공 보너스, §9 엔진 API 를 코드와 같게
- lib/words.js — 결투 낱말(myth40)
- lib/workspace-ui.js — 머리 메뉴 일곱, 결투 제목·부제(myth12)
- lib/workspace.css — 덮개에서 항해 두 줄 4+3, ⚙ 는 두 줄 높이로(myth30)
- duel.html — 껍데기, 첫 고르기·로비·덱 짜기
- duel.html — 대결 화면: 멀리건·세 줄·손패·상세·상대 턴 0.6초·뒤집히는 변형판·숫자 연출·선공 보너스 표시·수마다 저장
- duel.html — 결과·보상 한 장씩 공개·전적 패널(카드별 승률)·옛 저장 올리기
- index.html — 집 화면 놀이 목록에 결투
- lib/duel.js — 검토 뒤: 날씨판을 내도 상대 저주판이 출혈한다(카드를 낸 것이므로), 영생의 연출은 rise(+0 이 뜨지 않게), 한 라운드 최고 합에 선공 보너스는 안 센다
- duel.html — 검토 뒤: 저장에 모르는 카드 id(이름이 바뀌었거나 그림이 내려간 변형판)가 있어도 죽지 않는다 — 컬렉션·덱에서 걸러 내고 그런 판은 버린다. 손패를 바닥에 붙는 칸으로(덮개에서 스크롤 없이 보인다). 라운드 띠 줄바꿈, 상대 띠 줄바꿈, 전적의 0/0 은 —, 판 위 카드 상세는 현재 힘
- tests/duel-screen.cjs — 페이지 오류·빠진 낱말을 본 화면에서도 본다, 넘침 검사는 구르개와 모든 요소의 오른쪽 끝을 본다, 모르는 id 저장 · tests/duel-sim.cjs — 기본판 힘 4~13, 날씨판 출혈, 최고 합, rise
- docs/DUEL_GAME.md — 놀이 규칙 문서
- docs/GAME_CONCEPT.md · AGENTS.md · README.md — 다섯째 놀이 칸(균형 보고 수치), 검사 목록, 화면 목록
- tests/duel-screen.cjs — 덮개 화면 흐름(고르기·덱 짜기·멀리건·대결·날씨·결과·보상·전적·새로고침·옛 저장)
- tests/header-layout.cjs · tests/theme-screen.cjs — duel.html, 탭 일곱
- index.html · dex.html · auto.html · run.html · draft.html · prompt.html · museum.html — 공유 파일 버전 표시

## 2026-10-02 · claude · 신기 결투 — 구현 계획 완성
- docs/superpowers/plans/2026-10-02-duel-game.md — 과제 2~12 를 이어 썼다(프로필·덱 규칙·주인 덱 → 판 진행 → 능력 아홉 → 진영 능력 열하나 → AI·보상·통계·균형 보고 → 낱말·머리 메뉴 일곱·껍데기 → 세 화면 → 결과·전적 → 문서 → 메인 링크). 과제마다 실패하는 검사와 Interfaces 를 먼저 적었다. 코드는 아직 없다
- docs/superpowers/specs/2026-10-02-duel-game-design.md — §9 엔진 API 를 계획의 이름과 같게(cardsOf·settle·legal·statsView, data 를 첫 인자로)

## 2026-10-02 · claude · 신기 결투 — 설계 문서
- docs/superpowers/plans/2026-10-02-duel-game.md — 구현 계획. 과제 1(자료·파생)까지 적혔고 과제 2~12 는 미완 표시와 함께 다음 세션에 잇는다. 설계 문서의 <title> 규칙도 app.title 로 바로잡았다
- docs/superpowers/specs/2026-10-02-duel-game-design.md — 검토 뒤 둘을 더했다: 일상컷 146장을 날씨판(넷째 변형 — 그 줄 양쪽 비영웅을 1로)으로, 전적 화면(주인·난이도·주 권별 승률에 카드별 승률까지). 컬렉션 상한 489→635
- docs/superpowers/specs/2026-10-02-duel-game-design.md — 다섯째 놀이의 설계. 궨트식 1 대 1 카드 대결(세 줄·힘 합계·세 라운드 중 둘·패스), 수치는 card.json 에서 파생, 각성판·저주판은 별개 카드, 열한 신화권의 주인을 이기며 모은다. 코드는 아직 없다 — 구현 계획을 따로 쓴 뒤 들어간다

## 2026-10-02 · claude · 덮개 화면 UI 정리 — 머리 한 줄·고르개·색 막대·누르는 자리
- lib/workspace.css — 폭 599px 이하에서 머리를 문장 + 제목 한 줄(62px)로. 설명 문장과 장식선은 ⚙ 의 설명 보기를 켰을 때만 보인다. 머리가 215→128px 로 줄어 오토 배틀 싸움에서 내 판 뒷줄까지 한 화면에 든다. 9px 글씨(신전 홀 머리글·던전 길 번호)를 10.5~11px 로, 신전의 "도감에서 고른다" 링크를 44px 로(css myth29)
- prompt.html — 두 칸 고르개(얼굴 계통·나이 인상·옷 방향)가 "자동 — 신화권에…" 처럼 잘려 덮개 화면에서는 한 줄에 하나씩. 눈동자·머리색 R·G·B 막대를 14→30px 로
- auto.html — 정보 닫기·다시 보기 단추를 32→44px 로
- dex.html — 거르기 접기 줄을 30→44px 로
- museum.html — 방 이름 탭을 34→44px 로. 옆으로 넘기는 줄이라 오른쪽을 흐려 더 있다는 것을 보이고, 끝까지 넘기면 걷는다

## 2026-10-02 · claude · 도감 — 이름 길이에 따라 칸이 어긋나던 것
- dex.html — 칸(button)이 내용을 세로 가운데에 두어, 같은 줄에 두 줄 이름(아킬레우스의 방패 등)이 있으면 짧은 이름 칸의 그림·글이 통째로 9px 내려가 줄이 어긋났다. 칸을 위에서부터 쌓고, 이름 자리를 늘 두 줄(낱말 단위 줄바꿈)로 잡아 그림·이름·신화권·상태 줄이 모든 칸에서 같은 높이에 선다. 줄마다 칸 높이도 같아졌다(덮개 299/316 → 316)

## 2026-10-02 · claude · 공방 신전 — 기둥 자리와 도는 카드 높이
- index.html — 바닥(.hall-floor)이 기둥보다 앞 자식이라 CSS 의 .hall-col:nth-child(1~6) 번호가 한 칸씩 밀려 기둥이 엉뚱한 자리에 섰다(앞 오른쪽은 화면 밖으로 반쯤, 앞 왼쪽은 원근 없이 가장자리에 납작). 바닥을 기둥 뒤로 옮겨 번호를 맞췄다
- lib/workspace.css — 세로 화면(폭 899px 이하)에서는 글이 무대 위 60% 를 덮어 카드가 위로 몰리고 이름이 제목에 가렸다. 무대(덮개 360px · 펼친 420px)를 먼저 세우고 글은 아래로, 기둥·카드·고리를 무대 가운데에 맞췄다. 넓은 화면은 겹친 그대로(css myth28)

## 2026-10-02 · claude · 던전 — 상대 예고, 상대 둘·셋, 한 화면 싸움
- lib/run.js — 상대 수를 칸에 따라(foeCount: 처음 둘, 넷째 칸부터 셋, 보스 칸은 보스 하나와 5금 둘). 손을 뽑은 뒤 상대마다 다음 턴의 할 일(intent: 한 명에게 몇 / 기술이면 전부 몇)을 정해 두고, 턴 끝에 그대로 한다. 노린 동료가 먼저 쓰러지면 다른 동료, 도발이면 도발한 동료(v6)
- data/run.json — 상대 둘·셋에 맞춰 동료 피 ÷3.5 · 상대 피 ÷2.4 · 상대 공격 ×0.25, foes [2,3,3]. 맡긴 손 파티 넷 각 100판: 싸움 4.6 턴, 완주 66%
- run.html — 싸움 화면을 작게(그림 150px), 상대 머리 위 예고 띠, 동료 머리 위 받을 피해. 마나·손패·턴 끝은 바닥에 붙는 칸(.rn-dock) — 1280×900 에서 스크롤 없이 손패까지 보인다. 휴대폰은 한 줄씩, 손패는 옆으로 민다
- lib/words.js — 예고·받을 피해 말(myth39). 모든 화면의 words.js 를 myth39 로
- tests/run-sim.cjs — 상대 둘·셋, 예고가 있고 그대로 하는지, 셋째 행동은 전부, 노린 동료가 쓰러지면 다른 동료
- tests/run-screen.cjs — 첫 상대 둘, 상대마다 예고, 받을 피해, 손패가 한 화면 안에(PC·휴대폰). 한 명 치는 카드는 상대를 골라 낸다
- docs/GAME_CONCEPT.md — 던전 칸에 예고·상대 수·값·잰 숫자

## 2026-10-02 · claude · 머리 — 테마·밀도·설명·접기를 ⚙ 하나로
- lib/workspace-ui.js — 테마·화면 밀도 줄이 폭이 들쭉날쭉하고(테마 175px · 밀도 72px) 모든 화면에서 한 줄을 먹었다. 메뉴 줄 끝의 ⚙ 하나로 접고, 누르면 같은 폭 두 칸에 아랫줄로 설명 보기·머리 접기가 펼쳐진다. 바깥을 누르거나 Esc 면 닫힌다. ? 와 ▴ 가 빠져 메뉴 탭이 덮개 화면에서 38→45px 로 넓어졌다(ui myth11)
- lib/workspace.css — 예전 테마 줄 규칙을 걷고 ⚙·펼침 패널 모양. 고르개는 브라우저 화살표가 제 자리를 쓰므로 오른쪽 여백을 줄여 긴 이름이 안 잘린다(css myth27)
- lib/words.js — ui.settings · ui.help.short(.on) · ui.header.fold.short. 머리 접기 설명에서 "테마" 를 뺐다(words myth38)
- tests/header-layout.cjs · theme-screen.cjs — 테마·접기·설명을 누르기 전에 ⚙ 를 연다. 접어도 ⚙ 는 남는다

## 2026-10-02 · claude · 드래프트 이펙트
- draft.html — 팩이 깔릴 때(새 라운드·보급) 아홉 장이 한 장씩 뒤집히며 놓인다. 미리보기 점수가 클수록 테두리 빛이 세고, 가장 큰 카드엔 빛줄기가 지나간다. 집은 카드는 모양을 떠 내 편성 칸으로 날아가고, 들어온 짝이 반짝인다(원래 주인 짝이면 금빛이 한 번 더). 인연이 맺어지면 금빛 띠가 펼쳐지고 이어진 짝들 위로 빛줄기, 악연이면 붉게 금이 간다. 결속·인연 값이 오른 줄은 튀며 빛나고, 적이 막 가져간 짝은 적 칸에서 잠깐 붉게. 결과는 3등부터 차례로 올라오며 점수가 0부터 차오르고, 1등이면 금가루가 내린다. 전부 CSS·Web Animations, 움직임 줄이기면 끈다

## 2026-10-02 · claude · 오토 배틀 — 레벨 업·싸운다를 상점 곁 바닥 바로
- auto.html — 상점 단계에서 라운드·체력·금·레벨과 레벨 업·싸운다를 스크롤 영역 바닥에 붙는 바(.at-dock)로 옮겼다. 폴드 덮개(344×882)에서 레벨 업은 맨 위(315px), 상점·싸운다는 맨 아래(1500px 넘어)라 사고 올리고 싸우려면 위아래를 오갔다. 위 띠에는 수입·연승과 대신 두기·새 판만 남긴다. 싸움 단계의 띠는 그대로
- tests/browser-harness.cjs — ESM_DIR 없이 돌리면 esm.sh 진입 모듈이 부르는 하위 모듈(/es2022/…)까지 abort 되어 Preact 화면이 하나도 안 그려졌다. 주석대로 CDN 으로 내보낸다

## 2026-10-02 · claude · 싸움 이펙트와 접히는 설명 글
- auto.html — 다시 보기에 이펙트: 치명타면 금빛 불똥과 두 판 흔들기, 기술 쓰면 빛 터짐(원과 빛살), 쓰러지면 파편, 방어구가 대신 맞으면 푸른 번쩍임. 그림 없이 CSS 로. 마지막 쓰러짐이 보이게 다시 보기를 반 박자 더 돈다. 움직임 줄이기면 끈다(v13)
- lib/auto.js — replayAt 이 쓰러짐(die)과 대신 맞음(cover)을 fx 로 남긴다
- lib/workspace-ui.js·workspace.css·words.js — 머리에 ? 단추. 화면마다 붙은 안내 문단(.help)은 기본으로 숨고, 켜면 모든 화면에서 보인다(이 브라우저에만 남는다)(ui myth10 · css myth25 · words myth37)
- auto·draft·run·prompt·dex·museum·index — 안내 문단에 help 를 달았다. 순위·체력·상대 정보처럼 판의 상태를 알려 주는 줄은 그대로 둔다
- tests/header-layout.cjs — 설명은 기본으로 숨고, ? 로 보이고, 다음 화면에서도 그대로, 다시 누르면 숨는다

## 2026-10-01 · claude · 생성기 — 방어구를 장비별로
- data/card.json — 방어구 열여덟에 wear: helm(맘브리노·하데스) · crown(우라에우스) · shield(아이기스·아틀란테·스발린·아킬레우스·오한·프리드웬·우이칠로포치틀리) · body(카르나·쇄자황금갑·다테나시·바브르에 바얀) · cloak(네메아 사자 가죽·타른카페) · belt(메긴교르드) · gauntlet(야른그레이프)
- lib/prompt-spec.js — ARMOR_WEAR 일곱 줄. 한 줄에 투구·갑옷·방패를 다 적었더니 맘브리노의 투구에 방패를 메고 나와서, 카드의 그 장비 하나만 적고 "다른 장비는 더하지 않는다"를 붙였다. 방어구 실루엣 문장에서도 방패·투구 말을 뺐다(v10)
- lib/prompt-myth.js — wear 에 맞는 줄로 바꿔 끼운다, 없으면 공통 줄(v9)
- tests — data 방어구마다 wear, prompt-engine 투구 카드엔 방패 말이 없고 방패 카드는 팔에

## 2026-10-01 · claude · 생성기 — 방어구는 입는다
- lib/prompt-spec.js — 방어구 카드는 SUBJECT 의 "들지도 지니지도 않는다" 줄(HOLD_LINE)을 ARMOR_WORN 으로 바꾼다: 투구는 머리에, 갑옷·망토는 몸에, 방패는 팔이나 등에 붙이고 손에 쥔 소품은 아니다. 모델이 투구를 벗기거나 작게 그리던 것(맘브리노의 투구 기본컷)을 막으려고(v9)
- lib/prompt-myth.js — card.kind 가 armor 면 그 줄을 바꿔 끼운다(v8)
- tests/prompt-engine.cjs — 방어구는 입는 줄, 검은 그대로. 설계 언어 둘 다

## 2026-10-01 · claude · 검토 메모 — 방어구의 개방
- docs/GAME_CONCEPT.md — 개방컷 메모 아래에 방어구는 "제 모습을 다 갖춘다"(방패는 처음 쥐고, 투구는 챙이 내려오고, 갑옷은 다 닫히고, 망토는 사라지고), 박물관 진열장의 걸이·받침·세움대, 개방 능력은 지키는 쪽. 검토로만

## 2026-10-01 · claude · 생성기 눈색 자동도 카드마다
- lib/prompt-myth.js — `autoEye(card)`: 카드의 eye, 없으면 무기 look 의 색에서 눈에 어울리는 색(머리색과 같으면 건너뜀), 셋 중 하나는 넓은 팔레트(열여덟). 해시는 머리색과 다른 자리. 오드아이(왼쪽)는 자동으로 안 넣는다(v7)
- prompt.html — 눈동자 색 "자동" 단추에 이 카드의 자동 색
- data/card.json — note 에 eye(선택). 187장: 권마다 8~13가지, 머리색과 겹치는 카드 0
- tests/prompt-engine.cjs — 눈색 규칙 넷, 액션 한 장 낱말 상한 320 → 330(머리색·눈색 줄)

## 2026-10-01 · claude · 생성기 머리색 자동을 카드마다
- lib/prompt-myth.js — 머리색을 비우면 모델이 얼굴 계통에서 짐작해 권마다 같아졌다(북유럽 금발·일본 흑발). 이제 비우면 `autoHair(card)`: 카드의 hair, 없으면 무기 look 첫 토막의 색 낱말에서 머리색을 뽑고, 이름 해시로 셋 중 하나는 넓은 팔레트(스물셋)에서. 같은 카드는 늘 같은 색. 문장은 "Hair color: <색>, independent of ethnicity."(v6)
- prompt.html — 머리색 "자동" 단추와 자리표시에 이 카드의 자동 색을 같이 보인다
- data/card.json — note 에 hair(선택). 187장 분포: 권마다 9~14가지, 전체 은 22 · 금 21 · 흑 18 · 갈 12 · 청 11 · 백 11 · 적 10 …
- tests/prompt-engine.cjs — 모든 카드에 자동 머리색, 권마다 여섯 가지 이상, 카드 hair 가 이긴다

## 2026-09-30 · claude · 드래프트 결속·궁합을 더 가파르게
- data/draft.json — 결속(syn) 신화권 2~12장 12·32·60·96·140·190·250·315·385·460·540(전엔 8장 154에서 멈춤), 종류(kindSyn) 2~6장 10·28·54·88·130(전 80)
- lib/draft.js — 궁합: 다른 권 0.8 → 0.75, 손에 익은 종류 +0.1 → +0.15(같은 권이면 +0.2), 원래 주인 ×1.35 → ×1.5. 신화권 결속을 열두 장까지 센다(v3)
- 값: 에이스 적 두 편 200판(셋 권) 합 696 → 913, 결속 비중 17% → 32%, 가장 많이 모은 권 9.0 → 10.4장. 적장 1~3등 분포는 그대로
- docs/GAME_CONCEPT.md — 드래프트 절의 궁합·결속 표

## 2026-09-30 · claude · 드래프트도 판의 신화권을 고른다
- lib/draft.js — `newGame(data, seed, {myths})` 가 둘~다섯 권이면 무기·주인 더미를 그 권으로, 아니면 전부(옛 판 그대로). `st.myths`·`mythKeys`·`validMyths`(v2)
- draft.html·lib/words.js — 판 짜기에 "이번 판의 신화권": 기본 무작위 셋, 켜고 끄기(둘~다섯), 무작위 셋·전부 단추. 판 위에 이번 판의 권(myth36)
- tests — draft-sim 셋만·둘로 끝까지·안 고르면 전부·하나/여섯 무시, draft-screen 기본 셋·하나면 못 나섬·전부·무작위·팩이 고른 권에서만
- docs/GAME_CONCEPT.md — 드래프트 절에 판의 신화권과 잰 값

## 2026-09-30 · claude · 판의 신화권을 둘에서 다섯까지 고른다
- lib/auto.js — `MYTHS_MIN` 2 · `MYTHS_MAX` 5. 기본은 그대로 셋, `validMyths` 가 둘~다섯을 받는다(v12)
- auto.html·lib/words.js — "이번 판의 신화권"에서 둘~다섯 권을 켜고 정한다. 설명에 적을수록 잘 모이고 많을수록 넓다(myth35)
- tests — auto-sim 둘·다섯·여섯(무시)·넷으로 바꾸기, auto-screen 하나는 못 정하고 둘부터
- docs/GAME_CONCEPT.md — "판의 신화권"이 옛 값(두 권)으로 남아 있던 것을 셋으로 고치고 둘→셋 까닭, 권 수별 잰 값(3성 판당 둘 1.9 · 셋 0.43 · 넷 0.08 · 다섯 0.03)

## 2026-09-30 · claude · 검토 메모 — 권마다 장수가 달라질 때
- docs/GAME_CONCEPT.md — "아직 시험할 것"에 한 판 장수 묶기(권마다 값별 셋씩 열다섯을 뽑는 안)를 검토로만 적었다. "다음 권" 머리를 열일곱으로

## 2026-09-30 · claude · 모든 권을 열일곱으로 — 아홉 자루
- data/card.json·skill.json — 한국 옥편·용광검, 이집트 호루스의 눈·우라에우스(방어구), 중국 삼첨양인도, 일본 아메노하바야, 인도 난다카, 서아시아 시무르그의 깃털, 아메리카 틀랄록의 번개 지팡이. 기술 아홉(되돌아온 화살은 selfHurt). 카드 187
- data/wielder.json — 주인 여섯(해모수·와제트·이랑신·아메노와카히코·잘·틀랄록). data/draft.json — 기존 인연 일곱에 더하고(비슈누의 무구는 다섯에 92), 전용 — 삼첨양인도, 악연 · 일흔두 번의 변신
- 균형: 여섯 명 300판에서 권별 1단 50~57%, 방어구 1단 46%. 던전 궁니르·묠니르·아이기스 62%
- docs — GAME_CONCEPT 카탈로그(권마다 열일곱), README·upload-art 스킬 187

## 2026-09-30 · claude · 여섯째 무기 종류 방어구 — 옮긴 넷과 새 열셋, 대신 맞기
- data/card.json — 아이기스·하데스의 투구·야른그레이프·아틀란테의 방패를 이형에서 방어구로(체력 올리고 공격 내림, 아틀란테의 방패는 근접). 새 열셋: 스발린·메긴교르드·네메아 사자 가죽·아킬레우스의 방패·카르나의 황금 갑옷·오한·프리드웬·쇄자황금갑·다테나시·바브르에 바얀·우이칠로포치틀리의 방패·맘브리노의 투구·타른카페. 값 1~5 가 4·4·4·3·2, 모두 근접. 카드 178
- data/skill.json — 기술 열셋. 새 효과 bulwark(자신과 한 칸 안의 동료에게 보호막), shield 에 self(제 몸에). 하데스의 투구 unseen 도 설명대로 self
- data/group.json·synergy.json — 종류 armor(방어구, #6f8fa0)를 활과 이형 사이에. 시너지 방진의 벽(cover 20/40%)
- lib/auto.js — cover: 적의 평타·기술 피해를 맞을 때 옆·앞뒤 한 칸 안에서 피가 가장 많은 방어구가 일부를 대신 맞는다(방어구끼리·도트·자해는 안 나눔). 다시 보기가 cover 를 맞음으로 그린다(v11)
- data/run.json·lib/run.js — 던전 방어구 카드 여섯(방패 치기·방진·반격이 기본, 도발·방패 돌진·불굴). ward(동료 전부 보호막)·taunt(다음 상대 차례 한 대 공격을 모두 받음). 궁니르·묠니르 + 셋째 자리 맡긴 손 300판 완주: 아이기스 68% · 걀라르호른(이형) 62% · 스발린 49% · 프레이의 검 76% — 처음 값(도발 기본, 방진 20%)은 86% 라 내렸다(v5)
- data/wielder.json — 주인 넷(솔·콘코바르·다케다 신겐·지크프리트). data/draft.json — 기존 인연 열에 방어구를 더하고, 니벨룽의 노래·전용 넷(스발린·오한·다테나시·카르나의 황금 갑옷)
- lib/prompt-spec.js — 방어구 실루엣(입은 갑주 그 자체)·자세 넷(막아서기·버티기·밀쳐내기·지킴)(v8). lib/words.js — 로그 cover·taunt(myth34)
- tests — auto-sim 방어구 규칙 여섯·더미 수를 권별 수로, run-sim 도발·방진, data 효과 목록, dex 토르 무기 셋. 여섯 명 300판에서 방어구 1단 승률 50%
- docs — GAME_CONCEPT 시너지 표·카탈로그(권별 수), README·upload-art 스킬 178, legendary-weapons 안내

## 2026-09-29 · claude · 열째·열한째 신화권 아메리카·기사 전설 — 무기 서른
- data/card.json·skill.json·wielder.json — 아메리카(아즈텍·마야·잉카) 열다섯과 기사 전설(샤를마뉴·광란의 오를란도·엘 시드·유럽 전설) 열다섯, 기술 서른, 주인 서른둘. 값마다 셋, 종류는 아메리카 검3·창2·둔기4·활3·이형3, 기사 검6·창2·둔기1·활3·이형3. 롱기누스의 창은 사용자 결정으로 성물 규칙에서 열었다
- data/group.json·synergy.json — 열쇠 america(#8fbf3a)·knight(#a9b4c8). 비취의 숨(leech 20/40%)·롱스보의 맹세(avenge 12/24%, 겹침)
- lib/auto.js — 새 효과 둘. leech 는 평타·기술 피해에서만, 저주 중엔 없다. avenge 는 아군이 쓰러질 때 같은 편 기사에게 판 끝까지 공격 버프. 다시 보기가 leech 를 회복으로 그린다(v10)
- data/draft.json — 인연 열셋(쌍둥이 영웅·다섯째 해·태양의 아들·비와 번개·롤랑의 노래·광란의 오를란도·명사수·전용 넷·악연 둘)
- lib/prompt-spec.js — 얼굴 계통 자동값·옷 언어 둘(v7). lib/words.js — 로그 두 줄·집 화면 태그(myth33)
- museum.html — 새 두 관의 현판·깃발·천장 표. 홀은 열한 권이라 반지름 16.6m
- tests/auto-sim.cjs — 두 시너지 규칙. 여섯 명 300판에서 아메리카 2단 41% → 값을 올려 48%, 기사 2단 64%
- docs — GAME_CONCEPT 카탈로그·시너지 표·다음 권, legendary-weapons 카드 표시, README·upload-art 스킬의 165

## 2026-09-28 · claude · 박물관 현판·명판과 글꼴
- museum.html — 관 이름판이 스스로 빛나고 빛 번짐(glow)까지 받아 네온사인 같았다. 권역마다 판 재질·테·글씨가 다른 현판(4.2×1m, 두께 있는 판)으로 바꾸고 조명을 받게, 밝은 판은 제 빛을 줄여 글씨가 날아가지 않게. 액자 명판·받침 이름판은 놋쇠 판에 검게 새긴 글씨
- museum.html — 캔버스 글씨가 명조가 오기 전에 쓰여 고딕으로 박히던 것: 자료를 받은 뒤 쓸 글자(무기·권·종류 이름)를 모두 넘겨 `document.fonts.load` 로 받아 두고 짓는다(2.5초 넘으면 그냥)
- museum.html — 전시실 천장 빛 줄을 문턱에서 1.2m 안쪽부터(홀에서 현판 위로 번지던 것). `__museum.view`·`doorAngle` 은 검사·스크린샷용
- docs/GAME_CONCEPT.md — 현판·명판

## 2026-09-28 · claude · 박물관 중앙 홀 그림 — 흑요석 벽·별자리 돔·보석 나침반 바닥
- data/group.json — `museum.hall = ["wall", "dome", "floor"]`. 그림 저장소 `img/ui/museum_hall_wall·dome·floor.webp` 를 올렸다
- 벽은 아래 바닥 타일 줄을 잘라(1024×1458) 문 사이 한 칸에 한 장. 바닥 원판은 별 꼭지가 여덟이라 문 아홉과 맞추지 않고 그대로 깔았다
- docs/GAME_CONCEPT.md — 홀 그림

## 2026-09-28 · claude · 박물관 중앙 홀 꾸미기
- museum.html — 홀 받침 위 금 고리에 아홉 관 깃발을 둥글게 매달아 제 관 문을 보게(깃발 그림이 오면 같이 바뀐다, 양면). 문 위 상인방에 그 관 벽 그림의 윗단. 돔은 판테온 우물 칸 네 겹을 그리고 위에서 내리찍는 UV 로, 바닥 가운데엔 아홉 관 색 빛살 나침반 원판(거울 바닥처럼 비친다). 문 사이 벽은 판 여섯 장 대신 둥근 판 하나. 홀 벽·돔·바닥 원판 그림 자리(`museum.hall`)를 만들었다 — 홀 벽 그림은 문 사이 한 칸에 한 장
- museum.html — 깃발 그림 크기 맞추기가 멈춘(freeze) 위치 때문에 반영되지 않을 수 있어 풀었다 다시 멈춘다
- data/group.json — `museum.hall` 칸(지금은 비어 있다). tests/data.cjs·tests/museum-grow.cjs — 홀 칸, 상인방도 벽 그림을 받는다
- docs/GAME_CONCEPT.md — 중앙 홀

## 2026-09-28 · claude · 박물관 인도관 — 쉬시 마할 벽·공작 깃발·흰 코끼리 감실·거울 천장 (아홉 관 완성)
- data/group.json — `museum.rooms.india = ["wall", "banner", "mural", "ceil"]`. 그림 저장소 `img/ui/museum_india_*.webp` 넷을 올렸다. 이로써 아홉 관이 모두 그림으로 섰다
- 벽은 띠마다 네 칸(313px 넷)이 떨어져 그대로 이어졌다. 천장은 대리석 들보가 네 변에 통째로 있어 네 귀 금 연꽃 가운데에서 가운데로(1123×1110) 한 칸으로. 벽화는 아래 바닥을 잘라 7:5, 깃발은 화면 초록과의 거리로 땄다
- docs/GAME_CONCEPT.md — 인도관, 아홉 관 완성

## 2026-09-28 · claude · 박물관 중국관 — 태화전 격선문 벽·황룡 깃발·구룡벽·반룡 천화
- data/group.json — `museum.rooms.china = ["wall", "banner", "mural", "ceil"]`. 그림 저장소 `img/ui/museum_china_*.webp` 넷을 올렸다
- 벽은 띠마다 네 칸(626px 둘)이 떨어져 그대로 이어졌다. 천장은 주홍 들보가 네 변에 통째로 있어 네 귀 금 연꽃 가운데에서 가운데로(1035×1022) 한 칸으로. 벽화는 양옆을 잘라 7:5, 깃발은 화면 초록과의 거리로 땄다
- docs/GAME_CONCEPT.md — 중국관

## 2026-09-28 · claude · 박물관 북유럽관 — 방패 걸린 발할라 벽·까마귀 깃발·이그드라실 감실·방패 지붕
- data/group.json — `museum.rooms.norse = ["wall", "banner", "mural", "ceil"]`. 그림 저장소 `img/ui/museum_norse_*.webp` 넷을 올렸다
- 벽: 3:2 양끝에 매듭 기둥이 통째로 있어 이으면 기둥 둘이 붙었다. 양끝 기둥 가운데에서 잘라(1481×1024) 한 개로. 천장: 창 자루 서까래가 네 변에 통째로 있어 네 귀 쇠고리 가운데에서 가운데로(1083×1078) 한 칸으로. 벽화는 양옆을 잘라 7:5, 깃발은 화면 초록과의 거리로 땄다(폭 상한 1.3m 에 걸려 조금 작다)
- docs/GAME_CONCEPT.md — 북유럽관과 양끝 기둥 자르는 법

## 2026-09-28 · claude · 박물관 켈트관 — 참나무 전당 벽·수사슴 깃발·고인돌 감실·참나무 우물천장
- data/group.json — `museum.rooms.celtic = ["wall", "banner", "mural", "ceil"]`. 그림 저장소 `img/ui/museum_celtic_*.webp` 넷을 올렸다
- 벽은 띠마다 네 칸이 떨어져 그대로 이어졌다. 천장은 네 변에 들보가 통째로 있어 겹들보가 되던 것을 네 귀 청동 장식 가운데에서 가운데로(1126×1088) 잘라 한 칸으로. 벽화는 양옆을 잘라 7:5, 깃발은 화면 초록과의 거리로 땄다
- museum.html — 깃발 그림은 폭을 1.3m 까지로. 켈트 깃발은 멧돼지 머리 봉이 천보다 넓어(가로:세로 0.6) 높이 2.6m 면 폭이 1.55m 로 액자 사이를 넘쳤다. 넘으면 비율대로 줄이고 윗단은 제자리
- docs/GAME_CONCEPT.md — 켈트관, 깃발 폭 상한

## 2026-09-28 · claude · 박물관 일본관 — 금박 후스마 벽·학 노보리·도코노마·모란 격천장
- data/group.json — `museum.rooms.japan = ["wall", "banner", "mural", "ceil"]`. 그림 저장소 `img/ui/museum_japan_*.webp` 넷을 올렸다
- 벽은 띠마다 네 칸이 딱 떨어져 그대로 이어졌다. 천장은 들보 바깥에 옆 칸 조각이 붙어 있어 네 귀 금장식 가운데에서 가운데로(1023×998) 잘라 한 칸으로. 벽화는 아래 다다미를 잘라 7:5, 깃발은 화면 초록과의 거리로 땄다
- docs/GAME_CONCEPT.md — 일본관

## 2026-09-28 · claude · 박물관 그리스관 — 채색 대리석 벽·보라 깃발·니케 감실·대리석 우물천장
- data/group.json — `museum.rooms.greek = ["wall", "banner", "mural", "ceil"]`. 그림 저장소 `img/ui/museum_greek_*.webp` 넷을 올렸다
- 벽: 3:2 에 프리즈가 4.8번 되풀이라 안 이어져, 띠마다(프리즈 321·달걀 40·번개 120.5·구슬 20px) 되풀이 몇 번치로 끊어 1284px 한 폭에 맞췄다. 마름돌 줄은 한 줄씩 줄눈에서 줄눈까지 잘라 맞추고, 그러면 모든 줄의 줄눈이 이음새에 한 줄로 서서 줄마다 옆으로 다르게 밀었다
- 천장은 그대로 이어졌고(가장자리 번개무늬가 반쪽씩), 벽화는 아래 바닥을 잘라 7:5, 깃발은 화면 초록과의 거리로 땄다
- docs/GAME_CONCEPT.md — 그리스관과 마름돌 줄 맞추는 법

## 2026-09-28 · claude · 박물관 이집트관 — 사암 신전 벽·스카라브 깃발·이시스 탑문·별하늘 천장
- data/group.json — `museum.rooms.egypt = ["wall", "banner", "mural", "ceil"]`. 그림 저장소 `img/ui/museum_egypt_*.webp` 넷을 올렸다
- 벽: 모든 띠가 네 번·여섯 번 되풀이라 그대로 이어져 손대지 않았다(프롬프트에 "모든 띠 같은 폭, 네 번"을 넣은 덕). 천장: 가장자리 색 벽돌 띠가 통째로 있어 띠 가운데에서 가운데로 잘라 한 칸으로(1154×1145 → 1024²). 벽화: 3:2 를 양옆을 잘라 7:5. 깃발: 화면 초록과의 거리로 땄다
- docs/GAME_CONCEPT.md — 이집트관

## 2026-09-28 · claude · 박물관 한국관 — 꽃담·청룡 깃발·일월오봉도·우물반자
- data/group.json — `museum.rooms.korea = ["wall", "banner", "mural", "ceil"]`. 그림 저장소 `img/ui/museum_korea_*.webp` 넷을 올렸다
- 벽: 받은 그림이 가로로 안 이어져(띠마다 되풀이 폭이 다르다) 띠별로 되풀이 몇 번치로 끊어 한 폭(1083px, 귀갑 네 번)에 맞췄다. 지붕 기와는 실내라 뺐다
- 깃발: 초록을 화면 초록과의 거리로 따서 진짜 녹색(끈·구름)이 살았다. 벽화: 아래를 남기고 위를 잘라 7:5 — 가운데 감실이 3.2m 까지 와서 액자가 들어간다. 천장: 들보를 두 번 담고 있어 들보 가운데에서 가운데로 한 칸(1039px)을 잘랐다
- docs/GAME_CONCEPT.md — 한국관과 그림 다듬는 법

## 2026-09-28 · claude · 박물관 개방 무기 진열장 메모
- docs/GAME_CONCEPT.md — 나중 목록의 개방컷에 박물관 진열장 안(액자 앞 낮은 유리장, 개방 전 봉인 천, 무기만 그린 그림 필요)을 적었다. 코드는 아직

## 2026-09-28 · claude · 박물관 — 폰에서 액자 누르기가 왼쪽 위에서만 되던 것
- museum.html — 액자 고르기에 렌더 픽셀 좌표를 넘겼는데 `scene.pick` 은 CSS 픽셀을 받아 안에서 해상도 배율로 한 번 더 나눈다. 폰(배율 1.6)에서는 탭이 2.5배 바깥으로 가서 왼쪽 위만 먹었다(한 번 탭 자세히도 같았다). CSS 픽셀로 넘긴다
- tests/browser-harness.cjs — `open(…, { dpr })` 로 화면 밀도를 줄 수 있게
- tests/museum-screen.cjs — 폰 검사를 화면 밀도 3 으로. 고치기 전 코드에서 두 번 탭 검사가 실패하는 것을 확인했다

## 2026-09-28 · claude · 박물관 — 두 번 눌러 액자 앞으로
- museum.html — 액자를 두 번 누르면(폰 두 번 탭, PC 두 번 클릭) 그 앞 2.3m 로 미끄러져 가서 액자를 본다. 다른 방 액자면 이 방 문 → 그 방 문 → 액자로. 걷기·돌기·끌기가 들어오면 멈춘다. 한 번 누르기는 두 번째를 0.32초 기다렸다 자세히를 연다. 고를 때 벽도 가림막으로 넣어 벽 너머 액자가 안 잡힌다. `__museum.screenOf`·`walking` 은 검사용
- lib/words.js — 도움말에 "두 번 누르면 그 앞으로"(myth32)
- tests/museum-screen.cjs — 폰에서 두 번 탭으로 그 액자 앞에 서고 자세히는 안 열림, 한 번 탭은 자세히

## 2026-09-28 · claude · 박물관 서아시아관 천장 그림
- data/group.json — `museum.rooms.westasia` 에 `ceil`. 그림 저장소 `img/ui/museum_westasia_ceil.webp`(1024², 청금석 우물 칸에 이슈타르 별, 갈매기 무늬 삼나무 들보). 가장자리 들보가 이웃 칸과 만나 겹들보가 되고 가운데 빛 줄이 그 사이를 지난다
- docs/GAME_CONCEPT.md — 천장 그림 만드는 법

## 2026-09-28 · claude · 박물관 천장을 관마다
- museum.html — 방 천장이 모두 같은 갈색이었다. 권역마다 판·들보 색과 가운데 무늬가 다른 우물천장(3.5m 한 칸, 폭 7m 에 두 칸 — 가운데 빛 줄이 이음새)을 코드가 그린다. 이집트는 푸른 바탕에 노란 별, 서아시아는 청금석에 이슈타르 별. `museum_<권>_ceil.webp` 를 적으면 그 그림으로. 그림 벽처럼 상태 색과 제 빛을 탄다
- tests/data.cjs·tests/museum-grow.cjs — ceil 칸. docs/GAME_CONCEPT.md — 천장 줄

## 2026-09-28 · claude · 박물관 서아시아관 — 청금석 벽·깃발·이슈타르 문 벽화
- museum.html — 관 그림에 끝 벽 벽화(`mural`)를 더했다. 벽 그림은 한 장이 벽 높이(5m)이고 가로로 이어 붙는다. 깃발 그림은 투명 배경이라 받으면 제 비율로 폭을 넓힌다. 그림 벽·벽화는 제 빛을 조금 섞어(`wallE`) 따뜻한 빛에 청금석이 잿빛으로 죽지 않게
- data/group.json — `museum.rooms.westasia = ["wall", "banner", "mural"]`. 그림 저장소 `img/ui/museum_westasia_wall·banner·mural.webp` 를 올렸다(벽은 로제트 띠를 한 줄만 남겨 1:2 로, 깃발은 초록 배경을 따서, 벽화는 7:5 로)
- tests/museum-grow.cjs·tests/data.cjs — 벽화 칸. docs/GAME_CONCEPT.md — 관 그림 규칙과 만드는 법

## 2026-09-28 · claude · 박물관 깃발을 권역마다 다르게
- museum.html — 코드가 그리는 깃발이 모든 방에서 서아시아식(붉은 천·금 테)이었다. 권역마다 천 색·테·문장을 따로(북유럽 은 매듭, 그리스 번개무늬, 한국 오방색 띠, 중국 황금 천, 일본 쪽빛 문장, 인도 연꽃, 이집트 줄무늬와 해 원반, 서아시아 날개 달린 해, 켈트 소용돌이). 표에 없는 새 권은 제 색을 어둡게 한 천에 둥근 문장
- docs/GAME_CONCEPT.md — 권역 깃발 줄

## 2026-09-28 · claude · 박물관이 권·카드가 늘어도 서게, 관 그림 자리
- museum.html — 홀 반지름을 신화권 수에서 잡는다(아홉까지 14m 그대로, 열다섯이면 22m). 문 사이가 좁아져 방이 겹치지 않게. 방 길이는 전처럼 무기 수에서. 권마다 벽·깃발 그림, 공통 바닥 그림을 그림 저장소 `img/ui/museum_*` 에서 받아 바꿔 끼우고, 못 받거나 안 적힌 권은 코드가 그린 그대로. `__museum.plan()` 으로 치수·바꾼 수를 본다
- data/group.json — `museum: {floor, rooms}` 칸. 지금은 비어 있다
- tests/museum-grow.cjs — 새 검사. 페이지 안에서 자료를 열다섯 권·서아시아 쉰다섯 점으로 부풀려 겹침·걷기·그림 바꿔 끼우기(받은 것·404)를 본다
- tests/data.cjs — museum 칸 모양. AGENTS.md·docs/GAME_CONCEPT.md — 늘리기와 관 그림 규칙

## 2026-09-28 · claude · 박물관을 궁전 전시실처럼 밝고 선명하게
- museum.html — 참고 그림처럼 밝고 선명하게. 빛·노출을 올린 따뜻한 색, 금맥 검은 대리석 거울 바닥(반사 흐림 줄임), 방과 홀에 화로와 흔들리는 불빛, 액자 사이 붉은 깃발, sharpen, 해상도 상한 올림, 원본 그림을 5.5m 안으로. 스포트라이트는 지금 방 액자만 비춰 홀 바닥의 갈색 쐐기를 없앴다
- docs/GAME_CONCEPT.md — 박물관 모습 줄 갱신

## 2026-09-28 · claude · 도감 박물관 단추를 검색줄로
- dex.html — 박물관 단추를 목록 줄에서 검색줄(조건 초기화 옆)로 옮겼다. 좁은 화면에선 목록 줄이 네 가지로 붐벼 글자가 세로로 꺾였다. 목록 줄은 줄바꿈되고 단추 글자는 안 꺾인다. 480px 아래에선 검색칸이 한 줄, 단추 둘이 그 아래

## 2026-09-28 · claude · 박물관을 Babylon.js 로 옮긴다 — 빛 번짐·스포트라이트·대리석
- museum.html — 3D 를 three.js 에서 Babylon.js 9 로. 빛 번짐·ACES 톤·가장자리 그늘(저주엔 색 번짐·입자감), 액자 둘레만 빛나는 빛 테, 가까운 액자 넷을 따라가는 스포트라이트,
  대리석 바닥·굽도리·금 걸이 띠·천장 빛 줄·홀 기둥, 입자 먼지(기본 떠돎·각성 떠오름·저주 가라앉음). 그림은 제 빛으로 — 색 조명에 물들지 않게. 걷기·명판·자세히·상태 셋은 그대로
- tests/browser-harness.cjs — babylonjs 를 node_modules 에서. AGENTS.md · docs/GAME_CONCEPT.md — 설명

## 2026-09-28 · claude · 3D 박물관 — 도감의 그림을 걸어 다니며 본다
- museum.html — 새 화면. 가운데 둥근 홀에서 신화권 아홉 전시실이 뻗고, 무기마다 액자 하나(명판·뒤 빛). WASD·방향키·Q·E·끌기, 폰은 손잡이. 전시실 바로 가기.
  가까이 선 액자는 원본으로, 아래 명판에 주인·전설. 누르면 자세히(큰 그림·기술·도감으로). 상태 기본·각성·저주 — 그림과 함께 벽·안개·테두리·뒤 빛·먼지가 바뀐다(각성 금빛, 저주 핏빛 안개와 깜박임). 없는 상태 그림은 기본 그림을 그 빛으로 물들인다
- dex.html — 목록에 "박물관" 단추. `dex.html?card=<이름>` 이면 그 무기 상세로 바로
- lib/words.js — 박물관 문구. 캐시 번호 올림
- tests/museum-screen.cjs — 액자 수·전시실·걷기·바로 가기·명판·자세히·상태 셋·폰 손잡이·도감 잇기. tests/browser-harness.cjs — three 를 node_modules 에서
- AGENTS.md · docs/GAME_CONCEPT.md — 검사 목록과 박물관 설명

## 2026-09-28 · claude · 오토 배틀 무기 정보 보기
- auto.html — 판·벤치의 내 무기를 누르면(고르기와 함께) 정보가 뜬다: 별만큼 오른 체력·공격·공격 간격, 사거리, 기술, 저주, 신화권·종류 시너지(지금 판에서 몇 장인지), 원래 주인·전설. 팔기 단추도 그 안에.
  상대 판·로비에서 본 남의 판·상점 그림·결과 화면의 두 판도 누르면 같은 정보(그 사람 판 기준 시너지)
- lib/words.js — 문구. 캐시 번호 올림
- tests/auto-screen.cjs — 내 무기·상대 무기·상점 정보

## 2026-09-28 · claude · 오토 배틀을 여섯이 하는 판으로 (TFT 식)
- lib/auto.js — 나 + 맞수 다섯(전설의 대장장이, 버릇 fast·econ·reroll). 체력 100, 마지막 하나가 남을 때까지(1~6등), 라운드 제한 없음.
  레벨·경험치(라운드 2, 4금에 4, 레벨 1~9 = 판 위 수), 레벨별 상점 확률, 이자 최대 5, 연승·연패 금. 수호자 라운드(1~3, 9·15·21…)는 모두가 같은 판과, 이기면 금.
  맞대결은 섞어서 둘씩, 홀수면 유령. 지면 라운드 기본(뒤로 갈수록 큼) + 살아남은 상대 수. 판의 세 권 무기를 여섯이 나눠 쓰는 더미(값마다 22·17·13·10·8장).
  판 세 줄 × 네 칸, 벤치 아홉. 근접은 가장 앞줄, 중거리는 바로 뒤까지. 옛 14라운드 버그는 라운드 제한과 함께 사라졌다
- auto.html — 로비(여섯의 체력·레벨·연승·순위, 누르면 그 판과 시너지를 본다), 레벨 업 단추와 경험치 막대, 상대 이름·유령·수호자, 상점에 남은 장수,
  결과에 다른 짝들, 끝에 순위. 판 열두 칸·벤치 아홉 배치(휴대폰 3열 로비·5열 벤치). 저장 열쇠 `myth_auto_v2` — 옛 판은 새 판으로
- lib/words.js — 로비·레벨·맞수 이름·수호자·유령 문구. 캐시 번호 올림
- tests/auto-sim.cjs — 새 규칙 249가지(레벨·더미 장수 보존·짝·유령·수호자·탈락·순위·여섯이 끝까지). 보고는 여섯 중 순위·판 길이·시너지
- tests/auto-screen.cjs — 로비 여섯·레벨 업·살펴보기·열두 칸
- docs/GAME_CONCEPT.md — 규칙과 굴려 본 것을 새로, 나중 작업 목록 갱신

## 2026-09-27 · claude · 오토 배틀 싸움 다시 보기
- auto.html — 싸우기를 누르면 판 위에서 싸움이 돈다: 체력·보호막 막대가 줄고, 맞은 칸은 붉게 번쩍이며 흔들리고 피해 숫자가 떠오른다(치명타 금색·도트 분홍·회복 초록·보호막 파랑). 친 칸은 한 걸음 나서고, 기술은 금 테두리에 기술 이름, 저주 발현은 저주 그림으로 바뀌며 심홍 빛, 되살아남은 흰 빛, 멈춤은 ✶. 2배속(이 브라우저에 남는다)·건너뛰기·다시 보기. 도는 동안은 결과·기록을 숨긴다. 새로고침으로 다시 온 판이나 움직임 줄이기 설정이면 끝난 판을 바로 보인다
- lib/auto.js — `replayAt(result, t)`: 기록을 t 까지 접어 그 순간의 체력·보호막·쓰러짐·저주·멈춤과 방금 일어난 일을 준다. 결과에 시작 보호막 `sh0`. 싸움 규칙·결과는 그대로
- lib/words.js — 다시 보기 문구, 빠져 있던 기록 줄 영생(`regen`)·되돌림(`thorns`). 캐시 번호 올림
- tests/auto-sim.cjs — 다시 보기를 끝까지 접으면 결과와 같다, 처음엔 모두 온전, 중간도 판 안. tests/auto-screen.cjs — 도는 동안 체력이 준다·2배속 저장·건너뛰기·다시 보기
- docs/GAME_CONCEPT.md — 오토 배틀 나중 작업 목록(14라운드 버그 · 종류 2단 · 체력 압박 · 한국 창 · 편의)

## 2026-09-27 · claude · 프롬프트 생성기 "스킨 있는 무기만"
- prompt.html — 무기 고르기 아래 체크 칸. 켜면 지역은 스킨 있는 무기가 있는 곳만(스킨 수), 무기 목록엔 스킨 이름이 붙고, 고르면 출력이 스킨으로 바뀐다. 켤 때 고른 무기에 스킨이 없으면 비운다. 켠 상태는 저장된다
- lib/words.js — 문구. 캐시 번호 올림
- tests/prompt-screen.cjs — 스킨만 보기: 지역·무기 거르기, 출력이 스킨, 파일 이름, 끄면 전부

## 2026-09-27 · claude · 도감에서 스킨 있는 무기만 거르기
- dex.html — 거르기에 "스킨" 칸: 있든 없든 · 스킨 있는 것(카드 자료) · 스킨 그림까지 있는 것. 검색이 스킨 이름(프림 블레이드, 바라기…)도 찾는다. 넓은 화면 거르기 칸 여섯 줄
- lib/words.js — 문구. 캐시 번호 올림
- tests/dex-screen.cjs — 스킨 거르기 둘과 스킨 이름 검색

## 2026-09-27 · claude · 간장막야 스킨 바라기
- data/card.json — 간장막야 · 바라기(`baragi`). 눈물을 마시는 새의 쌍신검: 해바라기·달바라기 쌍검을 한 자루로 합친 별철 검, 날 둘이 한 자루에 나란히. 개인용이라 원작 이름 그대로

## 2026-09-27 · claude · 클라우 솔라스 스킨 프림 블레이드
- data/card.json — 클라우 솔라스 · 프림 블레이드(`prim`). 드래곤 라자의 에고 소드: 흑철 날에 빛나는 흰 금속 심, 날과 한 몸인 가드, 검은 보석, 흰 가죽 손잡이. 개인용이라 원작 이름 그대로

## 2026-09-27 · claude · 프롬프트 생성기 눈색·머리색을 RGB 로 고른다
- prompt.html — 눈동자(오른쪽·오드아이)·머리색 칸을 RGB 고르개로: 색 상자, HEX 칸, R/G/B 막대와 0–255 숫자. 옛 동그라미는 아래 "빠른 선택"으로 남아 누르면 그 이름이 들어간다. 드롭다운은 뺐다
- lib/prompt-myth.js — 값이 `#rrggbb` 면 프롬프트에 코드와 영어 색 이름을 같이 넣는다(`#3A7BD5 (medium azure blue)`). 이름은 색상·명도·채도에서 만든다
- lib/words.js — 고르개 문구. 캐시 번호 올림
- tests/prompt-engine.cjs · tests/prompt-screen.cjs — hex 문장, 색 이름, HEX↔막대↔색 상자 연동, 빠른 선택

## 2026-09-27 · claude · 열셋째 신전 청금석 성문(서아시아 · 황혼), 가운데 뒤에 지구라트
- lib/workspace.css — 황혼 팔레트(청금석 남색, 금 강조, 푸른 신호), 별 뿌린 하늘, 천천히 가라앉는 금가루, 기둥 그림 `hall_lapis_col`(457×1497)과 금 부조 마스크. 어두운 신전·기둥 목록에 더함
- index.html · lib/workspace.css — 새 층 `.hall-back`: 기둥 뒤·카드 뒤 가운데에 서는 큰 건물 하나. 평소엔 숨고 lapis 에서만 지구라트 그림 `hall_lapis_back`(1412×931)이 선다. 각성엔 부조가 금으로 차오르고 저주엔 핏빛으로 깜박인다
- 그림 저장소 img/ui — 사용자가 뽑은 이슈타르 문 기둥과 지구라트, 자홍 바탕을 땄다. 마스크는 청금석 띠 안에 든 금(사자·황소·로제트)만
- lib/workspace-theme.js · lib/workspace-ui.js · lib/words.js — 테마 열쇠 `lapis`, 문장(계단 탑·별), 이름표. data/group.json 신전 lapis → 서아시아
- tests/workspace-theme.cjs — 테마 열셋. 캐시 번호 올림
- docs/GAME_CONCEPT.md — 서아시아 신전 기록

## 2026-09-27 · claude · 아홉째 신화권 서아시아(메소포타미아·레반트·페르시아), 무기 열다섯
- data/card.json · data/skill.json — 서아시아 열다섯, 종류마다 셋, 금액대마다 셋. 새 기술 열다섯(효과는 있는 것만)
- data/synergy.json · lib/auto.js — 눈에는 눈(`thorns`): 맞은 피해의 15% / 30% 를 때린 쪽에 되돌린다. 되돌림은 다시 안 돌아온다. 기록에 `thorns`
- data/wielder.json · data/draft.json — 주인 열여섯, 인연 여덟(악연 하나), 천둥의 형제에 아다드의 번개·바알의 쌍곤봉
- data/group.json — 이름표·색(청금석 #4a57b8), 이집트 다음 차례
- lib/prompt-spec.js · lib/words.js — 서아시아 옷 언어와 얼굴 계통(Middle Eastern), 집 문구. 캐시 번호 올림
- tests/auto-sim.cjs — 눈에는 눈 검사
- docs/GAME_CONCEPT.md · README.md · PROMPT_IMAGE_WORKFLOW.md · .claude/skills/upload-art/SKILL.md — 135장

## 2026-09-26 · claude · 열두째 신전 나일 열주(이집트 · 황혼), 헌원검 집행의 대검 그림
- lib/workspace.css — 황혼 팔레트(보랏빛 밤, 금 강조, 청록 신호), 별 뿌린 하늘, 비스듬히 흐르는 금빛 별똥, 기둥 그림 `hall_nile_col`(532×1504)과 금 상감 마스크. 어두운 신전·기둥 목록에 더함
- 그림 저장소 img/ui — 사용자가 뽑은 파피루스 기둥, 자홍 바탕을 땄다. 상형 문양과 사암이 거의 같은 색이라 마스크는 가운데 판·날개 해 안의 밝은 금만
- lib/workspace-theme.js · lib/workspace-ui.js · lib/words.js — 테마 열쇠 `nile`, 문장(피라미드·해·강물), 이름표. data/group.json 신전 nile → 이집트
- 그림 저장소 img — 헌원검 `judge` 스킨 기본·각성·저주 셋
- tests/workspace-theme.cjs — 테마 열둘. 캐시 번호 올림

## 2026-09-26 · claude · 여덟째 신화권 이집트, 무기 열다섯
- data/card.json · data/skill.json — 이집트 열다섯, 종류마다 셋, 금액대마다 셋. 새 기술 열다섯(효과는 있는 것만)
- data/synergy.json · lib/auto.js — 영생(`regen`): 박자마다 최대 체력 2.5% / 4.5% 회복, 저주 중엔 없다. 기록에 `regen`
- auto.html — 시너지 설명의 % 를 소수 한 자리까지(2.5%)
- data/wielder.json · data/draft.json — 주인 열다섯, 인연 여덟(악연 둘), 활의 명수에 아멘호테프의 활
- data/group.json — 이름표·색(홍옥수 주황 #e07b39), 인도 다음 차례
- lib/prompt-spec.js · lib/words.js — 이집트 옷 언어와 얼굴 계통, 집 문구. 캐시 번호 올림
- tests/auto-sim.cjs — 영생 검사(둘이면 회복, 저주 중·하나일 땐 없음)
- docs/GAME_CONCEPT.md · README.md · PROMPT_IMAGE_WORKFLOW.md · .claude/skills/upload-art/SKILL.md — 120장

## 2026-09-26 · claude · 그림 검수에 손 보기를 넣음
- .claude/skills/upload-art/SKILL.md — 손가락이 이상한 그림이 여럿 그대로 올라갔다. 올리기 전에 장마다 손(손가락 수·녹은 마디·물건과 섞임)을 보고, 틀리면 어느 장인지 짚는다

## 2026-09-24 · claude · 열한째 신전 단청 전각(한국 · 달밤)
- lib/workspace.css — 달밤 팔레트(남빛 바탕, 뇌록 강조, 주홍 신호), 별 뿌린 밤하늘, 오르는 연등, 기둥 그림 `hall_dancheong_col`(452×1497)과 금 상감 마스크. 어두운 신전·기둥 목록에 더함
- 그림 저장소 img/ui — 사용자가 뽑은 기둥. 단청의 초록이 뚫리지 않게 이번만 자홍 바탕으로 받아 땄다. 마스크는 금 메달리온과 금 띠, 주춧돌은 뺐다
- lib/workspace-theme.js · lib/workspace-ui.js · lib/words.js — 테마 열쇠 `dancheong`, 문장(기와 지붕 아래 두 기둥과 달), 이름표
- data/group.json — 신전 dancheong → 한국
- tests/workspace-theme.cjs — 테마 열하나. 캐시 번호 올림

## 2026-09-24 · claude · 동아시아를 한국·중국·일본 셋으로, 새 무기 서른
- data/card.json — `east` 를 `korea`(일곱) · `china`(여섯) · `japan`(둘)로 옮기고 새 서른(한국 8 · 중국 9 · 일본 13)으로 권마다 열다섯, 금액대마다 셋. 헌원검은 5금으로(중국 4금이 넷이었다). 한국 무기의 `ethnicity` 는 지웠다
- data/skill.json — 새 기술 서른(효과는 있는 것만), 천명 +25% → +30%
- data/synergy.json · lib/auto.js — 한국 호국(`guard`, 받는 피해 −15% / −30%), 일본 일섬(`critChance`, 평타 20% / 40% 두 배), 중국은 기 그대로
- lib/auto.js · auto.html — 옛 판의 `east` 는 한국·중국·일본으로 받는다(`liveMyths`). 신화권 고르개도 그것으로
- data/wielder.json · data/draft.json — 주인 스물일곱, 인연 열다섯(세종의 발명·서유기·삼황·삼종신기·요술 방망이·동방의 명궁 등, 악연 둘), 무라마사는 저주받은 검에도
- data/group.json — 이름표·색(한국 청록 · 중국 주홍 그대로 · 일본 벚꽃 분홍), 신전 blossom → 일본 · ember → 중국
- lib/prompt-spec.js — 옷 언어와 얼굴 계통 자동값을 셋으로
- lib/words.js · dex.html — 문구, 도감 옛 거르개 `east` 는 거르지 않는다. 캐시 번호 올림
- tests/auto-sim.cjs · tests/hall-screen.cjs — 호국·일섬·옛 판 검사. 신전 검사의 "그림 없는 무기"는 자료에서 찾는다(천부인에 그림이 생겼다)
- docs/GAME_CONCEPT.md · README.md · PROMPT_IMAGE_WORKFLOW.md · .claude/skills/upload-art/SKILL.md — 셋 떼기 기록, 105장

## 2026-09-24 · claude · 그림 검수에서 "무기 안 보임"을 흠으로 잡지 않게
- .claude/skills/upload-art/SKILL.md — 인물이 곧 무기라 손에 무기가 없는 게 규칙대로다. 없다고 짚지 말고, 든 무기가 생겼을 때만 흠으로 본다

## 2026-09-23 · gpt · 이미지 파일명 무기 이름 공백은 밑줄로

- IMAGE_RULES.md · PROMPT_IMAGE_WORKFLOW.md — 이미지 생성 후 파일명에 들어가는 무기 이름의 공백을 모든 출력에서 반드시 밑줄로 치환하도록 명시

## 2026-09-23 · gpt · A/B 보정에서 외모·체형 옵션 수정 허용

- PROMPT_IMAGE_WORKFLOW.md — B안은 A안의 카메라 구도를 유지하면서 외모·체형을 생성기 선택 옵션으로 먼저 수정하고, 선택지가 없거나 부족한 경우에만 텍스트를 보충하도록 명시

## 2026-09-23 · claude · 드래프트 카드의 신화권 색 줄 정렬

- lib/workspace.css — 드래프트 카드(`.df-card`)와 던전 고르기 칸(`.rn-pick .cell`)을 세로 flex 로, 내용을 위로 붙인다. 버튼은 격자 칸 높이만큼 늘어나면 내용을 가운데로 모아서, 설명 줄 수가 다른 카드끼리 그림과 색 줄이 최대 16px 어긋났다(휴대폰). 주인 카드의 이름 칸은 높이를 박고 두 줄까지(넓으면 96px, 휴대폰 72px). 캐시 번호 myth21

## 2026-09-23 · claude · 전설의 무기 후보 목록

- docs/reference/legendary-weapons.md(새) — 나무위키 「전설의 무기」(2026-08-25 판)를 사용자가 붙여 준 본문으로 추렸다. 권별 표(이름·출전·주인·한 줄·카드 여부), 우리 카드와 닿는 짚을 점(브류나크 이름의 출처, 하르페는 곡검, 프라가라흐의 주인 등), 한국 떼기 후보, 쓰지 않는 성물. 원문 문장은 옮기지 않고 출처·라이선스를 적었다
- docs/GAME_CONCEPT.md — "다음 권"에서 이 목록을 가리킨다

## 2026-09-23 · claude · 생성기 무기 고르기를 지역과 이름으로

- prompt.html — 무기 고르개 하나(신화권 묶음)를 둘로: 지역(`#pm-myth`, "켈트 · 그림 0/15"처럼 그 권의 그림 수)과 이름(`#pm-card`, 그 권의 무기만, 그림이 없으면 "그림 없음"). 지역을 바꾸면 무기 칸이 빈다. 고른 지역도 저장(`__myth`). 넓으면 나란히, 좁은 휴대폰은 위아래
- lib/words.js — 지역 낱말
- tests/prompt-screen.cjs — 지역마다 그 권의 무기만·다 돌면 전부·지역 저장·바꾸면 빔

## 2026-09-23 · claude · 안개의 선돌 기둥

- lib/workspace.css — 켈트 신전 기둥을 빌린 발할라 것에서 제 그림으로(`hall_stone_col`·`hall_stone_runes`, 613×1394). 그림 저장소 `img/ui/` 에 올렸다 — 초록을 따고, 오검 한 줄·삼중 나선·갓의 매듭을 금 상감 마스크로(덮는 넓이 3.7%)

## 2026-09-23 · claude · 열 번째 신전 "안개의 선돌"(켈트) · 신전마다 모시기

- lib/workspace.css · lib/workspace-theme.js · lib/workspace-ui.js · lib/words.js — 테마 `stone` 안개의 선돌(켈트 · 안개): 팔레트(AA 여섯 쌍 통과), 바닥 안개 배경, 옆으로 흐르는 안개 자락, 선돌 문장. 기둥은 그림이 오기 전까지 발할라의 룬 돌기둥을 빌린다 — 오면 `[data-theme="stone"] .hall-col` 한 줄만 `hall_stone_*` 로
- data/group.json — `temple`: 신전(테마) → 신화권. 만신전은 null(전부)
- lib/img.js — 신전 모시기를 신전마다(`myth_hall_v1` = {테마: [이름…]}), 처음 판(배열)은 만신전 몫으로. 캐시 번호 myth5
- index.html — 지금 테마의 신전에 모신 무기를, 비었으면 그 신전의 신화권 그림에서 무작위로(여덟이 안 되면 다른 권으로 채움). 테마를 바꾸면 바로 다시 고른다
- dex.html — 단추·개수·비우기에 신전 이름("발할라의 밤에 모신다"), 테마를 바꾸면 그 신전 몫으로 다시 읽는다
- tests/hall-screen.cjs — 신전별 신화권·신전마다 따로·옛 저장. tests/theme-screen.cjs · tests/workspace-theme.cjs — 테마 수를 박지 않는다

## 2026-09-23 · claude · 신전에 모실 무기를 도감에서

- lib/img.js — 신전 고르기(`myth_hall_v1`, 열둘까지): `hallPicks`·`setHallPicks`·`toggleHall`·`hallShotsOf`(입은 스킨이면 스킨의 기본·각성·저주). 캐시 번호 myth4
- dex.html — 상세에 "신전에 모신다/내린다"(찼으면 막힘)와 개수, 목록에 신전 표시와 "신전 n / 12 · 신전 비우기"
- index.html — 신전 홀이 도감에서 모신 무기를 그 차례로 돌린다. 비어 있으면 그림 있는 무기 중에서 **매번 무작위로** 열둘(전에는 늘 card.json 앞의 열둘). 썸네일이 아직 없으면 원본으로 한 번 더(막 올린 그림이 이름표로 뜨던 것). "신전에 모실 무기는 도감에서 고른다" 길
- lib/workspace.css — 그 길의 모양. 좁은 휴대폰에서 메인 태그가 상자 밖으로 삐져나오던 것(켈트를 더하며 길어졌다)을 줄바꿈으로
- lib/words.js — 신전 낱말
- tests/hall-screen.cjs(새) — 무작위 열둘·모시기·목록 표시·메인 차례·이름표·스킨·열둘 상한·비우기

## 2026-09-23 · claude · 원작 없는 스킨을 검토안에

- docs/GAME_CONCEPT.md — "아직 시험할 것"에 원작 없는 스킨(신전·계절·다른 전승) 한 칸

## 2026-09-23 · claude · 올리기 도구가 스킨 등록을 못 알아보던 것

- tools/upload-art.py — 자동 등록을 기다릴 때 칸 꼴(base·awaken·casual…)을 따지던 것을 "올린 파일 이름이 img.json 에 다 적혔나"로. 티르핑 서리 스킨은 등록됐는데 도구가 3분 뒤 실패라고 했다

## 2026-09-23 · claude · 책은 이형으로

- docs/GAME_CONCEPT.md — "다음 권"에 책 규칙: 이형·지원 기술, 고르는 차례, 경전과 신화 무기가 나오는 작품(삼국지연의·오디세이아 등)은 빼기, 권마다 한두 권, 그림은 문양으로만
- IMAGE_RULES.md — 글자 없음 규칙을 책 카드까지 넓히고, 훈민정음의 낱자 문양만 예외

## 2026-09-23 · claude · 한국 떼기 계획

- docs/GAME_CONCEPT.md — "다음 권"에 한국 떼기: 때(밀린 그림을 채운 뒤 새 열다섯과 한 번에), 그때까지 동아시아에 더하지 않기, 한국·중국·일본 각 열다섯 후보, 떼면서 고칠 자리, 훈민정음 메모(낱자 문양만 글자 규칙 예외)

## 2026-09-23 · claude · 권마다 열다섯 · 판의 신화권 둘

- data/card.json — 북유럽·그리스·인도·켈트에 다섯씩 스물(글레이프니르·울르의 활·흐룽니르의 숫돌·프레이의 검·걀라르호른 / 에로스의 활·하데스의 투구·크로노스의 낫·아레스의 창·오디세우스의 활 / 카마의 활·판차잔야·카우모다키·비자야·바사비 샥티 / 누아다의 은팔·게이 데르그·다그다의 곤봉·론고미니아드·프라가라흐). 일흔다섯, 권마다 열다섯
- data/skill.json · data/wielder.json · data/draft.json — 기술 스물, 주인 열여섯, 인연 열다섯(악연 넷), 원탁에 론고미니아드
- lib/auto.js — `MYTHS_PER_GAME` 3 → 2. 75장에서 셋은 한 판 45장(완주 53%), 둘은 30장(완주 65%, 3금 3성까지 상점 51 → 34번). auto.js 캐시 번호 4
- lib/words.js · auto.html — 신화권 줄 문구가 권 수를 표에서 받는다(`{all}권 중 {n}권`)
- tests/auto-sim.cjs · tests/auto-screen.cjs — 권 수를 박지 않는다
- README.md · docs/GAME_CONCEPT.md · .claude/skills/upload-art/SKILL.md — 일흔다섯, 판의 신화권 둘과 잰 값, "다음 권" 묶음 계획

## 2026-09-23 · claude · 판의 신화권 · 한국 무기 다섯

- lib/auto.js — 판마다 다섯 권 중 셋만(`MYTHS_PER_GAME`·`st.myths`·`inPlay`). 상점과 상대가 그 셋에서만 나온다. `newGame(data, seed, {myths})`, 첫 라운드 빈손이면 `setMyths`. 옛 판(myths 없음)은 전부
- auto.html — "이번 판의 신화권" 줄: 켜진 셋, 첫 라운드 빈손이면 골라 "이 셋으로", 사면 잠긴다. auto.js 캐시 번호 3
- data/card.json — 한국 무기 다섯(도깨비 방망이·만파식적·칠지도·이순신의 활·천부인)을 동아시아에. 한국 무기 일곱에 `ethnicity: "Korean"`
- data/skill.json · data/wielder.json · data/draft.json — 기술 다섯, 주인 다섯(도깨비·신문왕·근초고왕·이순신·환웅), 인연 셋
- lib/prompt-myth.js — 얼굴 계통 자동값을 카드의 `ethnicity` 가 먼저 정한다. 캐시 번호 4
- lib/words.js · README.md · docs/GAME_CONCEPT.md · .claude/skills/upload-art/SKILL.md — 신화권 줄 낱말, 무기 수를 박지 않는 문구, "판의 신화권" 칸과 잰 값
- tests/auto-sim.cjs · tests/auto-screen.cjs · tests/prompt-engine.cjs — 신화권 셋·상점·상대·바꾸기·잠김·옛 판, 화면 줄, 카드 얼굴 계통

## 2026-09-23 · claude · 켈트 열 자루

- data/card.json — 켈트 열 자루(리아 팔·페일노트·타슬럼·수켈루스의 망치·다그다의 솥·칼라드볼그·브류나크·클라우 솔라스·게이 볼그·엑스칼리버). 값·체력·공격은 같은 금액대의 기존 띠 안
- data/skill.json — 기술 열(새 효과 없이 기존 종류만)
- data/group.json — 신화권 `celtic` 켈트, 색 #4fae7e
- data/synergy.json · lib/auto.js — 켈트 시너지 투혼(`frenzy`): 잃은 체력 비율만큼 공격 +40% / +80%
- data/wielder.json — 주인 아홉. data/draft.json — 인연 일곱(악연 하나)
- lib/prompt-spec.js — 켈트 신화권 문양 문단, 얼굴 계통 자동값
- lib/words.js · README.md · docs/GAME_CONCEPT.md · .claude/skills/upload-art/SKILL.md — 마흔 → 쉰, 카탈로그 칸
- tests/auto-sim.cjs — 투혼 검사. tests/run-screen.cjs · tests/prompt-screen.cjs — 카드 수를 박지 않고 card.json 에서 센다
- 값: 오토 배틀 맡긴 손 완주 58% → 55%(상점이 묽어졌다). 드래프트·던전은 거의 그대로

## 2026-09-23 · claude · 월광 대검 스킨을 뺀다

- data/card.json — 찬드라하스의 `moonlight` 스킨을 뺐다. 곡도에 곧은 대검을 입히는 건 치장이 아니라 다른 무기다. 그림은 아직 없었다
- docs/GAME_CONCEPT.md — 스킨은 원래 무기와 형태가 맞을 때만

## 2026-09-23 · claude · 스킨의 각성·저주

- tools/register-images.py — `_f_skin_<열쇠>_awaken` · `_cursed` 를 받는다. `img.json` 의 스킨 칸이 `skin: {f: {열쇠: {base, awaken, cursed}}}` 꼴로(아직 등록된 스킨이 없어 옮길 것은 없었다)
- lib/img.js — `skinSets`. `dressOf` 가 스킨의 상태 그림을 먼저 쓰고, 없을 때만 `fx` 로 효과를 덮게 알린다. 캐시 번호 myth3
- run.html · auto.html — 효과 층은 `fx` 일 때만
- dex.html — 스킨을 보면 기본·각성·저주 단추, 크게 보기에 스킨 상태 그림 포함
- lib/prompt-spec.js · lib/prompt-myth.js · prompt.html — "스킨 상태"(기본·각성·저주). 각성·저주는 스킨 기본을 첨부하고 그 상태 문장에 스킨 묘사와 "장갑 색은 스킨 색 그대로" 한 줄. 파일 이름 `_skin_<열쇠>_awaken`
- tools/upload-art.py — 칸 `skin_<열쇠>_awaken` · `_cursed`, 스킨 기본과 구도 대조, 스킨 묘사 출력
- tests/skin-screen.cjs · tests/prompt-engine.cjs · tests/data.cjs — 스킨 각성 그림은 효과 없이, 없는 저주는 효과로. 스킨 상태 문장·파일 이름·칸 꼴
- IMAGE_RULES.md · PROMPT_IMAGE_WORKFLOW.md · .claude/skills/upload-art/SKILL.md · docs/GAME_CONCEPT.md — 스킨 각성·저주

## 2026-09-23 · claude · 스킨 둘 더

- data/card.json — 헌원검 · 집행의 대검(`judge`), 찬드라하스 · 월광 대검(`moonlight`). 서리 룬검과 함께 첫 셋
- docs/GAME_CONCEPT.md — 첫 스킨 목록

## 2026-09-23 · claude · 스킨

- data/card.json — 카드에 `skins: [{key, name, look}]` 자리. 첫 스킨 티르핑 · 서리 룬검(`frost`)
- tools/register-images.py — `_f_skin_<열쇠>.webp` 를 `img.json` 의 `skin: {f: {열쇠: 파일}}` 로. card.json 에 없는 열쇠는 안 받는다. `--prune` 도 스킨을 본다
- lib/img.js — `skinFiles`·`skinPick`·`setSkinPick`·`dressOf`. 고른 스킨은 `myth_skin_v1`(카드 → 열쇠). 캐시 번호 myth2
- dex.html — 상세에 스킨 칸, 크게 보기에 스킨 포함, "판에서 이 스킨으로" 입기·벗기
- run.html · auto.html · draft.html — 고른 스킨으로 그린다. 각성·저주는 스킨 그림 위에 `.skin-fx` 효과로
- lib/workspace.css — `.skin-fx` 각성(금빛 테두리·빛줄기)·저주(심홍 테두리·바랜 색). 던전 초상이 45% 로 흐리던 것 고침 — 누를 수 없는 초상이 `button:disabled` 의 투명도를 받고 있었다(던전을 만든 때부터)
- lib/prompt-spec.js · lib/prompt-myth.js · prompt.html — 출력 "스킨": 첨부 그림의 같은 구도에서 장갑만 스킨 `look` 으로, 파일 이름 `_f_skin_<열쇠>`
- tools/upload-art.py — 칸 `skin_<열쇠>=경로`, 열쇠 확인, 기본과 구도 대조
- tests/skin-screen.cjs(새) · tests/data.cjs · tests/prompt-engine.cjs — 스킨 칸·입기·던전 효과·벗기, 열쇠 꼴, 스킨 문장·파일 이름
- IMAGE_RULES.md · PROMPT_IMAGE_WORKFLOW.md · .claude/skills/upload-art/SKILL.md · docs/GAME_CONCEPT.md — 스킨 규칙. 뒷모습이어도 평상시 장면은 일상컷

## 2026-09-23 · claude · 던전 전리품과 상점

- lib/run.js — 덱이 길 내내 이어진다(`st.deck`, 싸움마다 새로 만들지 않는다). 이기면 금화와 전리품 셋 중 한 장(`takeReward`), 새 칸 상점(`buy`·`removeCard`·`shopHeal`·`purify`·`leaveShop`). 예비가 올라오면 쓰러진 무기의 카드가 빠지고 새 무기의 넉 장이 든다. 덱·금화 없이 저장된 길은 `ensure` 가 그때의 동료로 덱을 만든다
- data/run.json — 길이 아홉 칸(저주의 문 뒤 상점, 휴식은 보스 앞으로). 종류마다 전리품 카드 셋(보통 둘·희귀 하나), 기본기에 `basic` 표시. `loot`·`shop` 표. 2·3마나 기본기를 마나당 ×0.63 → ×1.35·×1.45 로 — 전엔 무슨 카드를 더해도 덱이 약해졌다. 상대 체력↑ 공격↓ 보스 폭↓(`enemyHpDiv` 5→3, `enemyAtk` 0.7→0.46, `enemyHpPerNode` 0.12→0.18, `bossHp` 1.7→1.25)
- run.html — 이긴 화면에 금화·전리품 셋, 상점 화면(카드 셋·빼기·치유·정화), 길 화면에 금화·덱 수. 카드 모양 하나(`Card`)를 손패·전리품·상점·빼기가 같이 쓴다
- lib/words.js — 전리품·상점·기록 낱말, 여덟 칸 → 아홉 칸
- lib/workspace.css — 길 아홉 칸, 금화·전리품·상점·희귀 카드 모양. 캐시 번호를 모든 화면에서 올림(css myth15, words myth9)
- tests/run-sim.cjs · tests/run-screen.cjs — 전리품·상점·덱 이어짐·예비 덱 교체·옛 저장, 균형 표는 전리품을 쓰는 손과 안 쓰는 손 둘
- docs/GAME_CONCEPT.md — 던전 칸을 새 규칙과 수치로

## 2026-09-22 · claude · PROMPT_IMAGE_WORKFLOW.md 와 CLAUDE.md

- PROMPT_IMAGE_WORKFLOW.md — 사용자가 검토해 준 작업 규칙을 이 저장소 꼴로 옮겼다. 원문은 건담 저장소(`atelier`) 앞으로 쓰여 있어 기체·파일럿·남성 의인화·`generation/` 기록 체계를 가리켰는데, 여기 없는 것은 빼고 우리 것(카드·`look`·`curse.text`·기본/각성/저주/일상 넷·`upload-art.py`·구도 대조·명암·자동 등록)으로 바꿨다. 사용자가 새로 넣은 규칙 셋 — 생성기 원문 A안 우선과 명확한 실패에만 B안, 기준컷을 검수 관문으로 삼아 각성은 힘의 발현만·저주는 오염만, 일상컷은 원본 구도에 매이지 않고 랜덤은 한 번만 — 은 그대로다
- CLAUDE.md — 새 파일. 건담 저장소처럼 먼저 읽을 셋(AGENTS·IMAGE_RULES·PROMPT_IMAGE_WORKFLOW)을 가리킨다
- AGENTS.md — 먼저 읽을 것 표에 한 줄

## 2026-09-22 · claude · 드래프트 → 던전 출정

- lib/run.js — 던전이 드래프트의 짝을 받는다. `newRun(data, seed, null, {pairs, reserve, foes, boss, rank})`. 주인이 붙으면 힘(힘·기예·신성)이 체력·위력을 ×0.8~1.17 보정, 원래 주인이면 각성 게이지가 넷 아닌 셋, 손에 익은 종류면 위력 +10%, 파티에 악연이 있으면 저주를 45%부터 묻고 거절이 안 된다. 상대는 드래프트 적 두 편의 짝이 약한 것부터 차례로, 보스는 1등 적의 최고의 짝. 드래프트 순위가 상대 체력 ×0.9/1.0/1.2. 예비: 여섯 중 안 데려간 셋이 예비고, 동료가 쓰러지면 다음 칸에서 올라온다. 드래프트 없이 오면 옛 규칙 그대로
- draft.html — 결과 화면에 "출정" 단추. 내 짝 여섯·적 짝·보스·순위를 `myth_handoff_v1` 에 놓고 던전으로 간다
- run.html — 넘겨받은 것이 있으면 짝 여섯에서 셋 고르기(전용·손에 익음 표). 동료·상대에 주인 이름, 게이지 점 수는 동료마다, 악연이면 거절 단추가 없다, 예비 목록. 한 번 쓰면 지운다
- lib/words.js — `run.sortie.*`, `run.pair.*`, `draft.sortie*`
- tests/run-sim.cjs, tests/run-screen.cjs, tests/draft-screen.cjs — 출정 경로

## 2026-09-22 · claude · 신기 드래프트 — 우리 근본을 옮김

- lib/draft.js — 새 엔진. 건담 드래프트(atelier/gundam/draft-engine.js)의 규칙을 신화 무기로: 세 편(나·적 둘)이 열두 라운드에 무기 여섯·주인 여섯을 팩(아홉 장)에서 집고, 안 집은 것은 버림패로 돌아가 다시 섞인다. 순서는 라운드마다 뱀처럼 뒤집힌다. 짝은 무기 힘 × 주인 힘 × 궁합(같은 신화권 1.0/0.8, 손에 익은 종류 +0.1, 원래 주인 ×1.35) — 여섯×여섯은 720가지라 다 세어 최고 배정을 찾는다. 결속(같은 신화권·같은 종류 n), 인연(전용·연대·악연, data/draft.json). 적장 셋: 신참(35% 헛발질, 인연 못 봄)·숙련(전용만 봄)·에이스(다 보고 한 장이면 터질 인연을 내다보며 보급을 물린다). 함·지휘관·정원·공개 목표·공유 팩은 옮기지 않았다
- data/wielder.json — 주인 서른여섯(힘·기예·신성, 손에 익은 종류, 한 줄). card.json 의 wielder 와 이름이 맞는다
- data/draft.json — 라운드표, 팩 장수, 결속 표, 인연 스물셋(전용 여덟, 연대 열, 악연 다섯)
- draft.html — 화면. 판 짜기(적장·보급) → 팩 아홉 장(누르면 미리보기 ±, 다시 누르면 집기) → 내 편성(짝·내역)·적 편성·지명 기록 → 결과(세 편 순위·내역·최고의 짝). 판과 전적이 브라우저에 남는다
- lib/words.js, lib/workspace-ui.js, index.html — 항해 여섯(공방·도감·오토 배틀·던전·드래프트·프롬프트), 폰에서는 글자를 줄임
- lib/workspace.css — `.df-*`
- tests/draft-sim.cjs(규칙 + 균형 표), tests/draft-screen.cjs — 새 검사. header-layout·theme-screen 은 여섯 화면
- 균형(미리보기 최고만 집는 손 200판): 신참 상대 1등 80%, 숙련·에이스 상대 1등 37~39%. 에이스가 숙련보다 조금 쉬운 게 남은 숙제

## 2026-09-22 · claude · 던전 — 로그라이크 덱빌딩 첫 판

- lib/run.js — 새 엔진. 무기 셋을 동료로 데려가 여덟 칸의 길(싸움·싸움·제단·싸움·저주의 문·휴식·싸움·보스)을 간다. 카드는 무기가 준다: 종류 공통 셋(run.json) + 고유 기술 한 장(skill.json 을 카드 꼴로 옮김) = 무기당 넷, 덱 열둘. 손패 다섯, 마나 셋. 각성은 한 싸움에서 그 무기 카드 넉 장이면 켜져 ×1.8, 제단이면 영구. 저주는 피가 35% 아래일 때 한 번 묻고(받으면 영구), 저주의 문에서도 고른다 — 세지지만 낼 때마다 피 1, 회복·보호막 없음. 상태는 통째로 JSON, 난수는 seed 하나. 세 상태가 매 판 화면에 나오게 하려고 만든 장르다(오토 배틀러에선 3성이 안 나와 각성이 안 보였다)
- data/run.json — 공통 카드 열다섯, 길, 조율 수치
- run.html — 화면. 동료 셋이 전신 그림으로 서고(각성·저주 그림으로 넘어감), 아래 손패. 상대가 둘이면 카드 → 상대 차례로 고른다. 저주 물음은 창으로. 길은 이 브라우저에 남는다
- lib/words.js — `run.*` 낱말, 항해에 던전, 집 화면 카드
- lib/workspace-ui.js, index.html — 항해 다섯(공방·도감·오토 배틀·던전·프롬프트)
- lib/workspace.css — `.rn-*`
- tests/run-sim.cjs(규칙 42 + 균형 표), tests/run-screen.cjs — 새 검사. header-layout·theme-screen 은 다섯 화면
- 균형(맡긴 손 300판): 완주 53%, 각성은 매 판, 저주는 86%가 받는다. 사람 손이면 더 쉽다. 아직 없는 것: 싸움 뒤 보상(카드·금), 상점, 둘째·셋째 층, 도감에 각성·저주 도달 기록

## 2026-09-22 · claude · 열네 라운드, 5금 30%까지 — 별을 올릴 자리를 늘림

- lib/auto.js — 열 라운드에서는 2금 위로 3성이 안 났다(자동 플레이 500판에 0, 5금 2성도 13). 라운드를 14로, 확률표를 뒤로 네 줄 더 붙여 5금이 14라운드에 30%. 상대 예산은 8라운드까지 가파르게(×3.2) 그 뒤 완만하게(+2/라운드), 상대 값 단계는 `round/2.5` → `round/3` 으로 늦춰 완주 58%(전 60%)에 라운드별 승률이 56% 아래로 안 떨어진다. 5금은 2성이 정점(500판에 118), 3성은 여전히 못 만든다 — 그건 값별 카드 풀을 좁혀야 닿는다
- lib/words.js, docs/GAME_CONCEPT.md, tests/auto-sim.cjs — 열 → 열네

## 2026-09-21 · claude · 기본 테마를 만신전으로

- lib/workspace-theme.js, lib/workspace.css — 처음 오는 사람과 저장값이 깨진 사람은 만신전(흑요석+금)에서 시작한다. 대리석 신전은 고를 수 있는 아홉 가운데 하나로 남는다
- index.html, dex.html, auto.html, prompt.html — 브라우저 크롬 색도 만신전으로
- tests/workspace-theme.cjs, tests/theme-screen.cjs — 기본값 검사

## 2026-09-21 · claude · 아홉 신전 기둥을 전부 그림 스프라이트로, Three.js 실험 걷어냄

- lib/workspace.css — 발할라에 이어 여덟 기둥(세계수·대리석·심해·벚꽃·주홍·태양·연꽃·만신전)을 그림 모델이 뽑은 스프라이트로. 신전마다 그림 비율과 파일만 다르고 나머지 규칙은 한 덩어리(`:is([data-theme=…])`)다. 금 상감 마스크로 룬이 빛나는 것도 아홉 다 같다 — 주홍 사당은 등롱이, 만신전은 금 갓이 같이 빛난다. 옛 CSS 돌기둥 신전별 규칙과 만신전 캔버스 규칙은 지웠다(기본 돌기둥 하나만 남김). 폰 배치도 아홉 공통
- lib/hall-3d.js — 지움. 만신전도 스프라이트가 더 좋아 Three.js 실험을 걷었다. 저장소는 다시 라이브러리가 없다
- index.html — 캔버스 붙이던 코드 걷어냄

## 2026-09-21 · claude · 발할라의 밤 — 룬이 빛난다

- lib/workspace.css — 기둥 그림에서 금 상감만 딴 알파 마스크(그림 저장소 `img/ui/hall_midnight_runes.webp`, `tools` 없이 한 번 만든 것)를 기둥 안 `<i>` 에 씌워 색을 채운다. 기본은 은은한 금 맥동, 각성은 환한 금이 아래서 위로 차오르며 후광, 저주는 핏빛이 깜박인다. 그림을 새로 뽑지 않고 효과로 갔다 — 룬 자리가 그림과 정확히 맞고 파일 하나(30KB)면 된다

## 2026-09-21 · claude · 폰에서 카드가 기둥 가운데 오게

- lib/workspace.css — 폰(≤599px)에서는 글이 홀 아래 절반을 덮어 카드가 기둥 위쪽에서 돌았다. 홀을 더 높이고(최대 540px), 기둥을 위로 올려(bottom 30%, 높이 56%) 기둥 한가운데에 카드가 오게 했다. 발할라의 밤 스프라이트 기둥도 같이

## 2026-09-21 · claude · 발할라의 밤 기둥을 그림 스프라이트로

- lib/workspace.css — 발할라의 밤은 CSS 기둥 대신 그림 모델이 뽑은 룬 돌기둥 스프라이트(그림 저장소 `img/ui/hall_midnight_col.webp`, 초록 배경을 따서 투명 webp)가 여섯 자리에 선다. 갓·받침이 그림 안에 있어 가짜 갓은 끄고, 폭은 그림 비율에서 나온다. 저주는 같은 그림을 마스크로 써서 오른쪽에서 붉은 빛을 얹고, 각성은 금빛 후광. 이게 2번안(이미지 모델로 기둥)의 첫 시험 — 괜찮으면 나머지 신전도 같은 길로. `img/ui/` 는 화면 소품 자리라 썸네일·등록 자동화가 안 본다

## 2026-09-21 · claude · 만신전만 진짜 3D — Three.js 실험

- lib/hall-3d.js — 새 파일. 만신전을 골랐을 때만 Three.js(0.170, jsdelivr)를 그때 받아 홀 바닥에 캔버스를 깐다. 흑요석 기둥 여섯(clearcoat 검은 유리, 엔타시스), 금 에키누스·주판·토러스·받침, 금 격자 바닥, 제단 위 금빛 점광(그림자·숨쉬기), 남보라 림 스폿 둘, 불티 120점. 손이 닿으면 카메라가 살짝 돌고, 각성·저주는 등불·림·불티 색이 바뀐다. 움직임 줄이기면 한 프레임만, 탭이 숨으면 멈춘다. CDN 을 못 받거나 WebGL 이 없으면 mount 가 null 을 주고 CSS 기둥이 그대로 선다 — 검사 하네스가 그 길을 탄다. 저장소는 원래 라이브러리를 안 쓰는데, 이건 만신전 하나에 한한 실험이다. 괜찮으면 다른 신전으로 넓히고, 아니면 이 파일 하나만 지우면 된다
- index.html — 테마가 만신전이면 모듈을 받아 붙이고, 바뀌면 걷는다. 기울기·상태를 캔버스에도 넘긴다
- lib/workspace.css — `.hall-gl`, `.hall.webgl` 이면 CSS 기둥·바닥 숨김

## 2026-09-21 · claude · 홀 기둥을 돌처럼, 각성·저주 단추

- lib/workspace.css — 기둥을 다시 그렸다. 층 넷: 돌결(SVG 잡음을 overlay 로 섞음) · 세로 홈 · 원기둥 음영(왼쪽 그늘, 3분의 1 지점 하이라이트, 오른쪽 깊은 그늘) · 재료색. 갓은 clip-path 로 주판+에키누스, 받침은 토러스, 바닥에 drop-shadow. 신전마다 재료색과 갓 모양만 바꾼다(룬 돌·나무껍질·산호·도리이·옻칠과 등롱·사암·연꽃·흑요석). 각성·저주 상태: `.hall[data-mode]` — 각성은 금빛 후광·고리·불티, 저주는 심홍 후광·붉은 바닥·기둥에 붉은 림라이트·핏빛 불티. 카드 그림은 세 장을 겹쳐 두고 opacity 로 건너간다
- index.html — 홀에 각성·저주 단추 둘(`aria-pressed`, 다시 누르면 기본). 카드마다 기본·각성·저주 파일을 img.json 에서 뽑아 겹쳐 둔다 — 각성·저주가 없는 카드는 기본 그림 그대로. 기둥에 등롱 자리 `<i>`
- lib/words.js — 단추 이름과 상태별 눈썹 문구

## 2026-09-21 · claude · 웅장하게 — 새김체·금빛 제목·상인방 항해·모서리 괄호, 그리고 아홉째 신전 만신전

- lib/workspace.css — ui-ux-pro-max 로 방향을 잡았다(3D & hyperrealism, 겹그림자·시차·300ms 전환, 체크리스트: 커서·호버 전환·초점·움직임 줄이기·375/768/1024/1440). 팔레트 추천은 핀테크 초록이라 버리고 키아트 색을 지켰다. 새김체(Cinzel)를 눈썹·서명·구획 제목에, 명조(Noto Serif KR)를 제목에 — 둘 다 구글 폰트, 안 오면 시스템 명조. 제목은 흰→금 그라데이션 새김, 제목 아래 금 실선에 마름모, 항해는 위아래 금 실선 든 상인방에 현재 칸이 은은히 빛난다. 카드·테마 카드엔 금 모서리 괄호와 겹그림자, 호버에 3~4px 떠오르며 금 테와 후광. 어두운 신전은 가장자리 비네트. 홀은 더 높고(최대 640px) 제목이 금빛, 바닥에 안개, 고리에 안쪽 빛. 초점 테두리는 금. 아홉째 신전 `pantheon`(만신전): 흑요석 바탕에 금, 여섯 쌍 AA 대비 통과. 홀은 검은 유리 기둥에 금 갓, 금 불꽃
- lib/workspace-ui.js — 만신전 문장(돔·기둥 넷·오쿨루스·월계관)
- lib/words.js — 만신전 이름·표·메모, '여덟 신전' → '아홉 신전'
- lib/workspace-theme.js — 만신전 크롬색
- index.html — 홀에 안개 층. 네 화면에 구글 폰트 링크, `?v=myth4`
- tests/theme-screen.cjs, tests/workspace-theme.cjs — 여덟 → 아홉

## 2026-09-21 · claude · UI/UX Pro Max skill 들여오기

- .claude/skills/ui-ux-pro-max/ — nextlevelbuilder/ui-ux-pro-max-skill v2.13.0 (MIT, LICENSE 동봉) 의 핵심 skill 만 복사. SKILL.md + 참고문서 + CSV 자료(스타일 79·팔레트 192·폰트 74·UX 규칙 119·아이콘·차트·스택) + 표준 라이브러리만 쓰는 검색 스크립트. 딸려오는 sub-skill 여섯(banner·brand·design·design-system·slides·ui-styling)은 안 넣었다. SKILL.md 의 `${CLAUDE_PLUGIN_ROOT}` 경로 열한 곳을 저장소 상대경로(`python3 .claude/skills/ui-ux-pro-max/scripts/search.py`)로 바꿨다 — 플러그인이 아니라 저장소에 든 skill 이라서. `/plugin` 이 안 되는 웹·모바일 세션에서도 붙는다

## 2026-09-21 · claude · 그림 올리기 skill 과 도구

- .claude/skills/upload-art/SKILL.md — "미스틸테인 2.5d" 처럼 그림 몇 장에 무기 이름만 붙어 오면 따르는 절차. 칸 읽기(기본→각성→저주→일상), 화풍 별칭, 수치 읽는 법(구도 일치 0.6, 명암 48~67), 답하는 모양, 안 될 때. 저장소 안에 두어 웹·모바일 어느 세션에서 열어도 같이 붙는다
- tools/upload-art.py — 그 손. 카드·화풍을 자료와 맞춰 보고(오타면 비슷한 이름을 댄다), webp 1024×1536 으로 바꾸고, 각성·저주를 기본과 구도 대조하고, 등록 시늉을 돌린 뒤, 그림 저장소에 커밋(세 번 재시도)·푸시하고 자동 등록을 3분까지 기다려 커버리지를 찍는다. `--dry` 면 저장소를 안 건드린다

## 2026-09-21 · claude · 신전마다 홀의 기둥과 공기를 다르게

- lib/workspace.css — 집 화면 홀이 테마를 따라 바뀐다. 기둥: 대리석 세로 홈(대리석 신전), 룬을 새긴 네모 돌기둥(발할라의 밤), 잎 덩이 인 나무줄기(세계수 그늘), 산호 갓 얹은 물결 돌기둥(심해 신전), 검은 갓 쓴 주홍 둥근 기둥(벚꽃 사당), 금 띠 두른 옻칠 기둥에 걸린 등롱(주홍 사당), 새김 띠 사암 기둥(태양 사원), 연꽃 갓 남색 기둥(연꽃 사원의 밤). 떠오르는 것: 햇살 먼지 → 눈·반딧불·물방울·꽃잎·불티·모래알·분홍 반딧불. 심해 바닥은 격자 대신 물결 고리. 기둥 재료색은 테마가 바뀌어도 그 재료라 변수 대신 박았다

## 2026-09-21 · claude · 테마를 여덟 신전으로, 집 화면에 3D 신전 홀, 도감 빈칸을 대좌로

- lib/workspace.css — 포켓몬 판에서 이름만 바꿔 온 크림색·알약 테마를 걷어냈다. 테마 여덟 개는 열쇠 그대로 두고(저장된 선호가 살아야 하니) 신화권마다 둘씩 신전으로 다시 칠했다: 발할라의 밤·세계수 그늘(북유럽), 대리석 신전·심해 신전(그리스), 벚꽃 사당·주홍 사당(동아시아), 태양 사원·연꽃 사원의 밤(인도). 색은 올라온 키아트에서 뽑았고 여섯 쌍 AA 대비를 다 넘긴다. 모서리는 각지게, 강조선은 금(`--gold`), 제목은 명조(`--display`), 바탕은 제단 후광 + 기둥 띠. 도감·오토 배틀 빈칸의 포켓볼 모양을 후광 아래 검이 선 대좌(`--sigil`)로 바꿨다. 집 화면 신전 홀(`.hall*`)은 CSS 3D뿐이다 — 기둥 여섯, 흐르는 바닥 격자, 도는 금 고리 셋, 올라온 카드가 도는 회전목마, 떠오르는 불티. 손이 닿으면 홀이 기울고, 움직임 줄이기 설정이면 멈춘다
- lib/workspace-ui.js — 문장 여덟 개를 신전 모티프로 다시 그렸다(홀 지붕과 번개, 물푸레나무, 페디먼트, 삼지창, 도리이, 등롱, 태양 원반과 계단, 연꽃과 달). 테마 카드에 신화권 표(`theme.myth.*`)를 붙였다
- lib/words.js — 테마 이름·메모·신화권 표, 홀 낱말(`home.hall*`), '공방의 결' → '여덟 신전'
- lib/workspace-theme.js — 브라우저 크롬 색(`themeColors`)을 새 갑판색에 맞췄다
- index.html — `Hall` 컴포넌트. card.json 과 img.json 을 읽어 그림 있는 카드 열둘까지 고리 위에 세우고, 모자라면 이름표로 채운다. 썸네일이 안 오면 그 자리만 이름표로 바꾼다
- auto.html, dex.html, prompt.html — 테마색 메타와 `?v=myth2`

## 2026-09-21 · claude · 일상컷 번호 칸 — 1이 안 지워지던 것

- prompt.html — 숫자 입력이 빈 값을 곧장 1로 되돌려 2를 못 치던 것. 1~9 셀렉트로

## 2026-09-21 · claude · 도감 크게 보기

- dex.html · lib/words.js — 큰 그림을 누르면 화면을 덮는 크게 보기. 같은 화풍의 컷(액션·각성·저주·특별·일상)을 화살표·키보드로 넘기고, Esc·바깥·그림 누르기로 닫는다. 원본 열기 링크
- tests/dex-screen.cjs — 열기·넘기기·닫기
- dex.html — 원본 열기 링크가 맨 a 태그라 안 보였다. 닫기 단추와 같은 모양으로

## 2026-09-21 · claude · 기준 화풍은 게임 키아트 2.5D, 목록 차례는 고른 다섯이 앞

- data/style.json · lib/prompt-spec.js — 궁니르 열넷을 견줘 보니 화풍 문장이 거의 안 먹었고, 사용자가 얼굴이 반 발짝 실사인 다섯을 골랐다.
  기본 화풍을 game_keyart 로(처음엔 세미리얼 시네마틱을 권했는데 사용자가 게임 키아트로 정했다), 차례를 게임 키아트·세미리얼 시네마틱·한국형 글로시·게임 CGI·세미리얼 유화 → 나머지로. 열쇠는 그대로
- tests/prompt-screen.cjs — 기본 화풍을 표에서 읽는다

## 2026-09-21 · claude · 도감 화풍 고르개 — 단추 벽 대신 셀렉트와 썸네일 줄

- dex.html · lib/words.js — 궁니르 열네 화풍이 올라오자 단추 열네 개가 글자 벽이 됐다. 머리에는 셀렉트 하나, 본문에 화풍별 썸네일이 옆으로 구르는 줄. 눌러도 골라진다
- tests/dex-screen.cjs — 화풍 셋인 카드로 셀렉트·썸네일·둘의 동기화

## 2026-09-21 · claude · 게임 키아트 문장을 조였다가 되돌렸다

- lib/prompt-spec.js · prompt.html — 미스틸테인 혼자 밝고 대비 없이 나와서(대비 48, 열 장 중 꼴찌) 문장에 깊은 그림자·강한 대비를 넣어 봤는데,
  잘 나온 아홉 장이 이미 옛 문장으로 뽑힌 것이라 문장을 바꾸면 다음 자루들이 그 아홉과 어긋난다(사용자 지적). 원래 문장으로 되돌렸다.
  화풍이 틀어지는 것은 생성 쪽 변동으로 보고 다시 뽑는 것으로 해결한다

## 2026-09-21 · claude · 각성에서 무기를 실체화하는 안을 적어 둠

- docs/GAME_CONCEPT.md — "아직 시험할 것" 에 한 줄. 각성 = 봉인이 풀려 무기가 손에 나타남. 미룬 까닭 셋(구도 짝·이미 만든 것들·손 문제). 할 거면 한 번에

## 2026-09-21 · claude · 스킨 구상을 적어 둠

- docs/GAME_CONCEPT.md — "아직 시험할 것" 에 스킨 한 줄. 카탈로그 밖 무기는 카드가 아니라 스킨으로. 나중에

## 2026-09-21 · claude · 세 상태 — 기본 · 각성 · 저주. 벤치가 차도 셋째는 산다

- lib/auto.js — 저주: 체력이 curse.at 아래면 한 판에 한 번 발현, 공격·기술 배수, 박자당 출혈, 치유·보호막 제외, 되살아나도 유지. 벤치가 찼어도 같은 1성이 둘이면 사서 바로 2성으로
- data/card.json — 카드마다 curse {at, atk, skill, bleed, text}. 전승이 저주인 아홉 자루는 세다
- lib/img.js · tools/register-images.py — _f_cursed 슬롯. coverOf 는 저주 > 각성 > 기본
- dex.html · auto.html · lib/words.js — 도감에 저주 단추와 저주 줄, 오토 배틀 결과 칸은 저주받은 유닛의 그림·테두리
- lib/prompt-spec.js · lib/prompt-myth.js · prompt.html — 출력에 저주. 첨부 그림 기준, 룬은 붉은 보랏빛으로 오염되고 은색 장갑은 그대로
- tests — auto-sim(합치기 사기·저주 다섯), data(curse 모양), dex-screen(저주 단추), prompt-engine·screen(저주 출력)
- docs/GAME_CONCEPT.md · IMAGE_RULES.md — 세 상태 정의와 파일 이름

## 2026-09-21 · claude · 도감에 특별컷 — 저주형 같은 변주 자리

- dex.html · lib/words.js — 등록기가 이미 받던 _f_extraN 을 도감이 안 보여 주고 있었다. 일상컷 위에 특별컷 갤러리
- tests/dex-screen.cjs · IMAGE_RULES.md — 특별컷 한 장이 뜨고 눌리는지, 이름 규칙

## 2026-09-21 · claude · 일상컷 생성기 — 갈래·예시·자세·방향·표정·강도 축·랜덤

- lib/prompt-spec.js — 앞 생성기의 일상컷 표를 옮겼다: 갈래 17(포켓몬 세계 것은 빼고 신화 유적 나들이·무기 모티브 에디토리얼·현대 직업컷을 새로), 예시 270여 개, 자세 34·방향 22·표정 32, 강도 축 다섯, 규칙 문단(첨부 그림 기준·갑옷 없음·재질·카메라·금지·마지막 확인)
- lib/prompt-myth.js — 일상컷 갈래: 캐릭터 → 화풍 → 첨부 규칙 → 규격 → 갈래 → 예시 → 장면 설정(자세·방향·표정·프레임·렌즈·의상·장소·축) → 우선 규칙 → 재질·카메라·금지·확인. 외형 표는 안 쓴다
- lib/prompt-random.js — 칸별 랜덤과 잠금. 예시가 잠기면 갈래도 못 돌리고, 갈래가 바뀌면 예시는 비운다
- prompt.html · lib/words.js — 일상컷이면 설계·외형 대신 장면 칸. 칸마다 랜덤·잠금, 전체 랜덤, 세부 강도는 접힘
- tests/prompt-engine.cjs · tests/prompt-screen.cjs — 갈래·예시·축·직접 입력·랜덤·잠금, 표에 포켓몬이 없는지

## 2026-09-21 · claude · 덮어쓴 그림의 썸네일이 안 바뀌던 것

- tools/make-thumbs.py — CI 체크아웃은 파일 시각이 다 같아서 "원본이 더 새것" 규칙이 덮어쓴 그림을 못 알아봤다. --redo <파일…> 과 --all 을 더했다
- myth-atelier-img/.github/workflows/thumbs.yml — 이번 푸시에서 달라진 webp 를 git diff 로 뽑아 --redo 로 넘긴다. 궁니르 썸네일은 손으로 다시 만들어 올렸다

## 2026-09-21 · claude · 견본 줄이 옆으로 안 구르고 칸을 넓히던 것

- prompt.html — 격자 칸의 min-width:auto 때문에 헤어·체형 견본 줄이 줄어들지 못하고 화면을 밀었다. 칸을 0 으로, 줄은 overflow-x:auto
- tests/prompt-screen.cjs — 줄의 scrollWidth 가 폭의 두 배 넘고 실제로 굴러가며 화면은 안 넘치는지

## 2026-09-21 · claude · 뼈대는 한 문단, 나머지는 선택 — 그리고 견본 그림·팔레트

- lib/prompt-spec.js — 한 줄 프롬프트로 만든 엑스칼리버 메카가 제일 좋았다. 뼈대(CORE)는 "무기를 모티브로 한 여성 메카 의인화, 무기는 들지 않는다, 손은 손" 한 문단.
  재질 옮기기·실루엣·신화권 언어·자세는 꺼진 선택 문단(EXTRAS). 설계 언어는 메카·천 둘. "fused to a limb" 를 지웠다 — 팔이 창이 됐다.
  체형 17·헤어 33 견본 그림 목록(atelier Pages 의 png)과 머리색·눈 색 팔레트(COLOR_HEX)를 앞 생성기에서 가져왔다
- lib/prompt-myth.js — 차례: 무기 → 시각 언어 → 화풍 → 뼈대 → 규격 → (켠 문단) → (고른 자세) → 외형 → 장면 → 금지. 기본 280낱말 언저리
- prompt.html · lib/words.js — 설계 칸(설계 언어·붙일 문단·자세), 체형·헤어 견본 그림 줄, 색 팔레트. 누르면 select 가 따라온다
- tests/prompt-engine.cjs · tests/prompt-screen.cjs — 기본에 선택 문단이 없는지, 견본·팔레트가 옵션값과 맞는지, 그림이 실제로 뜨는지
- AGENTS.md — 브라우저 검사 준비물: atelier/assets/figures 의 여성 견본 50장을 img/figure-previews/ 에 복사

## 2026-09-21 · claude · 무기를 든 사람이 아니라 무기가 사람이 된 것으로, 세부 선택 서른아홉

- data/card.json — 카드마다 look(재질과 색; 형태; 문양) 영어 한 줄. 첫 궁니르가 창 든 전사로 나와서, 모델에게 무기의 시각 언어를 줘야 했다
- lib/prompt-spec.js — 규칙을 뒤집었다: 무기가 곧 그녀, 재질·색·형태·문양이 몸과 옷으로, 실물 무기는 소품이 아니라 몸의 일부. 종류별 실루엣 다섯, 동작은 자세로.
  외형은 앞 생성기(pkm)의 세부 선택을 다섯 묶음(기본·체형·얼굴·머리·구도) 서른아홉 칸으로 가져왔다 — 장갑·장비 묶음은 뺐다
- lib/prompt-myth.js — 차례: 무기 → 시각 언어 → 화풍 → 규격 → 의인화 → 실루엣·신화권 → 자세 → 외형(묶음별, 고른 것만) → 장면 → 금지
- prompt.html · lib/words.js — 외형을 접히는 묶음 다섯으로, 고른 수 표시
- tests/prompt-engine.cjs · tests/prompt-screen.cjs · tests/data.cjs — look 필수, 실루엣·자세·묶음 줄, 다 채워도 650낱말 안
- IMAGE_RULES.md · docs/GAME_CONCEPT.md — 조건 문장

## 2026-09-21 · claude · 그림이 하나도 없을 때 등록 워크플로가 서던 것

- tools/register-images.py · .github/workflows/register-images.yml — 그림 저장소 img/ 가 비어 폴더가 없으면 빈 것으로 친다. 첫 수동 실행이 여기서 섰다

## 2026-09-21 · claude · 그림 프롬프트 생성기와 문서 — 3·4단계

- lib/prompt-spec.js — 화풍 열넷의 문장, 놀이 규칙 넷, 출력 셋(액션·각성·일상), 신화권 옷·재질 언어, 종류별 동작 넷, 외형 여덟. 표만 있다
- lib/prompt-myth.js — 조립. 무기·화풍·출력·동작·외형·장면을 300낱말 안으로. 각성은 첨부 그림을 따르고 외형을 다시 말하지 않는다
- prompt.html · tests/prompt-screen.cjs — 고르면 문장과 파일 이름이 나오고 무기마다 설정이 남는다
- tests/prompt-engine.cjs — 1680개 프롬프트의 이름·화풍·출력·예산·자동 얼굴 계통·파일 이름 규칙
- data/style.json — 화풍 이름 하나 손봄(메카 → 시네마틱 키아트). 열쇠는 그대로
- lib/words.js — prompt.* 낱말
- IMAGE_RULES.md · README.md — 그림 한 장 규칙과 저장소 안내
- tests/header-layout.cjs · tests/theme-screen.cjs — 화면 목록에 prompt.html

## 2026-09-21 · claude · 오토 배틀러 엔진과 화면 — 2단계

- lib/auto.js — 규칙 전부: 상점·금·이자·벤치·판(앞줄·뒷줄 × 3)·합치기·시너지·싸움(사거리·마나·기술·멈춤·되살기)·라운드·맡긴 손. 상태는 JSON, 난수는 정수 하나
- data/synergy.json — 아홉 시너지의 켜지는 수·값·범위. 엔진이 읽는 자료
- tests/auto-sim.cjs — 규칙 73가지. --quick 없이 돌리면 400판 균형 표
- auto.html · tests/auto-screen.cjs — 상점·판·벤치·시너지·싸움 기록·저장. 화면은 엔진을 부를 뿐
- lib/words.js — auto.* 낱말
- tests/header-layout.cjs · tests/theme-screen.cjs — 화면 목록에 auto.html
- docs/GAME_CONCEPT.md — 정해진 수치와 굴려 본 결과

## 2026-09-21 · claude · 집·도감·자료·등록 도구 — 1단계

- lib/words.js — 신화 무기 주제의 낱말 표. 항해는 공방·도감·오토 배틀·프롬프트 넷
- lib/workspace-ui.js — 항해 네 칸, 여덟 결의 무기 문양(망치·검·활·창·원반·도끼·방패·모루)
- lib/img.js — 그림 주소를 myth-atelier-img 로. 폼을 지우고 각성(awaken) 칸을 더했다
- data/group.json · data/skill.json · data/img.json — 신화권·종류 이름표와 색, 기술 마흔 개(효과·배수·대상), 빈 그림 목록
- tools/roster.py · tools/register-images.py — 폼 없는 이름 규칙 `<카드>_<화풍>_f[_awaken|_casualN].webp`
- index.html · dex.html — 집 화면과 도감(거르기 다섯, 상세, 각성 단추, 일상컷)
- tests/data.cjs · tests/dex-screen.cjs — 자료 정합과 도감 화면 검사. 머리·결 검사는 화면 목록만 고쳤다
- .github/workflows/register-images.yml — 그림 저장소 이름과 검사 명령
