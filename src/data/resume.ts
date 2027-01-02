export const personal = {
  nameKo: '이재복',
  nameEn: 'Jaebok',
  role: 'Data Scientist',
  tagline: '데이터를 분석하는 것에서 끝나지 않고, 실제 서비스에서 활용되어 고객과 비즈니스에 가치를 만들어내는 데이터 사이언티스트 이재복입니다.',
  birth: '1998년생',
  military: '육군 병장 만기전역 · 2018.08 ~ 2020.03',
  location: '서울 관악구',
  phone: '010-6426-9707',
  email: 'j_be_@naver.com',
  portfolio: 'https://ds-portfolio-v2.vercel.app/',
  careerDoc: 'https://ds-workexperience-ver2-seven.vercel.app/',
};

export const education = {
  school: '안양대학교',
  major: '통계데이터사이언스학과',
  gpa: '3.85/4.5',
  timeline: [
    { period: '2017.03 ~ 2023.02', note: '졸업, 4년제 주간' },
    {
      period: '2021.03 ~ 2022.06',
      note: '통계학과 행정인턴, 전공 강의 조교 3학기, 통계 프로그램 라이선스 발급·갱신 관리',
    },
  ],
};

export const certificates = [
  { name: '빅데이터분석기사', detail: '한국데이터산업진흥원 · 2022.07' },
  { name: '데이터분석준전문가 ADsP', detail: '한국데이터산업진흥원 · 2021.09' },
  { name: '사회조사분석사 2급', detail: '한국산업인력공단 · 2022.06' },
  { name: '컴퓨터활용능력 1급', detail: '대한상공회의소 · 2021.03' },
];

export type Career = {
  company: string;
  period: string;
  role: string;
  bullets: string[];
};

export const careers: Career[] = [
  {
    company: '팬오션',
    period: '2026.11 ~ 현재',
    role: 'Data Scientist',
    bullets: [
      'RAG 챗봇 개발·운영, 검색 시간 p95 5.61초 → 1.31초',
      '선박 위치 데이터 레이크와 공선 현황 대시보드 구축',
    ],
  },
  {
    company: '이에이엔테크놀로지',
    period: '2024.10 ~ 2026.06',
    role: '리에이블 · 프로 · Data Scientist · 1년 9개월',
    bullets: [
      '건물 에너지 관리 시스템의 ML 서비스 다섯 개 개발·운영',
      '강화학습 냉난방 제어: 실내기 15대 자동 제어, 실외기 전력 사용량 15.1% 절감',
      '에너지 사용량 예측: R² 0.93, 건물 11곳 운영',
      '재실 예측: 건물 10곳의 HVAC·조명 자동제어에 연결',
      '이상 탐지: 센서 8,896개 감시, 단일 규칙 대비 오탐지 30~40% 감소',
      '에너지 챗봇: 비개발자가 SQL 없이 데이터를 조회하는 LangGraph SQL 에이전트 개발',
      'BentoML·MLflow·Docker·Airflow 기반 MLOps와 Grafana·Prometheus 모니터링 구축',
    ],
  },
  {
    company: '라임솔루션',
    period: '2023.05 ~ 2024.06',
    role: '공공SI사업 1본부 · 사원 · Data Analyst · 1년 2개월',
    bullets: [
      '저수지 수위 예측 서비스의 데이터 분석, 시계열 예측 모델, 실시간 예측 API 개발',
      '12시간 앞선 예측으로 주민 대피와 수문 조작 판단 지원',
      '최신 논문 분석과 PoC, Linux 서버 구축·운영, 기술 문서 작성',
    ],
  },
];

export type SkillCategory = { title: string; items: string[] };

