// Per-view source notes. Positions below are the scene targets, not
// necessarily the survey centroid of an individual structure.
const wiki=name=>['形制资料 · '+name,'https://zh.wikipedia.org/wiki/'+name]
const photo=(id,label='实拍照片')=>[label+' · '+id,'https://commons.wikimedia.org/?curid='+id]
const tower=(id,name,label)=>[label+' · '+id,'https://www.skyscrapercenter.com/building/'+name+'/'+id]
const palace=['故宫照片及许可','./data/palace/credits.json']
const gate=['天安门照片及许可','./data/gate/credits.txt']
const wear=['端门与风化材质来源','./data/patina/credits.json']
const museum=(label,id)=>['故宫博物院 · '+label,'https://www.dpm.org.cn/explore/building/'+id+'.html']
const osm=(label,id)=>[label+' · OSM','https://www.openstreetmap.org/way/'+id]
const commons=(label,file)=>[label+' · 实拍','https://commons.wikimedia.org/wiki/File:'+file]
const refs={
  zhonghe:['中和殿攒尖顶居工字形台基中央。两处原始面采用地图关系组，按底库版本、切片和面序号定位。栏杆与石作局部尺寸为估算。',wiki('中和殿'),['中和殿 · OSM','https://www.openstreetmap.org/relation/8854349'],['工字台 · OSM','https://www.openstreetmap.org/relation/8854306']],
  baoheNorth:['从北面看保和殿与连续三层台阶。北阶按石台处理，栏杆间距和坡度按轮廓推算。',wiki('保和殿'),osm('北阶',638467894)],
  qianqingWay:['乾清门北侧高台甬路连至乾清宫月台。依据故宫图录布置四座香炉，南面两梯和东西踏跺对齐各自轮廓。栏板、踏步数与香炉细部为推算。',museum('乾清门',236473),museum('乾清宫',236472),osm('御路',638807694),osm('月台',638981261)],
  jiaotai:['后三宫共用约 2 米高的工字形台基。交泰殿四面明间各四扇隔扇门，南面次间槛窗。东西踏跺两旁各有五间小房。门扇角度、小房檐高和墙顶装饰为推算。',museum('交泰殿',236467),wiki('交泰殿'),osm('交泰殿',638981229),osm('东阶',638981192),osm('西阶',638981193)],
  kunning:['坤宁宫面阔九间、进深三间。南面东次间双扇板门，其余窗按直棂吊搭窗表现。北阶和东西暖殿围墙按地图定位，北窗、五金与屋顶高度为推算。',wiki('坤宁宫'),osm('坤宁宫',639012193),osm('北阶',639012133),osm('西侧围墙',639012166)],
  baoyun:['故宫记录北楼每层 376.8 平方米，东西楼各 118.2 平方米。三楼均有两层和半地下室。按实拍分设白色连廊、入口雨棚、石匾山花和侧楼双向台阶。檐高、背面开窗、石雕与咸安门木构为推算。',['故宫博物院 · 修缮记录','https://www.dpm.org.cn/classify_detail/180962.html'],['北楼实拍','https://img.dpm.org.cn/Uploads/Picture/dc/60278.jpg'],['侧楼实拍','https://img.dpm.org.cn/Uploads/Picture/dc/60282.jpg'],museum('咸安宫',236576),osm('宝蕴楼',40586549),osm('咸安门',40542452)],
  fanglue:['旧图的方略馆等轮廓与现状有出入。按故宫公布的工字形布局及夏冬两季影像合并旧面，保留两排长屋脊、中部连接和南侧突出部。开间、铺装和高度含估计。',['故宫博物院 · 北区改造','https://www.dpm.org.cn/classify_detail/236625.html'],osm('旧图轮廓',40586556)],
  westOffices:['内金水河西岸的灰顶院落、北侧折角浅屋面及窄条房按两期正射定位。旧图与现状不完全一致，沿河屋高、开间及门向为推算，建筑用途待核。',osm('北房',40586551),osm('西北院',650787467),osm('北条房',650787466),museum('咸安宫旧址',236576)],
  zhendu:['太和门西为贞度门，东为昭德门。按各自台基、门道和两侧庑房轮廓定位，区分南侧实墙与北侧柱廊。小阶高差、门钉和山花按实拍推算。',museum('太和门',236439),commons('南面','Beijing_(November_2016)_-_345.jpg'),commons('北面','Beijing_(November_2016)_-_363.jpg'),osm('贞度门',638320793),osm('昭德门',638320792)],
  zhongyou:['按四门各自的台基、门道与坡道建模。复核长庑前十段慢道及保和殿北阶的连接，檐高、窗格和栏板细节按实拍推算。',museum('太和殿',236465),commons('后左门','View_of_Houzuomen_Gate_of_Forbidden_City.jpg'),commons('东庑','Forbidden_City_IMG_4322_Supreme_Harmony_courtyard_east.jpg'),osm('中右门',638507841),osm('后右门',638507769),osm('中左门',638507783),osm('后左门',638507747)],
  kitchens:['养心殿南侧为一列长屋和两座相邻库房。两道墙与库间通道按地图及双季影像定位，屋顶起坡高度采用地图标注的 2 米。长屋二十一间、库房各九间及门窗细节为估计。',wiki('南库'),museum('养心殿',236442),osm('膳房',40606451),osm('南库',40606450),commons('相邻院落','Food_Court_at_the_Forbidden_City.jpg')],
  westCourts:['慈宁宫以北是寿三宫，东侧是西三所。按各院正房、耳房和门楼的独立轮廓复原，夏冬影像均可见灰色屋面。门窗开间、檐高与院树为推算。',museum('慈宁宫',236504),wiki('慈宁宫'),osm('寿中宫',40605553),osm('三所殿',40605556)],
  maoqin:['按乾清宫西庑布局连接懋勤殿、凤彩门和北侧庑房，另建近光右门。凤彩门依故宫图录命名，地图另记作凤采门。柱网、门钉、匾额及隐蔽面含推算。',museum('乾清宫',236472),wiki('懋勤殿'),osm('懋勤殿',639070133),osm('凤彩门',639070135),commons('西庑','Zijincheng_(Forbidden_City),_Beijing_(149182969).jpg')],
  yuehua:['乾清宫西侧月华门、东侧日精门各有三开间。两门台阶进深不同，按独立轮廓对齐门道。槛窗、匾额、外侧墙面和标高依照片推算。',museum('乾清宫',236472),commons('月华门','月华门.JPG'),osm('月华门',639048970),osm('日精门',639048965)],
  nanShufang:['乾清门两侧庑房分别按曲尺形轮廓定位。七间南庑与四间侧庑在院角转折，南书房外侧另有披檐。高度、前廊、斗栱和遮挡处屋面为推算。',museum('乾清门',236473),wiki('乾清宫'),osm('南书房',639048827),osm('上书房',639048723)],
  junji:['隆宗门内值房分为北排十二间与南排五间，另建井亭。开门位置、前廊进深和屋脊标高参考实拍估算，井亭顶式待核。',wiki('军机处'),osm('北值房',40605848),osm('南值房',40605849),commons('值房','Grand_Council,_Forbidden_City_2018.jpg')],
  ningdao:['武英殿东西配殿均为五间单檐悬山，按各自轮廓定位。明间前出廊，门窗、檐高和山面木构按资料推算。',wiki('武英殿'),osm('凝道殿',40542455),osm('焕章殿',40542456)],
  youyi:['按两座翼门各自城台、踏步和坡道复核，中央三间留出门道。柱网、台高与彩画为形制比照和估算。',wiki('太和殿'),osm('右翼门',638590169),osm('左翼门',638590140),['太和殿广场影像','https://commons.wikimedia.org/wiki/Category:Hall_of_Supreme_Harmony_(Forbidden_City)']],
  neiwu:['按夏冬正射与地图还原旧址现存的三臂院落和灰瓦房。开间、门窗和高度参照同类值房推算，尚缺同址立面实拍。',wiki('內務府公署'),osm('院落',40542466),['同类值房','https://img.dpm.org.cn/Uploads/Picture/dc/8007.jpg']],
  shoukang:['五间正殿与后寝殿按故宫图录建模。门前月台、配殿和转角庑房按地图与夏冬两期正射定位。檐高、彩画和树冠尺寸含估计。',museum('寿康宫',236448),osm('正殿',40593166),osm('寝殿',40593167)],
  yangxin:['正殿三开间，按故宫记录面阔 36 米、进深 12 米布置柱网，前出抱厦。补入穿堂、耳房、值房与照壁。附属屋顶、彩画、匾额与高度按实拍推算。',museum('养心殿',236442),commons('抱厦','Beijing_2006_2-57.jpg'),osm('正殿',40606461)],
  xianruo:['咸若馆五开间，前出抱厦。三座楼阁绿琉璃瓦黄剪边，园中临溪亭跨池。已分开树冠和建筑，树位与遮挡处按两季正射估算。',museum('咸若馆',236534),museum('慈宁宫花园',236536),museum('临溪亭',236537),osm('咸若馆',40543884)],
  westRanges:['两排各四座，南端曲尺形排房沿庭院转折。两处屋脊取自夏冬正射的坡面亮度分界。檐高、门窗、连房布置与其他屋脊位置为推算。',wiki('慈宁宫花园'),osm('西侧排房',40543889),osm('西侧南房',40543886),osm('曲尺形南房',40543893)],
  hongyi:['按楼身、台基和踏步分别定位，首层九间、上层七间，平座四面出廊。两阁资料分别记载 23.8 米和 25 米，地图分部标高有差异，分层和屋脊高度为拟合。',wiki('弘义阁'),wiki('体仁阁'),osm('弘义阁',638590123),osm('体仁阁',638590122),commons('弘义阁','Hong_Yi_Ge.jpg'),commons('体仁阁','Beijing_forbidden_city_Belvedere_of_Embodying_Benevolence-20071018-RM-142403.jpg')],
  longzong:['面阔五间，中央三道可通行，两侧设槛窗，黄琉璃瓦单檐歇山顶。门扉、彩画与慢道尺寸按照片估计。',wiki('隆宗门'),wiki('景运门'),osm('隆宗门',638807749),osm('景运门',638807748),commons('门道','Beijing_(November_2016)_-_386.jpg')],
  dafotang:['慈宁宫后院大佛堂，七开间单檐歇山，复核隔扇、台阶与两侧廊道。檐高及装饰尺寸含估计。',museum('大佛堂',236533),['正立面','https://img.dpm.org.cn/Uploads/Picture/dc/8035.jpg'],osm('大佛堂',40593736)],
  xihua:['城台、门楼和内侧马道按地图分部定位，三道拱券分开建模。两座护城河桥按平桥处理，门洞尺寸和桥面标高含估计。',museum('西华门',236501),museum('东华门',236502),osm('西华门',40343948),osm('东华门',40343947),commons('西华门','West_Glorious_Gate_(20220213150635).jpg'),commons('东华门','East_Glorious_Gate_(20220318163423).jpg')],
  yude:['浴德堂三开间，后室穹顶开圆天窗。结合正射恢复抱厦、北房与相邻恒寿斋，外顶颜色与附属房门窗比例待核。',museum('浴德堂',236482),museum('建筑图录',236500),osm('浴德堂',40542457),osm('恒寿斋',40542458)],
  archive:['据底图核对九开间殿身长轴。南面五处拱券门、石台与黄琉璃庑殿顶参考公开模型图和夏冬正射。拱券、斗栱与屋脊标高按比例推算，配殿沿用底库。',wiki('皇史宬'),['皇史宬建筑模型','https://commons.wikimedia.org/wiki/File:皇史宬模型.JPG'],['大殿 · OSM','https://www.openstreetmap.org/way/258088839']],
  dacheng:['大成殿面阔九间、进深五间，黄瓦重檐庑殿顶。地图屋檐范围与两季正射核对，台阶、檐下彩画、匾额和标高依实拍估计。其余院落待核。',wiki('北京孔庙'),['正面实拍','https://commons.wikimedia.org/wiki/File:BeijingConfuciusTemple2.jpg'],['大成殿 · OSM','https://www.openstreetmap.org/way/227782229']],
  wuying:['武英殿五开间，正面宽 33.4 米，明间六扇门。敬思殿进深较浅，两殿以工字廊相连。竖匾、门扇、月台和斗栱细部按实拍估算。',museum('武英殿',236500),osm('武英殿与敬思殿',43512262),['故宫全景 · 武英殿正面','https://file-pano.dpm.org.cn/panorama/2025/07/10/99472a08-4cae-43d0-bef2-95c46b66c9ff.jpg'],wiki('武英殿')],
  wuyingGate:['武英门正面宽 30.4 米。三组台阶、门道与竖匾按正面实拍校对，门扇、踏步高度和栏板间距含估计。',museum('武英殿',236500),osm('武英门',40542454),['故宫全景 · 武英门','https://file-pano.dpm.org.cn/panorama/2025/07/10/50a729db-ed35-4f33-964d-b57934572155.jpg']],
  cining:['慈宁宫正殿七开间，重檐歇山。正面五间门扇加铜包边和金线，匾额前倾。倾角、铜饰尺寸与标高按照片估算，字迹为简化浮雕。',museum('慈宁宫',236504),osm('正殿',40593735),['正殿匾额','https://img.dpm.org.cn/Uploads/Picture/2020/04/20/s5e9d14c0e7a25.jpg'],commons('门扇','慈宁宫.JPG')],
  ciningGate:['慈宁门梢间以三格横披配四扇窗，后檐为砖墙。匾额边饰和天花净高依据实拍推算。',museum('慈宁门',236527),osm('慈宁门',40593737),['慈宁门正面','https://img.dpm.org.cn/Uploads/Picture/2020/04/20/s5e9d43cd533c5.jpg']],
  wenyuan:['文渊阁六开间，黑瓦绿剪边、绿色檐柱和砖山墙。依据故宫图录还原立面分层，屋面坡度、局部彩画和暗层高度为估算。',['故宫博物院 · 文渊阁','https://www.dpm.org.cn/explore/building/236513.html'],['梁枋彩画小样','https://img.dpm.org.cn/Uploads/Picture/dc/1541[1024].jpg'],['阁楼 · OSM','https://www.openstreetmap.org/way/40478704']],
  xishiku:['双塔、尖拱窗、玫瑰窗与两座碑亭分开建模。双塔约 31 米，细部尺寸按实拍推算。',['国务院 · 第六批文保名录','https://www.gov.cn/zwgk/2006-06/02/content_297818.htm'],['实拍','https://commons.wikimedia.org/wiki/File:Church_of_the_Saviour,_Beijing_03.2025.jpg'],['教堂 · OSM','https://www.openstreetmap.org/way/442393124']],
  ruc:['明德主楼、明德堂、商学楼、法学楼、国际楼和新闻楼按各自轮廓建模。主楼按 12 层估算，南广场据夏冬影像去除两座误建高楼。红砖、弧形转角和柱列参考实拍。屋顶、开窗尺寸和背面含估算。',['明德楼实景','https://commons.wikimedia.org/wiki/File:Mingde_Complex.JPG'],...[[182855514,'主楼'],[515161761,'商学楼'],[515161760,'法学楼'],[515161759,'新闻楼'],[515161757,'国际楼'],[515161756,'明德堂']].map(([id,n])=>[n+' · OSM','https://www.openstreetmap.org/way/'+id])],
  pku:['八角形混凝土水塔，按学校文物档案采用 37 米和十三层密檐。地图原录高度 31 米，檐间距、角部起翘及基座收分依实拍估计，地势未复原。',['北京大学 · 博雅塔','https://fdcb.pku.edu.cn/yyww/wwxx/0322a24e16a748928a26e260ff721b76.htm'],['正侧立面','https://commons.wikimedia.org/wiki/File:Boya_Pagoda_at_Peking_University.jpg'],['博雅塔 · OSM','https://www.openstreetmap.org/way/240825562']],
  pkuGate:['校友门坐东朝西，三开朱漆宫门。校方记载高不超过 8 米，模型脊顶约 7.78 米。侧窗格、门钉和匾额按照片简化，石狮和校友桥待补。',['北京大学 · 西校门','https://fdcb.pku.edu.cn/yyww/wwxx/045978a02a80498bb9748de2b67c8425.htm'],['西校门 · OSM','https://www.openstreetmap.org/way/226703926']],
  wangfujing:['东堂西立面三钟楼与拱廊按照片和地图定位。十字架顶约 27.36 米，来自照片比例估计。屋后附属房、纹饰尺寸待核。',['北京市文物局','https://wwj.beijing.gov.cn/bjww/362771/362779/dqpqgzdwwbhdw/523538/index.html'],['西立面实拍','https://commons.wikimedia.org/wiki/File:St._Joseph%27s_Cathedral,_Beijing.JPG'],['东堂 · OSM','https://www.openstreetmap.org/way/85902975']],
  bnu:['前主楼南立面和京师广场按校园图与地图定位。八层，估计檐高 34.5 米。后主楼图书馆沿用基础模型。',['校方校园图','https://www.bnu.edu.cn/map/images/map0.jpg'],['主楼 · OSM','https://www.openstreetmap.org/way/267948584'],['校方照片','https://english.bnu.edu.cn/images/content/2019-11/20191122163215885868.jpg'],['京师广场喷泉','https://www.bnu.edu.cn/xysh/xyfg/86749.htm']],
  buaa:['学院路校区主楼、主北、主中、主南分别定位。正面十一组窗轴与三门参考校方照片，中央檐高估计 30.35 米。背面开窗与屋顶设备为推算。',['校园图','https://www.buaa.edu.cn/images/xylxq20261013.jpg'],['主楼 · OSM','https://www.openstreetmap.org/way/265004775'],['主楼正面','https://www.buaa.edu.cn/__local/6/B3/FA/073CF4CD9EB639AF1ED4DA62FFC_23F9C36D_22294.jpg'],['主楼全景','https://graduate.buaa.edu.cn/xym/images/banner01.jpg']],
  thu:['二校门、大礼堂与草坪独立定位。门洞、柱式和穹顶参考实拍，立面高度、背面开窗及道路衔接坡度含估算。',['清华校园景观','https://www.tsinghua.edu.cn/zjqh/xyfg/xyjg.htm'],['清华校史馆','https://xsg.tsinghua.edu.cn/info/1003/1342.htm'],['二校门 · OSM','https://www.openstreetmap.org/way/993282841'],['大礼堂 · OSM','https://www.openstreetmap.org/way/33457842'],['二校门实拍','https://commons.wikimedia.org/wiki/File:Thu_gate.JPG'],['大礼堂实拍','https://commons.wikimedia.org/wiki/File:12_Tsinghua_(cropped).jpg']],
  station:['按站房和站台轮廓分别定位，保留内院。大厅取高 34 米，钟楼取高 43 米。双钟楼、三拱门厅与两翼按实拍校核，站名、曲面屋顶和雨棚结构含估算。',['OSM · 站房','https://www.openstreetmap.org/relation/7033336'],['OSM · 雨棚','https://www.openstreetmap.org/way/478394150'],['北立面全景','https://commons.wikimedia.org/wiki/File:Beijing_Railway_Station_panorama.jpg'],['中新网 · 钟楼','https://www.chinanews.com/cul/2019/10-11/8976355.shtml']],
  yongding:['城楼通高 26.04 米，城台和中轴铺装分别按地图与两期正射对照。收分、石狮、檐口和彩画细节依据照片估算。',['北京中轴线 · 永定门','https://www.bjaxiscloud.com/weben/address/details/1558151185651269634.html'],['城楼轮廓','https://www.openstreetmap.org/way/228041535'],['南立面','https://commons.wikimedia.org/wiki/File:永定门_2024-10-11.jpg'],['北立面','https://commons.wikimedia.org/wiki/File:永定门_-_Yongding_Gate_-_2012.05_-_panoramio.jpg']],
  tvcc:['包括裙房和酒店塔楼，资料高度 159 米，地上 31 层。折板、屋面开槽和西墙竖肋依据设计方剖面与实景比对。窗洞、雨棚和北立面局部尺寸为估计。',['项目剖面和照片 · OMA','https://www.oma.com/projects/cctv-television-cultural-centre'],tower(3418,'tvcc','电视文化中心'),['OSM · 裙房轮廓','https://www.openstreetmap.org/way/116944495']],
  centralTV:['塔轴按地面环路和塔座中心定位。总高 405 米，旋转餐厅 221 米，露天观景台 238 米。塔楼半径、基座台阶和局部分段标高为估计。',['世界高塔联盟','https://www.great-towers.com/tower/beijing-central-radio-and-tv-tower'],['塔体轮廓','https://www.openstreetmap.org/way/403383764'],['塔座轮廓','https://www.openstreetmap.org/way/652347738'],['玉渊潭方向全景','https://commons.wikimedia.org/wiki/File:Central_TV_Tower_from_Yuyuantan_(20211022101512).jpg']],
  dashi:['巷道按 OSM 大石碑胡同折线定位，转弯处与夏冬正射对照。灰砖院墙、门楼、门扇和高窗参考两组 2018 年街景。墙高、门窗间距与树下局部屋面为估计，保留原建筑底图。',['OSM · 大石碑胡同','https://www.openstreetmap.org/way/30766727'],['KartaView · 院墙与门楼','https://kartaview.org/details/1175255/1498'],['KartaView · 门窗与瓦顶','https://kartaview.org/details/1175305/1050'],wiki('大石碑胡同'),wiki('北京四合院')],
  palace:['院墙、轴线和主要建筑按地图定位。部分配殿采用同类殿宇的屋顶和开间比例。',wiki('北京故宫'),palace],
  taihe:['太和殿面阔十一间，进深五间。殿高 26.92 米，三层台基高 8.13 米。彩画、门窗和琉璃瓦细节参考实拍，构件尺寸含估算。',['故宫博物院 · 太和殿','https://www.dpm.org.cn/explore/building/236465.html'],photo(52234191),palace],
  meridian:['五座门楼与城台按地图轮廓定位。檐下构件和城砖表面参考正面照片。',photo(44567027),photo(115229992),palace],
  duanmen:['五处门洞、玻璃门厅和牌匾按多角度照片校对。屋顶瓦件沿用天安门同类构件，局部尺寸为估算。',photo(137253721,'端门门厅'),photo(70185947,'匾额与城台'),wear],
  gate:['城楼按重檐歇山形式重建。正面画像、国徽和金字由实拍校正，门洞贯穿城台。',wiki('天安门'),gate,wear],
  portrait:['画像与画框按实拍透视校正。前景标语按字形轮廓挤出，表面粗糙度和磨损程度为估算。',gate,wear],
  square:['广场南北约 880 米，东西约 500 米。两翼大型建筑的门廊、台阶和屋面构件含比例估算。',wiki('天安门广场'),['人民大会堂 · 建筑范围','https://www.openstreetmap.org/relation/8848389']],
  theatre:['椭球壳体长轴 212.2 米，短轴 143.64 米。按中轴对称生成钛板、玻璃和龙骨。分缝数量与细部尺寸为模型值。',['建筑尺寸','https://en.wikipedia.org/wiki/National_Centre_for_the_Performing_Arts_(China)'],['壳体轮廓','https://www.openstreetmap.org/way/4974233']],
  qianmen:['城楼、箭楼分别取位。城楼通高 43.65 米，箭楼三面共 94 个箭窗。城台两翼按地图定宽，券洞、檐口和砖缝尺寸含估算。',photo(69292689,'城楼说明牌'),photo(178135111,'城楼'),photo(175659448,'城楼侧面'),photo(178141291,'箭楼南面'),photo(346469,'箭楼侧面'),photo(42906355,'箭楼北面'),wiki('正阳门')],
  jingshan:['五座山峰和山顶亭阁按位置布置，山形、坡度和树种含估算。',wiki('景山公园')],
  beihai:['琼华岛白塔为覆钵式塔。周边山石、廊亭和植被仅有局部形态依据。',wiki('北海公园')],
  drum:['钟楼与鼓楼按各自地面轮廓定位。参考南立面、西立面和鼓楼周边 2018 年街景，局部结构待核查。',wiki('北京鼓楼和钟楼'),photo(52547305,'鼓楼'),photo(71769195,'钟楼'),['鼓楼周边 · KartaView','https://kartaview.org/details/1175255/1498']],
  temple:['祈年殿三重圆檐、攒尖顶、檐下斗拱与八组台阶按实拍和俯视影像校对。瓦垄间距、彩画与附属建筑局部尺寸为估算。',['祈年殿 · 殿身及台阶','https://commons.wikimedia.org/wiki/File:Temple_of_Heaven_20160323_01.jpg'],['祈年殿 · 立面细部','https://commons.wikimedia.org/wiki/File:Temple_of_Heaven_-_Hall_of_Prayer_for_Good_Harvests_03.jpg'],wiki('北京天坛')],
  ditan:['方泽坛及皇祇室以地图定位，石材和围栏细部为估算。',wiki('地坛')],
  cbd:['各地块先取地面轮廓，再根据多角度实拍和两季影像判断塔冠、退台及幕墙。高楼斜视影像存在屋顶偏移。周边楼栋仍含批量建模。',['北京高楼名录','https://www.skyscrapercenter.com/city/beijing'],photo(100035414),photo(153523692)],
  trade:['三期 A、B 座的高度分别为 330 米和 295.6 米。塔冠、竖向玻璃肋和外露斜撑按立面照片布置。',tower(379,'china-world-tower','国贸三期 A'),tower(14251,'china-world-trade-center-phase-3b','国贸三期 B'),photo(78488495),photo(148523435)],
  yintai:['中央酒店塔与两侧办公塔分开定位。以立面网格和顶部灯笼状构架为主要比对特征。',tower(852,'beijing-yintai-centre-park-tower','银泰中心主楼')],
  zun:['按 KPF 公布的 528 米建模，基底、腰部、冠部分别宽 78、54、69 米。高楼名录列 527.7 米、109 层。模型中心比 OSM 外框中心偏西约 8.8 米，仍待复核。幕墙细部与机电层高度含估算。',['建筑设计 · KPF','https://www.kpf.com/project/citic-tower-china-zun'],tower(11116,'citic-tower','中信大厦'),['OSM 建筑轮廓','https://www.openstreetmap.org/way/599547918'],photo(81204482),photo(69758961)],
  cctv:['倾斜双塔由空中悬挑连接。斜交网格、悬挑底面和屋顶设备根据实拍估算。',['建筑设计 · OMA','https://www.oma.com/projects/cctv-headquarters'],photo(144582345),photo(64143150)],
  tv:['地上 42 层，建筑高度采用 239 米。实拍用于定位桁架、内凹层、偏置塔尖和椭圆屋盖，分段高度与演播区体量含估算。',tower(1014,'beijing-television-center','北京电视中心'),wiki('北京电视中心')],
  interchange:['三层互通。主路与匝道按 OSM 节点、桥隧标记和层级推算标高。模型净空未做现场测量。',wiki('国贸桥'),['国贸桥 · 道路中心线','https://www.openstreetmap.org/way/5218038']],
  power:['热电厂于 2015 年关停。保留的烟囱高 240 米，顶部有白色「1957」字样。外挑平台、花冠、筒身锥度与六座储煤筒仓的尺寸按照片和影像估计。',['京报网 · 烟囱和道口','https://news.bjd.com.cn/2025/06/12/11196649.shtml'],['北京市政府 · 工业遗存','https://www.beijing.gov.cn/ywdt/yaowen/202405/t20240531_3700067.html'],['烟囱轮廓','https://www.openstreetmap.org/way/764451627']],
  miaoying:['白塔高 50.9 米，塔基面积约 810 平方米。塔身有 24 瓣仰莲、五道金刚圈和十三层相轮。华盖直径 9.7 米，周围有 36 片华鬘。折角、分段高度与透雕纹饰参照照片估算。',['OSM · 白塔','https://www.openstreetmap.org/way/1021040770'],['央视 · 妙应寺白塔','https://www.cctv.com/specials/xz/fojiao/white%20pagoda%20fane.htm'],['塔刹特写','https://commons.wikimedia.org/wiki/File:Miaoying_Temple_white_stupa_3.jpg'],['塔基实拍','https://commons.wikimedia.org/wiki/File:Beijing_Baitasi_(2017)_A.jpg']],
  olympic:['两馆分别按地图基底对位，鸟巢和水立方轴线分别北偏西约 1.82° 和 2.42°。场馆屋面、周边广场与两期正射比对，钢构交织轨迹和水立方表皮分格含估算。',['Arup · 鸟巢','https://www.arup.com/projects/chinese-national-stadium/'],['Arup · 水立方','https://www.arup.com/projects/national-aquatics-center-water-cube/'],['鸟巢 · OSM','https://www.openstreetmap.org/way/152301551'],['水立方 · OSM','https://www.openstreetmap.org/way/29201257']],
  summer:['依据山体与建筑位置布置佛香阁、排云殿和长廊。山体高程和细部构造为局部估计。',wiki('颐和园')],
  bridge:['按水面与实地轴线设置连续十七孔。石栏与拱券尺寸含估算。',['桥身实拍','https://commons.wikimedia.org/wiki/Category:Seventeen_Arch_Bridge'],wiki('十七孔桥'),wiki('颐和园')],
  nanhu:['按湖岸、石阶、栈桥和两季影像核对院落。涵虚堂为卷棚顶，龙王庙与牌楼另建。山石、院墙、植物和高差含估算。',['涵虚堂实拍','https://commons.wikimedia.org/wiki/Category:Hanxu_Hall,_Summer_Palace,_Beijing'],['龙王庙实拍','https://commons.wikimedia.org/wiki/Category:Dragon_King_Temple,_Summer_Palace,_Beijing'],['南湖岛牌楼','https://commons.wikimedia.org/wiki/Category:Paifangs_on_Nanhu_Island'],['北侧石阶','https://www.openstreetmap.org/way/727044822']]
}
refs.hanxu=refs.nanhu
refs.huanzhang=refs.ningdao
refs.zuoyi=refs.youyi
refs.baoyunFront=refs.xianan=refs.baoyun
refs.westBend=refs.westOffices
refs.zhaode=refs.zhendu
refs.zhongzuo=refs.houzuo=refs.houyou=refs.zhongyou
refs.kitchenNorth=refs.nanku=refs.kitchens
refs.threeCourts=refs.westCourts
refs.fengcai=refs.maoqin
refs.rijing=refs.yuehua
refs.shangShufang=refs.nanShufang
refs.shoukangCourt=refs.shoukang
refs.xianruoGarden=refs.xianruo
refs.yangxinFront=refs.yangxin
refs.westLane=refs.westRanges
refs.tiren=refs.hongyi
refs.jingyun=refs.longzong
refs.dafotangCourt=refs.dafotang
refs.donghuaRamp=refs.donghua=refs.xihua
refs.yudeFront=refs.hengshou=refs.yude
refs.jingsi=refs.wuying
refs.thuHall=refs.thu
refs.finial=refs.miaoying
refs.nest=refs.cube=refs.olympic
refs.drumClose=refs.drum
refs.templePark=refs.temple
refs.qianGate=refs.qianmen
refs.qianArrow=refs.qianmen

export function evidence(id,site){
  const [note,...links]=refs[id]??['此位置由坐标指定，尚未逐栋核查。点击建筑可查看数据来源。']
  const [,,,lon,lat]=site
  links.unshift(['地图定位 · OpenStreetMap','https://www.openstreetmap.org/?mlat='+lat+'&mlon='+lon+'#map=18/'+lat+'/'+lon])
  return '<p>'+note+'</p><p>取景中心　'+lon.toFixed(6)+'° E　'+lat.toFixed(6)+'° N</p>'+
    links.map(([label,url])=>'<p><a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+' ↗</a></p>').join('')
}
