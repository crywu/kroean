// Curated Hanja breakdowns, loanword roots, memory mnemonics, and antonym/related pairs
// Tailored for Traditional Chinese learners who can read Hangul (40 音).

export const MEMORY_DB = {
  // === 韓綜第 1 章（只要有空5 E13：Jisoo & Nayeon）===
  '살다': {
    tip: '聯想 Jisoo 說「산본에서 열 살까지 살았어요（在山本住到十歲）」；注意「살」既是「歲」也是「活／住」的詞根！',
    pair: { word: '이사하다', meaning: '搬家', relation: '關聯詞' },
  },
  '열 살': {
    tip: '固有數詞「열（十）」＋「살（歲）」；唸起來連音像 [열 쌀]。',
    pair: { word: '스무 살', meaning: '二十歲', relation: '關聯詞' },
  },
  '할머니': {
    tip: '「할」聯想「老／大」＋「머니（어머니 媽媽）」→ 媽媽的媽媽就是奶奶／外婆！',
    pair: { word: '할아버지', meaning: '爺爺、外公', relation: '成對詞' },
  },
  '작년': {
    hanja: '작(昨) · 년(年)',
    tip: '「昨年」就是去年！記得鼻音化唸作 [장년]。',
    pair: { word: '올해', meaning: '今年', relation: '時間組' },
  },
  '계속': {
    hanja: '계(繼) · 속(續)',
    tip: '發音幾乎就是「繼續」的台語音！記住「계속（繼續）」一輩子不會忘。',
    pair: { word: '잠깐', meaning: '暫時、一下', relation: '反義詞' },
  },
  '딸': {
    tip: '固有詞「女兒」，聯想「산본의 둘째 딸（山本的二女兒 Jisoo）」！',
    pair: { word: '아들', meaning: '兒子', relation: '成對詞' },
  },
  '행인': {
    hanja: '행(行) · 인(人)',
    tip: '「行人」＝路人！聯想 Jisoo 謙虛說自己只是「행인 1（路人甲）」。',
  },
  '첫째': {
    tip: '「첫（最初／第一）」＋「째（第…個）」；聯想「첫째 딸은 김연아（大女兒金妍兒）」。',
    pair: { word: '둘째', meaning: '第二、老二', relation: '順序組' },
  },
  '둘째': {
    tip: '「둘（二）」＋「째（第…個）」；聯想柳演錫封 Jisoo 為「둘째 딸（二女兒）」。',
    pair: { word: '첫째', meaning: '第一、老大', relation: '順序組' },
  },
  '동갑': {
    hanja: '동(同) · 갑(甲)',
    tip: '「同甲」＝同一個干支年出生＝同齡！Jisoo 和 Nayeon 都是 95 年生 동갑。',
  },
  '연습생': {
    hanja: '연(練) · 습(習) · 생(生)',
    tip: '三個字完全對應「練習生」！拆開記「연습（練習）」＋「생（生）」。',
    pair: { word: '연습하다', meaning: '練習', relation: '同字根' },
  },
  '친하다': {
    hanja: '친(親) + 하다',
    tip: '「親」＋「하다」＝親近的、要好的。韓綜常說「찐친（真親＝死黨）」就是從這來的！',
    pair: { word: '어색하다', meaning: '尷尬的、生疏的', relation: '反義詞' },
  },
  '다르다': {
    tip: '固有詞「不同的」，變化時 ㄹ 會變兩個「달라요」；小心別跟「빠르다（快）」搞混。',
    pair: { word: '같다', meaning: '相同的', relation: '反義詞' },
  },
  '서로': {
    tip: '聯想兩個好朋友「你對我、我對你」互相照顧 → 서로（彼此）。',
  },
  '지내다': {
    tip: '問候語「잘 지냈어요?（你過得好嗎？）」就是這個動詞！用來表示「過日子、相處」。',
  },
  '소문': {
    hanja: '소(所) · 문(聞)',
    tip: '「所聞」＝聽來的消息＝傳聞！常搭配動詞「돌다（流傳）」一起用：소문이 돌다。',
  },
  '돌다': {
    tip: '本義是「旋轉」，延伸成「傳聞四處流傳（소문이 돌다）」或「繞一圈逛逛」。',
  },
  '같이': {
    tip: '必背口蓋音化！雖然寫作 같이，但唸成 [가치]（嘎七），像台語「逗陣／一起」。',
    pair: { word: '혼자', meaning: '獨自、一個人', relation: '反義詞' },
  },
  '예능': {
    hanja: '예(藝) · 능(能)',
    tip: '「藝能」＝綜藝節目！看韓綜每集必看到的詞。',
    pair: { word: '드라마', meaning: '電視劇', relation: '關聯詞' },
  },
  '처음': {
    tip: '聯想「이번이 처음이에요（這次是第一次）」；記住開頭「처」像中文的「初」。',
    pair: { word: '마지막', meaning: '最後', relation: '反義詞' },
  },
  '시작하다': {
    hanja: '시(始) · 작(作) + 하다',
    tip: '「始作」＝開始做！注意 ㄱ + ㅎ 唸作激音 [시자카다]。',
    pair: { word: '끝나다', meaning: '結束', relation: '反義詞' },
  },
  '오히려': {
    tip: '轉折好詞「反而」！聯想 Jisoo 說高二才當練習生「오히려 좋았어요（反而更好）」。',
  },
  '다니다': {
    tip: '「每天固定往返某地」都用它：학교에 다니다（上學）、회사에 다니다（上班）。',
  },
  '수학여행': {
    hanja: '수(修) · 학(學) · 여(旅) · 행(行)',
    tip: '「修學旅行」＝學校的校外教學／畢業旅行，四字全都是漢字音！',
  },
  '들어가다': {
    tip: '拆成「들다（入）」＋「가다（去）」＝進去！把 가다 換成 오다 就是「들어오다（進來）」。',
    pair: { word: '나가다', meaning: '出去', relation: '反義詞' },
  },
  '연습하다': {
    hanja: '연(練) · 습(習) + 하다',
    tip: '「練習」＋「하다（做）」；只要會一個名詞加 하다 就能變動詞！',
  },
  '월말평가': {
    hanja: '월(月) · 말(末) · 평(評) · 가(價)',
    tip: '四個字都是漢字音「月末評價」，K-POP 練習生每月底最緊張的考核！',
  },
  '안 되다': {
    tip: '「안（不）」＋「되다（成／行）」＝不行、失敗、沒過關！口語變成「안 돼요!」。',
    pair: { word: '되다', meaning: '可以、行得通', relation: '反義詞' },
  },
  '배경화면': {
    hanja: '배(背) · 경(景) · 화(畫) · 면(面)',
    tip: '「背景畫面」＝手機／電腦桌布！聯想柳演錫把娜璉設成招財桌布的爆笑故事。',
  },
  '금전운': {
    hanja: '금(金) · 전(錢) · 운(運)',
    tip: '「金錢運」＝財運！記住「운（運）」就能認出 행운（幸運）、연애운（戀愛運）。',
  },
  '들어오다': {
    tip: '「들다（入）」＋「오다（來）」＝進來／錢進帳！聯想「돈이 들어온대요（聽說錢會進來）」。',
    pair: { word: '나가다', meaning: '出去', relation: '反義詞' },
  },
  '장난': {
    tip: '韓劇韓綜超高頻詞「開玩笑／惡作劇」！說「장난이에요（開玩笑的啦）」馬上變道地。',
    pair: { word: '진심', meaning: '真心、認真的', relation: '反義詞' },
  },
  '줍다': {
    tip: '撿起東西（ㅂ不規則 → 주워요）；聯想娜璉說粉絲「길에서 돈을 주웠어요（在路上撿到錢）」。',
    pair: { word: '버리다', meaning: '丟掉', relation: '反義詞' },
  },
  '이상하다': {
    hanja: '이(異) · 상(常) + 하다',
    tip: '「異常」＝奇怪的！聯想美容室工作人員看到桌布時「이상하게 쳐다보다（奇怪地盯著看）」。',
    pair: { word: '평범하다', meaning: '平凡的、正常的', relation: '反義詞' },
  },
  '바꾸다': {
    tip: '更換、換掉（換桌布、換衣服、換錢都用它）；過去式 ㅜ+ㅓ 縮成「바꿨어요」。',
  },
  '성공하다': {
    hanja: '성(成) · 공(功) + 하다',
    tip: '發音超像台語「成功」！玩遊戲前一定會喊「성공할 거예요!」。',
    pair: { word: '실패하다', meaning: '失敗', relation: '反義詞' },
  },
  '인증샷': {
    hanja: '인(認) · 증(證) + Shot(外來語)',
    tip: '「認證」＋英文「Shot（拍照）」＝打卡認證照！',
  },
  '퇴근하다': {
    hanja: '퇴(退) · 근(勤) + 하다',
    tip: '「退勤」＝下班！上班族最愛的單字，跟「출근하다（出勤＝上班）」一對背起來。',
    pair: { word: '출근하다', meaning: '上班', relation: '反義詞' },
  },
  '모이다': {
    tip: '大家從四面八方「聚在一起」；聯想下班後路跑社團「다 같이 모여요」。',
    pair: { word: '헤어지다', meaning: '分開、道別', relation: '反義詞' },
  },
  '달리기': {
    tip: '動詞「달리다（跑）」去掉 다 加 기 就變成名詞「跑步」！韓文超萬用造詞法。',
    pair: { word: '걷기', meaning: '走路、健走', relation: '關聯詞' },
  },
  '혼자': {
    tip: '記成「混雜」的反面——只有「自己一個人」！跟「같이（一起）」成對背最快。',
    pair: { word: '같이', meaning: '一起', relation: '反義詞' },
  },
  '뛰다': {
    tip: '「跑」也是「跳」，心臟撲通撲通跳（심장이 뛰다）也用這一個字！',
    pair: { word: '걷다', meaning: '走', relation: '關聯詞' },
  },
  '스트레스가 풀리다': {
    hanja: 'Stress(外來語) + 풀리다(解開)',
    tip: '英文「Stress」＋「解開（풀리다）」＝壓力整個解開、紓壓！',
  },
  '넘치다': {
    tip: '水滿到「溢出來」，形容活力滿滿（에너지가 넘치다）或自信爆棚超生動。',
    pair: { word: '부족하다', meaning: '不足的', relation: '反義詞' },
  },
  '기분': {
    hanja: '기(氣) · 분(分)',
    tip: '「氣分」＝心情！跟日文「気分」同一個漢字詞，看一眼就懂。',
  },
  '운동화': {
    hanja: '운(運) · 동(動) · 화(靴)',
    tip: '「運動靴」＝運動鞋！記住字尾「화（靴）」還能認出 등산화（登山鞋）、장화（雨鞋）。',
    pair: { word: '구두', meaning: '皮鞋', relation: '關聯詞' },
  },
  '던지다': {
    tip: '聯想「嘩啦啦跑鞋盒」把運動鞋「던져서（丟出去）」擊倒鞋盒的畫面！',
    pair: { word: '잡다', meaning: '接住、抓住', relation: '反義詞' },
  },
  '상자': {
    hanja: '상(箱) · 자(子)',
    tip: '「箱子」的直接漢字音！發音像「桑家」。',
  },
  '바로': {
    tip: '「馬上、立刻」，也是「正是！」的意思（바로 그거예요＝就是那個！）。',
    pair: { word: '나중에', meaning: '之後、晚點', relation: '反義詞' },
  },
  '감이 오다': {
    hanja: '감(感) + 오다(來)',
    tip: '「感覺來了」＝抓到訣竅、手感來了！玩遊戲和學語言超常講。',
  },
  '단계': {
    hanja: '단(段) · 계(階)',
    tip: '「段階」就是中文倒過來的「階段」！1단계、2단계、3단계。',
  },
  '빨간색': {
    hanja: '빨간(紅) + 색(色)',
    tip: '記住尾音「색（色）」：빨간색（紅色）、파란색（藍色）、노란색（黃色）。',
    pair: { word: '파란색', meaning: '藍色', relation: '顏色組' },
  },
  '피하다': {
    hanja: '피(避) + 하다',
    tip: '「避」＋「하다」＝避開、躲開！聯想第 3 關「빨간색 상자를 피해야 돼요（要避開紅盒子）」。',
  },
  '잠깐만': {
    tip: '韓劇出現率前 10 名！請人等一下就喊「잠깐만요!（等一下！）」。',
  },
  '쓰다': {
    tip: '超好用多義字：寫字（글을 쓰다）、戴帽子（모자를 쓰다）、使用（찬스를 쓰다）、苦的（커피가 쓰다）。',
  },
  '아깝다': {
    tip: '聯想比賽只差一點點時劉在錫大喊「아깝네요 [아깜네요]（太可惜了！）」的表情！',
    pair: { word: '다행이다', meaning: '幸好、好險', relation: '反義詞' },
  },
  '왼쪽': {
    tip: '「왼（左）」＋「쪽（邊）」；跟「오른쪽（右邊）」成對記，旅遊問路必備！',
    pair: { word: '오른쪽', meaning: '右邊', relation: '反義詞' },
  },
  '칼국수': {
    tip: '「칼（刀）」＋「국수（麵條）」＝用刀切出來的麵＝韓式刀削麵！',
  },
  '바지락': {
    tip: '山本美食午餐主角「蛤蜊」，常跟 칼국수 綁在一起點：바지락 칼국수！',
  },
  '사장님': {
    hanja: '사(社) · 장(長) + 님(尊稱)',
    tip: '「社長＋님」＝老闆！在韓國餐廳叫老闆點菜或要水都直接喊「사장님~」。',
  },
  '시키다': {
    tip: '在餐廳點菜（메뉴를 시키다）或叫外送（배달을 시키다）都用這個超日常動詞！',
  },
  '나눠 먹다': {
    tip: '「나누다（分開）」＋「먹다（吃）」＝分著吃！跟朋友點多道菜一起分享必說。',
  },
  '국물': {
    tip: '「국（湯）」＋「물（水）」＝湯頭！注意 ㄱ 遇 ㅁ 鼻音化成 [궁물]。',
  },
  '시원하다': {
    tip: '必記文化差！不只指天氣「涼爽」，韓國人喝「熱湯」誇好喝順口也喊「시원해요!」。',
    pair: { word: '답답하다', meaning: '悶悶的、不舒暢', relation: '反義詞' },
  },
  '쫄깃하다': {
    tip: '擬態詞！唸起來「쫄깃쫄깃」本身就像咬麵條 QQ 彈彈的口感！',
    pair: { word: '부드럽다', meaning: '軟嫩的、滑順的', relation: '口感組' },
  },
  '배고프다': {
    tip: '「배（肚子）」＋「고프다（餓）」＝肚子餓！吃飽了就是「배부르다」。',
    pair: { word: '배부르다', meaning: '吃飽的', relation: '反義詞' },
  },
  '든든하다': {
    tip: '吃飽飯覺得很「飽足踏實」，或有可靠隊友在身邊覺得很「安心」都用它！',
  },
  '연하다': {
    hanja: '연(軟/淡) + 하다',
    tip: '聯想娜璉跟劉在錫的透明系大麥茶美式！「연하게 해 주세요（請做淡一點）」。',
    pair: { word: '진하다', meaning: '濃的', relation: '反義詞' },
  },
  '보리차': {
    hanja: '보리(大麥) + 차(茶)',
    tip: '「보리（大麥）」＋「차（茶）」＝大麥茶，去韓國餐廳桌上常免費提供。',
  },
  '취향': {
    hanja: '취(趣) · 향(向)',
    tip: '「趣向」＝個人口味與喜好！「취향 저격（狙擊取向）」就是「完全是我的菜」！',
  },
  '똑같다': {
    tip: '「똑（完全、絲毫不差）」＋「같다（一樣）」＝一模一樣！比 같아 語氣更強調。',
    pair: { word: '다르다', meaning: '不同的', relation: '反義詞' },
  },
  '진하다': {
    hanja: '진(津/濃) + 하다',
    tip: '聯想 Jisoo 的毒藥級濃美式！「진하게 마셔요（喝得很濃）」。',
    pair: { word: '연하다', meaning: '淡的', relation: '反義詞' },
  },
  '샷 추가': {
    hanja: 'Shot(外來語) + 추(追) · 가(加)',
    tip: '英文「Shot」＋漢字「追加」＝加一份濃縮！韓國咖啡廳超實用。',
  },
  '선배님': {
    hanja: '선(先) · 배(輩) + 님(尊稱)',
    tip: '「先輩＋님」＝前輩！對應的後輩是「후배（後輩）」。',
    pair: { word: '후배', meaning: '後輩、學弟妹', relation: '反義詞' },
  },
  '덕질': {
    tip: '流行語：「오덕（御宅／鐵粉）」＋「질（做某件事）」＝追星！K-POP 迷必學。',
  },
  '모녀': {
    hanja: '모(母) · 녀(女)',
    tip: '「母女」直接漢字音！對應的父子是「부자（父子）」。',
  },
  '티켓팅': {
    hanja: 'Ticketing(外來語)',
    tip: '英文 Ticketing 的直接音譯，專指「搶演唱會門票」！',
  },
  '포도알': {
    tip: '「포도（葡萄）」＋「알（顆粒）」＝搶票介面上沒被買走的紫色空位點點！',
  },
  '부르다': {
    tip: '三個常見用法：叫名字、唱歌（노래를 부르다）、肚子飽（배가 부르다）；르不規則變「불러요」。',
  },
  '집중하다': {
    hanja: '집(集) · 중(中) + 하다',
    tip: '「集中」＋「하다」＝專心、集中精神！讀書或玩遊戲前喊「집중!」。',
  },
  '끝까지': {
    tip: '「끝（結尾／最後）」＋「까지（直到）」＝堅持到底、直到最後！',
    pair: { word: '처음부터', meaning: '從頭開始', relation: '反義詞' },
  },
  '도전': {
    hanja: '도(挑) · 전(戰)',
    tip: '「挑戰」的直接漢字音！綜藝遊戲每次開始前都喊「도전!」。',
  },
  '해내다': {
    tip: '「하다（做）」＋「내다（完成到底）」＝克服困難終於辦到了！「해냈어요!」。',
    pair: { word: '포기하다', meaning: '放棄', relation: '反義詞' },
  },
  '기적': {
    hanja: '기(奇) · 적(蹟)',
    tip: '「奇蹟」的直接漢字音！最後第 10 輪逆轉成功就是「기적（奇蹟）」。',
  },

  // === 高頻日常／旅遊／時尚／漢字詞精選強化 ===
  '먹다': {
    tip: '最基礎動詞「吃」，韓文「吃飯／吃藥／長一歲（나이를 먹다）」都用 먹다！',
    pair: { word: '마시다', meaning: '喝', relation: '動作組' },
  },
  '마시다': {
    tip: '只要是液體（水、咖啡、茶、酒）都用「마시다（喝）」！',
    pair: { word: '먹다', meaning: '吃', relation: '動作組' },
  },
  '자다': {
    tip: '睡覺「자다」，跟「일어나다（起床）」配成一對早晚記憶！',
    pair: { word: '일어나다', meaning: '起床', relation: '反義詞' },
  },
  '일어나다': {
    tip: '「起床」也是「發生（事件）」的意思，常聽韓劇說「무슨 일이 일어났어요?（發生什麼事了？）」。',
    pair: { word: '자다', meaning: '睡覺', relation: '反義詞' },
  },
  '가다': {
    tip: '離開現在的位置就是「가다（去）」，朝自己過來就是「오다（來）」。',
    pair: { word: '오다', meaning: '來', relation: '反義詞' },
  },
  '오다': {
    tip: '來「오다」，下雪（눈이 오다）、下雨（비가 오다）也用 오다！',
    pair: { word: '가다', meaning: '去', relation: '反義詞' },
  },
  '보다': {
    tip: '「看」電視、看電影、考試（시험을 보다）都用 보다！',
    pair: { word: '듣다', meaning: '聽', relation: '感官組' },
  },
  '듣다': {
    tip: 'ㄷ不規則動詞：變成敬語時 ㄷ 會變 ㄹ → 「들어요（聽）」。',
    pair: { word: '말하다', meaning: '說', relation: '感官組' },
  },
  '말하다': {
    tip: '「말（話）」＋「하다（做）」＝說話！注意 ㄹ 連音唸作 [마라다]。',
    pair: { word: '듣다', meaning: '聽', relation: '感官組' },
  },
  '크다': {
    tip: '「大的」，變化時 ㅡ 脫落變成「커요」。記成「크다（大）↔ 작다（小）」。',
    pair: { word: '작다', meaning: '小的', relation: '反義詞' },
  },
  '작다': {
    tip: '「小的」（尺寸小）；小心別跟「적다（數量少）」搞混喔！',
    pair: { word: '크다', meaning: '大的', relation: '反義詞' },
  },
  '많다': {
    tip: '「多的」，ㅎ 遇母音脫落唸作 [마나요]。跟「적다（少的）」一對背。',
    pair: { word: '적다', meaning: '少的', relation: '反義詞' },
  },
  '적다': {
    tip: '「數量少」，唸起來嘴型較圓（ㅓ），對應「많다（多）」。',
    pair: { word: '많다', meaning: '多的', relation: '反義詞' },
  },
  '좋다': {
    tip: '「好的」，ㅎ 脫落唸作 [조아요]；「좋아하다」則是「喜歡」。',
    pair: { word: '나쁘다', meaning: '壞的', relation: '反義詞' },
  },
  '나쁘다': {
    tip: '「壞的」，ㅡ不規則變成「나빠요」。',
    pair: { word: '좋다', meaning: '好的', relation: '反義詞' },
  },
  '비싸다': {
    tip: '「貴的」比「便宜的（싸다）」多一個字「비」，字變長＝價格變貴！超好記！',
    pair: { word: '싸다', meaning: '便宜的', relation: '反義詞' },
  },
  '싸다': {
    tip: '字很短＝「便宜的」！（比 비싸다 少了 비）；另外也有「打包」的意思。',
    pair: { word: '비싸다', meaning: '貴的', relation: '反義詞' },
  },
  '맛있다': {
    tip: '「맛（味道）」＋「있다（有）」＝有味道＝好吃的！',
    pair: { word: '맛없다', meaning: '難吃的', relation: '反義詞' },
  },
  '맛없다': {
    tip: '「맛（味道）」＋「없다（沒有）」＝難吃的！唸作 [마덥따]。',
    pair: { word: '맛있다', meaning: '好吃的', relation: '反義詞' },
  },
  '맵다': {
    tip: 'ㅂ不規則變化 → 「매워요（好辣！）」！去韓國吃辣炒年糕必喊。',
    pair: { word: '달다', meaning: '甜的', relation: '味道組' },
  },
  '달다': {
    tip: '「甜的」→ 「달아요」，疊詞「달달하다（甜甜的）」在韓劇常形容情侶放閃！',
    pair: { word: '쓰다', meaning: '苦的', relation: '味道組' },
  },
  '오른쪽': {
    tip: '「오른（右）」＋「쪽（邊）」；跟「왼쪽（左邊）」成對記憶。',
    pair: { word: '왼쪽', meaning: '左邊', relation: '反義詞' },
  },
  '여행': {
    hanja: '여(旅) · 행(行)',
    tip: '「旅行」直接漢字音！記住「행（行）」還能認出 비행기（飛機）、은행（銀行）。',
  },
  '비행기': {
    hanja: '비(飛) · 행(行) · 기(機)',
    tip: '「飛行機」＝飛機！三個字全跟中文／台語對得上。',
  },
  '공항': {
    hanja: '공(空) · 항(港)',
    tip: '「空港」＝機場！仁川機場就是「인천 공항」。',
  },
  '여권': {
    hanja: '여(旅) · 권(券)',
    tip: '「旅券」＝出國旅行的證件＝護照！',
  },
  '예약': {
    hanja: '예(預) · 약(約)',
    tip: '「預約」直接漢字音！訂餐廳、訂飯店都說「예약했어요（我有預約）」。',
  },
  '지하철': {
    hanja: '지(地) · 하(下) · 철(鐵)',
    tip: '「地下鐵」三字完全漢字音！首爾自由行天天聽得到。',
  },
  '식당': {
    hanja: '식(食) · 당(堂)',
    tip: '「食堂」＝餐廳！記住「식（食）」還能認識 음식（飲食＝食物）、간식（點心）。',
  },
  '선생': {
    hanja: '선(先) · 생(生)',
    tip: '「先生」在韓文是「老師」的意思，尊稱「선생님」！',
    pair: { word: '학생', meaning: '學生', relation: '成對詞' },
  },
  '약속': {
    hanja: '약(約) · 속(束)',
    tip: '「約束」＝約定、約會！跟朋友約吃飯說「약속이 있어요（我有約了）」。',
  },
  '출발': {
    hanja: '출(出) · 발(發)',
    tip: '「出發」直接漢字音！跟「도착（到達）」一對背。',
    pair: { word: '도착', meaning: '到達', relation: '反義詞' },
  },
  '도착': {
    hanja: '도(到) · 착(著)',
    tip: '「到着」＝到達！抵達機場報平安就說「도착했어요!」。',
    pair: { word: '출발', meaning: '出發', relation: '反義詞' },
  },
};