export const skillCategories: SkillCategory[] = [
  { title: '프로그래밍, ML', items: ['Python', 'PyTorch', 'scikit-learn', 'XGBoost', 'Optuna'] },
  { title: 'LLM', items: ['LangGraph', 'LangChain', 'LangSmith', 'OpenAI API', 'pgvector'] },
  { title: '데이터', items: ['Pandas', 'NumPy', 'SciPy', 'SQL', 'PostgreSQL', 'Iceberg', 'Athena', 'Apache Spark'] },
  { title: 'MLOps, 백엔드', items: ['BentoML', 'MLflow', 'Apache Airflow', 'Docker', 'FastAPI'] },
  { title: '클라우드, 모니터링', items: ['AWS EC2·ECS', 'S3', 'CloudFormation', 'Grafana', 'Prometheus'] },
  { title: '화면, 협업', items: ['React', 'JavaScript', 'Git', 'Slack', 'Jira', 'Confluence'] },
];

export type Project = {
  name: string;
  subtitle: string;
  period: string;
  bullets: string[];
  highlight?: string;
};

export const projects: Project[] = [
  {
    name: 'DQN 기반 HVAC 자동 제어 시스템',
    subtitle: '이에이엔테크놀로지 · 기여도 100%',
    period: '2025.12 ~ 2026.06',
    bullets: [
      '강화학습 환경 설계부터 15분 주기 온라인 학습까지 구축',
      '적정 온도에 가까우면 점수를, 사람이 바꾸면 그 폭만큼 감점을 주는 보상 설계',
      '외기온도가 비슷한 날끼리 비교해 절감 효과 검증, 실내기 15대 운영',
    ],
    highlight: '실외기 전력 15.1% 절감, 하루 57.8 → 49.1 kWh',
  },
  {
    name: '건물 에너지 사용량 예측 서비스',
    subtitle: '이에이엔테크놀로지 · 기여도 70%',
    period: '2025.01 ~ 2025.07',
    bullets: [
      '딥러닝 모델 SegRNN을 1차 배포한 뒤 건물별 XGBoost로 전환',
      'Optuna와 시계열 교차검증으로 튜닝, MLflow로 건물별 설정 관리',
    ],
    highlight: 'R² 0.93, 건물 11곳 운영',
  },
  {
    name: '건물 재실 예측 서비스',
    subtitle: '이에이엔테크놀로지 · 기여도 70%',
    period: '2024.11 ~ 2025.04',
    bullets: [
      '전열은 HMM, 전등은 KMeans + 대기전력 기준값으로 나눠 재실 추론',
      'BentoML 추론 API를 개발해 HVAC·조명 자동제어에 연결',
    ],
    highlight: '건물 10곳 운영, API 응답 3~5초',
  },
  {
    name: '건물 에너지·IAQ 이상 탐지 서비스',
    subtitle: '이에이엔테크놀로지 · 기여도 70%',
    period: '2025.02 ~ 2025.03',
    bullets: [
      '두 기법이 모두 이상일 때만 알리는 Hampel·IQR 앙상블 설계',
      '급변, 멈춘 센서, 누적값 오류를 나눠 센서 8,896개 감시',
    ],
    highlight: '단일 규칙 대비 오탐지 30~40% 감소',
  },
  {
    name: 'LLM 기반 건물 에너지 분석 챗봇',
    subtitle: '이에이엔테크놀로지 · 기여도 40%',
    period: '2025.07 ~ 2025.10',
    bullets: [
      'LangGraph SQL 에이전트와 솔루션 요약 에이전트, FastAPI 개발',
      '조회·예측·웹 검색 도구 3종을 질문에 맞게 고르는 Tool Calling 구현',
    ],
    highlight: '비개발자가 SQL 없이 집계·비교 분석',
  },
  {
    name: '사내 자료 찾기 RAG 챗봇',
    subtitle: '팬오션 · 기여도 100%',
    period: '2026.11 ~ 현재',
    bullets: [
      'pgvector 의미 검색과 단어 검색을 합친 하이브리드 검색 구현',
      '서버가 확인한 출처 링크만 답변에 붙이는 구조 설계',
    ],
    highlight: '검색 시간 p95 5.61초 → 1.31초',
  },
  {
    name: '선박 위치 데이터 레이크',
    subtitle: '팬오션 · 기여도 100%',
    period: '2026.12 ~ 현재',
    bullets: [
      '다섯 가지 방식을 비교해 S3·Iceberg·Athena 구조 선택',
      '매일 최근 14일을 다시 합치는 자동 갱신과 실패 알림 구축',
    ],
    highlight: '613GB → 16.6GB, 2.6억 행을 SQL로 조회',
  },
  {
    name: '공선 현황 대시보드',
    subtitle: '팬오션 · 기여도 100%',
    period: '2026.12 ~ 현재',
    bullets: [
      '앞으로 6주 안에 싣는 곳에 도착할 공선을 세계 지도로 표시',
      '직전 3개월 평균과 비교하고 지난 1년을 재생하는 화면 개발',
    ],
    highlight: '화면 숫자 10,890개가 원본과 모두 일치',
  },
  {
    name: '저수지 수위 예측 서비스',
    subtitle: '라임솔루션 · 기여도 40%',
    period: '2023.07 ~ 2024.01',
    bullets: [
      '강우와 수위 사이 1~2시간 지연을 찾아 시계열 피처로 설계',
      'AutoML과 DLinear 두 모델, FastAPI 실시간 예측 API 개발',
    ],
    highlight: '12시간 앞선 수위 예측',
  },
];

