import { bilibiliSeasonSections, bilibiliSeasonTitle } from './bilibiliSeason';

const ep13Section = bilibiliSeasonSections.find((s) => s.id === '第13期');
const ep13Parts = (ep13Section?.parts || []).map((p) => ({
  ...p,
  platform: 'bilibili',
}));

export const varietyEpisodes = [
  {
    id: 'whenever-possible-s5-e13',
    chapterNumber: 1,
    isBuiltIn: true,
    platform: 'bilibili',
    showTitle: '틈만나면,（只要有空）',
    episodeLabel: '第5季 E13 · 2026.11.10',
    title: '山本的二女兒與招財桌布傳說',
    guests: ['Jisoo 金智秀 (BLACKPINK)', 'Nayeon 林娜璉 (TWICE)'],
    hosts: ['劉在錫 (유재석)', '柳演錫 (유연석)'],
    levelNote: '適合會讀 40 音的初級學習者：聚焦高頻口語單字、連音規則與基礎過去式／假設文法',
    bvid: 'BV1oHWj6vEY7',
    sourceUrl: 'https://www.bilibili.com/video/BV1oHWj6vEY7/',
    seasonTitle: bilibiliSeasonTitle,
    seasonSections: bilibiliSeasonSections,
    parts: ep13Parts,
    scenes: [
      {
        id: 'scene-sanbon',
        partIndex: 0,
        partLabel: '13-1 (P1)',
        title: '13-1 · 山本の二女兒（산본의 둘째 딸）',
        summary: '一行人來到 Jisoo 童年居住的京畿道軍浦市山本洞。被問到是不是「山本的女兒」時，Jisoo 謙虛致敬金妍兒，柳演錫順勢幫大家排起名次。',
        dialogues: [
          {
            id: 'd1',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '산본에서 열 살까지 살았어요.',
            pronunciation: '산보네서 열 쌀까지 사라써요',
            pronunciationTip: '「산본에서」連音唸作 [산보네서]；「살았어요」連音唸作 [사라써요]。',
            chinese: '我在山本住到十歲。',
            grammar: {
              pattern: '名詞 + 에서 / 까지 + 動詞過去式 (-았/었어요)',
              explanation: '「에서」表示動作發生或居住的地點，「까지」表示時間或年齡的終點「直到…」。動詞「살다（居住）」加上過去式「-았어요」變成「살았어요（住過）」。',
            },
            words: [
              { id: 9001, word: '살다', pos: 'verb', meaning: '居住、生活', reading: '살다', conjugations: ['살아요', '살았어요', '살 거예요'], sentence: '산본에서 열 살까지 살았어요.', sentenceMeaning: '我在山本住到十歲。' },
              { id: 9002, word: '열 살', pos: 'noun', meaning: '十歲（固有數詞）', reading: '열 쌀', sentence: '열 살 때 이사했어요.', sentenceMeaning: '十歲的時候搬家了。' },
            ],
          },
          {
            id: 'd2',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '할머니가 작년까지 사셔서 계속 왔어요.',
            pronunciation: '할머니가 장년까지 사셔서 계속 와써요',
            pronunciationTip: '「작년」受鼻音化影響，ㄱ 遇 ㄴ 唸作 ㅇ，讀成 [장년]；「왔어요」連音為 [와써요]。',
            chinese: '奶奶住到去年為止，所以我一直都有常來。',
            grammar: {
              pattern: '-아/어서（表示原因：因為…所以…）',
              explanation: '「사셔서」是尊敬形「사시다（長輩居住）」加上原因連接詞尾「-어서」的縮寫，意思是「因為奶奶住在這邊，所以一直有來往」。',
            },
            words: [
              { id: 9003, word: '할머니', pos: 'noun', meaning: '奶奶、外婆', reading: '할머니', sentence: '할머니가 작년까지 사셔서 계속 왔어요.', sentenceMeaning: '奶奶住到去年為止，所以我一直都有常來。' },
              { id: 9004, word: '작년', pos: 'noun', meaning: '去年', reading: '장년', sentence: '작년에 한국에 갔어요.', sentenceMeaning: '去年去了韓國。' },
              { id: 9005, word: '계속', pos: 'adverb', meaning: '一直、持續地', reading: '계속', sentence: '계속 연습하고 있어요.', sentenceMeaning: '我一直在練習。' },
            ],
          },
          {
            id: 'd3',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '아니에요, 산본의 딸은 김연아 언니예요. 저는 행인 1이에요.',
            pronunciation: '아니에요, 산보네 따른 기며나 언니예요. 저는 행인 이리에요',
            pronunciationTip: '「의」作所有格助詞時常唸成 [에]，所以「산본의」讀作 [산보네]；「딸은」連音為 [따른]。',
            chinese: '不是啦，山本的女兒是金妍兒姊姊。我只是路人甲。',
            grammar: {
              pattern: '名詞 + 은/는 + 名詞 + 이에요/예요（A 是 B）',
              explanation: '最核心的初級介紹句型！名詞有尾音接「이에요」（행인 1이에요），沒尾音接「예요」（언니예요）。「아니에요」則是「不是」。',
            },
            words: [
              { id: 9006, word: '딸', pos: 'noun', meaning: '女兒', reading: '딸', sentence: '산본의 딸은 김연아 언니예요.', sentenceMeaning: '山本的女兒是金妍兒姊姊。' },
              { id: 9007, word: '행인', pos: 'noun', meaning: '路人、行人', reading: '행인', sentence: '저는 그냥 행인 1이에요.', sentenceMeaning: '我只是路人 1 號。' },
            ],
          },
          {
            id: 'd4',
            speaker: '柳演錫',
            speakerRole: '主持',
            speechLevel: '半語建議 (-자)',
            korean: '그럼 첫째 딸은 김연아, 둘째 딸은 지수로 하자!',
            pronunciation: '그럼 첫째 따른 기며나, 둘째 따른 지수로 하자',
            pronunciationTip: '「그럼」是「그러면（那麼）」的口語縮寫，韓綜聊天超高頻出現。',
            chinese: '那大女兒就當金妍兒，二女兒就當智秀吧！',
            grammar: {
              pattern: '名詞 + (으)로 하다（決定選…）+ -자（…吧）',
              explanation: '「~(으)로 하다」表示「決定選擇某個方案」（點餐也超好用，例如 커피로 할게요）。句尾「-자」是親近關係的提議「我們就這樣決定吧」。',
            },
            words: [
              { id: 9008, word: '첫째', pos: 'noun', meaning: '第一、老大', reading: '첫째', sentence: '첫째 딸은 김연아예요.', sentenceMeaning: '大女兒是金妍兒。' },
              { id: 9009, word: '둘째', pos: 'noun', meaning: '第二、老二', reading: '둘째', sentence: '둘째 딸은 지수로 하자!', sentenceMeaning: '二女兒就當智秀吧！' },
            ],
          },
        ],
      },
      {
        id: 'scene-friends',
        partIndex: 1,
        partLabel: '13-1 (P2)',
        title: '13-1 · 不同公司的十年摯友（연습생 시절 찐친）',
        summary: '同為 1995 年生的 Jisoo（YG）與 Nayeon（JYP），雖然分屬不同經紀公司，卻從練習生時期就互相聽說過對方是「王牌」，至今已是十年好友。',
        dialogues: [
          {
            id: 'd5',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '저희는 동갑이고 연습생 때부터 친했어요.',
            pronunciation: '저희는 동가비고 연습쌩 때부터 치내써요',
            pronunciationTip: '「동갑이고」連音為 [동가비고]；「친했어요」中 ㅎ 弱化並連音成 [치내써요]。',
            chinese: '我們是同齡朋友，從練習生時期就很要好。',
            grammar: {
              pattern: '-고（而且、並且）＋ 名詞 + 부터（從…開始）',
              explanation: '「동갑이다（同齡）」加「-고」連接兩個事實；「때부터」意為「從…的時候開始」，用來說明友情或習慣持續很久。',
            },
            words: [
              { id: 9010, word: '동갑', pos: 'noun', meaning: '同齡、同年出生', reading: '동갑', sentence: '저희는 95년생 동갑이에요.', sentenceMeaning: '我們是 95 年生的同齡人。' },
              { id: 9011, word: '연습생', pos: 'noun', meaning: '練習生', reading: '연습쌩', sentence: '연습생 때부터 친했어요.', sentenceMeaning: '從練習生時期就很要好。' },
              { id: 9012, word: '친하다', pos: 'adjective', meaning: '親近的、要好的', reading: '친하다', conjugations: ['친해요', '친했어요', '친할 거예요'], sentence: '둘이 정말 친해요.', sentenceMeaning: '兩個人真的很要好。' },
            ],
          },
          {
            id: 'd6',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '회사는 달랐는데 서로 잘 알고 지냈어요.',
            pronunciation: '회사는 달란는데 서로 잘 알고 지내써요',
            pronunciationTip: '「달랐는데」中 ㅆ 後接 ㄴ 會鼻音化成 ㄴ，唸作 [달란는데]。',
            chinese: '雖然公司不同，但我們一直很熟、常聯絡。',
            grammar: {
              pattern: '-았/었는데（雖然…但是…／背景鋪陳）',
              explanation: '「다르다（不同）」是不規則變化形容詞，過去式為「달랐다」，加上「-는데」帶出轉折：「雖然公司不一樣，但是…」。',
            },
            words: [
              { id: 9013, word: '다르다', pos: 'adjective', meaning: '不同的、不一樣的', reading: '다르다', conjugations: ['달라요', '달랐어요', '다를 거예요'], sentence: '회사는 달랐는데 정말 친해요.', sentenceMeaning: '雖然公司不同但非常要好。' },
              { id: 9014, word: '서로', pos: 'adverb', meaning: '彼此、互相', reading: '서로', sentence: '서로 잘 알고 지냈어요.', sentenceMeaning: '彼此一直很熟絡。' },
              { id: 9015, word: '지내다', pos: 'verb', meaning: '相處、過日子', reading: '지내다', conjugations: ['지내요', '지냈어요', '지낼 거예요'], sentence: '잘 지냈어요?', sentenceMeaning: '你過得好嗎？' },
            ],
          },
          {
            id: 'd7',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '연습생들 사이에서 쟤가 에이스래요, 이런 소문이 돌았어요.',
            pronunciation: '연습쌩들 사이에서 쟤가 에이스래요, 이런 소무니 도라써요',
            pronunciationTip: '「소문이」連音為 [소무니]；「돌았어요」連音為 [도라써요]。',
            chinese: '在練習生之間流傳著「聽說那個人是王牌喔」這樣的傳聞。',
            grammar: {
              pattern: '名詞 + (이)래요（聽說…）',
              explanation: '口語超常用的間接引語！把「라고 해요（大家說是…）」縮寫成「래요」。「쟤」則是「저 아이（那孩子）」的口語縮寫。',
            },
            words: [
              { id: 9016, word: '소문', pos: 'noun', meaning: '傳聞、風聲', reading: '소문', sentence: '좋은 소문이 돌았어요.', sentenceMeaning: '流傳著很好的風聲。' },
              { id: 9017, word: '돌다', pos: 'verb', meaning: '旋轉、流傳', reading: '돌다', conjugations: ['돌아요', '돌았어요', '돌 거예요'], sentence: '소문이 빨리 돌아요.', sentenceMeaning: '傳聞傳得很快。' },
            ],
          },
          {
            id: 'd8',
            speaker: 'Nayeon',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '같이 예능에 나오는 건 이번이 처음이에요.',
            pronunciation: '가치 예능에 나오는 건 이버니 처으미에요',
            pronunciationTip: '「같이」受口蓋音化影響，ㅌ 遇 ㅣ 唸作 ㅊ，讀成 [가치]！初級必背發音規則。',
            chinese: '一起上綜藝節目，這次是第一次呢。',
            grammar: {
              pattern: '動詞 + 는 건（…這件事）',
              explanation: '「-는 것은」在口語幾乎都會縮寫成「-는 건」。「예능에 나오는 건（上綜藝這件事）」讓整個動作變成主詞。',
            },
            words: [
              { id: 9018, word: '같이', pos: 'adverb', meaning: '一起', reading: '가치', sentence: '같이 예능에 나왔어요.', sentenceMeaning: '一起上了綜藝節目。' },
              { id: 9019, word: '예능', pos: 'noun', meaning: '綜藝節目', reading: '예능', sentence: '한국 예능을 자주 봐요.', sentenceMeaning: '我常看韓國綜藝節目。' },
              { id: 9020, word: '처음', pos: 'noun', meaning: '第一次、起初', reading: '처음', sentence: '이번이 처음이에요.', sentenceMeaning: '這次是第一次。' },
            ],
          },
        ],
      },
      {
        id: 'scene-trainee',
        partIndex: 2,
        partLabel: '13-1 (P3)',
        title: '13-1 · 高二 vs 國三與月末評價（월말평가의 추억）',
        summary: '聊起練習生資歷，Jisoo 說自己高二才進公司、之前好好享受了學校生活；Nayeon 則是國三入社苦練 6 年才出道，劉在錫也提到令人緊張的月末評價。',
        dialogues: [
          {
            id: 'd9',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '저는 고2 때 연습생을 시작해서 오히려 좋았어요.',
            pronunciation: '저는 고이 때 연습쌩을 시자캐서 오히려 조아써요',
            pronunciationTip: '「시작해서」中 ㄱ + ㅎ 合併成激音 ㅋ，讀作 [시자캐서]；「좋았어요」中 ㅎ 脫落唸作 [조아써요]。',
            chinese: '我是高二時才開始當練習生的，反而覺得這樣很好。',
            grammar: {
              pattern: '時間 + 때（在…的時候）',
              explanation: '「고2 때（高二的時候）」是聊過去經歷必用的時間副詞。「오히려（反而）」用在結果出乎意料、比想像中好時非常自然。',
            },
            words: [
              { id: 9021, word: '시작하다', pos: 'verb', meaning: '開始', reading: '시자카다', conjugations: ['시작해요', '시작했어요', '시작할 거예요'], sentence: '한국어 공부를 시작했어요.', sentenceMeaning: '我開始學韓文了。' },
              { id: 9022, word: '오히려', pos: 'adverb', meaning: '反而、倒不如說', reading: '오히려', sentence: '늦게 시작해서 오히려 좋았어요.', sentenceMeaning: '晚一點開始反而更好。' },
            ],
          },
          {
            id: 'd10',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '그전까지 학교도 다니고 수학여행도 다 갔어요.',
            pronunciation: '그전까지 학교도 다니고 수항녀행도 다 가써요',
            pronunciationTip: '「수학여행」連讀時常出現鼻音化，唸作 [수항녀행]；「갔어요」為 [가써요]。',
            chinese: '在那之前我都有正常上學，連畢業旅行也都去了。',
            grammar: {
              pattern: '名詞 + 도（也）＋ 動詞 + 고（又…又…）',
              explanation: '重複使用「~도 ...고 ~도 ...」能輕鬆列舉多件做過的事：「也去上學、也去了校外教學」。',
            },
            words: [
              { id: 9023, word: '다니다', pos: 'verb', meaning: '就讀、通勤、經常往返', reading: '다니다', conjugations: ['다녀요', '다녔어요', '다닐 거예요'], sentence: '학교에 열심히 다녀요.', sentenceMeaning: '很認真去上學。' },
              { id: 9024, word: '수학여행', pos: 'noun', meaning: '校外教學、畢業旅行', reading: '수항녀행', sentence: '수학여행을 제주도로 갔어요.', sentenceMeaning: '畢業旅行去了濟州島。' },
            ],
          },
          {
            id: 'd11',
            speaker: 'Nayeon',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '저는 중3 때 들어가서 6년 연습하고 데뷔했어요.',
            pronunciation: '저는 중삼 때 드러가서 융년 연습하고 데뷔해써요',
            pronunciationTip: '「들어가서」連音為 [드러가서]；「6년」中 ㄱ 遇 ㄴ 鼻音化成 ㅇ，唸作 [융년]！',
            chinese: '我是國三的時候進去（公司），練習了六年才出道。',
            grammar: {
              pattern: '動詞 + 아/어서（先做 A 接著做 B）＋ 動詞 + 고',
              explanation: '這句同時串起三個時間順序動作：進去公司（들어가서）→ 練習六年（연습하고）→ 出道（데뷔했어요），非常適合模仿用來介紹自己的經歷。',
            },
            words: [
              { id: 9025, word: '들어가다', pos: 'verb', meaning: '進入、入社', reading: '드러가다', conjugations: ['들어가요', '들어갔어요', '들어갈 거예요'], sentence: '회사에 들어갔어요.', sentenceMeaning: '進了公司。' },
              { id: 9026, word: '연습하다', pos: 'verb', meaning: '練習', reading: '연스파다', conjugations: ['연습해요', '연습했어요', '연습할 거예요'], sentence: '매일 30분씩 연습해요.', sentenceMeaning: '每天練習 30 分鐘。' },
            ],
          },
          {
            id: 'd12',
            speaker: '劉在錫',
            speakerRole: '主持',
            speechLevel: '敬語反問 (-잖아요)',
            korean: '월말평가에서 안 되면 오늘까지라고 하잖아요.',
            pronunciation: '월말평가에서 안 되면 오늘까지라고 하잖아요',
            pronunciationTip: '「하잖아요」在日常快語速中常聽起來像 [하자나요]（ㅎ 弱化）。',
            chinese: '月末評價如果沒過的話，不是會說「就到今天為止」嗎。',
            grammar: {
              pattern: '-(으)면（如果…的話）＋ -잖아요（不是…嗎）',
              explanation: '「안 되면」= 如果不行／沒過的話；「-잖아요」是韓綜主持人和聊天中出現率最高的語尾之一，用來徵求對方認同「對吧、不是這樣嗎」。',
            },
            words: [
              { id: 9027, word: '월말평가', pos: 'noun', meaning: '月末評價、月底考核', reading: '월말평가', sentence: '월말평가가 제일 긴장돼요.', sentenceMeaning: '月末評價最讓人緊張。' },
              { id: 9028, word: '안 되다', pos: 'verb', meaning: '不行、失敗、沒過關', reading: '안 되다', conjugations: ['안 돼요', '안 됐어요', '안 될 거예요'], sentence: '연습 안 하면 안 돼요.', sentenceMeaning: '不練習的話不行喔。' },
            ],
          },
        ],
      },
      {
        id: 'scene-wallpaper',
        partIndex: 2,
        partLabel: '13-1 (P3)',
        title: '13-1 · 招財桌布爆笑軼事（금전운 배경화면）',
        summary: '柳演錫聽說「把娜璉照片設成手機桌布會帶來財運」，竟然真的換了幾天！結果被美容室工作人員投以奇怪的眼神只好換回原圖，全場笑翻。',
        dialogues: [
          {
            id: 'd13',
            speaker: '柳演錫',
            speakerRole: '主持',
            speechLevel: '敬語 (-요)',
            korean: '나연 씨 사진을 배경화면으로 해 두면 돈이 들어온대요.',
            pronunciation: '나연 씨 사지늘 배경화며느로 해 두면 도니 드러온대요',
            pronunciationTip: '「사진을」[사지늘]、「돈이」[도니]、「들어온대요」[드러온대요]，滿滿的基礎連音練習！',
            chinese: '聽說把娜璉小姐的照片設成桌布的話，錢就會進來。',
            grammar: {
              pattern: '-아/어 두다（事先做好…並維持狀態）＋ -ㄴ/는대요（聽說…）',
              explanation: '「해 두다」表示做了之後「一直放著維持原狀」（把桌布設好放著）。句尾「들어온대요」是「들어온다고 해요（聽說會進來）」的口語縮寫。',
            },
            words: [
              { id: 9029, word: '배경화면', pos: 'noun', meaning: '手機／電腦桌布、背景畫面', reading: '배경화면', sentence: '휴대폰 배경화면을 바꿨어요.', sentenceMeaning: '我換了手機桌布。' },
              { id: 9030, word: '금전운', pos: 'noun', meaning: '財運、金錢運', reading: '금저눈', sentence: '올해 금전운이 좋았으면 좋겠어요.', sentenceMeaning: '希望今年財運很好。' },
              { id: 9031, word: '들어오다', pos: 'verb', meaning: '進來、（錢／運氣）進帳', reading: '드러오다', conjugations: ['들어와요', '들어왔어요', '들어올 거예요'], sentence: '돈이 많이 들어왔어요.', sentenceMeaning: '進帳了很多錢。' },
            ],
          },
          {
            id: 'd14',
            speaker: 'Nayeon',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '장난으로 했던 얘기인데 진짜 돈을 주웠다는 사람들이 많았어요.',
            pronunciation: '장나느로 해떤 얘기인데 진짜 도늘 주웓따는 사람들이 마나써요',
            pronunciationTip: '「장난으로」連音為 [장나느로]；「많았어요」中 ㅎ 脫落、ㄴ 連音唸作 [마나써요]。',
            chinese: '原本只是開玩笑說的話，結果真的在路上撿到錢的人超多。',
            grammar: {
              pattern: '名詞 + (으)로（作為…／用…方式）',
              explanation: '「장난으로」= 開玩笑地。「얘기」是「이야기（故事、話語）」的日常縮寫，幾乎所有韓國人口語都說「얘기」。',
            },
            words: [
              { id: 9032, word: '장난', pos: 'noun', meaning: '玩笑、惡作劇', reading: '장난', sentence: '그냥 장난으로 말했어요.', sentenceMeaning: '只是開玩笑說說的。' },
              { id: 9033, word: '줍다', pos: 'verb', meaning: '撿起、拾獲（ㅂ不規則）', reading: '줍따', conjugations: ['주워요', '주웠어요', '주울 거예요'], sentence: '길에서 돈을 주웠어요.', sentenceMeaning: '在路上撿到錢了。' },
            ],
          },
          {
            id: 'd15',
            speaker: '柳演錫',
            speakerRole: '主持',
            speechLevel: '敬語回想 (-더라고요)',
            korean: '숍 스태프들이 이상하게 쳐다보더라고요. 그래서 바꿨어요.',
            pronunciation: '숍 스태프드리 이상하게 쳐다보더라고요. 그래서 바꿔써요',
            pronunciationTip: '「그래서（所以）」與「바꿨어요（換掉了）」都是日常對話最實用的高頻詞。',
            chinese: '結果美容室的工作人員都用奇怪的眼神看我呢。所以我後來換掉了。',
            grammar: {
              pattern: '-더라고요（親身經歷後的回想：我發現當時…呢）',
              explanation: '韓綜講笑話與分享親身經歷必殺語尾！用在「我親眼看到／親身感受到對方當時竟然那樣」的語境，講出來立刻超道地。',
            },
            words: [
              { id: 9034, word: '이상하다', pos: 'adjective', meaning: '奇怪的', reading: '이상하다', conjugations: ['이상해요', '이상했어요', '이상할 거예요'], sentence: '사람들이 이상하게 쳐다봐요.', sentenceMeaning: '大家用奇怪的眼神看我。' },
              { id: 9035, word: '바꾸다', pos: 'verb', meaning: '更換、改變', reading: '바꾸다', conjugations: ['바꿔요', '바꿨어요', '바꿀 거예요'], sentence: '배경화면을 결국 바꿨어요.', sentenceMeaning: '最後還是換掉桌布了。' },
            ],
          },
          {
            id: 'd16',
            speaker: '柳演錫',
            speakerRole: '主持',
            speechLevel: '敬語承諾 (-ㄹ게요)',
            korean: '오늘 게임에 성공하면 꼭 같이 인증샷 찍을게요!',
            pronunciation: '오늘 게이메 성공하면 꼭 가치 인증샷 찌글게요',
            pronunciationTip: '「찍을게요」連音唸作 [찌글게요]；「인증샷」是韓國超流行的外來語複合詞（認證＋shot）。',
            chinese: '今天遊戲如果成功的話，我一定會一起拍認證照的！',
            grammar: {
              pattern: '動詞 + (으)ㄹ게요（向對方表達意志／約定：我會…）',
              explanation: '用在主動向聽者做出承諾或表態，例如「열심히 공부할게요（我會認真讀書的）」、「사진 찍을게요（我來拍照）」。',
            },
            words: [
              { id: 9036, word: '성공하다', pos: 'verb', meaning: '成功', reading: '성공하다', conjugations: ['성공해요', '성공했어요', '성공할 거예요'], sentence: '이번 게임은 꼭 성공할 거예요!', sentenceMeaning: '這次遊戲一定會成功的！' },
              { id: 9037, word: '인증샷', pos: 'noun', meaning: '認證照、打卡合照', reading: '인증샷', sentence: '같이 인증샷 찍어요!', sentenceMeaning: '一起拍張認證照吧！' },
            ],
          },
        ],
      },
      {
        id: 'scene-running-crew',
        partIndex: 3,
        partLabel: '13-2',
        title: '13-2 · 上班族路跑社團登場（직장인 러닝 크루）',
        summary: '一行人拜訪第一位「空隙主人」——活力滿滿的上班族路跑社團！聊聊下班後為什麼愛上跑步，並揭曉第一個專屬任務「嘩啦啦跑鞋盒」。',
        dialogues: [
          {
            id: 'd17',
            speaker: '劉在錫',
            speakerRole: '主持',
            speechLevel: '敬語 (-요)',
            korean: '퇴근하고 다 같이 모여서 달리기를 하시는 거예요?',
            pronunciation: '퇴근하고 다 가치 모여서 달리기를 하시는 거예요',
            pronunciationTip: '「같이」照例唸作 [가치]；「하시는 거예요?」用來親切地確認對方是不是正在做某件事。',
            chinese: '大家是下班後聚在一起跑步的嗎？',
            grammar: {
              pattern: '動詞 + -(으)시는 거예요?（您是…的嗎？禮貌確認）',
              explanation: '把動詞加上尊敬「-(으)시-」再接「-는 거예요?」，是向初次見面的對象提問時既自然又有禮貌的萬用句型。',
            },
            words: [
              { id: 9038, word: '퇴근하다', pos: 'verb', meaning: '下班', reading: '퇴근하다', conjugations: ['퇴근해요', '퇴근했어요', '퇴근할 거예요'], sentence: '퇴근하고 운동하러 가요.', sentenceMeaning: '下班後去運動。' },
              { id: 9039, word: '모이다', pos: 'verb', meaning: '聚集、集合', reading: '모이다', conjugations: ['모여요', '모였어요', '모일 거예요'], sentence: '주말에 친구들이랑 모여요.', sentenceMeaning: '週末和朋友們聚在一起。' },
              { id: 9040, word: '달리기', pos: 'noun', meaning: '跑步、慢跑', reading: '달리기', sentence: '아침마다 달리기를 해요.', sentenceMeaning: '每天早上都去跑步。' },
            ],
          },
          {
            id: 'd18',
            speaker: '空隙主人',
            speakerRole: '市民',
            speechLevel: '敬語 (-요)',
            korean: '혼자 뛰면 힘든데 같이 뛰면 스트레스가 다 풀려요.',
            pronunciation: '혼자 뛰면 힘든데 가치 뛰면 스트레스가 다 풀려요',
            pronunciationTip: '「풀려요」中 ㄹ 遇 ㄹ 發滑順的流音 [풀려요]，表示壓力「解開、釋放」了。',
            chinese: '一個人跑會覺得很累，但大家一起跑的話壓力就全都釋放了。',
            grammar: {
              pattern: '動詞/形容詞 + -(으)면 … -는데（如果 A 會…，但是 B 就…）',
              explanation: '用「혼자（獨自）」對比「같이（一起）」，是韓文口語最容易套用的對比句型，套進讀書、吃飯、旅遊都超好用！',
            },
            words: [
              { id: 9041, word: '혼자', pos: 'adverb', meaning: '獨自、一個人', reading: '혼자', sentence: '혼자 밥을 먹었어요.', sentenceMeaning: '一個人吃了飯。' },
              { id: 9042, word: '뛰다', pos: 'verb', meaning: '跑、跳躍', reading: '뛰다', conjugations: ['뛰어요', '뛰었어요', '뛸 거예요'], sentence: '공원에서 같이 뛰어요.', sentenceMeaning: '一起在公園跑步吧。' },
              { id: 9043, word: '스트레스가 풀리다', pos: 'verb', meaning: '壓力得到釋放、紓壓', reading: '스트레스가 풀리다', conjugations: ['풀려요', '풀렸어요', '풀릴 거예요'], sentence: '매운 음식을 먹으면 스트레스가 풀려요.', sentenceMeaning: '吃辣的食物就能紓壓。' },
            ],
          },
          {
            id: 'd19',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '우와, 에너지가 진짜 넘치셔서 저희도 기분이 좋아져요!',
            pronunciation: '우와, 에너지가 진짜 넘치셔서 저희도 기부니 조아져요',
            pronunciationTip: '「기분이」連音為 [기부니]；「좋아져요」中 ㅎ 不發音，唸作 [조아져요]。',
            chinese: '哇，大家真的活力滿滿，連我們的心情都跟著變好了！',
            grammar: {
              pattern: '形容詞 + -아/어지다（變得越來越…）',
              explanation: '「좋다（好）」加上「-아지다」變成「좋아지다（變好）」。同樣用法如「추워지다（變冷）」、「예뻐지다（變漂亮）」。',
            },
            words: [
              { id: 9044, word: '넘치다', pos: 'verb', meaning: '溢出、洋溢、滿滿的', reading: '넘치다', conjugations: ['넘쳐요', '넘쳤어요', '넘칠 거예요'], sentence: '자신감이 넘쳐요.', sentenceMeaning: '自信滿滿。' },
              { id: 9045, word: '기분', pos: 'noun', meaning: '心情、情緒', reading: '기분', sentence: '오늘 기분이 정말 좋아요.', sentenceMeaning: '今天心情真的很好。' },
            ],
          },
          {
            id: 'd20',
            speaker: '柳演錫',
            speakerRole: '主持',
            speechLevel: '敬語 (-요)',
            korean: '첫 번째 미션은 운동화를 던져서 상자를 쓰러뜨리는 거예요.',
            pronunciation: '첫 번째 미셔는 운동화를 던져서 상자를 쓰러뜨리는 거예요',
            pronunciationTip: '「미션은」連音為 [미셔는]；「운동화」是「運動＋鞋（화）」，記住「화」字就能舉一反三（구두/운동화/슬리퍼）。',
            chinese: '第一個任務是丟出運動鞋，把鞋盒擊倒。',
            grammar: {
              pattern: '序數詞 + 번째（第…個）＋ 動詞 + -아/어서（用某種動作手段來做…）',
              explanation: '「첫 번째（第一個）」、「두 번째（第二個）」、「세 번째（第三個）」看韓綜玩遊戲每集必聽！',
            },
            words: [
              { id: 9046, word: '운동화', pos: 'noun', meaning: '運動鞋、球鞋', reading: '운동화', sentence: '새 운동화를 샀어요.', sentenceMeaning: '買了新球鞋。' },
              { id: 9047, word: '던지다', pos: 'verb', meaning: '丟、投擲', reading: '던지다', conjugations: ['던져요', '던졌어요', '던질 거예요'], sentence: '공을 멀리 던졌어요.', sentenceMeaning: '把球丟得很遠。' },
              { id: 9048, word: '상자', pos: 'noun', meaning: '箱子、盒子', reading: '상자', sentence: '신발 상자를 쌓아 놓았어요.', sentenceMeaning: '把鞋盒疊放好了。' },
            ],
          },
        ],
      },
      {
        id: 'scene-shoe-game',
        partIndex: 4,
        partLabel: '13-3',
        title: '13-3 · 嘩啦啦跑鞋盒：紅盒攻防與機會卡（와르르 러닝화）',
        summary: '挑戰正式開打！大家在第 2 次嘗試就帥氣過了 1 階段、第 6 次拿下 2 階段；進入必須避開「紅色鞋盒」的超高難度 3 階段後，連機會卡都用上了！',
        dialogues: [
          {
            id: 'd21',
            speaker: 'Nayeon',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '와, 두 번째 만에 바로 성공했어요! 감이 왔어요!',
            pronunciation: '와, 두 번째 마네 바로 성공해써요! 가미 와써요',
            pronunciationTip: '「만에」連音為 [마네]；「감이 왔어요」連音為 [가미 와써요]，意思是「抓到感覺／手感來了」。',
            chinese: '哇，才第二次就立刻成功了！手感來了！',
            grammar: {
              pattern: '時間/次數 + 만에（隔了…之後／只花…次就…）',
              explanation: '「두 번째 만에」＝「才第二次就…」。生活中超常用：「오랜만에（好久不見／隔了好久）」、「3년 만에（隔了三年）」。',
            },
            words: [
              { id: 9049, word: '바로', pos: 'adverb', meaning: '立刻、馬上、正是', reading: '바로', sentence: '지금 바로 출발할게요.', sentenceMeaning: '我現在馬上出發。' },
              { id: 9050, word: '감이 오다', pos: 'verb', meaning: '抓到感覺、有手感了', reading: '가미 오다', conjugations: ['감이 와요', '감이 왔어요', '감이 올 거예요'], sentence: '이제 좀 감이 와요!', sentenceMeaning: '現在有點抓到感覺了！' },
            ],
          },
          {
            id: 'd22',
            speaker: '柳演錫',
            speakerRole: '主持',
            speechLevel: '敬語提醒 (-아야 돼요)',
            korean: '3단계는 가운데 빨간색 상자를 꼭 피해야 돼요.',
            pronunciation: '삼단계는 가운데 빨간색 쌍자를 꼭 피해야 돼요',
            pronunciationTip: '「빨간색（紅色）」的尾音 ㄱ 後面接 ㅅ 時會硬音化，唸起來像 [빨간색 쌍자]。',
            chinese: '第 3 階段一定要避開中間的紅色盒子才行。',
            grammar: {
              pattern: '動詞 + -아/어야 되다（必須…才行）',
              explanation: '表示義務或規則：「피하다（避開）」＋「-야 돼요」＝「必須避開」。口語中「-아야 돼요」比書面的「-아야 해요」更常聽到。',
            },
            words: [
              { id: 9051, word: '단계', pos: 'noun', meaning: '階段、關卡', reading: '단계', sentence: '드디어 마지막 단계예요.', sentenceMeaning: '終於來到最後一關了。' },
              { id: 9052, word: '빨간색', pos: 'noun', meaning: '紅色', reading: '빨간색', sentence: '빨간색 상자는 건드리면 안 돼요.', sentenceMeaning: '不可以碰到紅色的箱子。' },
              { id: 9053, word: '피하다', pos: 'verb', meaning: '避開、躲開', reading: '피하다', conjugations: ['피해요', '피했어요', '피할 거예요'], sentence: '비를 피해서 카페에 들어갔어요.', sentenceMeaning: '為了躲雨進了咖啡廳。' },
            ],
          },
          {
            id: 'd23',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '잠깐만요! 지금 찬스를 쓰는 게 좋을 것 같아요.',
            pronunciation: '잠깐만뇨! 지금 찬스를 쓰는 게 조을 껏 가타요',
            pronunciationTip: '「좋을 것 같아요」在口語裡 ㅎ 脫落＋連音，唸作 [조을 껏 가타요]，是韓國人表達「我覺得好像…」的最高頻句型！',
            chinese: '等一下！現在用機會卡好像比較好。',
            grammar: {
              pattern: '動詞 + -는 게 좋을 것 같아요（做…好像比較好）',
              explanation: '委婉提出建議的神級句型！想建議朋友去吃什麼或怎麼做，只要把動詞放進「-는 게 좋을 것 같아요」就超有禮貌又道地。',
            },
            words: [
              { id: 9054, word: '잠깐만', pos: 'adverb', meaning: '稍等一下、等一下', reading: '잠깐만', sentence: '잠깐만 기다려 주세요.', sentenceMeaning: '請稍微等一下。' },
              { id: 9055, word: '쓰다', pos: 'verb', meaning: '使用、花費、寫', reading: '쓰다', conjugations: ['써요', '썼어요', '쓸 거예요'], sentence: '찬스를 아껴서 써야 돼요.', sentenceMeaning: '機會卡要省著用才行。' },
            ],
          },
          {
            id: 'd24',
            speaker: '劉在錫',
            speakerRole: '主持',
            speechLevel: '敬語感嘆 (-네요)',
            korean: '아이고, 진짜 아깝네요! 조금만 더 왼쪽이었으면 됐는데!',
            pronunciation: '아이고, 진짜 아깝네요! 조그만 더 왼쪽이어쓰면 됀는데',
            pronunciationTip: '「아깝네요」中 ㅂ 遇 ㄴ 鼻音化成 ㅁ，實際唸作 [아깜네요]！超常在比賽差一點點時聽到。',
            chinese: '哎呀，真的太可惜了！再往左邊一點點就成功了說！',
            grammar: {
              pattern: '形容詞 + -네요（當下親身感受到的感嘆：真…啊！）',
              explanation: '「아깝다（可惜）」加「-네요」表達當下的惋惜；「왼쪽（左邊）」「오른쪽（右邊）」也是日常指路與玩遊戲必背方位詞。',
            },
            words: [
              { id: 9056, word: '아깝다', pos: 'adjective', meaning: '可惜的、捨不得的（ㅂ不規則）', reading: '아깝따', conjugations: ['아까워요', '아까웠어요', '아까울 거예요'], sentence: '한 점 차이로 져서 너무 아까워요.', sentenceMeaning: '差一分輸了好可惜。' },
              { id: 9057, word: '왼쪽', pos: 'noun', meaning: '左邊', reading: '왼쪽', sentence: '왼쪽으로 조금만 가 주세요.', sentenceMeaning: '請往左邊走一點點。' },
            ],
          },
        ],
      },
      {
        id: 'scene-lunch',
        partIndex: 5,
        partLabel: '13-4',
        title: '13-4 · 山本美食午餐：刀削麵與大麥飯（산본 맛집 점심）',
        summary: '結束第一輪激戰後，四人來到山本洞超人氣在地美食餐廳吃午餐！點了蛤蜊刀削麵、紫蘇馬鈴薯麵疙瘩與蘿蔔葉大麥飯，順便學最實用的韓國餐廳點餐與美食評語。',
        dialogues: [
          {
            id: 'd25',
            speaker: '劉在錫',
            speakerRole: '主持',
            speechLevel: '敬語 (-세요)',
            korean: '사장님, 여기 바지락 칼국수랑 들깨 감자옹심이 주세요!',
            pronunciation: '사장님, 여기 바지락 칼국쑤랑 들깨 감자옹심이 주세요',
            pronunciationTip: '「칼국수」中 ㄱ 遇 ㅅ 會硬音化，唸作 [칼국쑤]；餐廳叫老闆說「사장님」或「저기요」最自然。',
            chinese: '老闆，這邊請給我們蛤蜊刀削麵和紫蘇馬鈴薯麵疙瘩！',
            grammar: {
              pattern: '名詞 + (이)랑 名詞 + 주세요（請給我 A 和 B）',
              explanation: '口語點餐必背！「~(이)랑」＝「和、跟」（有尾音加 이랑，沒尾音加 랑），最後加上「주세요（請給我）」走遍韓國餐廳都能點菜。',
            },
            words: [
              { id: 9058, word: '칼국수', pos: 'noun', meaning: '韓式刀削麵', reading: '칼국쑤', sentence: '비 오는 날에는 칼국수가 생각나요.', sentenceMeaning: '下雨天就會想吃刀削麵。' },
              { id: 9059, word: '바지락', pos: 'noun', meaning: '蛤蜊、海瓜子', reading: '바지락', sentence: '바지락이 정말 많이 들어 있어요.', sentenceMeaning: '裡面放了好多蛤蜊。' },
              { id: 9060, word: '사장님', pos: 'noun', meaning: '老闆、店長', reading: '사장님', sentence: '사장님, 물 좀 주세요.', sentenceMeaning: '老闆，請給我一點水。' },
            ],
          },
          {
            id: 'd26',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '열무 보리밥도 하나 시킬까요? 다 같이 나눠 먹어요!',
            pronunciation: '열무 보리밥또 하나 시킬까요? 다 가치 나눠 머거요',
            pronunciationTip: '「먹어요」連音為 [머거요]；「시킬까요?」中 까요 尾音自然上揚表示溫柔詢問意見。',
            chinese: '我們也點一份蘿蔔葉大麥飯嗎？大家一起分著吃吧！',
            grammar: {
              pattern: '動詞 + -(으)ㄹ까요?（我們要不要…呢？）',
              explanation: '跟朋友一起吃飯、逛街討論決定時最常用的問句：「시킬까요?（要點嗎？）」、「갈까요?（要走了嗎？）」。',
            },
            words: [
              { id: 9061, word: '시키다', pos: 'verb', meaning: '點餐、叫外送、吩咐', reading: '시키다', conjugations: ['시켜요', '시켰어요', '시킬 거예요'], sentence: '메뉴를 뭐 시킬까요?', sentenceMeaning: '要點什麼菜呢？' },
              { id: 9062, word: '나눠 먹다', pos: 'verb', meaning: '分著吃、一起分享吃', reading: '나눠 먹따', conjugations: ['나눠 먹어요', '나눠 먹었어요', '나눠 먹을 거예요'], sentence: '디저트를 친구랑 나눠 먹었어요.', sentenceMeaning: '和朋友分著吃了甜點。' },
            ],
          },
          {
            id: 'd27',
            speaker: '柳演錫',
            speakerRole: '主持',
            speechLevel: '敬語 (-요)',
            korean: '와, 국물이 진짜 시원하고 면이 쫄깃쫄깃해요!',
            pronunciation: '와, 궁무리 진짜 시원하고 며니 쫄긷쫄기타에요',
            pronunciationTip: '「국물이」中 ㄱ 遇 ㅁ 鼻音化成 ㅇ，唸作 [궁무리]！韓國人喝「熱湯」誇獎好喝順口時也說「시원하다（爽口清甜）」，不是指冰涼喔！',
            chinese: '哇，湯頭真的超清甜爽口，而且麵條好 Q 彈！',
            grammar: {
              pattern: '形容詞 + -고（既…又…）＋ 韓國文化詞「시원하다」',
              explanation: '初學者最常誤會的單字：「시원하다」對天氣指涼爽，對熱湯指「喝下去通體舒暢、鮮美爽口」，看韓綜吃播一定常聽到！',
            },
            words: [
              { id: 9063, word: '국물', pos: 'noun', meaning: '湯頭、湯汁', reading: '궁물', sentence: '국물이 정말 진하고 맛있어요.', sentenceMeaning: '湯頭真的很濃郁好喝。' },
              { id: 9064, word: '시원하다', pos: 'adjective', meaning: '（熱湯）爽口鮮甜、（天氣）涼爽', reading: '시원하다', conjugations: ['시원해요', '시원했어요', '시원할 거예요'], sentence: '바지락 국물이 끝내주게 시원해요.', sentenceMeaning: '蛤蜊湯頭鮮甜到不行。' },
              { id: 9065, word: '쫄깃하다', pos: 'adjective', meaning: 'Q 彈有嚼勁的', reading: '쫄기타다', conjugations: ['쫄깃해요', '쫄깃했어요', '쫄깃할 거예요'], sentence: '감자옹심이가 정말 쫄깃해요.', sentenceMeaning: '馬鈴薯麵疙瘩真的好 Q 彈。' },
            ],
          },
          {
            id: 'd28',
            speaker: 'Nayeon',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '배고팠는데 든든하게 먹으니까 힘이 다시 나요!',
            pronunciation: '배고팠는데 든든하게 머그니까 히미 다시 나요',
            pronunciationTip: '「먹으니까」連音為 [머그니까]；「힘이」連音為 [히미]。',
            chinese: '剛剛肚子好餓，飽餐一頓之後力氣又回來了！',
            grammar: {
              pattern: '動詞 + -(으)니까（因為做了…之後，結果發現…）',
              explanation: '「먹으니까（因為吃了）」、「보니까（一看才發現）」，後面常接上親身感受或結果。',
            },
            words: [
              { id: 9066, word: '배고프다', pos: 'adjective', meaning: '肚子餓的（ㅡ不規則）', reading: '배고프다', conjugations: ['배고파요', '배고팠어요', '배고플 거예요'], sentence: '점심시간이라서 너무 배고파요.', sentenceMeaning: '到了午餐時間肚子好餓。' },
              { id: 9067, word: '든든하다', pos: 'adjective', meaning: '飽足的、踏實可靠的', reading: '든든하다', conjugations: ['든든해요', '든든했어요', '든든할 거예요'], sentence: '아침을 든든하게 먹었어요.', sentenceMeaning: '早餐吃得很飽足。' },
            ],
          },
        ],
      },
      {
        id: 'scene-coffee',
        partIndex: 6,
        partLabel: '13-5',
        title: '13-5 · 咖啡廳大戰：毒藥濃美式 vs 大麥茶淡美式（커피 취향）',
        summary: '飯後四人到咖啡廳喝一杯，意外發現超反差咖啡口味！娜璉跟劉在錫一樣都愛「像大麥茶般透明的超淡美式」，而 Jisoo 則是必加濃縮的「毒藥級濃咖啡派」。',
        dialogues: [
          {
            id: 'd29',
            speaker: 'Nayeon',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '저는 아메리카노를 아주 연하게 마셔요. 거의 보리차 수준이에요!',
            pronunciation: '저는 아메리카노를 아주 여나게 마셔요. 거의 보리차 수주이에요',
            pronunciationTip: '「연하게」中 ㅎ 弱化並連音，聽起來像 [여나게]；去韓國咖啡廳想點淡一點就說「연하게 해 주세요」！',
            chinese: '我美式咖啡都喝非常淡。簡直是大麥茶等級！',
            grammar: {
              pattern: '形容詞 + -게（把形容詞變成副詞：…地）',
              explanation: '超實用咖啡廳點餐變化！「연하다（淡的）」→「연하게（淡一點地）」；「진하다（濃的）」→「진하게（濃一點地）」；「따뜻하게（熱的）」。',
            },
            words: [
              { id: 9068, word: '연하다', pos: 'adjective', meaning: '（咖啡／茶）淡的、清淡的', reading: '연하다', conjugations: ['연해요', '연했어요', '연할 거예요'], sentence: '커피를 좀 연하게 해 주세요.', sentenceMeaning: '咖啡請幫我做淡一點。' },
              { id: 9069, word: '보리차', pos: 'noun', meaning: '大麥茶', reading: '보리차', sentence: '한국 식당에서는 보리차를 자주 줘요.', sentenceMeaning: '韓國餐廳常會給大麥茶。' },
            ],
          },
          {
            id: 'd30',
            speaker: '劉在錫',
            speakerRole: '主持',
            speechLevel: '敬語 (-요)',
            korean: '어? 나연 씨도 저랑 취향이 똑같네요! 저도 투명한 커피 좋아해요.',
            pronunciation: '어? 나연 씨도 저랑 취향이 똑깐네요! 저도 투명한 커피 조아해요',
            pronunciationTip: '「똑같네요」中 ㅌ 遇 ㄴ 鼻音化成 ㄴ，讀成 [똑깐네요]；「좋아해요」[조아해요]。',
            chinese: '咦？娜璉小姐的口味也跟我一模一樣呢！我也喜歡透明系咖啡。',
            grammar: {
              pattern: '名詞 + (이)랑 똑같다（跟…一模一樣）',
              explanation: '聊興趣、口味、想法發現跟對方完全合拍時必用：「저랑 취향이 똑같아요!（跟我品味一模一樣！）」。',
            },
            words: [
              { id: 9070, word: '취향', pos: 'noun', meaning: '取向、品味、喜好', reading: '취향', sentence: '음악 취향이 서로 잘 맞아요.', sentenceMeaning: '彼此的音樂品味很合。' },
              { id: 9071, word: '똑같다', pos: 'adjective', meaning: '一模一樣的、完全相同的', reading: '똑깓따', conjugations: ['똑같아요', '똑같았어요', '똑같을 거예요'], sentence: '어제랑 오늘 날씨가 똑같아요.', sentenceMeaning: '昨天跟今天的天氣一模一樣。' },
            ],
          },
          {
            id: 'd31',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '저는 반대로 사약처럼 진하게 마셔요. 샷 추가는 기본이에요!',
            pronunciation: '저는 반대로 사약처럼 지하게 마셔요. 샷 추가는 기보니에요',
            pronunciationTip: '「진하게」中 ㅎ 弱化唸作 [지나게]；「기본이에요」連音為 [기보니에요]。「사약（賜藥／毒藥）」是韓國人形容超苦超濃咖啡的搞笑比喻！',
            chinese: '我剛好相反，我喝得跟毒藥一樣濃。加濃縮是基本款！',
            grammar: {
              pattern: '名詞 + 처럼（像…一樣）',
              explanation: '「사약처럼（像毒藥一樣）」、「한국 사람처럼（像韓國人一樣）」，接在名詞後面直接做比喻，生動又好記。',
            },
            words: [
              { id: 9072, word: '진하다', pos: 'adjective', meaning: '（咖啡／湯／顏色）濃的', reading: '진하다', conjugations: ['진해요', '진했어요', '진할 거예요'], sentence: '저는 진한 아메리카노가 좋아요.', sentenceMeaning: '我喜歡濃美式咖啡。' },
              { id: 9073, word: '샷 추가', pos: 'noun', meaning: '加一份濃縮咖啡（add shot）', reading: '샷 추가', sentence: '아이스 아메리카노에 샷 추가해 주세요.', sentenceMeaning: '冰美式請幫我加一份濃縮。' },
            ],
          },
          {
            id: 'd32',
            speaker: 'Nayeon',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '이제 카페 가면 유재석 선배님 커피로 주세요 하면 되겠어요!',
            pronunciation: '이제 카페 가면 유재석 선배님 커피로 주세요 하면 되게써요',
            pronunciationTip: '「되면 되겠어요」表達「只要那樣做就行了」，帶著俏皮的開玩笑語氣。',
            chinese: '以後去咖啡廳只要說「請給我劉在錫前輩款咖啡」就行了呢！',
            grammar: {
              pattern: '動詞 + -(으)면 되다（只要…就可以了）',
              explanation: '非常萬用的日常句型！例如「여기에 쓰면 돼요（寫在這裡就可以了）」、「내일 오면 돼요（明天來就行了）」。',
            },
            words: [
              { id: 9074, word: '선배님', pos: 'noun', meaning: '前輩（尊稱）', reading: '선배님', sentence: '선배님, 오늘 정말 감사합니다!', sentenceMeaning: '前輩，今天真的非常感謝！' },
            ],
          },
        ],
      },
      {
        id: 'scene-podoal',
        partIndex: 7,
        partLabel: '13-6',
        title: '13-6 · 追星母女與「抓住葡萄粒」奇蹟逆轉（포도알을 잡아라!）',
        summary: '最後遇見一起追星 TXT 的「追星搭檔母女」！遊戲是把象徵演唱會空位的紫色瓶蓋（포도알）彈進座位圖。Jisoo 在第 9 輪手感大爆發連進兩顆，最終第 10 次挑戰由劉在錫與娜璉完成奇蹟大逆轉！',
        dialogues: [
          {
            id: 'd33',
            speaker: '空隙主人',
            speakerRole: '追星母女',
            speechLevel: '敬語 (-요)',
            korean: '저희 모녀는 같은 아이돌을 좋아하는 덕질 메이트예요.',
            pronunciation: '저희 모녀는 가튼 아이도를 조아하는 덕찔 메이트예요',
            pronunciationTip: '「같은」連音為 [가튼]；「덕질（追星、當鐵粉）」因 ㄱ 後接 ㅈ 硬音化成 [덕찔]，是 K-POP 迷必知流行語！',
            chinese: '我們母女倆是喜歡同一個偶像的「追星好搭檔」。',
            grammar: {
              pattern: '動詞 + -는 + 名詞（正在…的／…的人事物）',
              explanation: '把動詞放在名詞前面當修飾語：「아이돌을 좋아하는 메이트（喜歡偶像的搭檔）」，學會這個就能把短句組合成長句！',
            },
            words: [
              { id: 9075, word: '덕질', pos: 'noun', meaning: '追星、迷某個偶像／嗜好', reading: '덕찔', sentence: '엄마랑 같이 덕질해서 더 재밌어요.', sentenceMeaning: '跟媽媽一起追星更有趣。' },
              { id: 9076, word: '모녀', pos: 'noun', meaning: '母女', reading: '모녀', sentence: '두 분이 정말 사이좋은 모녀예요.', sentenceMeaning: '兩位真是感情超好的母女。' },
            ],
          },
          {
            id: 'd34',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '티켓팅할 때 빈자리가 보라색이라서 포도알이라고 부르는구나!',
            pronunciation: '티켓팅할 때 빈자리가 보라새기라서 포도아리라고 부르는구나',
            pronunciationTip: '「포도알이」連音為 [포도아리]；句尾「-구나」是恍然大悟時脫口而出的「原來如此啊！」。',
            chinese: '原來搶票的時候空位是紫色的，所以大家才叫它「葡萄粒」啊！',
            grammar: {
              pattern: '名詞 + (이)라서（因為是…所以…）＋ -구나（原來…啊）',
              explanation: '韓國演唱會搶票文化必懂詞彙：「티켓팅（Ticketing 搶票）」時還沒賣出的紫色座位點點就叫「포도알（葡萄粒）」！',
            },
            words: [
              { id: 9077, word: '티켓팅', pos: 'noun', meaning: '搶票（演唱會／演出購票）', reading: '티켓팅', sentence: '내일 콘서트 티켓팅 꼭 성공하고 싶어요.', sentenceMeaning: '明天演唱會搶票我一定要成功。' },
              { id: 9078, word: '포도알', pos: 'noun', meaning: '葡萄粒（追星用語：搶票介面的紫色空位）', reading: '포도알', sentence: '포도알 하나만 잡았으면 좋겠어요!', sentenceMeaning: '真希望至少搶到一顆葡萄粒！' },
              { id: 9079, word: '부르다', pos: 'verb', meaning: '稱呼、叫、唱歌（르不規則）', reading: '부르다', conjugations: ['불러요', '불렀어요', '부를 거예요'], sentence: '팬들이 그걸 포도알이라고 불러요.', sentenceMeaning: '粉絲們把那個叫做葡萄粒。' },
            ],
          },
          {
            id: 'd35',
            speaker: 'Jisoo',
            speakerRole: '來賓',
            speechLevel: '敬語 (-요)',
            korean: '집중해서 끝까지 해 볼게요! 아홉 번째 도전 갑니다!',
            pronunciation: '집쭝해서 끝까지 해 볼게요! 아홉 번째 도전 감니다',
            pronunciationTip: '「갑니다」中 ㅂ 遇 ㄴ 鼻音化成 ㅁ，唸作 [감니다]；「끝까지（直到最後）」裡 ㅌ 遇 ㄲ 唸成 [끋까지]。',
            chinese: '我會集中精神拚到最後的！第九次挑戰出發！',
            grammar: {
              pattern: '動詞 + -아/어 보다（試著做做看）＋ -(으)ㄹ게요（我會…）',
              explanation: '「해 볼게요」＝「我來試試看！」，在生活、工作或遊戲中展現積極態度時超級好用。',
            },
            words: [
              { id: 9080, word: '집중하다', pos: 'verb', meaning: '專注、集中精神', reading: '집쭝하다', conjugations: ['집중해요', '집중했어요', '집중할 거예요'], sentence: '지금부터 진짜 집중해야 돼요.', sentenceMeaning: '從現在開始真的要專心了。' },
              { id: 9081, word: '끝까지', pos: 'adverb', meaning: '直到最後、堅持到底', reading: '끋까지', sentence: '포기하지 말고 끝까지 해 봐요!', sentenceMeaning: '不要放棄，堅持到最後試試看！' },
              { id: 9082, word: '도전', pos: 'noun', meaning: '挑戰', reading: '도전', sentence: '마지막 도전이 남았어요.', sentenceMeaning: '剩下最後一次挑戰了。' },
            ],
          },
          {
            id: 'd36',
            speaker: '劉在錫 & Nayeon',
            speakerRole: '主持・來賓',
            speechLevel: '敬語歡呼 (-어요)',
            korean: '해냈어요! 마지막 열 번째에 기적처럼 성공했어요!',
            pronunciation: '해내써요! 마지막 열 번째에 기적처럼 성공해써요',
            pronunciationTip: '「해냈어요!」是終於克服難關「我們辦到了！」的最強歡呼語；「열 번째」＝「第十次」。',
            chinese: '我們辦到了！在最後第十次挑戰像奇蹟一樣成功了！',
            grammar: {
              pattern: '動詞 + -아/어 내다（克服困難、終於完成…）',
              explanation: '「하다（做）」＋「내다」變成「해내다（辦到了、成功達成）」，比單純說「했어요（做了）」多了一股超熱血的成就感！',
            },
            words: [
              { id: 9083, word: '해내다', pos: 'verb', meaning: '辦到、克服困難完成', reading: '해내다', conjugations: ['해내요', '해냈어요', '해낼 거예요'], sentence: '우리 결국 해냈어요!', sentenceMeaning: '我們終於辦到了！' },
              { id: 9084, word: '기적', pos: 'noun', meaning: '奇蹟', reading: '기적', sentence: '정말 기적 같은 순간이었어요.', sentenceMeaning: '真的是奇蹟般的瞬間。' },
            ],
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'q1',
        type: '發音與連音',
        question: 'Jisoo 說「할머니가 작년까지 사셔서...」，其中「작년（去年）」在自然口語中應該怎麼唸？',
        audioText: '작년',
        options: ['[작년]', '[장년]', '[잔년]', '[자년]'],
        answerIndex: 1,
        explanation: '尾音 ㄱ 遇到後面的 ㄴ 時會發生鼻音化，變成 ㅇ 的音，所以「작년」唸作 [장년]（同理「6년」唸作 [융년]）。',
      },
      {
        id: 'q2',
        type: '發音規則',
        question: 'Nayeon 說「같이 예능에 나오는 건...」，單字「같이（一起）」的實際發音是？',
        audioText: '같이 예능에 나오는 건 이번이 처음이에요.',
        options: ['[가티]', '[가디]', '[가치]', '[가시]'],
        answerIndex: 2,
        explanation: '這是初級必學的「口蓋音化」規則：尾音 ㅌ 遇到後面的 ㅣ 時會變成 ㅊ，所以「같이」唸作 [가치]。',
      },
      {
        id: 'q3',
        type: '情境單字',
        question: '柳演錫因為聽說會有「財運」，就把娜璉的照片設成了手機的什麼？',
        audioText: '배경화면',
        options: ['월말평가（月末評價）', '수학여행（畢業旅行）', '배경화면（桌布）', '인증샷（認證照）'],
        answerIndex: 2,
        explanation: '배경（背景）＋ 화면（畫面）＝ 手機或電腦的「桌布」。',
      },
      {
        id: 'q4',
        type: '文法應用',
        question: '如果想表達「因為我從練習生時期就很要好」，空格應該填入哪一個助詞？「연습생 때(   ) 친했어요.」',
        audioText: '연습생 때부터 친했어요.',
        options: ['까지（直到）', '부터（從…開始）', '에서（在…地點）', '으로（往／用）'],
        answerIndex: 1,
        explanation: '「부터」表示時間或順序的起點「從…開始」；「까지」則是終點「直到…為止」。',
      },
      {
        id: 'q5',
        type: '口語縮寫',
        question: '在韓綜對話裡聽到「돈이 들어온대요!」，句尾的「-ㄴ/는대요」代表什麼意思？',
        audioText: '돈이 들어온대요.',
        options: ['拜託給我錢', '聽說錢會進來', '千萬不要花錢', '錢已經不見了'],
        answerIndex: 1,
        explanation: '「-ㄴ/는대요」是「-ㄴ/는다고 해요」的口語縮寫，專門用來轉述「聽說…、人家說…」。',
      },
      {
        id: 'q6',
        type: '動詞變化',
        question: '柳演錫說「그래서 바꿨어요（所以我換掉了）」，「바꿨어요」的動詞原型是？',
        audioText: '그래서 바꿨어요.',
        options: ['바꾸다（更換）', '줍다（撿起）', '돌다（流傳）', '살다（居住）'],
        answerIndex: 0,
        explanation: '動詞「바꾸다（換）」的詞幹結尾是 ㅜ，加上過去式「-었어요」時 ㅜ + ㅓ 會縮合成 ㅝ，變成「바꿨어요」。',
      },
      {
        id: 'q7',
        type: '聽力理解',
        question: '按下播放鍵聽聽看這句話，說話者想表達的意思是？',
        audioText: '오늘 게임에 성공하면 꼭 같이 인증샷 찍을게요!',
        options: [
          '今天如果贏了遊戲，我們就回家吧！',
          '今天如果遊戲成功的話，我一定會一起拍認證照！',
          '我從高二開始就一直在玩這個遊戲。',
          '聽說這個遊戲只要開玩笑就能過關。',
        ],
        answerIndex: 1,
        explanation: '성공하면（如果成功的話）＋ 꼭（一定）＋ 같이（一起）＋ 인증샷 찍을게요（會拍認證照的）。',
      },
      {
        id: 'q8',
        type: '韓綜語尾',
        question: '柳演錫回憶當時工作人員的眼神時說「이상하게 쳐다보더라고요」，這裡的「-더라고요」帶有什麼語氣？',
        audioText: '이상하게 쳐다보더라고요.',
        options: [
          '命令對方快點看過來',
          '詢問對方以後要不要去看',
          '回想自己親眼看到、親身經歷的狀況',
          '禮貌地向對方道歉',
        ],
        answerIndex: 2,
        explanation: '「-더라고요」專門用來分享自己親身經歷或親眼見到的趣事，翻譯成中文常帶有「結果竟然…呢」的感覺。',
      },
      {
        id: 'q9',
        type: '生活單字 (13-2)',
        question: '第一位空隙主人是上班族路跑社團，他們說「혼자 뛰면 힘든데 같이 뛰면 스트레스가 다 풀려요」，其中「퇴근하다」的意思是？',
        audioText: '퇴근하고 다 같이 모여서 달리기를 해요.',
        options: ['上班', '下班', '加班', '請假'],
        answerIndex: 1,
        explanation: '「출근하다」是上班，「퇴근하다」是下班。下班後去運動就是「퇴근하고 운동해요」。',
      },
      {
        id: 'q10',
        type: '發音與鼻音化 (13-3)',
        question: '在「嘩啦啦跑鞋盒」第 3 階段殘念失敗時，劉在錫喊了「진짜 아깝네요（真可惜啊）」，「아깝네요」的實際唸法是？',
        audioText: '진짜 아깝네요!',
        options: ['[아깝네요]', '[아깜네요]', '[아간네요]', '[아까네요]'],
        answerIndex: 1,
        explanation: '尾音 ㅂ 遇到後面的鼻音 ㄴ 時會鼻音化成 ㅁ，因此「아깝네요」唸作 [아깜네요]（同理「갑니다」唸作 [감니다]）。',
      },
      {
        id: 'q11',
        type: '餐廳點餐與文化 (13-4)',
        question: '柳演錫喝了熱呼呼的蛤蜊刀削麵湯頭後稱讚「국물이 진짜 시원해요!」，這裡的「시원하다」是指什麼？',
        audioText: '국물이 진짜 시원하고 면이 쫄깃쫄깃해요!',
        options: ['湯已經冷掉了', '湯頭好辣', '湯頭鮮美爽口、喝下去通體舒暢', '湯太鹹了'],
        answerIndex: 2,
        explanation: '韓國人形容熱湯「시원하다」是指湯頭清甜鮮美、喝起來非常舒暢解膩，是吃韓式湯麵與湯飯時最常聽到的最高讚美！',
      },
      {
        id: 'q12',
        type: '發音與鼻音化 (13-4)',
        question: '單字「국물（湯頭）」因為 ㄱ 遇到後面的 ㅁ，實際發音應該是？',
        audioText: '국물이 진짜 맛있어요.',
        options: ['[국물]', '[군물]', '[궁물]', '[구물]'],
        answerIndex: 2,
        explanation: '尾音 ㄱ 遇到鼻音 ㅁ 或 ㄴ 時都會變成 ㅇ，所以「국물」唸作 [궁물]。',
      },
      {
        id: 'q13',
        type: '咖啡廳實戰 (13-5)',
        question: '如果你想跟娜璉和劉在錫一樣在韓國咖啡廳點「淡一點的美式咖啡」，應該怎麼說？',
        audioText: '아메리카노 연하게 해 주세요.',
        options: [
          '아메리카노 진하게 해 주세요.',
          '아메리카노 연하게 해 주세요.',
          '샷 추가해 주세요.',
          '보리차 주세요.',
        ],
        answerIndex: 1,
        explanation: '「연하다」是淡的、「진하다」是濃的、「샷 추가」是加濃縮。點淡美式就說「연하게 해 주세요（請幫我做淡一點）」！',
      },
      {
        id: 'q14',
        type: '韓流追星用語 (13-6)',
        question: '第二組空隙主人是追星母女檔，她們玩的遊戲叫「포도알을 잡아라!」。在韓國演唱會搶票文化中，「포도알（葡萄粒）」是指什麼？',
        audioText: '포도알을 잡아라!',
        options: [
          '演唱會賣的葡萄汁',
          '搶票座位圖上還沒被買走的紫色空位',
          '應援棒的電池',
          '入場時發的紀念貼紙',
        ],
        answerIndex: 1,
        explanation: '韓國購票網站上尚未售出的座位常顯示為紫色小圓點，看起來像一顆顆葡萄，所以粉絲都把搶票叫做「잡다 포도알（抓葡萄粒）」！',
      },
      {
        id: 'q15',
        type: '聽力理解 (13-6)',
        question: '聽聽看最後逆轉成功時的這句歡呼，其中的「해냈어요!」代表什麼意思？',
        audioText: '해냈어요! 마지막 열 번째에 기적처럼 성공했어요!',
        options: [
          '下次再來吧！',
          '差一點就失敗了！',
          '我們終於辦到了！',
          '請再給我一次機會！',
        ],
        answerIndex: 2,
        explanation: '「해내다」＝克服困難終於辦到，過去式「해냈어요!」就是「我們辦到了！」，看韓綜比賽逆轉時幾乎必聽！',
      },
    ],
  },
];

// Helper to extract all unique vocabulary items from a chapter
export function getEpisodeVocab(episode) {
  const seen = new Set();
  const list = [];
  for (const scene of episode?.scenes || []) {
    for (const d of scene.dialogues || []) {
      for (const w of d.words || []) {
        if (!seen.has(w.id)) {
          seen.add(w.id);
          list.push({
            ...w,
            category: '韓綜',
            status: 'learning',
            weight: 10,
            sceneTitle: scene.title,
          });
        }
      }
    }
  }
  return list;
}

// Helper to normalize AI-generated JSON into a valid chapter object (for manual paste fallback)
export function buildChapterFromRawJson(rawJsonText, videoInfo, chapterNumber) {
  const cleaned = rawJsonText.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
  const parsed = JSON.parse(cleaned);

  const idSeed = Date.now() % 10000000;
  let wordCounter = 1;
  const maxPartIdx = Math.max(0, (videoInfo.parts?.length || 1) - 1);

  const scenes = (parsed.scenes || []).map((scene, sIdx) => ({
    id: scene.id || `scene-${sIdx + 1}`,
    partIndex: Math.min(maxPartIdx, Math.max(0, Number(scene.partIndex ?? (scene.part ? scene.part - 1 : 0)) || 0)),
    title: scene.title || `單元 ${sIdx + 1}`,
    summary: scene.summary || '',
    dialogues: (scene.dialogues || []).map((d, dIdx) => ({
      id: d.id || `s${sIdx + 1}-d${dIdx + 1}`,
      speaker: d.speaker || '講者',
      speakerRole: d.speakerRole || '',
      speechLevel: d.speechLevel || '敬語 (-요)',
      korean: d.korean || '',
      pronunciation: d.pronunciation || d.korean || '',
      pronunciationTip: d.pronunciationTip || '',
      chinese: d.chinese || '',
      grammar: {
        pattern: d.grammar?.pattern || '實用句型',
        explanation: d.grammar?.explanation || '',
      },
      words: (d.words || []).map((w) => ({
        id: 200000 + idSeed + wordCounter++,
        word: w.word || '',
        pos: ['noun', 'verb', 'adjective', 'adverb', 'greeting'].includes(w.pos) ? w.pos : 'noun',
        meaning: w.meaning || '',
        reading: w.reading || w.word || '',
        conjugations: Array.isArray(w.conjugations) && w.conjugations.length > 0 ? w.conjugations : undefined,
        hanja: w.hanja || '',
        memoryTip: w.memoryTip || '',
        pair: w.pair && w.pair.word ? w.pair : undefined,
        sentence: w.sentence || d.korean || '',
        sentenceMeaning: w.sentenceMeaning || d.chinese || '',
      })),
    })),
  }));

  const quizzes = (parsed.quizzes || []).map((q, qIdx) => ({
    id: q.id || `q-${qIdx + 1}`,
    type: q.type || '綜合測驗',
    question: q.question || '',
    audioText: q.audioText || '',
    options: Array.isArray(q.options) ? q.options.slice(0, 4) : [],
    answerIndex: Number.isInteger(q.answerIndex) ? q.answerIndex : 0,
    explanation: q.explanation || '',
  }));

  return {
    id: `chapter-${Date.now()}`,
    chapterNumber,
    isBuiltIn: false,
    platform: videoInfo.platform,
    bvid: videoInfo.bvid || '',
    videoId: videoInfo.videoId || '',
    sourceUrl: videoInfo.sourceUrl,
    showTitle: parsed.showTitle || videoInfo.uploader || '韓文影片學習',
    episodeLabel: parsed.episodeLabel || `第 ${chapterNumber} 章`,
    title: parsed.title || videoInfo.title,
    guests: Array.isArray(parsed.guests) && parsed.guests.length > 0 ? parsed.guests : [videoInfo.uploader || '韓文精選'],
    levelNote: parsed.levelNote || '適合會讀 40 音的初級學習者：聚焦高頻口語單字、連音規則與基礎文法',
    parts: videoInfo.parts || [],
    scenes,
    quizzes,
    createdAt: new Date().toISOString(),
  };
}

export function buildCopyablePrompt(videoInfo, userNotes, chapterNumber) {
  return `請幫我針對這部韓國影片製作 K-Lingo 第 ${chapterNumber} 章的繁體中文韓文學習教材（對象：會讀 40 音、累積單字與初級文法）。

影片標題：${videoInfo.title}
頻道 / UP主：${videoInfo.uploader || '未知'}
連結：${videoInfo.sourceUrl}
${videoInfo.transcript ? `\n字幕節錄：\n${videoInfo.transcript.slice(0, 3000)}\n` : ''}${userNotes ? `\n補充重點／台詞：\n${userNotes}\n` : ''}
請只輸出合法 JSON（2~3 個 scenes、每單元 3~4 句 dialogues 含 korean/pronunciation/pronunciationTip/chinese/grammar/words、以及 5 題 quizzes），格式與欄位如下：
{"showTitle":"","episodeLabel":"第 ${chapterNumber} 章","title":"","guests":[""],"levelNote":"","scenes":[{"id":"scene-1","partIndex":0,"title":"","summary":"","dialogues":[{"id":"d1","speaker":"","speechLevel":"敬語 (-요)","korean":"","pronunciation":"","pronunciationTip":"","chinese":"","grammar":{"pattern":"","explanation":""},"words":[{"word":"","pos":"verb","meaning":"","reading":"","conjugations":["現在","過去","未來"],"sentence":"","sentenceMeaning":""}]}]}],"quizzes":[{"id":"q1","type":"發音與連音","question":"","audioText":"","options":["A","B","C","D"],"answerIndex":0,"explanation":""}]}`;
}
