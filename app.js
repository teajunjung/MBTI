// Dynamic Nature Background Constants
const defaultWelcomeBg = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200";
const loadingBg = "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=1200";

function setNatureBg(url) {
    const bgElem = document.getElementById("bg-nature");
    if (bgElem) {
        bgElem.style.backgroundImage = `url('${url}')`;
    }
}

// MBTI Test Question Dataset (15 Questions with Nature Backgrounds)
// Option A maps to E, S, T, J | Option B maps to I, N, F, P
const questions = [
    {
        id: 1,
        dimension: "EI",
        text: "주말에 오롯이 나만의 자유 시간이 생겼을 때 나의 행동은?",
        optionA: "밀려있던 약속을 잡고 친구들과 함께 밖에서 시간을 보낸다.",
        optionB: "집에서 영화나 유튜브를 보며 혼자 조용히 에너지를 충전한다.",
        bgImage: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200" // 울창한 숲
    },
    {
        id: 2,
        dimension: "EI",
        text: "새로운 소모임이나 낯선 모임에 참석했을 때 나는?",
        optionA: "어색함을 풀기 위해 먼저 다가가 가벼운 대화를 건넨다.",
        optionB: "상대방이 먼저 말을 걸어올 때까지 조용히 자리를 지킨다.",
        bgImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200" // 아침 산맥
    },
    {
        id: 3,
        dimension: "EI",
        text: "기분이 아주 우울하고 스트레스가 극에 달했을 때 나는?",
        optionA: "친구들을 만나 맛있는 음식을 먹고 수다를 떨며 풀어버린다.",
        optionB: "누구와도 연락을 끊고 방에서 홀로 시간을 보내며 생각을 정리한다.",
        bgImage: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=1200" // 별빛 밤하늘
    },
    {
        id: 4,
        dimension: "SN",
        text: "소설을 읽거나 영화를 감상할 때 내가 더 몰입하는 부분은?",
        optionA: "스토리의 팩트, 시각적 묘사, 그리고 인물 간의 실제 행동",
        optionB: "인물의 깊은 내면 심리, 숨겨진 암시와 결말 이후의 상상",
        bgImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200" // 신비로운 호수
    },
    {
        id: 5,
        dimension: "SN",
        text: "친구가 \"내일 날씨 엄청 맑대!\"라고 이야기할 때 나의 머릿속 생각은?",
        optionA: "\"내일 이불 빨래 널기 좋은 날씨네. 세탁기 돌려야겠다.\"",
        optionB: "\"날씨도 좋은데 내일은 갑자기 어딘가로 훌쩍 떠나볼까?\"",
        bgImage: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=1200" // 맑은 하늘
    },
    {
        id: 6,
        dimension: "SN",
        text: "새로운 요리를 해보려고 인터넷 레시피를 열었을 때 나는?",
        optionA: "정해진 계량(g, 스푼)과 타이머 시간을 정확하게 지켜가며 만든다.",
        optionB: "눈대중으로 대충 감을 잡고 취향껏 재료를 넣어가며 내 식으로 요리한다.",
        bgImage: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1200" // 아침 정원
    },
    {
        id: 7,
        dimension: "TF",
        text: "친구가 \"나 너무 우울해서 기분 전환하려고 화분 샀어...\"라고 했을 때 나의 반응은?",
        optionA: "\"무슨 화분 샀어? 키우기 편한 종이야? 사진 보여줘!\"",
        optionB: "\"우울해? ㅠㅠ 무슨 일 있어? 마음은 좀 괜찮아진 거야?\"",
        bgImage: "https://images.unsplash.com/photo-1486572788966-cfd3df1f5b42?q=80&w=1200" // 촉촉한 잎사귀
    },
    {
        id: 8,
        dimension: "TF",
        text: "친구가 오랫동안 준비한 시험에서 떨어져서 눈물을 흘릴 때 나는?",
        optionA: "어떤 과목이 아쉬웠는지 물어보고 현실적인 다음 합격 전략을 논한다.",
        optionB: "말없이 곁에서 슬픔을 같이 느껴주고 토닥이며 따뜻하게 공감한다.",
        bgImage: "https://images.unsplash.com/photo-1437419764061-2473afe69fc2?q=80&w=1200" // 비오는 창가
    },
    {
        id: 9,
        dimension: "TF",
        text: "회사나 학교에서 진행한 내 결과물에 대해 누군가 피드백을 주었을 때 나는?",
        optionA: "피드백 내용의 타당성과 객관적인 보완점에 집중해서 분석한다.",
        optionB: "피드백을 하는 사람의 말투나 나를 지적하는 상황에 더 신경이 쓰이고 속상하다.",
        bgImage: "https://images.unsplash.com/photo-1472214222541-d510753a4907?q=80&w=1200" // 노을 들판
    },
    {
        id: 10,
        dimension: "JP",
        text: "가장 좋아하는 사람과 장기 여행을 계획할 때 나의 스타일은?",
        optionA: "일자별, 시간별 이동 동선, 예비 맛집까지 꼼꼼히 정리해서 공유한다.",
        optionB: "항공권과 꼭 가고 싶은 핫플 한두 곳만 정해놓고 상황에 맞게 즐긴다.",
        bgImage: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?q=80&w=1200" // 오로라 밤하늘
    },
    {
        id: 11,
        dimension: "JP",
        text: "마감 기한이 있는 프로젝트나 시험 공부를 해야 할 때 나는?",
        optionA: "계획표를 세워 매일 정해진 분량을 차근차근 나누어 완성한다.",
        optionB: "미루고 미루며 여유를 즐기다 마감 직전 초인적인 벼락치기를 집중한다.",
        bgImage: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1200" // 파도치는 바다
    },
    {
        id: 12,
        dimension: "JP",
        text: "내 방이나 공부/업무용 책상을 정리할 때 내 상태는?",
        optionA: "모든 물건이 정해진 위치에 완벽하게 정돈되어 있어야 마음이 편안하다.",
        optionB: "조금 어질러져 있는 편이지만, 내가 필요한 것은 어디 있는지 다 안다.",
        bgImage: "https://images.unsplash.com/photo-1482862549707-f63cb32c5fd9?q=80&w=1200" // 겨울 숲
    },
    {
        id: 13,
        dimension: "EI",
        text: "단체 모임에서 대화 주제가 내가 전혀 모르는 분야로 흘러갈 때 나의 반응은?",
        optionA: "적극적으로 질문을 하거나 리액션을 하며 대화의 흐름에 자연스럽게 낀다.",
        optionB: "리액션만 가볍게 하며 다른 아는 주제가 나올 때까지 조용히 듣는다.",
        bgImage: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1200" // 모래 사막
    },
    {
        id: 14,
        dimension: "SN",
        text: "길을 가다가 매우 독특하고 신기하게 생긴 건물을 보았을 때 나는?",
        optionA: "건물의 외부 디자인, 유리창 형태, 사용된 건축 자재 등에 흥미를 느낀다.",
        optionB: "누가 지었을지, 건물 안에서는 어떤 사람들이 일하고 있을지 상상해 본다.",
        bgImage: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200" // 붉은 협곡
    },
    {
        id: 15,
        dimension: "TF",
        text: "친구가 나에게 속상한 고민을 털어놓으며 눈물을 흘릴 때 내 머릿속에 가장 먼저 드는 생각은?",
        optionA: "무엇 때문에 친구가 이렇게 상처를 받고 눈물을 흘리게 되었는지 원인을 파악한다.",
        optionB: "마음이 너무 아프다... 어떻게 해야 친구의 기분을 달래주고 위로할 수 있을지 고민한다.",
        bgImage: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=1200" // 숲속 계곡물
    }
];

