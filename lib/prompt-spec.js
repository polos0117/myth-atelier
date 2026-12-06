/* 프롬프트 표 — 생성기가 쓰는 문장과 선택지는 전부 여기 있다. 함수는 없다(tests/words.cjs 가 본다).
   조립은 lib/prompt-myth.js 가 한다.

   포켓몬 판(pkm-atelier)의 320KB 표를 옮기지 않았다. 거기서는 폼 셋·기준 시트·확대컷·등 장비 때문에
   문장이 불었는데, 여기는 무기당 액션 한 장이라 필요한 것이 다르다: 무기가 손에 있고 알아볼 수 있을 것,
   신화권의 옷·재질 언어, 한 사람, 세로 2:3, 얼굴이 카메라를 향할 것. 그게 전부다.
   2026-09-21 방향 전환 둘: "무기를 든 사람" 이 아니라 "무기를 모티브로 한 메카 의인화". 첫 궁니르가 창 든 전사로,
   둘째가 팔이 창이 된 채로 나왔고, 한 줄짜리 프롬프트로 만든 엑스칼리버 메카가 제일 좋았다. 그래서 뼈대(CORE)는
   한 문단이고 나머지(재질 옮기기·실루엣·신화권 언어·자세)는 꺼진 선택 문단이다.

   화풍 key 는 data/style.json 과 같아야 한다 — 파일 이름에 들어간다. tests/prompt-engine.cjs 가 맞춘다. */
