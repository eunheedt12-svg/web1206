// Data extracted from 11-9(월) 보도자료_요약_시각화.pdf

const REVENUE_DATA = [
  { name: '국고보조금', amount: 77927, share: 40.3, diff: '+7,121억', rate: '+10.1%', rateNum: 10.1, color: '#4A3525' },
  { name: '지방세', amount: 53845, share: 27.8, diff: '+337억', rate: '+0.6%', rateNum: 0.6, color: '#7FA3A6' },
  { name: '지방교부세', amount: 24137, share: 12.5, diff: '+5,305억', rate: '+28.2%', rateNum: 28.2, color: '#9B3B2E' },
  { name: '내부거래 등', amount: 17769, share: 9.2, diff: '+1,700억', rate: '+10.6%', rateNum: 10.6, color: '#C8A45D' },
  { name: '세외수입', amount: 11585, share: 6.0, diff: '-557억', rate: '-4.6%', rateNum: -4.6, color: '#8CA87A' },
  { name: '지방채', amount: 8250, share: 4.2, diff: '+296억', rate: '+3.7%', rateNum: 3.7, color: '#7B6859' }
];

const DOMAINS = [
  {
    id: 'ocean',
    num: '01',
    title: '① 세계를 연결하는 해양수도',
    shortTitle: '해양수도',
    budget26: '7,716억',
    budget27: '1조 89억 원',
    diff: '+2,373억 (+30.7%)',
    highlights: [
      { val: '200만 원', label: '이전 해운기업 직원·가족 1인 이주정착금' },
      { val: '1,000억', label: '노후 숙박시설 밸류업 대출 이차보전 규모' },
      { val: '120배', label: '관광수용태세 개선 지원 (1억 → 120억)' },
      { val: '58,510㎡', label: "벡스코 제3전시장 ('27.4. 본공사 착공)" },
      { val: '22,000명', label: '전국(장애인) 생활체육대축전 참가' }
    ],
    subtasks: [
      {
        title: '1-1. 해양수도 부산 핵심 기반 구축',
        budget: '2,645억 (+879억, +49.8%)',
        items: [
          { tag: '신규', text: '해운기업 이전 지원 20억 (1인 200만 원 이주정착금 등)' },
          { tag: '확대', text: '유치기업 보조금 377억 (11개사) · 지방투자촉진 보조금 343억 (4개사)' },
          { tag: '신규', text: '북극항로 시범운항 유류비 5억 · 연관산업 생태계 5억 · 국제물류진흥지역계획 5억' },
          { tag: '신규', text: '가덕도 공항복합도시 개발계획 6억 · 부울경 광역급행열차(TRX) 타당성 7억' },
          { tag: '신규', text: '북항 복합형 돔 아레나 사업화전략 4억 · 함정 MRO 38억' },
          { tag: '확대', text: '수산식품산업 클러스터 262억 · 암남동 방재호안 2단계 250억' }
        ]
      },
      {
        title: '1-2. 해양 AI 대전환 선도도시',
        budget: '1,040억 (+358억, +52.5%)',
        items: [
          { tag: '신규', text: 'K-해양 AI벨트 세부 실행계획 5억 (부산항 피지컬 AI 대전환)' },
          { tag: '계속', text: '명지녹산 에코마린 소부장특화 AX실증산단 26억' },
          { tag: '신규', text: '명지녹산 엣지 AI 데이터 실증센터 21억 · 공조부품 성능평가 인프라 18억' },
          { tag: '신규', text: '중소기업 맞춤형 AI 에이전트 5억 · 부산형 소상공인 AI 플랫폼 5억' },
          { tag: '신규', text: '지능형 교통 신호체계 고도화 19억 · 청년 AI 허브 8억' }
        ]
      },
      {
        title: '1-3. 세계가 찾는 라이프스타일 관광도시',
        budget: '4,028억 (+615억, +18.0%)',
        items: [
          { tag: '확대', text: '관광수용태세 개선 120억 (구군별 최대 20억) · 크루즈 수용태세 12억' },
          { tag: '신규', text: '유라시아플랫폼 글로벌 관문 거점 18억 · 부산형 관광숙박업 전환 16억' },
          { tag: '신규', text: '해운대 글로벌 관광특구 육성 20억 · 세계항구도시협회 총회 14억' },
          { tag: '확대', text: '벡스코 제3전시장 190억 · 부산문화재단 179억 · 아미산 낙조 명소화 34억' }
        ]
      },
      {
        title: '1-4. 시민 체감 모두의 스포츠 도시',
        budget: '2,376억 (+521억, +28.1%)',
        items: [
          { tag: '확대', text: '공공용지 생활체육시설 10개소 80억 · 부산 반다비 체육센터 66억' },
          { tag: '신규', text: '동네체육센터 10개소 리모델링 20억 · 에코로드(자전거·산책길) 6억' },
          { tag: '마무리', text: "엄궁 국민체육센터 20억 ('27.8 준공 예정)" },
          { tag: '신규', text: '전국(장애인) 생활체육대축전 93억 · 2027 부산브릿지 마라톤대회 7억' }
        ]
      }
    ]
  },
  {
    id: 'economy',
    num: '02',
    title: '② 미래를 열어가는 혁신경제도시',
    shortTitle: '혁신경제도시',
    budget26: '8,030억',
    budget27: '1조 32억 원',
    diff: '+2,002억 (+24.9%)',
    highlights: [
      { val: '1조 5천억', label: '지역사랑상품권 발행 (연중 10% 캐시백)' },
      { val: '1조 3,220억', label: '2027년 신규 소상공인·중소기업 정책자금' },
      { val: '1,000명', label: '부산청년 첫경력 보장 (공공 300+민간 700)' },
      { val: '7,000명', label: '청년 자산형성 신규 모집 (월 10만·3년)' },
      { val: '월 20만 원', label: '청년 월세플러스 지원 (중위소득 100~120%)' }
    ],
    subtasks: [
      {
        title: '2-1. 민생경제 활력 제고',
        budget: '3,858억 (+1,420억, +58.2%)',
        items: [
          { tag: '확대', text: '지역사랑상품권 인센티브 1,200억 (1조 5천억 발행, 연중 10% 캐시백)' },
          { tag: '신규', text: '1만원 임대료 빈점포 다시채움 프로젝트 5억 (5개 권역 50개 점포)' },
          { tag: '확대', text: '소상공인특별자금 이차보전 663억 · 중소기업운전자금 이차보전 465억' },
          { tag: '확대', text: '부산신용보증재단 출연 52억 (중앙회 재보증 축소 대응)' }
        ]
      },
      {
        title: '2-2. 지역산업 혁신생태계 조성',
        budget: '1,343억 (+95억, +7.6%)',
        items: [
          { tag: '마무리', text: '부산 그린스타트업타운 30억 · 글로벌 창업허브 부산 20억 조성 마무리' },
          { tag: '신규', text: '해양수도 벤처펀드 조성 50억 · 28개 산단 유치업종 확대 용역 6억' },
          { tag: '확대', text: '전력반도체 특화단지 테스트베드 151억 (기장)' },
          { tag: '계속', text: 'SMR 보조기기 제작지원센터 24억 · 서부산스마트밸리 문화선도산단 15억(신규)' }
        ]
      },
      {
        title: '2-3. 미래성장 인재·연구 혁신',
        budget: '3,742억 (+40억, +1.1%)',
        items: [
          { tag: '신규', text: '동남권 지역자율 R&D 15억 · 동남권 공유대학 운영 45억' },
          { tag: '계속', text: '지역성장 인재양성체계 1,440억 · 부산청년미래인재학교 15억(신규)' },
          { tag: '신규', text: "탄성소재연구소 관리·운영 8억 ('27 하반기 개소)" },
          { tag: '마무리', text: "중입자가속기 구축 지원 2억 ('27년 말 개소)" }
        ]
      },
      {
        title: '2-4. 청년이 모여드는 미래도시',
        budget: '1,089억 (+447억, +69.6%)',
        items: [
          { tag: '신규', text: '부산청년 첫경력 보장 공공형 84억(300명) · 민간형 177억(700명)' },
          { tag: '확대', text: '중소기업 청년 근속장려 35억 (3년 이상 근속 시 2년간 최대 240만 원)' },
          { tag: '신규', text: '청년 월세플러스 25억 (중위소득 100~120% 월 20만 원) · 자기 탐색 보장제 2억' },
          { tag: '확대', text: '청년 자산형성 지원 187억 (6천→7천 명) · 임차보증금 대출이자 25억' }
        ]
      }
    ]
  },
  {
    id: 'growth',
    num: '03',
    title: '③ 어디나 살기좋은 균형성장도시',
    shortTitle: '균형성장도시',
    budget26: '1조 5,534억',
    budget27: '1조 7,519억 원',
    diff: '+1,985억 (+12.8%)',
    highlights: [
      { val: '2027. 4.', label: '수정산터널 민자 종료·통행료 무료화' },
      { val: '2027. 5.', label: '동백패스+K-패스 부산형 통합패스 일원화' },
      { val: '9,400대', label: '전기자동차 구매지원 (903억 원)' },
      { val: '9,083동', label: '공장·창고 화재안전 실태조사' },
      { val: '37대 교체', label: '특수구급차 21대 + 소방차량 16대 교체' }
    ],
    subtasks: [
      {
        title: '3-1. 미래지향적 도시공간 혁신',
        budget: '3,906억 (+146억, +3.9%)',
        items: [
          { tag: '마무리', text: "중앙대로 확장공사 558억 ('27.6 준공) · 망미동 골목상권 활성화 69억" },
          { tag: '확대', text: '엄궁대교 건설 530억 · 승학터널 민자사업 286억 · 부곡3지구 노후주거지정비 35억' },
          { tag: '확대', text: "수정산터널 재정지원 186억 ('27.4 통행료 무료화)" },
          { tag: '신규', text: '2040년 부산도시기본계획(변경) 5억 · 도시공간혁신 마스터플랜 2억' }
        ]
      },
      {
        title: '3-2. 현장중심 스마트 안전도시',
        budget: '2,009억 (+437억, +27.8%)',
        items: [
          { tag: '신규', text: '공장·창고 화재안전 실태조사(9,083동) 24억' },
          { tag: '확대', text: '특수구급차 21대 교체 38억 · 소방차량 16대 교체 55억' },
          { tag: '마무리', text: '민락1지구 자연재해위험지 58억 · 반여1지구 풍수해 49억 · 영선3지구 붕괴위험지 12억' }
        ]
      },
      {
        title: '3-3. 저탄소 그린·파크시티 조성',
        budget: '4,570억 (+1,001억, +28.0%)',
        items: [
          { tag: '신규', text: '시민 기후보험 가입 8억 (온열·한랭·감염병 진단비 10만 원, 사망위로금 300만 원 등)' },
          { tag: '확대', text: '전기자동차 9,400대 구매지원 903억' },
          { tag: '마무리', text: "동천본류 비점오염 저감 133억 ('27.12 준공) · 사상숲체험 교육관 33억" },
          { tag: '신규', text: '동물원 허가요건 시설개선 30억 · 어린이대공원 노후관로 정비 17억' }
        ]
      },
      {
        title: '3-4. 지속가능한 시민교통 체계 구축',
        budget: '7,034억 (+401억, +6.0%)',
        items: [
          { tag: '확대', text: "대중교통비 환급 555억 + 통합할인제 200억(마무리) → '27.5 부산형 통합패스 일원화" },
          { tag: '신규', text: "도시철도 양산선 38억 ('27.1 개통 및 2호선 연결구간 운영)" },
          { tag: '확대', text: '교통안전시설·도로 노면표시 불량구간(30km) 정비 33억' }
        ]
      }
    ]
  },
  {
    id: 'happy',
    num: '04',
    title: '④ 모두가 건강한 시민행복도시',
    shortTitle: '시민행복도시',
    budget26: '8조 946억',
    budget27: '9조 540억 원',
    diff: '+9,594억 (+11.9%)',
    highlights: [
      { val: '월 38만 원', label: '기초연금 인상 (34.9만 → 38만 원)' },
      { val: '최대 1,500만', label: '아이맞이지원금 신설 (첫째1천·둘째1.2천·셋째1.5천)' },
      { val: '1:2 / 1:4', label: '어린이집 교사:아동 비율 개선' },
      { val: '20,000명', label: '부산형 통합돌봄 확대 (1만4천→2만 명)' },
      { val: '26명 지원', label: '계약형 지역필수의사제 (필수 진료과 전문의)' }
    ],
    subtasks: [
      {
        title: '4-1. 두터운 복지로 함께하는 상생도시',
        budget: '4조 3,438억 (+5,928억, +15.8%)',
        items: [
          { tag: '확대', text: '부산형 통합돌봄 160억 (1만4천→2만 명) · 긴급복지 372억 (우선드림 30만 원 선지급)' },
          { tag: '확대', text: '장애인연금 1,212억 (3급 단일장애인 확대) · 전세피해 임차인 월세 지원 16억 (2→3년)' },
          { tag: '신규', text: '발달장애인 배상책임보험 7억 (배상 3천만·상해 1억)' }
        ]
      },
      {
        title: '4-2. 활기찬 내일을 여는 행복도시',
        budget: '3조 332억 (+2,317억, +8.3%)',
        items: [
          { tag: '확대', text: '기초연금 2조 3,931억 (월 34만9천→38만 원 인상)' },
          { tag: '확대', text: '노인요양시설 종사자 복지수당 29억 (60세 이상 확대) · 보훈명예수당 45억 (월 5→6만 원)' },
          { tag: '신규', text: '50+복합지원센터 19억 (취·창업 및 교육) · 시니어 커리어링크 4억' }
        ]
      },
      {
        title: '4-3. 따뜻한 가정을 지키는 돌봄도시',
        budget: '1조 3,847억 (+1,053억, +8.2%)',
        items: [
          { tag: '신규', text: '혼인지원금 118억 (가구당 100만 원) · 아이맞이지원금 330억 (첫째1천~셋째1.5천만)' },
          { tag: '신규', text: '어린이집 교사:아동 비율 개선 341억 (0세 1:3→1:2, 1세 1:5→1:4)' },
          { tag: '확대', text: '아동수당 1,976억 (만 10세 미만) · 한부모 양육비 524억 (중위 66%)' },
          { tag: '신규', text: '아동기본수당 133억 (월 20만+가정보육 30만) · 연제구 청소년문화의집 30억 · 공공생리대 22억' }
        ]
      },
      {
        title: '4-4. 건강한 삶을 지키는 안심도시',
        budget: '2,923억 (+296억, +11.3%)',
        items: [
          { tag: '확대', text: "산모신생아 건강관리 171억 (7,500→11,000명) · 부산 어린이병원 건립 100억 ('27 착공)" },
          { tag: '신규', text: '해돋이 어린이병원 4억 (평일 오전 7~9시 2곳) · 24시간 소아응급 확대(1→2곳)' },
          { tag: '확대', text: '부산형 응급환자 이송체계 13억 (순차진료제 1,200→2,370명)' },
          { tag: '신규', text: '계약형 지역필수의사제 13억 (종합병원 필수 진료과 전문의 26명 지원)' }
        ]
      }
    ]
  }
];