// Comprehensive 16 MBTI Descriptions Dataset with unique nature backgrounds
const mbtiProfiles = {
    "ISTJ": {
        title: "소금형",
        nickname: "청렴결백한 공직자",
        emoji: "💼",
        tagline: "전통을 소중히 하며 맡은 임무를 성실하고 묵묵히 수행해 나갑니다.",
        traits: [
            "한 번 시작한 일은 끝까지 책임지고 완수하는 놀라운 끈기가 있습니다.",
            "매우 현실적이고 논리적이며 매사에 빈틈이 없고 체계적입니다.",
            "약속 시간과 규율을 엄격하게 지키며 신뢰성이 두텁습니다.",
            "갑작스러운 변화나 계획에 없는 돌발 상황을 다소 힘들어합니다."
        ],
        careers: ["공무원", "회계사", "금융 애널리스트", "프로젝트 매니저", "정보보안 전문가"],
        good: { type: "ESFP", desc: "자유로운 영혼의 연예인" },
        bad: { type: "ENFP", desc: "재기발랄한 활동가" },
        bgImage: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?q=80&w=1200" // 고요한 삼림
    },
    "ISFJ": {
        title: "권력형",
        nickname: "용감한 수호자",
        emoji: "🛡️",
        tagline: "주변 사람들을 조용하고 따뜻하게 챙겨주는 믿음직한 헌신가입니다.",
        traits: [
            "가족이나 친구, 동료들을 진심으로 사랑하고 소중히 보호합니다.",
            "조용하고 차분하지만 사람들과 관계를 맺고 조화를 이루는 데 능숙합니다.",
            "꼼꼼하고 디테일에 강해 보이지 않는 곳에서도 다른 이를 돕습니다.",
            "타인의 감정을 지나치게 의식해 거절하는 것을 힘들어하는 경향이 있습니다."
        ],
        careers: ["간호사/의사", "초등 교사", "사회복지사", "인사담당자", "비서/행정"],
        good: { type: "ESTP", desc: "모험을 즐기는 사업가" },
        bad: { type: "ENTP", desc: "뜨거운 논쟁을 즐기는 변론가" },
        bgImage: "https://images.unsplash.com/photo-1500627869374-13cd993b1115?q=80&w=1200" // 햇살 초원
    },
    "INFJ": {
        title: "예언자형",
        nickname: "선의의 옹호자",
        emoji: "🔮",
        tagline: "내면의 신념이 확고하며 다른 이들에게 긍정적인 가치를 제시하려 노력합니다.",
        traits: [
            "인간에 대한 성찰이 깊고 직관력이 매우 뛰어나 분위기를 잘 간파합니다.",
            "자신만의 이상향과 도덕적 가치관이 뚜렷하며 이를 삶에 실천합니다.",
            "타인에 대한 깊은 공감 능력이 있지만 본인의 속마음은 쉽게 보이지 않습니다.",
            "완벽주의적인 성향이 강해 감정적 피로와 번아웃에 취약합니다."
        ],
        careers: ["심리 상담사", "문학 작가", "커리어 코치", "디자이너", "인권 운동가"],
        good: { type: "ENFP", desc: "재기발랄한 활동가" },
        bad: { type: "ESTP", desc: "모험을 즐기는 사업가" },
        bgImage: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200" // 안개 낀 숲속 호수
    },
    "INTJ": {
        title: "과학자형",
        nickname: "용의주도한 전략가",
        emoji: "🎓",
        tagline: "모든 일에 나름의 논리적 설계를 바탕으로 체계적인 비전을 구축합니다.",
        traits: [
            "비판적인 분석력과 상상력을 결합해 복잡한 문제를 스마트하게 해결합니다.",
            "자신의 지적 능력에 자부심이 있으며 혼자서 일할 때 가장 큰 효율을 냅니다.",
            "비합리적이거나 감정적인 논쟁을 멀리하고 진실과 효율성을 쫓습니다.",
            "인간 관계에 있어서 때때로 다소 차갑거나 거만하게 보일 수 있습니다."
        ],
        careers: ["소프트웨어 아키텍트", "투자 분석가", "전략 기획자", "연구원", "시스템 분석가"],
        good: { type: "ENFP", desc: "재기발랄한 활동가" },
        bad: { type: "ESFP", desc: "자유로운 영혼의 연예인" },
        bgImage: "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?q=80&w=1200" // 거대한 산 바위
    },
    "ISTP": {
        title: "백과사전형",
        nickname: "만능 재주꾼",
        emoji: "🔧",
        tagline: "상황 변화에 유연하게 대처하며 도구나 기계를 사용해 문제를 풀어내는 걸 즐깁니다.",
        traits: [
            "말수가 적고 조용하지만 필요할 때 민첩하고 뛰어난 임기응변을 보여줍니다.",
            "객관적이고 이성적으로 사물을 바라보며 불필요한 감정 낭비를 싫어합니다.",
            "모험심과 자유를 갈망해 새로운 도전이나 취미에 쉽게 빠져듭니다.",
            "지나친 계획이나 간섭, 통제가 많은 환경을 매우 답답해합니다."
        ],
        careers: ["엔지니어", "시스템 분석가", "파일럿", "소방관/경찰관", "정밀 기술가"],
        good: { type: "ESTJ", desc: "엄격한 관리자" },
        bad: { type: "ENFJ", desc: "정의로운 사회운동가" },
        bgImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200" // 거친 돌산길
    },
    "ISFP": {
        title: "예술가형",
        nickname: "호기심 많은 예술가",
        emoji: "🎨",
        tagline: "조용하고 온화하며 삶의 매 순간순간 속의 아름다움을 찾아 만끽합니다.",
        traits: [
            "주변 상황과 타인의 마음에 세심하게 귀를 기울이며 논쟁을 피합니다.",
            "감수성이 풍부하고 시각, 청각 등 감각을 활용해 개성을 표현합니다.",
            "자유와 현재를 사랑하며 내키는 대로 즉흥적인 행동을 즐깁니다.",
            "장기적인 계획 수립이나 마감 시한을 맞추는 등의 체계를 힘들어합니다."
        ],
        careers: ["화가/조각가", "조경 디자이너", "음악가", "요리사", "동물 행동 교정사"],
        good: { type: "ENFJ", desc: "정의로운 사회운동가" },
        bad: { type: "ENTJ", desc: "대담한 통솔자" },
        bgImage: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?q=80&w=1200" // 꽃이 핀 들판
    },
    "INFP": {
        title: "잔다르크형",
        nickname: "열정적인 중재자",
        emoji: "🍀",
        tagline: "이상적이고 낭만적인 가치관을 품고 세상을 더 아름답게 만들고 싶어 합니다.",
        traits: [
            "공감 능력이 아주 뛰어나며 힘든 처지의 사람을 돕는 일에 솔선수범합니다.",
            "자신만의 깊은 도덕성이나 신념을 지키기 위해 우직한 열정을 발휘합니다.",
            "창의적인 생각과 글쓰기에 두각을 보이며 혼자만의 상상을 즐깁니다.",
            "타인의 거친 비판이나 갈등 상황에서 쉽게 상처받고 회피하려 합니다."
        ],
        careers: ["에세이 작가", "정신건강 상담사", "출판 기획자", "예술 치료사", "비영리재단 코디네이터"],
        good: { type: "ENTJ", desc: "대담한 통솔자" },
        bad: { type: "ESTJ", desc: "엄격한 관리자" },
        bgImage: "https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=1200" // 신비로운 푸른 숲속
    },
    "INTP": {
        title: "아이디어형",
        nickname: "논리적인 사색가",
        emoji: "🧪",
        tagline: "진리 탐구와 개념 이해에 몰두하며 세상의 숨겨진 원리를 분석합니다.",
        traits: [
            "논리적인 정합성과 팩트에 집착하며 복잡한 이론에 흥미를 느낍니다.",
            "호기심이 엄청나고 기발한 아이디어를 쉬지 않고 쏟아냅니다.",
            "지적이고 개방적인 사람들과 토론하고 깊이 있는 아이디어를 나누길 원합니다.",
            "아이디어를 내는 것은 사랑하지만 이를 실천하고 끝맺는 것을 귀찮아합니다."
        ],
        careers: ["학술 연구원", "수학자/물리학자", "게임 개발자", "보안 분석가", "전략 컨설턴트"],
        good: { type: "ENTJ", desc: "대담한 통솔자" },
        bad: { type: "ESFJ", desc: "사교적인 외교관" },
        bgImage: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?q=80&w=1200" // 은하수 밤하늘
    },
    "ESTP": {
        title: "수완좋은 활동가형",
        nickname: "모험을 즐기는 사업가",
        emoji: "⚡",
        tagline: "활력 넘치고 직관적이며 문제를 눈앞에서 즉각 해결하는 실천가입니다.",
        traits: [
            "위험을 두려워하지 않고 온몸으로 도전하며 다이내믹하게 문제를 해결합니다.",
            "재치 있는 입담과 활달한 성격으로 어떤 집단에서든 분위기를 리드합니다.",
            "추상적인 대화보다는 눈앞에 만져지는 팩트와 명확한 결과에 움직입니다.",
            "충동적이고 스릴을 즐겨 종종 돌이키기 힘든 선택을 내릴 때가 있습니다."
        ],
        careers: ["영업 대표", "엔터프라이즈 창업가", "스포츠 분석가/코치", "소방관/경찰관", "주식 브로커"],
        good: { type: "ISFJ", desc: "용감한 수호자" },
        bad: { type: "INFJ", desc: "선의의 옹호자" },
        bgImage: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1200" // 성난 바다 파도
    },
    "ESFP": {
        title: "사교적인 유형",
        nickname: "자유로운 영혼의 연예인",
        emoji: "✨",
        tagline: "언제나 흥과 웃음이 많고 지루한 것을 참지 못하는 일상의 주인공입니다.",
        traits: [
            "천성적으로 낙천적이며 함께 있는 사람들에게 해피 바이러스를 전파합니다.",
            "현재의 즐거움과 미식, 유행 패션 등에 매우 민감하고 트렌디합니다.",
            "정이 많고 넉살이 좋아 갈등이 생기면 특유의 쾌활함으로 잘 풀어냅니다.",
            "미래에 대한 진지한 대비나 골치 아픈 계획 정리를 피하는 경향이 있습니다."
        ],
        careers: ["이벤트 디자이너", "연예인/크리에이터", "스튜어디스/가이드", "초등교사", "마케터"],
        good: { type: "ISTJ", desc: "청렴결백한 공직자" },
        bad: { type: "INTJ", desc: "용의주도한 전략가" },
        bgImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200" // 해질녘 해변
    },
    "ENFP": {
        title: "재기발랄한 활동가형",
        nickname: "재기발랄한 활동가",
        emoji: "🌟",
        tagline: "끝없는 상상력과 열정을 품고 주위 사람들과 유쾌하게 소통하는 모험가입니다.",
        traits: [
            "새로운 가능성을 끊임없이 모색하며 다채로운 영감을 주변에 퍼뜨립니다.",
            "사람에 대한 애정이 깊어 상대방의 장점과 가능성을 기가 막히게 발굴합니다.",
            "독립적이고 창의적이며 흥미를 느끼는 일에는 엄청난 추진력을 보입니다.",
            "쉽게 불타올라 일을 벌이고 끝마무리를 짓지 못하는 슬럼프가 잦습니다."
        ],
        careers: ["마케팅 디렉터", "홍보 전문가", "카피라이터", "예술 감독", "스타트업 창업가"],
        good: { type: "INFJ", desc: "선의의 옹호자" },
        bad: { type: "ISTJ", desc: "청렴결백한 공직자" },
        bgImage: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=1200" // 무지개 계곡
    },
    "ENTP": {
        title: "발명가형",
        nickname: "뜨거운 논쟁을 즐기는 변론가",
        emoji: "🗣️",
        tagline: "고정관념을 타파하고 지적 호기심을 발판 삼아 새로운 길을 모색합니다.",
        traits: [
            "두뇌 회전이 빠르고 똑똑하며 다른 관점의 지적 논쟁을 대단히 즐깁니다.",
            "도전적이며 기존 규칙과 관습에 이의를 제기하며 혁신을 시도합니다.",
            "다양한 다방면 지식에 해박하고 임기응변 및 위기 극복 능력이 뛰어납니다.",
            "사소하고 일상적인 반복 작업에는 지독하게 흥미를 잃어 방치합니다."
        ],
        careers: ["제품 기획자", "벤처 캐피털리스트", "정치 전략가", "컨설턴트", "유튜버/크리에이터"],
        good: { type: "INFJ", desc: "선의의 옹호자" },
        bad: { type: "ISFJ", desc: "용감한 수호자" },
        bgImage: "https://images.unsplash.com/photo-1482005253821-5d6a2c685879?q=80&w=1200" // 번개 치는 구름
    },
    "ESTJ": {
        title: "사업가형",
        nickname: "엄격한 관리자",
        emoji: "👔",
        tagline: "사물과 조직을 체계화하고 효율적 성과를 이끌어내는 데 능숙한 수장입니다.",
        traits: [
            "명확한 규칙과 객관적인 사실을 바탕으로 팀과 프로세스를 이끌어갑니다.",
            "추진력과 리더십이 확실해 흐트러진 질서를 정돈하는 해결사 역할을 합니다.",
            "말과 행동이 일치하고 약속을 철저히 지키는 굳건한 현실주의자입니다.",
            "자신의 기준이 다소 엄격해 타인에게 융통성이 부족하다는 평을 듣기도 합니다."
        ],
        careers: ["경영 관리자", "경찰/군인 간부", "공장장", "감사원", "재무 오피서"],
        good: { type: "INTP", desc: "논리적인 사색가" },
        bad: { type: "INFP", desc: "열정적인 중재자" },
        bgImage: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1200" // 정돈된 침엽수림
    },
    "ESFJ": {
        title: "친선도모형",
        nickname: "사교적인 외교관",
        emoji: "🤝",
        tagline: "따뜻하고 상냥하게 모두를 아우르고 배려하며 모임의 화합을 지켜냅니다.",
        traits: [
            "친절하고 공감 능력이 풍부해 누구와도 금방 친밀한 친구가 됩니다.",
            "집단의 안녕과 화합을 중요시하며 남을 돕는 일에 무한한 보람을 느낍니다.",
            "의사소통이 부드럽고 꼼꼼하며 주변 행사를 책임감 있게 기획합니다.",
            "주변 사람들의 사소한 부정적 리액션이나 비판에 유독 가슴 아파합니다."
        ],
        careers: ["PR 전문가", "호텔리어", "초등교사/상담교사", "영업 매니저", "간호사"],
        good: { type: "ISFP", desc: "호기심 많은 예술가" },
        bad: { type: "INTP", desc: "논리적인 사색가" },
        bgImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200" // 따뜻한 호수 석양
    },
    "ENFJ": {
        title: "언행일치형",
        nickname: "정의로운 사회운동가",
        emoji: "📣",
        tagline: "타인의 성장을 진심으로 돕고 격려하며 공동체를 긍정적으로 리드합니다.",
        traits: [
            "뛰어난 대중적 카리스마가 있으며 진정성 어린 소통으로 사람들을 뭉치게 합니다.",
            "타인의 장점과 재능을 누구보다 빠르게 알아보며 멘토 역할을 좋아합니다.",
            "이타심과 책임감이 가득해 모두가 살기 좋은 사회를 갈망합니다.",
            "지나친 정 때문에 상대를 위해 오지랖을 부리거나 스스로의 몸을 갈아 넣습니다."
        ],
        careers: ["교육자", "비영리 단체장", "HR 컨설턴트", "홍보 전문가", "종교 지도자"],
        good: { type: "INFP", desc: "열정적인 중재자" },
        bad: { type: "ISTP", desc: "만능 재주꾼" },
        bgImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200" // 일출 산맥 구름
    },
    "ENTJ": {
        title: "지도자형",
        nickname: "대담한 통솔자",
        emoji: "👑",
        tagline: "장기적인 비전을 현실로 구현하기 위해 자원과 동력을 효율적으로 지휘합니다.",
        traits: [
            "결단력이 뛰어나며 어렵고 복잡한 장애물을 정면으로 헤쳐나갑니다.",
            "효율성을 최우선으로 삼고 비합리적인 관습을 타파하여 결과를 냅니다.",
            "자기 계발 욕구가 아주 강하며 카리스마 있는 에너지로 분위기를 제압합니다.",
            "감정적 지원을 과소평가하여 논의 시 사람들에게 상처를 주는 직설적 화법을 씁니다."
        ],
        careers: ["스타트업 CEO", "경영 컨설턴트", "투자 애널리스트", "변호사", "벤처 정치가"],
        good: { type: "INFP", desc: "열정적인 중재자" },
        bad: { type: "ISFP", desc: "호기심 많은 예술가" },
        bgImage: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1200" // 웅장한 설산 봉우리
    }
};

