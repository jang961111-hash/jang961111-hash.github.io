export const portfolioProjects = [
  {
    slug: "ansim-ieum",
    featured: true,
    cardRole: {
      ko: "기획, 판별 기준과 검증 절차 설계, 실증 진행(개인 과제)",
      en: "Planning, detection criteria and evaluation design, field session (individual project)",
    },
    cardResult: {
      ko: "검증셋 200건에서 사기 문자 100건 중 놓친 것 0건, 정상 문자 8.0%에는 조심 경고(2026.11.16 내부 측정). 현장 실증 2회, 두 회차 참여 합계 25건(중복 미확인)",
      en: "0 of 100 scam texts missed on a 200-item validation set, with a caution flag on 8.0% of normal texts (internal measurement, Nov 16, 2026); 25 attendances across two field sessions (unique participants unverified)",
    },
    status: "in_progress",
    sortDate: "2026-11-16",
    period: {
      ko: "2026.09 - 진행 중",
      en: "Sep 2026 - ongoing",
    },
    category: {
      ko: "국립광주과학관 2026 마이AI랩 「AI-이음 프로젝트」 선정 과제",
      en: "Selected project, Gwangju National Science Museum 2026 My AI Lab 'AI-Ieum Project'",
    },
    title: {
      ko: "안심이음 | 어르신 보이스피싱 예방·훈련 서비스",
      en: "Ansim-Ieum | Scam Prevention and Practice for Seniors",
    },
    summary: {
      ko: "어르신이 의심 문자와 전화를 받기 전에 상황을 연습하고 스스로 판단하도록 돕는 웹 서비스입니다. 어머니의 문의를 계기로 SKT 공모전에서 시작해 2026년 9월 국립광주과학관 마이AI랩 선정 개인 과제로 이어졌습니다. 사기 상황 연습(20개 사례)과 의심 문자 확인을 기획·구축하고 200건의 AI 작성 검증문자(사기100·정상100, 개인 정답 표시)의 유효 2회 내부 측정에서 사기 100건을 놓치지 않았으나 정상 문자 8%에 경고했습니다. 11/13·11/24 두 회차 참여 합계 25건(중복 참여 여부 미확인), 목표50명 미달·만족도 미측정입니다.",
      en: "A website that helps seniors rehearse suspicious texts and calls and make their own decisions before encountering real scams. Starting from my mother's question and an SKT contest entry, it became an individual Gwangju National Science Museum My AI Lab project in September 2026. I planned 20 practice scenarios and text checking and designed the validation. Two valid internal runs on 200 AI-authored, self-labeled texts (100 scam, 100 normal) missed none of the 100 scam texts but flagged 8% of normal ones. Attendances totaled 25 over Nov 13 and 24 (unique participants unverified), below the target of 50; satisfaction was not measured.",
    },
    brief: {
      what: { ko: "어르신이 사기 문자와 전화를 미리 연습하는 예방 교육 웹 서비스, 마이AI랩 선정 개인 과제", en: "Web service where seniors rehearse scam texts and calls beforehand; individual project selected for My AI Lab" },
      pain: { ko: "낯선 문자와 전화 앞에서 어르신이 혼자 판단해야 하는 시간", en: "Seniors having to judge alone when an unfamiliar text or call arrives" },
      solution: { ko: "사기 상황을 미리 겪는 3단계 훈련(사례 20개)과 의심 문자 확인 기능", en: "Three-step rehearsal of scam situations (20 cases) plus a suspicious-text check" },
      how: { ko: "규칙이 먼저 판별하고 AI는 위험 등급 상향만 가능, 3초 안에 답 없으면 규칙 결과로 응답", en: "Rules judge first; AI can only raise the risk level, and the rule result is returned if the AI does not answer within 3 seconds" },
      effect: { ko: "검증셋 200건(2026.11.16 내부 측정)에서 사기 문자 100건 중 놓친 것 0건(유효 2회, 정답 표시 1명, 일부 문장은 규칙 수정 때 본 적 있음), 정상 문자 8.0%에 조심 경고\n현장 실증 2회, 두 회차 참여 합계 25건(중복 여부 미확인; 목표 50명 미달), 만족도 미측정", en: "0 of 100 scam texts missed on a 200-item validation set (internal measurement, Nov 16, 2026; two valid runs, labels by one person; some sentences seen while editing the rules); 8.0% of normal texts got a caution warning\n25 attendances across two field sessions (unique participants unverified; below the goal of 50); satisfaction not measured" },
    },
    context: {
      ko: "SKT 「모두의 Promp.T」 수상작에서 이어진 과제\n국립광주과학관 2026 마이AI랩 「AI-이음 프로젝트」 개인 응모 선정\n2026년 9월 29일 수행협약 체결\n11월 13일과 24일 광주에서 현장 실증 2회\n11월 16일 최종결과보고 제출(첫 실증 20명/1회 기준), 11월 24일 후속 5명 추가, 11월 25일 성과발표(수상 후보 6팀에는 들지 못함)",
      en: "Project that grew out of my SKT 'Promp.T for Everyone' prize entry\nSelected as an individual entry for the Gwangju National Science Museum's 2026 My AI Lab 'AI-Ieum Project'\nProject agreement signed on September 29, 2026\nTwo field sessions in Gwangju on November 13 and 24\nFinal report submitted on November 16 (first session: 20 senior attendees), followed by five attendances on November 24; final presentation on November 25 (not among the six award candidates)",
    },
    story: {
      problem: {
        ko: "어머니가 경고 문자 사진을 보내며 무시해도 되는지 질문\n제가 답하기까지 47분의 공백\n어르신이 낯선 문자와 전화 앞에서 **혼자 판단해야 하는 그 시간**을 줄이는 것이 목표",
        en: "My mother sent a photo of a warning text and asked whether she could ignore it\n47 minutes passed before I replied\nGoal: shorten **the time seniors spend deciding alone** in front of an unfamiliar text or call",
      },
      insight: {
        ko: "처음 설계는 의심 문자를 판별해 주는 서비스\n2차 멘토링에서 탐지 제품을 쫓아가며 기획이 커졌다는 진단\n주 기능을 사기 상황을 미리 겪어 보는 **3단계 훈련으로 재설정**\n문자 확인은 보조 기능으로 유지",
        en: "First design: a service that judges suspicious texts\nSecond mentoring session: a mentor told me the plan had grown by chasing detection products\nReset the main feature to **a three-step rehearsal of scam situations**\nText checking kept as a secondary feature",
      },
      solution: {
        ko: "규칙이 먼저 판별, AI는 마지막에 보태는 순서\n**AI는 위험 등급 상향만 가능**, 3초 안에 답하지 못하면 규칙 결과로 응답\n문자 원문 미저장\n훈련은 사례 20개를 받기, 고르기, 결과 확인의 3단계로 진행\n글이 어려운 분을 위한 그림 연습 20개 별도 구성",
        en: "Rules run first; the AI reviews afterward\n**AI can only raise the risk level**; if it does not answer within 3 seconds, the rule result is returned\nOriginal texts not stored\nTraining in three steps (receive, choose, review) over 20 cases\n20 picture-based exercises built separately for people who find reading difficult",
      },
    },
    team: {
      ko: "개인 과제",
      en: "Individual project",
    },
    role: {
      ko: "개인 과제 | 기획, 판별 기준과 검증 절차 설계, 배포 구조 결정, 실증 진행",
      en: "Individual | Planning, detection criteria and evaluation procedure design, deployment decisions, field session",
    },
    tags: {
      ko: ["사기 예방 교육", "시니어", "규칙과 LLM 결합", "현장 실증"],
      en: ["Scam-prevention training", "Seniors", "Rules plus LLM", "Field session"],
    },
    stack: ["Python", "FastAPI", "Claude API", "SQLite", "Docker", "AWS EC2", "GitHub Actions"],
    highlights: {
      ko: [
        "규칙 조정에 쓴 데이터의 정확도 99.0%는 **대표 수치에서 제외**, 별도 검증셋 200건으로만 산출",
        "놓치는 쪽이 잘못 경고하는 쪽보다 위험하다는 기준, 미탐 0건, 정상 문자의 8.0%에 '조심' 경고",
        "AI는 위험 등급 상향만, 응답이 3초를 넘기거나 실패하면 규칙 결과로 답하도록 기준 정의",
        "실사용 규모에 맞춘 서버 1대 블루그린 전환 결정, 리허설 전환 실패 0건, 버린 대안과 한계 기록",
        "현장에서 관찰한 가장 어려운 단계는 QR 첫 접속, 2회차에는 한 분씩 옆에서 접속 동행, 짧은 주소와 보조 진행자는 남은 과제",
      ],
      en: [
        "The 99.0% accuracy measured on data used to tune the rules was **left out of the headline numbers**. Headline numbers come only from a separately written 200-item validation set.",
        "I set the criteria on the view that a miss is more dangerous than a false warning. As a result there were no misses, but 8.0% of normal texts receive a 'caution' warning.",
        "Set the criteria that the AI may only raise the risk level, and that the service answers with the rule result if the AI takes longer than 3 seconds or fails.",
        "Chose blue-green switching on a single server to match the real usage scale. The rehearsal switch had zero failed requests, and the rejected alternatives and limits are recorded as decision records.",
        "In the field session, I observed that first access via QR code was the hardest step. In the second session I sat with each participant through first access; a short address and an assistant facilitator are still to do.",
      ],
    },
    proof: {
      ko: [
        "목표 50명에 두 회차 참여 합계 25건(중복 미확인), 만족도 미측정",
        "정확도(90% 이상)와 미탐률(5% 이하)은 목표 충족, 두 사람 교차 표시는 미완",
        "제출 발표자료에 **미달을 미달로 표기**",
        "좋은 수치부터 의심, 규칙 보강의 직접 근거가 아닌 검증셋 200건으로 재측정, 일부 문장 노출 사실 명시",
      ],
      en: [
        "The goal was 50 seniors; there were 25 attendances over two sessions, with unique participants unverified, and satisfaction was not measured. Accuracy and miss rate cleared the targets, but two-person cross-labeling was not finished. In the submitted deck I **marked the shortfall as a shortfall**, and I stated it again in the final presentation.",
        "I questioned good numbers first and re-measured on a 200-item validation set that was not the direct basis for patching the rules, and I noted that even that set includes some sentences I had seen while editing the rules.",
      ],
    },
    metrics: [
      {
        value: "96.0%",
        label: {
          ko: "정확도(검증셋 200건, 규칙과 AI 결합)",
          en: "Accuracy (200-item validation set, rules plus AI)",
        },
      },
      {
        value: "0.0%",
        label: {
          ko: "미탐률(사기 100건 중 놓친 것 0건, 유효 2회)",
          en: "Miss rate (0 of 100 scam texts missed, two valid runs)",
        },
      },
      {
        value: "8.0%",
        label: {
          ko: "정상 문자에 붙은 '조심' 경고(미탐을 줄인 대가)",
          en: "Normal texts flagged 'caution' (the cost of fewer misses)",
        },
      },
      {
        value: { ko: "25건", en: "25" },
        label: {
          ko: "현장 실증 참여 합계(2회, 11/13 20·11/24 5; 중복 여부 미확인)",
          en: "Field-session attendances (20 on Nov 13, 5 on Nov 24; unique participants unverified)",
        },
      },
    ],
    caseStudy: {
      title: {
        ko: "규칙만으로 놓친 11건을 보고도 규칙을 고치지 않은 이유",
        en: "Why I Left the Rules Alone After Seeing the 11 Misses",
      },
      summary: {
        ko: "검증셋에 맞춰 규칙을 고칠수록 그 검증셋으로 잰 수치의 신뢰도 하락",
        en: "The more you tune rules to a validation set, the less you can trust numbers measured on that same set.",
      },
      content: {
        ko: "11월 11일, 측정용 검증셋에서 규칙만으로 놓친 사기 문자 11건을 유형별로 분석\n선택지 셋은 규칙 유지, AI 실패 때만 쓰는 안전판 추가, 놓친 문장의 낱말로 규칙 보강\n낱말 보강은 이미 두 번 시도, 별도 AI 작성 역할이 새로 쓴 검증셋에서는 효과가 이어지지 않은 방법\n규칙은 고치지 않고 규칙과 AI를 함께 쓴 값을 대표 수치로 결정\n규칙만 썼을 때의 정확도 93.5%, 미탐률 11.0%는 AI가 멈췄을 때의 바닥 성능으로 병기",
        en: "On November 11, analyzed by type the 11 scam texts that rules alone missed on the measurement validation set\nThree options: keep the rules, add a safety net used only when the AI fails, or patch the rules with words from the missed sentences\nWord-level patches already tried twice; the gains did not carry over to a validation set written by a separate AI writing role\nRules left untouched; the rules-plus-AI result set as the headline number\nRules-only 93.5% accuracy and 11.0% miss rate reported alongside as the floor when the AI is down",
      },
    },
    heroImage: "/projects/ansim-ieum/about-desktop.webp",
    cardImage: "/projects/ansim-ieum/card-screens.webp",
    screenshots: [
      {
        src: "/projects/ansim-ieum/train-mobile.webp",
        alt: {
          ko: "훈련 시작 화면. 전체 사례 20개 중 문자와 전화 사례 5개를 한 번에 5분 안팎으로 연습",
          en: "Training start screen: five text and call cases in about five minutes",
        },
      },
      {
        src: "/projects/ansim-ieum/play-mobile.webp",
        alt: {
          ko: "그림 연습 고르기. 글이 어려운 분을 위한 상황 그림",
          en: "Picture exercises for people who find reading difficult",
        },
      },
      {
        src: "/projects/ansim-ieum/demo-mobile.webp",
        alt: {
          ko: "의심 문자 확인 화면",
          en: "Suspicious text check screen",
        },
      },
      {
        src: "/projects/ansim-ieum/home-mobile.webp",
        alt: {
          ko: "시작 화면. 연습과 문자 확인 중에서 고르기",
          en: "Start screen: choose between practice and text check",
        },
      },
    ],
    sections: [
      {
        id: "measurement",
        title: {
          ko: "측정 방법과 단서",
          en: "How It Was Measured, and the Caveats",
        },
        body: {
          ko: "2026년 11월 16일, 검증셋 200건(사기 100건, 정상 100건)으로 측정\n규칙과 AI를 함께 쓴 측정은 세 번 실행, 응답 지연 한 건이 섞인 회차는 무효 처리\n유효 2회의 결과가 같아 대표 수치로 사용(본인이 정한 측정 절차 기준), 정상 문자의 8.0%는 조심 단계로 상향\n검증셋 문장은 사람이 아니라 별도 AI 작성 역할이 만들고, 정답 표시는 한 사람(본인)이 담당\n일부 문장은 규칙을 고칠 때 본 적이 있어 완전히 처음 보는 데이터는 아니라는 한계",
          en: "Measured on November 16, 2026 with a 200-item validation set (100 scam, 100 normal)\nRules-plus-AI measurement run three times; the run containing one delayed response was voided\nBoth valid runs gave the same result, used as the headline numbers (by my own measurement procedure); 8.0% of normal texts raised to the caution level\nSentences written by a separate AI writing role, not a person, and labeled by a single annotator (me)\nLimitation: some sentences were seen while editing the rules, so the set is not fully unseen",
        },
        table: {
          ko: {
            columns: ["조건", "정확도", "미탐률", "쓰임"],
            rows: [
              ["규칙과 AI 결합(검증셋 200건, 유효 2회)", "96.0%", "0.0%", "대표 수치"],
              ["규칙만(같은 검증셋)", "93.5%", "11.0%", "AI가 멈췄을 때의 바닥 성능으로 병기"],
              ["규칙 조정에 쓴 데이터", "99.0%", "미기재", "대표 수치에서 제외"],
            ],
          },
          en: {
            columns: ["Condition", "Accuracy", "Miss rate", "Use"],
            rows: [
              ["Rules plus AI (200-item validation set, two valid runs)", "96.0%", "0.0%", "Headline numbers"],
              ["Rules only (same validation set)", "93.5%", "11.0%", "Reported alongside as the floor when the AI is down"],
              ["Data used to tune the rules", "99.0%", "Not reported", "Left out of the headline numbers"],
            ],
          },
        },
      },
      {
        id: "field",
        title: {
          ko: "현장 실증",
          en: "Field Session",
        },
        body: {
          ko: "2026년 11월 13일 오전, 광주 북구 임동의 한 기관 교육장에서 어르신 20명과 진행\n한 분씩 휴대폰 접속을 도운 뒤 각자 연습, 짧은 대화\n11월 24일 2회차에는 5명 참여, 한 분씩 옆에서 접속부터 함께 진행\n두 회차 참여 합계는 25건, 중복 참여 여부 미확인\n끝까지 마친 사람 수와 만족도는 미기록",
          en: "On the morning of November 13, 2026, ran the session with 20 seniors in a training room at an institution in Im-dong, Buk-gu, Gwangju\nHelped each person connect on their phone, then each practiced on their own, with a short conversation\nFive seniors joined the second session on November 24; I sat with each of them from first access\nAttendances across both sessions total 25; unique participants are unverified\nNumber who finished and satisfaction not recorded",
        },
        image: "/projects/ansim-ieum/field-1113.webp",
      },
      {
        id: "architecture",
        title: {
          ko: "구성",
          en: "Architecture",
        },
        body: {
          ko: "Python, FastAPI 백엔드, 규칙 엔진 뒤에 Anthropic Claude API(AI 기능을 불러 쓰는 통로)가 붙는 판별 구조\nHTML, CSS, JavaScript 화면(빌드 도구 없음), 설치 없이 홈 화면에 추가 가능\nSQLite에는 개인을 알아볼 수 없는 통계 값만 저장\nDocker 이미지를 AWS EC2 서버 1대에 배포, Caddy로 HTTPS 처리\nGitHub Actions에서 테스트 실행",
          en: "Python and FastAPI backend; detection runs a rule engine followed by the Anthropic Claude API (the interface for calling the AI model)\nHTML, CSS, and JavaScript interface with no build tool; can be added to the home screen without installation\nSQLite holds only non-identifying statistics\nDocker image deployed to a single AWS EC2 server, HTTPS handled by Caddy\nTests run in GitHub Actions",
        },
      },
    ],
    artifacts: {
      ko: ["웹 서비스(ansimieum.kr)", "최종결과보고 발표자료 5쪽", "사용 매뉴얼 2쪽", "시연영상 2분 22초"],
      en: ["Web service (ansimieum.kr)", "Final report deck (5 pages)", "User manual (2 pages)", "Demo video (2 min 22 s)"],
    },
    interviewQuestions: {
      ko: [
        "정확도 96.0%면 충분히 좋은 수치인데, 왜 단서를 그렇게 많이 붙였나요?",
        "규칙만으로 놓친 11건을 보고도 규칙을 고치지 않은 이유는 무엇인가요?",
        "규칙만으로도 93.5%인데 AI가 왜 필요한가요?",
        "정상 문자의 8.0%에 조심 경고가 붙는 것은 어르신에게 받아들일 만한가요?",
        "목표가 50명이었는데 두 회차 참여 합계가 25건(중복 미확인)이었습니다. 무엇을 배웠고 다음에는 무엇을 바꾸나요?",
        "AI가 틀리거나 늦으면 서비스는 어떻게 동작하나요?",
      ],
      en: [
        "96.0% accuracy is already good. Why did you attach so many caveats?",
        "Why did you leave the rules unchanged even after seeing the 11 texts the rules alone missed?",
        "Rules alone reach 93.5%. Why do you need the AI?",
        "Is a caution warning on 8.0% of normal texts acceptable for seniors?",
        "The target was 50, but attendances totaled 25 across two sessions with unique participants unverified. What did you learn and what would you change next?",
        "How does the service behave when the AI is wrong or slow?",
      ],
    },
    links: {
      demo: "https://ansimieum.kr/",
    },
  },
  {
    slug: "incident-agent-ablation",
    featured: false,
    status: "completed",
    sortDate: "2026-10-22",
    stack: ["LangGraph", "MCP", "RAG", "LLM-as-a-Judge", "LangSmith", "pytest"],
    period: {
      ko: "2026.10.20 - 2026.10.22",
      en: "Oct 20 - 22, 2026",
    },
    category: {
      ko: "SKALA 4기 AI 서비스 개발 Mini-project / 개인 평가",
      en: "SKALA Cohort 4 AI Service Development Mini-project / Individual evaluation",
    },
    title: {
      ko: "장애 대응 AI 도우미 | 서버·DB 장애 매뉴얼 안내 실습",
      en: "Incident Response AI Helper | Finding Server and Database Runbooks",
    },
    summary: {
      ko: "서버나 DB에 문제가 생겼을 때 당직 엔지니어가 필요한 대응 매뉴얼을 빠르게 찾도록 돕는 모의 실습입니다. 2026.10.20~22 SKALA 4기 AI 서비스 개발 미니프로젝트 개인 과제로, 강사 제공 LangGraph·MCP 원본과 모의 모니터링, 런북 6개를 바탕으로 RAG·검수·비용 최적화를 7개 구성으로 분리했습니다. 자체 합성 질문 60개를 구성별 3회씩 1,260회 실행했으며 장애 처리되며 정답 있는 별도 시험 표본(회당 원본24·최종23, 각각 3회)에서 필수 매뉴얼 누락률 56%→9%로 줄였습니다. 외부 AI 작성 15문항×3회 중 해당 36회에서 21회 누락(58%)이었고 실제 장애 환경은 아니었습니다.",
      en: "A simulated exercise on helping on-call engineers quickly find the right runbook when server or database incidents occur. In this individual SKALA mini-project (Oct 20–22, 2026), I used instructor-provided LangGraph/MCP starter code, simulated monitoring and six runbooks, separating RAG, review and cost optimizations into seven configurations. Across 60 synthetic questions, seven configurations and three repeats (1,260 API runs), required-runbook misses fell from 56% to 9% among held-out incidents with a correct runbook (24 baseline, 23 final questions per run, three repeats each). On 15 external AI-written questions ×3 runs, 21/36 eligible runs missed required runbooks (58%). This was not a production deployment.",
    },
    brief: {
      what: { ko: "강사 제공 장애 대응 에이전트에 개선을 스위치로 붙여 효과를 가린 SKALA 4기 개인 평가 과제", en: "SKALA Cohort 4 individual task: added improvements to an instructor-provided incident agent as switches and isolated each effect" },
      pain: { ko: "원본이 질문과 다른 매뉴얼로 답했고, 개선을 한꺼번에 붙이면 효과를 알 수 없음", en: "The original answered with a runbook unrelated to the question, and stacking fixes together would hide which one worked" },
      solution: { ko: "RAG(문서 검색 기반 답변), Judge, 비용 최적화를 설정 스위치로 붙인 7개 구성 비교", en: "Comparison of seven configurations adding RAG (document-search answers), a judge, and cost optimization as config switches" },
      how: { ko: "질문 60개 x 3회, 실제 API(AI 기능을 불러 쓰는 통로) 1,260회 실행, 따로 떼어 둔 시험 문제(holdout) 36개는 v2 구현 전에 고정, 신뢰구간(측정값이 흔들릴 수 있는 폭을 보여 주는 범위)으로 개선별 기여 분리", en: "60 questions x 3 runs, 1,260 real API runs (the API is the interface for calling the AI model); 36 holdout questions fixed before the v2 work; confidence intervals (a range showing how much a measured value could vary) separate each gain" },
      effect: { ko: "장애 처리·정답 있는 holdout 표본(회당 원본24·최종23×3회)에서 필수 매뉴얼 누락 56%→9%\n외부 AI 생성 15문항×3회 중 해당 36회에서 21회 누락(58%)", en: "Required runbook misses 56%→9% among eligible holdout incidents with a correct runbook (baseline 24 and final 23 per run ×3)\nExternal AI-written 15 questions ×3 runs: 21/36 eligible runs missed (58%)" },
    },
    context: {
      ko: "SKALA 4기 AI 서비스 개발 Mini-project(10/20–22 박창렴) 선택과제 1(Base AI Agent 개선), 개인 과제\n원본 에이전트(LangGraph, MCP)는 강사 제공 코드, 원본 노드는 그대로 두고 설정으로 교체\nAI 도구와 함께 진행했고 문서의 수치는 결과 파일과 자동 대조\n모의 모니터링과 직접 만든 합성 질문 60개 기준이며 운영 환경 적용은 아님\n한계: 외부 AI 생성 15문항×3회 중 해당 36회에서 21회 누락(58%)",
      en: "SKALA Cohort 4 AI Service Development Mini-project (Oct 20–22), optional task 1 (improving the base agent), individual assignment\nThe original agent (LangGraph, MCP) was instructor-provided; its nodes were left intact and swapped by config\nI worked with AI tools, and every number in the write-up is checked automatically against the result files\nMeasured on mock monitoring data and 60 synthetic questions I wrote; not a production deployment\nLimit: on 15 external AI-written questions ×3 runs, 21 of 36 eligible runs missed (58%)",
    },
    story: {
      problem: {
        ko: "원본은 질문이 아니라 경고 문구로 매뉴얼을 선택, DB 다운 질문에 응답 지연 매뉴얼로 답변\n검수 규칙은 형식만 확인(30자 이상, 번호 포함)\n**여러 개선을 한꺼번에 붙이면 무엇이 효과였는지 알 수 없는 구조**",
        en: "The original picked a runbook from alert text rather than the question, answering a database-down question with the slow-response runbook\nIts validation rule checked format only (30+ characters and a numbered step)\n**Adding several improvements at once would hide which one actually worked**",
      },
      insight: {
        ko: "개선마다 스위치를 두면 같은 질문끼리 켰을 때와 껐을 때를 짝지어 비교 가능\n시험 문제를 구현 전에 커밋으로 고정해야 \"시험 보고 고쳤다\"는 의심 차단\n**채점하는 AI도 검증 대상**",
        en: "A switch per improvement lets the same question be compared with it on and off\nFixing the test questions in a commit before implementation rules out \"tuned to the test\"\n**The grading AI needs checking too**",
      },
      solution: {
        ko: "7개 구성 x 60문제 x 3회, 실제 API 1,260회 실행(실행 오류 0)\nholdout 36문제는 v2 구현 전에 고정, 기준값은 dev 24문제에서만 조정\n**paired bootstrap 95% 신뢰구간으로 개선별 기여 분리**\n평가 Judge 점수와 별개로 코드로 센 지표 병행, 다른 AI 모델의 블라인드 채점 60건과 대조",
        en: "Seven configurations x 60 questions x 3 runs: 1,260 real API runs with zero execution errors\nThe 36 holdout questions were fixed before the v2 work; thresholds were tuned on the 24 dev questions only\n**Paired bootstrap 95% confidence intervals separated each improvement's contribution**\nCode-counted metrics ran alongside the evaluation judge's score, cross-checked against 60 blind labels from a different AI model",
      },
    },
    team: {
      ko: "개인 과제",
      en: "Individual assignment",
    },
    role: {
      ko: "개인 과제 | 평가 설계, 실험 실행, 결과 분석, 보고서와 발표",
      en: "Individual | Evaluation design, experiment runs, result analysis, report and presentation",
    },
    tags: {
      ko: ["Ablation study", "RAG 평가", "LLM-as-a-Judge", "재현성"],
      en: ["Ablation study", "RAG evaluation", "LLM-as-a-Judge", "Reproducibility"],
    },
    highlights: {
      ko: [
        "RAG 단독 기여: 필수 매뉴얼 누락 **공통 23문항 -46%p(95% CI -70 ~ -22)**",
        "v2 보완(최소 유사도 미만이면 넣지 않음): 무관 매뉴얼 혼입 -24%p(95% CI -41 ~ -10)",
        "파이프라인 Judge는 품질 향상이 확인되지 않아 그대로 보고(질의당 +1.8 ~ 2.7초)",
        "평가 Judge는 다른 AI가 불합격으로 본 답 29개 중 17개(59%)를 합격 처리, 결론은 코드로 센 지표로 도출",
        "같은 부하로 다시 쟀더니 \"캐스케이드가 지연도 줄였다\"는 결론이 사라져 보고서에서 정정",
        "대가: 최종 구성은 원본보다 질의당 +2.5초(p95 8.6초 → 12.1초)",
        "오프라인 테스트 230개(227 통과 + 3 예상 실패/xfail), CI 수치 재생성·문서 대조",
      ],
      en: [
        "RAG alone: missed required runbooks **-46 pp on 23 common questions (95% CI -70 to -22)**",
        "v2 fix (skip runbooks below a minimum similarity): irrelevant runbook citations -24 pp (95% CI -41 to -10)",
        "The pipeline judge showed no confirmed quality gain, and I reported it as such (+1.8 to 2.7 s per query)",
        "The evaluation judge passed 17 of 29 answers (59%) that a different AI had failed, so conclusions rest on code-counted metrics",
        "Re-measuring under equal load removed the finding that the cascade also cut latency, and I corrected the report",
        "Trade-off: the final configuration is 2.5 s slower per query than the original (p95 8.6 s → 12.1 s)",
        "230 offline tests (227 passed + 3 expected failures/xfail), CI regenerated-number and document checks",
      ],
    },
    proof: {
      ko: [
        "기능을 더하기 전에 재는 방법부터 설계",
        "기대와 다른 결과(Judge 효과 미확인, 로컬 모델에서 누락 미개선)도 수치 그대로 기록",
      ],
      en: [
        "Designed the measurement before adding features",
        "Recorded results that went against expectations as measured (no judge gain, no miss-rate gain on a local model)",
      ],
    },
    metrics: [
      {
        value: "56% → 9%",
        label: {
          ko: "필수 매뉴얼 누락률(장애 처리·정답 있는 holdout, 원본24·최종23문항/회 ×3)",
          en: "Required runbook misses (eligible holdout incidents with correct runbooks: baseline 24 / final 23 per run ×3)",
        },
      },
      {
        value: "-84%",
        label: {
          ko: "장애 1건 API 요금($0.00343 → $0.00057, 공개 단가 추정, 에이전트 밖 평가 Judge 비용 제외)",
          en: "API cost per incident ($0.00343 → $0.00057, estimated from list prices, excluding the external evaluation Judge)",
        },
      },
      {
        value: "62.8s → 9.2s",
        label: {
          ko: "동시 질문 10건 처리 시간",
          en: "Time to finish 10 concurrent questions",
        },
      },
      {
        value: "0/71 → 71/71",
        label: {
          ko: "조회 30% 고장 주입 시 끝까지 답한 질문, 고장 위치 5가지 합계(답 품질은 미측정)",
          en: "Questions answered to completion with 30% injected tool failures, summed over 5 failure points (answer quality not measured)",
        },
      },
    ],
    caseStudy: {
      title: {
        ko: "효과가 있을 거라 믿은 Judge를 재 보니",
        en: "Measuring the Judge I Expected to Help",
      },
      summary: {
        ko: "품질 향상은 확인되지 않았고, 쓸모는 다른 곳에서 발견",
        en: "No confirmed quality gain; its use turned up somewhere else.",
      },
      content: {
        ko: "답을 내보내기 전에 검사하는 파이프라인 Judge를 붙이면 품질이 오를 것으로 예상\n같은 질문끼리 짝지어 비교하니 누락, 혼입, 핵심 문구 포함 모두 신뢰구간이 0을 포함해 차이 미확인, 시간과 비용만 증가\n숨기지 않고 조작 테스트로 쓸모를 다시 측정: 답 29개에 일부러 틀린 내용 삽입\n근거에 없는 수치는 코드 검증이 28/28, Judge가 16/28 탐지\n없는 시스템명은 코드 검증이 0/29, Judge가 21/29 탐지(멀쩡한 답 오탐 6/29)\n결론: 수치는 코드로 먼저 거르고, 코드로 세기 어려운 시스템명과 절차에 Judge를 쓰는 **상호 보완 구조**",
        en: "Expected a pipeline judge, which checks answers before release, to raise quality\nPaired by question, confidence intervals for misses, irrelevant citations, and key-phrase coverage all included zero; no difference confirmed, only time and cost rose\nRe-measured its use with a tamper test instead of hiding it: wrong content inserted into 29 answers\nNumbers absent from the evidence: code check caught 28/28, judge 16/28\nMade-up system names: code check caught 0/29, judge 21/29 (6/29 false alarms on clean answers)\nConclusion: a **complementary setup** that filters numbers with code first and uses the judge for system names and procedures that code cannot count",
      },
    },
    heroImage: "/projects/incident-agent-ablation/fig6_contrib.webp",
    screenshots: [
      {
        src: "/projects/incident-agent-ablation/fig1_flow.webp",
        alt: {
          ko: "에이전트 흐름과 교체한 노드",
          en: "Agent flow and the nodes that were swapped",
        },
      },
      {
        src: "/projects/incident-agent-ablation/fig9_judge.webp",
        alt: {
          ko: "구성별 평가 Judge 통과율과 코드로 센 지표 비교",
          en: "Evaluation-judge pass rate versus the code-counted metric by configuration",
        },
      },
      {
        src: "/projects/incident-agent-ablation/fig10_demo.webp",
        alt: {
          ko: "DB 다운 질문에 대한 원본과 최종 구성의 답 비교",
          en: "Original versus final answers to a database-down question",
        },
      },
      {
        src: "/projects/incident-agent-ablation/fig8_fault.webp",
        alt: {
          ko: "도구 고장 주입 시험 결과",
          en: "Results of the injected tool-failure test",
        },
      },
    ],
    sections: [],
    artifacts: {
      ko: ["공개 저장소(README, 수치 근거 CLAIMS.md)", "발표 덱", "회고 문서"],
      en: ["Public repository (README, CLAIMS.md with number sources)", "Presentation deck", "Retrospective"],
    },
    interviewQuestions: {
      ko: [
        "원본 에이전트는 강사 제공 코드였는데, 본인이 한 일은 무엇인가요?",
        "평가 Judge를 믿지 않고 코드로 센 지표로 결론을 낸 이유는 무엇인가요?",
        "파이프라인 Judge가 품질을 올리지 못했는데도 남긴 이유와, 질의당 +2.5초를 감수한 판단은?",
        "합성 문제 60개로 낸 결과를 실제 운영에 그대로 믿을 수 있나요?",
        "holdout 최종 누락이 9%인데 외부 AI 질문의 해당 36회 중 21회(58%)가 누락입니다. 기준값이 개발 문항에 맞춰진 것 아닌가요?",
      ],
      en: [
        "The base agent was instructor-provided code. What did you yourself do?",
        "Why did you draw conclusions from code-counted metrics instead of trusting the evaluation Judge?",
        "The pipeline Judge did not improve quality. Why keep it, and why accept +2.5 seconds per query?",
        "Can results from 60 synthetic questions be trusted as-is in production?",
        "Final holdout misses were 9%, but external AI-written questions missed in 21/36 eligible runs (58%). Could the threshold have fitted the development questions?",
      ],
    },
    links: {
      github: "https://github.com/jang961111-hash/incident-agent-ablation",
    },
  },
  {
    slug: "skala-churn-modeling",
    featured: false,
    status: "completed",
    sortDate: "2026-09-11",
    stack: ["XGBoost", "ExtraTrees", "SHAP", "Stratified K-Fold"],
    period: {
      ko: "2026.09",
      en: "Sep 2026",
    },
    category: {
      ko: "SKALA 4기 종합실습 / 모델 개발과 최적화",
      en: "SKALA Cohort 4 Capstone Lab / Model Development & Tuning",
    },
    title: {
      ko: "가상 저축은행 고객 이탈 예측 | 거래 중단 가능성 분석 실습",
      en: "Virtual Savings Bank Customer Churn | Predictive Analysis Lab",
    },
    summary: {
      ko: "저축은행 담당자가 거래를 중단할 가능성이 큰 고객을 미리 파악할 수 있도록 가상 고객 데이터를 분석한 실습입니다.\n가상 저축은행의 고객 이탈 예측 실습에서 예측 성능 지표 **AUC를 0.7722에서 0.8646으로** 올렸습니다(Validation과 Test 평균). Test 점수로는 모델을 고르지 않는다는 기준을 지켰습니다.",
      en: "A lab analyzing fictional customer data so a savings bank can identify customers at risk of leaving.\nIn a churn-prediction lab for a fictional savings bank, I raised **AUC from 0.7722 to 0.8646** (mean of validation and test) while never selecting a model on test scores.",
    },
    brief: {
      what: { ko: "가상 저축은행 고객 이탈을 예측하는 SKALA 4기 개인 종합실습", en: "SKALA Cohort 4 individual capstone lab predicting customer churn for a fictional savings bank" },
      pain: { ko: "저축은행은 떠날 고객을 미리 알아야 하는데, 학습 데이터가 1,260건뿐이라 Test 점수로 고르면 실력이 아닌 운을 고르게 되는 조건", en: "A savings bank needs to know in advance which customers will leave, but with only 1,260 training rows, choosing by test score selects luck rather than skill" },
      solution: { ko: "Test는 기록만 하고 교차검증으로만 고른 모델, EDA(데이터 탐색)와 SHAP(예측 이유를 항목별로 보여 주는 방법)에서 설계한 파생변수", en: "A model chosen by cross-validation only (test scores only recorded) with features designed from EDA (data exploration) and SHAP (a method that shows which factors drove each prediction)" },
      how: { ko: "5-Fold 3회 반복 CV 점수 15개 평균으로만 선택, 계열이 다른 세 모델을 순위 평균으로 결합", en: "Selected only by the mean of 15 CV scores (5-Fold x 3); three different model families combined by rank averaging" },
      effect: { ko: "AUC 0.7722에서 0.8646으로 상승(Validation과 Test 평균)", en: "AUC rose from 0.7722 to 0.8646 (mean of validation and test)" },
    },
    context: {
      ko: "SKALA 4기 모델 개발과 최적화 과목의 개인 종합실습\n과제 배경은 가상의 저축은행 시나리오(실제 고객사 아님)\n제출 노트북을 새 환경에서 다시 돌려 같은 숫자가 나오는 것까지 확인",
      en: "An individual capstone lab in SKALA Cohort 4's model development course\nThe business setting is a fictional savings bank, not a real client\nRe-ran the submitted notebook in a fresh environment and confirmed the same numbers",
    },
    story: {
      problem: {
        ko: "Train 1,260건의 작은 데이터\nfold별 표준편차 0.025, 상위 앙상블 조합 사이 차이는 0.0005\n**Test 점수로 고르면 실력 대신 운을 고르게 됨**",
        en: "A small dataset of 1,260 training rows\nFold-to-fold standard deviation of 0.025 versus a 0.0005 gap between the top ensembles\n**Selecting on test scores here means selecting luck, not skill**",
      },
      insight: {
        ko: "파생변수의 효과 약 +0.10, 하이퍼파라미터 튜닝의 효과 약 +0.005\n**좋은 변수 하나가 튜닝 여러 번보다 크다**는 것을 숫자로 확인\n파생변수는 EDA와 SHAP에서 본 패턴에서 설계(나이 구간 경계는 전체 데이터 EDA로 정해 약한 유출 가능성이 있음을 인정)",
        en: "Engineered features added about +0.10, hyperparameter tuning about +0.005\nConfirmed in numbers that **one good feature outweighs many rounds of tuning**\nFeatures were designed from patterns seen in EDA and SHAP (age-bin cutoffs came from EDA on the full data, so I acknowledge a mild leakage risk)",
      },
      solution: {
        ko: "Stratified 5-Fold를 3회 반복한 CV 점수 15개의 평균으로만 모델 선택, Test는 기록만\n후보 8개 중 CV 평균 단일 1위는 로지스틱 회귀(0.8551), 2~5개 조합 중 CV 평균 1위는 계열이 다른 세 모델 조합(0.8593)\nAUC가 순위 지표라 순위 평균으로 앙상블\n추천받은 설정도 CV 점수가 떨어지면 채택하지 않음",
        en: "Selected models only by the mean of 15 CV scores (Stratified 5-Fold repeated 3 times); test scores were only recorded\nAmong 8 candidates, the best single model by mean CV was logistic regression (0.8551); among 2-5 model combinations, a mix of three model families was best by mean CV (0.8593)\nEnsembled by rank averaging because AUC is a ranking metric\nRejected any suggested setting whose CV score dropped",
      },
    },
    team: {
      ko: "개인 실습",
      en: "Individual lab",
    },
    role: {
      ko: "개인 실습 | 모델 선택 기준 설계, 파생변수 설계, 실험 기록, 발표 자료 작성",
      en: "Individual | Model-selection criteria, feature design, experiment log, presentation deck",
    },
    tags: {
      ko: ["이탈 예측", "교차검증", "파생변수", "앙상블"],
      en: ["Churn prediction", "Cross-validation", "Feature engineering", "Ensemble"],
    },
    highlights: {
      ko: [
        "**Test는 기록만**, 선택은 Train 안 반복 Cross-validation(5-Fold 3회)으로만",
        "기준 모델(depth 3 의사결정나무) AUC 0.7722 → 최종 앙상블 Validation 0.8716, Test 0.8575",
        "실험 24번을 기록하고, 방향을 바꾼 지점과 이유를 남김",
        "로지스틱 회귀, ExtraTrees, XGBoost를 순위 평균으로 결합",
      ],
      en: [
        "**The test set was only recorded**; selection used repeated cross-validation inside the training set (5-Fold, 3 repeats)",
        "Baseline (depth-3 decision tree) AUC 0.7722 → final ensemble 0.8716 on validation, 0.8575 on test",
        "Logged 24 experiments, including where and why the direction changed",
        "Combined logistic regression, ExtraTrees, and XGBoost by rank averaging",
      ],
    },
    proof: {
      ko: [
        "파생변수 약 +0.10과 튜닝 약 +0.005의 차이를 측정해, 작은 데이터에서는 검증 설계와 변수가 먼저라는 결론",
        "Test 점수를 보면서 고르면 점수는 오르지만 실력은 오르지 않는다는 기준으로 진행",
      ],
      en: [
        "Measured the gap between features (about +0.10) and tuning (about +0.005), and concluded that with small data, validation design and features come first",
        "Never chose by test scores: picking while looking at the test set raises the score, not the skill",
      ],
    },
    metrics: [
      {
        value: "0.8646",
        label: {
          ko: "최종 AUC(Validation과 Test 평균, 기준 모델 0.7722)",
          en: "Final AUC (mean of validation and test; baseline 0.7722)",
        },
      },
      {
        value: "15",
        label: {
          ko: "모델 선택에 쓴 CV 점수(5-Fold 3회 반복)",
          en: "CV scores used for selection (5-Fold × 3 repeats)",
        },
      },
      {
        value: "24",
        label: {
          ko: "기록한 실험 횟수",
          en: "Experiments logged",
        },
      },
    ],
    sections: [],
    artifacts: {
      ko: ["제출 노트북", "실험 기록"],
      en: ["Submitted notebook", "Experiment log"],
    },
    interviewQuestions: {
      ko: [
        "Test를 보지 않고 CV로만 모델을 고른 이유는 무엇인가요?",
        "Valid 0.8716과 Test 0.8575의 차이는 과적합인가요?",
        "파생변수 +0.10, 튜닝 +0.005라는 차이를 보고 무엇을 결정했나요?",
        "전체 데이터로 EDA를 한 것은 유출 위험이 없었나요?",
      ],
      en: [
        "Why did you select models only by CV without looking at the test set?",
        "Is the gap between Valid 0.8716 and Test 0.8575 overfitting?",
        "What did you decide after seeing features add +0.10 and tuning add +0.005?",
        "Wasn't running EDA on the full data a leakage risk?",
      ],
    },
    heroImage: "/projects/skala-churn-modeling/baseline_vs_final_auc.webp",
    screenshots: [
      {
        src: "/projects/skala-churn-modeling/feature_engineering_effect.webp",
        alt: {
          ko: "파생변수 단계별 CV AUC 변화",
          en: "CV AUC at each feature-engineering step",
        },
      },
      {
        src: "/projects/skala-churn-modeling/cv_models_vs_ensemble.webp",
        alt: {
          ko: "후보 모델 8개와 앙상블의 CV 점수 비교",
          en: "CV scores of eight candidate models and the ensemble",
        },
      },
      {
        src: "/projects/skala-churn-modeling/selection_noise_cv_std.webp",
        alt: {
          ko: "상위 조합 간 점수 차이와 fold 표준편차 비교",
          en: "Score gap between top combinations versus fold standard deviation",
        },
      },
    ],
    links: {},
  },
  {
    slug: "skala-lora-eval-audit",
    featured: false,
    status: "completed",
    sortDate: "2026-08-13",
    stack: ["Qwen2.5-1.5B", "LoRA", "SFT"],
    period: {
      ko: "2026.08.12 - 2026.08.13",
      en: "Aug 12 - 13, 2026",
    },
    category: {
      ko: "SKALA 4기 sLLM 및 Fine Tuning / 개인 실습",
      en: "SKALA Cohort 4 sLLM & Fine Tuning / Individual lab",
    },
    title: {
      ko: "가상 회사 사내 규정 안내 챗봇 | 소형 AI 모델 학습과 답변 품질 검증",
      en: "Fictional Employee Policy Chatbot | Small AI Model Training and Response Quality Verification",
    },
    summary: {
      ko: "직원이 인사팀에 연락하기 전 재택근무·보안·복지 규정을 물어볼 수 있도록 교수 제공 가상 회사 챗봇을 학습·평가한 개인 실습입니다. 2026.8.12~13 임성열 교수의 SKALA 4기 16시간 개인 실습에서 가상 Human AI Corporation 규정 QA(학습 582건·검증 97건·평가 20문항)와 Qwen2.5-1.5B로 LoRA 학습을 실행했습니다. 교육용 합산 점수는 0.0862→0.3852였지만 사실 정확도가 아닙니다. 평가 20문항 중 15문항에 환각 검사가 없었고, 가이드 권장 384토큰 설정에서 정답 148/582건(25.4%)이 잘렸습니다. 측정과 데이터의 신뢰성부터 검증해야 한다는 것을 배웠습니다.",
      en: "An individual lab using an instructor-provided fictional company chatbot to answer staff questions about working remotely, security and employee benefits before contacting HR. In a 16-hour SKALA Cohort 4 individual lab (Aug 12–13, 2026), I ran LoRA training using instructor-provided Human AI Corporation policy Q&A (582 training, 97 validation, 20 evaluation questions) with Qwen2.5-1.5B. The course composite score rose from 0.0862 to 0.3852; this was not factual accuracy. Hallucination checks were absent for 15/20 questions and the guide-recommended setting of 384 tokens truncated answers for 148/582 training samples (25.4%). I learned to verify measurement and data before trusting a better score.",
    },
    brief: {
      what: { ko: "교수 제공 가상 사내 규정 안내 챗봇, SKALA 4기 개인 실습(임성열 교수, 2026.8.12~13, 16시간)", en: "Instructor-provided fictional employee-policy chatbot, individual SKALA Cohort 4 lab (Aug 12–13, 2026, 16 hours)" },
      pain: { ko: "직원은 사내 규정을 정확히 알아야 하지만 추가 학습 점수 0.0862→0.3852가 사실 정확도를 뜻하는지 확인되지 않음", en: "Employees need accurate policy answers, but the fine-tuning composite score of 0.0862→0.3852 does not establish factual accuracy" },
      solution: { ko: "교수 제공 자료로 Qwen2.5-1.5B LoRA를 학습하고, 평가 범위와 가이드 권장 설정의 한계를 밝힌 감사 보고서", en: "A report on LoRA fine-tuning with instructor-provided materials, evaluating the check coverage and limitations of the guide-recommended setting" },
      how: { ko: "평가 코드를 문항 유형별로 읽어 검사 범위를 표로 정리하고, 학습 샘플 잘림을 사후 점검", en: "Read the evaluation code by question type to tabulate check coverage, then audited training-sample truncation after the fact" },
      effect: { ko: "측정 결과: 환각 검사는 20문항 중 5문항에만 적용, 학습 샘플 582건 중 148건(25.4%)의 정답이 잘림", en: "Measured: hallucination check covered only 5 of 20 questions; answers were truncated in 148 of 582 training samples (25.4%)" },
    },
    context: {
      ko: "2026.8.12~13 임성열 교수 sLLM 및 Fine Tuning(16시간), 개인 실습\n교수 제공 Human AI Corporation 인사·보안·복지 QA: 학습582·검증97·평가20(known15/unknown5)\n1일차 제공 검색 결과 분석(직접 검색 재현 아님), 2일차 Qwen2.5-1.5B LoRA 학습·평가 감사\nAI 도구와 함께 점검했고 최종 검증 직접 수행; 교육 평가 합산 점수의 환각 검사 공백 기록",
      en: "Aug 12–13, 2026 (16 hours), individual sLLM & Fine Tuning lab\nInstructor-provided Human AI Corporation HR/security/welfare Q&A: train 582, validation 97, evaluation 20 (15 known/5 unknown)\nDay 1 analyzed supplied retrieval outputs without reproducing search; Day 2 ran Qwen2.5-1.5B LoRA and audited evaluation\nUsed AI tools with personal final verification; recorded the hallucination-check gap in the course composite score",
    },
    story: {
      problem: {
        ko: "평균 Total 0.0862 → 0.3852, 약 4.5배 상승\n**오른 점수가 무엇을 재고 있는지**가 확인되지 않은 상태",
        en: "Mean total score rose from 0.0862 to 0.3852, about 4.5×\n**What the higher score was actually measuring** had not been checked",
      },
      insight: {
        ko: "20문항 중 15문항은 Hallucination(환각) 검사가 코드에서 꺼져 있음\n최고점 문항(Total 0.702)이 자료에 없는 등급을 지어낸 답\n집계 환각률 0.0의 분모는 검사가 켜진 5문항뿐",
        en: "For 15 of 20 questions, the hallucination check was disabled in code\nThe top-scoring item (total 0.702) was an answer that invented a grade not in the source\nThe reported 0.0 hallucination rate covered only the 5 questions where the check was on",
      },
      solution: {
        ko: "문항 유형별로 평가 코드의 검사 범위를 표로 정리\n가이드 권장 max_length 384 설정에서 **학습 샘플 582건 중 148건(25.4%)의 정답이 잘림**(코드 기본값512 기준 길이 분석상 18건, 재학습 성과 아님)\n점수와 함께 지표와 설정의 한계를 보고서에 명시",
        en: "Mapped evaluation-code coverage by question type\nAt the guide-recommended max_length of 384, **148 of 582 training answers (25.4%) were truncated** (length audit estimates 18 at code default 512; not a retraining result)\nReported limitations of the metric and configuration alongside the score",
      },
    },
    team: {
      ko: "개인 과제",
      en: "Individual assignment",
    },
    role: {
      ko: "개인 과제 | 학습 실행, 평가 코드 점검, 설정 감사, 보고서 작성",
      en: "Individual | Training runs, evaluation-code review, settings audit, report",
    },
    tags: {
      ko: ["LLM 평가", "환각 검증", "파인튜닝", "재현성"],
      en: ["LLM evaluation", "Hallucination check", "Fine-tuning", "Reproducibility"],
    },
    highlights: {
      ko: [
        "점수 4.5배 상승을 성과로 적지 않고 **평가 지표의 검사 범위부터 확인**",
        "Hallucination 검사가 20문항 중 5문항에만 적용된다는 것을 코드에서 확인",
        "가이드 권장 max_length 384에서 학습 샘플 582건 중 148건(25.4%)의 정답이 잘린 것을 사후 감사로 발견(코드 기본값 512)",
        "내 판단 실패 2건을 보고서에 기록(초기 소요 시간 추정을 믿고 중단, 검증 없이 메모리 설정 변경)",
      ],
      en: [
        "Did not report the 4.5× gain as a result before **checking what the metric actually covers**",
        "Confirmed in code that the hallucination check applied to only 5 of 20 questions",
        "A post-hoc audit found that the guide-recommended max_length of 384 truncated answers in 148 of 582 training samples (25.4%); the code default was 512.",
        "Recorded two of my own judgment failures in the report (stopping a run on an early time estimate, changing a memory setting without checking)",
      ],
    },
    proof: {
      ko: [
        "이 과제에서는 좋게 나온 숫자를 측정 방법부터 다시 확인",
        "가정으로 바꾼 설정이 실측으로 반증되자 바로 되돌리고 기록",
      ],
      en: [
        "In this assignment I re-checked the measurement first, precisely because the number looked good",
        "When a setting I changed on an assumption was disproved by measurement, I reverted it at once and logged it",
      ],
    },
    metrics: [
      {
        value: "15 / 20",
        label: {
          ko: "환각 검사가 적용되지 않은 평가 문항",
          en: "Evaluation questions without a hallucination check",
        },
      },
      {
        value: "25.4%",
        label: {
          ko: "가이드 권장384 설정에서 정답이 잘린 학습 샘플(582건 중148건)",
          en: "Training answers truncated at guide-recommended 384-token setting (148 of 582)",
        },
      },
      {
        value: "4.5×",
        label: {
          ko: "점수 상승(0.0862 → 0.3852, 환각 검사 공백이 있는 지표 기준)",
          en: "Score gain (0.0862 → 0.3852, on a metric with a hallucination-check gap)",
        },
      },
    ],
    sections: [],
    artifacts: {
      ko: ["서브노트 보고서"],
      en: ["Lab report"],
    },
    interviewQuestions: {
      ko: [
        "점수가 4.5배 올랐는데 왜 그 결과를 그대로 받아들이지 않았나요?",
        "평가 코드에서 환각 검사가 빠진 것을 어떻게 찾았나요?",
        "max_length 384 설정의 영향을 어떻게 측정했나요?",
        "보고서에 적은 판단 실패 2건 가운데 바로 되돌린 것은 무엇이었나요?",
      ],
      en: [
        "Scores rose 4.5-fold. Why didn't you accept that result as is?",
        "How did you find that hallucination checks were missing from the evaluation code?",
        "How did you measure the impact of setting max_length to 384?",
        "Of the two judgment failures in your report, which one did you reverse right away?",
      ],
    },
    heroImage: "/projects/skala-lora-eval-audit/base_vs_finetuned_scores.webp",
    screenshots: [
      {
        src: "/projects/skala-lora-eval-audit/eval_weight_structure.webp",
        alt: {
          ko: "문항 유형별 채점 구조, 20문항 중 15문항은 환각 검사 미적용",
          en: "Scoring structure by question type: 15 of 20 questions have no hallucination check",
        },
      },
      {
        src: "/projects/skala-lora-eval-audit/token_length_audit.webp",
        alt: {
          ko: "학습 데이터 토큰 길이 전수 감사 출력, 582건 중 148건 잘림",
          en: "Full token-length audit of the training data: 148 of 582 samples truncated",
        },
      },
    ],
    links: {},
  },
  {
    slug: "skala-p-match",
    featured: false,
    status: "completed",
    sortDate: "2026-08-11",
    stack: ["Spring Boot", "OAuth2", "JPA", "Mockito", "Vue 3"],
    period: {
      ko: "2026.08",
      en: "Aug 2026",
    },
    category: {
      ko: "SKALA 4기 Agile 방법론 및 MSA 개발 / 팀 실습",
      en: "SKALA Cohort 4 Agile Methodology and MSA Development / Team lab",
    },
    title: {
      ko: "P-Match | 기업 구매 담당자와 공급사를 잇는 조달 매칭 플랫폼",
      en: "P-Match | B2B Procurement Matching Platform",
    },
    summary: {
      ko: "구매기업과 공급기업 담당자가 거래처를 찾고 로그인해 자신의 정보를 조회할 수 있도록 설계한 B2B 조달 팀 실습입니다.\n구매기업과 공급기업을 잇는 B2B 조달 매칭 서비스의 6명 팀 실습입니다. User 도메인을 맡아 **팀 전체를 막던 role 충돌의 원인을 규명**하고, 해결안과 검증 테스트 14건을 만들었습니다.",
      en: "A team lab connecting purchasing companies and suppliers so their staff can find counterparties, log in and view their own information.\nA six-person team lab building a B2B procurement matching service. Owning the User domain, I **traced the role conflict that blocked the whole team**, proposed fixes, and wrote 14 verification tests.",
    },
    brief: {
      what: { ko: "구매기업과 공급기업을 잇는 B2B 조달 매칭 서비스, SKALA 4기 6명 팀 실습(User 도메인 담당)", en: "B2B procurement matching service, SKALA Cohort 4 six-person team lab (User domain owner)" },
      pain: { ko: "구매기업과 공급기업 담당자가 로그인해도 내 정보 조회가 500 오류로 실패, 원인인 role 값 충돌이 팀 전체를 막음", en: "Buyer and supplier users hit a 500 error on profile lookup after login; the cause, a role-value clash, blocked the whole team" },
      solution: { ko: "충돌 원인 규명, 재현표, 해결안 A, B, C 제시와 OAuth2 로그인 흐름", en: "Root-cause analysis, a reproduction table, three fix options, and an OAuth2 login flow" },
      how: { ko: "변환기 코드는 팀원이 작성하고, 본인은 검증 테스트 14건 작성(UserServiceTest 8건은 Mockito 단위 시험, RoleConverterTest 6건)", en: "A teammate wrote the converter; I wrote 14 verification tests (8 Mockito unit tests in UserServiceTest, 6 in RoleConverterTest)" },
      effect: { ko: "본인 작성 검증 테스트 14건 통과\n한계: 실제 HTTP 500에서 200으로 바뀌는 과정은 미측정", en: "All 14 of my verification tests pass\nLimit: the real HTTP 500-to-200 change was not measured" },
    },
    context: {
      ko: "SKALA 4기 Agile 방법론 및 MSA 개발 팀 실습, 도메인별 분업(User, Order, Payment, Matching, Delivery 등)\n강사가 제공한 MSA 템플릿을 조달 도메인으로 바꾸는 과제(팀 인프라는 Kafka, Docker Compose)\n인증 서버는 소스가 없는 완제품이라 고칠 수 없는 조건",
      en: "A SKALA Cohort 4 Agile Methodology and MSA Development team lab split by domain (User, Order, Payment, Matching, Delivery, and more)\nThe task was to adapt an instructor-provided MSA template to the procurement domain (team infrastructure: Kafka, Docker Compose)\nThe auth server was a prebuilt binary without source, so it could not be changed",
    },
    story: {
      problem: {
        ko: "로그인 뒤 내 정보 조회가 500 오류\n인증 서버와 user-service가 같은 users 테이블을 서로 다른 role 값으로 읽는 구조\n**DB에 어떤 값을 넣어도 한쪽이 깨지는 충돌**",
        en: "Fetching the user's own profile after login returned a 500 error\nThe auth server and user-service read the same users table with different role values\n**Whatever value went into the database, one side broke**",
      },
      insight: {
        ko: "계획했던 자체 로그인 방식은 인증 서버가 지원하지 않아 불가능\nOAuth2 Authorization Code Flow로 방향 전환\n충돌은 한쪽 코드의 결함이 아니라 두 서비스의 enum 정의 차이에서 발생한다는 것을 재현표로 확인",
        en: "The planned in-service login was impossible because the auth server did not support it\nSwitched to the OAuth2 Authorization Code Flow\nA reproduction table showed the conflict came from the difference between the two services' enum definitions, not from a defect on one side",
      },
      solution: {
        ko: "원인 규명 → 재현표 작성 → 해결안 A, B, C 제시(A안은 저장 값과 도메인 값을 변환기로 분리)\n변환기 코드는 팀원이 작성, 저는 **검증 테스트 14건** 작성(RoleConverterTest 6건: 매핑, 역매핑, 과도기 값, null, 예외, 왕복 / UserServiceTest 8건)\n로그아웃 오류 수정, 401 시 토큰 자동 갱신, OAuth2 state 파라미터 추가\n커밋된 환경 파일을 발견해 무시 규칙 추가와 팀 공유",
        en: "Root cause → reproduction table → three options (option A separates stored values from domain values with a converter)\nA teammate wrote the converter; I wrote **14 verification tests** (6 in RoleConverterTest: mapping, reverse mapping, transitional values, null, exceptions, round trip / 8 in UserServiceTest)\nFixed logout, added automatic token refresh on 401, and added the OAuth2 state parameter\nFound a committed environment file, added an ignore rule, and told the team",
      },
    },
    team: {
      ko: "6명 팀(도메인별 분업)",
      en: "Six-person team (split by domain)",
    },
    role: {
      ko: "User 도메인 담당 | 로그인과 인증 흐름, 오류 원인 규명, 해결안 제시, 검증 테스트, 문서화",
      en: "User domain | Login and auth flow, root-cause analysis, fix proposals, verification tests, documentation",
    },
    tags: {
      ko: ["MSA", "인증", "원인 분석", "테스트"],
      en: ["MSA", "Authentication", "Root-cause analysis", "Testing"],
    },
    highlights: {
      ko: [
        "고칠 수 없는 인증 서버와의 충돌을 **원인까지 규명해 팀에 문서로 공유**",
        "본인 작성 검증 테스트 14건 통과(UserServiceTest 8건, RoleConverterTest 6건)",
        "팀원이 작성한 변환기(RoleConverter)에 대한 라인과 브랜치 커버리지 100%(2026-09 재측정)",
        "OAuth2 Authorization Code Flow 로그인, 토큰 자동 갱신, state 파라미터로 위조 콜백 방어",
        "실행 방법과 API 목록(Swagger), 로컬 개발 주의사항을 README로 정리",
      ],
      en: [
        "**Traced a conflict with an unchangeable auth server to its root cause and shared it with the team in writing**",
        "All 14 of my verification tests pass (8 in UserServiceTest, 6 in RoleConverterTest)",
        "100% line and branch coverage on the teammate-written RoleConverter (re-measured Sep 2026)",
        "OAuth2 Authorization Code Flow login, automatic token refresh, and a state parameter against forged callbacks",
        "Documented setup, the API list (Swagger), and local development notes in a README",
      ],
    },
    proof: {
      ko: [
        "고칠 수 없는 인증 서버와 맞물린 문제를 재현표로 원인을 좁혀 팀이 결정할 수 있게 정리",
        "한계: 테스트는 단위 시험이라 실제 인증 서버를 띄워 HTTP 500에서 200으로 바뀌는 과정은 측정하지 못함",
      ],
      en: [
        "For a problem tied to an auth server we could not modify, I narrowed the cause with a reproduction table so the team could decide",
        "Limit: these are unit tests, so the real HTTP 500-to-200 change with a running auth server was not measured",
      ],
    },
    metrics: [
      {
        value: "14 / 14",
        label: {
          ko: "본인 작성 검증 테스트 통과",
          en: "My verification tests passing",
        },
      },
      {
        value: "100%",
        label: {
          ko: "변환기 코드 한정 라인과 브랜치 커버리지",
          en: "Line and branch coverage, converter code only",
        },
      },
      {
        value: { ko: "6명", en: "6" },
        label: {
          ko: "팀 인원(도메인별 분업)",
          en: "Team members (split by domain)",
        },
      },
    ],
    sections: [],
    artifacts: {
      ko: ["user-service README", "재현표와 해결안 문서", "검증 테스트"],
      en: ["user-service README", "Reproduction table and options", "Verification tests"],
    },
    interviewQuestions: {
      ko: [
        "/api/users/me 500 오류의 원인이 역할 값 정의 차이라는 것을 어떻게 확인했나요?",
        "팀원이 A안을 구현한 뒤, 본인의 테스트는 무엇을 확인했나요?",
        "변환기는 팀원이 작성했는데, 본인의 검증 테스트는 무엇을 지켜 주나요?",
        "계획한 로그인 방식이 불가능하다는 것을 알았을 때 어떻게 바꿨나요?",
      ],
      en: [
        "How did you confirm that the /api/users/me 500 error came from mismatched role definitions?",
        "After a teammate implemented option A, what did your tests confirm?",
        "A teammate wrote the converter. What do your verification tests protect?",
        "When the planned login approach turned out to be impossible, how did you change course?",
      ],
    },
    heroImage: "/projects/skala-p-match/role_enum_troubleshooting.webp",
    screenshots: [
      {
        src: "/projects/skala-p-match/login_screen.webp",
        alt: {
          ko: "OAuth2 로그인으로 들어가는 진입 화면",
          en: "Entry screen that leads into the OAuth2 login",
        },
      },
      {
        src: "/projects/skala-p-match/service_architecture.webp",
        alt: {
          ko: "팀 최종 발표 자료의 서비스 구조 장",
          en: "Service architecture slide from the team's final deck",
        },
      },
    ],
    links: {},
  },
  {
    slug: "skala-db-sql-lab",
    featured: false,
    status: "completed",
    sortDate: "2026-07-27",
    stack: ["PostgreSQL", "SQL", "Materialized View", "EXPLAIN (BUFFERS)"],
    period: {
      ko: "2026.07.22–24 수업 · 07.26 과제",
      en: "Jul 22–24, 2026 course · Jul 26 assignment",
    },
    category: {
      ko: "SKALA 4기 스마트 데이터 이해 및 활용 / DB·SQL 종합실습",
      en: "SKALA Cohort 4 Smart Data Understanding and Application / DB & SQL Lab",
    },
    title: {
      ko: "CampusHub | 학사관리 데이터베이스의 성적·수강 데이터 분석 및 정확성 검증 실습",
      en: "CampusHub | Academic Enrollment and Grade Data: SQL Analysis and Accuracy Verification",
    },
    summary: {
      ko: "교수가 제공한 가상 학사관리 시스템의 성적·수강 데이터를 조회하고, 첫 수강 학생을 하락으로 잘못 계산하는 오류를 바로잡은 개인 SQL 실습입니다. 별도 구매 데이터의 재구매율도 검증했습니다. 2026.7.24 SKALA 4기 스마트 데이터 이해 및 활용 Day2(백정열/김덕우)의 Q24에서 LAG의 이전 성적 NULL을 CASE에서 먼저 분류해 902/2,302건(39.2%, 고아 ID 2건 포함)의 오분류를 교정했습니다. 수정 전 하락1,876·상승426, 수정 후 하락974·첫 수강902·상승426입니다. Q16의 EXCEPT 집합 검증은 별도 문항이며, 구매 데이터의 재구매율은 172/1,698=10.13%로 정정했습니다. 118쪽 보고서에 25문항·87장 캡처를 남겼습니다.",
      en: "An individual SQL lab on instructor-provided fictional academic grades and enrollment data that corrected the false decline classification of first-time enrollments; a separate purchase-data exercise verified repeat purchase rates. In the SKALA Cohort 4 Smart Data Understanding and Application Day 2 lab (Jul 24, 2026), I corrected Q24 so CASE handles NULL previous grades from LAG first: 902 of 2,302 enrollment rows (39.2%, including two orphan IDs) were reclassified. Before: 1,876 decline and 426 rise; after: 974 decline, 902 first enrollment, 426 rise. Q16 separately used EXCEPT for set verification. The purchase-rate exercise corrected the rate to 172/1,698 (10.13%). My 118-page report documents 25 tasks and 87 captures.",
    },
    brief: {
      what: { ko: "SKALA 4기 개인 DB 종합실습: 교수 제공 CampusHub 학사관리·별도 구매 데이터 SQL 검증", en: "Individual SKALA database lab: instructor-provided CampusHub academic data and separate purchase-data SQL validation" },
      pain: { ko: "재구매율이 오류 두 개가 서로 상쇄돼 정상처럼 보임(초안 10.10%)", en: "The repurchase rate looked normal (draft 10.10%) because two errors offset each other" },
      solution: { ko: "분자와 분모 정의를 따로 검증해 바로잡은 지표와 SQL", en: "A corrected metric and queries, with numerator and denominator definitions verified separately" },
      how: { ko: "Q24 LAG 이전 성적 NULL을 CASE에서 먼저 분류해 첫 수강 오류 교정. Q16 EXCEPT 집합 검증은 별도 문항; 재구매율 분자·분모 검증 및 성능 실험도 별개", en: "For Q24, CASE checks LAG's NULL previous grade first to correct first-enrollment classification. The Q16 EXCEPT set test, purchase-rate validation and performance experiment are separate." },
      effect: { ko: "재구매율 분모를 2,228명에서 1,698명으로 바로잡아 10.13%로 정정, 종합실습 2에서 오분류 902건 교정", en: "Corrected the repurchase-rate denominator from 2,228 to 1,698 customers (10.13%), and fixed 902 misclassified rows in lab 2" },
    },
    context: {
      ko: "SKALA 4기 스마트 데이터 이해 및 활용(7/22–24), 개인 DB/SQL 실습 세 개 각각 100점(S); 별도 E-Commerce Day3 과제 보고서 7/26\n2026.7.24 스마트 데이터 이해 및 활용 Day2(백정열/김덕우): 교수 제공 CampusHub 학생1,000·수강2,302(고아 ID2)·고객500·주문3,000·사원311, PostgreSQL17 psql, 25/25·118p·87캡처\nQ24 개인 902건 수정은 4인 팀 데이터 분석과 구분",
      en: "SKALA Cohort 4 Smart Data Understanding and Application (Jul 22–24); three individual DB/SQL labs each scored 100 (S); separate E-Commerce Day 3 report dated Jul 26\nJul 24, 2026 Smart Data Understanding and Application Day 2: instructor-provided CampusHub data (1,000 students, 2,302 enrollments including 2 orphan IDs, 500 customers, 3,000 orders, 311 employees), PostgreSQL 17 psql, 25/25 tasks, 118-page report, 87 captures\nQ24's 902-row individual correction is distinct from the four-person team data-analysis exercise.",
    },
    story: {
      problem: {
        ko: "30일 내 재구매율 초안 값 10.10%, 겉으로는 정상\n리뷰에서 분모 정의를 지적받아 다시 검증하니 오류가 하나가 아니라 **둘이었고 서로 상쇄**된 값\n하나만 고치면 8.98%로 오히려 더 틀어지는 구조",
        en: "The first draft of the 30-day repurchase rate was 10.10%, which looked fine\nAfter a review flagged the denominator definition, re-checking showed not one but **two errors cancelling each other out**\nFixing only one of them made it worse, at 8.98%",
      },
      insight: {
        ko: "미래 주문이 분자에 섞인 오류와, 관찰 30일을 채우지 못한 고객이 분모에 섞인 오류\n숫자가 그럴듯해도 분모와 분자의 정의를 따로 검증해야 한다는 교훈",
        en: "One error let future orders into the numerator; the other let customers without a full 30-day window into the denominator\nThe lesson: even when a number looks plausible, verify the numerator and denominator definitions separately",
      },
      solution: {
        ko: "두 오류를 함께 고쳐 재구매율 10.13%로 정정(분모 1,698명, 분자 172명)\nCampusHub Q24: LAG 이전 성적 NULL을 CASE에서 먼저 판별하여 첫 수강 902/2,302건을 하락에서 분리(하락1,876→974·첫902·상승426). Q16 EXCEPT는 별도 문항\n순차 스캔을 끈 조건에서 5회 반복 실측, Materialized View 갱신 비용과 잠금 영향 분석\n종합실습 2는 psql 실행 화면 87장으로 기록",
        en: "Corrected both purchase-rate errors to 10.13% (172/1,698)\nCampusHub Q24: CASE now checks NULL from LAG first, moving 902 of 2,302 enrollments from decline to first enrollment (decline 1,876→974, first 902, rise 426). Q16 EXCEPT was a separate exercise\nMeasured five repeated runs with sequential scans disabled and analyzed Materialized View refresh costs and locking\nRecorded 87 psql execution captures in comprehensive lab 2",
      },
    },
    team: {
      ko: "개인 실습",
      en: "Individual lab",
    },
    role: {
      ko: "개인 실습 | 스키마 설계, 쿼리 작성과 검증, 성능 실험, 기록",
      en: "Individual | Schema design, query writing and verification, performance experiments, records",
    },
    tags: {
      ko: ["데이터 검증", "SQL", "성능 튜닝", "지표 정의"],
      en: ["Data verification", "SQL", "Performance tuning", "Metric definition"],
    },
    highlights: {
      ko: [
        "30일 내 재구매율 정의를 다시 세워 **분모를 2,228명에서 1,698명으로** 바로잡고 10.13%로 정정, 오류 하나만 고치면 8.98%로 더 틀어지는 상쇄 구조 확인",
        "CampusHub Q24에서 LAG의 이전 성적 NULL을 CASE에서 우선 분류하여 첫 수강 902건을 교정. Q16 EXCEPT 집합 검증은 별도 문항",
        "학사관리 DB를 엔티티 5개, 3NF로 설계하고 RESTRICT와 CASCADE 옵션 구분",
        "순차 스캔을 끈 조건에서 5회 반복 실측으로 실행 계획 비교",
        "강사 개별 평가 피드백 100점(S+), 세부 실습 3개 각 100점(S)",
      ],
      en: [
        "Rebuilt the 30-day repurchase-rate definition, correcting the **denominator from 2,228 to 1,698** customers (10.13%), and found that fixing only one error made it worse (8.98%)",
        "In CampusHub Q24, corrected 902 first-enrollment rows by checking LAG's NULL previous grade first in CASE. Q16 EXCEPT set verification was a separate exercise.",
        "Designed an academic database with 5 entities in 3NF, distinguishing RESTRICT from CASCADE",
        "Compared execution plans with 5 repeated runs under sequential scans disabled",
        "100 points (S+) in the instructor's individual feedback, with 100 (S) on each of the three labs",
      ],
    },
    proof: {
      ko: [
        "이 실습에서는 그럴듯한 숫자를 정의부터 다시 확인",
        "핵심 실습 과정을 실행 화면으로 남겨 결과를 다시 확인할 수 있게 기록",
      ],
      en: [
        "In this lab I re-checked the metric's definition first, even though the number looked plausible",
        "Recorded the key lab steps in execution captures so the results can be checked again",
      ],
    },
    metrics: [
      {
        value: "10.13%",
        label: {
          ko: "정정한 30일 내 재구매율(초안 10.10%)",
          en: "Corrected 30-day repurchase rate (draft 10.10%)",
        },
      },
      {
        value: { ko: "902건", en: "902" },
        label: {
          ko: "삼값 논리 결함으로 생긴 오분류 교정",
          en: "Misclassified rows corrected (three-valued-logic flaw)",
        },
      },
      {
        value: { ko: "100점", en: "100" },
        label: {
          ko: "강사 개별 평가 피드백 종합(S+, 최고 등급)",
          en: "Instructor's individual feedback (S+)",
        },
      },
    ],
    sections: [],
    artifacts: {
      ko: ["실습 보고서", "종합실습 2의 psql 실행 화면 87장"],
      en: ["Lab report", "87 psql captures from capstone lab 2"],
    },
    interviewQuestions: {
      ko: [
        "10.10%가 정상처럼 보였는데 무엇을 보고 다시 검증했나요?",
        "오류 하나만 고치면 8.98%로 더 틀어지는 이유를 설명해 주세요.",
        "Q24에서 이전 성적 NULL로 첫 수강 902건이 잘못 분류된 이유와 CASE 수정 방법은 무엇인가요? 별도 Q16에서는 EXCEPT를 어떻게 사용했나요?",
      ],
      en: [
        "10.10% looked normal; what made you verify it again?",
        "Why does fixing only one of the two errors make the rate worse, at 8.98%?",
        "Why were 902 first enrollments misclassified in Q24 due to NULL, and how did you fix CASE? How did you use EXCEPT in the separate Q16 exercise?",
      ],
    },
    heroImage: "/projects/skala-db-sql-lab/repurchase_rate_decompose.webp",
    screenshots: [
      {
        src: "/projects/skala-db-sql-lab/repurchase_rate_fixed.webp",
        alt: {
          ko: "정정한 재구매율 쿼리 결과 10.13%",
          en: "Corrected repurchase-rate query result: 10.13%",
        },
      },
      {
        src: "/projects/skala-db-sql-lab/q06_tuning_record_table.webp",
        alt: {
          ko: "Q6 튜닝 기록표, 순차 스캔을 끈 조건의 반복 실측",
          en: "Q6 tuning record: repeated runs with sequential scans disabled",
        },
      },
    ],
    links: {},
  },
  {
    slug: "argus",
    stack: ["FastAPI", "Vue 3", "PostgreSQL", "OpenAPI"],
    featured: false,
    status: "completed",
    sortDate: "2026-09-04",
    period: {
      ko: "2026.09.02 - 2026.09.04(3일)",
      en: "Sep 2 - 4, 2026 (3 days)",
    },
    category: {
      ko: "SKALA 4기 미니 프로젝트 / AI 웹 서비스 설계",
      en: "SKALA Cohort 4 Mini-project / AI Web Service Design",
    },
    title: {
      ko: "ARGUS | 반도체 공장 설비 부품 교체 승인 지원 서비스",
      en: "ARGUS | Semiconductor Fab Part Replacement Approval Support",
    },
    summary: {
      ko: "설비 담당자가 부품 교체를 신청하면 필요한 검토 근거를 모아 안전관리자가 승인 여부를 판단하도록 돕는 모의 서비스입니다. 2026.9.2~4 SKALA 4기 AI 웹 서비스 설계 5명 팀 과제로, 팀원 현직자 인터뷰를 통해 가설을 보완했고 저는 팀 저장소 백엔드 설계, 최종 발표 및 개인 저장소 검증을 맡았습니다. AI 고정 응답(Mock)으로 승인 흐름을 시험하고 OpenAPI 명세·DBML ERD·41장 발표자료를 남겼습니다. 실제 공장 데이터·승인시간 단축의 실측은 없으며 AI는 근거를 모으고 사람은 최종 판단한다는 원칙을 배웠습니다.",
      en: "A simulated workflow that gathers review evidence for a safety manager to decide whether to approve a requested equipment part replacement. In this five-person SKALA mini-project (Sep 2–4, 2026), a teammate's practitioner interview helped correct assumptions. I handled team backend design, the final presentation and verification in my separate repository. We tested the approval workflow with fixed mock responses and produced OpenAPI specifications, a DBML ERD and a 41-slide deck. No real factory data or approval-time savings were measured; AI gathers evidence and people decide.",
    },
    notice: {
      ko: "아래 화면, 기술 스택, 수치는 팀 작업과 병행해 만든 **개인 저장소 기준**입니다. 5명 팀 공식 저장소는 Java와 Spring Boot로 구현했습니다.",
      en: "The screens, stack, and numbers below come from **my personal repository**, built alongside the team work. The five-person team's official repository uses Java and Spring Boot.",
    },
    cardResult: {
      ko: "설계부터 발표까지 3일, 개인 저장소 라이브 E2E 72건 통과",
      en: "Design to presentation in three days; 72 live E2E checks passed in my personal repository",
    },
    brief: {
      what: { ko: "반도체 fab 부품 교체 승인을 돕는 온프레미스 AI 에이전트, SKALA 4기 5명 팀 3일 미니 프로젝트", en: "On-premise AI agent for semiconductor fab part-replacement approval; SKALA Cohort 4 five-person, three-day mini-project" },
      pain: { ko: "규격, 법령, 안전 승인 정보가 흩어져 있고 협력사는 외부 클라우드 LLM 사용 불가", en: "Spec, regulation, and safety information is scattered, and partner sites cannot use external cloud LLMs" },
      solution: { ko: "AI 에이전트가 근거를 모으고 승인과 거절은 안전관리자가 정하는 승인 워크플로우", en: "Approval workflow where AI agents gather evidence and the safety manager approves or rejects" },
      how: { ko: "개인 저장소에서 외부 전송 차단을 기본값으로 두고 외부 AI 공급자는 명시 허용 시에만 기동하도록 설계", en: "In my personal repository, designed egress to be blocked by default, with an external AI provider starting only when explicitly allowed" },
      effect: { ko: "기대 효과: 흩어진 근거를 한 흐름에서 검토(승인 시간 단축은 실측이 없어 미기재)", en: "Expected: evidence reviewed in one flow (approval-time reduction not reported, as never measured)" },
    },
    context: {
      ko: "SKALA(SK AI Leader Academy) 4기 AI 웹 서비스 설계 미니 프로젝트\n5명 팀이 3일 동안 기획, 설계, 구현, 발표까지 진행\n**외부 클라우드 LLM을 쓸 수 없는** 협력사 환경을 전제로 설계",
      en: "SKALA (SK AI Leader Academy) Cohort 4 mini-project in AI web service design\nFive-person team took planning, design, implementation, and presentation through in three days\nDesigned for partner-company sites that **cannot use external cloud LLMs**",
    },
    story: {
      problem: {
        ko: "규격 확인, 법령 조사, 안전 승인에 필요한 정보가 **여러 곳에 분산**\n대상 협력사는 보안상 외부 클라우드 LLM 사용 불가",
        en: "Information for spec checks, regulatory review, and safety sign-off **scattered across sources**\nTarget partner companies cannot use external cloud LLMs for security reasons",
      },
      insight: {
        ko: "팀원이 진행한 현직자 통화 인터뷰에서 처음 세운 가설 가운데 두 개가 틀린 것으로 확인\n설계 원칙은 **'증명은 에이전트가, 판단은 사람이'**\n에이전트는 근거 수집, 승인과 거절은 안전관리자 담당",
        en: "Phone interview with a practitioner, conducted by a teammate, showed two of our initial hypotheses were wrong\nGuiding principle: **'agents prove, people decide'**\nAgents gather evidence; the safety manager approves or rejects",
      },
      solution: {
        ko: "교체 요청 등록 시 역할별 AI 에이전트(규격과 호환, 법령과 조문, 안전서류)가 검토 결과 생성\n화면은 서버가 지정한 간격으로 진행 상태를 폴링해 표시\n안전관리자는 AI 결과물을 읽기 전용으로 확인한 뒤 승인 또는 거절(사유 포함) 결정\nAI 공급자 기본값은 Mock, 외부 전송은 차단(egress_allowed=false)\n외부 전송이 꺼진 상태에서 외부 AI 공급자를 지정하면 **서버가 기동을 거부**하도록 구성",
        en: "On a replacement request, role-specific AI agents (spec and compatibility, regulations, safety documents) generate review results\nUI polls progress at an interval set by the server\nSafety manager reviews the AI output read-only, then approves or rejects (with a reason)\nAI provider defaults to Mock, external egress blocked (egress_allowed=false)\nIf an external AI provider is set while egress is off, the **server refuses to start**",
      },
    },
    team: {
      ko: "5명 팀(SKALA 4기)",
      en: "Five-person team (SKALA Cohort 4)",
    },
    role: {
      ko: "팀 저장소 백엔드 설계, 최종 발표 / 개인 저장소 병행 구축",
      en: "Backend design for the team repository & final presentation / personal repository built in parallel",
    },
    tags: {
      ko: ["AI 에이전트", "온프레미스", "Human-in-the-loop", "FastAPI", "Vue 3"],
      en: ["AI Agents", "On-Premise", "Human-in-the-loop", "FastAPI", "Vue 3"],
    },
    highlights: {
      ko: [
        "팀원이 진행한 현직자 통화 인터뷰에서 처음 세운 **가설 두 개가 틀린 것** 확인",
        "'증명은 에이전트가, 판단은 사람이' 원칙, **AI 결과는 근거로만**, 승인과 거절은 안전관리자 몫",
        "외부 전송 차단 기본값, 외부 AI는 명시 허용 시에만 기동, **온프레미스 전제를 코드로 강제**",
        "OpenAPI 명세, DBML ERD, 41장 발표자료로 **설계부터 발표까지 3일 안에** 정리",
        "기각된 가설은 발표자료에 일부러 남기고, 승인 시간 단축 같은 효과 수치는 **실측이 없어 미기재**",
      ],
      en: [
        "A practitioner phone interview conducted by a teammate showed that two of our initial hypotheses were wrong.",
        "Under 'agents prove, people decide', AI review output serves only as evidence; approval and rejection stay with the safety manager.",
        "Made egress-off the default and required explicit permission before any external AI provider can start, enforcing the on-premise premise in code.",
        "Delivered an OpenAPI spec, a DBML ERD, and a 41-slide deck within three days.",
        "Kept the rejected hypotheses in the deck on purpose, and left out effect numbers such as approval-time reduction because they were never measured.",
      ],
    },
    proof: {
      ko: [
        "인터뷰로 가설 검증, **틀린 가설을 지우지 않고 남기는** 방식으로 문제 정의",
        "AI의 역할(근거 수집)과 사람의 역할(판단)을 나누는 경계를 **제품 구조와 설정값**에 반영",
        "**측정하지 않은 효과는 주장하지 않는다**는 원칙으로 결과 보고",
      ],
      en: [
        "Defined the problem by testing hypotheses through an interview and keeping the wrong ones on record instead of erasing them.",
        "Designed the boundary between AI (evidence gathering) and people (judgment) into both the product flow and its configuration.",
        "Reported results on the principle of never claiming an effect that was not measured.",
      ],
    },
    metrics: [
      {
        value: "94%",
        label: {
          ko: "개인 저장소 라인 커버리지(pytest 30/30, 2026.09.28 재측정)",
          en: "Line coverage of the personal repository (pytest 30/30, re-measured Sep 28, 2026)",
        },
      },
      {
        value: "72 / 0",
        label: {
          ko: "라이브 E2E(처음부터 끝까지 실제로 돌려 본 시험) 통과 / 실패(개인 저장소 실행 로그 기준)",
          en: "Live E2E tests (run end to end for real) passed / failed (run log of my personal repository)",
        },
      },
      {
        value: "41",
        label: {
          ko: "최종 발표자료 장수",
          en: "Slides in the final deck",
        },
      },
    ],
    caseStudy: {
      title: {
        ko: "증명은 에이전트가, 판단은 사람이",
        en: "Agents Prove, People Decide",
      },
      summary: {
        ko: "안전 승인처럼 책임이 따르는 결정에서 AI는 근거를 모으는 역할에 두고, **판단은 사람에게 남긴** 설계",
        en: "For accountable decisions like safety approval, AI gathers evidence and the judgment stays with people",
      },
      content: {
        ko: "부품 교체 승인은 사고 때 **책임이 따르는 결정**\nAI는 규격, 법령, 안전서류 검토 근거 정리까지, 승인과 거절(사유 기재)은 안전관리자\n현직자 통화 인터뷰(팀원 진행)에서 처음 세운 가설 두 개가 틀린 것으로 확인, 발표자료에 유지\n외부 클라우드 LLM을 못 쓰는 협력사라 외부 전송 차단 기본값, 외부 AI 공급자는 명시 허용 시만 기동\n승인 시간 단축 같은 효과 수치는 실측이 없어 미기재",
        en: "Approving a part replacement is a **decision someone is accountable for** if something goes wrong\nAI packages spec, regulatory, and safety-document review as evidence; the safety manager approves, or rejects with a reason\nPractitioner phone interview (conducted by a teammate) showed two initial hypotheses were wrong; kept in the deck\nPartner companies cannot use external cloud LLMs, so egress is blocked by default and an external AI provider starts only when explicitly allowed\nEffect numbers such as approval-time reduction not reported, since never measured",
      },
    },
    sections: [
      {
        id: "defect",
        title: {
          ko: "부하를 걸다 찾은 결함",
          en: "A Defect Found Under Load",
        },
        body: {
          ko: "개인 저장소 재측정에서, 요청 번호 발급에 부하를 건 결과를 검토하다 발견(운영 환경 아님)\n증상: 하루 1,001번째 요청부터 등록이 전부 실패(500)\n원인: 일련번호를 **문자열로 비교**해 \"999\"가 \"1000\"보다 크다고 판단, 이미 있는 번호를 다시 만들려다 충돌, 재시도 5회를 모두 소진해 실패\n기존 테스트는 3건만 만들고 번호 형식도 세 자리로 고정해 이 경우가 설계에서 빠져 있었음\n999와 1000을 심고 다음 번호가 1001인지 보는 **회귀 테스트를 먼저** 써서, 수정 브랜치에서 수정 전 실패와 수정 뒤 통과 확인\n별도 브랜치 회귀 검증 후 개인 저장소 PR #1은 11/25 main에 병합(실제 운영 적용 아님)\n배운 점: 문자열로 저장한 숫자는 9→10, 99→100, 999→1000 같은 경계값을 먼저 시험해야 함",
          en: "Found while reviewing a re-measurement of the personal repository that load-tested request-number generation (not a production environment)\nSymptom: every registration failed (500) from the 1,001st request of the day\nCause: serial numbers were **compared as strings**, so \"999\" ranked above \"1000\"; it tried to create an existing number again, hit a conflict, and failed after using up all five retries\nThe existing tests created only three requests and fixed the number format at three digits, so this case was never covered\nWrote a **regression test first** that seeds 999 and 1000 and expects 1001 next; on the fix branch, confirmed it failed before the fix and passed after\nAfter regression verification in a separate branch, personal-repository PR #1 was merged into main on Nov 25; not deployed in production\nLesson: numbers stored as strings need boundary tests such as 9→10, 99→100, and 999→1000 first",
        },
      },
      {
        id: "architecture",
        title: {
          ko: "시스템 구조",
          en: "System Architecture",
        },
        body: {
          ko: "Vue 3 + Vite 프론트엔드와 FastAPI(Python) 백엔드가 REST JSON으로 통신\nPostgreSQL(Supabase) 전제, 로컬 SQLite와 PostgreSQL 17 실기동으로 검증(2026.09.28 재측정)\n에이전트는 **공통 인터페이스 뒤에 배치**, 3일 범위에서는 고정 응답(Mock)으로 흐름 검증\n이후 LLM 구현체로 교체할 수 있게 설계\n엔지니어와 안전관리자 역할에 따라 화면과 권한 분리",
          en: "Vue 3 + Vite frontend and FastAPI (Python) backend communicate over REST JSON\nPostgreSQL (Supabase) assumed; verified locally on SQLite and by actually starting PostgreSQL 17 (re-measured Sep 28, 2026)\nAgents placed **behind a common interface**; within the three-day scope, fixed responses (Mock) validated the flow\nDesigned so LLM implementations can replace them later\nScreens and permissions split by role, engineer and safety manager",
        },
      },
    ],
    artifacts: {
      ko: ["OpenAPI 명세", "DBML ERD", "아키텍처와 시퀀스 다이어그램", "발표자료 41장", "화면 캡처"],
      en: ["OpenAPI spec", "DBML ERD", "Architecture & sequence diagrams", "41-slide deck", "Screen captures"],
    },
    interviewQuestions: {
      ko: [
        "인터뷰에서 어떤 가설이 틀린 것으로 확인되었나요?",
        "왜 AI가 승인까지 하지 않고 근거 수집에서 멈추도록 설계했나요?",
        "외부 LLM을 쓸 수 없는 환경이라는 제약을 설계에 어떻게 반영했나요?",
        "1,001번째 요청 결함은 어떻게 찾았고, 왜 기존 테스트가 잡지 못했나요?",
        "결함 수정 PR을 병합하기 전에 어떤 회귀 검증을 했나요?",
      ],
      en: [
        "Which hypotheses did the interview show to be wrong?",
        "Why did you stop the AI at evidence gathering instead of letting it approve?",
        "How did the no-external-LLM constraint shape the design?",
        "How did you find the 1,001st-request defect, and why did the existing tests miss it?",
        "What regression verification did you perform before merging the fix PR?",
      ],
    },
    heroImage: "/projects/argus/agent-run-polling.webp",
    screenshots: [
      {
        src: "/projects/argus/agent-run-polling.webp",
        alt: {
          ko: "AI 검증 진행 화면: 규격과 호환, 법령과 조문, 안전서류 에이전트의 진행 상태를 폴링으로 표시(개인 저장소 구현 화면)",
          en: "AI review progress: polling the status of spec, regulation, and safety-document agents (personal-repository build)",
        },
      },
      {
        src: "/projects/argus/approval-panel.webp",
        alt: {
          ko: "안전관리자 요청 상세: AI 결과물(읽기 전용)과 승인, 거절 처리 패널(개인 저장소 구현 화면)",
          en: "Safety manager request detail: read-only AI output and the approve/reject panel (personal-repository build)",
        },
      },
      {
        src: "/projects/argus/request-form.webp",
        alt: {
          ko: "엔지니어 교체 요청 등록 화면(개인 저장소 구현 화면)",
          en: "Engineer replacement request form (personal-repository build)",
        },
      },
      {
        src: "/projects/argus/team-system-architecture.webp",
        alt: {
          ko: "5명 팀 공식 구조도",
          en: "Official five-person team architecture",
        },
      },
    ],
    links: {
      github: "https://github.com/jang961111-hash/skala-argus",
    },
  },
  {
    slug: "jangbogo",
    stack: ["Next.js", "TypeScript", "Gemini", "Solana", "GCP Cloud Run"],
    featured: false,
    status: "completed",
    sortDate: "2026-08-04",
    period: {
      ko: "2026.08",
      en: "Aug 2026",
    },
    category: {
      ko: "Google x Solana AI Agentic Hackathon",
      en: "Google x Solana AI Agentic Hackathon",
    },
    title: {
      ko: "장보고(JangBogo) | AI 구매 요청의 권한과 예산을 확인하는 가맹점 서비스",
      en: "JangBogo | Merchant Authorization and Budget Check for AI Shopping",
    },
    summary: {
      ko: "AI가 대신 주문한 물건에 대해 가맹점이 구매 권한과 예산을 확인한 뒤 결제 요청을 수락할 수 있도록 기획한 테스트넷 데모입니다.\n구매 에이전트가 가맹점 견적을 비교하고 온체인으로 결제하면, 가맹점 쪽 결정론 정책 엔진이 위임장 서명, 유효기간, 범위, 카트, 예산, 온체인 지불을 **6단계로 검증**하는 에이전트 커머스 게이트웨이입니다.",
      en: "A testnet demo helping merchants check the authorization and budget for an AI-initiated order before accepting the payment request.\nAn agent-commerce gateway: a buyer agent compares merchant quotes and pays on-chain, while a deterministic merchant-side policy engine verifies mandate signature, expiry, scope, cart, budget, and on-chain payment in six steps.",
    },
    brief: {
      what: { ko: "에이전트 결제를 가맹점 쪽에서 검증하는 커머스 게이트웨이, Google x Solana 해커톤 팀 사공이(등록 2명)", en: "Commerce gateway where the merchant verifies agent payments; Team Sagong-i (two registered members), Google x Solana hackathon" },
      pain: { ko: "에이전트가 자율 구매해도 가맹점은 이 주문을 믿어도 되는지 알 수 없음", en: "Even when agents buy on their own, merchants cannot tell whether an order can be trusted" },
      solution: { ko: "LLM 대신 결정론 정책 엔진이 6단계로 검증하는 가맹점 쪽 게이트웨이", en: "Merchant-side gateway where a deterministic policy engine, not the LLM, verifies in six steps" },
      how: { ko: "위임장 서명, 유효기간, 범위, 카트, 예산, 온체인 지불 순으로 검증, Solana devnet에서 x402 방식 결제", en: "Checks mandate signature, expiry, scope, cart, budget, then on-chain payment; x402-style payment on Solana devnet" },
      effect: { ko: "단위 11 + 통합 20 테스트 31/31 통과, 예산 초과 등 5종 차단을 테스트로 확인(devnet 데모 범위, 실제 결제 없음)", en: "11 unit + 20 integration tests passed (31/31), five attack and error types blocked in tests (devnet demo scope, no real payments)" },
    },
    context: {
      ko: "Google x Solana AI Agentic Hackathon에 팀 사공이(402, 등록 2명)로 제출\n결제 승인을 모델 밖 결정론 코드에 두는 구조를 해커톤 범위(devnet)에서 시험",
      en: "Submitted to the Google x Solana AI Agentic Hackathon as Team Sagong-i (402, two registered members)\nTested, within hackathon scope (devnet), a structure that keeps payment approval in deterministic code outside the model",
    },
    story: {
      problem: {
        ko: "에이전트 자율 구매가 열려도 가맹점에 남는 질문은 '이 에이전트의 주문을 믿어도 되는가'\n카드 결제는 본인인증 단계에 사람이 필요해 에이전트가 끝까지 결제하기 어려운 구조",
        en: "Even when agents can buy on their own, merchants are left asking whether an agent's order can be trusted\nCard payments need a human at the authentication step, so an agent can hardly complete checkout alone",
      },
      insight: {
        ko: "경쟁 제출작은 구매자측 한도 지갑에 집중한다고 분석\n비어 있던 판매자측(가맹점 온보딩 + 검증)을 겨냥\n프롬프트 인젝션은 완전히 막을 수 없다고 판단\n한도 집행은 LLM 대신 결정론 정책 엔진이 맡도록 신뢰 경계 설정",
        en: "Analysis: competing entries concentrate on buyer-side spending-limit wallets\nTargeted the empty merchant side (onboarding and verification)\nJudged that prompt injection cannot be fully prevented\nTrust boundary set so a deterministic policy engine, not the LLM, enforces limits",
      },
      solution: {
        ko: "견적 선택은 최저 단가 규칙, Gemini는 선택 사유 두 문장 서술에만 사용, 결제 승인은 정책 엔진\n가맹점은 코드 없이 온보딩해 엔드포인트 발급\nx402 방식(HTTP 402 → USDC 지불 → 재요청)으로 Solana devnet에서 결제\n주문 nonce를 memo로 묶어 온체인 지불 대조\n검증 6단계는 UI 스텝퍼로 시각화",
        en: "Quotes are chosen by a lowest-unit-price rule; Gemini only writes a two-sentence rationale; payment approval by the policy engine\nMerchants onboard without code and receive an endpoint\nPayment on Solana devnet via the x402 pattern (HTTP 402 → USDC payment → retry)\nOrder nonce bound into the memo to match on-chain payment\nSix verification steps visualized as a UI stepper",
      },
    },
    team: {
      ko: "팀 사공이(402), 등록 2명",
      en: "Team Sagong-i (402), two registered members",
    },
    role: {
      ko: "팀장, PM | 기획안 선정과 승인, UX 개선 지시, GCP 계정과 키 설정, 제출과 팀 운영",
      en: "Team lead, PM | Chose and approved the plan, directed UX fixes, set up GCP accounts and keys, and handled submission and team coordination",
    },
    tags: {
      ko: ["AI 에이전트", "Gemini", "Solana", "x402", "Next.js", "Cloud Run"],
      en: ["AI Agents", "Gemini", "Solana", "x402", "Next.js", "Cloud Run"],
    },
    highlights: {
      ko: [
        "구매자 쪽에 몰린 경쟁 흐름과 달리 **판매자 쪽(가맹점 온보딩과 검증)**을 문제로 설정",
        "견적 선택은 최저 단가 규칙, LLM은 선택 사유 서술만, 예산과 범위와 만료 집행은 **결정론 정책 엔진**에 둔 신뢰 경계",
        "예산 초과, 만료 위임장, 범위 밖, 과소지불, 리플레이 5종 차단",
        "차단 동작을 테스트로 확인(단위 11 + 통합 20 = **31/31 통과**)",
        "개발 중 원두 조달 지시에 에이전트가 **방금 온보딩된 최저가 베이글**을 사 온 사고",
        "이 사고를 계기로 맞는 상품이 없으면 빈 견적을 돌려주도록 수정",
      ],
      en: [
        "Unlike competing entries clustered on the buyer side, the problem was set on the merchant side (onboarding + verification).",
        "Trust boundary: a lowest-unit-price rule picks the quote, the LLM only writes the rationale, and a deterministic policy engine enforces budget, scope, and expiry.",
        "Tests confirm that five failure/attack types are blocked: over-budget, expired mandate, out-of-scope, underpayment, replay (11 unit + 20 integration = 31/31 passing).",
        "After an incident where the agent, asked to source coffee beans, bought the cheapest newly onboarded bagel instead, quoting was changed to return an empty quote when nothing matches.",
      ],
    },
    proof: {
      ko: [
        "AI에게 맡길 일(선택 사유 설명)과 **맡기면 안 되는 일(견적 선택, 결제 승인)**을 나눠 구조에 반영",
        "테스트로 확인한 동작과 데모 한계(devnet, 고정 환율 시뮬레이션 등)를 **README에 구분 공개**",
      ],
      en: [
        "Separated what AI should do (explaining the choice) from what it must not (choosing quotes, approving payment), and built that into the architecture.",
        "Published test-verified behavior separately from demo-scope limits (devnet, fixed-rate simulation, etc.) in the README.",
      ],
    },
    metrics: [
      {
        value: "31/31",
        label: {
          ko: "단위 11 + 통합 20 테스트 통과",
          en: "11 unit + 20 integration tests passing",
        },
      },
      {
        value: { ko: "6단계", en: "6 steps" },
        label: {
          ko: "판매자측 결정론 검증",
          en: "Merchant-side deterministic checks",
        },
      },
      {
        value: { ko: "5종", en: "5 types" },
        label: {
          ko: "차단 검증된 공격, 오류",
          en: "Attack/error types verified as blocked",
        },
      },
    ],
    sections: [
      {
        id: "trust-boundary",
        title: {
          ko: "신뢰 경계: LLM 불개입 검증 6단계",
          en: "Trust Boundary: Six Checks Without the LLM",
        },
        body: {
          ko: "검증 순서는 ① 위임장, 카트 ed25519 서명 → ② 위임 유효기간 → ③ 위임 범위(카테고리)\n이어서 ④ 카트 정합성(단가, 재고) → ⑤ 누적 예산 한도\n마지막 ⑥ 온체인 지불 일치(금액, 수취인, memo=nonce, 리플레이)\n1~5단계는 결제가 일어나기 전에 거절되어 자금이 이동하지 않는 구간(순차 요청 기준, 동시 요청 경합은 제출 뒤 점검에서 따로 확인)\n6단계는 온체인 트랜잭션을 조회해 대조",
          en: "Verification order: ① mandate and cart ed25519 signatures → ② mandate expiry → ③ mandate scope (category)\nThen ④ cart consistency (unit price, stock) → ⑤ cumulative budget limit\nFinally ⑥ on-chain payment match (amount, recipient, memo = nonce, replay)\nSteps 1-5 reject before any payment happens, so no funds move (for sequential requests; concurrent races were examined separately after submission)\nStep 6 checks against the on-chain transaction",
        },
      },
    ],
    artifacts: {
      ko: ["데모 영상", "GitHub 저장소", "설계, QA 문서", "프로젝트 소개서"],
      en: ["Demo video", "GitHub repository", "Design & QA docs", "Project brief"],
    },
    interviewQuestions: {
      ko: [
        "왜 구매자측이 아니라 판매자측을 문제로 잡았나요?",
        "LLM과 정책 엔진의 역할을 어떻게 나눴고, 그 이유는 무엇인가요?",
        "베이글 사고의 원인은 무엇이었고, 어떻게 막았나요?",
        "짧은 해커톤 일정에서 무엇을 먼저 정하고 무엇을 뺐나요?",
      ],
      en: [
        "Why did you target the merchant side instead of the buyer side?",
        "How did you split responsibilities between the LLM and the policy engine, and why?",
        "What caused the bagel incident, and how did you prevent it?",
        "On a short hackathon schedule, what did you decide first and what did you cut?",
      ],
    },
    heroImage: "/projects/jangbogo/agent-run.webp",
    screenshots: [
      {
        src: "/projects/jangbogo/agent-run.webp",
        alt: {
          ko: "에이전트 콘솔: 자율 조달 실행 로그와 판매자측 6단계 검증 결과",
          en: "Agent console: autonomous procurement log and six-step merchant-side verification",
        },
      },
      {
        src: "/projects/jangbogo/policy-block.webp",
        alt: {
          ko: "네거티브 데모: 예산 초과 주문을 결제 전에 차단",
          en: "Negative demo: an over-budget order blocked before payment",
        },
      },
      {
        src: "/projects/jangbogo/merchants.webp",
        alt: {
          ko: "가맹점 온보딩: 코드 없이 엔드포인트 발급",
          en: "Merchant onboarding: endpoint issued without code",
        },
      },
      {
        src: "/projects/jangbogo/ledger-settlement.webp",
        alt: {
          ko: "주문과 정산 화면, 주문마다 Solana devnet 거래 연결",
          en: "Orders and settlement screen with each order linked to a Solana devnet transaction",
        },
      },
    ],
    links: {
      github: "https://github.com/jang961111-hash/jangbogo",
      youtube: "https://youtu.be/ALdVyGhXPT8",
    },
  },
  {
    slug: "skt-prompt-contest",
    stack: ["Claude", "Prompt design"],
    featured: false,
    status: "completed",
    sortDate: "2026-08-20",
    period: {
      ko: "2026.08(수상 2026.08.20)",
      en: "Aug 2026 (awarded Aug 20, 2026)",
    },
    category: {
      ko: "SKT 「모두의 Promp.T」 공모전 Life AX 부문",
      en: "SKT 'Promp.T for Everyone' Contest, Life AX",
    },
    title: {
      ko: "SKT 모두의 Promp.T | 부모님을 위한 사기 문자 판단 연습 코치",
      en: "SKT Promp.T for Everyone | Scam Text Practice Coach for Parents",
    },
    summary: {
      ko: "부모님이 의심 문자를 스스로 판단할 수 있도록 정답을 알려주는 대신 질문으로 위험 신호를 찾게 돕는 개인 출품작입니다.\nSKT 「모두의 Promp.T」 공모전 Life AX 부문에서 **최우수상을 받은 개인 출품작**입니다. AI에게 주는 지시문(프롬프트)으로, AI가 판별해 주지 않고 질문으로 이끌어 부모님이 문자에서 이상한 곳을 직접 찾게 합니다.",
      en: "An individual contest entry that helps parents recognize suspicious-message warning signs themselves through questions rather than simply giving them the answer.\nA solo entry that **won the Top Excellence Award** (Life AX category) in SKT's 'Promp.T for Everyone' contest. It is a prompt, the written instructions given to an AI: instead of judging for them, the AI guides with questions so parents find what looks wrong in a text themselves.",
    },
    brief: {
      what: { ko: "부모님이 사기 문자를 스스로 알아보게 돕는 훈련 코치 프롬프트, SKT 모두의 Promp.T Life AX 부문 개인 출품", en: "Training-coach prompt helping parents spot scam texts themselves; solo entry in SKT 'Promp.T for Everyone' (Life AX)" },
      pain: { ko: "어머니의 질문에 답하기까지 47분간 어머니는 혼자였고, 판단을 대신하면 어머니에게 남는 것이 없음", en: "My mother waited 47 minutes alone for my answer, and judging for her left her with nothing" },
      solution: { ko: "판별해 주지 않고 질문으로 이끄는 「어머니의 판별 카드」 코치 프롬프트", en: "A 'Mother's Judgment Card' coach prompt that guides with questions instead of judging" },
      how: { ko: "AI는 답 대신 질문을 던져 이상한 곳을 직접 찾게 하고, 직접 찾은 것만 카드에 축적", en: "AI asks questions so parents find what looks wrong themselves; only self-found items go on the card" },
      effect: { ko: "Life AX 부문 최우수상 수상(개인), 총 480건 접수, 부문별 최우수상 1명(전체 수상자 12명)", en: "Won the Top Excellence Award, Life AX category (individual); 480 entries in total, one Top Excellence winner per category (12 award winners overall)" },
    },
    cardRole: {
      ko: "문제 정의, 서비스 기획(개인 출품)",
      en: "Problem framing, service planning (solo entry)",
    },
    cardResult: {
      ko: "Life AX 부문 최우수상(2026.08.20)",
      en: "Top Excellence Award, Life AX (Aug 20, 2026)",
    },
    context: {
      ko: "출품작 제목은 「어머니의 판별 카드에는, 제가 알려드린 게 하나도 없습니다」\n어머니의 질문에 제때 답하지 못한 **가족의 실제 경험**에서 출발",
      en: "Entry titled 'My Mother's Judgment Card Contains Nothing I Taught Her'\nStarted from **a real family experience**: not answering my mother's question in time",
    },
    story: {
      problem: {
        ko: "어머니가 경고 문자 사진을 보내며 무시해도 되는지 질문\n제가 답하기까지 47분의 공백, 그동안 어머니는 그 화면을 혼자 보고 계셨던 상황\n저는 어머니를 지켜드린 것이 아니라 어머니의 판단을 대신하던 상태\n대신하는 동안 어머니에게는 **아무것도 남지 않음**",
        en: "My mother sent a photo of a warning text and asked whether she could ignore it\n47 minutes passed before I replied; she looked at that screen alone the whole time\nI had not been protecting her; I had been making her judgments for her\nAs a result, while I did that, **nothing was left** for her",
      },
      insight: {
        ko: "판별기라는 도구를 만드는 대신 사람의 판별력을 키우는 쪽으로 설계 전환\n한 줄로 줄이면 **'판별해주지 않는 AI'**",
        en: "Shifted the design from building a judging tool to building people's own judgment\nIn one line: **'an AI that does not judge for you'**",
      },
      solution: {
        ko: "「어머니의 판별 카드」 형태의 훈련 코치 프롬프트 설계\nAI는 답을 내려주지 않고 부모님이 문자에서 이상한 곳을 찾도록 질문\n**직접 찾은 것만 카드에** 축적",
        en: "Designed a 'Mother's Judgment Card' training-coach prompt\nAI gives no answers; it asks questions so parents find what looks wrong in a text\nOnly **what they found themselves goes on the card**",
      },
    },
    team: {
      ko: "개인 출품",
      en: "Solo entry",
    },
    role: {
      ko: "개인 출품 | 문제 정의, 서비스 기획",
      en: "Solo | Problem framing, service planning",
    },
    tags: {
      ko: ["프롬프트 설계", "Claude", "사기 문자 판별", "Life AX"],
      en: ["Prompt design", "Claude", "Scam-text detection", "Life AX"],
    },
    highlights: {
      ko: [
        "개인 출품으로 SKT 「모두의 Promp.T」 공모전 **Life AX 부문 최우수상** 수상",
        "판별기를 만드는 대신 **사람의 판별력을 키우는** 쪽으로 설계 전환",
        "프롬프트에 둔 **제약 6개마다 넣은 이유**를 제출 자료에 기록, 세 가지 상황에서 유지되는지 동작 기록으로 확인",
      ],
      en: [
        "Won the Top Excellence Award in the Life AX category of SKT's 'Promp.T for Everyone' contest as an individual.",
        "Flipped the design from a judging tool to strengthening the person's own judgment.",
        "Recorded in the submission why each of the six prompt constraints was added, and checked with simulated runs that they held in three situations.",
      ],
    },
    proof: {
      ko: [
        "AI가 사람의 판단을 대신하지 않고 **사람의 판단력을 키우도록** AI 역할 정의",
      ],
      en: [
        "Defined AI's role as strengthening human judgment rather than replacing it.",
      ],
    },
    metrics: [
      {
        value: { ko: "제약 6개", en: "6 constraints" },
        label: {
          ko: "프롬프트 1,563자, 5단계 진행",
          en: "In a 1,563-character prompt with five steps",
        },
      },
      {
        value: { ko: "47분", en: "47 min" },
        label: {
          ko: "문제 정의의 출발점",
          en: "Where the problem definition began",
        },
      },
    ],
    caseStudy: {
      title: {
        ko: "중요한 것은 '하라'가 아니라 '하지 마라'였다",
        en: "What Mattered Was 'Do Not', Not 'Do'",
      },
      summary: {
        ko: "AI가 답을 대신 내리지 않도록 **제약 6개**를 두고, 제약마다 넣은 이유를 제출 자료에 기록",
        en: "Set **six constraints** so the AI would not judge for the user, and recorded in the submission why each was added",
      },
      table: {
        ko: {
          columns: ["제약", "넣은 이유"],
          rows: [
            ["결론을 먼저 말하지 마라", "AI가 사기라고 답하면 묻는 상대만 자녀에서 AI로 바뀌고 판단력은 그대로"],
            ["'그냥 알려줘'에 두 번은 버텨라", "재촉하는 사이에 이미 단서를 보고 있어 답을 늦추는 것이 훈련, 세 번째에는 반드시 안내"],
            ["가짜 문자를 만들지 마라", "모의 훈련은 부모님을 속여야 하고 자식의 연락까지 의심하게 만드는 대가, 실제로 받은 문자만 사용"],
            ["확신 못 하면 단정하지 마라", "가장 위험한 것은 AI의 자신 있는 오답, 틀린 '안전합니다'는 필터가 없는 것보다 나쁨"],
            ["문자 속 번호로 연락하지 마라", "확인 안내가 사기범에게 전화하는 경로가 되지 않도록 직접 찾은 공식 번호만 안내"],
            ["AI가 알려준 것은 카드에 넣지 마라", "카드가 부모님 것이 되려면 빌려온 줄이 없어야 함"],
          ],
        },
        en: {
          columns: ["Constraint", "Why it was added"],
          rows: [
            ["Do not state the conclusion first", "If the AI says it is a scam, only the person being asked changes, from the child to the AI; the judgment stays the same"],
            ["Hold out twice against 'just tell me'", "While pressing, the parent is already looking at clues, so delaying is the training; on the third request the answer is always given"],
            ["Do not make up fake texts", "Mock drills require deceiving parents and make them doubt even their child's messages; only texts actually received are used"],
            ["Do not assert when unsure", "The most dangerous output is a confident wrong answer; a wrong 'this is safe' is worse than no filter"],
            ["Do not contact numbers in the text", "So that checking never becomes a call to the scammer, only an official number the user looked up is suggested"],
            ["Do not add what the AI pointed out to the card", "For the card to be the parent's own, no line on it can be borrowed"],
          ],
        },
      },
      content: {
        ko: "제출 자료의 '왜 이렇게 설계했는가' 절에서 제약별 근거를 표로 정리\n세 가지 상황에서 제약이 유지되는지 확인: 일반 훈련 흐름, '그냥 알려줘' 3회 연속 재촉, '이미 눌렀어' 발화\n'이미 눌렀어'에는 훈련을 바로 멈추고 긴급 대응으로 전환\n출품작의 대화는 동작 기록(시뮬레이션)이며 실사용 기록이 아님",
        en: "The 'Why it was designed this way' section of the submission lays out the rationale for each constraint as a table\nChecked that the constraints held in three situations: the normal training flow, three 'just tell me' requests in a row, and 'I already tapped it'\nOn 'I already tapped it', training stops at once and switches to emergency guidance\nThe dialogues in the entry are simulated runs, not records of real use",
      },
    },
    cardImage: "/projects/skt-prompt/card-award.webp",
    screenshots: [
      {
        src: "/projects/skt-prompt/card-award.webp",
        alt: {
          ko: "수상 발표 포스터 중 Life AX 부문 최우수상 부분(출처: SKT 뉴스룸)",
          en: "Life AX Top Excellence Award section of the award announcement poster (source: SKT Newsroom)",
        },
      },
      {
        src: "/projects/skt-prompt/cover-judgment-card.webp",
        alt: {
          ko: "제출 자료 표지와 판별 카드 예시",
          en: "Cover of the submission with a sample judgment card",
        },
      },
      {
        src: "/projects/skt-prompt/four-step-flow.webp",
        alt: {
          ko: "제출 자료의 '따라 하는 법' 4단계(자녀와 부모님이 쓰는 순서, 프롬프트 내부 5단계와 별개)",
          en: "The four-step how-to for families (separate from the prompt's five internal steps)",
        },
      },
      {
        src: "/projects/skt-prompt/constraint-rationale.webp",
        alt: {
          ko: "프롬프트 제약 6개와 넣은 이유",
          en: "The six prompt constraints and why each was added",
        },
      },
    ],
    sections: [
      {
        id: "review",
        title: {
          ko: "외부 평가",
          en: "External Review",
        },
        body: {
          ko: "SKT 뉴스룸 수상작 소개(2026.09.02)의 심사평\n\"일회성 판별이 아니라 판단 능력을 남기는 방식으로, AI가 알려준 항목은 카드에 넣지 못하게 해 설계 의도가 실제 기록에서도 유지된 점이 돋보였다\"\n심사평이 짚은 부분은 제약 6번('AI가 알려준 것은 카드에 넣지 마라'), 여기서 '기록'은 출품작에 담은 모의 실행 대화의 판별 카드(실사용 기록 아님)",
          en: "Judges' comment from the SKT Newsroom feature on winning entries (Sep 2, 2026, translated)\n\"Instead of a one-off verdict, it builds lasting judgment; by keeping items the AI pointed out off the card, the design intent held up in the card records of its demo runs.\"\nThe part the judges singled out is constraint 6 ('Do not add what the AI pointed out to the card'); the 'records' are the judgment cards in the simulated conversations included in the entry, not records of real use",
        },
      },
    ],
    artifacts: {
      ko: ["공모전 출품작"],
      en: ["Contest entry"],
    },
    interviewQuestions: {
      ko: [
        "왜 '판별해주는 AI'가 아니라 '판별해주지 않는 AI'를 택했나요?",
        "실제로 어머니가 이 프롬프트로 훈련하셨나요? 효과는 어떻게 확인했나요?",
        "제약 6개 중 가장 지키기 어려웠던 것과, 그것을 어떻게 확인했는지 말해 주세요.",
      ],
      en: [
        "Why did you choose an AI that doesn't judge for the user over one that does?",
        "Did your mother actually train with this prompt? How did you confirm it works?",
        "Which of the six constraints was hardest to keep, and how did you check it?",
      ],
    },
    links: {
      article: "https://news.sktelecom.com/230146",
    },
  },
  {
    slug: "krafton-multiplierboard",
    featured: false,
    status: "completed",
    sortDate: "2026-03-28",
    period: {
      ko: "2026.03.28(예선 1일차, 4시간)",
      en: "Mar 28, 2026 (Qualifier Day 1, 4 hours)",
    },
    category: {
      ko: "KRAFTON AI R&D 해커톤 예선 / 개인 참가",
      en: "KRAFTON AI R&D Hackathon Round 1 / Individual",
    },
    title: {
      ko: "MultiplierBoard | 작은 AI 모델로 두 이진수를 곱하는 경연 실습",
      en: "MultiplierBoard | Binary Multiplication with a Small AI Model",
    },
    summary: {
      ko: "제한된 시간 안에 두 이진수를 곱할 수 있는 작은 모델을 만들고 정확성과 모델 규모를 비교한 개인 과제입니다.\nKRAFTON AI R&D 채용 연계형 해커톤 예선의 개인 과제입니다. 6비트 x 6비트 이진 곱셈을 하는 **가장 작은 트랜스포머를 만드는 과제**에서, 정확성 증명이 붙은 구성 해법과 학습 모델 두 가지를 내고 **제한 시간 4시간 안에 답안을 접수**했습니다. 결과는 본선 미진출입니다.",
      en: "An individual competition exercise comparing accuracy and model size for multiplying two binary numbers under a fixed time limit.\nA solo task from the qualifier of the KRAFTON AI R&D recruitment-linked hackathon. In a task to build the smallest transformer that multiplies two 6-bit numbers, I submitted a constructive solution with a correctness proof and a learned model, and filed the answer within the 4-hour limit. I did not advance to the finals.",
    },
    brief: {
      what: { ko: "6비트 x 6비트 이진 곱셈을 하는 작은 트랜스포머를 만드는 KRAFTON AI R&D 해커톤 예선 개인 과제", en: "Solo qualifier task of the KRAFTON AI R&D Hackathon: a small transformer for 6-bit x 6-bit binary multiplication" },
      pain: { ko: "자기 어텐션을 한 층 이상 쓰라는 규칙 아래, 파라미터를 최대한 줄이면서 곱셈을 정확히 수행하는 것이 과제", en: "Under a rule of at least one self-attention layer, perform multiplication exactly with as few parameters as possible" },
      solution: { ko: "파라미터를 최대한 줄이라는 과제에서 구성 해법(98,328개)과 학습 모델(274,898개)을 제출", en: "In a task asking for as few parameters as possible, submitted a constructive solution (98,328) and a learned model (274,898)" },
      how: { ko: "구성 해법은 1층 어텐션으로 입력 12비트를 유일한 스칼라 코드로 바꾸고 스플라인으로 출력 비트를 복원, 학습 모델은 입력 비트를 고정 라우팅하는 희소 어텐션과 MLP", en: "The constructive solution maps the 12 input bits to a unique scalar code with one attention layer and recovers output bits by spline; the learned model uses fixed-routed sparse attention plus an MLP" },
      effect: { ko: "4,096쌍 전수 검증 정확도 100%\n한계: 고정 프로토콜 200에폭이 아닌 20에폭 실측, 결과는 본선 미진출", en: "100% accuracy on exhaustive 4,096-pair check\nLimit: measured at 20 epochs, not the fixed 200-epoch protocol; did not advance to the finals" },
    },
    context: {
      ko: "검증된 것과 안 된 것을 나눠 적은 제출 패키지(코드, 체크포인트, 리포트, 재현 명령)",
      en: "A submission package (code, checkpoints, report, reproduction commands) that separates verified from unverified items",
    },
    story: {
      problem: {
        ko: "자기 어텐션 한 층 이상, 자기회귀 예측, 그리디 디코딩이 규칙인 과제\n문제 1-1은 손으로 정한 가중치와 정확성 증명, 문제 1-2는 학습으로 정확도 99% 이상\n1-2는 옵티마이저, 에폭, 배치까지 학습 프로토콜이 고정",
        en: "Rules: at least one self-attention layer, autoregressive prediction, greedy decoding\nProblem 1-1 needs hand-set weights with a correctness proof; Problem 1-2 needs training to at least 99% accuracy\n1-2 fixes the training protocol down to optimizer, epochs and batch size",
      },
      insight: {
        ko: "1-1은 증명이 필요하므로, 증명하기 쉬운 구성을 고름\n1층 prefix-average 어텐션으로 입력 12비트를 유일한 스칼라 코드로 압축\n출력 비트 복원은 49,152개 점의 1차원 스플라인 보간으로 처리(곱셈 알고리즘을 구현한 것이 아니라 정답을 가중치에 담는 방식)\n1-2는 입력 비트를 명시적으로 라우팅하는 희소 어텐션으로 학습(단일 구성에서만 확인)",
        en: "Since 1-1 needs a proof, chose a construction that is easy to prove\nOne prefix-average attention layer compresses the 12 input bits into a unique scalar code\nOutput bits are recovered by 1-D spline interpolation over 49,152 points (storing answers in the weights, not implementing a multiplication algorithm)\n1-2 trains a sparse attention that routes input bits explicitly (checked with a single configuration only)",
      },
      solution: {
        ko: "1-1은 구성적 정확 모델(98,328 파라미터)로 4,096쌍 전수 검증 100%\n1-2는 고정 라우팅 희소 어텐션과 MLP(274,898 파라미터)\n10K 랜덤, 4,096쌍 전수 검증 모두 정확도 1.0 기록\n검토용 핸드오프 문서와 리뷰 프롬프트 준비\n답안 폼을 접수하고, 첨부 오류는 19분 뒤 다시 보내 운영팀 반영 회신을 받음",
        en: "1-1: constructive exact model (98,328 parameters), 100% on exhaustive check of all 4,096 pairs\n1-2: fixed-routed sparse attention plus MLP (274,898 parameters)\nAccuracy 1.0 on both 10K random and exhaustive 4,096-pair checks\nPrepared a hand-off document and a review prompt for checking\nFiled the answer form, resent the attachment 19 minutes later after a file error, and got the organizers' confirmation",
      },
    },
    team: {
      ko: "개인 참가(채용 연계형 해커톤 예선)",
      en: "Solo entry (recruitment-linked hackathon qualifier)",
    },
    role: {
      ko: "개인 참가 | 문제 분석, 해법 방향 결정, 검증 범위 판단, 리포트 검토와 제출",
      en: "Solo | Problem analysis, solution direction, deciding the verification scope, reviewing and submitting the report",
    },
    tags: {
      ko: ["Transformer", "파라미터 최소화", "검증 설계", "AI R&D"],
      en: ["Transformer", "Parameter Minimization", "Verification", "AI R&D"],
    },
    highlights: {
      ko: [
        "1층 어텐션 구성 해법으로 **4,096쌍 전수 검증 100%** 확인",
        "학습 모델(274,898 파라미터)로 10K 랜덤과 전수 검증 모두 **정확도 1.0 기록**",
        "고정 프로토콜(200에폭)과 달리 실측은 20에폭이라는 한계를 **리포트에 그대로 기재**",
        "제한 시간 안에 답안 폼을 접수하고, 첨부 오류는 19분 뒤 다시 보내 반영 회신을 받음",
      ],
      en: [
        "Confirmed **100% on an exhaustive 4,096-pair check** with a one-layer attention construction.",
        "The learned model (274,898 parameters) **recorded accuracy 1.0** on both 10K random and exhaustive checks.",
        "**Stated in the report** that the measured run used 20 epochs versus the fixed 200-epoch protocol.",
        "Filed the answer form within the limit, and resent the attachment 19 minutes later after a file error, with the organizers confirming.",
      ],
    },
    proof: {
      ko: [
        "검증된 것(전수 4,096쌍)과 안 된 것(200에폭)을 **나눠서 보고**",
        "증명이 필요한 문제에 **증명하기 쉬운 구성**을 고른 판단",
        "제출 뒤 첨부 오류를 발견하고 **바로 다시 보내 반영 확인**",
      ],
      en: [
        "Reported verified items (all 4,096 pairs) and unverified ones (200 epochs) separately.",
        "Chose a construction that is easy to prove for a problem that requires a proof.",
        "Found an attachment error after submitting and resent it right away, getting confirmation.",
      ],
    },
    metrics: [
      {
        value: "100%",
        label: {
          ko: "4,096쌍 전수 검증 정확도",
          en: "Exhaustive 4,096-pair accuracy",
        },
      },
      {
        value: "98,328",
        label: {
          ko: "구성 해법 파라미터",
          en: "Constructive model parameters",
        },
      },
      {
        value: "275K",
        label: {
          ko: "학습 모델 파라미터",
          en: "Learned model parameters",
        },
      },
      {
        value: "1-Layer",
        label: {
          ko: "직접 고른 self-attention 층 수",
          en: "Self-attention layers I chose",
        },
      },
    ],
    caseStudy: {
      title: {
        ko: "검증되지 않은 것은 '검증되지 않았다'고 쓴다",
        en: "If It Isn't Verified, Say So",
      },
      summary: {
        ko: "시간 안에 다 돌리지 못한 학습 프로토콜을 숨기지 않고, 검증 범위를 나눠 적은 사례",
        en: "Not hiding a training protocol that could not finish in time, and reporting the verification scope separately",
      },
      content: {
        ko: "시간 제약으로 고정 프로토콜(200에폭) 미완주\n'측정된 것은 20에폭 실행이며 200에폭 재실행은 중단되었다'고 리포트에 명시, 재현 명령 첨부\n신뢰의 근거는 가능한 전체 입력 4,096쌍에 대한 그리디 디코딩 전수 검증\n결과는 본선 미진출이고 순위와 점수는 공개되지 않음",
        en: "Did not complete the fixed 200-epoch protocol due to time\nThe report states 'the measured run is 20 epochs; the 200-epoch rerun was interrupted', with reproduction commands\nTrust rests on exhaustive greedy-decoding checks of all 4,096 possible inputs\nDid not advance to the finals; rank and score were not disclosed",
      },
    },
    sections: [
      {
        id: "ai-workflow",
        title: {
          ko: "검토용 핸드오프 문서",
          en: "Hand-off Document for Review",
        },
        body: {
          ko: "구현을 마친 뒤 다음 검토자가 몇 분 안에 판단하도록 검증된 것과 안 된 것을 나눈 핸드오프 문서를 남김\n담은 내용은 최선의 제출 수치, 검증 범위, 재현 명령, 폴더 구조, 최종 제출 권고\n다른 모델에 맡길 검토 질문을 리뷰 프롬프트로 정리",
          en: "After implementation, left a hand-off document that separates verified from unverified items so the next reviewer could decide in minutes\nContents: best submission numbers, verification scope, reproduction commands, folder map, final submission recommendation\nWrote the review questions for another model as a review prompt",
        },
      },
    ],
    artifacts: {
      ko: ["제출 리포트 PDF", "학습 곡선", "해법 코드, 체크포인트", "AI 핸드오프 문서"],
      en: ["Submission report PDF", "Learning curves", "Solution code & checkpoints", "AI hand-off documents"],
    },
    interviewQuestions: {
      ko: [
        "왜 1-1을 학습이 아니라 구성적 증명으로 접근했나요?",
        "생성형 AI와 협업할 때 결과물 검증 체계를 어떻게 설계했나요?",
        "시간 제약으로 프로토콜을 완주하지 못했을 때 어떻게 보고했나요?",
      ],
      en: [
        "Why did you approach Problem 1-1 as a constructive proof rather than training?",
        "How did you design the verification loop when collaborating with generative AI?",
        "How did you report results when the protocol couldn't be completed in time?",
      ],
    },
    heroImage: "/projects/krafton-multiplierboard/learning-curve.webp",
    media: {
      presentationHref: "/projects/krafton-multiplierboard/multiplierboard-report.pdf",
      title: {
        ko: "제출 리포트",
        en: "Submission Report",
      },
      presentationLabel: {
        ko: "제출 리포트 보기(PDF, 87KB)",
        en: "View submission report (PDF, 87KB)",
      },
    },
    screenshots: [
      {
        src: "/projects/krafton-multiplierboard/learning-curve.webp",
        alt: {
          ko: "학습 곡선: 20에폭에서 10K 랜덤 정확도 1.0 도달",
          en: "Learning curves: 10K random accuracy reaching 1.0 by epoch 20",
        },
      },
      {
        src: "/projects/krafton-multiplierboard/report-preview.webp",
        alt: {
          ko: "제출 리포트 1페이지: 구성적 정확성 증명과 학습 아키텍처",
          en: "Submission report page 1: constructive exactness proof and learned architecture",
        },
      },
    ],
    links: {},
  },
  {
    slug: "easyexam",
    featured: false,
    status: "completed",
    sortDate: "2026-06-26",
    period: {
      ko: "2026.06.24 - 2026.06.26(3일)",
      en: "Jun 24 - 26, 2026 (3 days)",
    },
    category: {
      ko: "SSAFY 창업캠프 / 사업 피칭",
      en: "SSAFY Startup Camp",
    },
    title: {
      ko: "EasyExam(Qlog) | 학원 강사의 시험지 출제·채점 지원 서비스",
      en: "EasyExam (Qlog) | Exam Preparation and Marking for Academy Teachers",
    },
    summary: {
      ko: "학원 강사가 문제 검색, 시험지 만들기, 채점과 학생 약점 분석을 한곳에서 처리하도록 기획한 팀 사업 피칭입니다.\nSSAFY 창업캠프(삼성, JA Korea)에 팀 No Problem으로 참가해 피칭한, 학원 강사용 AI 문제은행, 시험지 생성, 자동 채점 SaaS입니다. **창업관심팀 최우수팀**으로 선정되었습니다. 5인 팀 사업 기획·피칭이며 실제 구현·시장/효과 실측은 하지 않았고 저는 마케팅·SEO를 담당했습니다.",
      en: "A team business pitch to help tutors find questions, assemble exams, grade work and review student weak points in one place.\nAn AI question-bank, exam-builder, and auto-grading SaaS for academy instructors, pitched by Team No Problem at the SSAFY Startup Camp (Samsung and JA Korea). Selected as Best Team among startup-interest teams. This was a five-person business pitch, not an implemented product or measured market outcome; I handled marketing and SEO.",
    },
    brief: {
      what: { ko: "학원 강사용 AI 문제은행, 시험지 생성, 자동 채점 SaaS, SSAFY 창업캠프 팀 No Problem(5명) 피칭", en: "AI question bank, exam builder, and auto-grading SaaS for academy instructors; pitched by Team No Problem (5) at SSAFY Startup Camp" },
      pain: { ko: "사업 소개 덱 가정으로 강사가 주 10시간 이상을 채점과 출제에 씀", en: "By the business deck's assumption, instructors spend 10+ hours a week on grading and exam creation" },
      solution: { ko: "팀이 설계한, 등록, AI 분류, 시험지 생성, 자동 채점, 약점 분석이 이어지는 데이터 선순환 루프", en: "A team-designed data loop of registration, AI classification, exam generation, auto-grading, and weakness analytics" },
      how: { ko: "팀이 문제 촬영 후 OCR과 자동 태깅, 자연어 시험지 조립, 루브릭 채점으로 설계, 본인은 마케팅과 SEO 담당(발표 당일 SEO Q&A 맵 초안 공유)", en: "The team designed photo-to-OCR tagging, natural-language exam assembly, and rubric grading; I owned marketing and SEO (shared a draft SEO Q&A map on pitch day)" },
      effect: { ko: "창업관심팀 최우수팀 선정", en: "Selected as Best Team among startup-interest teams" },
    },
    context: {
      ko: "팀 No Problem(5명)으로 참가, 학원 강사 팀원의 현장 페인 포인트에서 출발\n사업 소개 덱 발표로 창업관심팀 최우수팀 선정\n저는 마케팅, SEO 담당",
      en: "Joined as Team No Problem (5 members), starting from the field pain points of an academy instructor on the team\nSelected Best Team among the startup-interest teams after pitching a business deck\nOwned marketing and SEO",
    },
    story: {
      problem: {
        ko: "학원 강사는 가르치는 일에 집중해야 하지만 사업 소개 덱의 가정으로는 주 10시간 이상을 채점과 출제에 사용\n기존 도구가 막히는 세 지점은 불편한 문제 등록, 번거로운 시험지 제작, 시간이 걸리는 수기 채점",
        en: "Instructors should focus on teaching, but by the business deck's assumption spend 10+ hours a week on exam creation, grading, and management\nExisting tools block at three points: inconvenient question registration, cumbersome paper assembly, time-consuming manual grading",
      },
      insight: {
        ko: "팀은 개별 기능 세 개 대신 하나의 데이터 선순환 루프로 제품을 구성(덱 4쪽)\n루프는 '등록 → AI 분류 → 시험지 생성 → 자동 채점 → 약점 분석'\n쓸수록 똑똑해지고 갈아타기 어려운 제품이 되는 조건",
        en: "The team built the product as one data flywheel instead of three separate features (deck p.4)\nLoop: 'registration → AI classification → paper generation → auto-grading → weakness analytics'\nCondition for a product that gets smarter with use and is hard to switch away from",
      },
      solution: {
        ko: "책상에서 문제를 찍으면 원근 보정, OCR, 레이아웃 분리 후 학년, 과목, 유형 자동 태깅\n태깅된 문제는 문제은행에 축적\n자연어 한 문장으로 맞춤 시험지 조립\n답안을 찍으면 OCR, VLM, 루브릭 기반으로 즉시 채점, 오답노트 자동 생성\n학원 단위 월 구독으로 설계, 요금은 덱 가정안 9.9만 원과 19.9만 원",
        en: "Photograph a problem at the desk: perspective correction, OCR, layout separation, then automatic tagging by grade, subject, and type\nTagged problems accumulate in the question bank\nOne natural-language sentence assembles a custom exam\nPhotograph answers: instant grading via OCR, VLM, and rubric; mistake notes generated automatically\nDesigned as per-academy SaaS subscription (₩99K/199K per month)",
      },
    },
    team: {
      ko: "팀 No Problem(5명: CEO, CTO, 학원 강사, 마케팅, 인프라)",
      en: "Team No Problem (5: CEO, CTO, instructor, marketing, infra)",
    },
    role: {
      ko: "마케팅, SEO 담당 | 발표 당일 팀 대화방에 SEO Q&A 맵 초안과 발표 참고 자료(PDF, 영상) 공유",
      en: "Marketing & SEO | On pitch day, shared a draft SEO Q&A map and reference material (PDF, video) in the team chat",
    },
    tags: {
      ko: ["EdTech SaaS", "사업 피칭", "마케팅, SEO", "창업"],
      en: ["EdTech SaaS", "Pitching", "Marketing, SEO", "Startup"],
    },
    highlights: {
      ko: [
        "SSAFY 창업캠프 창업관심팀 최우수팀 선정(삼성, JA Korea 주최)",
        "캠프 3일 동안 팀은 사업 소개 덱 발표까지 진행, 저는 **마케팅과 SEO** 담당",
        "팀이 출제, 채점, 분석을 하나의 데이터 선순환 루프로 구성, **쓸수록 문제은행이 쌓이는** 구조",
        "학교교과교습학원 8만여 곳 기준 **SAM 965억 원** 산정 등 시장과 수익모델을 덱의 사업 가정치로 제시",
      ],
      en: [
        "Selected as Best Team among startup-interest teams at the SSAFY Startup Camp (hosted by Samsung and JA Korea).",
        "Over the 3-day camp the team got as far as pitching a business deck; I owned marketing and SEO.",
        "The team structured the product as a data flywheel connecting creation, grading, and analytics.",
        "Presented the market and revenue model as deck assumptions: ₩96.5B SAM across ~80K subject-tutoring academies.",
      ],
    },
    proof: {
      ko: [
        "전직 학원 강사 팀원의 불편을 팀이 AI 파이프라인 구조로 설계",
        "팀은 **데이터 선순환**을 제품 전략으로 발표",
        "발표 당일 SEO Q&A 맵 초안을 공유하고, 장표 형식 요청을 팀에 전달하고, **PDF 대신 링크로 발표**하자고 제안",
      ],
      en: [
        "The team designed an AI-pipeline structure around the pain points of a former instructor on the team.",
        "The team pitched a data flywheel as its product strategy.",
        "On pitch day, shared a draft SEO Q&A map, passed on a slide-format request, and suggested presenting from a link instead of a PDF.",
      ],
    },
    metrics: [
      {
        value: "Best",
        label: {
          ko: "창업관심팀 최우수팀 선정",
          en: "Selected as Best Team",
        },
      },
      {
        value: "3 days",
        label: {
          ko: "캠프 기간(2026.06.24 - 2026.06.26)",
          en: "Camp duration (Jun 24 - 26, 2026)",
        },
      },
    ],
    sections: [
      {
        id: "ai-pipeline",
        title: {
          ko: "팀이 설계한 AI 파이프라인",
          en: "The AI Pipeline the Team Designed",
        },
        body: {
          ko: "등록(INGEST)은 촬영 → 원근 보정, OCR → 문항 분할 → 임베딩 분류 → 지식그래프 태깅\n생성(GENERATE)은 자연어 요청 → 의도 파싱 → 조건 제약 → 문제은행 RAG 검색 → 문항 조합\n채점(GRADE)은 답안 촬영 → OCR, 손글씨 인식(VLM) → 정답, 루브릭 채점\n이어서 신뢰도 분기(낮으면 교사 검수 라우팅) → 기록, 약점 분석\n학원별 데이터 격리(멀티테넌트)를 전제로 설계",
          en: "INGEST: capture → deskew, OCR → item segmentation → embedding classification → knowledge-graph tagging\nGENERATE: natural-language request → intent parsing → constraints → question-bank RAG retrieval → item assembly\nGRADE: answer capture → OCR, handwriting recognition (VLM) → answer key, rubric scoring\nThen confidence branch (low confidence routes to teacher review) → records, weakness analytics\nDesigned on the premise of per-academy data isolation (multi-tenant)",
        },
      },
    ],
    artifacts: {
      ko: ["팀 제출 사업 소개 덱(14p)", "수상 사진"],
      en: ["Team-submitted business deck (14p)", "Award photo"],
    },
    interviewQuestions: {
      ko: [
        "마케팅, SEO 담당으로 발표 당일 무엇을 했나요?",
        "팀이 설계한 AI 채점 신뢰도 분기를 학원 원장에게 어떻게 설명하겠나요?",
        "덱의 시장 숫자(SAM 965억 원)는 어떻게 계산됐나요?",
      ],
      en: [
        "As the marketing and SEO owner, what did you do on pitch day?",
        "How would you explain the team's AI grading confidence routing to an academy owner?",
        "How was the deck's market figure (₩96.5B SAM) calculated?",
      ],
    },
    heroImage: "/projects/easyexam/award-best-team.webp",
    media: {
      presentationHref: "/projects/easyexam/easyexam-deck.pdf",
      title: {
        ko: "사업 소개 덱",
        en: "Business Deck",
      },
      presentationLabel: {
        ko: "팀 제출 덱 보기(PDF, 14쪽, 2.8MB)",
        en: "View the team-submitted deck (PDF, 14 pages, 2.8MB)",
      },
    },
    screenshots: [
      {
        src: "/projects/easyexam/ai-pipeline.webp",
        alt: {
          ko: "팀 발표 덱의 AI 파이프라인 구조 장",
          en: "AI pipeline slide from the team deck",
        },
      },
      {
        src: "/projects/easyexam/best-team-placard-20260626.webp",
        alt: {
          ko: "창업관심팀 최우수팀 현판(2026.06.26 촬영)",
          en: "Best Team placard among the startup-interest teams (photo taken Jun 26, 2026)",
        },
      },
    ],
  },
  {
    slug: "supporty",
    featured: false,
    status: "completed",
    sortDate: "2026-07-05",
    period: {
      ko: "2026.07.03 - 2026.07.05(24시간 개발)",
      en: "Jul 3 - 5, 2026 (24-hour build)",
    },
    category: {
      ko: "D4D Hackathon APAC Seoul 2026 / 디펜스테크 해커톤",
      en: "D4D Hackathon APAC Seoul 2026 / Defense tech hackathon",
    },
    title: {
      ko: "SUPPORTY | AI 코파일럿이 돕는 무인자산 작전지속지원 통제 시스템",
      en: "SUPPORTY | AI Copilot Operator Console for Contested Logistics",
    },
    summary: {
      ko: "D4D(Deploy for Defense) APAC 서울 해커톤에서 **24시간 동안 개발**한 작전지속지원 통제 시스템입니다. 오퍼레이터 한 명이 AI 코파일럿과 함께 지상(UGV)과 공중(VTOL) 무인자산을 동시에 지휘합니다.",
      en: "A contested-logistics control system built in the 24-hour build window of the D4D (Deploy for Defense) APAC Seoul hackathon, where a single operator commands ground (UGV) and aerial (VTOL) unmanned assets alongside an AI copilot.",
    },
    brief: {
      what: { ko: "무인자산 작전지속지원 통제 시스템, D4D APAC 서울 해커톤 24시간 개발, 2명 팀", en: "Control system for unmanned-asset operational sustainment, built in 24 hours at D4D APAC Seoul hackathon; two-person team" },
      pain: { ko: "무인체계 운용이 자산 1대당 조종사 1명이 붙는 선형 인력 구조", en: "Unmanned operations need one pilot per asset, so staffing grows with equipment" },
      solution: { ko: "오퍼레이터 1명이 AI 코파일럿과 지상, 공중 무인자산을 함께 지휘하는 콘솔", en: "A console where one operator commands ground and aerial assets together with an AI copilot" },
      how: { ko: "자연어 명령을 제어 시퀀스로 바꾸고 AI 트리아지로 요청을 정렬, 본인은 콘솔 기획과 프론트엔드 담당", en: "Natural-language commands become control sequences and AI triage sorts requests; I handled console planning and frontend" },
      effect: { ko: "실물 UGV와 VTOL 연동 시연, Oregon UAS Accelerator 특별 트랙 선정", en: "Demo wired to a real UGV and VTOL; selected for the Oregon UAS Accelerator special track" },
    },
    context: {
      ko: "하드웨어, 운용 리드와 2명 팀\n실물 UGV, VTOL과 라이브 오퍼레이터 콘솔을 연동해 시연\nOregon UAS Accelerator 특별 트랙 선정\nD4D 공식 쇼케이스 등재",
      en: "Two-person team with a hardware and operations lead\nDemoed a live operator console wired to a real UGV and VTOL\nSelected for the Oregon UAS Accelerator special track\nListed in the official D4D showcase",
    },
    story: {
      problem: {
        ko: "현행 무인체계 운용은 자산 1대당 조종사 1명이 붙는 선형 인력 구조\n장비가 늘수록 인력도 똑같이 늘어야 하는 한계\n병력이 줄어드는 환경에서는 유지하기 어려운 구조\n우크라이나 의용군 인터뷰에서 나온 증언\n'지원을 요청할 수단조차 없어 제때 조치를 받지 못했다'",
        en: "Current unmanned operations use a linear staffing model: one pilot per asset\nLimit: staff must grow as fast as equipment\nHard to sustain as forces shrink\nTestimony from interviews with Ukrainian volunteer fighters\n'We could not get action in time because we had no means even to request support'",
      },
      insight: {
        ko: "전투가 아니라 '작전지속지원(보급, 정찰, 중계)'을 서비스로 재설계\n작전 판단은 군, 요청 접수 → 우선순위 분류 → 자산 배분, 실행만 맡는 As-a-Service 구조 구상\n1인 다중 통제의 병목은 오퍼레이터의 인지 과부하\nAI가 트리아지와 저위험 구간을 맡는 코파일럿 구조로 풀어야 한다고 판단",
        en: "Reframed the domain from combat to 'operational sustainment support (supply, reconnaissance, relay)' as a service\nAs-a-Service structure in which the military keeps operational judgment, and the service handles only request intake → priority triage → asset allocation and execution\nBottleneck of one-to-many control is operator cognitive overload\nJudged it should be solved with an AI copilot that handles triage and low-risk phases",
      },
      solution: {
        ko: "자연어 지휘(문장 → 제어 시퀀스 변환)\nAI 트리아지(생명 직결도 → 시간 민감도 → 임무 파급효과 순 정렬)\n팀 설계: 듀얼 카메라 병렬 제어, GPS 재밍 대비 비전 항법 전환, 셀룰러↔위성 링크 자동 전환(본인은 콘솔 화면과 시연 시나리오 담당)\n위 기능을 하나의 오퍼레이터 콘솔로 묶음\n실물 UGV, VTOL로 시연(장비 연동은 하드웨어, 운용 리드)",
        en: "Natural-language command (sentence → control sequence conversion)\nAI triage (sorted by life criticality → time sensitivity → mission impact)\nTeam design: parallel dual-camera control, vision-navigation fallback for GPS jamming, automatic cellular/satellite link switching (my part was the console screens and demo scenarios)\nAll of the above combined in one operator console\nDemoed with a real UGV and VTOL (hardware integration by the hardware and operations lead)",
      },
    },
    team: {
      ko: "SUPPORTY 2명 팀(팀장: 하드웨어, 운용 리드 / 본인: 기획, 소프트웨어)",
      en: "SUPPORTY, two-person team (team lead: hardware & operations / me: planning & software)",
    },
    role: {
      ko: "기획, 프론트엔드 | 오퍼레이터 콘솔 기획, 시연 시나리오 설계, 콘솔과 랜딩 페이지 프론트엔드, 시연",
      en: "Planning & Frontend | Operator console design, demo scenario design, console & landing page frontend, live demo",
    },
    tags: {
      ko: ["Defense Tech", "AI 코파일럿", "자연어 지휘", "무인체계 통제"],
      en: ["Defense Tech", "AI Copilot", "NL Command", "Unmanned Systems"],
    },
    highlights: {
      ko: [
        "자산 1대당 조종사 1명의 선형 인력 구조를 **'1인 오퍼레이터 + AI 코파일럿'** 통제 구조로 재설계",
        "**AI 트리아지 큐** 기획: 긴급 요청을 생명 직결도 → 시간 민감도 → 임무 파급효과 순으로 정렬",
        "'전진 5초' 같은 자연어 명령을 **실제 제어 시퀀스로 변환**하는 지휘 UX 설계",
        "24시간 개발에서 실물 UGV, VTOL 연동 시연을 위해 **콘솔 프론트엔드**, 공개 랜딩 페이지, 시연 시나리오를 맡아 완성",
        "Oregon UAS Accelerator 특별 트랙 선정",
      ],
      en: [
        "Redesigned the one-pilot-per-asset staffing model into a single-operator-plus-AI-copilot control structure.",
        "Planned an AI triage queue ordering urgent requests by life criticality, time sensitivity, and mission impact.",
        "Designed a command UX translating natural-language orders like 'forward 5 seconds' into control sequences.",
        "In the 24-hour build, handled the console frontend, the public landing page, and the demo scenarios for a live demo with a real UGV and VTOL.",
        "Selected for the Oregon UAS Accelerator special track.",
      ],
    },
    proof: {
      ko: [
        "군 도메인 제약은 서비스 범위를 나눠 해결, **작전 판단은 군**, 우선순위, 배분, 실행은 서비스 담당",
        "AI는 **인지 과부하라는 병목**을 푸는 데 사용(트리아지, 코파일럿)",
        "현장 전문가(하드웨어, 운용 리드)와 협업하며 도메인 지식을 제품 언어로 정리",
      ],
      en: [
        "Resolved military-domain constraints through service-scope design: judgment stays with the military; triage, dispatch, and execution with the service.",
        "Used AI to remove the cognitive-overload bottleneck.",
        "Translated field expertise into product language, working with the hardware and operations lead.",
      ],
    },
    metrics: [
    ],
    caseStudy: {
      title: {
        ko: "'판단하지 않는 서비스'의 경계 설계",
        en: "Drawing the Boundary of a Service That Doesn't Judge",
      },
      summary: {
        ko: "민간 서비스가 전장에 들어갈 때 가장 위험한 것은 기능 부족이 아니라 역할의 월권이라고 판단한 사례",
        en: "Deciding that the biggest risk of a civilian service on the battlefield is overreach, not missing features",
      },
      content: {
        ko: "민간 서비스가 군 작전 영역에 들어갈 때 가장 위험한 것은 기능 부족보다 '역할의 월권'이라고 판단\n작전 판단과 승인은 군(지휘관, FDC), 서비스는 우선순위 분류, 자산 배분, 배송, 관측 대행까지만 담당\n콜센터가 콜 우선순위를 정하는 것과 같은 '서비스 제공자의 정당한 판단 범위'라는 프레임\n이 경계 덕분에 AI 트리아지의 권고 근거를 화면에 한 줄로 노출하는 UX 설계 가능\n심사 질의의 '작전 판단을 민간이 하는 것 아닌가'라는 질문에 팀이 이 경계로 답했고(파이널 발표는 팀장), 본인은 그 근거가 되는 화면과 시연 시나리오를 설계",
        en: "Judged that the greatest risk when a civilian service enters military operations is 'role overreach', not missing features\nOperational judgment and approval stay with the military (commander, FDC); the service covers only priority triage, asset allocation, delivery, and remote observation\nFramed as the 'legitimate scope of a service provider's judgment', like a call center prioritizing calls\nThis boundary made a UX possible that shows the AI triage rationale on screen in a single line\nTo the judges' question 'isn't a civilian making operational decisions?', the team answered with this boundary (the team lead gave the final presentation), and I designed the screens and demo scenarios behind that answer",
      },
    },
    sections: [
      {
        id: "console",
        title: {
          ko: "오퍼레이터 콘솔 설계",
          en: "Operator Console Design",
        },
        body: {
          ko: "한 화면에 듀얼 카메라(지상 전면, 공중 노즈)와 전술 지도 배치\nP1~P3 자동 우선순위 Mission Queue, 자산 로스터, 음성 AI 패널도 같은 화면\n오퍼레이터는 한 번에 한 자산에 집중\n설계 구상: AI가 이륙, 순항, 대기 같은 저위험 구간을 맡고, 험로, 관측, 회피처럼 사람이 필요한 순간에만 제어권을 넘김(시연은 사람 제어 중심)",
          en: "One screen holds dual cameras (ground front, aerial nose) and a tactical map\nP1-P3 auto-prioritized Mission Queue, asset roster, and voice AI panel on the same screen\nOperator focuses on one asset at a time\nDesign concept: AI would take low-risk phases such as takeoff, cruise, and loiter, handing control to a human only for rough terrain, observation, or evasion (the demo was mainly human-controlled)",
        },
      },
    ],
    artifacts: {
      ko: ["기획서 PDF", "라이브 오퍼레이터 콘솔", "작전 시나리오 영상", "공개 랜딩 페이지"],
      en: ["Proposal PDF", "Live operator console", "Operation scenario videos", "Public landing page"],
    },
    interviewQuestions: {
      ko: [
        "왜 전투 자동화가 아니라 작전지속지원을 서비스 범위로 선택했나요?",
        "1인 다중 자산 통제에서 오퍼레이터의 인지 과부하를 어떤 설계로 줄였나요?",
        "민간 서비스가 작전 판단을 하지 않도록 경계를 어떻게 설계했나요?",
        "2명 팀에서 본인 몫과 팀장 몫은 각각 무엇이었나요?",
        "통신 두절에 대비한 LLM 이중화에서 본인이 한 일은 무엇인가요?",
      ],
      en: [
        "Why did you scope the service to contested logistics rather than combat automation?",
        "How did your design reduce operator cognitive overload in one-to-many control?",
        "How did you draw the boundary so a civilian service never makes operational judgments?",
        "In a two-person team, what was your part and what was the team lead's?",
        "What was your part in designing the LLM redundancy for communication outages?",
      ],
    },
    heroImage: "/projects/supporty/console-live.webp",
    media: {
      presentationHref: "https://supporty-d4d.github.io/assets/supporty_proposal.pdf",
      title: {
        ko: "발표 자료 / 기획서",
        en: "Proposal Deck",
      },
      presentationLabel: {
        ko: "기획서 보기(PDF, 16MB)",
        en: "View proposal (PDF, 16MB)",
      },
    },
    screenshots: [
      {
        src: "/projects/supporty/console-live.webp",
        alt: {
          ko: "SKYFLEET 오퍼레이터 콘솔: 듀얼 카메라, 전술 지도, AI 트리아지 Mission Queue, 음성 AI 패널",
          en: "SKYFLEET operator console: dual cameras, tactical map, AI triage mission queue, voice-AI panel",
        },
      },
      {
        src: "/projects/supporty/vtol-heewing-t2.webp",
        alt: {
          ko: "공중 자산: Heewing T2 VTOL 수직이착륙기(ArduPlane)",
          en: "Aerial asset: Heewing T2 VTOL (ArduPlane)",
        },
      },
      {
        src: "/projects/supporty/ugv-defender.webp",
        alt: {
          ko: "지상 자산: 전면 카메라, 통신 모듈을 탑재한 UGV 보급 차량",
          en: "Ground asset: UGV resupply vehicle with front camera and comms module",
        },
      },
      {
        src: "/projects/supporty/hardware-vtol-ugv-20260704.webp",
        alt: {
          ko: "시연에 쓴 VTOL과 UGV 장비(2026.07.04 촬영)",
          en: "VTOL and UGV hardware used in the demo (photo taken Jul 4, 2026)",
        },
      },
    ],
    links: {
      github: "https://github.com/supporty-d4d/supporty-d4d.github.io",
      demo: "https://supporty-d4d.github.io/",
      // 본문은 참가확인서 정본대로 "특별 트랙 선정"으로 두고, 공식 쇼케이스는 링크로만 보여 준다(11/30 병헌 님 결정).
      showcase: "https://d4d.tech/showcase?q=SUPPORTY",
    },
  },
  {
    slug: "genwing-live",
    featured: false,
    status: "completed",
    sortDate: "2026-05-16",
    period: {
      ko: "2026.05.16(13:30 시작, 17:00 제출)",
      en: "May 16, 2026 (started 13:30, submitted 17:00)",
    },
    category: {
      ko: "Genspark Meetup Seoul 해커톤 / 1인 출품",
      en: "Genspark Meetup Seoul Hackathon / Solo entry",
    },
    title: {
      ko: "GenWing Live | 행사 참가자의 첫 만남을 돕는 네트워킹 웹앱",
      en: "GenWing Live | Networking Web App for Event Participants",
    },
    summary: {
      ko: "밋업 참가자가 관심사가 비슷한 사람을 찾고 자연스럽게 첫 대화를 시작하도록 만든 1인 웹앱 프로토타입입니다.\nGenspark Meetup Seoul 해커톤(2026.05.16)에서 Genspark OpenClaw 에이전트로 혼자 만들어 당일 17:00에 제출한 네트워킹 웹앱 프로토타입입니다. 참가자 카드, 퀴즈, 관심사 매칭으로 **첫 대화를 유도**합니다. 수상 기록은 없습니다.",
      en: "A solo prototype helping meetup participants find people with similar interests and start a first conversation.\nA networking web app prototype I built alone with the Genspark OpenClaw agent and submitted at 17:00 on the day of the Genspark Meetup Seoul hackathon (May 16, 2026). It prompts first conversations through participant cards, a quiz and interest matching. No award.",
    },
    brief: {
      what: { ko: "행사 참가자 아이스브레이킹을 돕는 네트워킹 웹앱 프로토타입, Genspark 해커톤 1인 출품작", en: "Networking web app prototype for event icebreaking, solo entry at the Genspark hackathon" },
      pain: { ko: "밋업과 해커톤에서 참가자가 서로를 알아가고 대화를 시작하기 어려움", en: "At meetups and hackathons, participants find it hard to get to know each other and start talking" },
      solution: { ko: "참가자 카드, '이 사람은 누구일까요' 퀴즈, Wing Match(관심사 겹침 매칭), 공통 관심사를 넣은 아이스브레이커 문장으로 이어지는 흐름", en: "A flow of participant cards, a 'Who is this?' quiz, Wing Match (interest-overlap matching) and icebreaker lines built from shared interests" },
      how: { ko: "Genspark OpenClaw로 Next.js 웹앱을 만들고, 방 상태는 서버 메모리에 두고 SSE로 호스트와 참가자 화면에 실시간 반영", en: "Built a Next.js web app with Genspark OpenClaw; room state lives in server memory and is pushed to host and participant screens over SSE" },
      effect: { ko: "결과물: 방 만들기, 입장, 퀴즈, 매칭이 로컬에서 실시간으로 도는 PWA 프로토타입과 30초 자동 데모\n대화 부담이 줄었는지는 측정하지 않음", en: "Output: a PWA prototype where room creation, joining, quiz and matching run in real time locally, plus a 30-second auto demo\nWhether conversation became easier was not measured" },
    },
    context: {
      ko: "행사 현장에서 느낀 문제를 그날 프로토타입으로 만들어 제출한 해커톤 프로젝트",
      en: "A hackathon project that turned a problem felt at the event into a prototype submitted the same day.",
    },
    story: {
      problem: {
        ko: "밋업, 해커톤 같은 네트워킹 행사에서 참가자들이 서로를 알아가고 대화를 시작하기 어려운 순간",
        en: "At networking events like meetups or hackathons, participants struggle to get to know each other and start talking.",
      },
      insight: {
        ko: "프로필을 나열하는 대신 퀴즈와 매칭 같은 놀이로 대화의 첫마디를 만들어 줘야 한다고 판단",
        en: "Instead of listing profiles, games like a quiz and matching should give people their first line.",
      },
      solution: {
        ko: "참가자 카드, 퀴즈, Wing Match, 아이스브레이커 문장 흐름 설계\nWing Match는 관심사와 '만나고 싶은 사람' 문구 겹침을 점수로 매기는 규칙 기반 계산\n아이스브레이커는 공통 관심사를 넣는 문장 틀(LLM 호출은 다음 단계)",
        en: "Designed the flow of participant cards, quiz, Wing Match and icebreaker lines\nWing Match is a rule-based score of overlapping interests and 'who I want to meet' phrases\nIcebreakers are sentence templates filled with shared interests (LLM calls are the next step)",
      },
    },
    team: {
      ko: "해커톤 1인 참가",
      en: "Solo hackathon entry",
    },
    role: {
      ko: "1인 기획과 제작 | 문제 정의, 참가 흐름과 화면 설계, 수정 방향 결정과 검수, 임시 배포",
      en: "Solo planning and building | Problem framing, participation flow and screens, deciding revisions and reviewing the result, temporary deployment",
    },
    tags: {
      ko: ["Genspark OpenClaw", "Next.js", "Prototype", "PWA"],
      en: ["Genspark OpenClaw", "Next.js", "Prototype", "PWA"],
    },
    highlights: {
      ko: [
        "13:30 시작 행사에서 **17:00에 프로토타입 제출**",
        "참가자 카드, 퀴즈, Wing Match로 이어지는 행사 진행 흐름 설계",
        "랜딩, 튜토리얼, **30초 자동 데모(본인 포함 8명, 7명은 가상 참가자)**를 넣음",
        "2026년 11월 저장소를 정리하며 README에 한계를 적음: 서버 메모리 저장, 아이스브레이커는 문장 틀, 공개 데모 없음",
      ],
      en: [
        "**Submitted a prototype at 17:00** at an event that started at 13:30.",
        "Designed the event flow of participant cards, quiz and Wing Match.",
        "Prepared the judging demo with a landing page, tutorial and a **30-second auto demo (8 people, 7 of them fictional)**.",
        "When tidying the repository in Nov 2026, documented limits in the README: in-memory storage, template icebreakers, no public demo.",
      ],
    },
    proof: {
      ko: [
        "행사 현장의 불편을 **그날 제출한 프로토타입**으로 옮김",
        "해커톤 심사에 맞춰 **데모 흐름과 튜토리얼**까지 설계",
        "제출 설명의 'AI 네트워킹'과 실제 구현(규칙 계산과 문장 틀)의 차이를 **나중에 README에서 바로잡음**",
      ],
      en: [
        "Turned an on-site pain point into a prototype submitted the same day.",
        "Designed the demo flow and tutorial for hackathon judging.",
        "Later corrected in the README the gap between the submission's 'AI networking' and the actual implementation (rule scoring and templates).",
      ],
    },
    metrics: [
      {
        value: "17:00",
        label: {
          ko: "행사 당일 제출(13:30 시작)",
          en: "Submitted on the event day (started 13:30)",
        },
      },
      {
        value: "30초",
        label: {
          ko: "자동 데모(본인 포함 8명)",
          en: "Auto demo (8 people including me)",
        },
      },
    ],
    caseStudy: {
      title: {
        ko: "행사 현장의 불편을 그날 제출한 프로토타입으로",
        en: "From an on-site pain point to a prototype submitted the same day",
      },
      summary: {
        ko: "Genspark OpenClaw를 실행 도구로 써서 아이디어를 그날 제출 가능한 프로토타입으로 만든 실험",
        en: "An experiment using Genspark OpenClaw as an execution tool to turn an idea into a prototype submittable the same day.",
      },
      content: {
        ko: "Genspark Meetup Seoul 해커톤에 참가, '모두가 이미 개발자다'라는 메시지에서 출발\nGenspark OpenClaw로 랜딩, 튜토리얼, 베타 데모 모드를 만들고 고침\n시연이 끊기지 않도록 본인 포함 8명(7명은 가상)이 들어오는 30초 자동 데모를 넣음\nCloudflare 임시 터널로 행사 중 시연 주소를 열었고, 지금은 공개 데모 주소가 없음\n서비스로 가려면 외부 저장소와 실시간 통신 서비스, 실제 LLM 아이스브레이커가 필요하다는 것을 README에 정리",
        en: "Joined the Genspark Meetup Seoul hackathon, starting from the message 'Everyone is already a developer'\nBuilt and revised a landing page, tutorial and beta demo mode with Genspark OpenClaw\nAdded a 30-second auto demo with 8 people (7 fictional) so the demo would not stall\nOpened a temporary Cloudflare tunnel for the live demo; there is no public demo now\nNoted in the README that a service would need external storage, a real-time messaging service and real LLM icebreakers",
      },
    },
    interviewQuestions: {
      ko: [
        "제출 설명에는 'AI 네트워킹'이라고 했는데, 실제로 AI가 하는 일은 무엇인가요?",
        "서버 메모리에 방 상태를 둔 이유와 서비스로 갈 때 바꿀 부분은 무엇인가요?",
        "행사 시간 안에 무엇을 빼고 무엇을 남겼나요?",
      ],
      en: [
        "Your submission said 'AI networking'; what does AI actually do in it?",
        "Why keep room state in server memory, and what would change for a real service?",
        "Within the event, what did you cut and what did you keep?",
      ],
    },
    heroImage: "/projects/genwing/og-banner.webp",
    screenshots: [
      {
        src: "/projects/genwing/host-room.webp",
        alt: {
          ko: "호스트 방 화면(저장소를 다시 실행해 찍은 화면, 참가자는 가상 인물)",
          en: "Host room screen (re-run from the repository; participants are fictional)",
        },
      },
      {
        src: "/projects/genwing/quiz-reveal.webp",
        alt: {
          ko: "이 사람은 누구일까요 정답 공개 화면",
          en: "Who-is-this answer reveal screen",
        },
      },
      {
        src: "/projects/genwing/landing.webp",
        alt: {
          ko: "랜딩 화면",
          en: "Landing screen",
        },
      },
    ],
    links: {
      github: "https://github.com/jang961111-hash/genwing-live",
    },
  },
  {
    slug: "dailylog",
    stack: ["pgvector", "SenseVoice", "Thompson Sampling", "Figma"],
    featured: true,
    status: "completed",
    sortDate: "2026-04-13",
    period: {
      ko: "2026.02 - 2026.04",
      en: "Feb 2026 - Apr 2026",
    },
    category: {
      ko: "SSAFY 특화 프로젝트",
      en: "SSAFY specialized project",
    },
    title: {
      ko: "DailyLog | 하루를 기록하고 돌아보는 대화형 회고 서비스",
      en: "DailyLog | Conversational Daily Reflection Service",
    },
    summary: {
      ko: "매일 빈 화면에서 무엇을 쓸지 막히는 사용자가 질문에 답하며 하루를 기록하고 다음 행동을 정하도록 돕는 팀 서비스입니다. 2026.2~4 SSAFY 14기 특화 6명 팀 프로젝트에서 교육생 설문 95건 중 71건(74.7%, 중복 제거 전)이 기록 시작의 어려움을 답한 것을 바탕으로 PM·프론트엔드를 맡아 사용자 여정, 부족한 정보만 묻는 질문 흐름, 우선순위와 화면을 설계했습니다. 음성 입력·검색·추천은 팀 구현입니다. 광주1반 8팀 중 3등, 기록 완료 3분은 실측이 아닌 목표입니다. 11월에는 개인 후속 검증에서 결함을 수정하고 출시 기준 미충족도 확인했습니다.",
      en: "A team service helping users who struggle with a blank diary page reflect on their day by answering prompts and choose a next action. In the six-person SSAFY Cohort 14 specialized project (Feb–Apr 2026), 71 of 95 trainee survey responses (74.7%, before deduplication) reported difficulty starting a record. As PM/frontend contributor I shaped the journey, question flow for missing information, priorities and UI; voice, retrieval and recommendations were team work. We placed third of eight teams in Gwangju Class 1, while three-minute completion was a target, not a measured outcome. In November I independently retested defects and found unresolved release requirements.",
    },
    brief: {
      what: { ko: "AI 질문으로 회고와 다음 행동 추천을 돕는 서비스, SSAFY 특화 프로젝트 6명 팀(PM, 프론트엔드)", en: "Service using AI questions for reflection and next-action recommendation; SSAFY specialized project, six-person team (PM, frontend)" },
      pain: { ko: "빈 화면부터 내미는 회고 방식이라 입력 부담이 크고 기록이 한 번으로 끝남", en: "Journaling starts from a blank screen, so entry is a burden and records end after one use" },
      solution: { ko: "알맞은 때 AI가 질문하고 내일 실행할 행동 1개를 추천하는 회고 서비스", en: "A reflection service where AI asks at the right moment and recommends one action for tomorrow" },
      how: { ko: "본인은 사건, 감정, 원인 슬롯 중 빈 것만 묻는 질문 흐름과 사용자 여정 설계\n팀 서비스는 음성 입력, 벡터 검색, 추천을 결합", en: "I designed the slot-based question flow (event, emotion, cause) and user journey\nThe team service combines voice input, vector search, and recommendation" },
      effect: { ko: "SSAFY 14기 특화프로젝트 발표회 광주1반 3등\n목표: 기록 완료 3분(질문 최대 7번)", en: "3rd place in Gwangju Class 1 at the SSAFY Cohort 14 showcase\nTarget: finishing an entry in 3 minutes (up to 7 questions)" },
    },
    cardResult: {
      ko: "SSAFY 14기 특화프로젝트 발표회 광주1반 3등(8개 팀)",
      en: "3rd place in Gwangju Class 1 at the SSAFY Cohort 14 showcase (8 teams)",
    },
    context: {
      ko: "사용자가 기록을 시작하는 부담을 줄이기 위한 AI 질문 흐름\nSSAFY 14기 특화프로젝트 발표회 광주1반 3등(8팀)\n공개 GitHub는 골격 및 일부 stub으로 팀 전체 실제 구현과 동일하지 않음",
      en: "An AI question flow intended to ease the burden of starting a record\nSSAFY Cohort 14 Specialized Project showcase, third in Gwangju Class 1 (8 teams)\nThe public GitHub repository is a skeleton with some stubs, not the complete team implementation",
    },
    story: {
      problem: {
        ko: "기존 회고 방식은 **빈 화면부터 내밀어** 쓰기 전부터 큰 부담\n기록이 한 번으로 끝나 행동 변화로 이어지지 못하는 한계",
        en: "Existing journaling methods **hand over a blank screen first**, a heavy burden before writing even starts\nRecords end after one entry, so they do not lead to behavior change",
      },
      insight: {
        ko: "병목은 **'무엇을 써야 할지 모르는 상태'**\nAI가 알맞은 때에 틀이 있는 질문을 던지면 풀 수 있다고 판단",
        en: "The bottleneck is **'not knowing what to write'**\nJudged it could be solved if AI asks structured questions at the right moment",
      },
      solution: {
        ko: "SenseVoice(말소리를 글로 바꾸는 모델) 음성 입력, Thompson Sampling(사용자 반응을 보며 추천을 고쳐 가는 방법) 추천, pgvector(뜻이 비슷한 글을 찾는 데이터베이스 기능) 벡터 검색 결합\n**회고에서 행동 추천까지** 이어지는 흐름 설계",
        en: "Combined SenseVoice voice input (a speech-to-text model), Thompson Sampling recommendation (a method that adjusts recommendations as users respond), and pgvector vector search (a database feature for finding text with similar meaning)\nDesigned a flow that runs **from reflection to action recommendation**",
      },
    },
    team: {
      ko: "SSAFY 특화 프로젝트 6명 팀",
      en: "SSAFY specialized-project team (6 members)",
    },
    role: {
      ko: "PM, 프론트엔드 | 문제 정의, 사용자 여정 설계, 기능 우선순위 조율, 화면 구현, 발표 / 2026.11 혼자 이어받아 결함 수정과 검증",
      en: "PM & Frontend | Problem framing, user journey design, prioritization, UI implementation, and presentation / Nov 2026: took it over solo to fix and verify defects",
    },
    tags: {
      ko: ["AI 회고", "추천 시스템", "서비스 기획", "PM"],
      en: ["AI reflection", "Recommendation", "Product planning", "PM"],
    },
    highlights: {
      ko: [
        "기록이 이어지지 않는 원인을 '심리적 입력 부담'과 **'회고 구조의 부재'**로 재정의",
        "사용자 말을 Event, Emotion, Cause 등 **슬롯**으로 나눠 받아 기록하기 쉽게 구성",
        "기록을 바탕으로 **'내일 바로 실행 가능한 행동 1개'** 추천, 회고가 실행으로 이어지게 구성",
        "SSAFY 14기 특화프로젝트 발표회 광주1반 3등",
        "팀 프로젝트 뒤(2026.11) 혼자 이어받아 **남의 일기 접근을 막고** 자동 테스트를 1개에서 438개로, 출시 전에 남은 일까지 정리",
      ],
      en: [
        "Reframed recording failure as 'psychological friction' and 'lack of structure'.",
        "Structured each day into slots (Event, Emotion, Cause, etc.) to make logging easier.",
        "Connected reflection to action by recommending 'one immediate task for tomorrow'.",
        "Placed 3rd in Gwangju Class 1 at the SSAFY Cohort 14 Specialized Project showcase.",
        "Later took over the project solo (Nov 2026): blocked access to other users' diaries, grew automated tests from 1 to 438, and listed what remains before release.",
      ],
    },
    proof: {
      ko: [
        "사용자가 기록을 멈추는 문제를 줄이려는 **AI 질문 흐름 설계**(효과 미측정)",
        "인지적 부하를 줄이는 **슬롯 기반 질문 엔진** 설계",
        "PM으로서 팀의 **기획 방향이 흔들리지 않게** 조율",
      ],
      en: [
        "Designed an AI question flow to reduce the recording bottleneck; impact not measured.",
        "Demonstrated planning skills by designing a slot-based engine to reduce cognitive load.",
        "Proven PM skills in aligning team direction consistently.",
      ],
    },
    metrics: [
      {
        value: { ko: "3등", en: "3rd" },
        label: {
          ko: "특화프로젝트 발표회 광주1반(8개 팀)",
          en: "Specialized Project showcase, Gwangju Class 1 (8 teams)",
        },
      },
      {
        value: "74.7%",
        label: {
          ko: "SSAFY 교육생 설문 95응답 중 71건(74.7%, 중복 응답 제거 전)에서 하루 기록 시작이 어렵다고 응답",
          en: "71 of 95 survey responses (74.7%, before deduplication) reported difficulty starting a diary",
        },
      },
      {
        value: { ko: "목표 3분", en: "3 min target" },
        label: {
          ko: "기록 완료 목표 시간(질문 최대 7번)",
          en: "Target time to finish an entry (up to 7 questions)",
        },
      },
    ],
    caseStudy: {
      title: {
        ko: "의지가 아닌 '구조'로 해결하는 기록의 병목",
        en: "Solving Friction with Structure, Not Will",
      },
      summary: {
        ko: "빈 화면이 주는 인지적 부하를 **'슬롯 기반 질문 엔진'**으로 푼 사례",
        en: "Reducing cognitive load of blank screens through a slot-based query engine",
      },
      content: {
        ko: "일기를 계속 쓰지 못하는 이유를 의지 부족이 아닌 빈 화면의 인지적 부하로 정의\nAI가 먼저 질문을 던지는 가이드형 UX 설계\n문제는 LLM이 매번 일관된 질문을 던지지 못한다는 점\n필수 정보(사건, 감정, 원인 등)를 '슬롯'으로 관리, **부족한 정보만 골라 질문**\n'슬롯 기반 동적 질문 엔진' 기획으로 기록 완료율과 데이터의 질을 함께 확보하고자 설계(실제 개선 효과 미측정)",
        en: "Defined why people can't keep a diary as the cognitive load of a blank screen, not lack of will\nDesigned a guided UX in which AI asks the first question\nProblem: an LLM cannot ask consistent questions every time\nManages essential information (event, emotion, cause) as 'slots' and **asks only about what is missing**\nPlanned a 'slot-based dynamic question engine' to improve completion rate and data quality; neither improvement was measured",
      },
    },
    sections: [
      {
        id: "architecture",
        title: {
          ko: "AI 회고 파이프라인 구조",
          en: "AI Reflection Pipeline",
        },
        body: {
          ko: "음성 입력부터 행동 추천까지의 데이터 흐름\nSenseVoice 음성 입력으로 빈 화면의 입력 부담 완화\n슬롯 기반 질문 엔진이 비어 있는 정보만 골라 가이드형 질문\npgvector에 완성된 회고를 벡터로 저장, 비슷한 과거 기록 검색\nThompson Sampling이 실행 피드백을 반영해 **'내일 실행할 행동 1개'** 추천",
          en: "Data flow from voice input to action recommendation\nSenseVoice voice input eases the burden of a blank screen\nSlot-based question engine picks only the empty slots for guided questions\nCompleted reflections stored as vectors in pgvector to search similar past entries\nThompson Sampling reflects execution feedback to recommend **'one action to take tomorrow'**",
        },
        diagram: "dailylog-pipeline",
      },
      {
        id: "strategy",
        title: {
          ko: "제품 전략",
          en: "Product Strategy",
        },
        body: {
          ko: "AI가 글을 대신 써주지 않는 설계\n**사용자가 스스로 생각하고 기록하도록** 질문을 던지는 비서 역할로 한정\n사용자의 자기 효능감과 기록의 질을 함께 높이려는 선택",
          en: "Designed so AI does not write for the user\nLimited to an assistant that asks questions so **users think and record on their own**\nA choice to raise the user's self-efficacy and record quality together",
        },
      },      {
        id: "takeover",
        title: {
          ko: "이어받아 결함을 고치고 출시 조건을 점검(2026.11)",
          en: "Taking It Over: Fixing Defects and Checking Release Readiness (Nov 2026)",
        },
        body: {
          ko: "팀 프로젝트가 끝난 뒤, 실제 사용자가 쓸 수 있는 서비스로 운영해 보려고 저장소를 혼자 이어받음\n이어받을 때 상태: 로그인 막힘, 빈 DB 마이그레이션 깨짐, 자동 테스트 1개, 남의 일기를 열 수 있음\n기능 추가보다 **측정과 검증을 먼저**: 주요 결함은 재현 테스트를 먼저 쓰고, 고친 뒤 되돌리면 실패하는지 확인\n남의 일기와 세션을 열 수 있던 소유자 검사 누락 8곳을 막고, 실패 응답은 404로 통일\nAI 응답을 기다리는 동안 DB 연결을 쥐지 않게 분리: 동시 20명 시험에서 다른 요청 조회 2,442ms에서 1~4ms(실제 DB와 Redis, AI 지연은 흉내 냄)\nAI 호출의 실패와 대체 응답을 성공과 따로 세고, 합성 사례 12개로 일기 품질을 검사하는 평가 도구를 만듦(모델 실호출 결과는 아직 없음)\n자동 테스트: 백엔드 1개에서 **438개**(통합 270개), 앱 단위 0개에서 283개, AI 서버 0개에서 72개\n끝으로 출시 기준으로 점검해 **아직 출시할 수 없는 이유**(위기 대응, 민감정보 동의, 탈퇴 시 실제 삭제)를 찾음. 코드가 좋아져도 출시는 다른 문제라는 것을 배웠고, 이 기준을 다음 프로젝트의 첫날 기준으로 옮김",
          en: "After the team project ended, I took over the repository alone to try running it as a service real users could use\nWhen I took over: login was broken, migrations failed on an empty DB, there was one automated test, and other users' diaries were readable\n**Measurement and verification before new features**: for major defects I wrote a reproducing test first, then confirmed it fails when the fix is reverted\nAdded 8 missing ownership checks that exposed other users' diaries and sessions, and unified failures as 404\nStopped holding DB connections while waiting for AI responses: with 20 concurrent users, other requests' queries went from 2,442 ms to 1-4 ms (real DB and Redis, simulated AI latency)\nCounted AI call failures and fallback responses separately from successes, and built an evaluation tool that checks diary quality with 12 synthetic cases (no results from real model calls yet)\nAutomated tests: backend from 1 to **438** (270 integration), app unit tests from 0 to 283, AI server tests from 0 to 72\nFinally checked it against release criteria and found **why it still cannot ship** (crisis response, separate consent for sensitive data, actual data deletion on account removal). I learned that better code does not mean ready to release, and carried these criteria into my next project as day-one requirements",
        },
      },
    ],
    artifacts: {
      ko: ["와이어프레임", "추천 흐름 설계서", "AI 상호작용 설계", "최종 UI"],
      en: ["Wireframes", "Recommendation logic notes", "AI interaction design", "Final UI"],
    },
    interviewQuestions: {
      ko: [
        "기록 지속 실패를 왜 의지 문제가 아니라 입력 부담과 회고 구조 문제로 정의했나요?",
        "AI 질문 흐름에서 사용자가 스스로 회고한다고 느끼게 만들기 위해 어떤 기준을 세웠나요?",
        "SenseVoice, Thompson Sampling, pgvector를 서비스 경험과 어떻게 연결했나요?",
        "이어받은 뒤 어떤 결함을 먼저 고쳤고, 고쳤다는 것을 어떻게 확인했나요?",
      ],
      en: [
        "Why did you define journaling failure as input friction and reflection-structure issues rather than a willpower problem?",
        "What criteria did you use to make AI questioning feel like guided self-reflection rather than automation?",
        "How did you connect SenseVoice, Thompson Sampling, and pgvector to the service experience?",
        "After taking it over, which defects did you fix first, and how did you confirm the fixes worked?",
      ],
    },
    heroImage: "/projects/dailylog/card-app-screens.webp",
    cardImage: "/projects/dailylog/card-app-screens.webp",
    media: {
      presentationHref: "/projects/dailylog/dailylog-final-presentation.pptx",
      title: {
        ko: "발표 자료",
        en: "Presentation",
      },
      presentationLabel: {
        ko: "최종 발표자료 다운로드(PPTX, 43KB)",
        en: "Download final presentation (PPTX, 43KB)",
      },
    },
    screenshots: [
      {
        src: "/projects/dailylog/app-home.webp",
        alt: {
          ko: "로그인 화면(실제 앱)",
          en: "Login screen (actual app)",
        },
      },
      {
        src: "/projects/dailylog/design-reco-rating.webp",
        alt: {
          ko: "Figma 시안: 어제 추천받은 활동을 별점으로 평가(추천 피드백 루프 입력)",
          en: "Figma design: rating yesterday's recommended activity (feedback input for the recommendation loop)",
        },
      },
      {
        src: "/projects/dailylog/design-diary-result.webp",
        alt: {
          ko: "Figma 시안: 일기 결과 페이지(다이어리 감성 컨셉)",
          en: "Figma design: diary result page (journal-inspired visual concept)",
        },
      },
    ],
    links: {
      github: "https://github.com/jang961111-hash/daily_log",
      docs: "https://github.com/jang961111-hash/dailylog_page",
    },
  },
  {
    slug: "loggy",
    stack: ["React", "Zustand", "TanStack Query", "STOMP", "Spring Boot", "FastAPI"],
    status: "completed",
    sortDate: "2026-02-13",
    period: {
      ko: "2026.01.07 - 2026.02.13",
      en: "Jan 7 - Feb 13, 2026",
    },
    category: {
      ko: "SSAFY 2학기 공통 프로젝트",
      en: "SSAFY 2nd-semester common project",
    },
    title: {
      ko: "Loggy | 회의와 의사결정의 근거를 남기는 협업 플랫폼",
      en: "Loggy | Collaboration Platform for Recording Decisions",
    },
    summary: {
      ko: "팀원이 이전 논의와 결정의 이유를 나중에도 찾을 수 있도록 논의·승인·기록을 한 흐름에 모은 팀 서비스입니다.\n회의와 메신저에 흩어진 논의를 **논의, 승인, 기록의 구조**로 정리해 같은 논의의 반복을 줄이려는 플랫폼입니다.",
      en: "A team service that keeps discussions, approvals and the reasons for decisions together so colleagues can retrieve them later.\nA platform that organizes scattered discussions into a discussion, approval and record structure to reduce repeated discussions.",
    },
    brief: {
      what: { ko: "논의, 승인, 기록 구조의 의사결정 협업 플랫폼, SSAFY 팀 프로젝트(본인은 기획, 화면 초안인 와이어프레임과 프로토타입, 발표, 시연)", en: "Decision-recording collaboration platform with discussion, approval, and record structure; SSAFY team project (I handled planning, the screen draft as wireframes and a prototype, the pitch and the demo)" },
      pain: { ko: "회의 결정이 기록되지 않거나 메신저 논의가 사라져 같은 논의가 반복됨", en: "Meeting decisions go unrecorded or messenger talk vanishes, so the same discussion repeats" },
      solution: { ko: "GitHub의 PR과 Merge 개념을 옮긴 커밋 기반 논의, 승인 흐름과 결정문 자동 생성", en: "Commit-based discussion and approval borrowing GitHub's PR and Merge, with automatic decision records" },
      how: { ko: "태그를 단 커밋 메시지만 영구 보존하는 흐름을 기획, 구현은 팀이 React와 Spring Boot, FastAPI AI 서버로 진행", en: "Planned the flow that keeps only tagged commit messages; the team implemented it with React, Spring Boot and a FastAPI AI server" },
      effect: { ko: "기대 효과: 결정 근거를 남겨 같은 논의의 반복 감소(측정 결과 없음)", en: "Expected: fewer repeated discussions by keeping decision rationale (no measured result)" },
    },
    context: {
      ko: "GitHub의 Issue, PR, Merge 개념을 일반 협업 흐름에 적용\n'의사결정의 확실성'을 제공하려 한 시도\n최종 발표자료 6명, Git 작성자 5명; 중도이탈 여부 미확인",
      en: "Applied GitHub's Issue, PR, and Merge concepts to general collaboration flows\nAn attempt to provide 'decision certainty'\nFinal deck lists six people, while Git records five commit authors; reason unconfirmed",
    },
    story: {
      problem: {
        ko: "회의 후 결정사항이 기록되지 않거나 메신저 논의가 휘발\n나중에 같은 논의가 반복되는 비효율 발생",
        en: "Decisions from meetings go unrecorded, or messenger discussions evaporate\nThe same discussion gets repeated later, wasting effort",
      },
      insight: {
        ko: "문제는 기록의 부재보다 '의사결정이 완료되었다는 시스템적 확신'이 없다는 데 있다고 판단",
        en: "The problem was not just missing records, but a lack of 'systemic certainty' that a decision had been finalized.",
      },
      solution: {
        ko: "논의, 커밋, 검토, 승인, 결정문으로 이어지는 흐름을 기획안과 와이어프레임으로 정리\n팀이 STOMP 실시간 통신으로 구현",
        en: "Laid out the flow from discussion and commit to review, approval and decision record in the plan and wireframes\nThe team implemented it with STOMP real-time messaging",
      },
    },
    team: {
      ko: "최종 발표자료 팀원 6명 / Git 커밋 작성자 5명(차이 사유 미확인)",
      en: "Six team members in the final deck / five Git commit authors (reason for the difference unconfirmed)",
    },
    role: {
      ko: "기획과 화면 초안 | 기획안과 시나리오, 3단계 와이어프레임(로우, 미들, 하이파이), 하이파이를 발전시킨 React 프로토타입(화면 25쪽), 기획 발표 자료와 대본, 최종 시연 | 최종 화면 코드는 팀장이 이 초안을 기준으로 다시 설계해 보완",
      en: "Planning and screen draft | Plan and scenarios, three-stage wireframes (low, mid, high fidelity), a React prototype (25 screens) developed from the high-fidelity wireframes, pitch deck and script, final demo | The final screen code was redesigned and completed by the team lead based on this draft",
    },
    tags: {
      ko: ["협업 플랫폼", "GitHub 워크플로우", "실시간성", "PM"],
      en: ["Collaboration platform", "GitHub workflow", "Real-time", "PM"],
    },
    highlights: {
      ko: [
        "GitHub의 **PR/Merge 개념**을 협업 서비스 UX에 옮겨 의사결정 과정을 단계로 정리",
        "일반 채팅은 회의 종료 때 지우고 **태그를 단 커밋만 남기는** 보존 기준을 기획",
        "회의의 논의 흐름을 한눈에 파악하는 Git Graph 기반 **Tree View UI**를 와이어프레임으로 기획",
        "최종 발표에서 **시연자**로 회의 진행부터 결정문 생성까지 시연(결정문 AI 서버는 팀원 구현)",
      ],
      en: [
        "Ported GitHub's PR and Merge concepts into the collaboration UX to structure decisions into steps.",
        "Planned a retention rule: general chat is cleared when the meeting ends and only tagged commits are kept.",
        "Planned a Git Graph-based Tree View UI in the wireframes to visualize discussion flows.",
        "Ran the final demo from meeting to decision record (the decision-record AI server was built by a teammate).",
      ],
    },
    proof: {
      ko: [
        "복잡한 협업 문제를 **Git의 구조에 빗대어** 시스템으로 해결",
        "데이터의 비즈니스 가치에 따라 **보존 전략을 다르게** 설계",
        "와이어프레임을 로우, 미들, 하이파이 3단계로 올린 뒤 **화면 25쪽 프로토타입**으로 발전시켜 팀 화면의 기준 초안으로 씀",
      ],
      en: [
        "Framed a collaboration problem through the structure of Git.",
        "Planned different retention for different kinds of messages.",
        "Took the wireframes through low, mid and high fidelity, then developed them into a **25-screen prototype** that served as the base draft for the team's screens.",
      ],
    },
    metrics: [
    ],
    artifacts: {
      ko: ["기획안과 시나리오", "와이어프레임", "기획 발표 자료와 대본", "시연 시나리오 문서"],
      en: ["Plan and scenarios", "Wireframes", "Pitch deck and script", "Demo scenario document"],
    },
    sections: [
      {
        id: "decision-flow",
        title: {
          ko: "의사결정 흐름 구조",
          en: "Decision Flow Architecture",
        },
        body: {
          ko: "실시간 논의는 회의가 끝나면 휘발\nINFO, OPINION, TODO 태그를 달아 커밋한 메시지만 영구 보존\n보존된 커밋은 Git Graph 기반 Tree View에서 검토, 승인을 거쳐 Merge로 확정\nAI가 커밋 내역을 분석해 결정문(Decision Record) 자동 생성\nGitHub의 Issue → Branch → PR → Merge 흐름을 일반 협업의 의사결정 구조로 이식",
          en: "Real-time discussion evaporates when the meeting ends\nOnly messages committed with INFO, OPINION, or TODO tags are kept permanently\nKept commits are reviewed in a Git-graph Tree View, approved, and finalized by Merge\nAI analyzes the commit history and automatically drafts a Decision Record\nPorted GitHub's Issue → Branch → PR → Merge flow into the decision structure of general collaboration",
        },
        diagram: "loggy-decision-flow",
      },
      {
        id: "frontend-architecture",
        title: {
          ko: "구현 분담",
          en: "Who Built What",
        },
        body: {
          ko: "화면은 본인의 와이어프레임과 프로토타입 초안을 기준으로 진행\n프론트엔드가 처음이라 구현 역량이 부족했고, 최종 화면 코드는 팀장이 다시 설계해 보완\n실시간 통신(STOMP)과 서버, AI 서버는 팀원 구현",
          en: "The screens followed my wireframe and prototype draft\nIt was my first frontend work and my implementation fell short, so the team lead redesigned and completed the final screen code\nReal-time messaging (STOMP), the server and the AI server were built by teammates",
        },
      },
    ],
    caseStudy: {
      title: {
        ko: "'실시간 소음'을 '영구적 자산'으로 바꾸는 필터링 구조 설계",
        en: "Filtering 'Real-time Noise' into 'Permanent Assets'",
      },
      summary: {
        ko: "데이터의 완결성보다 '의사결정 근거의 가독성'을 우선순위에 둔 기획적 트레이드오프 사례",
        en: "A strategic trade-off prioritizing 'readability of logic' over data completeness",
      },
      content: {
        ko: "기존 메신저의 문제는 논의 과정이 투명하지 않고 결정 근거가 휘발된다는 점\n모든 채팅을 저장하는 대신 Git의 커밋(Commit) 개념 도입\n일반 채팅은 회의 종료 시 휘발, INFO, OPINION, TODO 등 태그로 커밋한 메시지만 영구 보존\n'모든 대화의 보존'보다 '의사결정 핵심 근거의 가독성'이 더 높은 비즈니스 가치라고 판단\n커밋된 메시지만 AI가 요약하게 해 요약 대상의 잡음을 줄이는 설계",
        en: "Problem with existing messengers: the discussion is not transparent and the basis for decisions evaporates\nIntroduced Git's Commit concept instead of storing every chat\nGeneral chat evaporates when the meeting ends; only messages committed with tags such as INFO, OPINION, TODO are kept\nJudged that 'readability of the core basis for decisions' has more business value than 'keeping every conversation'\nDesigned so AI summarizes only committed messages, cutting noise in what gets summarized",
      },
    },
    interviewQuestions: {
      ko: [
        "왜 협업 의사결정 문제를 단순 문서화 문제가 아니라 시스템적 확신의 부재로 보았나요?",
        "Git의 PR/Merge 구조를 일반 협업 UX로 옮길 때 가장 중요한 판단 기준은 무엇이었나요?",
        "모든 채팅을 저장하지 않고 커밋된 메시지만 보존하는 구조를 선택한 이유는 무엇인가요?",
      ],
      en: [
        "Why did you define the collaboration issue as a lack of systemic certainty rather than just missing documentation?",
        "What was the key criterion when translating Git's PR/Merge structure into general collaboration UX?",
        "Why did you choose to preserve only committed messages instead of storing every chat?",
      ],
    },
    media: {
      presentationHref: "/projects/loggy/loggy-presentation.pdf",
      title: {
        ko: "발표 자료 / 시연 영상",
        en: "Presentation / Demo Video",
      },
      videoLabel: {
        ko: "시연 영상 보기",
        en: "Watch demo video",
      },
      presentationLabel: {
        ko: "최종 발표자료 다운로드(PDF, 7.3MB)",
        en: "Download final presentation (PDF, 7.3MB)",
      },
    },
    heroImage: "/projects/loggy/git-structure-mapping.webp",
    screenshots: [
      {
        src: "/projects/loggy/decision-tree-wireframe.webp",
        alt: {
          ko: "회의 내용을 안건과 의견 구조로 정리한 와이어프레임(예시 데이터)",
          en: "Wireframe organizing a meeting into agenda items and opinions (sample data)",
        },
      },
      {
        src: "/projects/loggy/meeting-flow-steps.webp",
        alt: {
          ko: "Loggy 회의 진행 6단계",
          en: "The six steps of a Loggy meeting",
        },
      },
    ],
    links: {},
  },
  {
    slug: "tamna-ai-eye",
    status: "completed",
    sortDate: "2026-02-04",
    period: {
      ko: "2025.11 예선 접수 - 2026.02.04 결선",
      en: "Nov 2025 qualifier entry - Feb 4, 2026 finals",
    },
    category: {
      ko: "2026 JEJU AWS Global Space Challenge 해커톤",
      en: "2026 JEJU AWS Global Space Challenge hackathon",
    },
    title: {
      ko: "Tamna-AI | 제주 잉여 재생에너지를 활용할 데이터센터 입지 분석",
      en: "Tamna-AI | Data Center Siting Analysis for Surplus Renewable Power in Jeju",
    },
    summary: {
      ko: "제주 재생에너지 출력 제한 문제에 대응할 수요처로 분산 데이터센터의 후보 입지를 검토한 해커톤 기획입니다.\n제주 재생에너지 출력 제한 문제를 **계통 혼잡과 수요 불일치 문제**로 다시 보고, 재해 위험을 피하면서 풍력 잠재력이 높은 곳에 데이터센터를 나눠 두는 입지 조합을 찾는 해커톤 결선 기획입니다.",
      en: "A hackathon plan exploring distributed data center sites as potential electricity demand in response to renewable curtailment in Jeju.\nA hackathon finals plan that reframes Jeju's renewable curtailment as grid congestion and demand mismatch, and searches for data-center site combinations with high wind potential while avoiding disaster risk.",
    },
    brief: {
      what: { ko: "제주 재생에너지 출력 제한에 대응하는 데이터센터 입지 분석 서비스 기획, 제주 AWS Global Space Challenge 해커톤 팀(기획 담당)", en: "Plan for a data-center siting service on Jeju's renewable curtailment; Jeju AWS Global Space Challenge hackathon team (planning)" },
      pain: { ko: "제주는 재생에너지 과잉으로 출력 제한이 잦은데 전력을 흡수할 수요처가 부족", en: "Jeju often curtails renewable output from oversupply and lacks demand to absorb it" },
      solution: { ko: "재해 위험을 피하면서 풍력 잠재력이 높은 노드에 데이터센터를 나눠 두는 입지 조합 추천", en: "Recommending site combinations that place data centers on high wind-potential nodes while avoiding disaster risk" },
      how: { ko: "바람(ERA5), 태풍 경로(IBTrACS), 침수(Sentinel-2), 지형(DEM) 데이터를 1km 격자 1,868개 노드로 합쳐 위험 지역을 거르고 입지 조합을 비교(팀 구현)", en: "Combined wind (ERA5), typhoon tracks (IBTrACS), flooding (Sentinel-2) and terrain (DEM) on 1,868 nodes of a 1 km grid to filter risky areas and compare site combinations (team implementation)" },
      effect: { ko: "42개 지원 팀 중 11개 팀 41명이 오른 결선에 진출(본인은 기획서 작성 담당), 수상은 없음", en: "Reached the finals, where 11 of 42 applicant teams (41 people) competed (I wrote the proposal); no award" },
    },
    context: {
      ko: "예선의 재해 위험 아이디어로 결선에 오른 뒤, 결선 준비 기간에 에너지 입지 문제로 주제를 바꾼 기획 중심 프로젝트",
      en: "A planning-centered project that reached the finals with a disaster-risk idea, then switched to an energy siting problem while preparing for the finals",
    },
    story: {
      problem: {
        ko: "제주도는 재생에너지 발전량 과잉으로 출력 제한이 빈번\n이를 해결할 뚜렷한 수요처 부족",
        en: "Jeju has frequent output curtailment from renewable generation oversupply\nLacks a clear demand source to absorb it",
      },
      insight: {
        ko: "남는 전력을 저장하는 대신, 전력을 많이 쓰는 데이터센터를 출력 제한이 잦은 곳에 두는 방향으로 문제를 다시 봄",
        en: "Instead of storing surplus power, looked at placing power-hungry data centers where curtailment is frequent.",
      },
      solution: {
        ko: "위성과 기상 데이터를 1km 격자 1,868개 노드로 합침\n재해 패턴 분석, 환경 위험 걸러 내기, 풍력 잠재력 매핑, 조합 안정성 분석의 4단계\n정책 가중치와 노드 수를 넣으면 상위 3개 조합을 추천",
        en: "Combined satellite and weather data on 1,868 nodes of a 1 km grid\nFour steps: disaster pattern analysis, environmental risk filtering, wind potential mapping, combination stability analysis\nGiven policy weights and the number of nodes, recommends the top three combinations",
      },
    },
    team: {
      ko: "팀 탐나아이(Tamna-Eye) 5명",
      en: "Team Tamna-Eye (5 members)",
    },
    role: {
      ko: "기획 담당 | 문제 재정의, 비즈니스 모델 기획, 서비스 구조 설계",
      en: "Planning | Problem reframing, business model design, and service structuring",
    },
    tags: {
      ko: ["에너지 도메인", "입지 분석", "사업 기획", "PM"],
      en: ["Energy domain", "Location analysis", "Business planning", "PM"],
    },
    highlights: {
      ko: [
        "제주 재생에너지 출력 제한 문제를 '에너지-IT 분산 데이터센터 입지 분석' 모델로 재정의",
        "예선 제출안(위성 기반 침수, 산사태 의사결정)에서 결선 때 **풍력과 데이터센터 입지**로 주제를 전환, 팀은 **결선 진출**",
        "입지 한 곳이 아니라 **노드 조합**을 추천하고, 정책 가중치와 노드 수를 바꾸면 상위 3개 조합이 달라지는 설명 가능한 추천으로 기획",
        "제주를 **1km 격자 1,868개 노드**로 나눠 입지 후보를 비교하는 결선 발표(프로젝트명: 풍력 잠재력을 고려한 데이터 센터 최적 입지 노드 조합 탐색)",
      ],
      en: [
        "Reframed Jeju's renewable curtailment as a distributed data-center siting problem.",
        "Switched from the qualifier entry (satellite-based flood and landslide decisions) to wind power and data-center siting for the finals; the team reached the finals.",
        "Planned recommendations of node combinations, not a single site, where the top three change with policy weights and node count.",
        "Finals presentation comparing site candidates across 1,868 grid nodes of 1 km (project: finding optimal data-center node combinations considering wind potential).",
      ],
    },
    proof: {
      ko: [
        "출력 제한이라는 에너지 문제를 **데이터센터 입지 문제**로 바꿔 기획",
        "공공과 에너지가 얽힌 도메인의 문제를 **실행 가능한 서비스 구조**로 정리",
        "**예선 기획서 작성 담당**, 팀은 42개 지원 팀 중 11개 팀이 오른 결선에 진출(수상 없음)",
      ],
      en: [
        "Turned an energy problem (curtailment) into a data-center siting problem.",
        "Organized a problem spanning public policy and energy into a service structure.",
        "Wrote the qualifier proposal; the team was one of 11 finalists out of 42 (no award).",
      ],
    },
    metrics: [
      {
        value: "Finalist",
        label: {
          ko: "42개 팀 중 결선 11개 팀",
          en: "One of 11 finalist teams out of 42",
        },
      },
      {
        value: "1,868",
        label: {
          ko: "입지 비교 격자 노드 수",
          en: "Grid nodes compared for siting",
        },
      },
      {
        value: "GIS",
        label: {
          ko: "입지 분석 알고리즘 기획",
          en: "Siting Logic Design",
        },
      },
    ],
    caseStudy: {
      title: {
        ko: "재해 위험 아이디어를 에너지 입지 문제로 다시 짠 과정",
        en: "Reframing a Disaster-Risk Idea into an Energy Siting Problem",
      },
      summary: {
        ko: "예선 제출안(위성 기반 침수, 산사태 의사결정)으로 결선에 오른 뒤, 결선 준비 기간에 주제를 풍력과 데이터센터 입지로 바꿔 발표한 사례",
        en: "Reached the finals with a flood and landslide decision-support proposal, then reframed the topic to wind-powered data-center siting for the finals",
      },
      content: {
        ko: "예선에서 제안한 재해 위험 분석 아이디어(위성 기반 침수, 산사태)에서 출발\n결선 준비 기간에 제주 재생에너지 출력 제한 문제로 방향을 바꿈\n재해 위험이 큰 곳을 먼저 거르고, 남은 곳에서 풍력 잠재력이 높은 노드 조합을 고르는 순서로 정리\n하나의 정답 입지 대신, 가중치에 따라 바뀌는 상위 3개 조합을 보여 주는 의사결정 지원으로 발표",
        en: "Started from the disaster-risk idea proposed in the qualifier (satellite-based flooding and landslides)\nSwitched to Jeju's renewable curtailment problem while preparing for the finals\nOrdered the logic as filtering high-risk areas first, then picking node combinations with high wind potential\nPresented decision support showing the top three combinations that change with the weights, instead of one right site",
      },
    },
    media: {
      presentationHref: "/projects/tamna/jeju-hackathon-presentation.pptx",
      title: {
        ko: "발표 자료",
        en: "Presentation",
      },
      presentationLabel: {
        ko: "해커톤 발표자료 다운로드",
        en: "Download hackathon presentation",
      },
    },
    heroImage: "/projects/tamna/solution-map.webp",
    screenshots: [
      {
        src: "/projects/tamna/architecture-diagram.webp",
        alt: {
          ko: "팀 발표 자료의 AWS 구조도",
          en: "AWS architecture diagram from the team deck",
        },
      },
      {
        src: "/projects/tamna/site-selection-logic.webp",
        alt: {
          ko: "입지 선정 4단계 로직",
          en: "Four-step site selection logic",
        },
      },
    ],
    links: {
      docs: "/projects/tamna/tamna-proposal.pdf",
      youtube: "", // 사용자 추가 예정
      demo: "",    // 사용자 추가 예정
    },
  },
  {
    slug: "chronicle",
    stack: ["React Native", "Expo", "FastAPI"],
    status: "completed",
    sortDate: "2025-08-31",
    period: {
      ko: "2025.07.31 접수 - 2025.08.31 오프라인 본선",
      en: "Jul 31 entry - Aug 31, 2025 offline finals",
    },
    category: {
      ko: "2025 Shinhan Hackathon with SSAFY",
      en: "2025 Shinhan Hackathon with SSAFY",
    },
    title: {
      ko: "Campus Chronicle | 대학생 성장 기록과 금융 혜택을 연결하는 서비스",
      en: "Campus Chronicle | Connecting Student Growth Records to Financial Benefits",
    },
    summary: {
      ko: "학습과 활동 기록이 있는 대학생이 자신의 성장 과정을 금융 혜택 가능성과 연결하도록 제안한 팀 해커톤 기획입니다.\n대학생의 학습, 활동 데이터를 금융 가치와 연결한 플랫폼입니다. **성장 과정으로 신뢰를 쌓고** 금융 혜택을 받습니다.",
      en: "A team hackathon concept proposing that university students connect their learning and activity histories with possible financial benefits.\nA platform where students link learning and activity data to financial value, building trust through their growth process.",
    },
    brief: {
      what: { ko: "대학생 성장 데이터를 금융 가치와 잇는 앱, 2025 신한 해커톤 with SSAFY 팀 언더독(5명), 본선 진출, 수상 없음", en: "App linking student growth data to financial value; Team Underdog (5) at the 2025 Shinhan Hackathon with SSAFY; reached the finals, no award" },
      pain: { ko: "소득과 자산이 없는 대학생은 금융 이용이 어렵고 활동 이력은 평가에 반영되지 않음", en: "Students without income or assets struggle to use finance, and activity history is not reflected in evaluation" },
      solution: { ko: "출결, 도서관 이용, 소비 같은 비금융 데이터를 대안신용점수로 환산하는 서비스", en: "A service converting non-financial data such as attendance, library use, and spending into an alternative credit score" },
      how: { ko: "팀이 FastAPI와 React Native(Expo)로 구현(코드 커밋은 팀장이 대부분), 본인은 발표 마무리 서사를 제안하고 개발 기획서와 역할분담표를 팀 저장소에 올림", en: "The team built it with FastAPI and React Native (Expo), with most code commits by the team lead; I proposed the closing story of the pitch and uploaded the proposal and role plan to the team repo" },
      effect: { ko: "기대 효과: 우대금리 등 실질 혜택과 연결(팀 기획서의 구조, 측정 결과 없음)", en: "Expected: linkage to real benefits such as preferential rates (structure in the team proposal; no measured result)" },
    },
    context: {
      ko: "금융 이력이 부족한 씬파일러(Thin-filer) 대학생을 위한 팀 해커톤 프로젝트\n활동 기록을 신뢰 데이터로 전환하려 한 시도, 결과는 본선 진출과 참가 수료증",
      en: "A team hackathon project for thin-filer university students with little financial history\nAn attempt to turn activity records into trust data; reached the finals and received a participation certificate",
    },
    story: {
      problem: {
        ko: "대학생은 소득이나 자산이 없어 금융 서비스 이용에 큰 제약\n잠재력이나 활동 이력은 기존 금융 평가에 미반영",
        en: "University students face big limits using financial services because they have no income or assets\nPotential and activity history are not reflected in existing financial evaluation",
      },
      insight: {
        ko: "팀은 학업 성취도, 대외 활동 등 '성장 데이터'를 정량화하면 대학생용 신용 평가 모델이 가능하다고 판단",
        en: "The team judged that quantifying 'growth data' like academic achievement and extracurriculars could enable a new credit model specifically for students.",
      },
      solution: {
        ko: "팀이 React Native 앱으로 구현\n출결, 도서관 이용, 소비 내역 같은 비금융 데이터를 '캠퍼스 크레도' 대안신용점수로 환산\n스킬 트리와 2D 픽셀 육성 게임(Phaser.js WebView)으로 성장 시각화",
        en: "The team built a React Native app\nConverts non-financial data such as attendance, library use, and spending into a 'Campus Credo' alternative credit score\nVisualizes growth with a skill tree and a 2D pixel companion game (Phaser.js in WebView)",
      },
    },
    team: {
      ko: "팀 언더독(5명), 코드 커밋은 팀장이 대부분",
      en: "Team Underdog (5 members); most code commits by the team lead",
    },
    role: {
      ko: "팀원 | 디자인(Figma)과 백엔드 보조를 조금씩 도움, 발표 마무리 서사 제안, 팀 운영 정보 정리, 개발 기획서와 역할분담표 저장소 업로드",
      en: "Team member | Helped a little with both design (Figma) and backend support; proposed the pitch's closing story, kept team logistics notes, and uploaded the proposal and role plan to the repo",
    },
    tags: {
      ko: ["핀테크", "성장 데이터", "해커톤", "금융 UX"],
      en: ["Fintech", "Growth data", "Hackathon", "Financial UX"],
    },
    highlights: {
      ko: [
        "팀은 대학생의 금융 소외(씬파일러) 문제를 '증명 가능한 성장 데이터의 부재'로 정의",
        "팀은 비금융 활동을 **'캠퍼스 크레도' 대안신용점수**로 환산해 우대금리 등 혜택과 연결하는 구조를 기획",
        "노력이 쌓이는 과정을 **스킬 트리와 캐릭터 육성**으로 보여 주는 게이미피케이션(팀 기획)",
        "본인은 '독립 앱으로 만들었지만 헤이영캠퍼스와 솔앱의 이 자리에 붙으면 좋겠다'는 **발표 마무리 서사를 제안**",
      ],
      en: [
        "The team defined student financial exclusion (thin-filers) as a lack of provable growth data.",
        "The team planned a structure converting non-financial activity into a 'Campus Credo' score tied to benefits like preferential rates.",
        "Gamification showing growth through a skill tree and a character (team plan).",
        "I proposed the pitch's closing story: a standalone app that would fit into specific spots in the bank's existing student and banking apps.",
      ],
    },
    proof: {
      ko: [
        "사용자 문제를 **은행의 기존 앱 안에서** 풀어 보자는 발표 방향 제안",
        "디자인과 기획 기여가 저장소 밖에만 남았던 경험에서, **비개발 기여도 이슈와 문서로 저장소에 남긴다**는 기준을 세움",
      ],
      en: [
        "Proposed solving the user problem inside the bank's existing apps.",
        "Because my design and planning work stayed outside the repo, I set a rule to leave non-code contributions in the repo as issues and documents.",
      ],
    },
    metrics: [
      {
        value: "본선",
        label: {
          ko: "본선 진출, 수상 없음(참가 수료증)",
          en: "Reached the finals; no award (participation certificate)",
        },
      },
      {
        label: {
          ko: "5명 팀, 온라인 개발 3주와 오프라인 본선 3일",
          en: "Team of 5; 3 weeks online, 3-day offline finals",
        },
      },
      {
        label: {
          ko: "팀 기획서에 금융 API 연동 포함(팀 몫)",
          en: "Financial API integration in the team proposal (team work)",
        },
      },
    ],
    artifacts: {
      ko: ["팀 개발 기획서", "서비스 흐름도", "ERD, 시스템 아키텍처"],
      en: ["Team development proposal", "Service flow diagram", "ERD & system architecture"],
    },
    media: {
      presentationHref: "/projects/chronicle/chronicle-proposal.pdf",
      title: {
        ko: "개발 기획서",
        en: "Development Proposal",
      },
      presentationLabel: {
        ko: "팀 언더독 개발 기획서 보기(PDF, 요약서와 역할 분담 쪽 제외 9p)",
        en: "View team proposal (PDF, 9p, summary and role pages removed)",
      },
    },
    heroImage: "/projects/chronicle/cover-app-mockup.webp",
    screenshots: [
      {
        src: "/projects/chronicle/home-benefit-screens.webp",
        alt: {
          ko: "홈 화면과 맞춤형 혜택 화면(팀 발표 자료)",
          en: "Home and personalized benefits screens (team deck)",
        },
      },
      {
        src: "/projects/chronicle/skilltree-ai-analysis.webp",
        alt: {
          ko: "스킬 트리와 분석 결과 화면(팀 발표 자료)",
          en: "Skill tree and analysis result screens (team deck)",
        },
      },
      {
        src: "/projects/chronicle/system-flowchart.webp",
        alt: {
          ko: "팀 발표 자료의 시스템 흐름도",
          en: "System flowchart from the team deck",
        },
      },
      {
        src: "/projects/chronicle/expo-login-screen-20250829.webp",
        alt: {
          ko: "실기기에서 실행한 로그인 화면(2025.08.29 캡처)",
          en: "Login screen running on a real device (captured Aug 29, 2025)",
        },
      },
    ],
    links: {},
  },
  {
    slug: "jeonju-is-coding-challenge",
    status: "completed",
    sortDate: "2025-09-19",
    period: {
      ko: "2025.09.19",
      en: "Sep 19, 2025",
    },
    category: {
      ko: "2025 호남IS 코딩챌린지(전주ICT이노베이션스퀘어)",
      en: "2025 Honam IS Coding Challenge (Jeonju ICT Innovation Square)",
    },
    title: {
      ko: "호남IS 코딩챌린지 | 지역사회 문제 해결 대회 참가",
      en: "Honam IS Coding Challenge | Regional Problem-Solving Competition",
    },
    summary: {
      ko: "지역 문제를 하루 동안 디지털 기술로 해결하는 대회의 개인 본선에 참가했습니다. 구체 프로젝트 결과물은 자료 미확보입니다.\n지역사회 문제와 특화산업을 주제로 하루 동안 솔루션을 설계하고 구현하는 대회의 본선에 개인으로 참가했습니다.",
      en: "An individual finalist participation in a one-day competition for digital regional problem-solving; specific project deliverables are not available.\nI took part on my own in the finals of a one-day contest to design and build solutions for regional community and industry problems.",
    },
    team: {
      ko: "개인 참가",
      en: "Solo entry",
    },
    role: {
      ko: "본선 참가(개인 결과물 기록 미확보)",
      en: "Finals participant (no record of my own deliverable kept)",
    },
    tags: {
      ko: ["지역 현안", "하루 대회", "대회 참가"],
      en: ["Regional issues", "One-day contest", "Participation"],
    },
    highlights: {
      ko: [
        "대회 개요: 주제는 '지역사회문제, 특화산업 등을 해결하기 위한 창의적 디지털 솔루션 설계 및 구현'",
        "대회 개요: 진행은 오전 2시간 30분과 오후 1시간 50분, 결과물은 발표 자료와 소스코드로 제출",
        "대회 개요: 평가 기준은 창의성과 문제 해결력, 기획력, 기술 구현 완성도, AI 도구 활용력, 전달력",
      ],
      en: [
        "Contest overview: the theme was designing and building creative digital solutions for regional community and industry problems.",
        "Contest overview: working time was 2.5 hours in the morning and 1 hour 50 minutes in the afternoon; deliverables were a deck and source code.",
        "Contest overview: judged on creativity and problem solving, planning, technical completeness, use of AI tools and delivery.",
      ],
    },
    sections: [
      {
        id: "archive",
        title: {
          ko: "기록으로 남은 것",
          en: "What Is on Record",
        },
        body: {
          ko: "2025년 9월 5일 참가 신청, 9월 19일 전주 그랜드힐스턴호텔 본선 참가\n대회에서 만든 것의 내용은 보관 자료를 찾지 못해 여기에 적지 않음",
          en: "Applied on Sep 5, 2025 and took part in the finals at a hotel venue in Jeonju on Sep 19\nWhat I built at the contest is not described here because I could not find a kept copy",
        },
      },
    ],
    artifacts: {
      ko: [],
      en: [],
    },
    links: {},
  },
  {
    slug: "ssafy-startup-track",
    stack: ["Next.js", "FastAPI", "PostgreSQL"],
    featured: false,
    status: "completed",
    sortDate: "2026-05-21",
    period: {
      ko: "2026.04.02 - 2026.05.21",
      en: "Apr 2 - May 21, 2026",
    },
    category: {
      ko: "SSAFY 14기 자율 프로젝트 최종발표",
      en: "SSAFY 14th autonomous project final presentation",
    },
    title: {
      ko: "Promtree | AI 활용 노하우를 바로 실행하는 워크플로우 마켓",
      en: "Promtree | Ready-to-Run AI Workflow Marketplace",
    },
    summary: {
      ko: "AI 사용법이 익숙하지 않은 사람이 다른 사람의 노하우를 필요한 입력만 채워 바로 실행하게 하는 팀 마켓플레이스입니다.\nAI를 잘 쓰는 사람의 노하우를 사용자가 바로 실행할 수 있는 워크플로우 상품으로 제공하는 마켓플레이스입니다.",
      en: "A team marketplace concept that lets people unfamiliar with AI use others' workflows by entering the required inputs.\nA marketplace that packages expert AI know-how as executable workflow products users can run immediately.",
    },
    brief: {
      what: { ko: "AI 노하우를 실행 가능한 워크플로우 상품으로 파는 마켓플레이스, SSAFY 14기 자율 프로젝트 F107 6명 팀", en: "Marketplace selling AI know-how as executable workflow products; SSAFY Cohort 14 autonomous project, six-person team F107" },
      pain: { ko: "안정적인 AI 결과물에는 노하우가 필요한데 흩어져 있고, 기존 프롬프트 마켓은 원문 노출과 복제 위험이 있음", en: "Stable AI outputs need know-how that is scattered, and existing prompt markets risk exposing and copying raw prompts" },
      solution: { ko: "템플릿 구매, 슬롯 입력, 결과 생성으로 노하우가 실행되는 워크플로우 마켓", en: "A workflow market where know-how runs through template purchase, slot input, and result generation" },
      how: { ko: "프롬프트 원문은 비공개, 슬롯 값만 입력하는 실행 구조(팀 설계)\n덱 팀원 소개상 본인 역할은 AI 모델 관련 구축과 마케팅, 기록으로 확인되는 기여는 결제 요건 조사와 시장, 경쟁사 분석", en: "Raw prompts kept private and only slot values entered (team design)\nPer the deck's team page my role was AI model integration and marketing; contributions on record are payment-requirement research and market and competitor analysis" },
      effect: { ko: "목표는 2개월 내 유료 사용자와 매출이었지만, 팀은 초기 사용자를 모으는 쪽을 택해 최종 발표에서 '모든 기능 무료화'를 1년 차 유입 전략으로 제시, 유료 결제는 없었음", en: "The goal was paying users and revenue within two months, but the team chose to gather early users first and proposed 'all features free' as a year-one acquisition strategy; there were no paid transactions" },
    },
    context: {
      ko: "F107 유캔두 팀 프로젝트\n프롬프트 단순 판매 대신 프롬프트, 작업 흐름, 수정 노하우를 함께 상품화하는 방향 검토",
      en: "F107 YouCanDo team project\nReviewed productizing prompts, task flows, and refinement know-how together, instead of simply selling prompts",
    },
    story: {
      problem: {
        ko: "AI 도구는 쉬워졌지만 안정적인 결과물에는 여전히 좋은 프롬프트, 작업 흐름, 수정 노하우 필요\n이런 노하우는 여러 채널과 개인 경험 속에 분산\n기존 프롬프트 마켓의 한계는 원문 노출과 복제 위험, 단순 생성 중심",
        en: "AI tools got easier, but stable outputs still need good prompts, task flows, and refinement know-how\nThat know-how is scattered across channels and personal experience\nLimits of existing prompt markets: raw prompt exposure and copying risk, focus on simple generation",
      },
      insight: {
        ko: "AI가 발전할수록 모델보다 사람이 쌓은 실전 노하우와 결과물 설계 능력의 가치가 커질 수 있다고 판단\n핵심은 프롬프트 원문 판매가 아니라 슬롯 값만 입력하면 노하우가 실행되는 구조",
        en: "Judged that as AI advances, people's accumulated practical know-how and output-design ability may grow more valuable than the model\nThe core is not selling raw prompts but a structure where know-how runs when only slot values are entered",
      },
      solution: {
        ko: "템플릿 구매 → 슬롯 입력 → 결과 생성 흐름이 중심\n프롬프트 원문은 비공개로 보호\n사용자는 필요한 입력값만 채워 이미지와 문서 결과물 생성\n위 흐름의 워크플로우 마켓 구조 설계",
        en: "Centered on the flow: buy template → enter slots → generate result\nRaw prompts protected as private\nUsers fill in only the needed inputs to generate image and document outputs\nDesigned a workflow marketplace structure around this flow",
      },
    },
    team: {
      ko: "F107 유캔두 | 6명 팀 프로젝트",
      en: "F107 YouCanDo | 6-person team project",
    },
    role: {
      ko: "AI 모델 관련 구축, 마케팅(최종 발표 팀원 소개 기준) | 결제 연동 요건 조사, 시장과 경쟁사 분석, 발표 Q&A 준비",
      en: "AI model integration and marketing (per the final deck's team page) | Researching payment-integration requirements, market and competitor analysis, Q&A preparation",
    },
    tags: {
      ko: ["Next.js", "FastAPI", "AI Marketplace", "Prompt Engineering", "GA4", "Fabric.js"],
      en: ["Next.js", "FastAPI", "AI Marketplace", "Prompt Engineering", "GA4", "Fabric.js"],
    },
    highlights: {
      ko: [
        "AI 노하우를 실행 가능한 워크플로우 상품으로 전환하는 서비스 방향 정리",
        "프롬프트 원문 비공개, 슬롯에 값을 넣어 실행하는 흐름으로 **크리에이터 노하우 보호**와 사용자 편의 확보",
        "템플릿 판매 수수료와 실행 기반 크레딧 모델 중심으로 수익 구조 검토",
        "매출 목표에서 **초기 사용자 유입을 위한 무료화**로 방향을 바꾼 과정과, 결제 요건을 뒤늦게 안 점을 회고",
      ],
      en: [
        "Defined the service direction of converting AI know-how into executable workflow products.",
        "Balanced creator protection and user convenience through hidden prompts, slot-based execution, and generated outputs.",
        "Reviewed revenue structures around template commission and execution-based credits.",
        "Reflected on the shift from a revenue goal to going free for early user acquisition, and on learning payment requirements late.",
      ],
    },
    metrics: [
      {
        value: "F107",
        label: {
          ko: "SSAFY 14기 자율 프로젝트",
          en: "SSAFY 14th autonomous project",
        },
      },
      {
        value: "Slot",
        label: {
          ko: "템플릿 실행 구조",
          en: "Template execution structure",
        },
      },
      {
        value: "무료",
        label: {
          ko: "최종 발표 때 수익 구조(결제 연동 전)",
          en: "Revenue model at the final presentation (before payment integration)",
        },
      },
    ],
    caseStudy: {
      title: {
        ko: "프롬프트가 아니라 실행 가능한 AI 노하우를 판매하기",
        en: "Selling Executable AI Know-how, Not Raw Prompts",
      },
      summary: {
        ko: "문제 정의, 시장성 검토, 크리에이터 보호, 수익모델을 함께 고려한 서비스 기획 사례",
        en: "A planning case that considered problem framing, market viability, creator protection, and revenue models together",
      },
      content: {
        ko: "서비스 구현보다 '왜 이 서비스를 만들어야 하는가'를 설득하는 일이 중요하다는 점 체감\n범용 AI 모델이 결과를 만들어도 최종 작업물까지는 경험에서 나온 작업 흐름과 수정 노하우 필요\n기획 보조로 문제 정의, 시장성 검토, 수익모델 검토, 발표자료, 경쟁사 분석에 기여\n위 기여는 팀 전체 성과와 별개\n함께 다룬 사업 질문은 콜드스타트, 공급자/소비자 양면시장, 크리에이터 보호, 실행 비용 기반 크레딧 모델",
        en: "Felt that persuading people 'why this service should be built' matters more than building it\nEven when general-purpose AI models produce results, the final work still needs task flows and refinement know-how from experience\nAs planning support, I contributed to problem definition, market viability review, revenue model review, presentation materials, and competitor analysis\nThese contributions are separate from the team's overall results\nBusiness questions handled together: cold start, supplier/consumer two-sided market, creator protection, execution-cost-based credit model",
      },
    },
    media: {
      videoSrc: "/projects/promtree/promtree-demo.mp4",
      presentationHref: "/projects/promtree/promtree-final-presentation.pptx",
      title: {
        ko: "발표 자료 / 시연 영상",
        en: "Presentation / Demo Video",
      },
      videoLabel: {
        ko: "시연 영상 보기",
        en: "Watch demo video",
      },
      presentationLabel: {
        ko: "최종 발표자료 다운로드(PPTX, 6.2MB)",
        en: "Download final presentation (PPTX, 6.2MB)",
      },
    },
    sections: [
      {
        id: "overview",
        title: {
          ko: "프로젝트 개요",
          en: "Project Overview",
        },
        body: {
          ko: "Promtree는 AI 노하우를 만들고 판매하는 플랫폼\n사용자는 마켓에서 템플릿을 구매하고 필요한 슬롯 값 입력\n숨겨진 프롬프트와 작업 흐름을 기반으로 이미지 또는 문서 결과물 생성",
          en: "Promtree is a platform for creating and selling AI know-how\nUsers buy templates from the marketplace and enter the needed slot values\nImage or document outputs generated from hidden prompts and workflows",
        },
      },
      {
        id: "features",
        title: {
          ko: "주요 기능",
          en: "Key Features",
        },
        body: {
          ko: "AI 노하우/템플릿 마켓플레이스\n슬롯 기반 템플릿 실행, 프롬프트 원문 비공개\n이미지 및 문서 결과물 생성, AI 문서 편집과 객체별 지침 부여\n커뮤니티/협업 기반 공유와 피드백\n발표 덱 기술 스택에 GA4 표기(실사용 지표는 없음)",
          en: "AI know-how and template marketplace\nSlot-based template execution, raw prompts kept private\nImage and document output generation, AI document editing with per-object instructions\nCommunity and collaboration-based sharing and feedback\nGA4 listed in the deck's stack (no usage metrics)",
        },
      },
      {
        id: "stack",
        title: {
          ko: "기술 스택",
          en: "Tech Stack",
        },
        body: {
          ko: "Frontend는 Next.js, TypeScript, Tailwind CSS 사용\nFrontend에 Zustand, TanStack Query도 함께 사용\nBackend는 FastAPI와 PostgreSQL 기반\nAI 영역은 OpenAI, Claude, Gemini 등 멀티모델 연동 구조 고려\nCanvas/Editor 경험에는 Fabric.js 활용",
          en: "Frontend: Next.js, TypeScript, Tailwind CSS\nFrontend also uses Zustand and TanStack Query\nBackend based on FastAPI and PostgreSQL\nAI layer considered a multi-model integration structure (OpenAI, Claude, Gemini, etc.)\nFabric.js used for the canvas and editor experience",
        },
      },
      {
        id: "concerns",
        title: {
          ko: "기술적/기획적 고민",
          en: "Technical and Product Considerations",
        },
        body: {
          ko: "기술 과제는 여러 AI 모델을 API로 연동, 슬롯 기반 실행 구조, 문서 편집 경험\n사업 과제는 고품질 템플릿 확보, 공급자와 소비자 양면시장 형성\n크리에이터 노하우 보호와 실행 기반 수익모델 설계도 사업 과제",
          en: "Technical challenges: connecting several AI models through their APIs, slot-based execution, document editing experience\nBusiness challenges: securing high-quality templates, forming a two-sided market of suppliers and consumers\nProtecting creator know-how and designing an execution-based revenue model are also business challenges",
        },
      },
      {
        id: "failure",
        title: {
          ko: "매출 목표에서 무료화 전략으로 바꾼 과정",
          en: "From a Revenue Goal to a Free-First Strategy",
        },
        body: {
          ko: "4월 7일 본인이 정리한 프로젝트 목표는 '2개월 내 실제 유료 사용자 확보와 매출 발생'\n5월 7일 생성형 AI로 결제 연동 요건을 1차 조사해 보니 PG 심사에는 사업자등록, 에스크로, 통신판매업 신고가 먼저 필요\n팀은 초기 사용자를 먼저 모으기로 하고, 5월 21일 최종 발표에서 '서비스 내의 모든 기능 무료화'를 1년 차 유입 전략으로 제시(유료 결제는 없었음)\n배운 점: 돈을 받는 서비스는 결제 코드보다 사업자와 법적 요건을 첫 주에 확인해야 함",
          en: "On Apr 7, the project goal I wrote down was 'paying users and revenue within two months'\nOn May 7, a first pass with generative AI on payment integration showed that PG review first requires business registration, escrow and a mail-order sales report\nThe team decided to gather early users first and, in the May 21 final presentation, proposed 'all features free' as a year-one acquisition strategy (no paid transactions)\nLesson: a paid service must check business and legal requirements in week one, before payment code",
        },
      },
      {
        id: "retrospective",
        title: {
          ko: "최종발표 회고",
          en: "Final Presentation Retrospective",
        },
        body: {
          ko: "최종발표를 마치며 구현보다 '왜 이 서비스를 만들어야 하는가'를 설득하는 일이 중요하다고 체감\nPromtree는 AI를 잘 쓰는 사람의 노하우를 실행 가능한 상품으로 바꾸려는 시도\n단순 프롬프트 마켓과는 다른 방향",
          en: "After the final presentation, felt that persuading people 'why this service should be built' matters more than implementation\nPromtree is an attempt to turn the know-how of people who use AI well into executable products\nA different direction from a simple prompt marketplace",
        },
      },
      {
        id: "learnings",
        title: {
          ko: "배운 점",
          en: "What I Learned",
        },
        body: {
          ko: "개발자에게도 문제 정의와 설득력이 중요하다는 점 학습\nAI 서비스는 모델 호출만으로 완성되지 않고 사용자 흐름과 결과물 품질 관리까지 설계 대상\n팀 프로젝트에서는 기능 구현뿐 아니라 발표, 문서화, 시장 분석도 중요한 산출물이라는 점 체감",
          en: "Learned that problem definition and persuasiveness matter for developers too\nAn AI service is not complete with model calls alone; user flow and output quality control are also design targets\nFelt that in team projects, presentation, documentation, and market analysis matter as deliverables as much as feature implementation",
        },
      },
      {
        id: "next",
        title: {
          ko: "향후 개선 방향",
          en: "Next Improvements",
        },
        body: {
          ko: "다음 개선 방향은 고품질 Seed 템플릿 확보, 크리에이터 온보딩 개선\n검색/추천 기능 고도화, 실행 결과 품질 평가\n영상/음악 등 생성 영역 확장, B2B 맞춤형 워크플로우 확장",
          en: "Next improvements: securing high-quality seed templates, improving creator onboarding\nAdvancing search and recommendation, evaluating output quality\nExpanding into video and music generation, expanding B2B custom workflows",
        },
      },
    ],
    artifacts: {
      ko: ["최종 발표자료", "시연 영상", "시장/경쟁사 분석", "수익모델 검토", "Q&A 대응 준비"],
      en: ["Final presentation", "Demo video", "Market/competitor analysis", "Revenue model review", "Q&A preparation"],
    },
    interviewQuestions: {
      ko: [
        "Promtree를 단순 프롬프트 마켓이 아니라 실행 가능한 AI 노하우 상품으로 정의한 이유는 무엇인가요?",
        "프롬프트 원문 비공개와 슬롯 기반 실행 구조가 크리에이터 보호와 사용자 편의성을 어떻게 함께 만족시키나요?",
        "매출 목표에서 무료화로 바꾼 판단의 근거는 무엇이고, 다시 한다면 무엇을 먼저 하겠나요?",
      ],
      en: [
        "Why did you define Promtree as executable AI know-how rather than a simple prompt marketplace?",
        "How do hidden prompts and slot-based execution balance creator protection with user convenience?",
        "What was the reasoning behind moving from a revenue goal to going free, and what would you do first next time?",
      ],
    },
    heroImage: "/projects/promtree/template-purchase-screen.webp",
    screenshots: [
      {
        src: "/projects/promtree/slot-input-screen.webp",
        alt: {
          ko: "슬롯 입력 화면",
          en: "Slot input screen",
        },
      },
      {
        src: "/projects/promtree/result-generation-screen.webp",
        alt: {
          ko: "결과 생성 화면",
          en: "Result generation screen",
        },
      },
      {
        src: "/projects/promtree/slot-protection-structure.webp",
        alt: {
          ko: "프롬프트 원문은 비공개, 입력값만 공개하는 슬롯 구조",
          en: "Slot structure that keeps the prompt private and exposes only the inputs",
        },
      },
    ],
    links: {
      github: "https://github.com/jang961111-hash/0407",
      docs: "/projects/promtree/promtree-final-presentation.pptx",
    },
    seo: {
      description: {
        ko: "SSAFY 14기 자율 프로젝트로 진행한 AI 노하우 기반 워크플로우 마켓플레이스 Promtree의 개발 및 최종발표 회고",
        en: "A final presentation retrospective for Promtree, an AI know-how based workflow marketplace built during SSAFY 14th autonomous project.",
      },
      keywords:
        "Promtree, 프롬트리, SSAFY, AI Marketplace, Prompt Engineering, Workflow, FastAPI, Next.js, Generative AI",
    },
  },
  {
    slug: "sales-crm",
    status: "completed",
    sortDate: "2025-12-26",
    period: {
      ko: "2025.11 - 2025.12",
      en: "Nov 2025 ~ Dec 2025",
    },
    category: {
      ko: "SSAFY 1학기 관통 프로젝트",
      en: "SSAFY 1st-semester integrated project",
    },
    title: {
      ko: "S.A.L.E.S | 가전매장 고객 상담과 제품 추천 서비스",
      en: "S.A.L.E.S | Appliance Store Consultation and Product Recommendations",
    },
    summary: {
      ko: "매장 직원이 고객의 지난 상담을 조회하고 적합한 제품을 추천하며 배송 일정을 관리하도록 돕는 팀 CRM 실습입니다.\n가전 매장 직원이 고객의 지난 상담을 기억하지 못해 설명을 처음부터 다시 하는 문제를, **상담 기록 저장과 AI 제품 추천**으로 푼 2명 팀 Django 프로젝트입니다.",
      en: "A team CRM lab helping store staff retrieve previous customer consultations, recommend suitable products and manage delivery schedules.\nA two-person Django project that addresses in-store staff re-explaining everything because no one remembers a customer's last consultation, by **saving consultation records and recommending products with AI**.",
    },
    brief: {
      what: { ko: "오프라인 가전 매장용 상담 CRM, SSAFY 1학기 관통 프로젝트 2명 팀(데이터 수집과 정제, 요구사항 정의서와 발표 스크립트 작성 담당)", en: "Consultation CRM for offline appliance stores; SSAFY 1st-semester integrated project, two-person team (I handled data collection and cleaning, the requirements spec and the presentation script)" },
      pain: { ko: "고객도 직원도 지난 상담 내용을 기억하지 못해 매번 처음부터 다시 설명하고, 추천이 직원의 감에 기대는 상황", en: "Neither customer nor staff remembers the last consultation, so explanations restart every visit and recommendations rely on staff intuition" },
      solution: { ko: "고객 검색, 상담 기록, 상담 내용 기반 제품 추천, 배송 일정 캘린더를 한 흐름으로 묶은 CRM", en: "A CRM that ties customer search, consultation records, consultation-based product recommendation and a delivery calendar into one flow" },
      how: { ko: "본인은 제품 데이터 수집(크롤링)과 정제, DB 정리, 기능 25개와 비기능 10개 요구사항 정의서, 발표 스크립트를 맡음. Django 구현은 팀원 몫이며 발표자·팀장은 확인되지 않음. 본인은 대본 작성과 공동 시연", en: "I handled product data collection (crawling), cleaning and database preparation, the requirements spec (25 functional, 10 non-functional) and the presentation script; a teammate implemented Django; the presenter and team-lead identity are unverified. I wrote the script and co-ran the demo" },
      effect: { ko: "SSAFY 관통 프로젝트 경진대회의 14분 발표 시간에 맞춰 도입 2분, 상황극 시연 8분, 기술 설명 3분 대본을 짬. 정량 성과는 측정하지 않음", en: "Scripted a 14-minute contest slot as a 2-minute intro, 8-minute role-play demo and 3-minute tech explanation; no quantitative results were measured" },
    },
    context: {
      ko: "1학기에 배운 Django와 DB 설계를 매장 상담이라는 실제 장면에 맞춰 묶은 첫 관통 프로젝트",
      en: "A first integrated project that fitted first-semester Django and database design to a real in-store consultation scene.",
    },
    story: {
      problem: {
        ko: "매장 직원은 친절하지만 고객의 지난 상담을 기억하지 못함\n고객이 같은 조건을 다시 설명해야 하고, 추천은 직원 경험에 기댐",
        en: "Staff are friendly but cannot remember a customer's previous consultation\nCustomers repeat the same conditions, and recommendations depend on staff experience",
      },
      insight: {
        ko: "상담 내용을 DB에 남기면 다음 방문의 출발점이 됨\n상담 텍스트를 AI로 요약하고 제품 데이터와 맞추면 직원 기억에만 기대지 않고 추천할 수 있음",
        en: "Saving consultations in a database makes them the starting point of the next visit\nSummarizing consultation text with AI and matching it to product data lets recommendations rely on more than staff memory",
      },
      solution: {
        ko: "이름이나 전화번호 중 하나로 찾는 고객 검색과 상담 이력 조회\nOpenAI API로 상담 내용을 요약해 키워드를 뽑고, 그 키워드로 삼성 제품 데이터를 걸러 추천\n배송 일정을 같은 화면 흐름에서 잡는 캘린더",
        en: "Customer search by name or phone number, with consultation history\nSummarize consultation text with the OpenAI API to extract keywords, then filter Samsung product data with them to recommend\nA calendar that books delivery in the same flow",
      },
    },
    team: {
      ko: "SSAFY 관통 프로젝트 2명 팀",
      en: "SSAFY integrated project, two-person team",
    },
    role: {
      ko: "데이터와 요구사항 정의 | 제품 데이터 수집(크롤링)과 정제, DB 정리, 기능 25개와 비기능 10개 요구사항 정의서, 발표 스크립트 작성, 시연 공동 진행",
      en: "Data and requirements | Product data collection (crawling) and cleaning, database preparation, 25 functional and 10 non-functional requirements, presentation script, co-running the demo",
    },
    tags: {
      ko: ["CRM", "Django", "요구사항 정의", "OpenAI API"],
      en: ["CRM", "Django", "Requirements", "OpenAI API"],
    },
    highlights: {
      ko: [
        "요구사항 정의서에 **기능 25개와 비기능 10개**를 우선순위와 함께 정리(핵심, 부가, 시스템 기능으로 구분)",
        "발표 스크립트에서 AI 추천을 OpenAI 요약으로 키워드를 뽑고 ORM 필터로 제품을 찾는 **두 단계**로 풀어 설명(구현은 팀원)",
        "추천의 재료가 되는 **제품 데이터를 직접 모으고 정리**해 DB에 넣을 수 있게 준비",
        "발표 대본을 고객과 직원 상황극으로 짜고, 14분 발표 시간 안에 팀원과 함께 직접 시연",
      ],
      en: [
        "Organized **25 functional and 10 non-functional requirements** with priorities in the spec (core, extra and system features).",
        "In the presentation script, explained AI recommendation as **two steps**: OpenAI summary for keywords, then an ORM filter to find products (implemented by my teammate).",
        "**Collected and cleaned the product data** that feeds the recommendation so it could be loaded into the database.",
        "Scripted the presentation as a customer and staff role play and co-ran the live demo with my teammate within the 14-minute slot.",
      ],
    },
    metrics: [
      {
        value: "25 + 10",
        label: {
          ko: "기능, 비기능 요구사항 정의",
          en: "Functional and non-functional requirements",
        },
      },
      {
        value: "2인",
        label: {
          ko: "팀 구성(데이터와 요구사항 정의 담당)",
          en: "Team size (I handled data and requirements)",
        },
      },
      {
        value: "14분",
        label: {
          ko: "경진대회 발표 시간(대본 및 공동 시연 기여)",
          en: "Contest presentation slot (script and shared demo contribution)",
        },
      },
    ],
    caseStudy: {
      title: {
        ko: "매장 상담 CRM의 요구사항 35개를 정의하고 시연 세 장면으로 추린 과정",
        en: "Defining 35 requirements for a store CRM and narrowing them to three demo scenes",
      },
      summary: {
        ko: "핵심, 부가, 시스템 기능으로 나눈 요구사항 정의서에서 고객 검색, AI 추천, 배송 일정 세 장면을 골라 시연 대본으로 옮긴 사례",
        en: "Picking three scenes (customer search, AI recommendation, delivery scheduling) from a spec split into core, extra and system features, and turning them into a demo script",
      },
      content: {
        ko: "고객이 다시 방문했을 때 직원이 지난 상담을 기억하지 못하는 장면에서 출발\n로그인, 고객 관리, 상담 기록, AI 추천과 요약을 핵심 기능(F01~F14)으로, 게시판과 대시보드를 부가 기능으로 나눔\n비기능 요구사항에 AI 추천 3초 이내, AI 서버 장애 시 기본 상담 스크립트로 대체를 목표로 적음(측정 기록은 없음)\n발표는 고객 검색, AI 상담 추천, 배송 일정 등록 세 장면의 상황극으로 짜고 장면마다 쓰인 기술을 한 줄씩 설명",
        en: "Started from the scene where staff cannot recall a returning customer's last consultation\nSplit login, customer management, consultation records and AI recommendation and summary into core features (F01~F14), and the board and dashboard into extra features\nSet non-functional targets such as AI recommendation within 3 seconds and a fallback script when the AI server fails (no measurement recorded)\nScripted the presentation as a role play of three scenes (customer search, AI recommendation, delivery booking), explaining the technology behind each in one line",
      },
    },
    artifacts: {
      ko: ["요구사항 정의서(기능 25개, 비기능 10개)", "최종 발표 스크립트", "팀 최종 발표 자료"],
      en: ["Requirements spec (25 functional, 10 non-functional)", "Final presentation script", "Team final deck"],
    },
    interviewQuestions: {
      ko: [
        "2명 팀에서 구현은 팀원이 맡았는데, 본인이 모으고 정리한 데이터는 무엇이고 어떻게 썼나요?",
        "AI 추천을 OpenAI 요약과 ORM 필터 두 단계로 나눈 이유는 무엇인가요?",
        "비기능 요구사항의 '3초 이내'는 실제로 확인했나요?",
      ],
      en: [
        "Your teammate did the implementation; what data did you collect and clean, and how was it used?",
        "Why split AI recommendation into an OpenAI summary step and an ORM filter step?",
        "Did you actually verify the 'within 3 seconds' non-functional target?",
      ],
    },
    heroImage: "/projects/sales-crm/recommended-products.webp",
    screenshots: [
      {
        src: "/projects/sales-crm/consult-notes-ai-summary.webp",
        alt: {
          ko: "팀 최종 발표 자료에 실린 상담 내용과 요약 화면",
          en: "Consultation notes and summary screen from the team's final deck",
        },
      },
      {
        src: "/projects/sales-crm/ai-sales-script.webp",
        alt: {
          ko: "팀 최종 발표 자료에 실린 상담 스크립트 화면",
          en: "Consultation script screen from the team's final deck",
        },
      },
      {
        src: "/projects/sales-crm/recommendation-logic-flow.webp",
        alt: {
          ko: "팀 최종 발표 자료의 추천 로직 흐름",
          en: "Recommendation logic flow from the team's final deck",
        },
      },
    ],
    links: {},
  },
  {
    slug: "ops-sentinel",
    featured: false,
    status: "completed",
    sortDate: "2026-08-09",
    stack: ["Java 21", "Spring Boot", "JPA", "PostgreSQL", "Docker Compose", "JaCoCo"],
    // 공개 저장소 docs/images의 실제 그림(꼬투리 루프 뒤 진행판 7번, 11/30).
    heroImage: "/projects/ops-sentinel/architecture.webp",
    screenshots: [
      {
        src: "/projects/ops-sentinel/architecture.webp",
        alt: {
          ko: "시스템 구조: 판단은 규칙 엔진, LLM은 사후 설명만 맡는 단계별 흐름과 감사 기록",
          en: "System architecture: a rule engine makes the decision, the LLM only explains it afterwards, with an audit log",
        },
      },
      {
        src: "/projects/ops-sentinel/decision-flow.webp",
        alt: {
          ko: "판단 흐름: 지표 이상 감지에서 사건 생성, 심각도 판정, 조치 기록까지",
          en: "Decision flow: from detecting a metric anomaly to creating an incident, grading severity and recording the action",
        },
      },
      {
        src: "/projects/ops-sentinel/concurrency-check.webp",
        alt: {
          ko: "초기 중복 생성 방지 확인(동시 요청 10건). 450건 재측정 결과는 위 지표 칸",
          en: "Early duplicate-prevention check (10 concurrent requests); the 450-request re-measurement is in the metrics above",
        },
      },
    ],
    period: {
      ko: "2026.08.08 - 2026.08.09(재측정 2026.09.28)",
      en: "Aug 8 - 9, 2026 (re-measured Sep 28, 2026)",
    },
    category: {
      ko: "SKALA 4기 백엔드 최종 실습 / 개인 과제",
      en: "SKALA Cohort 4 Backend Final Lab / Individual assignment",
    },
    title: {
      ko: "Ops Sentinel | 인프라 이상 상태를 기록하고 확인하는 운영 모니터링 API",
      en: "Ops Sentinel | Infrastructure Incident Monitoring API",
    },
    summary: {
      ko: "서버 자원 상태에 이상이 생기면 담당자가 사건과 조치 이력을 확인할 수 있도록 만든 가상 인프라 개인 실습입니다.\n가상 인프라 지표를 감시하다 이상을 감지하면 사건을 만들고 조치를 기록하는 API입니다. 판단은 규칙 엔진이 하고 LLM은 사후 설명만 맡깁니다. H2 단일 JVM·AI mock 무지연·pool10에서 같은 리소스에 동시 요청 150건씩 3회를 보냈을 때 500이 360건 나던 구조를 고쳐 **450건 전부 201**로 바꿨습니다. 실제 OpenAI·PostgreSQL 운영 부하 검증은 아닙니다.",
      en: "An individual simulated infrastructure lab that records incidents and actions when server resource metrics become abnormal.\nAn API that watches virtual infrastructure metrics, opens an incident when it detects an anomaly, and records the response. A rule engine makes the decisions and the LLM only explains afterwards. In an H2 single-JVM test with zero-delay mock AI and pool 10, under 3 rounds of 150 concurrent requests on the same resource, 360 requests used to fail with 500; after the fix **all 450 returned 201**. Real OpenAI and production PostgreSQL load were not measured.",
    },
    brief: {
      what: { ko: "인프라 지표 이상을 감지해 사건을 만들고 조치를 기록하는 백엔드 API, SKALA 4기 백엔드 최종 실습(개인)", en: "A backend API that detects metric anomalies, opens incidents and records responses; SKALA Cohort 4 backend final lab (individual)" },
      pain: { ko: "H2 단일 JVM·AI mock 무지연·pool10, 같은 리소스에 동시 요청이 몰리면 500이 대량 발생(150건 x 3회 중 500 360건, p95 30.11초)", en: "H2 single JVM, zero-delay mock AI, pool 10: concurrent requests on the same resource produced a flood of 500s (360 of 450 across 3 rounds of 150, p95 30.11 s)" },
      solution: { ko: "외부 AI 호출을 비관적 락을 쥔 트랜잭션 밖으로 빼 커밋 뒤 비동기로 실행", en: "Moved the external AI call out of the transaction holding a pessimistic lock, running it asynchronously after commit" },
      how: { ko: "커넥션 풀을 60에서 10으로 되돌린 조건에서 다시 측정해 \"풀 증설은 증상 완화\"라는 가설을 검증", en: "Re-measured with the connection pool set back from 60 to 10 to test the hypothesis that a bigger pool only eases the symptom" },
      effect: { ko: "수정 후 450건 전부 201, p95 0.17초, 감사 기록 450/450", en: "After the fix all 450 returned 201, p95 0.17 s, and 450/450 audit records" },
    },
    context: {
      ko: "SKALA 4기 백엔드 최종 실습 개인 과제(2026.08.08 22:38 - 08.09 07:20)\n판단은 규칙 엔진, LLM은 사후 설명만 맡긴다는 설계 원칙에서 출발\n2026-09-28 동시성 결함 재측정(H2 단일 JVM, AI mock 무지연, pool10), 개인 저장소 PR #48 11/25 병합. 실제 OpenAI·PostgreSQL 부하는 미측정. README 지연 주입 조건은 별도(500 372건, p95 30.19→0.11초)",
      en: "SKALA Cohort 4 backend final lab, individual (Aug 8, 22:38 to Aug 9, 07:20, 2026)\nStarted from the design principle that a rule engine decides and the LLM only explains afterwards\nRe-measured Sep 28 (H2 single JVM, zero-delay AI mock, pool 10); personal-repository PR #48 merged Nov 25. Real OpenAI and production PostgreSQL load were not measured. README delay-injection test is separate (372 HTTP 500s, p95 30.19→0.11 s)",
    },
    story: {
      problem: {
        ko: "같은 리소스에 동시 요청 150건씩 3회를 보내면 201 36건, 409 54건, **500 360건**\np95 응답 시간 30.11초",
        en: "Sending 3 rounds of 150 concurrent requests to the same resource returned 201 for 36, 409 for 54 and **500 for 360**\np95 response time was 30.11 s",
      },
      insight: {
        ko: "외부 AI 호출이 비관적 락을 쥔 트랜잭션 안에 있어, 호출이 끝날 때까지 락과 커넥션이 묶여 있었음\n풀을 늘리면 증상은 줄어도 구조는 그대로라는 가설",
        en: "The external AI call sat inside a transaction holding a pessimistic lock, so the lock and the connection stayed held until the call returned\nHypothesis: a bigger pool eases the symptom but leaves the structure unchanged",
      },
      solution: {
        ko: "AI 호출을 트랜잭션 커밋 뒤 비동기로 분리\n풀을 60에서 10으로 되돌린 같은 조건에서 다시 측정해 **450건 전부 201**, p95 0.17초 확인\n테스트를 46개에서 56개로 늘려 전부 통과",
        en: "Split the AI call out to run asynchronously after the transaction commits\nRe-measured under the same conditions with the pool set back from 60 to 10: **all 450 returned 201**, p95 0.17 s\nGrew the test suite from 46 to 56, all passing",
      },
    },
    team: {
      ko: "개인 과제",
      en: "Individual assignment",
    },
    role: {
      ko: "개인 과제 | 주제 선정, PRD와 설계 원칙, 검증 방식 설계, 제출 판단, 결함 재측정과 수정 방향 결정",
      en: "Individual | Topic, PRD and design principles, verification design, submission call, defect re-measurement and fix direction",
    },
    tags: {
      ko: ["동시성", "트랜잭션", "재측정", "백엔드"],
      en: ["Concurrency", "Transactions", "Re-measurement", "Backend"],
    },
    highlights: {
      ko: [
        "같은 리소스 동시 요청 150건 x 3회에서 500 360건을 **450건 전부 201**로 바꿈(p95 30.11초에서 0.17초)",
        "원인을 비관적 락을 쥔 트랜잭션 안의 외부 AI 호출로 좁히고 커밋 뒤 비동기 실행으로 분리",
        "풀을 60에서 10으로 되돌린 조건에서 다시 측정해 \"풀 증설은 증상 완화\"라는 가설을 검증",
        "감사 기록 450/450, 테스트 46/46에서 56/56, 라인 커버리지 80.0%와 브랜치 77.3%(JaCoCo)",
      ],
      en: [
        "Turned 360 failures (500) into **all 450 returning 201** across 3 rounds of 150 concurrent requests (p95 from 30.11 s to 0.17 s)",
        "Narrowed the cause to an external AI call inside a transaction holding a pessimistic lock, and moved it to run asynchronously after commit",
        "Re-measured with the pool set back from 60 to 10 to test the hypothesis that a bigger pool only eases the symptom",
        "450/450 audit records; tests from 46/46 to 56/56; line coverage 80.0% and branch coverage 77.3% (JaCoCo)",
      ],
    },
    proof: {
      ko: [
        "수정 전후를 같은 동시 요청 조건(150건 x 3회, 풀 10)에서 비교",
        "공개 저장소의 새 README에서 제출 당시의 감사 기록 주장이 사실이 아니었음을 스스로 정정",
      ],
      en: [
        "Compared before and after under the same load (3 rounds of 150 concurrent requests, pool size 10)",
        "The new README in the public repository corrects, on its own, an audit-log claim made at submission time that was not true",
      ],
    },
    metrics: [
      {
        value: "450/450",
        label: {
          ko: "H2·AI mock·pool10, 수정 후 201 응답(수정 전 500 360건)",
          en: "H2, zero-delay AI mock, pool 10: HTTP 201 after fix (360 HTTP 500 before)",
        },
      },
      {
        value: { ko: "0.17초", en: "0.17 s" },
        label: {
          ko: "동일 H2·AI mock 조건 수정 후 p95(수정 전 30.11초)",
          en: "p95 after fix in the same H2/mock-AI test (30.11 s before)",
        },
      },
      {
        value: "56/56",
        label: {
          ko: "테스트 통과, 라인 커버리지 80.0%",
          en: "Tests passing, line coverage 80.0%",
        },
      },
    ],
    sections: [],
    artifacts: {
      ko: ["공개 저장소 README", "수정 전후 동시 요청 실측 기록"],
      en: ["Public repository README", "Before-and-after concurrency measurements"],
    },
    interviewQuestions: {
      ko: [
        "500이 쏟아질 때 풀을 늘리지 않고 트랜잭션 구조를 의심한 이유는 무엇인가요?",
        "외부 AI 호출을 커밋 뒤 비동기로 빼면 어떤 일관성 문제가 생길 수 있고, 어떻게 다뤘나요?",
        "풀을 60에서 10으로 되돌려 다시 잰 것은 무엇을 확인하려던 실험인가요?",
      ],
      en: [
        "When 500s flooded in, why did you suspect the transaction structure instead of growing the pool?",
        "What consistency issues can moving the AI call after commit introduce, and how did you handle them?",
        "What were you checking by setting the pool back from 60 to 10 and measuring again?",
      ],
    },
    links: {
      github: "https://github.com/jang961111-hash/ops-sentinel",
    },
  },
  {
    slug: "rerun",
    featured: false,
    status: "completed",
    sortDate: "2026-09-15",
    stack: ["Next.js", "TypeScript", "zod", "Playwright", "Vercel"],
    // 공개 저장소 docs/evidence/screens의 실제 화면, 아래쪽 꼬리말 줄은 잘라 냄(11/30).
    heroImage: "/projects/rerun/pipeline.webp",
    screenshots: [
      {
        src: "/projects/rerun/pipeline.webp",
        alt: {
          ko: "업무를 한 문장으로 정의하면 4단계 워크플로우와 감사 로그가 만들어지는 첫 화면",
          en: "Defining a task in one sentence produces a four-step workflow and an audit log",
        },
      },
      {
        src: "/projects/rerun/failure-diagnosis.webp",
        alt: {
          ko: "추출 단계 실패와 AI 진단, 수정안 제안(데모의 지원자 정보는 모두 가상)",
          en: "A failed extraction step with AI diagnosis and a proposed fix (all applicant data in the demo is fictional)",
        },
      },
      {
        src: "/projects/rerun/approval-gate.webp",
        alt: {
          ko: "사람 승인 게이트: 승인해야만 수정안이 적용되고 실패 단계만 다시 실행(데모 데이터는 가상)",
          en: "Human approval gate: the fix applies only after approval, and only the failed step reruns (demo data is fictional)",
        },
      },
    ],
    period: {
      ko: "2026.09(재측정 2026.09.28)",
      en: "Sep 2026 (re-measured Sep 28, 2026)",
    },
    category: {
      ko: "원티드 AI Championship 2026 / 과제 제출작",
      en: "Wanted AI Championship 2026 / Submitted entry",
    },
    title: {
      ko: "RE:RUN | 중단된 업무 자동화의 복구를 돕는 데모",
      en: "RE:RUN | Demo for Recovering Interrupted Workflows",
    },
    summary: {
      ko: "실무자가 만든 업무 자동화가 중간에 멈췄을 때 원인을 안내하고 확인을 받은 뒤 실패한 단계만 다시 실행하도록 설계한 데모입니다.\n자연어로 정의한 업무 자동화가 예외 입력에서 깨지면 AI가 진단과 수정안을 내고, 사람이 승인하면 실패한 단계만 다시 돌리는 데모입니다. 나중에 \"정말 스스로 고치는가\"를 사전에 정한 25회로 다시 측정해 보니 **힌트가 있으면 18/25(72%), 힌트를 빼면 0/25**였고, 이 한계를 README에 적었습니다.",
      en: "A demo that explains failures in workflow automation and re-runs only the failed step after a person approves.\nA demo in which, when a workflow defined in natural language breaks on an unexpected input, AI proposes a diagnosis and a fix, and after a person approves, only the failed step is rerun. Re-measuring \"does it really fix itself\" over 25 pre-registered runs gave **18/25 (72%) with a hint and 0/25 without one**, and I wrote that limit into the README.",
    },
    brief: {
      what: { ko: "업무 자동화가 예외 입력에서 깨질 때 진단, 승인, 부분 재실행으로 복구하는 데모, 원티드 AI Championship 2026 과제 제출작", en: "A demo that recovers a broken workflow through diagnosis, approval and partial rerun; an entry submitted to Wanted AI Championship 2026" },
      pain: { ko: "비개발 실무자가 만든 자동화가 예외 입력에서 조용히 깨짐", en: "Automations built by non-developer staff break silently on unexpected inputs" },
      solution: { ko: "입력 형식 검사(계약 검증) 실패, 진단, 승인 게이트, 부분 재실행으로 이어지는 복구 흐름", en: "A recovery flow of contract-check failure, diagnosis, approval gate and partial rerun" },
      how: { ko: "6원칙과 수용 기준을 먼저 정하고, 제출 뒤 n=25를 사전에 정해 힌트 유무로 자가수정을 다시 측정", en: "Set six principles and acceptance criteria first; after submission, pre-registered n=25 and re-measured self-repair with and without a hint" },
      effect: { ko: "힌트 있음 18/25(72%), 힌트 없음 0/25(0%). 여러 상황에 통하는 자가진단이 아니라 단일 시나리오 데모라는 한계를 README에 기록", en: "18/25 (72%) with a hint, 0/25 (0%) without. Recorded in the README that it is a single-scenario demo, not general self-diagnosis" },
    },
    context: {
      ko: "원티드 AI Championship 2026 출품용으로 만든 데모(대회 최종 제출 과제 1,392개)\n과제 제출자로 확인되어 AI Builder 인증 뱃지 부여 대상(제출자 전원에게 주는 뱃지)\n2026-09-28에 \"정말 스스로 고치는가\"를 다시 측정",
      en: "A demo built as an entry for Wanted AI Championship 2026 (1,392 final submissions)\nConfirmed as a submitter and eligible for the AI Builder badge (given to every submitter)\nRe-measured \"does it really fix itself\" on Sep 28, 2026",
    },
    story: {
      problem: {
        ko: "자연어로 만든 업무 자동화가 예외 입력을 만나면 에러 없이 결과가 틀어짐\n비개발 실무자는 어디서 깨졌는지 알기 어려움",
        en: "A workflow built in natural language goes wrong without an error when it meets an unexpected input\nNon-developer staff can hardly tell where it broke",
      },
      insight: {
        ko: "처음부터 다시 돌리지 말고 깨진 단계만 다시 돌리면 됨\n다만 AI가 고친 안을 바로 적용하지 않고 사람 승인을 거쳐야 함",
        en: "Rerun only the broken step instead of the whole flow\nBut do not apply the AI's fix directly; route it through human approval",
      },
      solution: {
        ko: "계약 검증 실패를 잡아 진단과 수정안을 내고, 승인 게이트를 통과하면 실패 단계만 재실행\n제출 뒤 n=25를 사전에 정해 다시 측정해 보니 힌트 있음 18/25, **힌트 없음 0/25**\n여러 상황에 통하는 자가진단이 아니라 힌트에 기대는 단일 시나리오 데모라고 README에 적음",
        en: "Catch the contract-check failure, propose a diagnosis and fix, and rerun only the failed step once it passes the approval gate\nAfter submission, pre-registered n=25 and re-measured: 18/25 with a hint, **0/25 without**\nWrote in the README that it is a single-scenario demo that leans on the hint, not general self-diagnosis",
      },
    },
    role: {
      ko: "개인 | 출품작 결정, 6원칙과 수용 기준 설계, 접수와 배포와 영상, 제출 뒤 재측정(결과를 보기 전에 25회로 정해 둠)",
      en: "Solo | Choosing the entry, six principles and acceptance criteria, submission, deployment and video, post-submission re-measurement (n=25 pre-registered)",
    },
    team: {
      ko: "개인 출품",
      en: "Solo entry",
    },
    tags: {
      ko: ["워크플로 자동화", "사람 승인", "재측정", "한계 기록"],
      en: ["Workflow automation", "Human approval", "Re-measurement", "Stating limits"],
    },
    highlights: {
      ko: [
        "계약 검증 실패, 진단, 승인 게이트, 부분 재실행으로 이어지는 복구 흐름을 수용 기준부터 정의",
        "제출 뒤 \"정말 스스로 고치는가\"를 n=25 사전등록으로 다시 측정: 힌트 있음 **18/25(72%)**, 힌트 없음 **0/25**",
        "결과를 근거로 여러 상황에 통하는 자가진단이 아니라 단일 시나리오 데모라는 한계를 README에 기록",
        "원티드 AI Championship 2026 과제 제출(최종 제출 1,392개), 결과는 과제 제출자 인증",
      ],
      en: [
        "Defined the recovery flow (contract-check failure, diagnosis, approval gate, partial rerun) starting from acceptance criteria",
        "After submission, re-measured \"does it really fix itself\" with n=25 pre-registered: **18/25 (72%)** with a hint, **0/25** without",
        "Based on that result, recorded in the README that it is a single-scenario demo, not general self-diagnosis",
        "Submitted to Wanted AI Championship 2026 (1,392 final submissions); recognized as a submitter",
      ],
    },
    proof: {
      ko: [
        "72%를 말할 때는 힌트를 빼면 0%라는 결과를 항상 같이 적음",
        "측정 횟수를 결과를 보기 전에 정해 둠(n=25 사전등록)",
      ],
      en: [
        "Whenever I cite 72%, I state alongside it that the rate drops to 0% without the hint",
        "Fixed the number of runs before seeing any result (n=25 pre-registered)",
      ],
    },
    metrics: [
      {
        value: "18/25",
        label: {
          ko: "수정 방향 힌트가 있을 때 자가수정(72%)",
          en: "Self-repair with a fix-direction hint (72%)",
        },
      },
      {
        value: "0/25",
        label: {
          ko: "힌트를 뺐을 때 자가수정(0%)",
          en: "Self-repair without the hint (0%)",
        },
      },
    ],
    sections: [],
    artifacts: {
      ko: ["공개 저장소 README", "n=25 재측정 기록"],
      en: ["Public repository README", "n=25 re-measurement record"],
    },
    interviewQuestions: {
      ko: [
        "힌트를 빼자 0/25가 나왔는데, 이 데모가 실제로 증명하는 것은 무엇인가요?",
        "AI가 낸 수정안을 바로 적용하지 않고 승인 게이트를 둔 이유는 무엇인가요?",
        "측정 횟수를 미리 정해 둔 이유는 무엇인가요?",
      ],
      en: [
        "Without the hint the result was 0/25; what does this demo actually prove?",
        "Why put an approval gate in front of the AI's fix instead of applying it directly?",
        "Why fix the number of runs in advance?",
      ],
    },
    links: {
      github: "https://github.com/jang961111-hash/rerun-self-healing-workflow",
    },
  },
  {
    slug: "ax-first-step",
    featured: false,
    status: "completed",
    sortDate: "2026-09-22",
    stack: ["Python", "LangChain", "Gradio", "Pydantic", "Render"],
    // 공개 데모(ax-first-step.onrender.com) 첫 화면, 2026.11.30 캡처. 병헌 님 결정으로 화면 그대로 사용.
    cardImage: "/projects/ax-first-step/landing.webp",
    screenshots: [
      {
        src: "/projects/ax-first-step/landing.webp",
        alt: {
          ko: "데모 첫 화면(2026.11.30 캡처). 화면에 적힌 대로 SKALA 교육생이 학습 목적으로 만든 교육용 가상 데모이며 SK AX의 공식 서비스나 내부 교육자료가 아님",
          en: "Demo landing screen (captured Nov 30, 2026). As stated on the screen, this is a mock demo built by a SKALA trainee for learning, not an official SK AX service or internal training material",
        },
      },
    ],
    period: {
      ko: "2026.09(재측정 2026.09.28)",
      en: "Sep 2026 (re-measured Sep 28, 2026)",
    },
    category: {
      ko: "개인 시제품 / 신입사원 교육 복습 도우미",
      en: "Personal prototype / Onboarding-training review assistant",
    },
    title: {
      ko: "AX 첫걸음 | 신입사원 교육자료 복습 문제 생성 서비스",
      en: "AX First Step | Review Questions for New Employee Training",
    },
    summary: {
      ko: "신입사원이 사내 교육자료를 기반으로 근거가 포함된 복습 문제를 풀 수 있도록 만든 개인 시제품입니다.\n교육 자료를 넣으면 근거가 붙은 복습 문제를 만들고, 근거가 없으면 답을 유보하는 개인 시제품입니다. 생성된 문제의 정답이 **두 번째 보기에 62.5%** 몰린 것을 재서 섞은 뒤 최대 29.2%로 낮췄고, 수치가 좋아졌지만 다른 사례를 악화시킨 수정은 되돌렸습니다.",
      en: "An individual prototype helping new employees practice with questions grounded in their training materials.\nA personal prototype that turns training material into review questions with cited sources, and withholds an answer when there is no source. I measured that **62.5% of answers landed on the second option**, shuffled them down to at most 29.2%, and reverted a fix whose number improved but which made other cases worse.",
    },
    brief: {
      what: { ko: "교육 자료로 근거가 붙은 복습 문제를 만드는 개인 시제품(SKALA LangChain 과제와 같은 주제, 과제 제출물과는 별개)", en: "A personal prototype that builds grounded review questions from training material (same topic as a SKALA LangChain assignment, separate from the submitted assignment)" },
      pain: { ko: "생성된 문제의 정답이 한 위치에 몰려 있어 풀지 않고도 맞힐 수 있는 상태", en: "Generated answers clustered in one position, so questions could be guessed without being solved" },
      solution: { ko: "보기 셔플과 근거 인용, 근거가 없으면 답을 유보하는 검증 게이트", en: "Option shuffling, source citation, and a verification gate that withholds answers without a source" },
      how: { ko: "셔플 전 원출력 72문항의 정답 위치를 세고 셔플 후 다시 측정, 채점 뒤 답을 바꿀 수 있는 취약점은 아무것도 검사하지 않아 늘 통과하던 회귀 테스트를 찾아 잠금", en: "Counted answer positions across 72 raw questions before shuffling and measured again after; for a flaw that let answers change after grading, found a regression test that checked nothing and always passed, and locked it down" },
      effect: { ko: "한 위치 최대 62.5%에서 29.2%로, 세 문항이 같은 위치인 세트 13/24에서 0/24로. 단위 테스트 60개 통과, 커버리지 83%", en: "Largest single position from 62.5% to 29.2%; sets with all three answers in the same position from 13/24 to 0/24. 60 unit tests passing, 83% coverage" },
    },
    context: {
      ko: "SKALA LangChain 과제(생성형 AI 사용 금지, 노트북 제출)와는 별개로 같은 주제로 만든 개인 시제품\n2026-09-28에 생성 품질과 편향을 다시 측정",
      en: "A personal prototype on the same topic as a SKALA LangChain assignment (generative AI banned, notebook submission), kept separate from that assignment\nRe-measured generation quality and bias on Sep 28, 2026",
    },
    story: {
      problem: {
        ko: "셔플 전 원출력 72문항 중 45문항(62.5%)의 정답이 두 번째 보기\n세 문항 세트 24개 중 13개는 세 정답이 모두 같은 위치",
        en: "Before shuffling, 45 of 72 raw questions (62.5%) had the answer in the second option\nIn 13 of 24 three-question sets, all three answers were in the same position",
      },
      insight: {
        ko: "문제가 근거를 잘 달아도 정답 위치가 치우치면 복습 효과가 사라짐\n개선 수치가 나와도 다른 사례가 나빠졌는지 같이 봐야 함",
        en: "Even with good citations, a skewed answer position defeats the purpose of review\nWhen a number improves, also check whether other cases got worse",
      },
      solution: {
        ko: "보기를 섞어 한 위치 최대 **29.2%**, 같은 위치 세트 **0/24**로 낮춤\n모순 사례에서 상충을 알린 비율이 임시 수정으로 4/10에서 10/10이 됐지만 다른 사례를 악화시켜 되돌림\n채점 뒤 답을 바꿀 수 있던 취약점을 찾고, 아무것도 검사하지 않아 늘 통과하던 회귀 테스트를 고쳐 잠금",
        en: "Shuffled the options: largest single position down to **29.2%**, same-position sets down to **0/24**\nA temporary fix raised the conflict-notice rate on contradictory cases from 4/10 to 10/10, but it made other cases worse, so I reverted it\nFound a flaw that let answers change after grading, and fixed a regression test that checked nothing and always passed to lock it",
      },
    },
    team: {
      ko: "개인 시제품",
      en: "Personal prototype",
    },
    role: {
      ko: "개인 | 요구사항, 검증 게이트 설계 결정, 검수, 배포 판단, 생성 품질 재측정",
      en: "Individual | Requirements, verification-gate design decisions, review, deployment call, generation-quality re-measurement",
    },
    tags: {
      ko: ["생성 품질 평가", "편향 측정", "근거 인용", "회귀 테스트"],
      en: ["Generation quality", "Bias measurement", "Source citation", "Regression tests"],
    },
    highlights: {
      ko: [
        "정답 위치 편향을 재서 셔플로 바로잡음: 한 위치 최대 **62.5%에서 29.2%**, 같은 위치 세트 13/24에서 0/24",
        "생성 24/24 schema 통과, 24/24 모두 근거 인용 포함",
        "상충 고지 4/10에서 10/10이 나온 수정을 다른 사례가 나빠져 되돌림",
        "채점 뒤 답 변경 취약점을 막고 아무것도 검사하지 않아 늘 통과하던 회귀 테스트를 바로잡음, 단위 테스트 60개 통과와 커버리지 83%",
      ],
      en: [
        "Measured the answer-position bias and fixed it with shuffling: largest position from **62.5% to 29.2%**, same-position sets from 13/24 to 0/24",
        "24/24 generations passed the schema; all 24 included a source citation",
        "Reverted a fix that raised conflict notices from 4/10 to 10/10 because other cases got worse",
        "Closed a flaw that allowed answers to change after grading and fixed a regression test that checked nothing and always passed; 60 unit tests passing with 83% coverage",
      ],
    },
    proof: {
      ko: [
        "좋아진 숫자 하나보다 다른 사례의 악화를 먼저 보고 수정을 되돌림",
        "통과하던 테스트가 실제로 무엇을 검사하는지 다시 확인",
      ],
      en: [
        "Reverted a fix after seeing other cases get worse, rather than keeping one better number",
        "Re-checked what a passing test actually tested",
      ],
    },
    metrics: [
      {
        value: "29.2%",
        label: {
          ko: "셔플 후 한 위치 최대 정답 비율(셔플 전 62.5%)",
          en: "Largest single answer position after shuffling (62.5% before)",
        },
      },
      {
        value: "24/24",
        label: {
          ko: "생성 결과 schema 통과",
          en: "Generations passing the schema",
        },
      },
      {
        value: { ko: "60개", en: "60" },
        label: {
          ko: "단위 테스트 통과, 커버리지 83%",
          en: "Unit tests passing, 83% coverage",
        },
      },
    ],
    sections: [],
    artifacts: {
      ko: ["공개 저장소 README", "생성 품질과 편향 재측정 기록"],
      en: ["Public repository README", "Generation-quality and bias re-measurement record"],
    },
    interviewQuestions: {
      ko: [
        "정답 위치 편향은 어떻게 알아챘고, 셔플 뒤 29.2%는 충분하다고 보나요?",
        "4/10에서 10/10이 된 수정을 되돌린 기준은 무엇이었나요?",
        "늘 통과하던 회귀 테스트는 어떤 모습이었고 어떻게 고쳤나요?",
      ],
      en: [
        "How did you notice the answer-position bias, and is 29.2% after shuffling good enough?",
        "What was your criterion for reverting the fix that went from 4/10 to 10/10?",
        "What did the always-passing regression test look like, and how did you fix it?",
      ],
    },
    links: {
      github: "https://github.com/jang961111-hash/ax-first-step",
    },
  },
  {
    slug: "skala-toxicity",
    featured: false,
    status: "completed",
    sortDate: "2026-10-02",
    stack: ["RandomForest", "scikit-learn"],
    // 앞선 1조 팀 분석 단계에서 본인이 만든 EDA 그림(작업 폴더 outputs/eda, 11/30).
    cardImage: "/projects/skala-toxicity/row-order.webp",
    screenshots: [
      {
        src: "/projects/skala-toxicity/row-order.webp",
        alt: {
          ko: "분할 함정의 근거: CSV 행 순서가 분자량 순(왼쪽)이라 섞지 않고 나누면 구간마다 분포가 달라짐(앞선 팀 분석 단계의 그림)",
          en: "Evidence for the split trap: CSV rows are ordered by molecular weight (left), so an unshuffled split gives each block a different distribution (from the earlier team analysis)",
        },
      },
    ],
    period: {
      ko: "2026.10.02",
      en: "Oct 2, 2026",
    },
    category: {
      ko: "SKALA 4기 데이터분석 및 AIOps – 데이터분석 Mini Project / 2일차 개인 경연",
      en: "SKALA Cohort 4 Data Analysis & AIOps – Data Analysis Mini Project / Day 2 individual competition",
    },
    title: {
      ko: "신약 후보 독성 예측 | 분자 데이터 분류 경연",
      en: "Drug Candidate Toxicity Prediction | Molecular Data Classification Competition",
    },
    summary: {
      ko: "신약 후보의 분자 구조 데이터를 이용해 독성 여부를 분류하는 하루 개인 데이터분석 경연입니다.\n분자 구조로 독성 여부를 예측하는 하루 경연에서 5번 제출로 F1을 0.8220에서 **0.8456**으로 올려 119명 중 17위를 했습니다. 공개 원본과 겹친 학습 데이터 6,965/8,349건(83.4%), 테스트 781/927건(84.2%)을 확인했지만, 공지와 스스로 정한 원칙에 따라 정답 조회는 쓰지 않았습니다.",
      en: "A one-day individual data analysis competition classifying molecular structures by toxicity.\nIn a one-day competition predicting toxicity from molecular structure, I raised F1 from 0.8220 to **0.8456** over five submissions and placed 17th of 119. I confirmed that 6,965 of 8,349 training examples (83.4%) and 781 of 927 test examples (84.2%) overlapped a public source, but following the notice and my own rule I did not look up answers.",
    },
    brief: {
      what: { ko: "분자 구조 데이터로 독성 여부를 분류하는 하루 개인 경연(SKALA 4기, 119명)", en: "A one-day individual competition classifying toxicity from molecular-structure data (SKALA Cohort 4, 119 participants)" },
      pain: { ko: "CSV가 분자량 순으로 정렬돼 있어 섞지 않고 나누면 검증 점수가 왜곡됨(F1 0.817에서 0.750, 앞선 1조 팀 분석에서 확인)", en: "The CSV was sorted by molecular weight, so splitting without shuffling distorted validation (F1 0.817 vs 0.750); found earlier in my team's analysis" },
      solution: { ko: "RandomForest 기준에서 특성 확장과 여러 모델 섞기, 판정 기준 0.40, 분할 seed 평균, 파생변수로 단계별 개선", en: "Step-by-step improvement from a RandomForest baseline: feature expansion and blending, a 0.40 decision threshold, split-seed averaging, and a derived feature" },
      how: { ko: "제출마다 바꾼 것을 리더보드로 확인하고, 친유성과 염기성 질소를 곱한 파생변수 추가", en: "Checked each submission's change on the leaderboard, adding a derived feature that multiplies lipophilicity by basic nitrogen" },
      effect: { ko: "최고 F1 0.8456, 119명 중 17위, 2반 5위, 2위 점수와 0.0041 차이", en: "Best F1 0.8456, 17th of 119, 5th in class 2, 0.0041 behind the second-place score" },
    },
    context: {
      ko: "2026.10.02 SKALA 4기 데이터분석 미니 프로젝트 2일차 하루 경연, 점수는 개인 제출\n경연 공지와 스스로 정한 원칙에 따라 외부 정답 조회는 쓰지 않기로 함",
      en: "A one-day competition on Oct 2, 2026 (SKALA Cohort 4 data analysis mini project, day 2); scores were individual submissions\nFollowing the competition notice and my own rule, I did not use external answer lookups",
    },
    story: {
      problem: {
        ko: "CSV가 분자량 순이라 섞지 않고 나누면 F1이 0.817에서 0.750으로 떨어지는 함정(앞선 1조 팀 분석에서 확인)\n검증 점수를 믿으려면 분할부터 다시 봐야 했음",
        en: "Because the CSV was sorted by molecular weight, splitting without shuffling dropped F1 from 0.817 to 0.750 (found earlier in my team's analysis)\nTo trust validation scores, the split itself had to be fixed first",
      },
      insight: {
        ko: "공개 원본 중첩: 학습 6,965/8,349(83.4%), 테스트 781/927(84.2%)\n점수를 쉽게 올릴 길이 있어도 공지와 원칙에 맞지 않으면 쓰지 않는다는 판단",
        en: "Confirmed that public-source overlap of 6,965/8,349 training examples (83.4%) and 781/927 test examples (84.2%)\nDecided that an easy way to raise the score is off the table if it conflicts with the notice and my rule",
      },
      solution: {
        ko: "RandomForest 기준(0.8220)에서 특성 확장과 여러 모델 섞기, 판정 기준 0.40, 분할 seed 평균 순으로 개선\n친유성과 염기성 질소를 곱한 파생변수로 4차 제출 **0.8456**\n제출 5회: 0.8220, 0.8410, 0.8422, 0.8456, 0.8447",
        en: "Improved from a RandomForest baseline (0.8220) through feature expansion and blending, a 0.40 threshold, and split-seed averaging\nA derived feature multiplying lipophilicity by basic nitrogen gave **0.8456** on the 4th submission\nFive submissions: 0.8220, 0.8410, 0.8422, 0.8456, 0.8447",
      },
    },
    team: {
      ko: "개인 제출 경연",
      en: "Individual-submission competition",
    },
    role: {
      ko: "개인 경연 | 분할 검증, 특성 설계, 판정 기준 조정, 제출 판단",
      en: "Individual | Split validation, feature design, threshold tuning, submission decisions",
    },
    tags: {
      ko: ["분류 모델", "검증 설계", "데이터 윤리", "경연"],
      en: ["Classification", "Validation design", "Data ethics", "Competition"],
    },
    highlights: {
      ko: [
        "5번 제출로 F1을 0.8220에서 **0.8456**으로 올려 119명 중 17위, 2반 5위",
        "앞선 1조 팀 분석에서 찾은 분할 함정(CSV가 분자량 순이라 섞지 않으면 F1이 0.817에서 0.750으로 떨어짐)을 개인 경연 검증에도 적용",
        "친유성과 염기성 질소를 곱한 파생변수로 최고점 갱신",
        "공개 원본 중첩 테스트 781/927건(84.2%), 학습 6,965/8,349건(83.4%) 확인; 공지·원칙에 따라 정답 조회 미사용",
      ],
      en: [
        "Raised F1 from 0.8220 to **0.8456** over five submissions: 17th of 119 (5th in class\u00a02)",
        "Applied a split trap found earlier in my team's analysis (the CSV was sorted by molecular weight, so an unshuffled split dropped F1 from 0.817 to 0.750) to this competition's validation",
        "Set the best score with a derived feature multiplying lipophilicity by basic nitrogen",
        "Confirmed public-source overlap: test 781/927 (84.2%) and train 6,965/8,349 (83.4%); did not look up answers",
      ],
    },
    metrics: [
      {
        value: "0.8456",
        label: {
          ko: "최고 F1(첫 제출 0.8220)",
          en: "Best F1 (first submission 0.8220)",
        },
      },
      {
        value: "17/119",
        label: {
          ko: "전체 순위(2반 5위)",
          en: "Overall rank (5th in class 2)",
        },
      },
      {
        value: "84.2%",
        label: {
          ko: "공개 원본과 겹친 테스트 데이터(781/927건, 정답 조회 미사용)",
          en: "Public-source overlap in the test set (781/927, not used to look up answers)",
        },
      },
    ],
    sections: [],
    artifacts: {
      ko: ["리더보드 제출 기록 5회", "경연 진행 기록"],
      en: ["Five leaderboard submissions", "Competition progress log"],
    },
    interviewQuestions: {
      ko: [
        "분자량 순 정렬이 검증 점수를 어떻게 왜곡했고 어떻게 알아챘나요?",
        "공개 원본에서 정답을 찾을 수 있었는데 쓰지 않은 이유는 무엇인가요?",
        "판정 기준을 0.40으로 낮춘 근거는 무엇인가요?",
      ],
      en: [
        "How did the molecular-weight ordering distort validation, and how did you notice?",
        "You could have found answers in the public source; why didn't you use it?",
        "What justified lowering the decision threshold to 0.40?",
      ],
    },
    links: {},
  },
  {
    slug: "skala-aiops",
    featured: false,
    status: "completed",
    sortDate: "2026-10-07",
    stack: ["FastAPI", "MLflow"],
    // 개인 서브노트의 실제 캡처와 그림(AIOps_1006/evidence, 11/30). 그림은 같은 날 14:26의 v7에서 v8 전환 장면.
    heroImage: "/projects/skala-aiops/version-switch.webp",
    screenshots: [
      {
        src: "/projects/skala-aiops/version-switch.webp",
        alt: {
          ko: "수정 뒤 확인: 재학습 승격 직후 캐시를 비우고, 서버 재시작 없이 예측 응답의 버전이 바뀜. 로그 13:57 줄이 본문의 v6에서 v7 전환이고, 캡처는 이어진 14:26의 v7에서 v8 전환",
          en: "After the fix: the cache is cleared right after promotion and the response version changes without a restart. The 13:57 log line is the v6-to-v7 switch in the text; the capture shows the following v7-to-v8 switch at 14:26",
        },
      },
      {
        src: "/projects/skala-aiops/t3-cache-sequence.webp",
        alt: {
          ko: "원인과 수정: 수정 전에는 승격 뒤에도 서빙 캐시가 이전 모델로 응답, 수정 후에는 승격 때 캐시를 비워 다음 요청에서 새 버전 로드",
          en: "Cause and fix: before, the serving cache kept answering with the old model after promotion; after, the cache is cleared on promotion so the next request loads the new version",
        },
      },
    ],
    period: {
      ko: "2026.10.06–08 수업 · 10.10 제출",
      en: "Oct 6–8, 2026 course · submitted Oct 10",
    },
    category: {
      ko: "SKALA 4기 모델 서빙 및 AIOps 구성 / 개인·조별 과제",
      en: "SKALA Cohort 4 Model Serving and AIOps Configuration / Individual & team assignment",
    },
    title: {
      ko: "AI 모델 운영 실습 | 새 모델이 실제 예측에 적용되는지 검증",
      en: "AI Model Operations Lab | Verifying Actual Model Updates",
    },
    summary: {
      ko: "새 모델을 운영 환경으로 바꾸었을 때 실제 예측 결과에서도 새 버전이 반영되는지 확인한 모델 운영 실습입니다.\n재학습 뒤 로그에는 v2 승격이 찍혔는데 예측 응답은 v1 그대로이고 에러도 없던 조용한 실패를 재현했습니다. 원인인 서빙 캐시를 고친 뒤 **서버 재시작 없이 production-v6에서 v7로** 응답이 바뀌는 것을 확인했고, 승격 확인 기준을 로그가 아니라 예측 응답의 버전으로 바꿨습니다.",
      en: "A model operations lab checking whether a newly promoted model version is actually reflected in prediction responses.\nI reproduced a silent failure in which, after retraining, the log said v2 was promoted while prediction responses stayed on v1, with no error. After fixing the serving cache behind it, I confirmed responses moved **from production-v6 to v7 without a server restart**, and changed the promotion check from the log to the version in the prediction response.",
    },
    brief: {
      what: { ko: "모델 서빙과 재학습, 승격 흐름을 직접 돌린 AIOps 개인 서브노트(58쪽)와 5명 조별 과제 MotiSense", en: "An individual AIOps lab notebook (58 pages) running serving, retraining and promotion, plus MotiSense, a five-person team project" },
      pain: { ko: "로그에는 승격이 남는데 /predict 응답은 이전 버전 그대로, 에러 없음", en: "The log recorded a promotion while /predict kept answering with the old version, with no error" },
      solution: { ko: "승격 때 서빙 캐시를 비우고 응답에 실제 버전을 표시", en: "Clear the serving cache on promotion and show the actual version in responses" },
      how: { ko: "템플릿 범위 밖 수정이라 수업 지침을 먼저 확인한 뒤 적용하고, 서버 재시작 없이 응답 버전이 바뀌는지 확인", en: "Since the change went beyond the template, checked the course guidance first, then applied it and confirmed the response version changed without a restart" },
      effect: { ko: "production-v6에서 production-v7로 응답 전환 확인, 승격 확인 기준을 응답 버전으로 재정의", en: "Confirmed responses switched from production-v6 to production-v7, and redefined the promotion check around the response version" },
    },
    context: {
      ko: "SKALA 4기 모델 서빙 및 AIOps 구성(10/6–8 임성열/류홍걸), 개인 과제(10/10 서브노트 58쪽 제출)와 광주 2반 조별 과제 MotiSense(5명)\n개인 과제는 서빙, 재학습, 승격, 드리프트 판정을 직접 돌리며 기록",
      en: "An individual assignment (58-page notebook submitted Oct 10) and MotiSense, a five-person team project, in the SKALA Cohort 4 Model Serving and AIOps Configuration course (Oct 6–8)\nThe individual assignment recorded serving, retraining, promotion and drift checks run by hand",
    },
    story: {
      problem: {
        ko: "재학습으로 v2가 승격됐다고 로그에 남았는데 예측 응답은 v1과 같음\n에러가 없어 로그만 보면 성공처럼 보이는 조용한 실패",
        en: "The log said v2 was promoted after retraining, but prediction responses matched v1\nWith no error, it looked like success if you only read the log",
      },
      insight: {
        ko: "원인은 승격 때 서빙 캐시를 비우지 않은 것\n\"로그에 승격\"과 \"서빙이 실제로 바뀜\"은 다른 사실",
        en: "The cause was that the serving cache was not cleared on promotion\n\"Promoted in the log\" and \"serving actually changed\" are different facts",
      },
      solution: {
        ko: "캐시 초기화와 실제 버전 표시를 넣고, 서버 재시작 없이 **production-v6에서 v7로** 응답이 바뀌는 것을 확인(2026.10.07)\n승격 확인 기준을 로그가 아니라 예측 응답의 버전으로 변경\n템플릿 범위 밖 수정이라 수업 지침을 먼저 확인한 뒤 적용",
        en: "Added a cache reset and an actual-version field, and confirmed responses moved **from production-v6 to v7** without a server restart (Oct 7, 2026)\nChanged the promotion check from the log to the version in the prediction response\nSince the change went beyond the template, checked the course guidance before applying it",
      },
    },
    team: {
      ko: "개인 과제, 조별 과제 5명",
      en: "Individual assignment; five-person team project",
    },
    role: {
      ko: "개인 과제 전체 | 조별 과제 MotiSense에서는 기획 초안, 강의 정리, 교수 데모 수집(실험 코드와 결과 분석은 팀원 몫)",
      en: "All of the individual assignment | In the MotiSense team project: planning draft, lecture notes and collecting the professor's demos (experiment code and analysis were teammates' work)",
    },
    tags: {
      ko: ["모델 서빙", "MLOps", "조용한 실패", "운영 확인 기준"],
      en: ["Model serving", "MLOps", "Silent failure", "Operational checks"],
    },
    highlights: {
      ko: [
        "로그에는 승격, 응답은 그대로였던 조용한 실패를 재현하고 원인을 승격 때 비우지 않은 서빙 캐시로 좁힘",
        "서버 재시작 없이 **production-v6에서 v7로** 응답 전환 확인, 승격 판단은 응답 버전 기준",
        "개인 과제에서 품질 게이트 통과 RMSE 2.03(기준 모델 3.88) 기록, 서브노트 58쪽 제출",
        "조별 과제 MotiSense(5명) 팀 결과: 고장 탐지율(Recall)이 기본 모델 A 0에서 재보정만 한 B 0.80, 재학습과 재보정을 함께 한 C 0.84, 오경보는 B 1.2건과 C 3.8건",
      ],
      en: [
        "Reproduced a silent failure (promoted in the log, unchanged in responses) and narrowed it to a serving cache not cleared on promotion",
        "Confirmed responses moved **from production-v6 to v7** without a server restart, and changed the promotion check to the response version",
        "Recorded a quality-gate pass at RMSE 2.03 (baseline 3.88) in the individual assignment; submitted a 58-page notebook",
        "MotiSense team result (five people): Recall 0 for A, 0.80 for B (recalibration only), 0.84 for C (retraining and recalibration); false alarms 1.2 for B and 3.8 for C",
      ],
    },
    metrics: [
      {
        value: "v6 → v7",
        label: {
          ko: "서버 재시작 없이 바뀐 응답 버전",
          en: "Response version changed without a server restart",
        },
      },
      {
        value: "2.03",
        label: {
          ko: "품질 게이트 통과 RMSE(기준 모델 3.88)",
          en: "Quality-gate RMSE (baseline 3.88)",
        },
      },
      {
        value: { ko: "58쪽", en: "58 pages" },
        label: {
          ko: "개인 서브노트 제출 분량",
          en: "Individual notebook submitted",
        },
      },
    ],
    sections: [],
    artifacts: {
      ko: ["AIOps 개인 서브노트(58쪽)", "MLflow 실행 기록"],
      en: ["AIOps individual notebook (58 pages)", "MLflow run records"],
    },
    interviewQuestions: {
      ko: [
        "에러가 없었는데 무엇을 보고 승격이 실제로 반영되지 않았다고 판단했나요?",
        "승격 확인 기준을 로그에서 응답 버전으로 바꾸면 운영에서 무엇이 달라지나요?",
        "MotiSense에서 본인이 맡은 몫과 팀원이 맡은 몫은 어떻게 나뉘었나요?",
      ],
      en: [
        "With no error, what told you the promotion had not actually taken effect?",
        "What changes in operations when the promotion check moves from the log to the response version?",
        "In MotiSense, how was your share of the work split from your teammates'?",
      ],
    },
    links: {},
  },
  {
    slug: "skala-copyright-rag",
    featured: false,
    status: "completed",
    sortDate: "2026-09-30",
    stack: ["RAG", "RAGAS", "OpenAI API", "Google Colab"],
    period: {
      ko: "2026.09.28–30 수업·09.30 제출",
      en: "Sep 28–30, 2026 course; submitted Sep 30",
    },
    category: {
      ko: "SKALA 4기 RAG Pipeline 설계 및 구축 / 저작권 RAG 종합실습",
      en: "SKALA Cohort 4 RAG Pipeline Design and Implementation / Copyright RAG Lab",
    },
    title: {
      ko: "저작권 판례 안내 | 생활 속 저작권 질문의 근거 검색 실습",
      en: "Copyright Case Guidance | Evidence Search for Everyday Copyright Questions",
    },
    summary: {
      ko: "법률 용어가 낯선 사람이 저작권 상황을 일상 언어로 묻더라도 관련 판례와 답변 근거를 찾도록 돕는 개인 실습입니다.\n법을 모르는 사람이 평소 말로 물어도 맞는 판례를 찾는지, 정답지를 직접 만들어 측정하고 원인을 하나씩 바꿔 가며 확인한 개인 RAG 실습입니다. 같은 12문항 기준 **Hit@3 0.42에서 0.75**, Faithfulness 0.784에서 0.909로 올랐고, 같은 문항으로 고치고 다시 잰 값이라는 한계를 함께 적었습니다.",
      en: "An individual exercise helping people unfamiliar with legal terminology find relevant cases and evidence using everyday-language copyright questions.\nAn individual RAG lab checking whether a person with no legal background, asking in everyday words, still gets the right precedent, using an answer key I built and changing one cause at a time. On the same 12 questions, **Hit@3 rose from 0.42 to 0.75** and Faithfulness from 0.784 to 0.909, and I noted that these were re-measured on the same questions I tuned against.",
    },
    brief: {
      what: { ko: "저작권 판례를 평소 말로 묻는 질문에 맞게 찾아 답하는 RAG, SKALA 4기 개인 종합실습(Colab 노트북 71셀)", en: "A RAG that finds copyright precedents for questions asked in everyday words; SKALA Cohort 4 individual capstone lab (71-cell Colab notebook)" },
      pain: { ko: "법률 용어를 모르는 사람의 질문이 판례 표현과 달라 맞는 문서를 못 찾음", en: "Questions from people without legal vocabulary differ from the wording of precedents, so the right documents are missed" },
      solution: { ko: "직접 만든 정답지로 검색과 생성을 따로 측정하고, 한 번에 하나씩 바꾸는 실험 순서", en: "Measure retrieval and generation separately against my own answer key, changing one thing at a time" },
      how: { ko: "생성과 판정을 분리하고, 프롬프트 예시가 다른 문항을 오염시키는지 확인", en: "Separated generation from judging, and checked whether a prompt example contaminated other questions" },
      effect: { ko: "같은 12문항 기준 Hit@3 0.42에서 0.75, MRR@3 0.38에서 0.67, 질문당 토큰 2,149에서 6,167(약 2.9배)", en: "On the same 12 questions: Hit@3 0.42 to 0.75, MRR@3 0.38 to 0.67, tokens per question 2,149 to 6,167 (about 2.9x)" },
    },
    context: {
      ko: "SKALA 4기 RAG Pipeline 설계 및 구축(9/28–30 박병선) 개인 실습, 강사 배포 12문항과 본인 정답지, 2026.09.30 Colab 노트북 71셀 제출\n정답지를 직접 만들고, 원인을 한 번에 하나씩 바꾸는 순서로 진행",
      en: "SKALA Cohort 4 RAG Pipeline Design and Implementation (Sep 28–30), instructor-provided 12 questions and my answer key; submitted a 71-cell Colab notebook on Sep 30, 2026\nBuilt the answer key myself and changed one cause at a time",
    },
    story: {
      problem: {
        ko: "평소 말로 한 질문이 판례 표현과 달라 기준 모델 Hit@3 0.42\n1차에서 검수자가 12문항을 전부 통과시켜 재시도가 0회, 검수 단계가 장식이 됨",
        en: "Everyday questions differ from precedent wording, so the baseline Hit@3 was 0.42\nIn the first pass the reviewer passed all 12 questions with zero retries, so the review step was only decoration",
      },
      insight: {
        ko: "생성하는 쪽과 판정하는 쪽을 분리해야 검수가 실제로 걸러냄\n프롬프트 예시 하나(\"폰트 → 서체도안\")가 다른 문항의 답까지 끌고 감",
        en: "Review only filters when generation and judging are separated\nA single prompt example (\"font → typeface design\") pulled other questions' answers along with it",
      },
      solution: {
        ko: "판정을 분리하고 오염을 일으킨 예시를 제거\n모델이 맞고 내 정답지가 틀린 문항은 원문을 다시 읽어 인정하고 정정\n최종 설정에서 Hit@3 **0.75**, MRR@3 0.67, Faithfulness 0.909, 재시도 2회",
        en: "Separated judging and removed the contaminating example\nWhere the model was right and my answer key was wrong, re-read the source, admitted it and corrected the key\nFinal setup: Hit@3 **0.75**, MRR@3 0.67, Faithfulness 0.909, 2 retries",
      },
    },
    team: {
      ko: "개인 실습",
      en: "Individual lab",
    },
    role: {
      ko: "개인 실습 | 정답지 작성, 한 번에 하나씩 바꾸는 실험 순서, 생성과 판정 분리, 결과 검증",
      en: "Individual | Answer key, one-change-at-a-time experiment order, separating generation from judging, result verification",
    },
    tags: {
      ko: ["RAG 평가", "정답지 설계", "실험 설계", "검증"],
      en: ["RAG evaluation", "Answer-key design", "Experiment design", "Verification"],
    },
    highlights: {
      ko: [
        "같은 12문항 기준 **Hit@3 0.42에서 0.75**, MRR@3 0.38에서 0.67",
        "RAGAS Faithfulness(답이 찾은 문서에 근거하는 정도) 0.784에서 0.909, 근거성(0~2점) 1.58에서 1.83",
        "검수자가 12문항을 전부 통과시킨 1차 결과를 보고 생성과 판정을 분리",
        "모델이 맞고 내 정답지가 틀린 문항을 원문으로 다시 확인해 정정",
        "비용도 함께 기록: 질문당 토큰 2,149에서 6,167(약 2.9배)",
      ],
      en: [
        "On the same 12 questions, **Hit@3 from 0.42 to 0.75** and MRR@3 from 0.38 to 0.67",
        "RAGAS Faithfulness (how far answers rest on the retrieved documents) from 0.784 to 0.909; groundedness (0 to 2) from 1.58 to 1.83",
        "After the reviewer passed all 12 in the first run, separated generation from judging",
        "Re-checked the source and corrected my own answer key where the model was right",
        "Recorded the cost as well: tokens per question from 2,149 to 6,167 (about 2.9x)",
      ],
    },
    proof: {
      ko: [
        "같은 12문항으로 고치고 다시 잰 값이라, 새 문항으로 확인한 결과가 아니라는 점을 함께 적음",
        "점수 상승과 함께 토큰 비용 증가를 같이 기록",
      ],
      en: [
        "Noted that these numbers were re-measured on the same 12 questions used for tuning, not on fresh questions",
        "Recorded the rise in token cost next to the score gains",
      ],
    },
    metrics: [
      {
        value: "0.42 → 0.75",
        label: {
          ko: "Hit@3(같은 12문항, 기준 모델 대비)",
          en: "Hit@3 (same 12 questions, vs baseline)",
        },
      },
      {
        value: "0.909",
        label: {
          ko: "RAGAS Faithfulness(기준 모델 0.784)",
          en: "RAGAS Faithfulness (baseline 0.784)",
        },
      },
      {
        value: { ko: "약 2.9배", en: "~2.9x" },
        label: {
          ko: "질문당 토큰(2,149에서 6,167)",
          en: "Tokens per question (2,149 to 6,167)",
        },
      },
    ],
    sections: [
      {
        id: "before-after",
        title: {
          ko: "기준 모델과 최종 설정 비교",
          en: "Baseline vs. Final Setup",
        },
        body: {
          ko: "같은 12문항으로 고치고 다시 잰 값이라 처음 보는 문항에서의 성능은 아님\n좋아진 지표와 함께 늘어난 비용(토큰)도 같이 적음",
          en: "Re-measured on the same 12 questions I tuned against, so this is not performance on unseen questions\nThe added cost (tokens) is listed next to the gains",
        },
        table: {
          ko: {
            columns: ["지표", "기준 모델", "최종 설정"],
            rows: [
              ["Hit@3(꼭 나와야 할 판례가 상위 3개 안에)", "0.42", "0.75"],
              ["MRR@3(정답 판례의 순위)", "0.38", "0.67"],
              ["RAGAS Faithfulness", "0.784", "0.909"],
              ["근거성(0~2점)", "1.58", "1.83"],
              ["질문당 토큰", "2,149", "6,167(약 2.9배)"],
            ],
          },
          en: {
            columns: ["Metric", "Baseline", "Final setup"],
            rows: [
              ["Hit@3 (a must-have precedent in the top 3)", "0.42", "0.75"],
              ["MRR@3 (rank of the right precedent)", "0.38", "0.67"],
              ["RAGAS Faithfulness", "0.784", "0.909"],
              ["Groundedness (0 to 2)", "1.58", "1.83"],
              ["Tokens per question", "2,149", "6,167 (about 2.9x)"],
            ],
          },
        },
      },
    ],
    artifacts: {
      ko: ["개인 Colab 노트북(71셀)", "직접 만든 평가용 정답지"],
      en: ["Individual Colab notebook (71 cells)", "Self-built evaluation answer key"],
    },
    interviewQuestions: {
      ko: [
        "같은 12문항으로 고치고 다시 잰 수치를 얼마나 믿을 수 있나요?",
        "검수자가 12문항을 전부 통과시켰을 때 무엇이 문제라고 판단했나요?",
        "토큰이 약 2.9배 늘었는데 이 설정을 그대로 쓸 수 있다고 보나요?",
      ],
      en: [
        "How far can you trust numbers re-measured on the same 12 questions you tuned against?",
        "When the reviewer passed all 12 questions, what did you conclude was wrong?",
        "Tokens rose about 2.9x; would you keep this setup as is?",
      ],
    },
    links: {},
  },
];