const SUBTASKS_ALL = [
  { name: '④-1 두터운 복지 상생도시', budget27: 43438, diff: 5928, rate: 15.8, color: 'terracotta' },
  { name: '④-2 활기찬 내일 행복도시', budget27: 30332, diff: 2317, rate: 8.3, color: 'terracotta' },
  { name: '④-3 따뜻한 가정 돌봄도시', budget27: 13847, diff: 1053, rate: 8.2, color: 'terracotta' },
  { name: '③-4 지속가능 시민교통 체계', budget27: 7034, diff: 401, rate: 6.0, color: 'sage-green' },
  { name: '③-3 저탄소 그린·파크시티', budget27: 4570, diff: 1001, rate: 28.0, color: 'sage-green' },
  { name: '①-3 라이프스타일 관광도시', budget27: 4028, diff: 615, rate: 18.0, color: 'sage' },
  { name: '③-1 미래지향 도시공간 혁신', budget27: 3906, diff: 146, rate: 3.9, color: 'sage-green' },
  { name: '②-1 민생경제 활력 제고', budget27: 3858, diff: 1420, rate: 58.2, color: 'brass' },
  { name: '②-3 미래성장 인재·연구 혁신', budget27: 3742, diff: 40, rate: 1.1, color: 'brass' },
  { name: '④-4 건강한 삶 안심도시', budget27: 2923, diff: 296, rate: 11.3, color: 'terracotta' },
  { name: '①-1 해양수도 핵심 기반 구축', budget27: 2645, diff: 879, rate: 49.8, color: 'sage' },
  { name: '①-4 모두의 스포츠 도시', budget27: 2376, diff: 521, rate: 28.1, color: 'sage' },
  { name: '③-2 현장중심 스마트 안전도시', budget27: 2009, diff: 437, rate: 27.8, color: 'sage-green' },
  { name: '②-2 지역산업 혁신생태계', budget27: 1343, diff: 95, rate: 7.6, color: 'brass' },
  { name: '②-4 청년이 모여드는 미래도시', budget27: 1089, diff: 447, rate: 69.6, color: 'brass' },
  { name: '①-2 해양 AI 대전환 선도도시', budget27: 1040, diff: 358, rate: 52.5, color: 'sage' }
];

