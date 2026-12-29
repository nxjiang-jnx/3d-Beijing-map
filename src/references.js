// Per-view source notes. Positions below are the scene targets, not
// necessarily the survey centroid of an individual structure.
const wiki=name=>['形制资料 · '+name,'https://zh.wikipedia.org/wiki/'+name]
const photo=(id,label='实拍照片')=>[label+' · '+id,'https://commons.wikimedia.org/?curid='+id]
const tower=(id,name,label)=>[label+' · '+id,'https://www.skyscrapercenter.com/building/'+name+'/'+id]
const palace=['故宫照片及许可','./data/palace/credits.json']
const gate=['天安门照片及许可','./data/gate/credits.txt']
const wear=['端门与风化材质来源','./data/patina/credits.json']
const refs={
  archive:['据底图核对九开间殿身长轴。南面五处拱券门、石台与黄琉璃庑殿顶参考公开模型图和夏冬正射。拱券、斗栱与屋脊标高按比例推算，配殿沿用底库。',wiki('皇史宬'),['皇史宬建筑模型','https://commons.wikimedia.org/wiki/File:皇史宬模型.JPG'],['大殿 · OSM','https://www.openstreetmap.org/way/258088839']],
  dacheng:['大成殿面阔九间、进深五间，黄瓦重檐庑殿顶。地图屋檐范围与两季正射核对，台阶、檐下彩画、匾额和标高依实拍估计。其余院落待核。',wiki('北京孔庙'),['正面实拍','https://commons.wikimedia.org/wiki/File:BeijingConfuciusTemple2.jpg'],['大成殿 · OSM','https://www.openstreetmap.org/way/227782229']],
  wuying:['武英殿五开间，正面宽 33.4 米，明间六扇门。敬思殿进深较浅，两殿以工字廊相连。武英门正面宽 30.4 米。台阶、斗栱和标高按实拍估计。',wiki('武英殿'),['武英殿与敬思殿 · OSM','https://www.openstreetmap.org/way/43512262'],['武英门 · OSM','https://www.openstreetmap.org/way/40542454'],['门楼与梁架实拍','https://commons.wikimedia.org/wiki/Category:Hall_of_Military_Prowess']],
  cining:['慈宁宫正殿七开间，重檐歇山。慈宁门、徽音左右门与折角廊庑分别取位。标高和构件比例含估计，匾额与瑞兽为简化浮雕。',['故宫博物院 · 慈宁宫','https://www.dpm.org.cn/explore/building/236504.html'],['故宫博物院 · 慈宁门','https://www.dpm.org.cn/explore/building/236527.html'],['正殿 · OSM','https://www.openstreetmap.org/way/40593735']],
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