// Known loanword mappings for Fashion / Travel / Daily categories
const LOANWORD_HINTS = {
  '티켓': 'Ticket（英文音譯）',
  '비자': 'Visa（英文音譯）',
  '가이드': 'Guide（英文音譯）',
  '호텔': 'Hotel（英文音譯）',
  '체크인': 'Check-in（英文音譯）',
  '체크아웃': 'Check-out（英文音譯）',
  '버스': 'Bus（英文音譯）',
  '택시': 'Taxi（英文音譯）',
  '카메라': 'Camera（英文音譯）',
  '원피스': 'One-piece（英文音譯：連身裙）',
  '셔츠': 'Shirt（英文音譯）',
  '티셔츠': 'T-shirt（英文音譯）',
  '블라우스': 'Blouse（英文音譯）',
  '스웨터': 'Sweater（英文音譯）',
  '니트': 'Knit（英文音譯）',
  '재킷': 'Jacket（英文音譯）',
  '코트': 'Coat（英文音譯）',
  '패딩': 'Padding（英文音譯：羽絨衣）',
  '스타킹': 'Stocking（英文音譯）',
  '슬리퍼': 'Slipper（英文音譯）',
  '부츠': 'Boots（英文音譯）',
  '샌들': 'Sandal（英文音譯）',
  '핸드백': 'Handbag（英文音譯）',
};

