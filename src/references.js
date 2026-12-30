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
const pano=(label,region,area,id)=>[label+' · 故宫全景',
  'https://pano.dpm.org.cn/#/panorama?regionId='+region+'&secondAreaId='+area+'&vpId='+id]
const parkMap=['中山公园 · 导览图','https://www.zhongshan-park.cn/Uploads/Picture/2026/09/24/s6ab4e68e53c91_compress.jpg']
const museumPhoto=(label,path)=>[label+' · 院方实拍','https://img.dpm.org.cn/Uploads/Picture/'+path+'.jpg']
const apmSite=['新鸿基地产 · 北京 apm','https://www.shkp.com/en-US/our-business/mainland-and-other-properties/Beijing-apm']
const apmPhoto=['发展商 · 2026 年立面','https://www.shkp.com/sites/assets/files/2026-05/BeijingAPM_banner_20260529.JPG']
const wfStreet=commons('王府井大街 · 2025 年 10 月','Wangfujing_Street_from_north_to_south_20251002150439.jpg')
const wfArcade=['街道历史照片 · 澎湃新闻','https://www.thepaper.cn/newsDetail_forward_1874085']
const wfApple=['Apple 王府井 · 门店照片','https://www.apple.com.cn/retail/wangfujing/']
const wfDongan=['东安市场改造后实景 · 界面新闻','https://www.jiemian.com/article/7034368.html']
const wfJunior=['新中国儿童用品商店 · 北京日报','https://xinwen.bjd.com.cn/content/s6a5d8e04d5de97bd747a3431.html']
const wfDanyao=['丹耀大厦 · 立面实拍','https://www.dcdyds.cn/images/0loupantu/1.jpg']
const refs={
  beijingHotel:['按酒店实景和夏冬影像区分北京饭店东楼、诺金、金色大厅、贵宾楼与屋面网球场。各座的层高、阳台进深、后楼设备和店招仍为推算，室内未建模。',['北京饭店 · 建筑实景','https://www.chinabeijinghotel.com.cn/'],['北京贵宾楼饭店 · 外观','https://www.grandhotelbeijing.com/'],osm('北京饭店',33459001),osm('金色大厅',909380173)],
  taimiaoHall:['对照实拍和两季影像，按十一开间、六进深和三层月台复原享殿。寝殿与祧庙分设单檐。台阶、门扇、脊兽和彩画含估算，匾额装饰简化。',osm('享殿',684772333),osm('寝殿',684772314),osm('祧庙',60540211),['太庙三大殿 · 形制资料','https://finance.sina.com.cn/jjxw/2023-08-26/doc-imzinwff7895825.shtml'],['三殿与石栏实拍','https://www.meipian.cn/3wnj6pec']],
  taimiaoGate:['太庙南部复原琉璃门三券、七座石桥、戟门五开间和东西六角井亭。结合两季影像区分铺地与植被。洞口净高、栏板形制和木构配色为近似。',osm('戟门',60540212),osm('东井亭',649544517),osm('西井亭',625783852),['太庙门楼、院落和石阶实拍','https://www.meipian.cn/3djj1ogk']],
  lushunGate:['宁寿宫外围东西两翼结合地图墙线和夏冬两季屋脊分段，单独制作门楼、排屋、夹道和墙垣。院落背面、开间、木作颜色及标高仍为估算。',osm('履顺门',43525074),osm('东翼短墙',41657461),museum('宁寿门',236520),museum('皇极殿',236476)],
  oriental:['依照东方广场分区图、酒店及商场实拍和两季屋顶影像，分开建立八座写字楼、酒店、公寓和商业裙房。不同楼翼的层间高、连桥、室外设备和窗格仍含估计。',['东方广场 · 官方分区图','https://www.orientalplaza.com/upfile/202502/67aad1fe82cc9.png'],['东方广场 · 项目照片','https://www.orientalplaza.com/Menu/view/id/15.html'],osm('东长安街沿线楼体',59174481)],
  ningshouGarden:['依据故宫图录和两季屋顶影像分别制作花园四进院落、楼阁、廊房与假山。部分路径、山石和树位受遮挡，形制、标高与装饰比例含估计。',museum('宁寿宫花园',236440),museum('符望阁',236495),museum('遂初堂',236512),museum('倦勤斋',236478),museum('禊赏亭',236514),museumPhoto('院内实拍','dc/2656%5B1024%5D')],
  leshouTang:['据院方图录建立乐寿堂前后七开间、六列门柱间的槛窗和三路台阶。以 18.12 米总高约束檐口与屋面，彩画、玻璃、灯具和细部比例含估计。',museum('乐寿堂',236470),museum('养性殿',236458),museum('颐和轩',236516),museum('景祺阁',236480),osm('乐寿堂',40629276)],
  jingfuGong:['按故宫资料分出三道卷棚屋面、五开间正立面和两侧配房。屋脊标高、门扇开合和院中树位为估算。',museum('景福宫',236571),osm('景福宫',40628843)],
  changyin:['据故宫博物院资料，畅音阁通高 20.71 米，台面约 210 平方米。按三层戏台和对面阅是楼分别制作卷棚、剪边与门窗，楼层分界和彩画形制为近似。',museum('畅音阁',236437),museum('阅是楼',236461),museumPhoto('戏台','dc/2604%5B1024%5D'),museumPhoto('观戏楼','dc/1492%5B1024%5D')],
  concertMain:['根据音乐堂入口实拍、背面照片和两期屋面定位五跨前厅、舞台塔与扇形厅。主女儿墙约 18.5 米，其他标高、背部开口与设备间分隔按图估算。',osm('中山音乐堂',149216919),['中山公园音乐堂 · 正门','https://cdn.polyt.cn/jpg/2023-03-29/f59e6bd0e85299d05289499b23807e17.jpg'],['北京旅游网 · 音乐堂','https://s.visitbeijing.com.cn/gallery/5218'],['后侧外观','https://www.visitbeijing.com.cn/article/47Ql0D3Izau']],
  laijinyu:['按公园景点图录、地图轮廓与影像位置还原来今雨轩、投壶亭和南侧附房。部分屋檐在树下，开间、山墙细节与标高含估算。',osm('来今雨轩',468870446),['中山公园 · 景点介绍','https://www.zhongshan-park.cn/scenic_spot_detail/211.html'],['中山公园 · 园内景观','https://www.zhongshan-park.cn/scenic_spot_detail/213.html']],
  ningFront:['皇极殿九间，宁寿宫后殿七间，宁寿门五间。按院方照片、馆藏图录和地图调整开间、月台、连廊及后殿东次间入口。石刻、匾额、脊饰与高度为近似。',museum('皇极殿',236476),museum('宁寿宫',236471),museum('宁寿门',236520),osm('皇极殿',40592355),osm('宁寿宫',40592356),osm('宁寿门',40592357)],
  eastCourtBank:['东筒子河南段按两季影像中分开的屋脊制作长房、短房和院角。街道照片用于核对灰砖墙和树列，后排门窗、标高及棚沿仍有推算。',osm('临水院落',419838136),osm('南池子大街',127843743),osm('南院',625784922),['街道实拍','https://www.sohu.com/a/685741281_121724817'],['南池子大街照片','https://www.douban.com/note/811792368/']],
  wfUnion:['圆庭、连廊及其东端楼身逐一定位。两期影像里圆庭的中心有约 9 米偏移，按两次位置折中放样。未找到圆庭楼名的可靠标注。连廊高度、窗格和屋面设备均为估算。',['协和医院 · 院区指引','https://www.pumch.cn/azimuth.html'],['东单院区分布图','https://www.pumch.cn/Uploads/Picture/2022/04/11/u62538309d7fcd.jpg'],osm('外科楼',1302974653),osm('圆庭南侧楼',368736893)],
  wfUnionMuseum:['根据院方老楼导向图、院区照片和两季影像区分砖墙绿瓦老楼与后侧现代楼。牌匾、台阶、门窗开间和屋脊高度含估计。',['老楼导向图','https://www.pumch.cn/Uploads/Picture/2025/02/26/u67be6a80afd1d.jpg'],['医院导览','https://www.pumch.cn/azimuth.html'],osm('院史馆',258088745)],
  chnConference:['依据设计方建筑照片、地图分件和两季屋面影像，分跨建立弧形挑檐、展厅屋顶、入口及玻璃墙。曲面控制点取自地图分件，玻璃分格、门高和收边含推算。',osm('国家会议中心',55884004),['RMJM · 建筑设计和实景','https://rmjm.com/portfolio/china-national-convention-centre/']],
  chnScience:['根据馆方西南航拍与两季影像修正白色悬挑、南面退台和球幕比例。按照片和阴影推算主檐约 45 米、球冠约 31 米，标高、开窗和格栅密度待核。',osm('中国科学技术馆',161298694),['中国科学技术馆 · 场馆概况','https://www.cstm.org.cn/cgzn/cggk/index.html'],['科技馆官网 · 首页航拍','https://www.cstm.org.cn/']],
  pkuEducation:['此处底库面与地图分件重叠不完整，保留底库几何。立面开间按校舍用途推算，尚待实景核查。',osm('教育学院',240832249)],
  pkuRemote:['源面与地图标注的遥感楼只有局部重合，未用分件替换。层高、窗格与材质尚待实拍。',osm('遥感楼',104345641)],
  pkuYiyuan:['多处底库轮廓关联同一地图标记。暂不把它们合并为同一栋，现状与开窗待核。',osm('艺园餐厅',188712163)],
  aviation:['按地图楼层和底库轮廓生成体量，分件需与原轮廓吻合后方可采用。玻璃横梃和层高待实景复核。',osm('中航国际大厦',1488541412)],
  wfMacao:['依两季影像定位 T 形楼翼、切角裙房与中部连廊。地图标出酒店九层，驻京办地址使用十六层，两个楼翼的层号无法直接对应。层高、设备与转角开窗为估算。',['希尔顿酒店 · 项目介绍','http://www.hilton.com.cn/zh-cn/hotel/beijing/hilton-beijing-wangfujing-BJSWFHI/index.html'],['澳门特区驻京办 · 地址','https://www.draemp.gov.mo/'],['酒店外景','https://hilton-wangfujing.beijing-hotels-china.com/en/'],osm('澳门中心',986528990),osm('酒店',368736558)],
  wfWaldorf:['沿街面依照片分十开间，制作铜色竖格栅、门廊雨篷和上部退台。底库估高 29.4 米，依照片比例和客房层间距调整到约 48 米，仍待实测。',['希尔顿 · 北京华尔道夫','https://www.hilton.com/en/hotels/bjswawa-waldorf-astoria-beijing/'],['南立面实拍','https://s.wsj.net/public/resources/images/AW-AO054_STAYS_J_20140604033922.jpg'],osm('酒店楼体',457743832)],
  wfCourt:['两季影像可辨西堂子胡同北侧相邻两院。参照外观照片制作门楼、灰瓦坡屋面与廊柱，院内分隔、窗棂和绿化位置为推算。',['酒店图集','https://www.hilton.com/en/hotels/bjswawa-waldorf-astoria-beijing/'],['庭院实拍','https://images.travelandleisureasia.com/wp-content/uploads/sites/3/2025/03/09201928/Waldorf-Astoria-Beijing-Courtyard.jpg'],osm('四合院',476128734)],
  wfBaihuo:['王府井百货大楼主楼与北面的百货街角分别建模，主楼按历史照片和两季屋面影像核对红色窗间墙、正门及檐口。窗深、展陈及设备标高为估计。',osm('百货大楼',258088834),['百货大楼老照片 · 北京市政府','https://www.beijing.gov.cn/tsbj/sys/zwm/202108/W020210823365805575468.jpg'],['沿街照片','https://www.sina.cn/news/detail/5313721086772294.html']],
  wfWorks:['两季影像均显示原址已施工，按冬季气膜与保护棚表现。参考照片用于判别建筑与围挡，施工界面会改变。',osm('原地块',521024099),['施工气膜 · 2026 年 3 月','http://news.e23.cn/caijing/2026-03-04/2026030400238.html'],wfStreet],
  wfAnnex:['仅能在街道照片和施工现场侧边辨出浅色临街段，结合两季影像缩减原底库高度。体量与背街开口仍需近照核实。',osm('北段长楼',1393470225),wfStreet,['施工地北邻实景','http://news.e23.cn/caijing/2026-03-04/2026030400238.html']],
  wfTaohui:['按地图轮廓、冬夏影像和项目照片重建转角与商场沿街立面。灯箱画面、门窗分格和当前店铺仅作示意。',osm('淘汇新天',262848828),['项目照片 · 橙色空间','http://www.orange100.cn/Place/supDetail/id/213'],['沿街照片 · 链家','https://m.lianjia.com/news/hui/xiaoqu/1111027377516.html']],
  wfCentral:['按建筑事务所项目资料和沿街实景，分别复原裙房、上部退台、玻璃连桥和西侧庭院。以 2025 年两季屋面影像和地图定位，开窗、店铺陈列、绿化和标高为近似。',['KPF · 建筑设计','https://www.kpf.com/project/wf-central'],['王董建筑师事务所 · 项目实景','https://www.wongtung.com/en/projects/wf-central/'],['街角外立面 · 2024','https://image.luxe.co/wp-content/uploads/2024/09/WFC-2024-approved-new-photo_nightfall.jpg'],osm('王府中環',476128760)],
  wfIn88:['以开发商 2021 年实拍核对波浪形外墙、转角招牌和底层橱窗。2025 年两季正射用于校准屋面与东侧附楼。外立面标高、品牌陈列和后勤立面为估计，北侧按施工地处理。',['银泰商业 · 项目实景','https://www.china-yintai.com/zh-CN/business/commercial-group/in77'],osm('王府井银泰 in88',476128739),wfStreet],
  apm:['综合体按 2025 年 6 月与 12 月屋面影像分为裙楼、三座塔楼和南翼，参照发展商资料取六层商业、五层写字楼。西立面参考 2026 年照片，设备高度和背街开窗为近似。',apmSite,apmPhoto,osm('裙楼',216729654),osm('塔楼',368736892)],
  apmCorner:['参考 2026 年立面与店方照片分开建弧形幕墙、竖肋、双层橱窗、转角屏和顶檐。室内仅表现临窗展台。屏幕画面、门扇间距和灯光含推算。',wfApple,apmPhoto,wfStreet,osm('建筑轮廓',216729654)],
  apmGlass:['以 2025 年街景照片与 2026 年项目图片复核玻璃分段、雨篷、弧屏和檐上小亭。招牌及橱窗展陈按照片简化，商户与屏幕内容会变动。',wfStreet,apmPhoto,apmSite],
  apmStreet:['2025 年两季影像用于定位步道、树池与井字铺装，结合街道照片校对沿街店面、路灯和街具。树高、铺装模数和招牌图案为估计。',wfStreet,wfArcade,['北京市政府 · 王府井','https://www.beijing.gov.cn/tsbj/sys/zwm/202108/t20210823_2473820.html']],
  apmDongan:['东安市场按更新后的入口门廊、铜色立柱、灯箱和沿街橱窗分别制作，结合 2025 年影像定位。立柱截面、牌匾尺寸和橱窗陈列为近似。',wfDongan,apmPhoto,wfStreet],
  apmKids:['依据 2026 年北京日报实拍还原沿街门头与波浪形入口。屋面参考 2025 年影像，入口进深、商户和灯箱内容为估计。',wfJunior,wfStreet],
  apmDanyao:['外立面以项目楼盘照片和街道实拍为据。门头展开宽度、竖框间距、楼层标高与商户状态含推算。',wfDanyao,wfStreet],
  apmSouth:['由北向南分开处理东安市场、儿童用品商店与丹耀大厦。屋面参考 2025 年影像，沿街入口按各处不同年份照片复原，租户与招牌有变化。',wfDongan,wfJunior,wfDanyao,wfStreet],
  apmMuslim:['独立轮廓取自地图。拱窗、屋顶穹顶与金色招牌参照历年照片，当前商户、外墙颜色和背街开口待核。',osm('穆斯林大厦',784165274),wfArcade,['临街立面 · 2025 年','https://dingyue.ws.126.net/2025/0728/2dadca8ej00t03qb601fod000v900pvp.jpg']],
  apmRetail:['以两季影像核对西侧商场体量及屋面设备。钟楼、转角灯箱与窗间墙参照沿街照片，钟面尺寸、灯箱内容和店铺分界为近似。',osm('西侧商场',1393470224),wfArcade,['街角照片 · 北京市政府','https://www.beijing.gov.cn/tsbj/sys/zwm/202108/W020210823365804767101.jpg'],['沿街实景 · 新华网','https://www.news.cn/info/20240924/8133965f45d242d791507c47726b8d2c/c.html']],
  shenwu:['按院方资料取通高 31 米，设三券、五间楼身与四面围廊。两侧马道分段折返。檐高、洞宽与题字为近似，匾额满文待核。',museum('神武门',236456),museumPhoto('北立面','dc/1531%5B1024%5D'),osm('城台及马道',638741722)],
  rampartNW:['北墙两段分别接角楼与神武门城台，内外两侧墙线独立放样。砖石、垛口间距与墙顶标高按照片推算。',museum('角楼',236522),museum('神武门',236456),osm('北墙西段',156148390),osm('北墙东段',156148328)],
  changEast:['夏冬影像可见连续灰瓦屋面。门外东围房原估高 17.7 米，与屋脊及阴影不符，参照西侧按约 6 米单层建模。开间、门窗和树位为估计。',museum('神武门',236456),osm('东长房',40606309),osm('西长房',40606306),osm('东围房',42740572),osm('西围房',42740569)],
  shenwuDeck:['按筒子河岸线和两季正射还原约 48 米宽的跨河广场，保留两侧树列。路网中心线仅表示通路。树池、护栏和路面高差为估算。',museum('神武门',236456),osm('跨河铺装',1031563877),osm('筒子河',4845030)],
  westDeck:['东西两座平桥按铺装外缘与河岸衔接，桥头留出通路。桥面标高、栏板与坡度据照片估计。',museum('西华门',236501),museum('东华门',236502),osm('桥面一',1031650602),osm('桥面二',1031650605),commons('西华门桥','West_Glorious_Gate_(20220213150635).jpg')],
  donghuaBank:['依照临水墙线和两季影像的屋脊断点划分约 150 米的主段及约 48 米的北段。桥头铺装、树列和门房红山墙参照实拍，开间与标高为推算。',museum('东华门',236502),osm('临水排房',42740564),osm('门房',42740565),commons('东华门夏景','East_Glorious_Gate_2015_August.jpg'),commons('东华门桥头','East_Glorious_Gate_(Forbidden_City)2022.jpg')],
  donghuaStreet:['两季影像和地图轮廓用于区分临水房舍、方院和街巷。遮树部分按能辨认的屋脊分段，坡度、背面窗式与高度为估计。',osm('北段大院',419838319),osm('方院',419838273),osm('北院',649454407),osm('南院',419838199)],
  wenhua:['文华殿五间、进深三间，正面六扇门、四扇窗。主敬殿与前殿由穿廊相接。两配殿和文华门分别定位，台阶、标高和门扇开合按照片推算。',wiki('文华殿'),osm('工字形轮廓',43519304),commons('文华殿','文华殿.JPG'),commons('文华门','Gate_of_Literary_Glory_2015_December.jpg')],
  wenyuanBridge:['方池、石桥和六跨池栏依地图及实拍复原。桥面微拱，栏板留双菱孔，水生纹样简化。高差和雕纹为估算，地下暗渠不在地面显示。',museum('文渊阁',236513),osm('方池',41657452),osm('石桥',685378542),commons('文渊阁前方池','Wen_Yuan_Chamber.JPG')],
  chuanxin:['约 100 米长、25 米宽的院落内，治牲所朝北，景行门三间悬山，传心殿五间硬山。井位按门前偏东推测，后院用途与遮挡处立面待核。',wiki('传心殿'),osm('传心殿',40478703),osm('景行门',40478707),osm('治牲所',40478706)],
  jianting:['依据院方资料布置五间、进深三间的亭身，二十柱环绕四面廊，南开五间、北开三间。门前五牛和石阶参照实拍，陈设位置及尺度为推算。',museum('箭亭',236578),museumPhoto('箭亭南面','2020/04/20/s5e9d4c87b554a'),commons('箭亭','Forbiddencity_notopen09.jpg')],
  fengxian:['前殿九间四进深，中五间开门。寝殿九间二进深，两殿以穿堂相接。月台约 40 × 12 米，设五道踏跺。铜缸、日晷、嘉量和题字为近似。',museum('奉先殿',236430),museumPhoto('殿前','2021/11/01/s617f4ed051855'),museumPhoto('匾额细节','2021/11/01/s617f4ed042f53'),osm('月台',685500211)],
  jiuqing:['九卿值房按地图分件取 5 米檐高、7 米脊高。井亭顶心开口参照宫内同类井亭，开间、柱数和门罩为推断。',museum('景运门',236497),museum('井亭',236530),osm('九卿房',40605846),osm('井亭',638807769)],
  yuchashan:['参考《内务府册》相关记述及两季影像，取东向入口，区分南北长房和东侧附属。现状屋面颜色取影像，间数、檐高及局部轮廓含估计。',wiki('御茶膳房'),osm('御茶膳房',40544887),osm('北段',40544888)],
  xiqing:['门洞与地面铺装边线对齐，南侧同名步道标为地下。旁侧小亭依据六角轮廓和屋顶中心小孔推测为井亭，尚无独立题名依据。',wiki('寧壽宮'),osm('锡庆门',43519299),osm('地面通道',523763695),osm('六角小亭',685500189)],
  zhaigong:['斋宫、抱厦和诚肃殿依馆方图录及两季屋脊分段布置。仁祥门的门罩、彩画和灯笼参考实拍。开口宽度、树冠、遮挡处标高和门扇位置为估算。',museum('斋宫',236463),museumPhoto('正殿','2020/04/16/s5e98392602dde'),museumPhoto('仁祥门','2020/04/16/s5e983cdb06739'),osm('斋宫',40605850)],
  yuqing:['毓庆宫、惇本殿和前星门按图录与各自轮廓定位，区分宫门、院墙和两侧厢房。檐高、门窗、树木和铺地细节为估计。',museum('毓庆宫',236570),museumPhoto('毓庆宫','dc/2402'),osm('惇本殿',40605852),osm('前星门',42623338)],
  jingren:['正殿前月台、石影壁、东西配殿及后院分别建模。间数和院落布局参照院方图录，标高、树冠和门窗细节由照片推算。',museum('景仁宫',236509),museumPhoto('前院','2020/04/20/s5e9d167f9a32e'),museumPhoto('院内','2020/04/20/s5e9d169d6117a')],
  yanxi:['灵沼轩保留现存石拱和铁架，四角小亭按存留切角轮廓塑形，后设库房。沟底深度、铁架残损程度和色彩为估算。',museum('延禧宫',236535),museumPhoto('灵沼轩','2020/07/03/s5efefedcae475'),museumPhoto('水殿近景','2020/07/03/s5efefedcac36c'),osm('环沟',642568395)],
  duanku:['缎库、茶库和南果房分院排列，祭神库在东侧窄巷。平面及标注高度取自地图，屋脊方向和树位参照两季影像，间数、门窗与遮挡处为估算。',osm('缎库',40629557),osm('茶库',40629564),osm('南果房',40629558),osm('祭神库',40629549)],
  chengqian:['前院正殿五间歇山顶，前设月台。后院五间硬山顶，两侧为三间配殿。门窗、树冠和未标注高度为估计。',museum('承乾宫',236438),osm('院内轮廓',40631340)],
  yonghe:['五间正殿前接三间抱厦，同顺斋在后院，两侧有配殿和耳房。木作、树位和未标注高度为估计。',museum('永和宫',236518),osm('院内轮廓',40631116)],
  zhongcui:['正殿和前配殿出廊，南端以垂花门和游廊衔接宫门。院界以地图为准，标高和开口细节为估计。',museum('钟粹宫',236484),osm('院内轮廓',40631343)],
  jingyang:['正殿三间庑殿顶，后院御书房五间歇山顶。台阶、门窗、树位和未标注高度参照影像估算。',museum('景阳宫',236511),osm('院内轮廓',40631121)],
  nansansuo:['南三所三院各分三进，前殿三间、中后殿各五间，主殿绿瓦，后罩房黑瓦。井亭位置、净高和附属房开间含估计。',museum('南三所',236452),museumPhoto('前殿','dc/7996'),museumPhoto('井亭','dc/7997'),osm('共用宫门',40544875),osm('戏衣库',40544915)],
  huangjimen:['皇极门和门前院落按地图与故宫图录定位，柱网、门扇开合、铺地与屋面标高含推算。',museum('皇极门',236451),museum('九龙壁',236477)],
  jiulongbi:['宁寿宫九龙壁的墙身、须弥座、顶部与琉璃龙纹分开表现。花纹和浮雕起伏为简化示意。',museum('九龙壁',236477),museum('皇极门',236451)],
  nanStreet:['按两季屋脊和临街转角对齐长楼，逐段处理不同层高、窗洞与屋面。部分楼层、窗格和屋顶设备只能由阴影及立面比例推算。',wiki('南长街'),osm('北段',627816470),osm('南段',650006039)],
  moatCornerCourt:['南长街东侧院落按两季正射和地图划分坡屋顶、院心及沿河墙面。水岸侧保留整墙。外墙开口、附屋高度和树位为估计。',wiki('南长街'),osm('长屋',468870457),osm('西南院',468870459),osm('公园西侧',650009394)],
  zhongshanEast:['东门门房和两处门外院落按独立轮廓定位。两季影像及公园导览图用于复核院界，门扇、配房高度和树位为估计。',parkMap,osm('东门',478557028),osm('北院',523750659),osm('南院',468870449)],
  shenchu:['社稷坛西侧神厨居北，神库居南，均面阔五间向东。院墙与南院按地图分段，踏步、屋顶标高、门窗和树位参考照片推算。',['中山公园 · 神厨神库','https://www.zhongshan-park.cn/scenic_spot_detail/225.html'],parkMap,osm('神厨',60540224),osm('神库',60540193)],
  zhongshanWest:['西门黄瓦红墙、灰瓦验票棚及北院分开表现，西园旧图所示圆厅在两季影像中均无稳定屋顶，按可见树阵与草坪处理。林下设施与树位待核。',parkMap,['西门游览照片','https://www.meipian.cn/4zorfzur'],['西园实景','https://www.meipian.cn/5oyo216i'],wiki('北京中山公园')],
  chaofang:['午门外东西朝房逐段定位，依据《国朝宫史》分别排出三间、四十二间和五间。阙右门和阙左门开洞，另两处门保留门扇。隔扇样式、檐高和门窗比例据照片推算。',museum('午门',236454),wiki('午門_(北京)'),osm('西侧朝房',638170121),osm('东侧朝房',638170124)],
  wumenRooms:['按午门两翼间的四处轮廓和实拍，区分黄瓦值房和灰色入口棚。棚架、栏杆、通道宽度与细部为估计，场地布置可能变化。',museum('午门',236454),['故宫博物院 · 午门入口','https://img.dpm.org.cn/Uploads/Picture/2019/12/31/s5e0aaffe2cc85.jpg'],osm('西侧入口',685292441),osm('东侧入口',685292442)],
  geyan:['格言亭依中山公园资料复原为高 8 米、直径 6.6 米的双层圆亭。外圈石栏按地图边线定位，栏杆、柱式和表面颜色参考历史照片，现状仍需核对。',['中山公园 · 格言亭','https://www.zhongshan-park.cn/scenic_spot_detail/226.html'],['格言亭历史照片','https://www.zhongshan-park.cn/Uploads/Picture/2026/09/30/s6acc4318cb1f0.jpg'],osm('亭址',1339767109)],
  shejiNW:['按两季影像划分北侧两组院落。西院保留十字庭园，东院以折廊围合水池。公园导览图用于核对布局，房屋进深、门窗和树位按影像估计。',['中山公园 · 导览图','https://www.zhongshan-park.cn/Uploads/Picture/2026/09/24/s6ab4e68e53c91_compress.jpg'],osm('东北院',649991853),osm('折廊',650006038)],
  xihuaBank:['按西华门桥定位两岸房屋。桥东两条沿河房舍分别取向，保留桥面与通道。屋顶、开间、栏杆和树冠按两季正射推算。',wiki('西华门'),osm('北侧房舍',42740548),osm('南侧房舍',42740549)],
  xihuaWestCourt:['西华门外临河院落依两季正射与地图轮廓分出灰瓦屋脊、转角和天井。遮挡处檐高、门窗和树位为估计，庭院中的树影疑点另列在台账。',wiki('南长街'),osm('北院',660731178),osm('南院',650006875),osm('南端',650006877)],
  turretSW:['四座角楼分别采用城台和上层屋脊的中心与方向。角楼通高 27.5 米，三层檐，上层为十字脊，下檐分二十折。外向与内向抱厦分开建模。各檐标高、斗栱、脊兽和彩画据实拍估算。',museum('角楼',236522),['故宫博物院 · 角楼下檐','https://www.dpm.org.cn/building/talk/223450.html'],['故宫博物院 · 话说角楼','https://www.dpm.org.cn/building/talk/223471.html'],['故宫博物院 · 西北角楼修缮','https://www.dpm.org.cn/building/talk/223765.html']],
  rampartSouth:['南侧和东西两侧城墙沿各段地图墙线建模，墙顶步道与午门、东西华门和角楼分别衔接。步道起伏、垛口、砖石和门台连接处含估计。',museum('角楼',236522),wiki('故宫'),osm('午门西侧',638206927),osm('西华门南段',156149281),osm('东华门北段',156151306)],
  rampartDrain:['按金水河内岸及地下河段的位置衔接南墙。仅表现可见岸口，暗渠内部未建模。拱券形状、尺度和标高为推算。',osm('内金水河',685378549),osm('暗渠',40422108),osm('南墙',156149069)],
  westEaves:['弘义阁和体仁阁南侧庑房分开拟合柱网、屋脊和石台。每侧两条礓磋按各自宽度和进深定位，庑房北端和翼门之间留出露台。开间、排水口、门窗及石阶尺寸为估计。',osm('西庑',638590075),osm('东庑',638590074),commons('广场东侧','Forbidden_City_IMG_4322_Supreme_Harmony_courtyard_east.jpg'),commons('弘义阁','Hong_Yi_Ge.jpg')],
  westTurn:['两座北崇楼后侧的短墙取各自的折线中心和倾角，墙体与隆宗门、景运门相接。脊宽、瓦件与收口标高为估算。',osm('西墙',638807747),osm('东墙',638807739),['故宫博物院 · 崇楼测绘研究','https://www.dpm.org.cn/building/talk/254627.html']],
  sheji:['社稷坛依公园资料设高 0.96 米的坛体，五色土东青、南红、西白、北黑、中央黄，四面石阶与棂星门按实景定位。白石边线、栏杆和土色为估算。',['中山公园 · 社稷坛','https://www.zhongshan-park.cn/scenic_spot_detail/227.html'],['坛面和棂星门实拍','https://www.zhongshan-park.cn/Uploads/Picture/2026/10/12/s6acc83d41878c.jpg'],osm('坛址',687599164)],
  baidian:['社稷坛北侧的拜殿即今中山堂。两殿、戟门、四面坛门和南侧看守房按公园资料与影像分开定位。屋顶高度、背面开口和树木为推算。',['中山公园 · 中山堂','https://www.zhongshan-park.cn/scenic_spot_detail/223.html'],['公园中轴线','https://www.zhongshan-park.cn/central_axis.html#central_axis3'],['南坛门与中山堂','https://www.zhongshan-park.cn/Uploads/Picture/2026/09/28/s6aba75fe0efb4.jpg'],osm('中山堂',60540199)],
  xihe:['熙和门、协和门均面阔五间、进深两间，台基高 2.62 米，前后各设 17.75 米长的礓磋。南北庑房各十一间。协和门台明至正脊 11.43 米，熙和门高度比照推算。柱距、斗栱和彩画参考实拍。',museum('熙和门',236567),museum('协和门',236540),osm('熙和门',638218765),osm('协和门',638238294)],
  nanxun:['南薰殿五间，单檐歇山黄琉璃瓦顶，独立院墙向东开门。柱网、台阶、翼角和门窗依据图录、轮廓及两季影像推算。',museum('南薰殿',236503),['屋檐与翼角','https://img.dpm.org.cn/Uploads/Picture/dc/8351%5B1024%5D.jpg'],osm('殿址',40478532),osm('院门',42569627)],
  dengku:['南大库范围内按两季正射区分东西向黄瓦灯库和相邻灰瓦库房。长屋的檐高、开间及遮挡处立面参照周边推算，部分库房现用途不详。',wiki('南大库'),osm('灯库',40478533),osm('南侧长屋',40478537)],
  fuyouRear:['北侧连体面在地图中有两处内院。按两季正射逐一分出中路两座黄瓦殿、东西配房和北端灰瓦围房，保留两处露天院心。殿名尚未核实，开间、立面和树冠按影像推算。',['后院组合轮廓 · OSM','https://www.openstreetmap.org/relation/7035136'],osm('院墙',1021068652),osm('西侧房',650010549),osm('东侧房',650010547)],
  fuyou:['北长街临街门、山门、天王殿和正殿按各自位置布置。钟鼓楼分列东西，两侧厢房按两季影像分段。上层标高、门窗和彩画为推算。',wiki('福佑寺'),osm('福佑寺院墙',1021068651),osm('天王殿',650010552),commons('临街门','Fuyou_Monastery4.jpg'),commons('琉璃瓦','Fuyou_Monastery2.jpg')],
  moatCourt:['按两季影像辨认独立屋脊，拆开连体轮廓，保留院心、折角及通道。灰瓦檐高、开间、树位和门窗颜色为推算。树冠下无法分辨的几处小屋仍保留底库形状。',wiki('北长街'),osm('北院',650010571),osm('折角院',478553694),osm('南院',625786044)],
  moatRow:['西华门以北、筒子河东岸的长屋按地图基底与两期正射的连续屋脊定位。面宽、进深按轮廓拟合，檐高和门窗分间为估计。',wiki('西华门'),osm('河岸长屋',42740551)],
  westScreens:['西华门以北三座屏风楼，南北两座取工字形屋顶，中间一座为长楼。西侧暗窗、挑檐和勒脚依据实景近似，层高及内向立面为推算。',wiki('西华门'),osm('屏风楼中段',40542469),commons('城墙和屏风楼','Forbidden_City_20170801_101901.jpg')],
  westHospital:['文物医院所在西河沿按六段灰瓦屋面、采光带和两端横屋建模。两季影像可比对屋面转折，内部采光构造、开间和高度均为估计。',wiki('故宫文物医院'),osm('南段',625787541),osm('北段',40606186)],
  westService:['西河沿院房和内金水河畔小屋按影像与地图分开定位。亮色屋面按可见范围收短，门窗、坡度和遮挡处为推算。',osm('院房',40542461),osm('河畔小房',42569631),wiki('西华门')],
  westRampart:['西华门以北的城墙按沿河走向、墙身收分、外垛口和内侧矮墙分层建模。垛口间距和墙面风化据照片估计。',osm('城墙',156150832),commons('西筒子河','West_Tongzihe_River_of_the_Forbidden_City.jpg'),['故宫博物院 · 古建','https://www.dpm.org.cn/explore/buildings.html']],
  shouLane:['寿安宫前的三座琉璃门分别定位，正门后设木影壁，两边值房与横向小门保留夹道。门内外墙厚、门扇位置、附房标高为推算。',museum('寿安宫',236505),osm('寿安门',42311516),['寿安宫照片','https://img.dpm.org.cn/Uploads/Picture/dc/4662.jpg']],
  chunhua:['春华门沿养心殿西北角的斜折宫墙定位。地图作舂华门。夹道和墙身按地图折角相接，琉璃构件、彩画及开闭状态参照照片推算。',museum('故宫图录',236446),osm('门址',42348535)],
  laneGates:['启祥门至永寿门之间，螽斯门和嘉祉、纯祐二门各按实际朝向布置。螽斯门按步道调整门洞，北侧小值房独立建模。檐高、木作和门扇开合为推算。',museum('螽斯门',236551),museum('太极殿',236475),museum('永寿宫',236450),osm('螽斯门',42450626),['门楼实拍','https://img.dpm.org.cn/Uploads/Picture/dc/13146.jpg']],
  kitchenLane:['养心殿两侧夹道、东西围房和转角墙按独立轮廓定位，内右门、遵义门、咸和右门对齐步道。开间和屋脊高度为推算。',museum('养心殿',236442),osm('东侧围房',40606455),osm('内右门',42509106)],
  westScreenWall:['乾清门西侧的长墙与斜置影壁分开处理，保留墙后通道。影壁纹样、檐高与附房出入口含推算。',museum('乾清门',236473),osm('影壁',638807616)],
  gardenNorth:['慈宁门前狭长广场南面为长信门，东西两端分别是永康左门、永康右门。三组门各有三个独立门洞，依地图与全景复原墙线、琉璃门罩及石路。门扇位置与装饰有估算。',museum('慈宁宫',236504),museum('慈宁门',236527),pano('广场',68,135,3465),pano('门前',68,135,3467),osm('长信门中门',42509836)],
  gardenEast:['长信门至南天门夹道东侧，院房按两季可见屋脊分段布置。单独处理连檐、浅色覆盖屋面和成排通风口。屋架、檐高和墙后立面含估计。',museum('慈宁宫花园',236536),pano('花园',69,143,3481),osm('东侧连房',40543897),osm('南天门',42509828)],
  westWorks:['2025 年 6 月与 12 月影像显示武英殿北侧有成片覆盖物和施工场地。只将两季均能识别的两段临设屋面关联到台账，围挡、堆场、覆盖物的尺寸和颜色为估计。这里反映影像拍摄时的状态。',osm('施工用地',984075049),['故宫博物院 · 武英殿北区','https://www.dpm.org.cn/classify_detail/236625.html']],
  wuyingEast:['以两侧配殿为基准，按正射中的屋檐收窄东廊房并保留通路。武英门两翼外立面参照红墙和黄瓦实拍，内侧开口与开间数为推算。',museum('武英殿建筑群',236500),['武英门外立面','https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efefdd3c1950.jpg'],osm('东廊房',40542459),osm('西廊房',40542460)],
  wuyingBank:['内金水河东岸窄屋与正房分开，井亭和院墙旁只表现低矮遮盖。树下棚架是否常设尚待核查，未计作永久房屋。',museum('浴德堂',236482),osm('沿河排房',42569629)],
  duanning:['乾清宫东庑分段布置端凝殿、龙光门和北侧廊房。近光左门、咸和左门在墙体中留出通道。门窗、匾额、标高、背面和台阶以图录和远景照片为参考推算。',museum('乾清宫',236472),wiki('端凝殿'),osm('端凝殿',639080214),osm('龙光门',639080211),['乾清宫实景','https://img.dpm.org.cn/Uploads/Picture/2020/04/17/s5e997affc5961.jpg']],
  chongNW:['外朝四隅崇楼均为三间重檐歇山，向院内两面开门窗。上、下檐斗栱及柱距参照东北崇楼实测剖面。四座各按地图朝向接入不同标高的庑房，非实测标高，彩画和背面木作为估计。',['故宫博物院 · 崇楼测绘研究','https://www.dpm.org.cn/building/talk/254627.html'],['故宫博物院 · 崇楼','https://www.dpm.org.cn/building/talk/223491.html'],commons('西南崇楼','Beijing_(November_2016)_-_363.jpg'),commons('东南崇楼外墙','Gate_of_Manifest_Virtue_20160826.jpg')],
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
refs.shenwuSouth=refs.shenwuHorse=refs.shenwu
refs.changWest=refs.shenwuInner=refs.changEast
refs.rampartNE=refs.rampartNW
refs.eastDeck=refs.westDeck
refs.donghuaRow=refs.donghuaBank
refs.donghuaNorth=refs.donghuaSouth=refs.donghuaStreet
refs.eastCourtSouth=refs.eastCourtLane=refs.eastCourtGate=refs.eastCourtBank
refs.wenhuaBack=refs.benren=refs.jiyi=refs.wenhuaGate=refs.wenhua
refs.jingxing=refs.zhisheng=refs.chuanxinBack=refs.chuanxin
refs.fengxianFront=refs.fengxianRear=refs.fengxianGate=refs.fengxian
refs.jingyunWell=refs.jiuqing
refs.yuchaFront=refs.yuchaNorth=refs.yuchaLane=refs.yuchashan
refs.renxiang=refs.zhaigongFront=refs.chengsu=refs.zhaigong
refs.dunben=refs.qianxing=refs.yuqing
refs.jingrenFront=refs.jingrenRear=refs.jingren
refs.lingzhao=refs.yanxiNorth=refs.yanxi
refs.jishenku=refs.chaku=refs.nanguo=refs.duanku
refs.nansuoWest=refs.xiefang=refs.nansuoGate=refs.nansansuo
refs.huangjiCourt=refs.huangjimen
refs.ningGate=refs.ningHall=refs.ningCourt=refs.ningFront
refs.ningEast=refs.ningWest=refs.lushunGate
refs.taimiaoEast=refs.taimiaoBack=refs.taimiaoFull=refs.taimiaoHall
refs.taimiaoGlaze=refs.taimiaoGate
refs.yueshi=refs.changyinCourt=refs.changyin
refs.concertNorth=refs.concertAll=refs.concertMain
refs.touhu=refs.laijinyu
refs.orientalWest=refs.orientalHotel=refs.oriental
refs.beijingEast=refs.beijingGrand=refs.beijingNuo=refs.beijingHotel
refs.fuwang=refs.suiChu=refs.xishang=refs.ningshouGarden
refs.nanStreetNorth=refs.nanStreetSouth=refs.nanStreet
refs.moatCornerHall=refs.southParkCourt=refs.moatCornerCourt
refs.parkEastCourts=refs.zhongshanEast
refs.shenku=refs.shejiSW=refs.shenchu
refs.parkWestGarden=refs.parkWestLawn=refs.parkWestYard=refs.parkWestCheck=refs.zhongshanWest
refs.dragonRelief=refs.jiulongbi
refs.lianxi=refs.huangjimen
refs.fuyouHall=refs.fuyouGate=refs.fuyou
refs.fuyouRearCourt=refs.fuyouRear
refs.quezuo=refs.queyou=refs.chaofang
refs.shejiNE=refs.shejiNW
refs.moatSouthRow=refs.moatTurn=refs.xihuaWestCourt
refs.turretSE=refs.turretSW
refs.turretNW=refs.turretNE=[refs.turretSW[0]+' 北侧两处附屋均有两条相交的灰瓦屋脊。西北附屋高度参考东北一侧推算，底库原估高仍可在台账查看。',...refs.turretSW.slice(1),osm('西北附屋',42740554),osm('东北附屋',42740573)]
refs.rampartSW=refs.rampartSE=refs.rampartEast=refs.rampartSouth
refs.eastEaves=refs.westLink=refs.westEaves
refs.shejiDetail=refs.sheji
refs.shejiNorth=refs.jimen=refs.shejiWest=refs.shejiSouth=refs.baidian
refs.nanxunFront=refs.nanxunGate=refs.nanxun
refs.xiehe=refs.xiheWing=refs.xieheWing=refs.xihe
refs.moatNorth=refs.moatMiddle=refs.moatSouth=refs.moatLane=refs.moatBend=refs.moatUpper=refs.moatCourt
refs.apmGarden=refs.apmRoof=refs.apmTower=refs.apmFull=refs.apm
refs.wfIn88Roof=refs.wfIn88Front=refs.wfIn88North=refs.wfIn88
refs.wfCentralEast=refs.wfCentralNorth=refs.wfCentralBridge=refs.wfCentralLawn=refs.wfCentralRoof=refs.wfCentral
refs.wfGardenYard=refs.wfCentral
refs.cstmWest=refs.cstmRoof=refs.cstmDetail=refs.chnScience
refs.cnccMain=refs.cnccRoof=refs.cnccSouth=refs.chnConference
refs.apmEntry=refs.apmCorner
refs.apmLed=refs.apmGlass
refs.apmWalk=refs.apmStreet
refs.apmCopper=refs.apmDongan
refs.apmClock=refs.apmRetail
refs.wfWestRoof=refs.wfBaihuo
refs.wfMacaoRoof=refs.wfHilton=refs.wfMacao
refs.wfWaldorfWest=refs.wfPortico=refs.wfWaldorfRoof=refs.wfWaldorf
refs.wfCourtGate=refs.wfCourt
refs.wfUnionEast=refs.wfUnionBridge=refs.wfUnion
refs.riverRoom=refs.westService
refs.zhongsi=refs.laneGates
refs.gardenWestGate=refs.gardenEastGate=refs.gardenNorth
refs.gardenSouth=refs.eastWorks=refs.gardenEast
refs.wuyingWest=refs.wuyingSouth=refs.wuyingEast
refs.duanningFront=refs.longguang=refs.duanning
refs.chongSW=refs.chongSE=refs.chongNE=refs.chongNW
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