const LIFECYCLE = [
  { stage: '결혼·출산', items: ['혼인지원 100만', '아이맞이 1천~1.5천', '산모건강 1.1만명'] },
  { stage: '영유아·보육', items: ['교사:아동 1:2 / 1:4', '2세 행사비 월 1만', '가정보육 +30만원'] },
  { stage: '아동·청소년', items: ['아동수당 만 10세↓', '기본수당 월 20만원', '청소년문화집·생리대'] },
  { stage: '취약·신중년', items: ['통합돌봄 2만 명', '우선드림 30만원', '50+센터·시니어채용'] },
  { stage: '노후·보훈', items: ['기초연금 38만원', '보훈수당 월 6만원', '요양종사자 60세↑'] },
  { stage: '공공·필수의료', items: ['해돋이병원 2곳', '24시 소아응급 2곳', '필수의사 26명 지원'] }
];

const CHANGES_10 = [
  { title: '1. 수정산터널 통행료', cat: '균형성장·교통', before: '민자 유료 운영', after: "'27년 4월 통행료 무료화" },
  { title: '2. 대중교통 할인·환급 패스', cat: '균형성장·교통', before: '동백패스 / K-패스 이원화', after: "'27년 5월 부산형 통합패스 일원화" },
  { title: '3. 신혼·출산 초기 지원금', cat: '시민행복·돌봄', before: '혼인·아이맞이 지원금 없음', after: '혼인 100만 / 출산 최대 1,500만(신규)' },
  { title: '4. 아동수당 및 아동기본수당', cat: '시민행복·돌봄', before: '만 9세 미만 아동수당', after: '만 10세 미만 + 가정보육 월 30만 추가' },
  { title: '5. 어린이집 교사 대 아동비율', cat: '시민행복·돌봄', before: '0세반 1:3 / 1세반 1:5', after: '0세반 1:2 / 1세반 1:4 개선' },
  { title: '6. 기초연금 및 보훈명예수당', cat: '시민행복·돌봄', before: '기초 34.9만 / 보훈 월 5만', after: '기초 38만 / 보훈 월 6만 원 인상' },
  { title: '7. 부산형 통합돌봄 & 전세피해 월세', cat: '시민행복·돌봄', before: '돌봄 1.4만 명 / 월세 2년', after: '돌봄 2만 명 / 월세 3년 연장' },
  { title: '8. 24시 소아응급 · 해돋이 병원', cat: '시민행복·돌봄', before: '24시 소아응급 1곳', after: '24시 2곳 + 평일아침 해돋이 2곳' },
  { title: '9. 청년 월세·자산형성·일경험', cat: '혁신경제·청년', before: '자산형성 6천명 / 사각지대 미지원', after: '7천명 + 월세 20만 + 첫경력 1,000명' },
  { title: '10. 지역사랑상품권 & 시민 기후보험', cat: '민생·기후안전', before: '보상금 500억 / 기후보험 없음', after: '1.5조(10% 캐시백) + 기후보험 신설' }
];

