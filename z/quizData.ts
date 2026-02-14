import type { QuizItem } from './types';
import MovieIcon from './components/quiz/interactive/MovieIcon';
import GameIcon from './components/quiz/interactive/GameIcon';
import CookIcon from './components/quiz/interactive/CookIcon';
import JustTalkIcon from './components/quiz/interactive/JustTalkIcon';
import LhwaIcon from './components/quiz/interactive/LhwaIcon';
import ZbKbirIcon from './components/quiz/interactive/ZbKbirIcon';
import PizzaIcon from './components/quiz/interactive/PizzaIcon';
import TacosIcon from './components/quiz/interactive/TacosIcon';
import ChillYanisIcon from './components/quiz/interactive/ChillYanisIcon';
import AngrySouadIcon from './components/quiz/interactive/AngrySouadIcon';
import MemoryIcon from './components/quiz/interactive/MemoryIcon';
import FutureIcon from './components/quiz/interactive/FutureIcon';
import PatienceIcon from './components/quiz/interactive/PatienceIcon';
import LaughIcon from './components/quiz/interactive/LaughIcon';
import SupportIcon from './components/quiz/interactive/SupportIcon';
import AdventureIcon from './components/quiz/interactive/AdventureIcon';
import YanisKoulchiIcon from './components/quiz/interactive/YanisKoulchiIcon';
import ParisIcon from './components/quiz/interactive/ParisIcon';
import BaliIcon from './components/quiz/interactive/BaliIcon';
import TVSeriesIcon from './components/quiz/interactive/TVSeriesIcon';
import QuestionMarkIcon from './components/quiz/interactive/QuestionMarkIcon';