// Application State Variables
let currentQuestionIndex = 0;
let answers = [];

// DOM Elements Selection
const welcomeScreen = document.getElementById("welcome-screen");
const questionScreen = document.getElementById("question-screen");
const loadingScreen = document.getElementById("loading-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const backBtn = document.getElementById("back-btn");
const optionABtn = document.getElementById("option-a");
const optionBBtn = document.getElementById("option-b");
const optionAText = document.getElementById("option-a-text");
const optionBText = document.getElementById("option-b-text");

const progressBarFill = document.getElementById("progress-bar-fill");
const progressText = document.getElementById("progress-text");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");

const loadingBarFill = document.getElementById("loading-bar-fill");

const resultMbti = document.getElementById("result-mbti");
const resultTitle = document.getElementById("result-title");
const resultTagline = document.getElementById("result-tagline");
const resultEmoji = document.getElementById("result-emoji");
const resultTraits = document.getElementById("result-traits");
const resultCareers = document.getElementById("result-careers");

const compatGoodType = document.getElementById("compat-good-type");
const compatGoodDesc = document.getElementById("compat-good-desc");
const compatBadType = document.getElementById("compat-bad-type");
const compatBadDesc = document.getElementById("compat-bad-desc");

const shareBtn = document.getElementById("share-btn");
const restartBtn = document.getElementById("restart-btn");
const toast = document.getElementById("toast");

// Event Listeners Registration
startBtn.addEventListener("click", startQuiz);
backBtn.addEventListener("click", goBack);
optionABtn.addEventListener("click", () => handleSelect("A"));
optionBBtn.addEventListener("click", () => handleSelect("B"));
restartBtn.addEventListener("click", restartQuiz);
shareBtn.addEventListener("click", shareResult);

// Navigation Functions
function startQuiz() {
    welcomeScreen.classList.remove("active");
    setTimeout(() => {
        questionScreen.classList.add("active");
        currentQuestionIndex = 0;
        answers = [];
        renderQuestion();
    }, 200);
}

function renderQuestion() {
    const q = questions[currentQuestionIndex];
    
    // Change background dynamically based on the current question's nature landscape
    setNatureBg(q.bgImage);
    
    // Format question index visually (e.g. 01, 02...)
    const formattedNum = String(currentQuestionIndex + 1).padStart(2, '0');
    questionNumber.textContent = formattedNum;
    questionText.textContent = q.text;
    
    // Inject option texts
    optionAText.textContent = q.optionA;
    optionBText.textContent = q.optionB;
    
    // Update progress state
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBarFill.style.width = `${progressPercent}%`;
    progressText.textContent = `${currentQuestionIndex + 1} / ${questions.length}`;
    
    // Show back button only if we are past the first question
    if (currentQuestionIndex > 0) {
        backBtn.style.visibility = "visible";
        backBtn.style.pointerEvents = "auto";
        backBtn.style.opacity = "1";
    } else {
        backBtn.style.visibility = "hidden";
        backBtn.style.pointerEvents = "none";
        backBtn.style.opacity = "0";
    }
}

function handleSelect(choice) {
    // Add current selection and proceed
    answers.push(choice);
    
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        // Apply brief scale effect before showing next question for responsive interactivity
        questionScreen.style.transform = "scale(0.97)";
        questionScreen.style.opacity = "0.7";
        setTimeout(() => {
            renderQuestion();
            questionScreen.style.transform = "scale(1)";
            questionScreen.style.opacity = "1";
        }, 150);
    } else {
        triggerAnalysis();
    }
}