// Automatically pair Hangul syllables with Chinese Hanja when category === '漢字詞'
function inferHanjaForHanjaCategory(vocab) {
  if (!vocab || vocab.category !== '漢字詞') return null;
  const baseWord = (vocab.word || '').replace(/하다$/, '');
  const cleanMeaning = (vocab.meaning || '').split(/[/(（、,，]/)[0].trim();
  const isPureCjk = /^[\u4e00-\u9fff]+$/.test(cleanMeaning);
  const isPureHangul = /^[가-힣]+$/.test(baseWord);

  if (isPureCjk && isPureHangul && cleanMeaning.length === baseWord.length && baseWord.length >= 2) {
    const parts = [];
    for (let i = 0; i < baseWord.length; i++) {
      parts.push(`${baseWord[i]}(${cleanMeaning[i]})`);
    }
    const suffix = vocab.word.endsWith('하다') ? ' + 하다' : '';
    return {
      hanja: parts.join(' · ') + suffix,
      tip: `漢字詞發音與中文「${cleanMeaning}」高度對應，大聲唸兩次就能靠聲音記起來！`,
    };
  }
  return null;
}

/**
 * Returns unified memory aid object for any vocabulary card:
 * { hanja, tip, pair }
 */
export function getMemoryAid(vocab) {
  if (!vocab) return { hanja: '', tip: '', pair: null };

  // Priority 1: Explicit fields on the vocab object (e.g. from AI-generated chapters)
  const explicit = {
    hanja: vocab.hanja || '',
    tip: vocab.memoryTip || '',
    pair: vocab.pair || null,
  };

  // Priority 2: Curated dictionary match
  const curated = MEMORY_DB[vocab.word] || null;
  if (curated) {
    return {
      hanja: explicit.hanja || curated.hanja || '',
      tip: explicit.tip || curated.tip || '',
      pair: explicit.pair || curated.pair || null,
    };
  }

  // Priority 3: Known loanword hint
  if (LOANWORD_HINTS[vocab.word]) {
    return {
      hanja: explicit.hanja || LOANWORD_HINTS[vocab.word],
      tip: explicit.tip || '外來語直接用韓文字母拼出英文發音，照 40 音唸出來就能立刻聯想到意思！',
      pair: explicit.pair || null,
    };
  }

  // Priority 4: Auto Hanja breakdown for 漢字詞 category
  const inferred = inferHanjaForHanjaCategory(vocab);
  if (inferred) {
    return {
      hanja: explicit.hanja || inferred.hanja,
      tip: explicit.tip || inferred.tip,
      pair: explicit.pair || null,
    };
  }

  // Priority 5: Return explicit fields if any, or smart contextual fallback
  if (explicit.hanja || explicit.tip || explicit.pair) {
    return explicit;
  }

  if (vocab.sentence) {
    return {
      hanja: '',
      tip: `別單獨死背「${vocab.word}」，大聲跟讀下方例句 3 次，把單字綁定在完整句子裡最容易記住！`,
      pair: null,
    };
  }

  return { hanja: '', tip: '', pair: null };
}