const MILESTONES = [
  { date: "'27. 1.", title: '도시철도 양산선 개통', desc: '2호선 연결구간 운영 시작' },
  { date: "'27. 2.", title: '낙동선셋 화명에코파크', desc: '본격 공사 착공' },
  { date: "'27. 4.", title: '수정산터널 무료화', desc: '민자 종료 무료화 & 벡스코 제3전시장 착공' },
  { date: "'27. 5.", title: '부산형 통합패스 전환', desc: '동백패스 + K-패스 일원화 시행' },
  { date: "'27. 6.", title: '중앙대로 확장 준공', desc: 'L=3.3km, 폭 B=35→50m 확장' },
  { date: "'27. 7.", title: '유라시아플랫폼 거점', desc: '글로벌 관문 관광체험공간 개소' },
  { date: "'27. 8.", title: '엄궁 국민체육센터', desc: '연면적 6,748㎡ 준공' },
  { date: "'27. 하반기", title: '사상숲체험·탄성소재', desc: '사상숲체험 교육관 준공 · 탄성소재연구소 개소' },
  { date: "'27. 12.", title: '반다비·동천·중입자', desc: '반다비체육·동천비점 준공 / 중입자치료 개소' },
  { date: "'28. 6~12.", title: '연제 청소년·아미산 낙조', desc: "연제 청소년문화의집('28.6) · 아미산('28.12)" }
];