export type Activity = {
  name: string;
  period: string;
  org?: string;
  bullets: string[];
  result?: string;
  award?: boolean;
  tags?: string[];
};

export const activities: Activity[] = [
  {
    name: '데이콘 기업 성공 확률 예측',
    period: '2025.04 ~ 2025.05',
    org: '기업 재무·조직·투자 정보를 활용해 성공 확률을 예측하는 회귀 모델 개발',
    bullets: [
      '범위형 기업가치 데이터를 중앙값으로 변환하는 전처리 로직 설계',
      '직원 수·매출·투자금 기반 파생변수 6개 생성',
      '결측치를 설립연도·인수여부·상장여부 기준 그룹 평균으로 대체',
      'Feature Importance 분석으로 저중요 변수 제거 후 5-Fold CV + GridSearch 최적화',
    ],
    result: '🥇 1위 수상 · 592명 참가 · MAE 0.20265',
    award: true,
    tags: ['Python', 'RandomForest', 'scikit-learn', 'pandas', 'matplotlib'],
  },
  {
    name: '데이콘 대출 등급 분류 예측',
    period: '2024.01 ~ 2024.02',
    org: '고객 금융 데이터를 분석해 대출 등급을 예측하는 분류 모델 개발',
    bullets: [
      '카이제곱 검정·ANOVA 기반 변수 유의성 평가 후 저중요 변수 제거',
      'Stratified 5-Fold CV로 클래스 비율을 유지하며 모델 안정성 평가',
      '학습 곡선 분석으로 과적합 여부 진단 후 하이퍼파라미터 튜닝',
    ],
    result: '784명 중 7위 · Macro F1 0.94728',
    tags: ['Python', 'RandomForest', 'scikit-learn', 'pandas'],
  },
  {
    name: '데이콘 서울시 평균 기온 예측',
    period: '2023.12 ~ 2024.01',
    org: '장기 기상 시계열 데이터를 활용해 서울시 평균 기온을 예측하는 모델 개발',
    bullets: [
      '히트맵·산점도 행렬 및 VIF 기반 다중공선성 진단으로 저효과 변수 제거',
      'Prophet으로 독립변수의 미래값을 예측한 뒤 XGBoost 입력으로 활용하는 하이브리드 파이프라인 설계',
    ],
    result: '624명 중 4위 · MAE 2.55572',
    tags: ['Python', 'Prophet', 'XGBoost', 'scikit-learn', 'pandas'],
  },
  {
    name: '데이콘 학습 플랫폼 구독 갱신 예측',
    period: '2023.11 ~ 2023.12',
    org: '학습 플랫폼 이용자 행동·속성 데이터를 분석해 구독 갱신 여부를 예측하는 분류 모델 개발',
    bullets: [
      '클래스별 분포 분석 및 Box Plot 기반 이상치 탐지',
      '범주형 변수에 Target Encoding 적용, PyTorch 기반 MLP 모델 설계 및 학습',
    ],
    result: '🥇 1위 수상 · 380명 참가 · Macro F1 0.52642',
    award: true,
    tags: ['Python', 'PyTorch', 'scikit-learn', 'pandas'],
  },
  {
    name: '데이터 분석 청년인재 양성사업',
    period: '2022.05 ~ 2022.08',
    org: 'NIA · 행정안전부, 통계 이론과 Python, SQL, QGIS 520시간 수료',
    bullets: ['자동 분리수거 쓰레기통 개발과 최적 입지 선정 프로젝트 참여'],
    tags: ['Python', 'SQL', 'QGIS', 'ResNet', 'TSP'],
  },
  {
    name: '교내 통계경진대회 회귀분석',
    period: '2021.10 ~ 2021.12',
    org: '유튜브 구독자 수에 영향을 주는 변수를 찾는 회귀분석',
    bullets: [
      '계통 추출로 유튜브 채널 표본 278개 수집',
      'SPSS·Minitab으로 다중공선성 진단, Best Subset Selection으로 변수 선택',
      'Shorts 여부가 구독자 수에 주는 양의 영향을 회귀계수 검정으로 확인',
    ],
    result: '🥇 최우수상 · 회귀분석 부문 1위',
    award: true,
    tags: ['SPSS', 'Minitab'],
  },
];