(function (root) {
  'use strict';

  /* 화풍 — 이름은 한국어(화면), core 는 영어 한 단락(프롬프트) */
  /* 차례가 화면 차례다. 앞의 다섯은 궁니르 열넷을 나란히 놓고 고른 결(2026-09-21) — 얼굴이 반 발짝 실사 쪽. 첫 것이 기준 */
  var STYLES = [
    /* game_keyart 2026-11-02 원소 공방 v3 와 같은 보정(사용자 「신화쪽도 수정」) — 옛 문장 「Polished 2.5D game key art with clean linework, controlled anime facial design, layered cel-to-soft shading and crisp costume and weapon detail. Use a vivid, readable silhouette and campaign-quality lighting.」
       의 linework · anime facial design · cel shading 이 어리고 귀여운 얼굴과 겹치면 평면 셀 2D 애니로 넘어갔다(원소 공방 시험). 신화 지시문은 짧게 두는 몫(초상 370낱말)이라 원소 v3 를 같은 뜻으로 줄였다. 옛 그림의 지시문은 기록에 그대로 있다 */
    ['game_keyart', '게임 키아트 2.5D', 'Polished 2.5D game key art, painterly and semi-realistic: a face modelled in soft 3D shading on nose, cheekbones, lips and jaw, soft-coloured contours instead of dark ink lines, crisp costume and weapon detail, a vivid readable silhouette and campaign-quality lighting. Not flat cel-shaded 2D anime, not a chibi or moe face, not photoreal.'],
    ['cinematic_semi_real', '세미리얼 시네마틱', 'Cinematic semi-real illustration with believable anatomy, painterly skin and hair, solid material volume and controlled film lighting. Keep the face clearly illustrated, the materials distinct and the action readable.'],
    ['glossy_kr_game', '한국형 글로시 게임 일러스트', 'Glossy Korean mobile-game character art with an elegant anime face, smooth dimensional shading, luminous color accents and refined ornament rendering. Keep highlights selective and the figure sharply readable.'],
    ['game_cgi', '게임 시네마틱 CGI', 'High-end stylized game CGI with coherent three-dimensional anatomy, physically convincing costume and weapon construction, clean materials and dramatic production lighting. Preserve a designed character-art finish rather than live-action texture.'],
    ['semi_real_paint', '세미리얼 유화', 'Sophisticated semi-real digital painting with natural anatomy, restrained facial stylization, broad painterly planes and tactile metal, cloth and stone surfaces. Use composed light and visible brush character without losing structural clarity.'],
    ['glossy_promo', '글로시 프로모 키아트', 'Premium glossy anime promotional key art with clean linework, vivid controlled color, dimensional 2.5D shading and dense but organized costume and weapon detail. Match the face and the weapon at the same polished rendering intensity.'],
    ['mecha_cinematic_keyart', '시네마틱 키아트', 'Illustration-first cinematic key art with a clear anime face, saturated campaign color, convincing material volume, strong rim and key light and a crisp readable environment. It reads as authored premium illustration rather than literal CGI.'],
    ['photoreal', '사진풍', 'Photoreal cinematic character photography with plausible anatomy, lens behavior, lighting and material response. The weapon and costume read as physically built props integrated into the photographed scene.'],
    ['anime_illust', '애니 일러스트', 'Detailed modern anime illustration with expressive linework, clear facial features, controlled cel shading and crisp weapon construction. Use dimensional color and lighting while preserving an unmistakably drawn finish.'],
    ['cel_anime', '셀화 애니', 'Clean cel-anime art with decisive outlines, limited stepped shadows, flat controlled color and readable graphic shapes. The weapon stays structurally clear through line and silhouette rather than surface noise.'],
    ['painterly', '회화적 컨셉아트', 'Painterly fantasy character art with expressive brushwork, shaped color masses, atmospheric depth and solid weapon forms. Preserve readable edges at the face, hands and the weapon.'],
    ['retro_anime', '레트로 애니', 'Retro hand-painted anime key art with confident ink lines, simplified weapon shapes, warm cel colors and period-style painted lighting. Keep the composition bold and graphic.'],
    ['ink_wash', '수묵 담채', 'Ink-and-wash character illustration with expressive brush outlines, diluted ink values, restrained translucent color and open paper-like atmosphere. Use selective dark accents to keep the weapon silhouette readable.'],
    ['bright_catalog', '밝은 카탈로그', 'Bright polished catalog illustration with clean neutral lighting, crisp color separation, controlled reflections and highly readable costume and weapon construction. Keep the character vivid against a simple spatial environment.']
  ];
  var DEFAULT_STYLE = 'game_keyart';
  /* 내린 화풍(2026-11-11, 사용자 「비교용도 지금은 무의미해서 … 다 내려줘」) — 궁니르 한 자루(글로시 프로모만 미스틸테인까지)의 화풍 비교 그림뿐이던 열셋.
     문장은 위 표에 그대로 둔다(옛 기록을 열면 같은 지시문, 등록기는 옛 그림을 계속 받는다). 새 작업의 고르개 — 생성기 · 지시문 묶음 · 일상컷 계획기 · 올리기 — 는 LIVE_STYLES 만.
     data/style.json 의 retired 와 같아야 한다(tests/prompt-engine.cjs 가 맞춘다) */
  var RETIRED_STYLES = ['cinematic_semi_real', 'glossy_kr_game', 'game_cgi', 'semi_real_paint', 'glossy_promo', 'mecha_cinematic_keyart', 'photoreal',
    'anime_illust', 'cel_anime', 'painterly', 'retro_anime', 'ink_wash', 'bright_catalog'];
  var LIVE_STYLES = STYLES.filter(function (s) { return RETIRED_STYLES.indexOf(s[0]) < 0; });

  /* 뼈대 — 기본은 이 한 문단이 전부다. 한 줄 프롬프트("엑스칼리버 모티브 여성 메카 의인화, 무기는 들지 마")로
     만든 그림이 긴 지시문보다 좋았다(2026-09-21). "무엇"만 주고 "어떻게"는 모델에게 맡긴다. 설계 언어 둘 중 하나 */
  var CORE = {
    mecha: 'A female mecha personification character with {weapon} as her motif \u2014 the weapon reimagined as an armored woman: plates, joints, binders and glow lines carry its materials, colors, shape and motifs. She does NOT hold, carry or wield the weapon; the weapon is not in her hands and not a separate object. Both hands are ordinary human hands and hold nothing.',
    cloth: 'A female personification character with {weapon} as her motif \u2014 the weapon reimagined as a woman in cloth, metal ornament and regalia that carry its materials, colors, shape and motifs. She does NOT hold, carry or wield the weapon; the weapon is not in her hands and not a separate object. Both hands are ordinary human hands and hold nothing.'
  };
  /* 방어구는 원래 입는 것 — "들지도 지니지도 않는다"를 그대로 두면 모델이 투구를 벗기거나 작게 그린다.
     방어구 카드만 이 줄을 카드의 wear(어떻게 입나)에 맞는 줄로 바꾼다. 한 줄에 여러 장비를 적으면 다 그린다
     (투구 카드에 "방패는 등에"를 적었더니 방패를 메고 나왔다) — 그 장비 하나만 적고 다른 장비는 더하지 않게 한다 */
  var HOLD_LINE = 'She does NOT hold, carry or wield the weapon; the weapon is not in her hands and not a separate object.';
  var ARMOR_WORN = 'She WEARS it as her own costume at full scale, never as a separate prop in her hands; add no other gear.';
  var ARMOR_WEAR = {
    helm: 'She WEARS it on her head at full scale as the centerpiece of her design; no shield, no other gear, nothing in her hands.',
    crown: 'She WEARS it on her brow at full scale as the centerpiece of her design; no shield or helm, nothing in her hands.',
    shield: 'It is her shield, strapped flat to her left forearm at full scale, face to the viewer \u2014 never floating beside her or gripped by a handle; no helm unless the look says so.',
    body: 'She WEARS it as her body armor at full scale, the centerpiece of her design; no shield, nothing in her hands.',
    cloak: 'She WEARS it as a cloak or mantle over her at full scale, the centerpiece of her design; no shield, nothing in her hands.',
    belt: 'She WEARS it at her waist at full scale, the centerpiece of her design; no shield, nothing in her hands.',
    gauntlet: 'She WEARS them on both hands and forearms at full scale; the hands inside stay human hands; no shield, nothing held.'
  };
  /* 손 줄 — 방패만 바꾼다. "두 손은 비어 있다" 와 "팔에 찬 방패" 가 같이 있으면 모델이 방패를 팔에서 떼어 옆에 띄운다(스발린, 2026-10-03) */
  /* fully visible 은 뺐다 — 손을 다 보이게 하라는 말이 쥐거나 가려져야 할 구도에서 손을 억지로 끌어냈다(pkm 2026-10-27) */
  var HANDS_LINE = 'Both hands are ordinary human hands and hold nothing.';
  /* 각성 · 저주 · 스킨 — SUBJECT 줄(HOLD_LINE)을 싣지 않아 「무기를 들지 않는다」 가 빠졌고, 무기 모양(WEAPON LOOK)과 「무기가 깨어난다」 만 남아
     모델이 창을 꺼내 쥐어 주었다(관창의 창 각성 · 저주, 2026-11-02). 첨부 그림의 빈손을 그대로 둔다 */
  var KEEP_HANDS = 'HANDS: as in the attached image \u2014 ordinary human hands holding nothing. The weapon stays in her armor and design, never a separate object in her hands, beside her or floating near her.';
  var ARMOR_HANDS = { shield: 'Both hands are ordinary human hands; the shield hand stays open.' };
  var DESIGNS = [['mecha', '메카 의인화', '판·관절·바인더·발광선. 건담 판의 문법. 기본'], ['cloth', '천·장신구 의인화', '천 옷과 금속 장신구, 예장']];
  /* 몸 개수 — 팔·다리만 긍정형으로, 손·발은 가려져도 된다. 카드·각성·스킨·일상컷 모두(pkm 2026-10-27) */
  var BODY_LINE = 'BODY: a normal human body — one head, two arms and two legs, each joined at its natural joint; elbows, knees and wrists bend the human way. Hands and feet may be partly hidden by the pose, what she holds or the frame.';
  var RULES = [
    'ONE FIGURE ONLY. No second character, no creature, no text, no lettering on banners or walls, no logo, no watermark, no speech bubble, no frame border.',
    'ANATOMY: natural adult proportions, both hands drawn correctly as hands. No body-part enlargement, no extra limbs, no limb replaced by a weapon or a blade.'
  ];

  /* 선택 문단 — 기본은 꺼져 있다. 켜면 그 문단이 붙는다. 앞 생성기의 parameter 처럼 */
  var EXTRAS = [
    ['embodiment', '재질 옮기기 지시', '무기의 재질·색·형태·문양을 어디로 옮길지 일일이 말한다. 켜면 더 문자 그대로 나온다'],
    ['silhouette', '종류별 실루엣', '검은 곧게, 창은 세로 한 줄, 둔기는 덩어리, 활은 곡선, 방어구는 입은 갑주 그 자체, 이형은 그 물건 형태'],
    ['myth', '신화권 옷·재질 언어', '북유럽 모피·룬, 그리스 청동·월계, 한국 단청·노리개, 중국 비단·옥, 일본 오비·금줄, 인도 금·연꽃, 이집트 아마포·청금석, 서아시아 양털 술·유약 벽돌, 아메리카 깃털·비취·흑요석, 기사 판금·문장']
  ];
  var EMBODIMENT = 'EMBODIMENT: the weapon\u2019s materials, its two colors, its shape and its motifs (see WEAPON LOOK) are carried by her body, hair, ornaments and armor \u2014 blade steel becomes plate and jewelry, haft wood becomes leather and braid, its glow becomes her eyes and hair tips, its engraving becomes her patterns. The weapon\u2019s form may float behind her as a back unit or be worn as regalia on the crown, shoulders or hem, never in or as a hand.';

  /* 무기 종류별 실루엣 — 선택 문단. 자리를 못 박는다(팔이 창이 되지 않게) */
  var KIND_SILHOUETTE = {
    sword: 'SILHOUETTE: sword \u2014 sharp, straight and vertical; narrow shoulders-to-hips line, pointed hems and hair ends, edges on the crown, shoulders and skirt plates, nothing rounded.',
    spear: 'SILHOUETTE: spear \u2014 tall and long-limbed, everything reads as one vertical line; narrow upward-pointing ornaments on the crown, shoulders and hem, a long straight fall of hair or cloth.',
    blunt: 'SILHOUETTE: blunt weapon \u2014 weight and mass; broad shoulders or heavy sleeves, dense rounded plates at shoulders and hips, a grounded stance, thick braids.',
    bow: 'SILHOUETTE: bow \u2014 tension and curve; a lean drawn-bowstring posture, arcs in hair, sash and hem, a string-like line running through the design, quiver or arrows worn on the back.',
    armor: 'SILHOUETTE: armor \u2014 the armor itself is what she wears at full scale, not a prop; a solid protective mass at chest, shoulders and forearms, a broad guarding stance, its own motif repeated as pauldron, gorget or crest.',
    relic: 'SILHOUETTE: relic \u2014 the object\u2019s own form becomes her regalia; its shape (ring, disc, shield, sandal, bolt) repeats as halo, pauldron, belt or crown at readable scale.'
  };

  /* 출력 셋 — 액션 한 장(카드), 각성, 일상컷 */
  var OUTPUTS = {
    portrait: {
      name: '액션 한 장',
      note: '카드 그림. 세로 2:3 전신, 무기가 손에, 얼굴이 카메라를 향한다.',
      text: 'OUTPUT: one dynamic action image that also works as this character’s card art. Vertical 2:3 frame, full body with head and feet inside the frame with clear margins, no foreground occlusion, face turned toward the camera (front or three-quarter, never a back view). Default stance is a standing, regal, card-ready pose; motion, effects and environment may be dramatic while her design stays fully readable.',
      file: '{name}_{style}_f.webp'
    },
    awaken: {
      name: '각성',
      note: '3성일 때 뜨는 그림. 액션 그림을 첨부하고 같은 구도에서 무기만 깨운다.',
      text: 'OUTPUT: the AWAKENED state of the attached action image. Keep the attached image’s camera, pose, framing, subject scale, face, hair, costume and colors exactly. Change only this: her weapon-self ignites with its legendary power (light, aura, runes, elemental effect matching its myth) along the parts of her design that carry the weapon, her eyes and ornaments catch that light, and the air around her reacts. The pair must read as the same picture before and after the weapon wakes.',
      file: '{name}_{style}_f_awaken.webp'
    },
    cursed: {
      name: '저주',
      note: '저주가 발현됐을 때 뜨는 그림. 액션 그림을 첨부하고 같은 구도에서 전승의 어두운 면이 드러난다.',
      text: 'OUTPUT: the CURSED state of the attached action image \u2014 not her power opened, but the weapon\u2019s own legend turned against her: its price, its obsession, its tragedy. Keep the attached image\u2019s camera, pose, framing, subject scale, face, hair and the base armor exactly; her armor keeps its own base colors. Change only this: her rune and glow lines are corrupted from their clean color to a sick red-violet that flickers, the engravings crack and bleed light along the seams, any feathers, cloth or halo elements split, fray or break, her eyes take the same corrupted light and her expression hardens or empties. The pair must read as the same picture before and after the curse takes hold.',
      file: '{name}_{style}_f_cursed.webp'
    },
    casual: {
      name: '일상컷',
      note: '같은 사람의 평상시. 무기는 작은 장신구나 주변 사물로만 — 옷의 색·무늬로 옮기지 않는다.',
      text: 'OUTPUT: one standalone off-duty scene of the same woman as the attached image. She wears the outfit chosen in SCENE; her weapon nature shows only as a small accessory or an object around her \u2014 never in the outfit\u2019s colours, patterns or cut, never as a battle prop and never as armor. Era, place, activity, outfit, pose and camera follow SCENE (chosen).',
      file: '{name}_{style}_f_casual{n}.webp'
    },
    skin: {
      name: '스킨',
      note: '정식 모습 위에 입히는 치장. 기본은 액션 그림을 첨부해 장갑과 색만 스킨 쪽으로, 각성·저주는 그 스킨 기본을 첨부해 만든다(선택 — 없으면 게임이 효과로 덮는다).',
      text: 'OUTPUT: a SKIN of the attached action image \u2014 an alternate costume for the same woman, like a cosmetic variant in a game. Keep the attached image\u2019s camera, pose, framing, subject scale, face, body and hairstyle exactly. Replace her armor materials, palette and motifs with the SKIN LOOK above, keeping the same armor layout and silhouette logic, so the pair reads as the same character in a different outfit. Hands stay human hands and hold nothing. No text, logos, emblems or names.',
      file: '{name}_{style}_f_skin_{skin}.webp'
    }
  };

  /* 신화권의 옷·재질·장식 언어 */
  var MYTH_FLAVOR = {
    norse: 'Norse language: fur trim, braided leather, wolf and raven motifs, cold iron and knotwork silver, runic engraving, muted snow and steel palette with one cold accent.',
    greek: 'Greek language: draped chiton or pleated tunic, bronze and gold fittings, laurel and meander patterns, marble whites and Aegean blues with warm bronze accents.',
    korea: 'Korean language: hanbok-like layered silhouettes with a short fitted jacket and high-waisted skirt lines, norigae tassels and hairpins, dancheong patterns, cloud and crane motifs, five-colour accents of blue, red, yellow, white and black on muted silk.',
    china: 'Chinese language: layered silk robes with structured collars and wide sleeves, lacquer and jade, cloud and dragon motifs, embroidered sashes, restrained vermilion, ink black and gold.',
    japan: 'Japanese language: wrapped kimono-like collars and wide obi sashes, lacquered lamellar plates, shrine rope and paper streamers, wave, crane and cherry-blossom motifs, indigo, vermilion and white.',
    india: 'Indian language: draped and pleated silks, heavy gold jewelry, marigold and lotus motifs, henna-like linework, bindi or forehead ornament, saffron, indigo and gold.',
    egypt: 'Egyptian language: pleated white linen and sheer kalasiris layers, broad beaded collars, gold and lapis striped nemes-like headcloths, winged sun discs, lotus and papyrus motifs, kohl-lined eyes, gold, lapis blue, turquoise and carnelian.',
    westasia: 'West Asian language: layered wool fleeces and fringed shawls of Mesopotamia, glazed lapis and gold rosettes, winged lion and bull motifs, ziggurat steps, Persian brocade with simurgh feathers, lapis blue, carnelian red and gold.',
    celtic: 'Celtic language: woven wool and tartan-like weaves, torcs and penannular brooches, triple spirals, knotwork and ogham lines, bronze, silver and river-stone greens with a single bright enamel accent.',
    america: 'Mesoamerican and Andean language: quetzal and macaw feather mantles, jade and turquoise mosaic, obsidian and hammered gold, woven cotton with stepped fret and zigzag borders, jaguar pelt accents, feathered serpent and sun-face motifs, jade green, turquoise, obsidian black and Inca gold.',
    knight: 'Knightly language: polished plate and mail under a heraldic surcoat, a flowing cloak, gilded pauldrons and gauntlet trims, heraldic lions and fleur-de-lis, Gothic tracery and tournament pennons, steel silver, royal blue, crimson and gold.'
  };

  /* 무기 종류별 자세 — 선택. 비우면 뼈대의 '서 있는 위엄 포즈' 가 기본이다. 무기를 휘두르는 컷이 아니라 무기의 성격이 몸으로 드러나는 순간 */
  var ACTIONS = {
    sword: [
      ['draw', '발도 — 날이 깨어나는 순간', 'The instant of unsheathing: her blade-self flares along one arm or spine, weight forward, eyes locked on the camera, hair and hem lifting as edges.'],
      ['slash', '베기 — 궤적이 남는 순간', 'A committed cut frozen at full extension; the cutting line is drawn by her whole body, cloth and hair trailing the arc.'],
      ['guard', '중단 — 겨눔', 'A poised, level guard toward the viewer, feet set, absolute calm; every line of her design points straight at the camera.'],
      ['leap', '도약 — 내려베기 직전', 'Airborne, raised for a downward cut, the ground far below, cloth and hair lifted into blade shapes.']
    ],
    spear: [
      ['thrust', '찌르기 — 한 점으로', 'A full-extension thrust toward the camera side, rear foot planted; her entire body reads as one straight line ending in a point.'],
      ['sweep', '후리기 — 넓게 쓸기', 'A wide sweeping arc, hair and cloth following the long line, the tip\u2019s path readable across the frame.'],
      ['plant', '꽂기 — 세워 서다', 'Standing tall as a planted banner, weight centered, the vertical of her design unbroken from crown to heel.'],
      ['throw', '던지기 — 놓는 순간', 'The instant of a throw: arm fully extended, the point still close to her hand, body twisted along the line of flight.']
    ],
    blunt: [
      ['overhead', '내려찍기 — 머리 위로', 'Wound up at the top of an overhead swing, shoulders and hips loaded, mass gathered in fists and shoulders, ground cracking below.'],
      ['shoulder', '어깨에 걸침', 'Weight resting on one hip, relaxed and dangerous, heavy ornaments hanging still, direct gaze.'],
      ['impact', '착탄 — 땅을 치는 순간', 'The beat of impact: dust and fragments lifting from the ground, her stance braced and low, mass driven downward.'],
      ['swing', '휘두르기 — 옆으로', 'A sideways swing at full extension, the heavy end of her design blurring at the end of the arc.']
    ],
    bow: [
      ['fulldraw', '만작 — 시위를 당김', 'Full draw at anchor, string-line at her cheek, aimed just off the camera, absolute stillness in a tensed curve.'],
      ['release', '발사 — 놓는 순간', 'The instant after release: the string-line still vibrating, an arrow as a streak leaving the frame, her hand open.'],
      ['volley', '연사 — 화살이 하늘에', 'Several arrows already in the air above her as she nocks the next, motion in hair and cloth.'],
      ['rest', '활을 내림', 'The curve relaxed after a shot, quiver and arrows worn on her body visible, gaze following the arrow.']
    ],
    armor: [
      ['bulwark', '막아서기 — 앞을 가림', 'Planted squarely between the viewer and something behind her, shield-face or armored forearm raised, feet wide, calm unbroken gaze over the guard.'],
      ['brace', '버티기 — 충격을 받음', 'The beat of absorbing a blow: sparks or dust breaking against her armor, heels dug in, body leaning into the impact without giving ground.'],
      ['bash', '밀쳐내기 — 방패로 침', 'Driving forward shoulder-first behind her armored guard, the plates of her design leading the motion, hair and cloth swept back.'],
      ['vigil', '지킴 — 서서 버팀', 'Standing watch at rest, armor worn openly and whole, one hand on the rim or crest of her armor-self, steady eyes toward the camera.']
    ],
    relic: [
      ['invoke', '발동 — 힘을 부름', 'The relic-self activating: light gathering in her regalia, her face lit from below, the object\u2019s shape glowing on her body.'],
      ['shield', '막기 — 앞에 세움', 'The relic\u2019s form raised as a ward between her and the viewer, braced stance, calm face above it.'],
      ['throw', '던지기 — 놓는 순간', 'The relic just released from her hand, still close, spinning or flaring, her body twisted from the throw.'],
      ['carry', '들고 나아감', 'Walking toward the camera with the relic worn openly as regalia, cloak and hair moving, steady eyes.']
    ]
  };

  /* 외형 — 비면 자동. 앞선 생성기(pkm-atelier)의 세부 선택을 다섯 묶음으로 가져왔다.
     장갑·장비 묶음은 뺐다(여기는 무기가 곧 사람이라 장비 개념이 없다). 자동일 때 신화권이 얼굴 계통을 정한다.
     첫 칸은 얼굴 계통이어야 한다 — 검사와 자동 규칙이 PARAMS[0] 을 본다 */
  var PARAM_GROUPS = [
    ['base', '기본', '나이·얼굴 계통·옷 방향. 비우면 신화권과 무기가 정한다.'],
    ['build', '체형', '체형이 큰 방향이고 세부값은 그 범위에서 조절한다. 보통·균형은 초기화가 아니다.'],
    ['face', '얼굴', '얼굴 인상보다 구체적인 윤곽·크기·각도가 우선한다. 세부값은 그 부위만 바꾼다.'],
    ['hair', '머리', '스타일의 구조가 우선한다. 길이는 풀었을 때, 머릿결은 한 올의 굵기, 볼륨은 전체 부피.'],
    ['shot', '구도', '실루엣·포즈 성격·시점·프레임·렌즈. 카드 규격(세로 전신, 얼굴이 카메라로)은 그 위에서 지킨다.']
  ];
  /* 체형 낱말(2026-11-12 화풍공방 core v6 — 삼국지에서 만든 두 체형, 사용자 「pkm,myth은 그림 없어도 추가해줘」 · 「공통으로 다 넣어주면 돼」).
     끝의 core 블록이 같은 열쇠를 core 글로 덮는다. 체형 선택지의 값은 이 영어 글 그대로(값이 지시문에 「Body type: …」 로 실린다) */
  var VOCAB_EN = { body: {
    lean_toned: "lean and toned — a slim, firm waist with softly defined vertical abs and lightly sculpted arms and shoulders, a full bust",
    petite_voluptuous: "petite and short in stature yet voluptuous — a very full, heavy bust, a narrow waist and generously rounded hips on a small, compact frame, with realistic thighs and legs"
  } };
  var PARAMS = [
    { key: "ethnicity", ko: "얼굴 계통", label: "Facial ethnicity", group: "base", auto: {"norse": "Nordic", "greek": "Mediterranean", "korea": "Korean", "china": "Chinese", "japan": "Japanese", "india": "South Asian", "egypt": "North African and Egyptian", "westasia": "Middle Eastern", "celtic": "Irish and Celtic British", "america": "Indigenous Latin American", "knight": "Western European"},
      options: [["", "자동 — 신화권에 맞춤"], ["East Asian", "East Asian — 동아시아 계열"], ["Korean", "Korean — 한국계"], ["Japanese", "Japanese — 일본계"], ["Chinese", "Chinese — 중국계"], ["Southeast Asian", "Southeast Asian — 동남아 계열"], ["Central Asian", "Central Asian — 중앙아시아 계열"], ["South Asian", "South Asian — 남아시아 계열"], ["Middle Eastern", "Middle Eastern — 중동 계열"], ["European", "European — 유럽 계열"], ["Nordic", "Nordic — 북유럽 계열"], ["Mediterranean", "Mediterranean — 지중해 계열"], ["Slavic", "Slavic — 슬라브 계열"], ["Latin American", "Latin American — 라틴 계열"], ["African", "African — 아프리카 계열"], ["mixed East Asian and European", "Mixed (EA×EU) — 동아시아·유럽 혼혈"], ["__custom__", "직접 입력… — 원하는 계통 직접 작성"]] },
    { key: "age", ko: "나이 인상", label: "Apparent age", group: "base",
      options: [["", "자동 — 자동 결정"], ["20s", "20s — 20대 성인"], ["30s", "30s — 30대 성인"], ["40s", "40s — 40대 성인"], ["mature adult", "Mature Adult — 성숙하고 연륜 있는 성인"], ["youthful adult", "Youthful — 동안 (성인이되 어려 보이는 얼굴)"], ["__custom__", "직접 입력… — 원하는 나이 인상 직접 작성"]] },
    { key: "outfit", ko: "옷 방향", label: "Outfit direction", group: "base",
      options: [["", "자동 — 무기의 재질과 신화권 언어"], ["battle dress", "전투 드레스"], ["light armor over cloth", "천 위에 가벼운 갑옷"], ["ceremonial robes", "의식용 예복"], ["practical warrior wear", "실용적인 전사 복장"], ["regal and ornate", "화려한 왕족풍"], ["__custom__", "직접 입력"]] },
    { key: "body", ko: "체형", label: "Body type", group: "build",
      options: [["", "자동 — 무기에 맞춤"], ["slender", "Slender — 가늘고 슬림한 체형"], ["athletic", "Athletic — 탄탄한 운동형 체형"], ["curvy", "Curvy — 허리와 골반 곡선이 강조된 체형"], ["glamorous", "Glamorous — 풍만하고 화려한 체형"], ["muscular", "Muscular — 근육이 뚜렷한 체형"], ["heavy-built", "Heavy-built — 중후하고 묵직한 체형"], ["tall and lean", "Tall & Lean — 장신의 길고 슬림한 체형"], ["petite", "Petite — 작고 아담한 체형"], ["hourglass", "Hourglass — 허리가 잘록한 모래시계형"], ["voluptuous", "Voluptuous — 굴곡이 크고 육감적인 체형"], ["toned", "Toned — 군살 없이 잔근육이 잡힌 체형"], ["wiry", "Wiry — 가늘지만 단단한 체형"], ["soft-figured", "Soft-figured — 부드럽고 살집 있는 체형"], ["pear-shaped", "Pear-shaped — 하체에 무게가 실린 체형"], ["inverted triangle", "Inverted Triangle — 어깨가 넓고 하체가 좁은 역삼각형"], ["stocky", "Stocky — 짧고 다부진 체형"], ["statuesque", "Statuesque — 크고 당당한 조각상 같은 체형"], ["broad-shouldered", "Broad-shouldered — 어깨가 특히 넓은 체형"], ["burly", "Burly — 크고 두꺼운 거구"], ["lanky", "Lanky — 키만 크고 마른 체형"], ["barrel-chested", "Barrel-chested — 흉곽이 통처럼 두꺼운 체형"], ["rangy", "Rangy — 길고 유연한 근육질"], [VOCAB_EN.body.lean_toned, "Lean & Toned — 슬림 근육형 · 군살 없이 날씬하고 은은한 복근"], [VOCAB_EN.body.petite_voluptuous, "Petite & Voluptuous — 아담한 풍만형 · 작은 키에 큰 볼륨"], ["__custom__", "직접 입력… — 원하는 체형 직접 작성"]] },
    { key: "height", ko: "키 인상", label: "Height impression", group: "build",
      options: [["", "자동 — 전체 비율에서 자동 결정"], ["short", "Short — 비교적 작은 키 인상"], ["average", "Average — 평균적인 키 인상"], ["tall", "Tall — 장신 인상"], ["very tall", "Very Tall — 매우 큰 키 인상"], ["__custom__", "직접 입력… — 원하는 키/비율 직접 작성"]] },
    { key: "shoulder", ko: "어깨", label: "Shoulder build", group: "build",
      options: [["", "자동 — 자동 결정"], ["narrow", "Narrow — 좁은 어깨"], ["average", "Average — 평균적인 어깨"], ["broad", "Broad — 넓은 어깨"], ["__custom__", "직접 입력…"]] },
    { key: "torso", ko: "상체·흉곽", label: "Torso and chest build", group: "build",
      options: [["", "자동 — 자동 결정"], ["slim", "Slim — 얇고 가벼운 상체"], ["balanced", "Balanced — 균형 잡힌 상체"], ["full", "Full — 풍만한 상체"], ["powerful", "Powerful — 넓고 강한 흉곽"], ["v-taper", "V-taper — 어깨에서 허리로 급히 좁아지는 상체"], ["full bust", "Full Bust — 가슴 볼륨이 뚜렷한 상체"], ["__custom__", "직접 입력…"]] },
    { key: "torsoLength", ko: "몸통 길이", label: "Torso length", group: "build",
      options: [["", "자동 — 자동 결정"], ["short", "Short — 짧은 몸통"], ["balanced", "Balanced — 보통"], ["long", "Long — 긴 몸통"], ["__custom__", "직접 입력…"]] },
    { key: "waistHip", ko: "허리·골반", label: "Waist and hip silhouette", group: "build",
      options: [["", "자동 — 자동 결정"], ["straight", "Straight — 직선적인 실루엣"], ["athletic", "Athletic — 운동형 허리/골반"], ["balanced", "Balanced — 균형형"], ["hourglass", "Hourglass — 허리가 잘록한 모래시계형"], ["curvy", "Curvy — 골반 곡선이 강조된 형태"], ["narrow-hipped", "Narrow-hipped — 골반이 좁은 형태"], ["broad-hipped", "Broad-hipped — 골반이 넓게 벌어진 형태"], ["__custom__", "직접 입력…"]] },
    { key: "legs", ko: "다리 비율", label: "Leg proportion", group: "build",
      options: [["", "자동 — 자동 결정"], ["balanced", "Balanced — 균형형"], ["long", "Long — 긴 다리"], ["very long", "Very Long — 매우 긴 다리"], ["powerful", "Powerful — 굵고 힘 있는 다리"], ["__custom__", "직접 입력…"]] },
    { key: "lowerBody", ko: "하체 굵기", label: "Lower-body build", group: "build",
      options: [["", "자동 — 자동 결정"], ["slender", "Slender — 가는 하체"], ["balanced", "Balanced — 보통"], ["full", "Full — 굵은 하체"], ["__custom__", "직접 입력…"]] },
    { key: "measurements", ko: "신체 치수 B/W/H", label: "Body measurements", group: "build",
      options: [["", "자동 — 자동 결정"], ["__custom__", "직접 입력…"]] },
    { key: "faceCharacter", ko: "얼굴 인상", label: "Facial character", group: "face",
      options: [["", "자동 — 자동 결정"], ["elegant", "Elegant — 우아하고 정제된 인상"], ["cool", "Cool — 차갑고 세련된 인상"], ["sharp", "Sharp — 예리하고 공격적인 인상"], ["mature", "Mature — 성숙하고 안정된 인상"], ["soft", "Soft — 부드럽고 온화한 인상"], ["glamorous", "Glamorous — 화려하고 매력적인 인상"], ["rugged", "Rugged — 거칠고 강인한 인상"], ["stoic", "Stoic — 무표정하고 절제된 인상"], ["weathered", "Weathered — 풍상을 겪은 거친 인상"], ["boyish", "Boyish — 앳되고 장난기 있는 인상"], ["regal", "Regal — 위엄 있고 고압적인 인상"], ["cute", "Cute — 귀엽고 사랑스러운 인상"], ["doll-like", "Doll-like — 인형처럼 정제된 인상"], ["cheerful", "Cheerful — 밝고 명랑한 인상"], ["innocent", "Innocent — 맑고 순수해 보이는 인상"], ["friendly", "Friendly — 다가가기 쉬운 인상"], ["sleepy-eyed", "Sleepy-eyed — 나른한 인상"], ["refined", "Refined — 단정하고 세련된 인상"], ["fierce", "Fierce — 사납고 거센 인상"], ["exotic", "Exotic — 이국적인 인상"], ["androgynous", "Androgynous — 중성적인 인상"], ["melancholic", "Melancholic — 어딘가 쓸쓸한 인상"], ["__custom__", "직접 입력… — 원하는 얼굴 인상 직접 작성"]] },
    { key: "skinTone", ko: "피부 톤", label: "Skin tone", group: "face",
      options: [["", "자동 — 자동 결정"], ["pale", "Pale — 매우 밝은 피부"], ["light", "Light — 밝은 피부"], ["medium", "Medium — 중간 피부톤"], ["tan", "Tan — 태닝된 피부"], ["deep", "Deep — 짙은 피부톤"], ["__custom__", "직접 입력…"]] },
    { key: "faceShape", ko: "얼굴형", label: "Face shape", group: "face",
      options: [["", "자동 — 자동 추론"], ["oval", "Oval — 균형 잡힌 타원형"], ["angular", "Angular — 각지고 선명한 얼굴형"], ["heart-shaped", "Heart-shaped — 이마가 넓고 턱이 가는 하트형"], ["elongated", "Elongated — 길고 세련된 얼굴형"], ["compact", "Compact — 짧고 응축된 얼굴형"], ["softly rounded", "Softly Rounded — 부드럽고 둥근 얼굴형"], ["sharp", "Sharp — 턱선과 골격이 날카로운 얼굴형"], ["__custom__", "직접 입력… — 얼굴형 직접 작성"]] },
    { key: "eyeShape", ko: "눈매", label: "Eye shape", group: "face",
      options: [["", "자동 — 자동 결정"], ["narrow", "Narrow — 가늘고 날카로운 눈"], ["almond", "Almond — 아몬드형 눈"], ["large", "Large — 큰 눈"], ["sharp", "Sharp — 강하게 치켜올라간 눈"], ["drooping", "Drooping — 살짝 처진 부드러운 눈"], ["upturned", "Upturned — 끝이 올라간 눈"], ["__custom__", "직접 입력…"]] },
    { key: "eyeColor", ko: "눈동자 색 · 오른쪽", label: "Eye color", group: "face",
      options: [["", "자동 — 무기에 맞춤"], ["red", "Red — 적색"], ["crimson", "Crimson — 진홍색"], ["amber", "Amber — 호박색"], ["gold", "Gold — 금색"], ["orange", "Orange — 주황색"], ["green", "Green — 녹색"], ["teal", "Teal — 청록색"], ["pale blue", "Pale Blue — 옅은 하늘색"], ["blue", "Blue — 청색"], ["navy", "Navy — 짙은 남색"], ["purple", "Purple — 보라색"], ["lavender", "Lavender — 연보라"], ["pink", "Pink — 분홍색"], ["gray", "Gray — 회색"], ["silver", "Silver — 은색"], ["brown", "Brown — 갈색"], ["black", "Black — 검은색"], ["__custom__", "직접 입력…"]] },
    { key: "eyeColor2", ko: "오드아이 · 왼쪽 눈", label: "Left eye color (heterochromia)", group: "face",
      options: [["", "사용 안 함 — 양쪽 같은 색"], ["red", "Red — 적색"], ["crimson", "Crimson — 진홍색"], ["amber", "Amber — 호박색"], ["gold", "Gold — 금색"], ["orange", "Orange — 주황색"], ["green", "Green — 녹색"], ["teal", "Teal — 청록색"], ["pale blue", "Pale Blue — 옅은 하늘색"], ["blue", "Blue — 청색"], ["navy", "Navy — 짙은 남색"], ["purple", "Purple — 보라색"], ["lavender", "Lavender — 연보라"], ["pink", "Pink — 분홍색"], ["gray", "Gray — 회색"], ["silver", "Silver — 은색"], ["brown", "Brown — 갈색"], ["black", "Black — 검은색"], ["__custom__", "직접 입력… — 원하는 색 직접 작성"]] },
    { key: "expression", ko: "표정", label: "Expression", group: "face",
      options: [["", "자동 — 자동 결정"], ["calm", "Calm — 차분함"], ["serious", "Serious — 진지함"], ["confident", "Confident — 자신감"], ["cold", "Cold — 차갑고 냉정함"], ["gentle", "Gentle — 부드러움"], ["smirk", "Smirk — 옅은 비웃음/미소"], ["fierce", "Fierce — 강렬하고 사나움"], ["stoic", "Stoic — 감정을 절제한 무표정"], ["__custom__", "직접 입력…"]] },
    { key: "faceLength", ko: "얼굴 길이", label: "Face length", group: "face",
      options: [["", "자동 — 자동 결정"], ["short", "Short — 짧은 얼굴"], ["balanced", "Balanced — 보통"], ["long", "Long — 긴 얼굴"], ["__custom__", "직접 입력…"]] },
    { key: "faceWidth", ko: "얼굴 폭", label: "Face width", group: "face",
      options: [["", "자동 — 자동 결정"], ["narrow", "Narrow — 좁은 얼굴"], ["medium", "Medium — 보통"], ["wide", "Wide — 넓은 얼굴"], ["__custom__", "직접 입력…"]] },
    { key: "jaw", ko: "턱선 · 턱끝", label: "Jaw and chin", group: "face",
      options: [["", "자동 — 자동 결정"], ["soft rounded jaw", "Soft — 부드럽고 둥근 턱"], ["balanced jawline", "Balanced — 보통"], ["angular defined jaw", "Angular — 각지고 또렷한 턱"], ["square broad jaw", "Square — 넓고 각진 사각 턱"], ["narrow tapered chin", "Tapered — 아래로 갈수록 좁아지는 턱끝"], ["wide heavy chin", "Heavy — 넓고 묵직한 턱끝"], ["long chin with defined jaw", "Long — 턱끝이 길고 턱선이 또렷한"], ["receding soft chin", "Receding — 턱끝이 뒤로 물러난"], ["__custom__", "직접 입력…"]] },
    { key: "eyeSize", ko: "눈 크기", label: "Eye size", group: "face",
      options: [["", "자동 — 자동 결정"], ["small", "Small — 작은 눈"], ["medium", "Medium — 보통"], ["large", "Large — 큰 눈"], ["__custom__", "직접 입력…"]] },
    { key: "eyeTilt", ko: "눈꼬리 각도", label: "Eye tilt", group: "face",
      options: [["", "자동 — 자동 결정"], ["downturned outer corners", "Downturned — 처진 눈꼬리"], ["level outer corners", "Level — 수평"], ["upturned outer corners", "Upturned — 올라간 눈꼬리"], ["__custom__", "직접 입력…"]] },
    { key: "nose", ko: "코", label: "Nose", group: "face",
      options: [["", "자동 — 자동 결정"], ["small delicate nose", "Delicate — 작고 여린 코"], ["balanced nose", "Balanced — 보통"], ["prominent defined nose", "Prominent — 크고 또렷한 코"], ["straight slender bridge", "Straight — 곧고 가는 콧대"], ["aquiline nose with convex bridge", "Aquiline — 콧대가 볼록한 매부리코"], ["rounded soft tip", "Rounded Tip — 코끝이 둥근"], ["broad low bridge", "Broad Low — 콧대가 낮고 넓은"], ["short nose with upturned tip", "Upturned — 짧고 코끝이 들린"], ["long nose with low tip", "Long — 길고 코끝이 내려온"], ["__custom__", "직접 입력…"]] },
    { key: "lips", ko: "입술", label: "Lips", group: "face",
      options: [["", "자동 — 자동 결정"], ["thin lips", "Thin — 얇은 입술"], ["medium lips", "Medium — 보통"], ["full lips", "Full — 도톰한 입술"], ["fuller lower lip", "Fuller Lower — 아랫입술이 더 도톰한"], ["bow-shaped upper lip", "Bow — 윗입술이 활 모양인"], ["straight even lips", "Even — 굴곡 없이 곧은"], ["wide mouth", "Wide — 입이 넓은"], ["small mouth", "Small — 입이 작은"], ["__custom__", "직접 입력…"]] },
    { key: "hairColor", ko: "머리색", label: "Hair color", group: "hair",
      options: [["", "자동 — 무기에 맞춤"], ["white", "White — 흰색"], ["platinum", "Platinum — 백금색"], ["silver", "Silver — 은색"], ["ash blonde", "Ash Blonde — 애시 블론드"], ["blonde", "Blonde — 금발"], ["gold", "Gold — 금색"], ["orange", "Orange — 주황색"], ["red", "Red — 붉은색"], ["crimson", "Crimson — 진홍색"], ["pink", "Pink — 분홍색"], ["purple", "Purple — 보라색"], ["lavender", "Lavender — 연보라"], ["navy", "Navy — 짙은 남색"], ["blue", "Blue — 파란색"], ["teal", "Teal — 청록색"], ["mint", "Mint — 민트색"], ["green", "Green — 녹색"], ["brown", "Brown — 갈색"], ["black", "Black — 검은색"], ["__custom__", "직접 입력… — 원하는 색 직접 작성"]] },
    { key: "hairStyle", ko: "헤어스타일", label: "Hairstyle", group: "hair",
      options: [["", "자동 — 자동 결정"], ["bob", "Bob — 단정한 보브컷"], ["pixie cut", "Pixie Cut — 짧고 가벼운 픽시컷"], ["layered", "Layered — 층을 살린 레이어드"], ["ponytail", "Ponytail — 포니테일"], ["twin tail", "Twin Tail — 트윈테일"], ["wolf cut", "Wolf Cut — 층감이 강한 울프컷"], ["slicked back", "Slicked Back — 뒤로 넘긴 스타일"], ["wavy", "Wavy — 웨이브 헤어"], ["straight", "Straight — 곧은 생머리"], ["side ponytail", "Side Ponytail — 사이드 포니테일"], ["high ponytail", "High Ponytail — 높이 묶은 포니테일"], ["braid", "Single Braid — 한 갈래 땋은 머리"], ["twin braids", "Twin Braids — 양갈래 땋은 머리"], ["crown braid", "Crown Braid — 머리를 둘러 땋은 왕관형"], ["chignon", "Chignon — 단정하게 말아 올린 시뇽"], ["messy bun", "Messy Bun — 흐트러진 번"], ["top knot", "Top Knot — 정수리에 묶어 올린 번"], ["low bun", "Low Bun — 목덜미 낮은 번"], ["half-up", "Half-up — 반묶음"], ["space buns", "Space Buns — 양쪽 동그란 번"], ["hime cut", "Hime Cut — 히메컷"], ["asymmetric cut", "Asymmetric Cut — 좌우 길이가 다른 비대칭컷"], ["undercut", "Undercut — 옆/뒤를 밀어낸 언더컷"], ["side-shaved long hair", "Side-shaved Long — 한쪽만 밀고 나머지는 긴 머리"], ["curly", "Curly — 굵은 곱슬"], ["tight curls", "Tight Curls — 잔곱슬 / 아프로"], ["locs", "Locs — 로크스 / 드레드풍"], ["ringlet curls", "Ringlet Curls — 세로로 말린 드릴 컬"], ["finger waves", "Finger Waves — 레트로 웨이브"], ["feathered", "Feathered — 끝을 가볍게 친 페더컷"], ["blunt cut", "Blunt Cut — 끝을 일자로 자른 컷"], ["wet-look slick", "Wet-look Slick — 젖은 듯 넘긴 스타일"], ["windswept", "Windswept — 바람에 날린 듯한 스타일"], ["buzz cut", "Buzz Cut — 아주 짧게 민 머리"], ["crew cut", "Crew Cut — 짧고 단정한 크루컷"], ["side part", "Side Part — 가르마를 탄 단정한 컷"], ["fade", "Fade — 옆을 그라데이션으로 짧게 친 컷"], ["man bun", "Man Bun — 뒤로 묶어 올린 번"], ["swept back", "Swept Back — 뒤로 넘긴 볼륨 있는 스타일"], ["shaggy", "Shaggy — 덥수룩하게 흐트러진 컷"], ["mullet", "Mullet — 앞은 짧고 뒤만 긴 컷"], ["afro", "Afro — 둥글게 부풀린 아프로"], ["afro puffs", "Afro Puffs — 양쪽 아프로 퍼프"], ["box braids", "Box Braids — 가는 박스 브레이드"], ["cornrows", "Cornrows — 두피에 붙여 땋은 콘로"], ["fishtail braid", "Fishtail Braid — 한쪽으로 넘긴 피시테일"], ["beach waves", "Beach Waves — 느슨한 해변 웨이브"], ["__custom__", "직접 입력… — 헤어스타일 직접 작성"]] },
    { key: "hairLength", ko: "머리 길이", label: "Hair length", group: "hair",
      options: [["", "자동 — 자동 결정"], ["very short", "Very Short — 매우 짧은 머리"], ["short", "Short — 짧은 머리"], ["medium", "Medium — 중간 길이"], ["long", "Long — 긴 머리"], ["very long", "Very Long — 매우 긴 머리"], ["__custom__", "직접 입력… — 길이 직접 작성"]] },
    { key: "bangs", ko: "앞머리", label: "Bangs", group: "hair",
      options: [["", "자동 — 자동 결정"], ["none", "None — 앞머리 없음"], ["straight bangs", "Straight Bangs — 일자 앞머리"], ["side-swept bangs", "Side-swept Bangs — 옆으로 넘긴 앞머리"], ["curtain bangs", "Curtain Bangs — 커튼뱅"], ["long side bangs", "Long Side Bangs — 긴 사이드뱅"], ["long side bangs covering one eye", "One-eye Cover — 한쪽 눈을 덮는 긴 사이드뱅"], ["asymmetric bangs", "Asymmetric Bangs — 좌우 길이가 다른 앞머리"], ["parted bangs", "Parted Bangs — 가운데를 가른 앞머리"], ["choppy bangs", "Choppy Bangs — 끝을 불규칙하게 친 앞머리"], ["__custom__", "직접 입력…"]] },
    { key: "hairAccent", ko: "머리 삐침 · 잔머리", label: "Hair accent", group: "hair",
      options: [["", "자동 — 지정 안 함"], ["a single antenna strand standing up", "Antenna Strand — 안테나 헤어 한 가닥"], ["two antenna strands standing up", "Twin Antennae — 안테나 헤어 두 가닥"], ["a prominent cowlick", "Cowlick — 크게 뻗친 가마머리"], ["loose stray strands framing the face", "Stray Strands — 얼굴 옆 잔머리"], ["neatly kept, no stray strands", "Neat — 삐침 없이 정돈"], ["__custom__", "직접 입력… — 원하는 형태 직접 작성"]] },
    { key: "hairTexture", ko: "머릿결", label: "Hair texture", group: "hair",
      options: [["", "자동 — 자동 결정"], ["fine", "Fine — 가늘고 매끄러운"], ["medium", "Medium — 보통"], ["thick", "Thick — 굵고 뻣뻣한"], ["__custom__", "직접 입력…"]] },
    { key: "hairVolume", ko: "머리 볼륨", label: "Hair volume", group: "hair",
      options: [["", "자동 — 자동 결정"], ["flat", "Flat — 납작한"], ["moderate", "Moderate — 보통"], ["full", "Full — 풍성한"], ["__custom__", "직접 입력…"]] },
    { key: "parting", ko: "가르마", label: "Parting", group: "hair",
      options: [["", "자동 — 자동 결정"], ["center part", "Center — 가운데 가르마"], ["slight off-center part", "Slight off-center — 살짝 비낀 가르마"], ["deep side part", "Deep side — 깊은 옆 가르마"], ["no visible part", "None — 가르마 없음"], ["swept back", "Swept back — 뒤로 넘긴"], ["__custom__", "직접 입력…"]] },
    { key: "silhouette", ko: "전체 실루엣 성격", label: "Silhouette character", group: "shot",
      options: [["", "자동 — 무기에 맞춤"], ["aerodynamic", "Aerodynamic — 공기역학적이고 날렵함"], ["elegant", "Elegant — 우아하고 유려함"], ["aggressive", "Aggressive — 공격적이고 뾰족함"], ["heavy", "Heavy — 중장갑형의 묵직함"], ["tactical", "Tactical — 실전적이고 전술적"], ["regal", "Regal — 위엄 있고 장식적인 인상"], ["experimental", "Experimental — 실험기다운 이질적 형태"], ["minimal", "Minimal — 간결하고 절제된 형태"], ["__custom__", "직접 입력…"]] },
    { key: "poseCharacter", ko: "포즈 성격", label: "Pose character", group: "shot",
      options: [["", "자동 — 자동 결정"], ["neutral", "Neutral — 정적인 기본 자세"], ["heroic", "Heroic — 영웅적인 자세"], ["confident", "Confident — 자신감 있는 자세"], ["relaxed", "Relaxed — 힘을 뺀 자연스러운 자세"], ["combat-ready", "Combat-ready — 전투 준비 자세"], ["elegant", "Elegant — 우아한 자세"], ["__custom__", "직접 입력…"]] },
    { key: "viewAngle", ko: "시점", label: "View angle", group: "shot",
      options: [["", "자동 — 자동 결정"], ["front", "Front — 정면"], ["front three-quarter", "Front 3/4 — 정면 45도"], ["side", "Side — 측면"], ["rear three-quarter", "Rear 3/4 — 후면 45도"], ["__custom__", "직접 입력…"]] },
    { key: "frame", ko: "프레임", label: "Framing", group: "shot",
      options: [["", "자동 — 장면에 맞게"], ["environmental wide shot with the figure small in a large setting", "환경 중심 와이드"], ["full body with head and feet inside the frame", "전신"], ["three-quarter framing from the knees up", "무릎 위"], ["waist-up framing", "허리 위"], ["chest-up framing", "가슴 위"], ["close face framing", "얼굴 클로즈업"], ["a detail framing on the hands and the weapon", "손·소품 디테일"], ["__custom__", "직접 입력"]] },
    { key: "lens", ko: "렌즈 느낌", label: "Lens", group: "shot",
      options: [["", "자동 — 장면에 맞게"], ["wide 24mm feel with mild perspective stretch", "광각 · 24mm 느낌"], ["35mm documentary feel", "준광각 · 35mm 느낌"], ["natural 50mm feel", "표준 · 50mm 느낌"], ["85mm portrait compression", "준망원 · 85mm 느낌"], ["135mm telephoto compression", "망원 · 135mm 느낌"], ["__custom__", "직접 입력"]] }
  ];

  /* 체형·헤어스타일 견본 그림과 색 팔레트 — 앞 저장소(atelier)가 Pages 에 올려 둔 65장을 그대로 쓴다.
     검사에서는 browser-harness 가 이 주소를 img/figure-previews/ 로 돌린다(atelier/assets/figures 를 복사해 둔다).
     값을 파일 이름으로 바꾸는 규칙: 공백 → '-', body-female-<값>.png · hair-female-<값>.png */
  var FIGURE_BASE = 'https://polos0117.github.io/atelier/assets/figures/';
  var FIGURE_VALUES = { body: ["slender", "athletic", "curvy", "glamorous", "muscular", "heavy-built", "tall and lean", "petite", "hourglass", "voluptuous", "toned", "wiry", "soft-figured", "pear-shaped", "inverted triangle", "stocky", "statuesque", VOCAB_EN.body.lean_toned, VOCAB_EN.body.petite_voluptuous],
    hairStyle: ["bob", "pixie cut", "layered", "ponytail", "twin tail", "wolf cut", "slicked back", "wavy", "straight", "side ponytail", "high ponytail", "braid", "twin braids", "crown braid", "chignon", "messy bun", "top knot", "low bun", "half-up", "space buns", "hime cut", "asymmetric cut", "undercut", "side-shaved long hair", "curly", "tight curls", "locs", "ringlet curls", "finger waves", "feathered", "blunt cut", "wet-look slick", "windswept"] };
  /* 견본 그림이 아직 없는 체형 — 견본 칸에 글자만(그림 주소를 만들지 않는다). 2026-11-12 core v6 두 체형, 사용자 「그림 없어도 추가해줘」 */
  var FIGURE_NOPIC = { body: [VOCAB_EN.body.lean_toned, VOCAB_EN.body.petite_voluptuous] };
  var COLOR_KEYS = { hairColor: 1, eyeColor: 1, eyeColor2: 1 };
  var COLOR_HEX = {"white": "#F2F2F2", "platinum": "#E4E6EA", "silver": "#C8CCD2", "ash blonde": "#C9BBA0", "blonde": "#E3C574", "gold": "#D8A72B", "amber": "#C87E24", "orange": "#D97524", "red": "#C0392B", "crimson": "#8E1B2B", "pink": "#E08AA8", "purple": "#7E5AA8", "lavender": "#B9A6DE", "pale blue": "#9EC7E8", "blue": "#2F6FD0", "navy": "#1E3A6E", "teal": "#1F8A8A", "mint": "#7FD8C0", "green": "#2E9E5B", "brown": "#7A5230", "gray": "#8A8F98", "black": "#14161A"};

  /* ── 일상컷 — 앞 생성기(pkm-atelier)의 자세·방향·강도 축을 가져왔다. 일상컷은 액션 그림을 첨부해 같은 사람으로 만든다 — 외형 표는 안 쓴다.
     장면(시대·장소·하는 일·의상)은 여기 없다 — data/casual-tree.json(트리 표)·lib/casual-tree.js 가 쥔다(2026-10-29, game-atelier 에서 옮김).
     예전 갈래·예시 표(CASUAL_CATS·CASUAL_EXAMPLES·CASUAL_EX_NOTE)는 트리의 추천 조합·옷·예전 기록 변환표로 옮기고 지웠다.
     직업 현장·대장간·수련장·세시·신화 유적은 트리의 장소 묶음, 무기 모티브 에디토리얼은 화보(무대·환상)로 — 무기는 옷이 아니라 장신구·사물로(사용자 2026-10-29) */
  /* 무예 수련·세시 제례 — 무기 종류·신화 지역에 맞춘 한 줄(2026-10-26) */
  var CASUAL_PRACTICE = {
    sword: "a wooden or bamboo practice sword, never a sharpened blade",
    spear: "a long wooden practice staff with a padded tip",
    blunt: "a padded practice club or a weighted wooden training baton",
    bow: "a plain practice bow with blunt target arrows",
    armor: "a padded training shield and soft arm guards",
    relic: "a soft, blunt practice version of her weapon's general shape, or a fan or ribbon for a flowing form"
  };
  var CASUAL_RITES = {
    norse: "a Midsummer bonfire, Yule candles and evergreen boughs, or a winter-solstice feast table",
    greek: "a harvest offering of olives, grapes and bread, or a candlelit spring procession",
    korea: "a Seollal ancestral table, Chuseok songpyeon on pine needles, or the first full-moon bonfire",
    china: "Lunar New Year dumplings and red lanterns, the Mid-Autumn mooncake table, or Qingming offerings",
    japan: "Obon lanterns and floating lights, a New Year shrine visit, or a Tanabata bamboo branch with paper strips",
    india: "Diwali clay lamps and rangoli patterns, or Holi colour powder in the morning",
    egypt: "a Sham el-Nessim spring picnic, or a Nile-side lantern evening",
    westasia: "a Nowruz table with sprouted greens, painted eggs and a mirror, or a Yalda night with pomegranates",
    celtic: "a Samhain bonfire and carved turnip lanterns, or Beltane flowers on a hawthorn branch",
    america: "a Day of the Dead ofrenda with marigolds and candles, or a harvest-moon gathering",
    knight: "a May Day garland and village fair, Candlemas candles, or a Twelfth Night feast"
  };
  /* 강도 축 — AUTO 면 안 붙는다. [값] → [한국어 설명, 영어 문장] */
  var CASUAL_AXES = ["overall_intensity", "skin_exposure", "action_level", "weapon_influence", "separates_preference"];
  var CASUAL_AXIS_OPTIONS = {"overall_intensity": ["AUTO", "restrained", "sensual", "bold", "strong"], "skin_exposure": ["AUTO", "low", "moderate", "bold"], "action_level": ["AUTO", "mostly posed", "balanced", "mostly active"], "weapon_influence": ["AUTO", "subtle", "balanced", "strong"], "separates_preference": ["AUTO", "balanced", "prefer separates", "strongly prefer separates"]};
  var CASUAL_AXIS_LABELS = {"overall_intensity": ["Overall Intensity", "전체 강도"], "skin_exposure": ["Skin Exposure", "피부 노출 정도"], "action_level": ["Action Level", "액션 비중"], "weapon_influence": ["Weapon Motif Influence", "무기 모티브 영향도"], "separates_preference": ["Separates Preference", "분리형 의상 선호"]};
  var CASUAL_AXIS_GUIDES = {"overall_intensity": {"restrained": ["의상과 태도를 차분하게 절제해요. 노출량은 별도 선택이에요.", "understated styling and restrained demeanor; exposure is separate"], "sensual": ["부드러운 옷의 흐름과 여유 있는 몸짓으로 관능미를 표현해요.", "sensual fabric drape and relaxed expressive posture; no automatic extra exposure"], "bold": ["대담한 의상선과 자신감 있는 태도로 강도를 높여요.", "bold outfit lines and confident demeanor; honor chosen coverage"], "strong": ["선택한 장면 안에서 의상·태도의 존재감을 가장 강하게 해요.", "maximal styling presence within the scene; retain chosen exposure and anatomy"]}, "skin_exposure": {"low": ["목·손 정도의 제한된 노출이에요. 직접 지정한 의상이 우선해요.", "mostly covered clothing, limited neck/hand exposure unless outfit is explicit"], "moderate": ["팔이나 종아리 등 일부 부위를 드러내요. 가슴·골반은 가려요.", "some exposed arms or lower legs, with chest and pelvis covered"], "bold": ["어깨·등·복부·다리에서 장면에 맞는 부위를 더 드러내요. 가슴·골반은 가려요.", "more scene-appropriate shoulder, back, midriff or leg exposure; cover chest and pelvis"]}, "action_level": {"mostly posed": ["한 장 안에서 잠시 멈추거나 자세를 유지하는 순간이에요.", "a paused or held moment of the selected activity"], "balanced": ["자세를 읽기 쉬운 가벼운 동작의 한 순간이에요. 컷 수 비율이 아니에요.", "a readable moment of gentle movement, not a ratio of multiple images"], "mostly active": ["선택한 활동을 실제로 수행하는 중간 순간이에요. 포즈 선택과 충돌하면 포즈를 유지해요.", "an active mid-action moment compatible with the selected pose"]}, "weapon_influence": {"subtle": ["무기를 떠올리게 하는 작은 장신구 하나만 둬요. 옷에는 넣지 않아요.", "one small weapon-themed accessory, never in the clothing"], "balanced": ["무기를 떠올리게 하는 장신구나 주변 사물 두 가지 안팎. 옷에는 넣지 않아요.", "a few weapon-themed accessories or objects in the scene, never in the clothing"], "strong": ["무기 모티브를 장신구·소품·주변 사물에서 분명하게. 옷의 색·무늬·재단에는 넣지 않아요.", "clearly recognizable weapon motifs in accessories, props and objects around her, never in the clothing's colours, patterns or cut"]}, "separates_preference": {"balanced": ["장면에 맞춰 원피스나 상하의 조합을 선택해요. 둘을 겹치라는 뜻은 아니에요.", "choose either a one-piece outfit or separates to suit the scene"], "prefer separates": ["명시한 의상이 없으면 상의·하의를 나눈 조합을 선호해요.", "prefer separate top and bottom unless outfit is explicitly specified"], "strongly prefer separates": ["명시한 의상이 없으면 상의·하의 조합을 기본으로 해요.", "use separate top and bottom by default; explicit outfit takes priority"]}};
  /* 자세·방향·표정 — 일상컷 장면 축. [key, 한국어] 와 key → 영어 문장 */
  var CASUAL_POSES = [
    ["", "자동 — 장면에 맞게"],
    ["standing_relaxed", "편하게 선 자세"],
    ["standing_formal", "반듯하게 서기"],
    ["contrapposto", "한쪽 다리에 무게 싣기"],
    ["hand_on_hip", "허리에 손"],
    ["arms_crossed", "팔짱"],
    ["sitting", "의자에 앉기"],
    ["sitting_floor", "바닥에 앉기"],
    ["kneeling", "무릎을 댄 자세"],
    ["leaning_wall", "벽에 기대기"],
    ["leaning_furniture", "가구에 기대기"],
    ["walking", "걷기"],
    ["mid_stride", "걸음 중간"],
    ["stretching", "기지개"],
    ["bending_over", "상체 숙이기"],
    ["on_tiptoe", "발끝 세우기"],
    ["hands_in_hair", "머리 정리하기"], ["finger_to_lips", "손가락 하나로 쉿"], ["thumbs_up", "엄지 척"], ["offering_food", "간식 건네기"], ["watering", "물 주기"],
    ["carrying_something", "물건 들기"],
    ["mid_action", "동작 한가운데"],
    ["squatting", "쪼그려 앉기"],
    ["one_knee_up", "한쪽 무릎 세워 앉기"],
    ["side_sitting", "다리를 옆으로 두고 앉기"],
    ["cross_legged", "책상다리로 앉기"],
    ["perched_seat", "걸터앉기"],
    ["turning_back", "돌아보는 순간"],
    ["waving", "가볍게 손 흔들기"],
    ["holding_cup", "컵 들고 쉬기"],
    ["reading_book", "책 읽기"],
    ["preparing_food", "음식 준비하기"],
    ["taking_photo", "사진 찍기"],
    ["adjusting_bag", "가방끈 고쳐 메기"],
    ["checking_map", "지도 펼쳐 보기"],
    ["dance_step", "작은 댄스 스텝"]
  ];
  var CASUAL_POSE_EN = {"offering_food": "Offer a small treat or food bowl toward the scene's companion, keeping hands and companion separate.", "watering": "Tilt a small watering can toward plants with a clear grip and believable balance.", "finger_to_lips": "Raise one index finger upright against her lips in a playful 'shh' gesture, the other fingers softly curled; the hand stays close to her face without hiding it.", "thumbs_up": "Give a confident thumbs-up with one hand raised beside her shoulder, the thumb pointing straight up and the other fingers curled into the palm; the hand stays inside the frame and never hides her face.", "standing_relaxed": "Stand at ease with relaxed shoulders and naturally balanced feet.", "standing_formal": "Stand upright with a balanced stance and a composed posture.", "contrapposto": "Rest weight on one leg with the opposite knee relaxed in natural contrapposto.", "hand_on_hip": "Place one hand on the hip and let the other arm rest naturally or support the scene's prop.", "arms_crossed": "Fold the arms comfortably across the torso with readable hands.", "sitting": "Sit naturally on a chair or bench with supported feet and readable hands.", "sitting_floor": "Sit on the floor or a mat with both legs in front of the hips — stretched out or knees loosely raised — two separate legs and both feet in view, heels resting on the floor.", "kneeling": "Kneel for a low task: both knees on the floor, shins lying flat and parallel behind them, both feet behind the hips with the tops of the feet on the floor and the soles facing up.", "leaning_wall": "Lean a shoulder or the back lightly against a wall while keeping balance through the feet.", "leaning_furniture": "Rest a hand or forearm on a table, counter or railing in a relaxed supported pose.", "walking": "Walk at a comfortable pace with a natural step and arm swing.", "mid_stride": "Capture a clear mid-stride step with believable weight transfer.", "stretching": "Stretch the arms and upper back gently in a comfortable everyday motion.", "bending_over": "Bend forward slightly to examine or reach a low object with a balanced stance.", "on_tiptoe": "Rise slightly onto the toes to reach a higher object without changing limb proportions.", "hands_in_hair": "Use the hands to tidy the established hairstyle without changing its cut or length.", "carrying_something": "Carry the scene's bag, basket or box with believable hand contact and weight.", "mid_action": "Capture the selected activity already in progress with a readable natural gesture.", "squatting": "Squat comfortably to interact at a lower height with balanced feet.", "one_knee_up": "Sit on a mat with one knee raised and that foot flat on the floor, the other leg folded flat in front, and an arm resting on the raised knee; both feet in view.", "side_sitting": "Side-sit on a mat: hips on the mat, both knees bent and pointing to the same side, both lower legs folded back so the two feet lie side by side next to the opposite hip; torso upright.", "cross_legged": "Sit cross-legged on a floor cushion: knees open to either side, shins crossed in front of the hips, each foot tucked under the opposite knee with its outer edge on the cushion; relaxed shoulders and readable hands.", "perched_seat": "Perch on a low ledge or bench with the feet resting naturally below.", "turning_back": "Pause mid-step and turn the head and shoulders gently back over one shoulder — a quarter turn at most, face in three-quarter or profile — without twisting the torso unnaturally.", "waving": "Raise one hand near shoulder height in a friendly small wave.", "holding_cup": "Hold a cup comfortably in one or both hands during a quiet break.", "reading_book": "Hold an open book with readable finger placement and look toward its pages.", "preparing_food": "Work at a kitchen counter, stirring a bowl or arranging ingredients with clearly separated hands and utensils.", "taking_photo": "Hold a camera with both hands to photograph a subject in the scene.", "adjusting_bag": "Adjust a shoulder strap with one hand while supporting the travel bag naturally.", "checking_map": "Hold a folded-out route map in both hands while checking the surroundings.", "dance_step": "Take a small rhythmic dance step with coordinated arms and balanced feet."};
  var CASUAL_ORIENTS = [
    ["", "AUTO — 자동"],
    ["front", "front — 정면"],
    ["front_3q", "front three-quarter — 앞 3/4"],
    ["side", "side profile — 측면"],
    ["rear_3q", "rear three-quarter — 뒤 3/4"],
    ["back", "back view — 뒷태"],
    ["over_shoulder", "over shoulder — 뒤돌아보기"],
    ["seated_twist", "seated twist — 앉은 비틀기"],
    ["walking_away", "walking away — 멀어지는 방향"],
    ["turning_midmotion", "turning mid-motion — 움직임 중 회전"],
    ["low_angle", "low angle — 아래에서 올려다본 각도"],
    ["high_angle", "high angle — 위에서 내려다본 각도"],
    ["leaning_forward", "leaning forward — 앞으로 기울인 상체"],
    ["leaning_back", "leaning back — 뒤로 젖힌 상체"],
    ["crouching", "crouching — 쪼그린 자세"],
    ["reclining", "reclining — 기대 누운 자세"],
    ["reaching_up", "reaching up — 위로 손 뻗기"],
    ["looking_down", "looking down — 시선을 아래로"],
    ["looking_away", "looking away — 시선을 밖으로"],
    ["back_to_camera", "back to camera — 완전히 등진 자세"],
    ["profile_close", "close profile — 측면 근접"],
    ["three_quarter_back", "three-quarter back — 뒤 3/4 강조"]
  ];
  var CASUAL_ORIENT_EN = {"front": "torso and pelvis face the camera; gaze is independent", "front_3q": "front three-quarter body turn of about 30-45 degrees; rotate torso and pelvis together", "side": "side body profile, approximately 90 degrees to camera", "rear_3q": "rear three-quarter view showing back and one flank; the head turns no more than a quarter turn, face in profile or three-quarter", "back": "back centered toward camera; if the face shows, the head turns no more than a quarter turn over one shoulder, face in profile", "over_shoulder": "body turned away, head looking back over one shoulder — a quarter turn at most, face in three-quarter or profile with the chin above that shoulder", "seated_twist": "seated with supported pelvis and a natural torso twist", "walking_away": "walking away from camera with a readable rearward stride", "turning_midmotion": "mid-turn body motion with equipment following its body mounts", "low_angle": "camera below subject looking upward; obey selected framing", "high_angle": "camera above subject looking downward; obey selected framing", "leaning_forward": "torso leaning forward with supported balance", "leaning_back": "torso leaning backward with clear support", "crouching": "low crouch with flexed knees and hips", "reclining": "reclined body supported by a surface", "reaching_up": "reach upward with natural shoulder articulation", "looking_down": "gaze directed downward; camera height unchanged", "looking_away": "gaze off-camera; body orientation independent", "back_to_camera": "body fully facing away; no forced face visibility", "profile_close": "side profile, close only when no explicit framing is selected", "three_quarter_back": "rear three-quarter view with natural equipment depth and occlusion; the head turns no more than a quarter turn, face in profile or three-quarter"};
  var CASUAL_EXPRESSIONS = [
    ["", "AUTO — 자동"],
    ["calm", "calm — 차분함"],
    ["focused", "focused — 집중"],
    ["soft_smile", "soft smile — 옅은 미소"],
    ["half_smile", "half-smile — 은은한 미소"],
    ["playful", "playful — 장난기"],
    ["confident", "confident — 자신감"],
    ["sensual", "sensual — 자연스러운 섹시"],
    ["provocative", "provocative — 도발적이되 비노출"],
    ["sleepy", "sleepy — 졸린 느낌"],
    ["candid", "candid — 생활감"],
    ["mildly_annoyed", "mildly annoyed — 약간 짜증"],
    ["surprised", "surprised — 놀람"],
    ["curious", "curious — 호기심"],
    ["serious", "serious — 진지함"],
    ["amused", "amused — 재미있어하는"],
    ["bored", "bored — 심드렁함"],
    ["pensive", "pensive — 생각에 잠긴"],
    ["smug", "smug — 우쭐한"],
    ["gentle", "gentle — 온화함"],
    ["determined", "determined — 결의에 찬"],
    ["exhausted", "exhausted — 지친"],
    ["nostalgic", "nostalgic — 아련한"],
    ["unimpressed", "unimpressed — 시큰둥함"],
    ["flustered", "flustered — 당황한"],
    ["proud", "proud — 자랑스러운"],
    ["wistful", "wistful — 그리운 듯한"],
    ["mischievous", "mischievous — 짓궂은"],
    ["relieved", "relieved — 안도한"],
    ["cold_smile", "cold smile — 차가운 미소"],
    ["laughing", "laughing — 소리내어 웃는 · 눈 감김"],
    ["laughing_open", "laughing, eyes open — 소리내어 웃는 · 눈 뜬 채"],
    ["wink", "wink — 윙크"]
  ];
  var CASUAL_EXPRESSION_EN = {"calm": "relaxed brow, softly open eyes, lips closed and unstrained, no smile", "focused": "slightly drawn brow, narrowed steady eyes fixed on one point, mouth firmly closed", "soft_smile": "faint upward pull at the mouth corners, lips together, warmth reaching the lower eyelids", "half_smile": "one mouth corner lifted higher than the other, lips closed, gaze slightly to the side", "playful": "asymmetric grin with teeth just showing, one brow raised, eyes narrowed with amusement", "confident": "level brow, direct unhurried gaze, chin slightly raised, mouth closed and composed", "sensual": "heavy-lidded eyes, lips slightly parted and relaxed, brow smooth, chin a little lowered", "provocative": "direct challenging gaze under lowered lids, one brow raised, mouth corner tugged in a slight smirk", "sleepy": "heavy drooping eyelids, unfocused gaze, softened slack mouth, brow low and relaxed", "candid": "caught mid-motion, eyes off camera, mouth in an unposed in-between shape", "mildly_annoyed": "inner brows drawn together, one eye slightly narrowed, mouth pressed flat to one side", "surprised": "raised brows, widened eyes with visible upper white, mouth open in a small round shape", "curious": "one brow raised higher, head tilted, eyes wide and attentive, lips slightly parted", "serious": "level lowered brow, steady unblinking gaze, mouth closed in a straight line, jaw set", "amused": "crinkled lower eyelids, closed-lip smile pushing the cheeks up, brows relaxed", "bored": "lidded half-open eyes looking away, slack mouth, brows flat and unengaged", "pensive": "gaze angled down and away, slightly furrowed brow, lips lightly pressed or touched", "smug": "one mouth corner lifted, lids lowered in a knowing look, chin tipped slightly up", "gentle": "softly lowered brows, warm relaxed eyes, faint closed-lip smile, no tension anywhere", "determined": "brows pulled down and in, hard forward gaze, jaw clenched, mouth a tight line", "exhausted": "drooping lids and brows, dull unfocused gaze, mouth slightly open and slack, shoulders of the face fallen", "nostalgic": "soft distant gaze past the camera, faint wistful half-smile, brows gently raised at the inner ends", "unimpressed": "flat level brows, half-lidded deadpan stare, mouth in a straight unmoved line", "flustered": "raised inner brows, darting or averted eyes, mouth slightly open, faint blush across the cheeks and nose", "proud": "chin lifted, brows level, eyes bright and steady, closed-lip smile with a firm mouth", "wistful": "gaze softened and directed slightly upward or away, faint sad smile, inner brows raised", "mischievous": "narrowed sparkling eyes, one brow up, closed-lip grin pushed to one side", "relieved": "brows released upward and outward, eyes half closed, breath-out mouth slightly open, whole face loosened", "cold_smile": "mouth smiling while the eyes stay flat and unsmiling, brows level, gaze direct and unwarm", "laughing": "head tipped back slightly, eyes squeezed nearly shut, mouth open wide with teeth showing, cheeks raised high", "laughing_open": "mouth open wide in a laugh with teeth showing and cheeks raised, but the eyes stay open and engaged — lids only slightly narrowed, gaze still readable rather than squeezed shut", "wink": "one eye closed in a playful wink while the other stays open and bright, one mouth corner lifted in a small smile, brows relaxed"};
  var CASUAL_FRAME_EN = {"environmental": "Environmental long shot: show the complete woman and enough surroundings to establish the activity and location.", "full_body": "Full-body framing: keep the complete head, hands and feet inside the frame with restrained margins.", "three_quarter": "Three-quarter portrait framing from the head to just above the knees, with the scene's hand action readable.", "waist_up": "Waist-up framing showing the head, torso and relevant hand gesture; place essential props inside this crop.", "chest_up": "Chest-up framing focused on the face, shoulders and expression with a small amount of setting.", "face_close": "Close-up of the face and hairstyle, preserving the approved facial identity and using only a subtle background.", "detail": "Detail framing centered on the woman's hands and the scene's object or task, with natural anatomy and readable contact."};
  var CASUAL_LENS_EN = {"wide24": "24mm-equivalent wide-angle impression with spacious environmental depth; use enough camera distance to avoid stretching the face or limbs.", "documentary35": "35mm-equivalent environmental perspective balancing the woman and the setting with moderate depth.", "natural50": "50mm-equivalent natural perspective with balanced proportions and modest depth compression.", "portrait85": "85mm-equivalent short-telephoto perspective from a suitable distance, with gentle background compression.", "telephoto135": "135mm-equivalent telephoto perspective from farther away, with compressed background depth and unchanged anatomy."};
  /* 뒤돌아보기 — 등이 카메라를 보는 각도·돌아보는 자세에서 등 위에 정면 얼굴이 붙었다(pkm 2026-10-25 같은 문제). 이 각도·자세에만 CASUAL_RULES.lookBack 을 싣는다 */
  var LOOK_BACK = { orient: ['rear_3q', 'three_quarter_back', 'over_shoulder', 'back'], pose: ['turning_back'] };
  /* 일상컷 프레이밍·렌즈 — 장면 칸(트리 규칙이 거른다). 예전엔 외형 칸(PARAMS frame·lens)의 영어 문장을 썼다 — 장면 칸이 비고 외형 칸이 차 있으면 그것을 그대로 */
  var CASUAL_FRAMES = [["", "자동 — 장면에 맞게"], ["environmental", "환경 중심 와이드"], ["full_body", "전신"], ["three_quarter", "무릎 위"], ["waist_up", "허리 위"], ["chest_up", "가슴 위"], ["face_close", "얼굴 클로즈업"], ["detail", "손·소품 디테일"]];
  var CASUAL_LENSES = [["", "자동 — 장면에 맞게"], ["wide24", "광각 · 24mm 느낌"], ["documentary35", "준광각 · 35mm 느낌"], ["natural50", "표준 · 50mm 느낌"], ["portrait85", "준망원 · 85mm 느낌"], ["telephoto135", "망원 · 135mm 느낌"]];
  /* 몸 일부만 담는 프레이밍 — CROP 줄의 아래 가장자리(game 2026-10-29: 「이 크롭이 이긴다」 만으로는 넓게 나왔다) */
  var CROP_EDGE = {
    waist_up: "a waist-up shot — the bottom edge crosses her waist; hips, legs and feet are out of frame",
    chest_up: "a chest-up shot — the bottom edge crosses just below her bust; waist, hips and legs are out of frame",
    face_close: "a close-up — her face and hair fill most of the frame and the bottom edge crosses at her collarbones; nothing below the shoulders shows, and her hands and anything she holds stay below the frame unless raised to her face",
    detail: "a detail shot — only the part of her the scene names fills the frame"
  };
  var CLOSE_FRAMES = Object.keys(CROP_EDGE);
  /* 가까운 컷의 노출 풀이 — 「배·다리 노출」 이 크롭 밖을 부른다(game 조조전 일상 1·3) */
  var CLOSE_AXIS_GUIDES = { skin_exposure: {
    moderate: "some exposed shoulders or arms inside the crop, with the chest covered",
    bold: "more shoulder, neckline and upper-back exposure inside the crop; cover the chest" } };
  var CASUAL_RULES = {
    lookBack: 'LOOK-BACK: her back is toward the camera, so her head turns at most a quarter turn over one shoulder — the face shows in profile or three-quarter view, never full-front on a back-facing torso. Her chin sits just above the near shoulder, the far eye and cheek may be partly hidden, the side of the neck shows the turn and the shoulder line continues behind the head; her eyes, not her whole face, swing toward the camera.',
    input: 'IMAGE-GUIDED CONTINUATION. Use the attached approved image of this character as the identity input. Preserve face geometry, age, ethnicity, eye shape and colors, skin tone, hair color and cut, height and body proportions; expression and natural hair motion may change, not facial structure or haircut.',
    project: 'Show one woman in a coherent everyday, fashion or other requested scene. Ordinary clothing is the default; her mecha armor never appears in a casual scene. Her weapon shows only as a small accessory or an object in the scene \u2014 never in the outfit\u2019s colours, patterns or cut, and never as an object she holds. Never require cosplay of the weapon.',
    /* 일상컷 옷 — 장면의 옷 그대로, 무기는 장신구·주변 사물로만(사용자 2026-10-29, game·book 과 같게). 첨부 그림에서는 얼굴·머리·몸만 */
    wardrobe: 'WARDROBE: change her clothes completely. From the attached image take only her face, hair and body \u2014 not its armor, plates, glowing lines, ornaments or background. Dress her exactly as SCENE describes; that outfit must read at first glance, keeping its own recognisable colours and parts. Do not carry the attached image\u2019s palette, patterns or trim into the outfit; her weapon belongs in accessories and props, never in the clothes.',
    wardrobeClose: 'WARDROBE: change her clothes completely. From the attached image take only her face, hair and body \u2014 not its armor, plates, glowing lines, ornaments or background. Dress her exactly as SCENE describes; the part of that outfit inside the crop must read at first glance in its own colours. Do not carry the attached image\u2019s palette, patterns or trim into the outfit; her weapon belongs in accessories and props, never in the clothes.',
    /* 가까운 프레이밍 — 잘리는 선을 장면 앞에(game 스파2 일상, 2026-10-29) */
    crop: 'CROP: {edge}. This crop wins over every other line \u2014 pose, outfit, props and activity details apply only to the part that shows, and the outfit reads through its visible neckline, straps, fabric and colour. The lens sets perspective only, never how much of her shows. Do not widen the shot to fit them in. An arm or leg that crosses the edge runs naturally on past it \u2014 never cut off, shortened or fading out inside the image.',
    /* 일상컷 트리의 시대(2026-10-29) — 신화의 옛 땅: 그 무기 전승의 시대와 땅(카드 era, 2026-11-02 — 없으면 그 신화권의 신화 시대)으로 다시 상상, 신화 세계 안: 그 신화의 세계에서 사는 장면, 무대·환상: 해에 매이지 않는 무대 */
    era: 'ERA: set this scene in the time and land of her legend \u2014 {when}. Re-imagine the chosen place, activity and outfit as they would exist there, keeping two or three recognisable parts of the chosen outfit; a job that did not exist then becomes its closest period counterpart. Period clothing only, not her armor; no modern objects.',
    world: 'WORLD: this scene happens inside the world of {myth} myth, as if she simply lives there \u2014 its own recognisable halls, groves, shores and skies. Its architecture, props, light and weather show the world; no gods, heroes or creatures from the myth, no text.',
    fantasy: 'SETTING: a stylised stage, editorial or fantasy set, not bound to a real year \u2014 still one real adult woman in a believable space, no creatures.',
    screens: 'SCREENS: any monitor, cabinet, handheld, box or poster shows only abstract colored light, simple shapes or blank art \u2014 no recognisable game, character, logo, title or interface, no readable text.',
    practice: 'PRACTICE TOOL: {tool}.',
    /* 버전2 — 하는 일이 없어 도장에 놓인 도구로만(손은 PROP 한 줄이 정한다), 세시는 장소에 맞는 것 하나 */
    practiceV2: 'PRACTICE TOOL in the hall, on a rack or the floor near her \u2014 not in her hands: {tool}.',
    ritesV2: 'RITES OF HER REGION (pick the one that fits the place): {rites}.',
    rites: 'RITES OF HER REGION (pick the one that fits the activity): {rites}.',
    material: 'Clothing remains clothing: distinguish fabric from exposed skin through garment edges, seams, drape and material-appropriate folds. Preserve the requested fabric and finish, including satin, leather or other explicitly chosen materials; do not force everything matte. Exposed skin is living skin with soft anatomical shading, no panel seams or metallic reflections. Do not turn garments into rigid shells or introduce mechanical parts.',
    camera: 'Camera, crop, viewpoint, pose and environment may change to support this scene. Do not inherit the card art\u2019s framing. Preserve identity and readable anatomy through movement. Lighting follows the scene.',
    priority: "SELECTED SCENE PRIORITY: Explicit pose, orientation, framing and lens choices take priority over incidental staging in the place and activity. Adapt the activity and its props to those choices without changing identity; never force a full-body view when a close crop is selected. Lens values describe an illustrative perspective, not mandatory photographic rendering or background blur.",
    hands: 'HAND TASK: her hands act naturally for the pose and scene; any idle hand rests in a relaxed, anatomically plausible position. Natural occlusion is allowed; do not force every hand or finger into view.',
    negative: 'One face and one coherent body. No childlike age regression, no identity replacement, no collage, no captions, no logos, no watermarks. Keep facial identity and anatomy independent of rendering stylization and outfit volume.',
    final: 'Before finishing, verify one woman, the same identity as the attached image, a casual scene with no armor and no weapon in hand, coherent anatomy and the attached image\u2019s rendering.',
    /* 일상컷 트리 버전2(game 의 docs/CASUAL_TREE_V2.md 5절 — 신화 공방 2026-11-01) — 하는 일 없이 몸 자세 · 받침 · 구도 · 오른손 · 왼손 · 소품 · 다리 · 시선을 한 줄씩.
       손 · 소품 · 받침의 관계는 PROP 한 줄에서만 정의하고, 다른 줄은 행동을 더하지 않는다. 오른손 · 왼손은 인물 본인 기준 */
    outputV2: 'OUTPUT: one standalone off-duty scene of the same woman as the attached image, in the outfit chosen in SCENE. Everything else follows SCENE (chosen).',
    frameV2: 'FRAME: a vertical 2:3 (1024\u00d71536) image. Compose it for this frame, not the attached card art\u2019s framing; COMPOSITION in SCENE sets how much of her shows.',
    cropV2: 'CROP: {edge}. This crop wins over every other line: details apply only to the part that shows, and the outfit reads through its visible neckline, straps, fabric and colour. Never widen the framing to show a hidden support, hand or leg; a limb crossing the edge runs naturally on past it, never cut off or fading out inside the image.',
    bodyV2: 'BODY: a normal human body \u2014 one head, two arms and two legs, each joined at its natural joint; elbows, knees and wrists bend the human way. Hands and feet may be partly hidden by the pose, what she holds or the frame. Right and left mean her own right and left, not the viewer\u2019s.',
    handsV2: 'HANDS: natural human hands, no extra or duplicated limbs; each visible hand joins through its wrist and forearm to the matching shoulder. A hand may stay outside the crop, and fingers may be partly hidden by a grip.',
    handBusyV2: 'her own {side} hand is in PROP',
    propOneV2: 'with her own {side} hand she {action}; it is all she holds',
    propBothV2: 'with both hands she {action} \u2014 her own right hand {right}, her own left hand {left}',
    /* 버전2 돌아보기 — 등이 카메라 쪽이고 고개를 어깨 너머로 돌렸을 때만. 눈이 어디를 보는지는 GAZE 줄이 정한다 */
    lookBackV2: 'LOOK-BACK: her back is toward the camera and her head turns at most a quarter turn over one shoulder \u2014 the face shows in profile or three-quarter view, never full-front on a back-facing torso. Her chin sits just above the near shoulder, the far eye and cheek may be partly hidden, the side of the neck shows the turn and the shoulder line continues behind the head. Where her eyes go follows GAZE.'
  };
  /* 버전2 에서 싣는 세부 축 — 액션 비중은 하는 일이 없어 뺀다(버전2 엔 하는 일이 없다) */
  var CASUAL_AXES_V2 = CASUAL_AXES.filter(function (k) { return k !== 'action_level'; });

  /* 화풍 견본 문장(스타일만 시험할 때) */
  var STYLE_SAMPLE = 'One adult woman standing in a plain studio, full body, holding a plain straight sword, neutral expression, simple grey backdrop.';

  /* 칸 꼴(2026-11-11 3단계 — 공방마다 다르던 지시문 꼴을 삼국지의 「머리말 + 다섯 칸」 으로 맞춘다) — 일상컷이 아닌 지시문(액션 · 각성 · 저주 · 스킨)이 쓴다.
     칸 머리 · 해부 줄 · Avoid 줄은 여기 없다 — 화풍공방 core 칸 틀(파일 끝 core 블록이 넣는 CORE_FRAME)에서 온다. 글은 위 표의 것 그대로이고 여기엔 자리 · 줄 머리만 있다.
     on 이 스위치 — false 면(또는 CORE_FRAME 이 없으면) 옛 꼴(문단 꼴) 그대로. 조립은 lib/prompt-myth.js buildSections, 검사 tests/prompt-sections.cjs.
     costume · genre: 3칸 머리 「3. {costume} — {genre}」 에 넣는 말(설계 언어 · 그림 상태 — 이미 지시문에 쓰는 영어 이름).
     heads: 삼국지와 같은 줄 머리. output: OUTPUT 문단의 문장을 어느 칸으로 보내나(문장 머리 정규식 — 안 걸리는 문장은 머리말의 Output 줄에 남는다).
     identity: 외형 묶음(PARAM_GROUPS) · 칸(PARAMS key)을 어느 줄로. refs: 옛 줄 이름(대문자)을 가리키던 말 → 칸 꼴의 자리 말 */
  var SECTIONS = {
    on: true,
    costume: { mecha: 'ARMOR', cloth: 'COSTUME' },
    genre: { portrait: { mecha: 'MECHA PERSONIFICATION', cloth: 'PERSONIFICATION' }, awaken: 'AWAKENED', cursed: 'CURSED', skin: 'SKIN', skinState: 'SKIN, {state}' },
    heads: { age: 'Age: ', face: 'Face — ', body: 'Body and hair: ', pose: 'Pose: ', composition: 'Composition: ', shot: 'Shot — ' },
    output: [['composition', '^Vertical '], ['pose', '^Default stance '], ['keep', '^Keep the attached image'], ['change', '^(?:Change only this:|Replace )'], ['pair', '^The pair must '], ['hands', '^Hands stay ']],
    identity: { age: ['age'], expression: ['expression'], outfit: ['outfit'], face: ['ethnicity', 'face'], body: ['build', 'hair'], shot: ['shot'] },
    refs: [['(see WEAPON LOOK)', '(see the weapon look above)'], ['with the SKIN LOOK above', 'with the skin look above']]
  };

  root.AtelierSpec = {
    STYLES: STYLES, LIVE_STYLES: LIVE_STYLES, RETIRED_STYLES: RETIRED_STYLES, DEFAULT_STYLE: DEFAULT_STYLE, RULES: RULES, OUTPUTS: OUTPUTS,
    CORE: CORE, HOLD_LINE: HOLD_LINE, ARMOR_WORN: ARMOR_WORN, ARMOR_WEAR: ARMOR_WEAR, HANDS_LINE: HANDS_LINE, KEEP_HANDS: KEEP_HANDS, ARMOR_HANDS: ARMOR_HANDS, BODY_LINE: BODY_LINE, DESIGNS: DESIGNS, EXTRAS: EXTRAS, EMBODIMENT: EMBODIMENT,
    MYTH_FLAVOR: MYTH_FLAVOR, KIND_SILHOUETTE: KIND_SILHOUETTE, ACTIONS: ACTIONS,
    PARAM_GROUPS: PARAM_GROUPS, PARAMS: PARAMS,
    FIGURE_BASE: FIGURE_BASE, FIGURE_VALUES: FIGURE_VALUES, FIGURE_NOPIC: FIGURE_NOPIC, VOCAB_EN: VOCAB_EN, COLOR_KEYS: COLOR_KEYS, COLOR_HEX: COLOR_HEX,
    CASUAL_PRACTICE: CASUAL_PRACTICE, CASUAL_RITES: CASUAL_RITES, CASUAL_FRAMES: CASUAL_FRAMES, CASUAL_LENSES: CASUAL_LENSES, CROP_EDGE: CROP_EDGE, CLOSE_FRAMES: CLOSE_FRAMES, CLOSE_AXIS_GUIDES: CLOSE_AXIS_GUIDES,
    CASUAL_AXES: CASUAL_AXES, CASUAL_AXIS_OPTIONS: CASUAL_AXIS_OPTIONS, CASUAL_AXIS_LABELS: CASUAL_AXIS_LABELS, CASUAL_AXIS_GUIDES: CASUAL_AXIS_GUIDES,
    CASUAL_POSES: CASUAL_POSES, CASUAL_POSE_EN: CASUAL_POSE_EN, CASUAL_ORIENTS: CASUAL_ORIENTS, CASUAL_ORIENT_EN: CASUAL_ORIENT_EN, LOOK_BACK: LOOK_BACK,
    CASUAL_EXPRESSIONS: CASUAL_EXPRESSIONS, CASUAL_EXPRESSION_EN: CASUAL_EXPRESSION_EN, CASUAL_FRAME_EN: CASUAL_FRAME_EN, CASUAL_LENS_EN: CASUAL_LENS_EN,
    CASUAL_RULES: CASUAL_RULES, CASUAL_AXES_V2: CASUAL_AXES_V2, STYLE_SAMPLE: STYLE_SAMPLE, SECTIONS: SECTIONS
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* ── core:v15 begin 2c89a10907a6 — style-atelier core/v15/vocab.json 에서 core/sync.cjs 가 옮긴 것. 손으로 고치지 않는다 ── */
(function (S) {
  if (!S) return;
  var C = {"FACE_DESIGN":{"age":{"nineteen":"AGE: nineteen years old adult — a fresh, youthful adult face; no facial lines.","baby_faced":"AGE: a baby-faced adult woman in her twenties — a fresh, youthful face that looks younger than her years, softly rounded cheeks and bright eyes; clearly a grown woman; no facial lines.","early_20s":"AGE: about twenty — a youthful face; no facial lines.","mid_20s":"AGE: mid-twenties — a young-adult face; no facial lines.","late_20s":"AGE: late twenties — a clear adult face; no wrinkles, folds or under-eye bags.","early_30s":"AGE: early thirties — a poised, graceful face; at most faint lines, no deep folds or under-eye bags.","late_30s":"AGE: late thirties — a glamorous, alluring mature beauty in her prime: confident, sensual poise, a knowing gaze and a ripe, womanly figure; smooth, radiant skin with at most the faintest lines at the eye corners; never old, tired, gaunt or matronly."},"impression":{"elegant":"an elegant, refined presence","cool":"a cool, aloof beauty","sharp":"a sharp, striking, intense look","mature":"a mature, poised woman","soft":"a soft, gentle warmth","glamorous":"a glamorous, sultry allure","rugged":"a rugged, tough, outdoorsy look","stoic":"a stoic, unreadable reserve","boyish":"a boyish, mischievous tomboy energy","regal":"a regal, imperious haughtiness","cute":"a cute, bright-eyed sweetness","cheerful":"a cheerful, sunny openness","languid":"a languid, sleepy-eyed ease","fierce":"a fierce, wild ferocity","melancholic":"a quiet melancholy","androgynous":"a striking androgynous handsomeness","innocent":"a clear, innocent purity","seductive":"a seductive, smouldering allure — a slow, inviting gaze","provocative":"a provocative, teasing boldness — a challenging, half-lidded stare and a knowing closed-lip smile","decadent":"a decadent, world-weary glamour — a cool, unhurried gaze with eyes fully open and a jaded, careless poise","femme_fatale":"a dangerous femme-fatale poise — cool, calculating eyes behind a faint smile","coquettish":"a coquettish, flirtatious charm — a sidelong glance and a playful pout","haughty":"a haughty, untouchable pride — a cool, superior gaze and a proud, straight-backed poise","mischievous":"a mischievous, sly-fox playfulness — narrowed, amused eyes","dreamy":"a dreamy, faraway gaze — soft unfocused eyes, lost in thought","mysterious":"an enigmatic, mysterious aura — an unreadable, veiled gaze","confident":"a bold, self-assured confidence — a direct, steady gaze","icy":"an icy, cold beauty — piercing, emotionless eyes","shy":"a shy, bashful sweetness — a lowered gaze and a faint blush","sassy":"a sassy, spirited attitude — a raised brow and a sharp little smile","wistful":"a wistful, longing tenderness — soft, misty eyes"},"skin_tone":{"porcelain":"porcelain-pale skin","fair":"fair skin","warm_beige":"warm beige skin","olive":"olive skin","golden_tan":"light warm-beige skin with a golden undertone","bronze":"bronze-brown skin","deep_brown":"deep brown skin","honey_tan":"light honey-beige skin"},"eye_size":{"small":"smaller eyes","medium":"","large":"large eyes"},"eye_tilt":{"up":"outer eye corners lifted","level":"level outer eye corners","down":"outer eye corners turned down"},"cheeks":{"high":"high, prominent cheekbones","full":"soft, full cheeks","lean":"lean cheeks with a slight hollow beneath the cheekbones"},"eye_spacing":{"close":"close-set eyes","wide":"wide-set eyes"},"eye_detail":{"aegyo_sal":"a soft, plump aegyo-sal fold under the eyes","long_lashes":"long, thick lashes","heavy_lids":"heavy upper lids"},"mark":{"freckles":"a dusting of freckles across nose and cheeks","mole_eye":"a small beauty mark under one eye","mole_lip":"a small beauty mark beside the lips","winged_liner":"sharp winged eyeliner","smoky":"smoky dark eye makeup","red_lip":"a soft rose-red tint on the lips","dark_lip":"dark berry lipstick","gloss":"glossy nude lips","blush":"rosy flushed cheeks","bare":"a bare, makeup-free face","scar":"a thin faint scar through one eyebrow","sun_kissed":"a sun-kissed flush across the nose and cheeks","mole_cheek":"two tiny moles on one cheekbone"},"bangs":{"none":"no bangs, forehead bare","straight":"blunt straight bangs","side_swept":"side-swept bangs","curtain":"curtain bangs","one_eye":"long bangs falling over one eye","parted":"center-parted bangs framing the face","choppy":"choppy uneven bangs","wispy":"wispy see-through bangs","baby":"short baby bangs","side_locks":"no bangs, long face-framing side locks","asymmetric":"asymmetric bangs","swept_back":"hair swept back off the forehead"},"parting":{"center":"a centre parting","off_center":"a slightly off-centre parting","deep_side":"a deep side parting","none":"no visible parting"},"hair_length":{"chin":"chin-length","shoulder":"shoulder-length","mid_back":"falling to mid-back","waist":"falling to the waist"},"param":{"impression":"facial character","skin_tone":"skin tone","eye_size":"eye size","eye_tilt":"eye tilt","bangs":"bangs","age":"apparent age","cheeks":"cheeks","eye_spacing":"eye spacing","eye_detail":"eye detail","parting":"parting","hair_length":"hair length"}},"EXPRESSION_DETAIL":{"calm":"a relaxed, unforced face, lips gently closed","focused":"attentive, steady eyes, mouth closed","soft_smile":"a faint soft smile, relaxed eyes","half_smile":"a slight smile, lips closed, eyes open","playful":"a light teasing smile, bright eyes","confident":"a composed, self-assured look","sensual":"softly lidded eyes, lips relaxed","provocative":"a cool, knowing look","sleepy":"softly drowsy eyes, relaxed mouth","candid":"a natural, unposed in-between expression","mildly_annoyed":"a faint pout, brows slightly drawn","surprised":"lightly raised brows, lips slightly parted","curious":"one brow slightly raised, attentive eyes","serious":"a level, steady look, mouth closed","amused":"a small closed-lip smile that reaches the eyes","bored":"an idle, unbothered look","pensive":"a quiet, thoughtful look, lips lightly closed","smug":"a faint knowing smile","gentle":"a warm, gentle look with a faint smile","determined":"a firm, resolute look with calm, steady eyes","exhausted":"tired but soft eyes, a relaxed face","nostalgic":"a soft faraway look with a faint wistful smile","unimpressed":"a cool, unimpressed look","flustered":"a slightly flustered look with a light blush","proud":"a proud, poised look with a faint closed-lip smile","wistful":"a faint wistful smile, soft eyes","mischievous":"a small sly smile, bright eyes","relieved":"a relaxed, relieved look","cold_smile":"a faint cool smile, calm composed eyes","laughing":"a natural laugh, eyes crinkled, mouth open in a smile","laughing_open":"a bright open laugh, eyes open and engaged","wink":"a playful wink with a small smile"},"VOCAB_EN":{"body":{"petite":"petite, small-framed","slender":"slender","lanky":"lean and long-legged, with a natural neck length","athletic":"athletic","curvy":"curvy","tall_statuesque":"statuesque, long-legged, with a natural neck length","broad_strong":"broad-shouldered and strong","hourglass":"hourglass-figured — full bust and hips, distinctly narrow-waisted","voluptuous":"voluptuous, generously curved at bust, hips and thighs","busty_slender":"slender-limbed yet full-busted with rounded hips and a narrow waist","curvy_athletic":"toned athletic-curvy, full-busted with rounded hips","tall_curvy":"tall and statuesque with long legs and a full, curvaceous figure — full bust and hips, narrow waist","strong_curvy":"strong and broad-shouldered with firm muscle, yet full-busted with wide rounded hips and a defined waist","petite_curvy":"petite and compact yet curvaceous — full bust and rounded hips on a small frame","pear_curvy":"pear-shaped and curvaceous — slimmer shoulders over a narrow waist, full rounded hips and thick thighs, a full bust","willowy_curvy":"willowy and long-limbed with soft curves — a full bust, rounded hips and a slender waist","lean_toned":"lean and toned — a slim, firm waist with softly defined vertical abs and lightly sculpted arms and shoulders, a full bust","petite_voluptuous":"petite and short in stature yet voluptuous — a very full, heavy bust, a narrow waist and generously rounded hips on a small, compact frame, with realistic thighs and legs","athletic_hourglass":"athletic hourglass — toned shoulders and arms, a full bust, a sharply narrow waist and strong, rounded hips","soft_plush":"softly plush and curvy — a full bust, a soft, gently rounded tummy, wide soft hips and full thighs","long_legged_curvy":"long-legged and curvy — a compact torso over very long legs, a full bust and rounded hips","muscular_curvy":"muscular and curvy — visibly muscled shoulders, arms and thighs with defined abs, a full bust and wide hips","wasp_waist":"wasp-waisted — a full bust, an extremely narrow waist and dramatically wide, rounded hips and thighs","top_heavy_slim":"slim and top-heavy — a very full, heavy bust and broad chest over slim hips and slender legs"},"hair":{"short_crop":"short cropped hair","bob":"a bob","ponytail":"a long ponytail","long_straight":"long straight hair","long_wavy":"long wavy hair","updo_bun":"an updo bun","braids":"long braids","voluminous":"voluminous hair","twin_tails":"twin tails","side_swept":"long side-swept hair","pixie_cut":"a short tousled pixie cut","wolf_cut":"a shaggy layered wolf cut","hime_cut":"a hime cut — long straight hair with blunt cheek-length sidelocks","long_curly":"long spiral curls","half_up":"long hair worn half-up, half-down","side_braid":"a single thick braid over one shoulder","finger_waves":"glossy chin-length finger waves","asymmetric_bob":"an asymmetric bob, longer on one side","undercut_sweep":"long hair swept to one side over a shaved undercut","slicked_back":"sleek slicked-back hair","mermaid_waves":"very long loose mermaid waves to the waist","flipped_shoulder":"shoulder-length hair with outward-flipped ends","low_ponytail":"a low ponytail tied at the nape","shag_layers":"a layered shag with face-framing pieces","side_ponytail":"a side ponytail over one shoulder","braided_crown":"a braided crown with the rest flowing long","pixie":"a pixie cut","double_buns":"twin buns high on the head","chignon":"an elegant low chignon","long_layered":"long layered hair","lob":"a shoulder-length lob","messy_bun":"a loose messy bun with fallen strands","high_ponytail":"a high, swinging ponytail tied at the crown","braided_pigtails":"two long braided pigtails","french_braid":"a single French braid running down the back","bubble_ponytail":"a long bubble ponytail tied off into rounded sections","bun_tails":"two buns high on the head with long tails falling from them","butterfly_layers":"long butterfly-layered hair with feathered face-framing layers","blunt_long":"long blunt-cut straight hair with a sharp, even hemline","crimped_waves":"long crimped hair in tight zigzag waves","bob_tails":"a chin-length bob with two long, thin locks falling in front of the shoulders","wavy_bob":"a tousled, wavy bob","half_up_buns":"long hair worn down with two small half-up buns","side_shaved_braid":"long hair with one side shaved and a tight braid running along the shaved edge"},"hair_color":{"antique_gold":"antique-gold hair","ash_gray":"ash-gray hair","bright_red":"bright red hair","bronze":"warm bronze hair","crimson":"crimson-red hair","cyan":"bright cyan hair","flame_orange":"flame-orange hair","golden_blonde":"golden blonde hair","grass_green":"grass-green hair","lemon_yellow":"lemon-yellow hair","navy":"deep navy-blue hair","ocean_blue":"ocean-blue hair","royal_blue":"royal-blue hair","royal_purple":"royal-purple hair","silver_white":"silver-white hair","sunset_pink":"sunset-pink hair","teal":"teal hair","violet":"violet hair","wine_red":"deep wine-red hair","iron_grey":"iron-grey hair with a brushed-steel sheen","tempered_steel":"brushed-steel silver hair with a tempered-blue sheen","rust_orange":"rust-orange hair","soot_black":"soot-black hair with a graphite sheen","violet_white":"pale violet-white hair that dissolves into light at the ends","rain_blue":"clear rain-blue hair","pale_aqua":"pale aqua hair","cream":"cream-blonde hair","rose_gold":"rose-gold hair","salt_white":"salt-white hair","mirror_steel":"mirror-polished steel-silver hair with a cold blue glint","dark_iron":"dark wrought-iron grey hair","cast_iron_black":"cast-iron black hair with a dull sheen","rust_brown":"rust-streaked dark brown-black hair","old_brass":"tarnished old-brass brown hair","verdigris":"sea-weathered verdigris-teal hair streaked with rust","brass_gold":"polished brass-gold hair","pole_tipped":"silver-grey hair dipped red on one side and blue on the other","deep_blood":"deep translucent blood-red hair","glass_clear":"clear glass-blue hair with bright highlights","stone_grey":"mossy stone-grey hair","rain_grey":"rain-grey hair with a wet sheen","pastel_sky":"pale pastel sky-blue hair","ice_white":"frost-white hair with pale blue tips","white_gold":"white-gold hair that glows at the edges","plasma_blue":"white-blue plasma-bright hair","copper":"polished copper-red hair","prism_white":"diamond-white hair with prism-rainbow glints","cedar":"cedar-brown hair","terracotta":"glazed terracotta-brown hair","bright_gold":"bright cast-gold hair","helium_peach":"pale peach-pink hair glowing softly like a gas-discharge tube","wafer_iridescent":"blue-grey hair with a rainbow silicon-wafer sheen","basalt_sulfur":"volcanic basalt-black hair tipped with crystalline sulfur-yellow","chlorine_green":"pale yellow-green hair with a misty translucency","pearl_white":"lustrous pearl-white hair with a pink-and-silver nacre sheen","moon_silver":"liquid mirror-silver hair reflecting cold blue moonlight","uranium_green":"hair glowing the eerie green of uranium glass","lead_silver":"dark lead-grey hair with a soft silver sheen","jet_black":"glossy jet-black hair","blue_black":"blue-black hair with a cold indigo sheen","ink_blue":"deep ink-blue hair","ink_green":"ink-black hair with a deep green sheen","jade_green":"pale jade-green hair","chestnut":"warm chestnut-brown hair","dark_brown":"dark brown hair","dark_auburn":"dark auburn hair with red highlights","plum_black":"plum-black hair with a violet sheen","platinum_blonde":"platinum-blonde hair","strawberry_blonde":"strawberry-blonde hair","honey_brown":"honey-brown hair","caramel":"caramel-brown hair","burgundy":"deep burgundy hair","cherry_pink":"cherry-blossom pink hair","magenta":"vivid magenta hair","lavender":"soft lavender hair","smoky_lilac":"smoky lilac-gray hair","indigo":"deep indigo hair","sky_blue":"pale sky-blue hair","mint":"pale mint-green hair","emerald_green":"deep emerald-green hair","ombre_crimson":"black hair fading to crimson at the tips","ombre_azure":"silver hair fading to azure at the tips"},"eye_color":{"amber":"amber eyes","azure":"azure-blue eyes","coral":"coral-orange eyes","crimson":"crimson eyes","ember":"ember-orange eyes","emerald":"emerald-green eyes","forest_green":"forest-green eyes","gold":"gold eyes","ice_blue":"ice-blue eyes","leaf_green":"leaf-green eyes","navy":"navy-blue eyes","sky_blue":"sky-blue eyes","steel_blue":"steel-blue eyes","teal":"teal eyes","violet":"pale violet eyes","graphite_grey":"graphite-grey eyes","rust_amber":"rust-amber eyes","sodium_yellow":"sodium-yellow eyes","hazel":"hazel eyes — green-brown, not yellow","storm_grey":"storm-grey eyes","silver_grey":"pale silver-grey eyes","honey":"honey-gold eyes","rose":"rose-pink eyes","lilac":"pale lilac eyes","mint":"pale mint-green eyes","chartreuse":"yellow-green chartreuse eyes","blue_flame":"eerie blue-flame eyes","cherenkov_blue":"luminous Cherenkov-blue eyes","peach":"pale peach-pink eyes","dark_brown":"dark brown eyes, not amber or gold","magenta":"magenta eyes","aqua":"clear aqua eyes","jade":"jade-green eyes","sapphire":"sapphire-blue eyes","indigo":"deep indigo-blue eyes","silver":"silver-grey eyes","obsidian":"near-black obsidian eyes","chestnut_brown":"warm chestnut-brown eyes, not amber or gold","black_brown":"deep black-brown eyes","soft_brown":"soft medium-brown eyes, not amber or gold","grey_brown":"taupe grey-brown eyes"},"face_shape":{"oval":"smooth oval face with a gently tapered chin","round":"round, soft face with full cheeks and a small rounded chin","heart":"heart-shaped face — a wider brow and cheekbones tapering to a small pointed chin","long":"gently long oval face with a slender jaw","square_soft":"face with a defined, gently squared jawline and a firm chin, not wide from the front","diamond":"diamond-shaped face with high, sculpted cheekbones and a narrow pointed chin","v_line":"sharp V-line face with a slim, pointed chin","inverted_triangle":"face with high cheekbones narrowing sharply to a small chin","angular":"angular face with defined cheekbones, a clean jaw angle and slight hollows under the cheekbones","baby_face":"youthful round face with full baby cheeks and a short chin"},"eyes":{"almond_wide":"long almond-shaped eyes","round_large":"round, open eyes","narrow_upturned":"narrow eyes whose outer corners lift upward","droopy_soft":"soft, gently downturned eyes","deep_set":"deep-set eyes under a defined brow bone","monolid_long":"long monolid eyes with no visible eyelid crease, fully open with the whole iris visible, not squinting","phoenix":"long phoenix eyes with sharply lifted outer corners, fully open with the iris clearly visible, not squinting","hooded":"hooded eyes with heavy upper lids","cat":"cat eyes with a clear upward flick at the outer corners","peach_blossom":"peach-blossom eyes with a soft, curved lower lid","fox":"fox eyes — long, slanting upward at the outer corners, fully open with the iris clearly visible, not squinting","doe":"large, round doe eyes with a soft lower lid","sleepy":"sleepy, half-lidded eyes","double_lid":"bright eyes with a pronounced double-eyelid crease"},"brows":{"straight_thick":"thick, straight brows","arched_thin":"thin, high-arched brows","soft_round":"soft rounded brows","angled_sharp":"sharply angled brows with a high peak","low_heavy":"full, heavy brows set low over the eyes","feathered":"soft feathered brows","straight_thin":"thin straight brows","high_arched":"gracefully arched brows","straight_short":"short, straight brows","thick_arched":"thick, boldly arched brows","faint":"faint, pale brows"},"nose":{"small_button":"a small button nose with a rounded tip","straight_narrow":"a straight, narrow nose with a high slim bridge","aquiline":"an aquiline nose with a visibly curved bridge","broad_soft":"a nose with a soft, rounded tip and natural width","upturned":"a small nose with an upturned tip","high_bridge":"a slim nose with a high, refined bridge","petite_straight":"petite straight nose","snub":"a short snub nose","pointed_tip":"a slim nose with a delicately pointed tip"},"lips":{"full_wide":"full lips","thin_long":"thin, long lips","small_bow":"small bow-shaped lips with a defined cupid's bow","heart_full":"full, plush heart-shaped lips","wide_smile":"a generous mouth whose corners lift easily","plush_pout":"soft, full lips","thin_bow":"thin lips with a defined cupid's bow","soft_medium":"soft medium lips","m_lip":"an M-shaped upper lip with a sharp cupid's bow over a fuller lower lip","downturned":"lips with softly downturned corners","cat_mouth":"a cat-like mouth with upturned corners"}},"FRAME":{"s1":"1. STYLE","s2":"2. CHARACTER","s3":"3. {costume} — {genre}","s4":"4. SCENE","s5":"5. CONSTRAINTS","anatomy":"Anatomy: one head, two arms and two legs, each joined at its natural joint; natural hands with five fingers.","avoid":"Avoid: {list}."}};
  Object.keys(C).forEach(function (t) { if (t === "FRAME") { S.CORE_FRAME = C[t]; return; } if (!S[t]) return; Object.keys(C[t]).forEach(function (g) {
    if (!(g in S[t])) return;
    if (C[t][g] && typeof C[t][g] === "object") { if (!S[t][g] || typeof S[t][g] !== "object") return; Object.keys(C[t][g]).forEach(function (k) { if (k in S[t][g]) S[t][g][k] = C[t][g][k]; }); }
    else S[t][g] = C[t][g];
  }); });
  S.CORE_VERSION = "v15";
})((typeof window !== "undefined" ? window : globalThis).AtelierSpec);
/* ── core:v15 end ── */