// ==========================================================================
// Render Functions
// ==========================================================================

function renderRevenueDonut() {
  const svg = document.getElementById('revenue-donut');
  const legend = document.getElementById('revenue-legend');
  const centerTitle = document.getElementById('donut-center-label');
  const centerSub = document.getElementById('donut-center-sub');
  if (!svg || !legend) return;

  const r = 68;
  const c = 2 * Math.PI * r;
  let offset = 0;

  svg.innerHTML = '';
  legend.innerHTML = '';

  REVENUE_DATA.forEach((item, idx) => {
    const dash = (item.share / 100) * c;
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', '90');
    circle.setAttribute('cy', '90');
    circle.setAttribute('r', String(r));
    circle.setAttribute('fill', 'transparent');
    circle.setAttribute('stroke', item.color);
    circle.setAttribute('stroke-width', '26');
    circle.setAttribute('stroke-dasharray', `${dash} ${c - dash}`);
    circle.setAttribute('stroke-dashoffset', String(-offset));
    circle.style.cursor = 'pointer';
    circle.style.transition = 'stroke-width 0.15s ease';
    offset += dash;

    const li = document.createElement('div');
    li.className = 'legend-item';
    li.innerHTML = `
      <span style="display:flex;align-items:center;gap:0.5rem;">
        <span class="legend-swatch" style="background:${item.color};"></span>
        <span>${item.name}</span>
      </span>
      <span style="font-family:var(--font-mono);font-weight:600;">${item.share}% (${item.rate})</span>
    `;

    const highlight = () => {
      document.querySelectorAll('#revenue-legend .legend-item').forEach(el => el.classList.remove('active'));
      li.classList.add('active');
      centerTitle.textContent = item.name;
      centerSub.textContent = `${(item.amount / 10000).toFixed(2)}조 (${item.rate})`;
    };

    circle.addEventListener('mouseenter', highlight);
    circle.addEventListener('click', highlight);
    li.addEventListener('mouseenter', highlight);
    li.addEventListener('click', highlight);

    svg.appendChild(circle);
    legend.appendChild(li);
  });
}

