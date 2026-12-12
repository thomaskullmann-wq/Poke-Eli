'use strict';
/* ---------- catch plan: data from public game files (PokeMiners, PvPoke), regionals checked Dec 2026 ---------- */
const GD={"un":[489,490,493,746,772,773,801,833,834,868,869,871,875,878,879,880,881,882,883,896,897,898,902,951,952,953,954,963,964,967,976,981,984,985,986,987,988,989,990,991,992,993,994,995,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1014,1015,1016,1017,1018,1020,1021,1022,1023,1024,1025],"e":{"2":{"f":1,"c":25},"3":{"f":2,"c":100},"5":{"f":4,"c":25},"6":{"f":5,"c":100},"8":{"f":7,"c":25},"9":{"f":8,"c":100},"11":{"f":10,"c":12},"12":{"f":11,"c":50},"14":{"f":13,"c":12},"15":{"f":14,"c":50},"17":{"f":16,"c":12},"18":{"f":17,"c":50},"20":{"f":19,"c":25},"22":{"f":21,"c":50},"24":{"f":23,"c":50},"25":{"f":172,"c":25},"26":{"f":25,"c":50},"28":{"f":27,"c":50},"30":{"f":29,"c":25},"31":{"f":30,"c":100},"33":{"f":32,"c":25},"34":{"f":33,"c":100},"35":{"f":173,"c":25},"36":{"f":35,"c":50},"38":{"f":37,"c":50},"39":{"f":174,"c":25},"40":{"f":39,"c":50},"42":{"f":41,"c":25},"44":{"f":43,"c":25},"45":{"f":44,"c":100},"47":{"f":46,"c":50},"49":{"f":48,"c":50},"51":{"f":50,"c":50},"53":{"f":52,"c":50},"55":{"f":54,"c":50},"57":{"f":56,"c":50},"59":{"f":58,"c":50},"61":{"f":60,"c":25},"62":{"f":61,"c":100},"64":{"f":63,"c":25},"65":{"f":64,"c":100,"tr":1},"67":{"f":66,"c":25},"68":{"f":67,"c":100,"tr":1},"70":{"f":69,"c":25},"71":{"f":70,"c":100},"73":{"f":72,"c":50},"75":{"f":74,"c":25},"76":{"f":75,"c":100,"tr":1},"78":{"f":77,"c":50},"80":{"f":79,"c":50},"82":{"f":81,"c":25},"85":{"f":84,"c":50},"87":{"f":86,"c":50},"89":{"f":88,"c":50},"91":{"f":90,"c":50},"93":{"f":92,"c":25},"94":{"f":93,"c":100,"tr":1},"97":{"f":96,"c":50},"99":{"f":98,"c":50},"101":{"f":100,"c":50},"103":{"f":102,"c":50},"105":{"f":104,"c":50},"106":{"f":236,"c":25},"107":{"f":236,"c":25},"110":{"f":109,"c":50},"112":{"f":111,"c":25},"113":{"f":440,"c":25,"km":15},"117":{"f":116,"c":25},"119":{"f":118,"c":50},"121":{"f":120,"c":50},"122":{"f":439,"c":50,"km":15},"124":{"f":238,"c":25},"125":{"f":239,"c":25},"126":{"f":240,"c":25},"130":{"f":129,"c":400},"134":{"f":133,"c":25},"135":{"f":133,"c":25},"136":{"f":133,"c":25},"139":{"f":138,"c":50},"141":{"f":140,"c":50},"143":{"f":446,"c":50},"148":{"f":147,"c":25},"149":{"f":148,"c":100},"153":{"f":152,"c":25},"154":{"f":153,"c":100},"156":{"f":155,"c":25},"157":{"f":156,"c":100},"159":{"f":158,"c":25},"160":{"f":159,"c":100},"162":{"f":161,"c":25},"164":{"f":163,"c":50},"166":{"f":165,"c":25},"168":{"f":167,"c":50},"169":{"f":42,"c":100},"171":{"f":170,"c":50},"176":{"f":175,"c":25},"178":{"f":177,"c":50},"180":{"f":179,"c":25},"181":{"f":180,"c":100},"182":{"f":44,"c":100,"i":"ITEM_SUN_STONE"},"183":{"f":298,"c":25},"184":{"f":183,"c":25},"185":{"f":438,"c":50,"km":15},"186":{"f":61,"c":100,"i":"ITEM_KINGS_ROCK"},"188":{"f":187,"c":25},"189":{"f":188,"c":100},"192":{"f":191,"c":50,"i":"ITEM_SUN_STONE"},"195":{"f":194,"c":50},"196":{"f":133,"c":25,"w":"d","km":10},"197":{"f":133,"c":25,"w":"n","km":10},"199":{"f":79,"c":50,"i":"ITEM_KINGS_ROCK"},"202":{"f":360,"c":25},"205":{"f":204,"c":50},"208":{"f":95,"c":50,"i":"ITEM_METAL_COAT"},"210":{"f":209,"c":50},"212":{"f":123,"c":50,"i":"ITEM_METAL_COAT"},"217":{"f":216,"c":50},"219":{"f":218,"c":50},"221":{"f":220,"c":25},"224":{"f":223,"c":50},"226":{"f":458,"c":50},"229":{"f":228,"c":50},"230":{"f":117,"c":100,"i":"ITEM_DRAGON_SCALE"},"232":{"f":231,"c":50},"233":{"f":137,"c":25,"i":"ITEM_UP_GRADE"},"237":{"f":236,"c":25},"242":{"f":113,"c":50},"247":{"f":246,"c":25},"248":{"f":247,"c":100},"253":{"f":252,"c":25},"254":{"f":253,"c":100},"256":{"f":255,"c":25},"257":{"f":256,"c":100},"259":{"f":258,"c":25},"260":{"f":259,"c":100},"262":{"f":261,"c":50},"264":{"f":263,"c":50},"266":{"f":265,"c":12},"267":{"f":266,"c":50},"268":{"f":265,"c":12},"269":{"f":268,"c":50},"271":{"f":270,"c":25},"272":{"f":271,"c":100},"274":{"f":273,"c":25},"275":{"f":274,"c":100},"277":{"f":276,"c":50},"279":{"f":278,"c":50},"281":{"f":280,"c":25},"282":{"f":281,"c":100},"284":{"f":283,"c":50},"286":{"f":285,"c":50},"288":{"f":287,"c":25},"289":{"f":288,"c":100},"291":{"f":290,"c":50},"294":{"f":293,"c":12},"295":{"f":294,"c":50},"297":{"f":296,"c":50},"301":{"f":300,"c":50},"305":{"f":304,"c":25},"306":{"f":305,"c":100},"308":{"f":307,"c":50},"310":{"f":309,"c":50},"315":{"f":406,"c":25},"317":{"f":316,"c":50},"319":{"f":318,"c":50},"321":{"f":320,"c":400},"323":{"f":322,"c":50},"326":{"f":325,"c":50},"329":{"f":328,"c":25},"330":{"f":329,"c":100},"332":{"f":331,"c":50},"334":{"f":333,"c":400},"340":{"f":339,"c":50},"342":{"f":341,"c":50},"344":{"f":343,"c":50},"346":{"f":345,"c":50},"348":{"f":347,"c":50},"350":{"f":349,"c":100,"km":20},"354":{"f":353,"c":50},"356":{"f":355,"c":25},"358":{"f":433,"c":50},"362":{"f":361,"c":100},"364":{"f":363,"c":25},"365":{"f":364,"c":100},"367":{"f":366,"c":50},"368":{"f":366,"c":50},"372":{"f":371,"c":25},"373":{"f":372,"c":100},"375":{"f":374,"c":25},"376":{"f":375,"c":100},"388":{"f":387,"c":25},"389":{"f":388,"c":100},"391":{"f":390,"c":25},"392":{"f":391,"c":100},"394":{"f":393,"c":25},"395":{"f":394,"c":100},"397":{"f":396,"c":25},"398":{"f":397,"c":100},"400":{"f":399,"c":50},"402":{"f":401,"c":50},"404":{"f":403,"c":25},"405":{"f":404,"c":100},"407":{"f":315,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"409":{"f":408,"c":50},"411":{"f":410,"c":50},"413":{"f":412,"c":50,"g":"F"},"414":{"f":412,"c":50,"g":"M"},"416":{"f":415,"c":50,"g":"F"},"419":{"f":418,"c":50},"421":{"f":420,"c":50},"423":{"f":422,"c":50},"424":{"f":190,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"426":{"f":425,"c":50},"428":{"f":427,"c":50},"429":{"f":200,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"430":{"f":198,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"432":{"f":431,"c":50},"435":{"f":434,"c":50},"437":{"f":436,"c":50},"444":{"f":443,"c":25},"445":{"f":444,"c":100},"448":{"f":447,"c":50},"450":{"f":449,"c":50},"452":{"f":451,"c":50},"454":{"f":453,"c":50},"457":{"f":456,"c":50},"460":{"f":459,"c":50},"461":{"f":215,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"462":{"f":82,"c":100,"l":"MAGNETIC"},"463":{"f":108,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"464":{"f":112,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"465":{"f":114,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"466":{"f":125,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"467":{"f":126,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"468":{"f":176,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"469":{"f":193,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"470":{"f":133,"c":25,"l":"MOSSY"},"471":{"f":133,"c":25,"l":"GLACIAL"},"472":{"f":207,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"473":{"f":221,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"474":{"f":233,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"475":{"f":281,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE","g":"M"},"476":{"f":299,"c":50,"l":"MAGNETIC"},"477":{"f":356,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE"},"478":{"f":361,"c":100,"i":"ITEM_GEN4_EVOLUTION_STONE","g":"F"},"496":{"f":495,"c":25},"497":{"f":496,"c":100},"499":{"f":498,"c":25},"500":{"f":499,"c":100},"502":{"f":501,"c":25},"503":{"f":502,"c":100},"505":{"f":504,"c":50},"507":{"f":506,"c":25},"508":{"f":507,"c":100},"510":{"f":509,"c":50},"512":{"f":511,"c":50,"i":"ITEM_GEN5_EVOLUTION_STONE"},"514":{"f":513,"c":50,"i":"ITEM_GEN5_EVOLUTION_STONE"},"516":{"f":515,"c":50,"i":"ITEM_GEN5_EVOLUTION_STONE"},"518":{"f":517,"c":50,"i":"ITEM_GEN5_EVOLUTION_STONE"},"520":{"f":519,"c":12},"521":{"f":520,"c":50},"523":{"f":522,"c":50},"525":{"f":524,"c":50},"526":{"f":525,"c":200,"tr":1},"528":{"f":527,"c":50,"km":1},"530":{"f":529,"c":50},"533":{"f":532,"c":50},"534":{"f":533,"c":200,"tr":1},"536":{"f":535,"c":25},"537":{"f":536,"c":100},"541":{"f":540,"c":25},"542":{"f":541,"c":100},"544":{"f":543,"c":25},"545":{"f":544,"c":100},"547":{"f":546,"c":50,"i":"ITEM_SUN_STONE"},"549":{"f":548,"c":50,"i":"ITEM_SUN_STONE"},"552":{"f":551,"c":25},"553":{"f":552,"c":100},"555":{"f":554,"c":50},"558":{"f":557,"c":50},"560":{"f":559,"c":50},"563":{"f":562,"c":50},"565":{"f":564,"c":50},"567":{"f":566,"c":50},"569":{"f":568,"c":50},"571":{"f":570,"c":50},"573":{"f":572,"c":50,"i":"ITEM_GEN5_EVOLUTION_STONE"},"575":{"f":574,"c":25},"576":{"f":575,"c":100},"578":{"f":577,"c":25},"579":{"f":578,"c":100},"581":{"f":580,"c":50},"583":{"f":582,"c":25},"584":{"f":583,"c":100},"586":{"f":585,"c":50},"589":{"f":588,"c":200,"tr":1},"591":{"f":590,"c":50},"593":{"f":592,"c":50},"596":{"f":595,"c":50},"598":{"f":597,"c":50},"600":{"f":599,"c":25},"601":{"f":600,"c":100},"603":{"f":602,"c":25},"604":{"f":603,"c":100,"i":"ITEM_GEN5_EVOLUTION_STONE"},"606":{"f":605,"c":50},"608":{"f":607,"c":25},"609":{"f":608,"c":100,"i":"ITEM_GEN5_EVOLUTION_STONE"},"611":{"f":610,"c":25},"612":{"f":611,"c":100},"614":{"f":613,"c":50},"617":{"f":616,"c":200,"tr":1},"620":{"f":619,"c":50},"623":{"f":622,"c":50},"625":{"f":624,"c":50},"628":{"f":627,"c":50},"630":{"f":629,"c":50},"634":{"f":633,"c":25},"635":{"f":634,"c":100},"637":{"f":636,"c":400},"651":{"f":650,"c":25},"652":{"f":651,"c":100},"654":{"f":653,"c":25},"655":{"f":654,"c":100},"657":{"f":656,"c":25},"658":{"f":657,"c":100},"660":{"f":659,"c":50},"662":{"f":661,"c":25},"663":{"f":662,"c":100},"665":{"f":664,"c":25},"666":{"f":665,"c":100},"668":{"f":667,"c":50,"g":"M"},"670":{"f":669,"c":25},"671":{"f":670,"c":100,"q":["BUDDY_EARN_AFFECTION_POINTS",20,[]]},"673":{"f":672,"c":50},"675":{"f":674,"c":50,"q":["CATCH_POKEMON",32,["DARK"]]},"678":{"f":677,"c":50,"g":"M"},"680":{"f":679,"c":25},"681":{"f":680,"c":100},"683":{"f":682,"c":50,"q":["USE_INCENSE",1,[]]},"685":{"f":684,"c":50,"q":["BUDDY_FEED",25,[]]},"687":{"f":686,"c":50,"w":"u"},"689":{"f":688,"c":50},"691":{"f":690,"c":50},"693":{"f":692,"c":50},"695":{"f":694,"c":50,"i":"ITEM_SUN_STONE"},"697":{"f":696,"c":50,"w":"d"},"699":{"f":698,"c":50,"w":"n"},"700":{"f":133,"c":25,"q":["BUDDY_EARN_AFFECTION_POINTS",70,[]]},"705":{"f":704,"c":25},"706":{"f":705,"c":100,"l":"RAINY"},"709":{"f":708,"c":200,"tr":1},"711":{"f":710,"c":200,"tr":1},"713":{"f":712,"c":50},"715":{"f":714,"c":400},"723":{"f":722,"c":25},"724":{"f":723,"c":100},"726":{"f":725,"c":25},"727":{"f":726,"c":100},"729":{"f":728,"c":25},"730":{"f":729,"c":100},"732":{"f":731,"c":25},"733":{"f":732,"c":100},"735":{"f":734,"c":50,"w":"d"},"737":{"f":736,"c":25},"738":{"f":737,"c":100,"l":"MAGNETIC"},"740":{"f":739,"c":50,"l":"GLACIAL"},"743":{"f":742,"c":50},"745":{"f":744,"c":50},"748":{"f":747,"c":50},"750":{"f":749,"c":50},"752":{"f":751,"c":50},"754":{"f":753,"c":50,"w":"d"},"756":{"f":755,"c":50},"758":{"f":757,"c":50,"g":"F"},"760":{"f":759,"c":400},"762":{"f":761,"c":25},"763":{"f":762,"c":100},"768":{"f":767,"c":400},"770":{"f":769,"c":50},"773":{"f":772,"c":200},"783":{"f":782,"c":25},"784":{"f":783,"c":100},"790":{"f":789,"c":25},"791":{"f":790,"c":100,"w":"d"},"792":{"f":790,"c":100,"w":"n"},"804":{"f":803,"c":200,"q":["CATCH_POKEMON",20,["DRAGON"]]},"809":{"f":808,"c":400},"811":{"f":810,"c":25},"812":{"f":811,"c":100},"814":{"f":813,"c":25},"815":{"f":814,"c":100},"817":{"f":816,"c":25},"818":{"f":817,"c":100},"820":{"f":819,"c":50},"822":{"f":821,"c":25},"823":{"f":822,"c":100},"825":{"f":824,"c":25},"826":{"f":825,"c":100},"828":{"f":827,"c":50},"830":{"f":829,"c":50},"832":{"f":831,"c":50},"834":{"f":833,"c":50},"836":{"f":835,"c":50},"838":{"f":837,"c":25},"839":{"f":838,"c":100},"841":{"f":840,"c":200,"i":"ITEM_OTHER_EVOLUTION_STONE_MAPLE_B","ic":20},"842":{"f":840,"c":200,"i":"ITEM_OTHER_EVOLUTION_STONE_MAPLE_A","ic":20},"844":{"f":843,"c":50},"847":{"f":846,"c":50},"849":{"f":848,"c":400},"851":{"f":850,"c":50},"853":{"f":852,"c":50},"855":{"f":854,"c":50},"857":{"f":856,"c":25},"858":{"f":857,"c":100},"860":{"f":859,"c":25},"861":{"f":860,"c":100},"862":{"f":264,"c":100,"fm":"GA"},"863":{"f":52,"c":50,"fm":"GA"},"864":{"f":222,"c":50,"fm":"GA"},"865":{"f":83,"c":50,"fm":"GA","q":["LAND_THROW",10,[]]},"866":{"f":122,"c":50,"fm":"GA"},"867":{"f":562,"c":50,"fm":"GA","q":["COMPLETE_RAID_BATTLE",10,[]]},"869":{"f":868,"c":50},"873":{"f":872,"c":400,"w":"n","q":["BUDDY_EARN_AFFECTION_POINTS",10,[]]},"879":{"f":878,"c":50},"886":{"f":885,"c":25},"887":{"f":886,"c":100},"892":{"f":891,"c":200,"q":["COMPLETE_BATTLE",30,["DARK"]]},"901":{"f":217,"c":100,"w":"m"},"903":{"f":215,"c":100,"fm":"HI","w":"d","km":7},"904":{"f":211,"c":50,"fm":"HI","q":["COMPLETE_RAID_BATTLE",10,[]]},"907":{"f":906,"c":25},"908":{"f":907,"c":100},"910":{"f":909,"c":25},"911":{"f":910,"c":100},"913":{"f":912,"c":25},"914":{"f":913,"c":100},"916":{"f":915,"c":50,"g":"M"},"918":{"f":917,"c":50},"920":{"f":919,"c":50},"922":{"f":921,"c":25},"923":{"f":922,"c":100,"km":25},"925":{"f":924,"c":50},"927":{"f":926,"c":50},"929":{"f":928,"c":25},"930":{"f":929,"c":100},"933":{"f":932,"c":25},"934":{"f":933,"c":100},"936":{"f":935,"c":50,"q":["FIGHT_POKEMON",30,["PSYCHIC"]]},"937":{"f":935,"c":50,"q":["FIGHT_POKEMON",30,["GHOST"]]},"939":{"f":938,"c":50},"941":{"f":940,"c":50},"943":{"f":942,"c":50},"945":{"f":944,"c":50},"947":{"f":946,"c":50},"949":{"f":948,"c":50},"952":{"f":951,"c":50},"954":{"f":953,"c":50},"956":{"f":955,"c":50},"958":{"f":957,"c":25},"959":{"f":958,"c":100},"961":{"f":960,"c":50},"964":{"f":963,"c":50},"966":{"f":965,"c":50},"970":{"f":969,"c":50},"972":{"f":971,"c":50},"975":{"f":974,"c":50},"979":{"f":57,"c":100,"q":["FIGHT_POKEMON",30,["GHOST","PSYCHIC"]]},"980":{"f":194,"c":50,"fm":"PA"},"982":{"f":206,"c":50},"983":{"f":625,"c":100,"q":["COMPLETE_BATTLE",15,["DARK","STEEL"]]},"997":{"f":996,"c":25},"998":{"f":997,"c":100},"1000":{"f":999,"c":0,"i":"ITEM_OTHER_EVOLUTION_STONE_A","ic":999},"1011":{"f":840,"c":200,"i":"ITEM_OTHER_EVOLUTION_STONE_MAPLE_C","ic":20},"1013":{"f":1012,"c":50},"1019":{"f":1011,"c":400,"q":["CATCH_POKEMON",7,["DRAGON"]]}},"cls":{"144":"L","145":"L","146":"L","150":"L","151":"M","243":"L","244":"L","245":"L","249":"L","250":"L","251":"M","377":"L","378":"L","379":"L","380":"L","381":"L","382":"L","383":"L","384":"L","385":"M","386":"M","480":"L","481":"L","482":"L","483":"L","484":"L","485":"L","486":"L","487":"L","488":"L","489":"M","490":"M","491":"M","492":"M","493":"M","494":"M","638":"L","639":"L","640":"L","641":"L","642":"L","643":"L","644":"L","645":"L","646":"L","647":"M","648":"M","649":"M","716":"L","717":"L","718":"L","719":"M","720":"M","721":"M","772":"L","773":"L","785":"L","786":"L","787":"L","788":"L","789":"L","790":"L","791":"L","792":"L","793":"U","794":"U","795":"U","796":"U","797":"U","798":"U","799":"U","800":"L","801":"M","802":"M","803":"U","804":"U","805":"U","806":"U","807":"M","808":"M","809":"M","888":"L","889":"L","890":"L","891":"L","892":"L","893":"M","894":"L","895":"L","896":"L","897":"L","898":"L","905":"L","1001":"L","1002":"L","1003":"L","1004":"L","1007":"L","1008":"L","1009":"L","1010":"L","1014":"L","1015":"L","1016":"L","1017":"L","1020":"L","1021":"L","1022":"L","1023":"L","1024":"L","1025":"M"},"reg":{"83":"ea","115":"au","122":"eu","128":"tau","214":"latam","222":"trop","313":"eaa","314":"amaf","324":"sasia","335":"eaa","336":"amaf","337":"west","338":"east","357":"afr","369":"oc","417":"arctic","439":"eu","441":"south","455":"seus","480":"apac","481":"emea","482":"am","511":"apac","512":"apac","513":"emea","514":"emea","515":"am","516":"am","538":"amaf","539":"eaa","556":"mar","561":"egy","626":"nyc","631":"eaa","632":"amaf","701":"mx","707":"fr","764":"hi","794":"am","795":"emea","796":"apac","797":"south","798":"north","805":"east","806":"west","874":"uk"},"here":[122,128,313,335,338,439,481,513,514,539,631,795,798,805],"forms":[422,423,550,669,670,671,741,774,931,978],"baby":[172,173,174,175,236,238,239,240,298,360,406,433,438,439,440,446,447,458,848]};
const UNRELEASED=new Set(GD.un), HERE=new Set(GD.here), FORMREG=new Set(GD.forms), BABY=new Set(GD.baby);
/* texts: [en, de, it] */
const LI = ()=>({en:0,de:1,it:2})[S.lang];
const tx = a=>a[LI()];
const PT = {
 tab:['Catch plan','Fang-Plan','Piano'],
 miss:['missing','fehlen dir','mancanti'],
 inGo:['in Pokémon GO','in Pokémon GO','in Pokémon GO'],
 notYet:['not released yet','noch nicht erschienen','non ancora usciti'],
 byEvo:['by evolving','durch Entwickeln','da far evolvere'],
 byCatch:['by catching or hatching','durch Fangen oder Ausbrüten','da catturare o far schiudere'],
 caughtOf:['of the obtainable ones caught','der erhältlichen gefangen','di quelli ottenibili catturati'],
 ready:['Evolve now','Jetzt entwickeln','Da far evolvere subito'],
 readyX:['You already have the pre-evolution; candy and items still required. Cheapest first.','Die Vorstufe hast du schon; Bonbons und Items brauchst du noch. Günstigste zuerst.','Hai già la pre-evoluzione; servono ancora caramelle e strumenti. Prima i più economici.'],
 items:['Items to collect','Items besorgen','Strumenti da procurare'],
 itemsX:['Number = missing Pokémon that need it. One lure works for several while it is active.','Zahl = fehlende Pokémon, die das brauchen. Ein Lockmodul reicht für mehrere, solange es läuft.','Numero = Pokémon mancanti che ne hanno bisogno. Un modulo esca vale per più Pokémon finché è attivo.'],
 buddy:['Buddy tasks','Kumpel-Aufgaben','Obiettivi con il compagno'],
 here:['Regionals you can find in Europe','Regionale: hier in Europa möglich','Regionali: trovabili in Europa'],
 away:['Regionals: trade or travel','Regionale: nur durch Tausch oder Reise','Regionali: solo con scambio o viaggio'],
 special:['Raids, research, special cases','Raids, Forschung, Sonderfälle','Raid, ricerche, casi speciali'],
 wait:['Catch the pre-evolution first','Erst die Vorstufe fangen','Prima cattura la pre-evoluzione'],
 rest:['Catch or hatch','Fangen oder Ausbrüten','Da catturare o far schiudere'],
 not:['Not in Pokémon GO yet','Noch nicht in Pokémon GO','Non ancora in Pokémon GO'],
 empty:['Nothing is marked as caught yet, so everything shows up here. First tick what you have under Quick mark.','Noch nichts als gefangen eingetragen, darum steht hier alles. Erst in der Schnellerfassung abhaken, was du hast.','Non hai ancora segnato nessun Pokémon, quindi qui c’è tutto. Prima spunta quelli che hai in Spunta rapida.'],
 none:['Nothing missing here. 🎉','Hier fehlt nichts. 🎉','Qui non manca niente. 🎉'],
 stand:['Game data as of December 2026. Events, spawns and current raid bosses are deliberately left out because they keep changing.','Stand der Spieldaten: Dezember 2026. Events, Spawns und aktuelle Raid-Bosse fehlen hier bewusst, die wechseln ständig.','Dati di gioco aggiornati a dicembre 2026. Eventi, apparizioni e boss dei raid non ci sono di proposito: cambiano di continuo.'],
 unrel:['Not in Pokémon GO yet (as of 12/2026)','Noch nicht in Pokémon GO (Stand 12/2026)','Non ancora in Pokémon GO (al 12/2026)'],
 regional:['Regional','Regional','Regionale'],
 travel:['here only by trade or travel','hier nur durch Tausch oder Reise','qui solo con scambio o viaggio'],
 forms:['Forms differ by world region','Formen je nach Weltregion','Le forme cambiano in base alla zona del mondo'],
 L:['Legendary: mostly from raids, which rotate','Legendär: meist nur aus Raids, die wechseln','Leggendario: di solito solo dai raid, che ruotano'],
 M:['Mythical: mostly through research or events','Mysteriös: meist über Forschung oder Events','Misterioso: di solito da ricerche o eventi'],
 U:['Ultra Beast: mostly from raids','Ultrabestie: meist aus Raids','Ultracreatura: di solito dai raid'],
 baby:['Baby Pokémon: mostly from eggs','Baby-Pokémon: meist nur aus Eiern','Cucciolo: di solito solo dalle Uova'],
 catch:['Catch it: wild, eggs, raids or research (changes each season)','Fangen: Wildnis, Eier, Raids oder Forschung (wechselt je Saison)','Catturalo: in giro, Uova, raid o ricerche (cambia ogni stagione)'],
 trade:['free after a trade','nach einem Tausch ohne Bonbons','senza caramelle dopo uno scambio'],
 rain:['or in rainy weather','oder bei Regenwetter','oppure con la pioggia'],
 rnd:['which one you get is random','welche Entwicklung kommt, ist Zufall','l’evoluzione è casuale']
};
const REGTXT = {
 ea:['East Asia','Ostasien','Asia orientale'], au:['Australia','Australien','Australia'], eu:['Europe','Europa','Europa'],
 tau:['normal form in North America, in Europe as a Paldean form','Normalform in Nordamerika, in Europa als Paldea-Form','forma normale in Nord America, in Europa come forma di Paldea'],
 latam:['Mexico, Central and South America','Mexiko, Mittel- und Südamerika','Messico, America centrale e del Sud'],
 trop:['tropical coasts','tropische Küsten','coste tropicali'], eaa:['Europe, Asia, Australia','Europa, Asien, Australien','Europa, Asia, Australia'],
 amaf:['Americas and Africa','Amerika und Afrika','Americhe e Africa'], sasia:['South and Southeast Asia, India','Süd- und Südostasien, Indien','Asia meridionale e sud-orientale, India'],
 west:['Western Hemisphere (Americas)','westliche Erdhälfte (Amerika)','emisfero occidentale (Americhe)'], east:['Eastern Hemisphere (incl. Europe)','östliche Erdhälfte (mit Europa)','emisfero orientale (Europa inclusa)'],
 afr:['Africa, Middle East, southern Spain, Malta','Afrika, Nahost, Südspanien, Malta','Africa, Medio Oriente, Spagna del sud, Malta'],
 oc:['New Zealand and South Pacific','Neuseeland und Südpazifik','Nuova Zelanda e Pacifico del sud'],
 arctic:['far north (Alaska, Canada, parts of Russia)','hoher Norden (Alaska, Kanada, Teile Russlands)','estremo nord (Alaska, Canada, parti della Russia)'],
 south:['Southern Hemisphere','Südhalbkugel','emisfero australe'], north:['Northern Hemisphere','Nordhalbkugel','emisfero boreale'],
 seus:['southeastern USA','Südosten der USA','sud-est degli USA'], apac:['Asia-Pacific','Asien-Pazifik','Asia-Pacifico'],
 emea:['Europe, Middle East, Africa, India','Europa, Nahost, Afrika, Indien','Europa, Medio Oriente, Africa, India'],
 am:['Americas and Greenland','Amerika und Grönland','Americhe e Groenlandia'],
 mar:['southern USA to South America, Caribbean','Süden der USA bis Südamerika, Karibik','dal sud degli USA al Sud America, Caraibi'],
 egy:['Egypt and Greece','Ägypten und Griechenland','Egitto e Grecia'], nyc:['New York area','Raum New York','zona di New York'],
 mx:['Mexico','Mexiko','Messico'], fr:['France and border areas','Frankreich und Grenzgebiete','Francia e zone di confine'],
 hi:['Hawaii','Hawaii','Hawaii'], uk:['United Kingdom','Großbritannien','Regno Unito']
};
const ITEM = {
 ITEM_SUN_STONE:['Sun Stone','Sonnenstein','Pietrasolare'], ITEM_KINGS_ROCK:['King’s Rock','King-Stein','Roccia di Re'],
 ITEM_METAL_COAT:['Metal Coat','Metallmantel','Metalcoperta'], ITEM_GEN4_EVOLUTION_STONE:['Sinnoh Stone','Sinnoh-Stein','Pietra di Sinnoh'],
 ITEM_GEN5_EVOLUTION_STONE:['Unova Stone','Einall-Stein','Pietra di Unima'], ITEM_DRAGON_SCALE:['Dragon Scale','Drachenhaut','Squama Drago'],
 ITEM_UP_GRADE:['Up-Grade','Upgrade','Upgrade'], ITEM_OTHER_EVOLUTION_STONE_MAPLE_A:['Sweet Apple','Süßer Apfel','Dolcepomo'],
 ITEM_OTHER_EVOLUTION_STONE_MAPLE_B:['Tart Apple','Saurer Apfel','Aspropomo'], ITEM_OTHER_EVOLUTION_STONE_MAPLE_C:['Syrupy Apple','Saftiger Apfel','Sciroppomo'],
 ITEM_OTHER_EVOLUTION_STONE_A:['Gimmighoul Coins','Gierspenst-Münzen','Monete di Gimmighoul'],
 GLACIAL:['Glacial Lure','Gletscher-Lockmodul','Modulo Esca glaciale'], MOSSY:['Mossy Lure','Moos-Lockmodul','Modulo Esca silvestre'],
 MAGNETIC:['Magnetic Lure','Magnet-Lockmodul','Modulo Esca magnetico'], RAINY:['Rainy Lure','Regen-Lockmodul','Modulo Esca piovoso']
};
const TYPE = {DARK:['Dark','Unlicht','Buio'],DRAGON:['Dragon','Drachen','Drago'],GHOST:['Ghost','Geist','Spettro'],PSYCHIC:['Psychic','Psycho','Psico'],POISON:['Poison','Gift','Veleno'],STEEL:['Steel','Stahl','Acciaio'],WATER:['Water','Wasser','Acqua']};
const NOTE = {
 132:['Hides as another Pokémon and only shows itself after the catch','Tarnt sich als anderes Pokémon und zeigt sich erst nach dem Fang','Si traveste da altro Pokémon e si rivela solo dopo la cattura'],
 151:['Special research “A Mythical Discovery”','Spezialforschung „A Mythical Discovery“ (englischer Titel)','Ricerca speciale “A Mythical Discovery” (titolo inglese)'],
 235:['Only as a photobomb in GO Snapshot','Nur als Fotobombe beim GO-Schnappschuss','Solo come intruso nelle foto GO'],
 251:['Special research “A Ripple in Time” (after the Mew research)','Spezialforschung „A Ripple in Time“ (nach der Mew-Forschung)','Ricerca speciale “A Ripple in Time” (dopo quella di Mew)'],
 292:['Not by evolving: only events, research or trade','Nicht durch Entwickeln: nur Events, Forschung oder Tausch','Non si ottiene evolvendo: solo eventi, ricerche o scambio'],
 352:['Hides on PokéStops','Versteckt sich an PokéStops','Si nasconde nei PokéStop'],
 385:['Special research “A Thousand-Year Slumber”','Spezialforschung „A Thousand-Year Slumber“','Ricerca speciale “A Thousand-Year Slumber”'],
 494:['Special research “Investigate a Mysterious Energy” (after the Jirachi research, level 35)','Spezialforschung „Investigate a Mysterious Energy“ (nach der Jirachi-Forschung, ab Level 35)','Ricerca speciale “Investigate a Mysterious Energy” (dopo quella di Jirachi, livello 35)'],
 718:['From the research “From A to Zygarde”; cells from routes only change its form','Aus der Forschung „From A to Zygarde“; Zellen von Routen ändern nur die Form','Dalla ricerca “From A to Zygarde”; le cellule dei percorsi cambiano solo la forma'],
 808:['Mystery Box: send a Pokémon to Pokémon HOME or Let’s Go','Rätselbox: ein Pokémon an Pokémon HOME oder Let’s Go schicken','Scatola Misteriosa: invia un Pokémon a Pokémon HOME o Let’s Go'],
 999:['Mainly with the Coin Bag (link with Scarlet/Violet)','Vor allem mit dem Münzbeutel (Verbindung mit Karmesin/Purpur)','Soprattutto con la Borsa Monete (collegamento con Scarlatto/Violetto)']
};
const STAT = {106:['Attack','Angriff','Attacco'],107:['Defense','Verteidigung','Difesa'],237:['HP','KP','PS']};
const NICK = {134:'Rainer',135:'Sparky',136:'Pyro',196:'Sakura',197:'Tamao',470:'Linnea',471:'Rea',700:'Kira'};
const RANDOM = new Set([134,135,136,266,268,367,368]);

function formName(n,fm){ const nm=nameOf(n); if(!fm) return nm;
  const r={AL:'Alola',GA:'Galar',HI:'Hisui',PA:'Paldea'}[fm];
  return tx([`${{AL:'Alolan',GA:'Galarian',HI:'Hisuian',PA:'Paldean'}[fm]} ${nm}`,`${r}-${nm}`,`${nm} di ${r}`]); }
function questText(n,q){ const [kind,x,types]=q, ty=types.map(k=>tx(TYPE[k]));
  const join=ty.join(tx([' or ','- oder ',' o ']));
  switch(kind){
    case 'BUDDY_EARN_AFFECTION_POINTS': return tx([`earn ${x} hearts as buddy`,`${x} Herzen als Kumpel sammeln`,`ottieni ${x} cuori come compagno`]);
    case 'CATCH_POKEMON': return tx([`as buddy, catch ${x} ${join}-type Pokémon`,`als Kumpel ${x} ${join}-Pokémon fangen`,`come compagno, cattura ${x} Pokémon di tipo ${join}`]);
    case 'FIGHT_POKEMON': return tx([`as buddy, defeat ${x} ${join}-type Pokémon`,`als Kumpel ${x} ${join}-Pokémon besiegen`,`come compagno, sconfiggi ${x} Pokémon di tipo ${join}`]);
    case 'COMPLETE_BATTLE': return n===892
      ? tx([`as buddy, win ${x} raids or Max Battles against Dark (Single Strike) or Water (Rapid Strike)`,`als Kumpel ${x} Raids oder Max-Kämpfe gewinnen: gegen Unlicht (Fokussiert) oder Wasser (Fließend)`,`come compagno, vinci ${x} raid o lotte Dynamax contro Buio (Singolcolpo) o Acqua (Pluricolpo)`])
      : tx([`as buddy, win ${x} raids against ${join}`,`als Kumpel ${x} Raids gegen ${join} gewinnen`,`come compagno, vinci ${x} raid contro ${join}`]);
    case 'COMPLETE_RAID_BATTLE': return tx([`as buddy, win ${x} raids`,`als Kumpel ${x} Raids gewinnen`,`come compagno, vinci ${x} raid`]);
    case 'LAND_THROW': return tx([`as buddy, make ${x} Excellent throws`,`als Kumpel ${x} fabelhafte Würfe schaffen`,`come compagno, fai ${x} lanci eccellenti`]);
    case 'USE_INCENSE': return tx(['use Incense while it is your buddy','als Kumpel einen Rauch benutzen','usa un Aroma mentre è il tuo compagno']);
    case 'BUDDY_FEED': return tx([`as buddy, feed it ${x} treats`,`als Kumpel ${x} Leckerchen füttern`,`come compagno, dagli ${x} bocconcini`]);
  }
  return '';
}
function evoText(n){
  const e=GD.e[n], p=[];
  if(e.c) p.push(tx([`${e.c} Candy`,`${e.c} Bonbons`,`${e.c} caramelle`]));
  if(e.i) p.push((e.ic?e.ic+' ':'')+tx(ITEM[e.i]));
  if(e.l) p.push(tx(ITEM[e.l])+tx([' at a PokéStop',' am PokéStop',' in un PokéStop'])+(n===706?' '+tx(PT.rain):''));
  if(e.g) p.push(e.g==='F'?tx(['females only','nur Weibchen','solo femmine']):tx(['males only','nur Männchen','solo maschi']));
  if(e.km) p.push(tx([`walk ${e.km} km as buddy`,`${e.km} km als Kumpel laufen`,`percorri ${e.km} km come compagno`]));
  if(e.q) p.push(questText(n,e.q));
  if(e.w) p.push(tx({d:['daytime only','nur tagsüber','solo di giorno'],n:['at night only','nur nachts','solo di notte'],m:['under a full moon only','nur bei Vollmond','solo con la luna piena'],u:['hold the phone upside down','Handy dabei auf den Kopf halten','tieni il telefono capovolto']}[e.w]));
  if(e.tr) p.push(tx(PT.trade));
  if(STAT[n]) p.push(tx([`highest stat must be ${STAT[n][0]}`,`höchster Wert muss ${STAT[n][1]} sein`,`il valore più alto deve essere ${STAT[n][2]}`]));
  if(RANDOM.has(n)) p.push(tx(PT.rnd));
  const from=formName(e.f,e.fm);
  let s=tx([`Evolve ${from}`,`Aus ${from} entwickeln`,`Fai evolvere ${from}`])+': '+p.join(', ');
  if(NICK[n]) s+='. '+tx([`Trick (once only): name Eevee “${NICK[n]}” first`,`Trick (nur einmal): Evoli vorher „${NICK[n]}“ nennen`,`Trucco (una volta sola): prima chiama Eevee “${NICK[n]}”`]);
  return s;
}
/* lines that explain how to get species n */
function howLines(n){
  if(UNRELEASED.has(n)) return [tx(PT.unrel)];
  const out=[], r=GD.reg[n], e=GD.e[n];
  if(e) out.push(evoText(n));
  if(r) out.push(tx(PT.regional)+': '+tx(REGTXT[r])+(HERE.has(n)?'':' – '+tx(PT.travel)));
  else if(e&&GD.reg[e.f]) out.push(tx(['Pre-evolution is regional','Vorstufe ist regional','La pre-evoluzione è regionale'])+': '+tx(REGTXT[GD.reg[e.f]]));
  if(NOTE[n]) out.push(tx(NOTE[n]));
  else if(!e&&GD.cls[n]) out.push(tx(PT[GD.cls[n]]));
  else if(!e&&BABY.has(n)) out.push(tx(PT.baby));
  else if(!e&&!r) out.push(tx(PT.catch));
  if(FORMREG.has(n)) out.push(tx(PT.forms));
  return out;
}
const howBox = n=>`<div class="how">${howLines(n).map(x=>`<div>${esc(x)}</div>`).join('')}</div>`;

/* ---------- plan view ---------- */
const planOpen={ready:true};
function planGroups(region){
  const all=inRegion(region), miss=all.filter(n=>!has(n,CAUGHT));
  const avail=miss.filter(n=>!UNRELEASED.has(n)), evo=avail.filter(n=>GD.e[n]), ready=evo.filter(n=>has(GD.e[n].f,CAUGHT));
  const reg=avail.filter(n=>GD.reg[n]), special=avail.filter(n=>!GD.e[n]&&!GD.reg[n]&&(GD.cls[n]||NOTE[n]));
  return {all,miss,avail,evo,
    ready:ready.sort((a,b)=>GD.e[a].c-GD.e[b].c||a-b),
    wait:evo.filter(n=>!has(GD.e[n].f,CAUGHT)),
    buddy:evo.filter(n=>GD.e[n].km||GD.e[n].q),
    items:evo.filter(n=>GD.e[n].i||GD.e[n].l),
    here:reg.filter(n=>HERE.has(n)), away:reg.filter(n=>!HERE.has(n)), special,
    rest:avail.filter(n=>!GD.e[n]&&!GD.reg[n]&&!GD.cls[n]&&!NOTE[n]),
    not:miss.filter(n=>UNRELEASED.has(n))};
}
const planRow = n=>`<div class="ck"><button class="tick" data-act="got" data-v="${n}" aria-label="${esc(T().caught+': '+nameOf(n))}"><i></i></button><button class="ckb plb" data-act="open" data-v="${n}"><span><b>#${n} ${esc(nameOf(n))}</b>${howLines(n).map(x=>`<small>${esc(x)}</small>`).join('')}</span></button></div>`;
function planItems(list){
  const by={}; list.forEach(n=>{ const e=GD.e[n]; [e.i,e.l].forEach(k=>{ if(k) (by[k]=by[k]||[]).push(n); }); });
  return `<p class="muted">${tx(PT.itemsX)}</p>`+Object.entries(by).sort((a,b)=>b[1].length-a[1].length).map(([k,l])=>`<div class="card stack" style="margin-bottom:6px"><div class="split"><b>${esc(tx(ITEM[k]))}</b><b class="num">${l.length} ×</b></div><span class="muted">${l.map(n=>esc(nameOf(n))+(has(GD.e[n].f,CAUGHT)?' ✓':'')).join(', ')}</span></div>`).join('')+`<p class="muted">✓ = ${tx(['pre-evolution already caught','Vorstufe schon gefangen','pre-evoluzione già catturata'])}</p>`;
}
function vPlan(){
  const g=planGroups(UI.region), got=g.all.length-g.miss.length, total=got+g.avail.length;
  const regs=[-1,...DATA.regions.keys()].map(i=>`<button data-act="region" data-v="${i}" aria-pressed="${UI.region===i}">${i<0?T().allReg:regionName(DATA.regions[i])}</button>`).join('');
  const sec=(k,list,body,hint)=>{ if(!list.length) return ''; const open=!!planOpen[k];
    return `<button class="sec" data-act="sec" data-v="${k}" aria-expanded="${open}"><span>${tx(PT[k])}</span><b class="num">${list.length}</b></button>`+(open?(body?body(list):(hint?`<p class="muted">${tx(hint)}</p>`:'')+list.map(planRow).join('')):''); };
  return `<div class="chips" data-keep="reg" style="margin:8px 0">${regs}</div>
  ${count(ALL,CAUGHT)[0]?'':`<div class="warn" style="margin-bottom:8px">${tx(PT.empty)}</div>`}
  <div class="card stack"><div><span class="big num">${fmt(g.miss.length)}</span> <b>${tx(PT.miss)}</b></div>
   <div class="split"><span>${tx(PT.inGo)}</span><b class="num">${fmt(g.avail.length)}</b></div>
   <div class="split muted"><span>· ${tx(PT.byEvo)}</span><span class="num">${fmt(g.evo.length)}</span></div>
   <div class="split muted"><span>· ${tx(PT.byCatch)}</span><span class="num">${fmt(g.avail.length-g.evo.length)}</span></div>
   <div class="split"><span>${tx(PT.notYet)}</span><b class="num">${fmt(g.not.length)}</b></div>
   <div>${bar(got,total)}<div class="muted num">${fmt(got)} / ${fmt(total)} ${tx(PT.caughtOf)} (${pct(got,total)} %)</div></div></div>
  ${g.miss.length?'':`<p>${tx(PT.none)}</p>`}
  ${sec('ready',g.ready,null,PT.readyX)}${sec('items',g.items,planItems)}${sec('buddy',g.buddy)}${sec('here',g.here)}${sec('away',g.away)}${sec('special',g.special)}${sec('wait',g.wait)}${sec('rest',g.rest)}${sec('not',g.not)}
  <p class="muted">${tx(PT.stand)}</p>`;
}
const planCard = ()=>{ const g=planGroups(-1); return `<button class="card link plancard" data-act="plan"><div class="split"><b>${tx(PT.tab)}</b><span>›</span></div><div class="muted num">${fmt(g.miss.length)} ${tx(PT.miss)} · ${tx(PT.ready)}: ${fmt(g.ready.length)}</div></button>`; };
const PlanActions={
  plan:()=>{ UI.view='dex'; UI.mode='plan'; UI.region=-1; render(); $('#main').scrollTop=0; },
  sec:v=>{ planOpen[v]=!planOpen[v]; render(true); },
  got:v=>{ const n=+v; snapshot(); setBit(n,CAUGHT,true); commit(); render(true); toast(`${nameOf(n)} ✓`,true); }
};