export const quizData: QuizItem[] = [
  // Questions 1-4 (Mix)
  {
    type: 'normal',
    question: 'Chno hiya akter 7aja katbghiha f "Yanis w Souad"?',
    options: ['De7k dyalna', 'Tiqa li binatna', 'Da3m dyalna l b3diyatna', 'Koulchi!'],
  },
  {
    type: 'interactive',
    question: 'Achmen film wla serie bghiti ntfrjo fiha?',
    options: [
      { id: 'culpa-mia', name: 'Culpa Mia', icon: MovieIcon, reveal: 'Yesss! Nwjdo l snacks o ntfrjo fih bjoj.' },
      { id: 'turkish-series', name: 'Serie Torkiya', icon: TVSeriesIcon, reveal: 'Hahaha واخا a lalla, nchofo l 7alaqa 1000.' },
      { id: 'other-movie', name: 'Chi 7aja okhra', icon: QuestionMarkIcon, reveal: '', isSomethingElse: true, category: 'movie' },
    ],
  },
  {
    type: 'normal',
    question: 'Wach katbghini a 7obi Souad?',
    options: ['Ah, bzaaaf!', 'Kter men ay 7aja', 'Kanmout 3lik', 'Bien sûr!'],
  },
  {
    type: 'interactive',
    question: 'Ila kanet 3ndna superpower, chno tkoun?',
    options: [
      { id: 'lhwa', name: 'L7wa Bla 7sab', icon: LhwaIcon, reveal: 'Hahaha الاختيار الأمثل! غانخليو ديما الجو سخون بيناتنا.' },
      { id: 'zb-kbir', name: 'Zb Kbirrr', icon: ZbKbirIcon, reveal: 'هههههه نتي عزيز عليك غا لكبير. ماشي مشكل a 7obi.' },
    ],
  },
  // Questions 5-8 (Prank & Funny)
  {
    type: 'normal',
    question: 'Chno hiya l oghniya li katsm3iha o katfkrek fina?',
    options: ['re6ce - brown eyes', 'Lana Del Rey - Young and Beautiful', 'Lana Del Rey - Summertime Sadness', 'Lana Del Rey - Love'],
  },
  {
    type: 'interactive',
    question: 'Chno hiya lmakla dyalna rrasmiya?',
    options: [
        {id: 'pizza', name: 'Pizza', icon: PizzaIcon, reveal: 'B7al l pizza, 7obna fih bzaf dl adwaq zwina!'},
        {id: 'tacos', name: 'Tacos', icon: TacosIcon, reveal: 'Tacos! Mkhlt o bnina, b7al 7yatna bjoj.'},
    ]
  },
  {
    type: 'interactive',
    question: 'Be sra7a... Chkoun fih sda3 kter?',
    options: [
        {id: 'yanis', name: 'Yanis L Hadi', icon: ChillYanisIcon, reveal: 'Ana Dima chill a 7yati, nti li m3sba chwiya.'},
        {id: 'souad', name: 'Souad L M3gaza', icon: AngrySouadIcon, reveal: 'Hahaha 3raftk ghadi tkhtari rassek! Kanbghik b sda3ek.'},
    ]
  },
  {
    type: 'interactive',
    question: 'Chkoun ghadi yrb7 ila tnaqchna?',
    prankType: 'moving-buttons',
    options: [
        {id: 'yanis', name: 'Yanis', icon: ChillYanisIcon, reveal: 'Aah khellitini nrb7! Merci a 7obbi.'},
        {id: 'souad', name: 'Souad', icon: AngrySouadIcon, reveal: 'Bien sûr nti li katrb7i dima, a l boss dyali!'},
    ]
  },
  // Questions 9-15 (Mix)
  {
    type: 'normal',
    question: 'Awal 7aja ghadi ndiroha mnin ntlaqaw?',
    options: ['N3enqek b jehd', 'Ngleso o nhdro', 'Lhwa', 'Koulchi hadchi'],
  },
  {
    type: 'interactive',
    question: 'Chkoun howa ahssan wa7ed f l3alam?',
    options: [
        {id: 'yanis1', name: 'Yanis', icon: ChillYanisIcon, reveal: 'Réponse s7i7a!'},
        {id: 'yanis2', name: 'Yanis', icon: YanisKoulchiIcon, reveal: 'Réponse s7i7a!'},
        {id: 'yanis3', name: 'Yanis', icon: JustTalkIcon, reveal: 'Réponse s7i7a!'},
        {id: 'yanis4', name: 'Yanis', icon: SupportIcon, reveal: 'Réponse s7i7a!'},
    ]
  },
    {
    type: 'normal',
    question: 'F kelma we7da, chno howa lmostqbal dyalna?',
    options: ['Zwin', 'Sa3ada', '7ob', 'Koulchi hadchi'],
  },
  {
    type: 'interactive',
    question: 'Chno ahssan blassa f l3alam nsafro liha?',
    options: [
        {id: 'paris', name: 'Paris', icon: ParisIcon, reveal: 'Paris, مدينت الحب، بحال حبنا'},
        {id: 'bali', name: 'Bali', icon: BaliIcon, reveal: 'Bali, bach nstمتعوا بالطبيعة والهدوء ديالها'},
        { id: 'other-city', name: 'Blassa okhra', icon: QuestionMarkIcon, reveal: '', isSomethingElse: true, category: 'city' },
    ]
  },
  {
    type: 'normal',
    question: 'Chno katعلمت مني فهاد العلاقة؟',
    options: ['Sbar', 'L7ob l7a9i9i', 'Lhwa', 'Nkon calm'],
  },
  {
    type: 'normal',
    question: 'Chno hia ahssan dikra 3ndek m3aya?',
    options: ['Awel mera hdrenna', 'Chi nhar de7ekna bzaf', 'Mnin glt lik kanbghik', 'Kolhom zwinin'],
  },
    {
    type: 'interactive',
    question: 'Chno li kaykhli 3alaqtna speciale?',
    options: [
        {id: 'laugh', name: 'De7k', icon: LaughIcon, reveal: 'De7k dyalna makaynsach!'},
        {id: 'support', name: 'Da3m', icon: SupportIcon, reveal: 'Dima kanlqawk f jnbi.'},
    ]
  },

  // Questions 16-20 (Love Letter Parts)
  {
    type: 'interactive',
    question: 'Khtari kelma twsef 7obna:',
    options: [
        {id: 'memory', name: 'Dikra', icon: MemoryIcon, reveal: 'L 7oubi Souad, koul la7da m3ak hiya dikra zwina kanحتفظ biha f 9elbi. Men awel nhar hdert m3ak, 3reft belli ntiya hiya lmera li ghadi tbeddel 7yati. Koul de7ka dyalk, koul hdra dyalk, koul nazra men 3inik, koulchi merسوم f l mémoire dyali.'},
        {id: 'future', name: 'Mostaqbal', icon: FutureIcon, reveal: 'A 7yati Souad, mnin kanfker f lmostaqbal, kantkhayel kolchi m3ak. Nti hiya lmostaqbal li bghit, o kan تسنا bfarigh saber lnhar li ghadi nbdaw fih 7yatna jDida bjoj.'},
    ]
  },
  {
    type: 'interactive',
    question: 'Chno hia lqowwa dyalna?',
    options: [
        {id: 'patience', name: 'Sbar', icon: PatienceIcon, reveal: 'Wakha lmasafa, sberna kayzid yqewwi 7obna kter w kter. Kayen ayam s3iba, walakin dima kan3erfo belli f lekher ghadi nkono bjoj. Had sber howa li kaykhellina ntiqo f b3diyatna o f mostaqbalna li ghadi ykoun zwin bzaf.'},
        {id: 'trust', name: 'Tiqa', icon: BaliIcon, reveal: 'Tiqa li binatna hiya l2assas dyal koulchi, o ana kanbghik 3liha. Kan3ref belli n9der n3awd lik ay 7aja, o nti kat3erfi belli dima ghadi nlqak f jenbi. Had tiqa hiya li katkhlina qrab wakha b3ad.'},
    ]
  },
  {
    type: 'interactive',
    question: 'Khtari l oghniya dyalna:',
    options: [
        {id: 'laugh-song', name: 'De7ka dyalk', icon: LaughIcon, reveal: 'De7ka dyalk hiya a7ssan oghniya f 3iniya, katnssini f koulchi. Mnin katkoni fer7ana, l3alam kolo kayban zwin. Sotek kayrje3 fia rrou7, o kay7eyed menni l3ya, kantmenna nsm3o lyl o nhar, o nti 7daya.'},
        {id: 'support-song', name: 'Sotek', icon: JustTalkIcon, reveal: 'Sotek fih 7anan o dafء, kay7esseni b l2aman. Mnin kanhdro, kan7es bik 9riba lia bzaf. Lhedra dyalk hiya dawa dyali, o hiya li kat3aweni nkemel.'},
    ]
  },
  {
    type: 'interactive',
    question: 'Achmen مغامرة bghiti t3ichiha m3aya?',
    options: [
        {id: 'adventure', name: 'Nsafro', icon: AdventureIcon, reveal: 'Bghit nsafro l3alam kolo, o nktachfo blayes jdida, o n3icho avonturat jdida, ana w yak, walakin l moghamara l kbira hiya nعيشو 7yatna 7da b3diyatna, f lfer7a o f lqer7a.'},
        {id: 'home', name: 'Nskno bjoj', icon: FutureIcon, reveal: 'A7ssan moghamara hiya nbniw 7yatna bjoj, f dar wa7da, koul sba7 nfi9 3la wjhek. Ntiybo bjoj, ntfrjo f l aflam bjoj, o n partageaw koulchi. Hadchi li bghit kter men ay 7aja.'},
    ]
  },
  {
    type: 'interactive',
    question: 'Akhir kelma, chno ana lik?',
    options: [
        {id: 'koulchi', name: 'Koulchi', icon: YanisKoulchiIcon, reveal: 'F lekher, bghit n3awed ngolik: Nti koulchi f 7yati, nti lfer7a, nti l2amal, nti l7ob. Nti hiya sa3ada dyali, l mera li kant dima kan7lem biha. M3ak, koulchi zwin. Kanbghik kter men ay 7aja f had l3alam o kanwa3dek nbqa dima ntehla fik o nbghik kter koul nhar. Dima dyalk, Yanis.'},
        {id: 'sa3ada', name: 'Sa3ada', icon: LaughIcon, reveal: 'O bghit nzid: Nti hiya sa3ada dyali, l mera li kant dima kan7lem biha. M3ak, koulchi zwin, o wakha l masafa, kan7es bik dima 9riba. Kanbghik kter men ay 7aja f had l3alam o kanwa3dek nbqa dima ntehla fik o nbghik kter koul nhar. Dima dyalk, Yanis.'},
    ]
  },
];