function goBack() {
    if (currentQuestionIndex > 0) {
        answers.pop();
        currentQuestionIndex--;
        
        questionScreen.style.transform = "scale(0.97)";
        questionScreen.style.opacity = "0.7";
        setTimeout(() => {
            renderQuestion();
            questionScreen.style.transform = "scale(1)";
            questionScreen.style.opacity = "1";
        }, 150);
    }
}

function triggerAnalysis() {
    questionScreen.classList.remove("active");
    
    setTimeout(() => {
        loadingScreen.classList.add("active");
        
        // Change background to mist cloud for analytical transition
        setNatureBg(loadingBg);
        
        // Dynamic loading bar simulation
        let percentage = 0;
        const interval = setInterval(() => {
            percentage += 5;
            loadingBarFill.style.width = `${percentage}%`;
            if (percentage >= 100) {
                clearInterval(interval);
                setTimeout(showResults, 400);
            }
        }, 80);
    }, 200);
}

function showResults() {
    const finalMbti = calculateMBTI();
    const profile = mbtiProfiles[finalMbti];
    
    // Change background to match the final calculated personality's natural landscape
    setNatureBg(profile.bgImage);
    
    // Update Result UI with MBTI results
    resultMbti.textContent = finalMbti;
    resultTitle.textContent = profile.nickname;
    resultTagline.textContent = profile.tagline;
    resultEmoji.textContent = profile.emoji;
    
    // Render dynamic score details table
    const scores = calculateScores();
    const tableBody = document.getElementById("score-table-body");
    tableBody.innerHTML = "";
    
    const dimensionsList = [
        { title: "에너지의 방향", keyLeft: "E", nameLeft: "외향", keyRight: "I", nameRight: "내향" },
        { title: "대상의 인식방식", keyLeft: "S", nameLeft: "감각", keyRight: "N", nameRight: "직관" },
        { title: "의사결정 기준", keyLeft: "T", nameLeft: "사고", keyRight: "F", nameRight: "감정" },
        { title: "일상의 계획방식", keyLeft: "J", nameLeft: "판단", keyRight: "P", nameRight: "인식" }
    ];
    
    dimensionsList.forEach(dim => {
        const valLeft = scores[dim.keyLeft];
        const valRight = scores[dim.keyRight];
        const finalJudge = valLeft >= valRight ? dim.keyLeft : dim.keyRight;
        
        const tr = document.createElement("tr");
        
        // Dimension title
        const tdTitle = document.createElement("td");
        tdTitle.className = "score-dimension-title";
        tdTitle.textContent = dim.title;
        tr.appendChild(tdTitle);
        
        // Detailed score counts comparison
        const tdDetail = document.createElement("td");
        tdDetail.innerHTML = `
            <div class="score-vs-detail">
                <span class="score-value-tag score-value-${dim.keyLeft.toLowerCase()}">${dim.nameLeft} ${valLeft}</span>
                <span class="score-vs-divider">vs</span>
                <span class="score-value-tag score-value-${dim.keyRight.toLowerCase()}">${dim.nameRight} ${valRight}</span>
            </div>
        `;
        tr.appendChild(tdDetail);
        
        // Judge letter badge
        const tdJudge = document.createElement("td");
        const badgeSpan = document.createElement("span");
        badgeSpan.className = `score-table-badge type-${finalJudge.toLowerCase()}`;
        badgeSpan.textContent = finalJudge;
        tdJudge.appendChild(badgeSpan);
        tr.appendChild(tdJudge);
        
        tableBody.appendChild(tr);
    });
    
    // Render traits list items dynamically
    resultTraits.innerHTML = "";
    profile.traits.forEach(trait => {
        const li = document.createElement("li");
        li.textContent = trait;
        resultTraits.appendChild(li);
    });
    
    // Render career tags dynamically
    resultCareers.innerHTML = "";
    profile.careers.forEach(career => {
        const span = document.createElement("span");
        span.className = "career-tag";
        span.textContent = career;
        resultCareers.appendChild(span);
    });
    
    // Render compatibilities
    compatGoodType.textContent = profile.good.type;
    compatGoodDesc.textContent = profile.good.desc;
    
    compatBadType.textContent = profile.bad.type;
    compatBadDesc.textContent = profile.bad.desc;
    
    // Move to result screen
    loadingScreen.classList.remove("active");
    setTimeout(() => {
        resultScreen.classList.add("active");
        // Scroll to top of window to make sure the user views result details from start
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 200);
}

function calculateScores() {
    let dimensions = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    
    answers.forEach((choice, index) => {
        const q = questions[index];
        if (q.dimension === "EI") {
            if (choice === "A") dimensions.E++;
            else dimensions.I++;
        } else if (q.dimension === "SN") {
            if (choice === "A") dimensions.S++;
            else dimensions.N++;
        } else if (q.dimension === "TF") {
            if (choice === "A") dimensions.T++;
            else dimensions.F++;
        } else if (q.dimension === "JP") {
            if (choice === "A") dimensions.J++;
            else dimensions.P++;
        }
    });
    
    return dimensions;
}

function calculateMBTI() {
    const dimensions = calculateScores();
    
    let result = "";
    result += dimensions.E >= dimensions.I ? "E" : "I";
    result += dimensions.S >= dimensions.N ? "S" : "N";
    result += dimensions.T >= dimensions.F ? "T" : "F";
    result += dimensions.J >= dimensions.P ? "J" : "P";
    
    return result;
}

function restartQuiz() {
    resultScreen.classList.remove("active");
    // Clear loading bar
    loadingBarFill.style.width = "0%";
    
    setTimeout(() => {
        welcomeScreen.classList.add("active");
        currentQuestionIndex = 0;
        answers = [];
        
        // Restore welcome background
        setNatureBg(defaultWelcomeBg);
    }, 200);
}

// Social Share Capability
function shareResult() {
    const shareTitle = "Premium MBTI 성격 유형 검사";
    const shareText = `저의 MBTI 성격 유형은 [${resultMbti.textContent} : ${resultTitle.textContent}]가 나왔습니다! 여러분도 나만의 색깔을 분석해보세요!`;
    const shareUrl = window.location.href;
    
    if (navigator.share) {
        navigator.share({
            title: shareTitle,
            text: shareText,
            url: shareUrl
        })
        .then(() => console.log('성공적으로 공유되었습니다.'))
        .catch((error) => console.log('공유 에러:', error));
    } else {
        // Fallback: Copy to Clipboard
        const tempInput = document.createElement("input");
        tempInput.value = shareUrl;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        
        // Show custom toast notification
        toast.classList.add("show");
        setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);
    }
}

// Initial welcome screen background load
setNatureBg(defaultWelcomeBg);