export const howIWork: TraitItem[] = [
  { label: '문제부터 정의합니다', text: '모델을 고르기 전에 서비스 목적과 운영 환경을 먼저 확인합니다.' },
  { label: '비교해서 고릅니다', text: '정확도뿐 아니라 재학습 비용과 추론 속도까지 따져 모델을 정합니다.' },
  { label: '빠르게 검증합니다', text: '먼저 운영할 수 있는 서비스를 만들고, 실제 데이터로 확인합니다.' },
  { label: '운영하며 개선합니다', text: '모니터링 지표와 오류 사례를 보며 모델을 계속 고쳐 갑니다.' },
];

export type TraitItem = { label: string; text: string };

export type AboutMeSection =
  | { id: 'intro'; title: string; blocks: TraitItem[] }
  | {
      id: 'strengths';
      title: string;
      strengths: TraitItem[];
      weaknesses: TraitItem[];
    };

export const aboutMeSections: AboutMeSection[] = [
  {
    id: 'intro',
    title: '자기소개',
    blocks: [
      {
        label: '데이터로 현실의 문제를 푸는 일을 하고 싶었습니다',
        text: '2014년 IBM Watson이 빅데이터로 백혈병 환자의 치료를 도운 사례를 보고, 데이터가 현실의 문제를 해결할 수 있다는 데 매력을 느꼈습니다. 통계데이터사이언스를 전공하며 통계와 머신러닝의 기초를 쌓았고, NIA 데이터 분석 청년인재 양성사업에서 Python과 SQL을 익혔습니다. 데이콘 대회에서는 기업 성공 확률 예측과 구독 갱신 예측에서 1위를 하며 전처리부터 모델 설계, 성능 검증까지 전 과정을 경험했습니다.',
      },
      {
        label: '첫 직장에서 분석이 현장에 쓰이는 것을 배웠습니다',
        text: '라임솔루션에서는 공공 데이터로 저수지 수위를 12시간 앞서 예측하는 서비스를 개발했습니다. 강우와 수위 사이에 1~2시간의 지연이 있다는 것을 찾아 시계열 모델에 반영하고, 실시간 예측 API를 만들었습니다. 주민 대피와 수문 조작 판단을 돕는 일이었기에, 데이터 분석은 정확도를 높이는 데서 끝나지 않고 현장에 도움이 되어야 한다는 것을 배웠습니다.',
      },
      {
        label: '건물 에너지 ML 서비스 다섯 개를 개발하고 운영했습니다',
        text: '이에이엔테크놀로지에서는 건물 에너지 관리 시스템의 ML 서비스를 맡아 데이터 전처리부터 모델 설계, API 개발, 배포와 모니터링까지 경험했습니다. 에너지 사용량 예측은 딥러닝 모델을 먼저 배포했다가 정확도와 재학습 비용을 함께 따져 건물별 XGBoost로 바꿨습니다. R² 0.93의 성능으로 건물 11곳에서 운영했습니다. 재실 예측은 전열과 전등의 전력 성격이 달라 모델을 둘로 나눠 설계했고, 건물 10곳의 냉난방과 조명 자동제어에 연결했습니다. 이상 탐지는 두 기법이 모두 이상일 때만 알리도록 바꿔 단일 규칙 대비 오탐지를 30~40% 줄였습니다. LangGraph 기반 SQL 에이전트도 개발해 비개발자가 자연어로 데이터를 조회할 수 있게 했습니다.',
      },
      {
        label: '기대에 못 미친 첫 결과에서 원인을 찾았습니다',
        text: '가장 몰입한 일은 혼자 개발한 강화학습 냉난방 제어입니다. 실무에서 처음 다루는 기술이라 논문과 공식 문서로 익혔고, 시뮬레이션에서 학습한 모델을 현장에 적용했습니다. 그러나 첫 결과는 기대에 못 미쳤습니다. 저는 모델보다 제가 정한 보상이 현장의 목표를 담지 못한 것이 원인이라고 판단했습니다. 적정 온도에 가까울수록 높은 점수를 주고, 사람이 설정을 바꾸면 그 폭만큼 감점하도록 보상을 고쳤습니다. 설정온도 선택지도 7단계에서 5단계로 줄이며 실험을 되풀이했습니다. 그 결과 실내기 15대를 자동으로 제어하면서 실외기 전력 사용량을 15.1% 줄였습니다.',
      },
      {
        label: '문제를 먼저 이해하고, 운영하면서 고쳐 갑니다',
        text: '이 경험들을 통해 새로운 모델을 적용하는 것보다 문제를 이해하는 것이, 모델을 만드는 것보다 운영하면서 고쳐 가는 것이 더 큰 가치를 만든다는 것을 배웠습니다. 지금은 팬오션에서 사내 챗봇과 데이터 레이크를 만들며 같은 방식으로 일하고 있습니다. 앞으로도 현장의 문제를 정확히 정의하고, 실제 서비스의 성과로 이어지는 AI를 만드는 데이터 사이언티스트로 일하겠습니다.',
      },
    ],
  },
  {
    id: 'strengths',
    title: '성격의 장단점',
    strengths: [
      {
        label: '협업과 커뮤니케이션',
        text: '주변에서 "의사소통이 부드럽다"는 말을 자주 듣습니다. 다양한 직군과 함께 일하는 만큼 원활한 소통을 중요하게 여기기 때문입니다. AI 서비스를 개발할 때도 기획, 운영, 개발 담당자와 꾸준히 이야기하며 요구사항을 조율하고, 이를 모델과 시스템 설계에 반영했습니다. 들어온 요구사항은 빠르게 반영해 서비스 품질과 운영 안정성을 높이는 데 기여했습니다.',
      },
      {
        label: '끈질긴 문제 해결',
        text: '원인을 찾을 때까지 놓지 않습니다. 이상 탐지 서비스에서는 정상 변동에도 경보가 자주 울렸습니다. 통계 기법 하나로 판정하는 것이 원인이라고 보고, 두 기법이 모두 이상일 때만 알리도록 바꿔 단일 규칙 대비 오탐지를 30~40% 줄였습니다. 냉난방 제어도 보상을 고치고 실험하기를 되풀이해 실외기 전력 사용량을 15.1% 줄였습니다.',
      },
    ],
    weaknesses: [
      {
        label: '완성도에 대한 욕심',
        text: '재실 예측 서비스를 개발할 때 기능에 문제가 없는 코드를 더 나은 구조로 리팩토링하느라 예상보다 많은 시간을 썼습니다. 이 일을 통해 처음부터 완벽하게 만드는 것보다 빠르게 검증하고 고쳐 가는 것이 중요하다는 점을 배웠습니다. 지금은 먼저 운영할 수 있는 서비스를 만들고, 운영 데이터를 보며 성능과 품질을 높이는 순서로 일합니다.',
      },
    ],
  },
];

export const navSections = [
  { id: 'home', label: 'Home' },
  { id: 'profile', label: 'Profile' },
  { id: 'career', label: 'Career' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'activities', label: 'Activities' },
  { id: 'about', label: 'About Me' },
] as const;