function renderRevenueRateBars() {
  const container = document.getElementById('revenue-rate-bars');
  if (!container) return;
  const maxAbs = 30;
  container.innerHTML = REVENUE_DATA.slice()
    .sort((a, b) => b.rateNum - a.rateNum)
    .map(item => {
      const pct = Math.min(100, Math.round((Math.abs(item.rateNum) / maxAbs) * 100));
      const fillClass = item.rateNum < 0 ? 'terracotta' : (item.rateNum >= 20 ? 'brass' : '');
      return `
        <div class="bar-row">
          <span>${item.name}</span>
          <div class="bar-track">
            <div class="bar-fill ${fillClass}" style="width:${pct}%;"></div>
          </div>
          <span style="text-align:right;font-family:var(--font-mono);font-weight:600;">${item.rate}</span>
        </div>
      `;
    }).join('');
}

let activeDomainId = 'ocean';
let activeTagFilter = '전체';

function renderDomainExplorer() {
  const tabsEl = document.getElementById('domain-tabs');
  const detailEl = document.getElementById('domain-detail');
  if (!tabsEl || !detailEl) return;

  tabsEl.innerHTML = DOMAINS.map(d => `
    <button type="button" class="domain-tab ${d.id === activeDomainId ? 'active' : ''}" data-domain="${d.id}">
      <div class="tab-num">ARCHIVE ${d.num}</div>
      <div class="tab-name">${d.shortTitle}</div>
      <div class="tab-budget">${d.budget27} · ${d.diff.match(/\([^)]+\)/)?.[0] || ''}</div>
    </button>
  `).join('');

  tabsEl.querySelectorAll('.domain-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      activeDomainId = btn.dataset.domain;
      activeTagFilter = '전체';
      renderDomainExplorer();
    });
  });

  const domain = DOMAINS.find(d => d.id === activeDomainId);
  const tags = ['전체', '신규', '확대', '마무리', '계속'];

  const subtasksHtml = domain.subtasks.map(st => {
    const filtered = st.items.filter(it => activeTagFilter === '전체' || it.tag === activeTagFilter);
    const listHtml = filtered.length
      ? filtered.map(it => `<li><span class="stamp stamp-${it.tag}">${it.tag}</span><span>${it.text}</span></li>`).join('')
      : '<li style="color:var(--text-taupe);font-style:italic;">해당 구분 항목이 없습니다.</li>';
    return `
      <div class="subtask-card">
        <div class="subtask-head">
          <h4>${st.title}</h4>
          <span class="subtask-budget">${st.budget}</span>
        </div>
        <ul class="project-list">${listHtml}</ul>
      </div>
    `;
  }).join('');

  detailEl.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:0.5rem;">
      <h3 style="font-family:var(--font-display);margin:0;font-size:1.3rem;">${domain.title}</h3>
      <span style="font-family:var(--font-mono);font-size:0.9rem;color:var(--accent-terracotta);font-weight:700;">
        ${domain.budget26} → ${domain.budget27} (${domain.diff})
      </span>
    </div>
    <div class="domain-highlights">
      ${domain.highlights.map(h => `
        <div class="highlight-chip">
          <strong>${h.val}</strong>
          <span>${h.label}</span>
        </div>
      `).join('')}
    </div>
    <div class="filter-bar">
      <span style="font-size:0.85rem;color:var(--text-taupe);font-weight:600;">세부사업 구분 필터:</span>
      <div class="toggle-pills">
        ${tags.map(t => `<button type="button" class="pill-btn ${activeTagFilter === t ? 'active' : ''}" data-tag="${t}">${t}</button>`).join('')}
      </div>
    </div>
    <div class="subtasks-grid">${subtasksHtml}</div>
  `;

  detailEl.querySelectorAll('[data-tag]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeTagFilter = btn.dataset.tag;
      renderDomainExplorer();
    });
  });
}

let subtasksSortBy = 'budget27';

function renderAllSubtasksChart() {
  const container = document.getElementById('subtasks-chart');
  if (!container) return;

  const sorted = SUBTASKS_ALL.slice().sort((a, b) => b[subtasksSortBy] - a[subtasksSortBy]);
  const maxVal = Math.max(...sorted.map(x => x[subtasksSortBy]));

  container.innerHTML = sorted.map(item => {
    const val = item[subtasksSortBy];
    const pct = Math.max(4, Math.round((val / maxVal) * 100));
    const label = subtasksSortBy === 'rate'
      ? `+${val}%`
      : `${val.toLocaleString()}억`;
    return `
      <div class="bar-row">
        <span>${item.name}</span>
        <div class="bar-track">
          <div class="bar-fill ${item.color}" style="width:${pct}%;"></div>
        </div>
        <span style="text-align:right;font-family:var(--font-mono);font-weight:600;">${label}</span>
      </div>
    `;
  }).join('');
}

function renderLifecycle() {
  const el = document.getElementById('lifecycle-pipeline');
  if (!el) return;
  el.innerHTML = LIFECYCLE.map((s, i) => `
    <div class="pipeline-step ${i === 0 ? 'active' : ''}" data-step="${i}">
      <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-taupe);">STAGE 0${i + 1}</div>
      <h4>${s.stage}</h4>
      <ul>${s.items.map(it => `<li>${it}</li>`).join('')}</ul>
    </div>
  `).join('');

  el.querySelectorAll('.pipeline-step').forEach(card => {
    card.addEventListener('click', () => {
      el.querySelectorAll('.pipeline-step').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });
}

let activeChangeCat = '전체';

function renderChanges() {
  const el = document.getElementById('changes-grid');
  if (!el) return;
  const filtered = CHANGES_10.filter(c => activeChangeCat === '전체' || c.cat === activeChangeCat);
  el.innerHTML = filtered.map(c => `
    <div class="change-card">
      <div class="change-card-top">
        <strong>${c.title}</strong>
        <span class="change-tag">${c.cat}</span>
      </div>
      <div class="before-after">
        <div class="ba-box">${c.before}</div>
        <span style="font-weight:700;color:var(--accent-terracotta);">→</span>
        <div class="ba-box after">${c.after}</div>
      </div>
    </div>
  `).join('');
}

function renderTimeline() {
  const el = document.getElementById('timeline-track');
  if (!el) return;
  el.innerHTML = MILESTONES.map((m, idx) => `
    <div class="milestone-card ${idx === 2 ? 'active' : ''}">
      <span class="milestone-pin">${m.date}</span>
      <h4>${m.title}</h4>
      <p>${m.desc}</p>
    </div>
  `).join('');

  el.querySelectorAll('.milestone-card').forEach(card => {
    card.addEventListener('click', () => {
      el.querySelectorAll('.milestone-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });
}

// ==========================================================================
// Init & Event Bindings
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderRevenueDonut();
  renderRevenueRateBars();
  renderDomainExplorer();
  renderAllSubtasksChart();
  renderLifecycle();
  renderChanges();
  renderTimeline();

  // Fiscal view toggle (Revenue vs Account)
  document.querySelectorAll('[data-fiscal-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-fiscal-tab]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.fiscalTab;
      document.getElementById('fiscal-revenue').style.display = target === 'revenue' ? 'grid' : 'none';
      document.getElementById('fiscal-account').style.display = target === 'account' ? 'block' : 'none';
    });
  });

  // 16 Subtasks sort toggle
  document.querySelectorAll('[data-sort]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-sort]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      subtasksSortBy = btn.dataset.sort;
      renderAllSubtasksChart();
    });
  });

  // 10 Changes filter
  document.querySelectorAll('[data-change-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-change-cat]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeChangeCat = btn.dataset.changeCat;
      renderChanges();
    });
  });
});
