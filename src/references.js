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
  apmJinyu:['金鱼胡同一侧的双层橱窗、分段灯箱、金属竖肋、雨棚和塔下入口依据项目照片与沿街实拍调整。商户、招贴、玻璃反射及展台为近似。',apmPhoto,apmSite,wfStreet],
  apmWestEntry:['按王府井侧门店实拍区分竖向百叶、深门廊、入口玻璃门和相邻商铺。标识与檐下灯具按比例近似。',wfStreet,apmPhoto,wfArcade],
  apmShowroom:['弧屏宽度参照发展商近年图像约占弧面一半，门厅和临窗展陈参照 Apple 门店照片。屏幕图案和照明为示意。',wfApple,apmPhoto],
  nlNanluoExit01:['南锣鼓巷地铁站。南锣鼓巷站的长条轮廓位于地下，保留地面广场。按 OSM 节点分建 E、F 口，入口形制参考沿线实拍，侧厅和自行车位估算。',['街区参照 1','https://baike.sogou.com/v75298955.htm'],['街区参照 2','http://mt.sohu.com/20150920/n421632706.shtml'],['街区参照 3','https://cj.sina.com.cn/articles/view/1617264814/606580ae02001qmtr'],['开源地物轮廓','https://www.openstreetmap.org/way/188456530']],
  nlDiAnAvenue01:['地安门东大街北排。地安门东大街北侧的门面、院墙及坡顶根据两季影像与街景布置，门位未逐户实测。',['街区参照 1','http://tianqi.moji.com/liveview/picture/81953562'],['街区参照 2','https://so.html5.qq.com/page/real/search_news?docid=70000021_24565363e4413252'],['街区参照 3','https://www.163.com/dy/article/ENRFTJ0E0519G74V.html']],
  nlFireWest01:['火药局胡同。火药局北侧按两季影像补入 20 片屋面、绿网和临时围挡。B 口按站点位置与 579 合并，修正影像偏移造成的重复屋盖。576 与车道重合，地表留空。内院高度及门窗估算。',['街区参照 1','https://baike.sogou.com/v75298955.htm'],['街区参照 2','https://m.ke.com/bj/xiaoqu/1111027382617/'],['街区参照 3','https://cj.sina.com.cn/articles/view/1617264814/606580ae02001qmtr']],
  nlBeiHeYard01:['北河胡同北院。北河沿与水道交界按两季影像核准 18 片漏屋、东侧工地覆盖范围及开口，闸口铺地与栏柱参考历史位置，尺寸近似。',['街区参照 1','https://m.toutiao.com/w/1816252182238208/'],['街区参照 2','https://so.html5.qq.com/page/real/search_news?docid=70000021_24565363e4413252'],['开源地物轮廓','https://www.openstreetmap.org/way/1156692586']],
  nlZhiRan01:['织染局与黑芝麻胡同小学。按遥感核对黑芝麻胡同小学的教学楼、球场与织染局院落，门牌位置与背立面估算。',['街区参照 1','https://m.thepaper.cn/newsDetail_forward_7338307'],['街区参照 2','https://m.toutiao.com/w/1816252182238208/'],['街区参照 3','https://www.douyin.com/video/7241457988215557436'],['开源地物轮廓','https://www.openstreetmap.org/way/966934830']],
  nlYuJing01:['御京花园。御京花园按各楼轮廓分翼，参考楼盘照片设置红墙、坡瓦、封闭阳台和通风口，楼层与分户估算。',['街区参照 1','https://bj.5i5j.com/xiaoqu/215980.html'],['街区参照 2','http://esf.soufun.com/chushou/8_1014429749.htm'],['开源地物轮廓','https://www.openstreetmap.org/way/616199575']],
  nlDyeLane01:['织染局胡同南院。逐栋分开织染局南院附屋与长排正房，围墙、树池和门位估算。',['街区参照 1','https://www.toutiao.com/a7637341579808408114'],['街区参照 2','https://m.thepaper.cn/newsDetail_forward_7338307']],
  nlDrumCourt01:['钟鼓胡同北排。钟鼓胡同北排按院落朝向分翼，灰墙绿窗与门楼参考街道照片。',['街区参照 1','https://bj.5i5j.com/xiaoqu/215980.html'],['街区参照 2','https://m.xflapp.com/xiaoqu/bj-6581412496958030087.html?from=share']],
  nlBellSouth01:['钟鼓胡同南院。核对南排居民楼转角、绿地及胡同院落，910 为低矮亭棚判读，尚需近景复核。',['街区参照 1','https://bj.5i5j.com/xiaoqu/215980.html'],['街区参照 2','https://www.douyin.com/video/7641076314170139249'],['街区参照 3','http://finance.sina.com.cn/jjxw/2023-08-25/doc-imzikthf8900287.shtml']],
  nlBeiHeBlock01:['北河沿东侧北段。北河沿东岸按各翼轮廓区分楼房、平房与铺场，沿街窗带、门位估算。',['街区参照 1','http://tianqi.moji.com/liveview/picture/81953562'],['街区参照 2','https://so.html5.qq.com/page/real/search_news?docid=70000021_20064c0ebcc84252'],['街区参照 3','https://m.muniao.com/h5room/433304.html']],
  nlTcmNorth01:['北京中医医院。医院按照片核准东向门廊和主楼题字，按影像分开屋顶绿化、成排采光带、设备间，并补入 7 处附屋。楼层和设备标高按照片估算。',['街区参照 1','https://www.sohu.com/a/708238681_121715985'],['街区参照 2','https://www.cityhui.com/shop/17644.html'],['街区参照 3','https://vivo.yidianzixun.com/article/18HAq1bS?appid=vivobrowser'],['街区参照 4','https://www.toutiao.com/zixun/7494083322366003240/'],['开源地物轮廓','https://www.openstreetmap.org/way/1146151810']],
  nlFineArtNorth01:['美术馆后街北段。美术馆后街沿线多层建筑按各翼分建，核对内院铺地及屋顶设备，立面尺度估算。',['街区参照 1','https://www.zhihu.com/question/19580988/answer/2667755768'],['街区参照 2','https://m.muniao.com/h5room/433304.html'],['街区参照 3','https://www.toutiao.com/w/1865986519038988/']],
  nlDaQu01:['大取灯胡同与学校。大取灯胡同按两季影像补 10 片附屋，区分 L 形浅顶楼窗带与住宅端部设备间，围墙门位及隐藏面估算。',['街区参照 1','http://www.thepaper.cn/newsDetail_forward_7366906'],['街区参照 2','https://www.toutiao.com/w/1865986519038988/']],
  nlXiaoQuDeng01:['小取灯胡同。小取灯胡同与府学胡同小学分开处理，按影像补球场、教学楼和院墙，运动场尺寸及楼层近似。',['街区参照 1','https://www.toutiao.com/w/1865986519038988/'],['街区参照 2','http://www.thepaper.cn/newsDetail_forward_7366906'],['开源地物轮廓','https://www.openstreetmap.org/way/966934832']],
  nlYuHeN01:['东不压桥与玉河庵。沿玉河与东不压桥分开转角楼、平房及临街旅店。屋面角度参考两季影像，旅店门廊与窗口估算。',['街区参照 1','https://m.takefoto.cn/news/2023/12/08/10642174.shtml'],['街区参照 2','https://so.html5.qq.com/page/real/search_news?docid=70000021_015648ef28a29952'],['街区参照 3','http://mt.sohu.com/20150920/n421632706.shtml']],
  nlDiAnMarket01:['地安门东大街南沿。地安门东大街南侧北向连续店面，按基座折线拆分前后楼翼，商铺分隔和雨棚尺寸估算。',['街区参照 1','http://bj.5i5j.com/community/6562'],['街区参照 2','https://so.html5.qq.com/page/real/search_news?docid=70000021_015648ef28a29952']],
  nlDiAnCore01:['地安门东大街中排。区分街面坡顶楼排和后院平房，按街景补底商窗格，不推断独立商号。',['街区参照 1','https://www.meipian.cn/50a51nwn'],['街区参照 2','https://m.takefoto.cn/news/2023/12/08/10642174.shtml']],
  nlChurch01:['东板桥街与宽街堂。宽街堂按正、侧面实拍补白墙、尖拱窗、门廊题字、攒尖顶、十字架与铁栅栏，高度和背面估算。409 位于地下，A 口按 OSM 节点设在地面，沿街缺失屋面依据两季影像补建。',['街区参照 1','http://tuchong.com/19644043/94266982/'],['街区参照 2','http://ditu.so.com/?pid=39ad36835b74ca6a&amp;src=pc_shenbian'],['街区参照 3','https://m.toutiao.com/w/1819290531274762/?use_new_style=1'],['街区参照 4','https://cj.sina.com.cn/articles/view/1617264814/606580ae02001qmtr'],['开源地物轮廓','https://www.openstreetmap.org/way/200325773']],
  nlCiHuiNorth01:['慈慧胡同北段。按遥感分开慈慧胡同北段院墙、附屋和主房，院门具体位置估算。',['街区参照 1','https://www.toutiao.com/w/1757732330161163/'],['街区参照 2','http://www.thepaper.cn/newsDetail_forward_7032153']],
  nlCiHuiEast01:['慈慧胡同东段。区分慈慧东段进深不同的厢房和长排正房，门楼、树池及附屋高度估算。',['街区参照 1','http://www.thepaper.cn/newsDetail_forward_7032153'],['街区参照 2','http://www.thepaper.cn/newsDetail_forward_7167487']],
  nlJiXiang01:['东吉祥胡同。东吉祥胡同按影像补 13 片屋面，剔除误判的两片绿网。东侧围挡与出入口依据影像近似布置。',['街区参照 1','https://www.toutiao.com/w/1779195164231700/'],['街区参照 2','http://www.thepaper.cn/newsDetail_forward_7167487']],
  nlCiHuiSouth01:['慈慧胡同南院。分开慈慧南排低屋和多层住宅，封阳台及空调机位参考同街区照片。',['街区参照 1','https://www.toutiao.com/w/1757732330161163/'],['街区参照 2','http://www.thepaper.cn/newsDetail_forward_7032153']],
  nlLianZiNorth01:['帘子库胡同北段。帘子库北段拆分住宅附房与前后院，院墙和门位参考同街区实例。',['街区参照 1','https://baike.baidu.com/tashuo/browse/content?id=6d6b44f74ed0ba1e14d81e84'],['街区参照 2','https://www.toutiao.com/w/1757817450354699/']],
  nlZhuiBaNorth01:['锥把胡同北段。逐翼处理长条合院和多层狭长厢楼，内院出入口及背面估算。',['街区参照 1','https://dy.163.com/article/FB7PCQ3L05434VBG.html'],['街区参照 2','https://weixin.caupdcloud.com/archives/773568']],
  nlBanQiaoMid01:['东板桥街中段。东板桥街中段按两季影像区分硬铺地与小型屋面，门窗和院墙位置估算。',['街区参照 1','https://www.meipian.cn/50a51nwn'],['街区参照 2','http://mt.sohu.com/a/772734793_121124530']],
  nlBanQiaoEast01:['东板桥街东院。东板桥街东院多层建筑与附属小屋按影像分翼，复查补入 7 个遗漏屋面，临时覆盖物和院墙位置估算。',['街区参照 1','https://news.bjd.com.cn/2023/09/29/10580023.shtml'],['街区参照 2','https://www.meipian.cn/50a51nwn']],
  nlHuaMenNorth01:['黄化门街北侧。黄化门街北侧以灰墙、绿窗和低门楼为主，细节取自周边街照，遮树处屋面估算。',['街区参照 1','https://www.163.com/dy/article/L5QKP4EQ05566S50.html'],['街区参照 2','https://www.toutiao.com/w/1840653338603652/']],
  nlLianZiSouth01:['帘子库胡同南段。帘子库胡同南段院墙按道路避让，保留短附房与纵向厢房，院门位置近似。',['街区参照 1','https://baike.baidu.com/tashuo/browse/content?id=6d6b44f74ed0ba1e14d81e84'],['街区参照 2','https://www.toutiao.com/w/1757817450354699/']],
  nlZhuiBaSouth01:['锥把胡同南段。269 外轮廓仅 0.59 米宽，按低墙处理。多层住宅按楼翼区分坡顶与平台，底层门面及背面估算。',['街区参照 1','https://dy.163.com/article/FB7PCQ3L05434VBG.html'],['街区参照 2','https://weixin.caupdcloud.com/archives/773568']],
  nlHuaMenEast01:['黄化门街东段。黄化门街东段按各翼轮廓处理折角、平顶设备和坡顶楼房，门廊及附屋高度估算。',['街区参照 1','https://www.meipian.cn/50a51nwn'],['街区参照 2','http://mt.sohu.com/a/772734793_121124530']],
  nlHuaMenSouth01:['黄化门街南院。黄化门街南院分开多层楼房与灰瓦民房，围墙和出入口位置为推估。',['街区参照 1','https://www.163.com/dy/article/L5QKP4EQ05566S50.html'],['街区参照 2','https://www.toutiao.com/w/1840653338603652/']],
  nlJiAnUpper01:['吉安所右巷北段。吉安所右巷北段按两季影像区分院内附屋、折角楼与深进厢房，门窗及高度估算。',['街区参照 1','https://www.thepaper.cn/newsDetail_forward_7931350'],['街区参照 2','https://m.thepaper.cn/rss_newsDetail_7931350']],
  nlJiAnLeftRear01:['吉安所左巷北院。974 和 975 是残缺屋面，按夏冬影像合并还原较大的橙瓦屋面和北斜翼，参考吉安所实拍补红柱、门窗与屋脊。院落精确边界、屋脊标高和细节待测。',['街区参照 1','https://www.toutiao.com/w/1821825137588416/'],['街区参照 2','https://wap.bjd.com.cn/news/2023/09/29/10580023.shtml'],['街区参照 3','https://m.baike.com/wikiid/1783383502228342321?baike_source=apple_map'],['街区参照 4','https://www.baike.com/wiki/%E5%90%89%E5%AE%89%E6%89%80']],
  nlJiAnLeftSouth01:['吉安所左巷南院。吉安所左巷南院按两季影像增补遗漏屋面，保留平房小院和门楼，附房尺寸估算。',['街区参照 1','https://m.thepaper.cn/rss_newsDetail_7931350'],['街区参照 2','https://www.toutiao.com/w/1818552848531456/'],['街区参照 3','https://www.thepaper.cn/newsDetail_forward_7844962']],
  nlNaFuNorth01:['纳福胡同北段。纳福胡同北段按轴向和檐口分排，封闭院墙、附屋与树池参考街照。',['街区参照 1','https://wap.bjd.com.cn/news/2023/09/29/10580023.shtml'],['街区参照 2','https://news.bjd.com.cn/2023/09/29/10580023.shtml']],
  nlJiAnAlley01:['吉安所北巷。吉安所北巷按复杂楼翼拆分主楼及附属房，墙带、住宅阳台和屋顶设备参考同片区建筑。',['街区参照 1','https://www.thepaper.cn/newsDetail_forward_7931350'],['街区参照 2','https://wap.bjd.com.cn/news/2023/09/29/10580023.shtml']],
  nlLianZiCourt01:['黄化门街西口。跨图块黄化门街西口两个小体量按原轮廓分别放置，近街门窗与标高估算。',['街区参照 1','https://www.163.com/dy/article/L5QKP4EQ05566S50.html'],['街区参照 2','https://www.toutiao.com/w/1840653338603652/']],
  nlBuYaWest01:['东不压桥西侧。东不压桥西侧跨图块斜向小屋沿实测底图朝向，周围设施与檐高估算。',['街区参照 1','https://m.takefoto.cn/news/2023/12/08/10642174.shtml'],['街区参照 2','https://so.html5.qq.com/page/real/search_news?docid=70000021_015648ef28a29952']],
  hpPlaza:['全国人大机关办公楼。124 蓝顶折角、两处八角冠和设备台。123、127 与院侧两栋单列。各层窗数与转角细节为推算。据北京建院实拍复原玻璃幕墙、深窗和挑檐，徽饰简化。',['全国人大机关办公楼 · 建筑资料','https://zh.wikipedia.org/zh-cn/%E5%85%A8%E5%9B%BD%E4%BA%BA%E5%A4%A7%E6%9C%BA%E5%85%B3%E5%8A%9E%E5%85%AC%E6%A5%BC'],['北京建院 · 项目实拍','https://www.biad.com.cn/project/id/59/']],
  hpSports:['北侧学校运动场。1384、1425 跨越蓝色球场，与相邻格共用场地。1385 斜穿北部教学楼和院内通道，改按可见西翼及连廊。1426 以院内步道和草地为主。1427 横向采光顶连到东翼。'],
  hpBlockNW:['前门西大街南侧长楼西段。1547 的多处楼梯间沿灰色长屋顶独立出挑。西端几栋平顶楼分开处理。层数、窗台、入口未经测量。'],
  hpBlockNE:['前门西大街南侧长楼东段。1549、189 分两栋，189 东段偏折留出错台，按正射沿屋面长向排多个楼梯间。窗台间距估计。'],
  hpBlockSW:['前门西河沿街北侧西院。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。'],
  hpBlockSM:['前门西河沿街北侧中院。1555 为球场西侧平顶楼，1556 北临长条屋顶。楼梯间数量推断。'],
  hpBlockSE:['前门西河沿街北侧东院。191 影像可见红色屋顶，194 为深灰，195 位于蓝色球场东侧。'],
  hpZhengyi:['正乙祠戏楼与前院。271 戏楼灰色大屋顶与 273 北向门房，参考临街实拍设五步台阶、双狮、高窗及朱门。雕刻和铭牌为简化表达。',['正乙祠沿革','https://baike.baidu.com/item/%E6%AD%A3%E4%B9%99%E7%A5%A0/5883346'],['北京市文旅局','https://whlyj.beijing.gov.cn/zwgk/xwzx/hycz/202205/t20220513_2709083.html']],
  hpSchool:['南侧学院回廊与东操场。1495 留出折线中庭，1496 东侧为看台，1497 为南端八角屋顶，265 中部铺地。1498 和 1500 仅按南缘可见轮廓估计。'],
  hpYard36:['余家胡同 4 · 7。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard56:['汾州胡同 6 · 7。低层按灰瓦、片材和平台区分。临巷面参考三井胡同、汾州胡同走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard55:['大耳胡同 6 · 6。低层按灰瓦、片材和平台区分。临巷面参考汾州胡同、大耳胡同走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard45:['大耳胡同 5 · 6。低层按灰瓦、片材和平台区分。临巷面参考大耳胡同、延寿街走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard34:['前门西河沿街 4 · 5。低层按灰瓦、片材和平台区分。临巷面参考前门西河沿街走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard26:['余家胡同 3 · 7。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard46:['汾州胡同 5 · 7。低层按灰瓦、片材和平台区分。临巷面参考延寿街、三井胡同走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard25:['余家胡同 3 · 6。低层按灰瓦、片材和平台区分。临巷面参考余家胡同走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard43:['前门西大街 5 · 4。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard01:['东松树胡同 1 · 2。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。树冠影响 1280，可信度低。',['北京旅游网','https://www.visitbeijing.com.cn/article/47QkwnolTzA']],
  hpYard24:['前门西河沿街 3 · 5。低层按灰瓦、片材和平台区分。临巷面参考前门西河沿街、余家胡同走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard14:['前门西河沿街 2 · 5。低层按灰瓦、片材和平台区分。临巷面参考前门西河沿街、余家胡同走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard35:['余家胡同 4 · 6。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard47:['三井胡同 5 · 8。低层按灰瓦、片材和平台区分。临巷面参考延寿街走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard57:['三井胡同 6 · 8。低层按灰瓦、片材和平台区分。临巷面参考耀武胡同走向。院内开间与遮挡墙面未实测。树冠影响 586，可信度低。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard66:['汾州胡同 7 · 7。低层按灰瓦、片材和平台区分。临巷面参考汾州胡同走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard21:['东松树胡同 3 · 2。低层按灰瓦、片材和平台区分。临巷面参考东松树胡同走向。院内开间与遮挡墙面未实测。',['北京旅游网','https://www.visitbeijing.com.cn/article/47QkwnolTzA']],
  hpYard31:['东松树胡同 4 · 2。北侧校园西边 1405、1408、1441 位于院内步道，保留露天。树冠影响 1430、1442，可信度低。',['北京旅游网','https://www.visitbeijing.com.cn/article/47QkwnolTzA']],
  hpYard54:['前门西河沿街 6 · 5。低层按灰瓦、片材和平台区分。临巷面参考前门西河沿街走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard64:['前门西河沿街 7 · 5。低层按灰瓦、片材和平台区分。临巷面参考前门西河沿街走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard65:['大耳胡同 7 · 6。低层按灰瓦、片材和平台区分。临巷面参考大耳胡同走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard44:['前门西河沿街 5 · 5。低层按灰瓦、片材和平台区分。临巷面参考前门西河沿街走向。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard27:['余家胡同 3 · 8。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard53:['前门西大街 6 · 4。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard37:['余家胡同 4 · 8。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard50:['东中胡同 6 · 1。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['北京旅游网','https://www.visitbeijing.com.cn/article/47QkwnolTzA']],
  hpYard11:['东松树胡同 2 · 2。低层按灰瓦、片材和平台区分。临巷面参考东松树胡同走向。院内开间与遮挡墙面未实测。',['北京旅游网','https://www.visitbeijing.com.cn/article/47QkwnolTzA']],
  hpYard02:['前门西大街 1 · 3。道路及林带边缘两小块，影像缺少持续屋顶特征，保留原路地。',['北京旅游网','https://www.visitbeijing.com.cn/article/47QkwnolTzA']],
  hpYard04:['前门西河沿街 1 · 5。低层按灰瓦、片材和平台区分。临巷面参考前门西河沿街走向。院内开间与遮挡墙面未实测。树冠影响 261、280、283，可信度低。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard13:['前门西大街 2 · 4。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard15:['余家胡同 2 · 6。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard16:['余家胡同 2 · 7。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard67:['三井胡同 7 · 8。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard00:['东中胡同 1 · 1。低层按灰瓦、片材和平台区分。临巷面参考东松树胡同、东中胡同走向。院内开间与遮挡墙面未实测。树冠影响 1250，可信度低。',['北京旅游网','https://www.visitbeijing.com.cn/article/47QkwnolTzA']],
  hpYard10:['东中胡同 2 · 1。低层按灰瓦、片材和平台区分。临巷面参考东松树胡同、东中胡同走向。院内开间与遮挡墙面未实测。',['北京旅游网','https://www.visitbeijing.com.cn/article/47QkwnolTzA']],
  hpYard20:['东中胡同 3 · 1。低层按灰瓦、片材和平台区分。临巷面参考东松树胡同、东中胡同走向。院内开间与遮挡墙面未实测。',['北京旅游网','https://www.visitbeijing.com.cn/article/47QkwnolTzA']],
  hpYard30:['东中胡同 4 · 1。低层按灰瓦、片材和平台区分。临巷面参考东松树胡同走向。院内开间与遮挡墙面未实测。',['北京旅游网','https://www.visitbeijing.com.cn/article/47QkwnolTzA']],
  hpYard63:['前门西大街 7 · 4。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  hpYard17:['余家胡同 2 · 8。低层按灰瓦、片材和平台区分。院内开间与遮挡墙面未实测。',['街巷资料 · 搜狐','https://www.sohu.com/a/536746705_121106842'],['周边实拍 · 新浪','https://fashion.sina.cn/l/ds/2018-06-12/detail-ihcufqif7517072.d.html?vt=4'],['院落资料 · 北京旅游网','https://lyzz.visitbeijing.com.cn/news/detail?id=24987']],
  jingXiGreen:['景山西街两侧。对照两季正射图绘制绿顶主楼、两翼、北侧园坪和相邻多段灰顶楼。沿街照片仅作树带参照，门窗和台阶为推估。',['街景 · 景山西街','https://commons.wikimedia.org/?curid=153562752'],['西翼轮廓','https://www.openstreetmap.org/way/656342771']],
  jingNorthBed:['两季可见北墙长房、几何花圃和东侧曲折色带。棚盖开敞度、花色、植株数量与檐部为估计。',['园区与道路范围','https://www.openstreetmap.org/#map=17/39.92567/116.38841'],['园区沿革','https://zh.wikipedia.org/wiki/景山公园']],
  jingNorthStreet:['景山后街北面院落。按长条绿顶、回折楼、操场和西侧狭长厢房拆分。没有逐窗实测，门廊与教室细节待补证。',['街区图','https://www.openstreetmap.org/#map=18/39.92752/116.38872']],
  jingEastEntry:['景山东门按三开间、敞开的中路与两侧石狮建模。红墙、行道树和花篱对照冬夏两季影像。售票小屋、山道小屋与檐下构造仍为估计。',['实拍 · Commons 52793512','https://commons.wikimedia.org/?curid=52793512'],['实拍 · Commons 52793523','https://commons.wikimedia.org/?curid=52793523'],['开源轮廓 · 26390175','https://www.openstreetmap.org/way/26390175']],
  jingGuanEntry:['观德殿、观德门与忠义庙分别按各自殿址复原。实拍可核南侧花篱和过门，正殿隔扇、彩画、殿后与西侧厢庑缺少近景测量。',['实拍 · Commons 61774137','https://commons.wikimedia.org/?curid=61774137'],['实拍 · Commons 61774139','https://commons.wikimedia.org/?curid=61774139'],['开源轮廓 · 26390170','https://www.openstreetmap.org/way/26390170'],['建筑沿革 · 景山公园','https://zh.wikipedia.org/wiki/景山公园']],
  jingYongGate:['景山东北部旧院按两期影像表示低矮蓝色覆顶和院内地面。未推演已毁正殿。北部长房和服务院的层高、构件和用途仍待核实。',['开源轮廓 · 584628603','https://www.openstreetmap.org/way/584628603'],['开源轮廓 · 654418877','https://www.openstreetmap.org/way/654418877'],['开源轮廓 · 26390168','https://www.openstreetmap.org/way/26390168']],
  jsNorth:['景山西街与北海东岸 · 北海北夹道南段。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。保留转折 362。树下轮廓 367、371、361 置信度偏低。',['北海周边照片','http://beijingfox.blogspot.com/2011/01/blog-post_23.html'],['街区资料 · 北京日报','https://peking.bjd.com.cn/content/s64b5f539e4b03d11a64d70b8.html']],
  jsParkN:['景山西街与北海东岸 · 北海东岸林下院落。据两季影像及开源地物线核对屋面。332、385 可辨灰顶。384 敞亭和 386 厢房受常绿冠遮挡，高度和开敞度待测。树下轮廓 384、386 置信度偏低。',['北海东侧 · 图文','https://www.sohu.com/a/436963272_114988']],
  jsRoadN:['景山西街与北海东岸 · 景山西街北段。据两季影像及开源地物线核对屋面。379 冬季可见内院，天井边界估计。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsRoofN:['景山西街与北海东岸 · 北海东墙外折楼。据两季影像及开源地物线核对屋面。587 依转折轮廓和数据高度保留凹院，层数未实测。保留转折 587。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsParkS:['景山西街与北海东岸 · 北海公园东缘。据两季影像及开源地物线核对屋面。575 可见瓦顶。536、574 冬夏树下难辨，开放亭顶属低置信度推断。树下轮廓 575、536、574 置信度偏低。',['北海东侧 · 图文','https://www.sohu.com/a/436963272_114988']],
  jsRowN:['景山西街与北海东岸 · 景山西街东向小院。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。树下轮廓 583 置信度偏低。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsIce:['景山西街与北海东岸 · 恭俭胡同南段。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。',['北海周边照片','http://beijingfox.blogspot.com/2011/01/blog-post_23.html'],['街区资料 · 北京日报','https://peking.bjd.com.cn/content/s64b5f539e4b03d11a64d70b8.html']],
  jsEnd:['景山西街与北海东岸 · 雪池胡同北侧后院。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsBlock:['景山西街与北海东岸 · 雪池胡同北侧街角。据两季影像及开源地物线核对屋面。541 保留深色整顶，周边小房屋按雪池胡同南北方向定院门。树下轮廓 539 置信度偏低。',['北海周边照片','http://beijingfox.blogspot.com/2011/01/blog-post_23.html'],['街区资料 · 北京日报','https://peking.bjd.com.cn/content/s64b5f539e4b03d11a64d70b8.html']],
  jsSouth:['景山西街与北海东岸 · 雪池胡同南侧横排。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。保留转折 546。树下轮廓 543、545、549 置信度偏低。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsSlope:['景山西街与北海东岸 · 雪池胡同转角。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。保留转折 450、556、555。树下轮廓 552 置信度偏低。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsParkW:['景山西街与北海东岸 · 北海东岸南端院落。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。树下轮廓 435、438 置信度偏低。',['北海东侧 · 图文','https://www.sohu.com/a/436963272_114988']],
  jsBend:['景山西街与北海东岸 · 徒山门街北部西院。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。保留转折 439。树下轮廓 439 置信度偏低。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsCourts:['景山西街与北海东岸 · 徒山门街北部灰瓦长屋。据两季影像及开源地物线核对屋面。449 原高 16.7 m 与相邻阴影不符，推断为三段，暂用 5.92/4.63/5.71 米。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsWing:['景山西街与北海东岸 · 雪池胡同向西凹院。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。保留转折 458、465。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsCross:['景山西街与北海东岸 · 雪池胡同南段东院。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsTushan:['景山西街与北海东岸 · 徒山门街北侧小院。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。树下轮廓 477、478 置信度偏低。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsTushanE:['景山西街与北海东岸 · 徒山门街北侧东端。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。保留转折 459、464。树下轮廓 479、462 置信度偏低。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsShade:['景山西街与北海东岸 · 园景胡同西侧树荫院。据两季影像及开源地物线核对屋面。518 至 521 借冬季可见的主脊和院内空隙分出三面院落。树下轮廓 518、519、521、500、496 置信度偏低。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsExt:['景山西街与北海东岸 · 园景胡同东院北段。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。保留转折 529。树下轮廓 533、532 置信度偏低。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsMiddle:['景山西街与北海东岸 · 园景胡同东院中段。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsPaving:['景山西街与北海东岸 · 园景胡同南口。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。保留转折 499、505。树下轮廓 503、512、499、505 置信度偏低。',['景山西街 · 人民网','http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html']],
  jsStoneN:['景山西街与北海东岸 · 大石作胡同北口西侧。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。树下轮廓 484 置信度偏低。',['街巷参照 · 搜狐','https://www.sohu.com/a/780528189_120124236'],['街区资料 · 腾讯','https://news.qq.com/rain/a/20240521A0A12K00']],
  jsStoneE:['景山西街与北海东岸 · 大石作胡同北口东侧。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。树下轮廓 488 置信度偏低。',['街巷参照 · 搜狐','https://www.sohu.com/a/780528189_120124236'],['街区资料 · 腾讯','https://news.qq.com/rain/a/20240521A0A12K00']],
  jsStoneW:['景山西街与北海东岸 · 大石作胡同西侧折楼。据两季影像及开源地物线核对屋面。677 西侧折楼保留两处深凹口和北侧附翼。保留转折 677。',['街巷参照 · 搜狐','https://www.sohu.com/a/780528189_120124236'],['街区资料 · 腾讯','https://news.qq.com/rain/a/20240521A0A12K00']],
  jsStoneS:['景山西街与北海东岸 · 大石作胡同南侧小院。据两季影像及开源地物线核对屋面。门窗与院落开口按临巷位置推断。树下轮廓 681 置信度偏低。',['街巷参照 · 搜狐','https://www.sohu.com/a/780528189_120124236'],['街区资料 · 腾讯','https://news.qq.com/rain/a/20240521A0A12K00']],
  jingShanBackStation:['景山后街北沿。1473 名称和用途据 OSM，影像显示小型灰色坡顶屋盖。街景可见林带和灰墙，未取得该站清晰正面照，泵位、标识、檐高及公交站设施为估算。1391 树枝覆盖，按低屋处理。',['加油站地图','https://www.openstreetmap.org/way/229775869'],['沿街参考','https://www.meipian.cn/5f5fu9n4']],
  qeRoofSix:['地图 1559050268 同时关联六片低屋。按两季图中的边界、屋脊与间隙分开建模，合用俯视机位。各段高度需要地面核实。',['共用地图记录','https://www.openstreetmap.org/way/1559050268']],
  qePassage:['门前通道低棚。近似建模开放立柱和灰白顶边，两季均可见浅色顶面。未计入封闭房屋。',['地图轮廓','https://www.openstreetmap.org/way/1007889368']],
  wfMichael:['圣弥额尔堂按照片分绘双尖塔、十字架、柳叶窗、红色门扇和侧廊。塔顶约 27.8 米。雕像与塔饰为简化估计。',['教堂正立面','https://commons.wikimedia.org/wiki/File:St._Michael%27s_Church_in_Beijing_02_2011-04.JPG'],['正门实拍','https://commons.wikimedia.org/wiki/File:St._Michael%27s_Church_in_Beijing_03_2011-04.JPG'],['东交民巷一侧','https://commons.wikimedia.org/wiki/File:Dongjiaominxiang_Cathedral_20160825.jpg']],
  wfMichaelBlocks:['圣弥额尔堂周边，按两季屋脊和街道轮廓区别南侧红瓦、学校楼房和绿地。树下附屋和门窗排列有推定。',['街景参考','https://commons.wikimedia.org/wiki/File:Beijing_Dongjiaominxiang_Catholic_Church.jpg'],['地图参考','https://www.openstreetmap.org/way/442394488']],
  wfLegation:['东交民巷十五号法国使馆旧址，依据门前照片复原弧形券门和侧翼。庭园、主楼按影像分开。石狮与建筑背面为近似。',['十五号入口','https://commons.wikimedia.org/wiki/File:15_Dongjiaomin_Alley_(Former_French_Embassy_in_China)_20240527.jpg'],['地图轮廓','https://www.openstreetmap.org/way/368736548']],
  wfFriendship:['按地图和夏冬影像保留转角、楼间距和内院。235 号建筑的名称与用途仍待核对，立面依同一街段推估。',['地图轮廓','https://www.openstreetmap.org/way/478326330'],['院内参考','https://www.openstreetmap.org/way/1456261874']],
  wfCapitalHotel:['首都宾馆。官网与照片均显示独立高层，旧轮廓 27.4 米无法反映楼座差异。A 座屋面约 60.3 米，塔帽和杆件约 76.6 米，B 座约 44.1 米。高度、玻璃分格与前庭陈设为推定。',['宾馆简介','http://www.capitalhotel.com.cn/about/index.html'],['客房楼层','http://www.capitalhotel.com.cn/rooms/index.html'],['官网照片','http://www.capitalhotel.com.cn/img/img6.jpg'],['建筑实拍','https://commons.wikimedia.org/wiki/File:Capital_Hotel_(20200907145737).jpg']],
  wfTaiji:['台基厂头条。按地图层数和屋面明暗分开楼梯间、阳台、红瓦短屋脊和酒店侧翼。胡同内门窗、附房与屋面设备有推定。',['地图楼层','https://www.openstreetmap.org/way/478326367'],['相邻楼体','https://www.openstreetmap.org/way/478326369'],['南侧院落','https://www.openstreetmap.org/way/368736547']],
  wfBJHospital:['北京医院西院。地图记录主楼六层、北楼五层。按夏冬影像分开屋面采光带与设备组，188 号保留院内铺地。实际层高、背面和邻近民居需复核。',['主楼记录','https://www.openstreetmap.org/way/478314180'],['北楼记录','https://www.openstreetmap.org/way/478314175'],['医院实景','https://commons.wikimedia.org/wiki/File:Beijing_Hospital_(20250830152002).jpg'],['早年照片','https://commons.wikimedia.org/wiki/File:北京医院_-_panoramio.jpg']],
  qmCongress:['全国人大常委会办公楼。保留三处中庭和曲折的街墙，中央低盖、两侧绿地和球场按正射图复核。采光顶高度和立面分格有推定。',['设计单位资料','https://www.biad.com.cn/project/id/59/']],
  qmPage:['北京坊书店立面参照设计资料。玻璃折面沿体块逐段连接，修去穿过橱窗的墙。内部陈设、屋顶折线和店招现状待核。',['书店设计实景','https://office-aio.com/zh/works/pageone']],
  qmQuanye:['北京坊与前门西侧街区。按地图、街巷资料和两季影像调整楼体、天窗和胡同尺度。门窗、广告和院内灰瓦仍有估算。',['北京坊周边','http://m.cyol.com/gb/articles/2023-12/27/content_dqONnoh07L.html'],['街区照片','https://www.sohu.com/a/658073265_121124760']],
  qeGate:['正阳门城楼与箭楼分别核对城台、门洞与檐顶层次。隐蔽侧面和斗拱近似，东侧空场未保留旧高层。',['正阳门资料','https://peking.bjd.com.cn/content/s64f19969e4b03b71707d728c.html'],['城门实拍','https://commons.wikimedia.org/?curid=178135111'],['箭楼实拍','https://commons.wikimedia.org/?curid=178141291']],
  qeArch:['前门大街北口。牌楼、轨道和商铺分开建模。参照街景区别木栏、雨篷、窗套、店牌和灯具。品牌、临时广告与铺面现状需实地核对。',['前门大街街景','https://xinwen.bjd.com.cn/content/s6757f7a6d5deebfff5b357d8.html']],
  qeRail:['正阳门东站旧址。按实景核对拱顶、钟楼、锯齿檐和正门馆名，刻字为标准字，钟面时刻示意。西侧旅馆按照片和轮廓估计。',['站房实景','https://s.visitbeijing.com.cn/gallery/27304'],['站史','https://www.dswxyjy.org.cn/n1/2025/1201/c244516-40615190.html'],['旅馆参考','https://hk.trip.com/hotels/beijing-hotel-detail-3182529/sheng-qi-hotel/']],
  qeExpo:['北京市规划展览馆。临街玻璃、石材翼楼、主楼屋顶按公开照片和两季影像分开。玻璃分格、层高和背面设备待复核。',['展览馆资料','https://baike.baidu.com/item/%E5%8C%97%E4%BA%AC%E5%B8%82%E8%A7%84%E5%88%92%E5%B1%95%E8%A7%88%E9%A6%86/6797042']],
  qmCourt00:['前门西大街两侧按冬夏屋面、院墙和支巷的交接重建。树下绿化及院地单列，门窗与坡度含推定。',['街区资料','http://m.cyol.com/gb/articles/2023-12/27/content_dqONnoh07L.html']],
  qeCourt00:['前门东侧按街坊逐段核对，车道、树地和停车处单列。同地图编号的六段低屋保留分离的瓦顶。侧街门窗、附屋和檐高仍为近似。',['前门街景','https://xinwen.bjd.com.cn/content/s6757f7a6d5deebfff5b357d8.html']],
  jiAnRightCorner:['吉安所右巷与景山后街转角。1337 分四翼和短檐，1351、1353 分开转折。树下附屋、院墙和檐高仍需核实。',['吉安所右巷 · 参考 1','https://baike.sogou.com/m/v10984939.htm'],['吉安所右巷 · 参考 2','https://www.thepaper.cn/newsDetail_forward_7931350']],
  jiAnLeftNorth:['吉安所左巷北段。516、1370 沿斜向院墙分翼。门窗朝向、后院低棚和灰墙高度估算。',['吉安所左巷北段 · 参考 1','https://www.toutiao.com/w/1821825137588416/'],['吉安所左巷北段 · 参考 2','https://m.thepaper.cn/rss_newsDetail_7931350']],
  naFuLaneNorth:['纳福胡同南口与大学夹道北段。524、530、550、551 暂按窄棚。院墙、树位与铺地估算。',['纳福胡同南口 · 参考 1','https://www.toutiao.com/w/1818552848531456/'],['纳福胡同南口 · 参考 2','https://www.sina.cn/news/detail/4702477515755092.html']],
  songNorthRoof:['嵩祝院北巷西段。130、133 按转折分翼，453 与窄巷分开。院内附屋、层高和背街立面估算。',['嵩祝院北巷西段 · 参考 1','https://www.sina.cn/news/detail/4702477515755092.html'],['嵩祝院北巷西段 · 参考 2','https://www.thepaper.cn/newsDetail_forward_7931350']],
  sanYanWestNorth:['三眼井胡同西口。1410 为狭长墙段，1585 分低屋与后棚。依街景补门扇、胡同牌和格窗，门位估算。',['三眼井胡同西口 · 参考 1','https://www.meipian.cn/5i6us2gw'],['三眼井胡同西口 · 参考 2','https://shitoyaka.net/archives/6700'],['三眼井胡同西口 · 参考 3','https://m.ctrip.com/webapp/you/community/detail?articleId=253182840']],
  sanYanMidWest:['三眼井胡同中段。1297、1301 避开穿院小路。门窗、空调、树下低屋和门位为街景推算。',['三眼井胡同中段 · 参考 1','https://www.sina.cn/news/detail/5258869647345497.html'],['三眼井胡同中段 · 参考 2','https://shitoyaka.net/archives/6700'],['三眼井胡同中段 · 参考 3','https://www.sohu.com/a/421281387_117159']],
  sanYanEastWest:['三眼井胡同东段。1271 为折角双翼，1221 暂按窄棚。屋面、门位与树冠下附屋估算。',['三眼井胡同东段 · 参考 1','https://www.sina.cn/news/detail/4824854983608923.html'],['三眼井胡同东段 · 参考 2','https://www.toutiao.com/w/1841648131686408/'],['三眼井胡同东段 · 参考 3','https://item.btime.com/467juhs2usg9k5q1kj39s5mdqc5']],
  jingShanShopNorth:['景山东街东侧。1949 按夏季停车带处理。灰墙、格窗、帘篷和摊头取邻近街景样式，逐铺位置、经营品类与招牌未经实测，未标店名。',['景山东街沿街铺面 · 参考 1','https://www.baike.com/wiki/%E6%B2%99%E6%BB%A9%E5%90%8E%E8%A1%97'],['景山东街沿街铺面 · 参考 2','https://finance.sina.com.cn/jjxw/2022-04-27/doc-imcwiwst4310476.shtml'],['景山东街沿街铺面 · 参考 3','https://www.sohu.com/a/210848019_100069664']],
  jingShanRowNorth:['景山东街内院。1945 为低屋顶，1946 暂按两层，1947 按车位和树冠处理。2028 按南北向楼体收窄，附屋与层高估算。',['景山东街内院 · 参考 1','http://www.thepaper.cn/newsDetail_forward_8149326'],['景山东街内院 · 参考 2','https://finance.sina.com.cn/jjxw/2022-04-27/doc-imcwiwst4310476.shtml']],
  universityLaneNorth:['北大二院旧址。旧平面图定位 2005 数学楼，依实拍刻画四面双层各九拱、红栏、灰砖柱、台阶与瓦面。楼梯方位、背墙、烟囱和屋脊高度估算。1941 分翼，2009 暂按树下绿地，2030 为低棚。',['大学夹道与院落 · 参考 1','http://www.douban.com/note/664099704/?type=collect'],['大学夹道与院落 · 参考 2','https://m.dianping.com/ugcdetail/386395785?sceneType=0&amp;bizType=29&amp;msource=baiduappugc'],['大学夹道与院落 · 参考 3','http://www.sohu.com/a/474479640_121106842']],
  gaoFangNorthWest:['东高房胡同北侧。1188 和 1192 拆分转折，1200 靠路收窄。院墙、门窗和楼层估算。',['东高房胡同 · 参考 1','https://www.thepaper.cn/newsDetail_forward_8058438'],['东高房胡同 · 参考 2','https://www.toutiao.com/article/7685004753557815835'],['东高房胡同 · 参考 3','https://www.thepaper.cn/newsdetail_forward_8058438']],
  gaoFangSouthWest:['东高房胡同南院。1916 分翼，1913 贴大学夹道退让。胡同牌和电表箱参照街景，门位及低棚估算。',['东高房南院 · 参考 1','http://news.lianjia.com/bj/xiaoqu/1111027376879.html'],['东高房南院 · 参考 2','https://www.sina.cn/news/detail/4645878340781766.html'],['东高房南院 · 参考 3','https://m.xflapp.com/xiaoqu/bj-6584043683413229832.html']],
  shaTanWestNorth:['沙滩后街西段与西老胡同。1321、1322 依转角分翼，1318 暂按低棚。临街格窗、遮阳篷和门位为邻近样式。',['沙滩后街西段与西老胡同 · 参考 1','http://www.thepaper.cn/newsDetail_forward_8149326'],['沙滩后街西段与西老胡同 · 参考 2','https://travel.sohu.com/a/703634694_121124760'],['沙滩后街西段与西老胡同 · 参考 3','https://www.baike.com/wiki/%E6%B2%99%E6%BB%A9%E5%90%8E%E8%A1%97']],
  zhongLaoEastCourt:['中老胡同东侧。1580、1829、1834、1932 分翼。1587 参考屋面深色矩形与浅色围边，内部结构、层高及屋面设备为估算。',['中老胡同东侧 · 参考 1','http://dy.163.com/v2/article/detail/E4982CDM0525BLC4.html'],['中老胡同东侧 · 参考 2','https://finance.sina.com.cn/jjxw/2022-04-27/doc-imcwiwst4310476.shtml'],['中老胡同东侧 · 参考 3','https://blog.zhouxing8.org/?p=1658']],
  jingShouHall:['寿皇殿九间重檐庑殿。分开绘制大殿、月台、两座三间山殿。两季影像用于确定落位和屋面层次，殿身高度按公开照片比例推定。',osm('正殿和两翼',26390117),photo(200420960,'正殿与月台'),photo(200420958,'檐下梁架'),wiki('景山公园')],
  jingShouDoor:['按正面实拍分开退后门扇、金饰、隔心、朱柱、额枋和上下檐斗拱。琉璃瓦、彩画、竖匾和满文笔画为近似表现，未复刻原件。',photo(200420958,'门扇与彩画'),photo(184847981,'匾额与檐口')],
  jingShouTerrace:['正殿前出月台和石栏。正面中央置御路和两座铜炉，三向十二级石阶。石栏、铜器、踏步雕刻为估算。',photo(200420960,'正面阶陛与铜炉'),wiki('景山公园')],
  jingShouGate:['寿皇门采用五间单檐歇山、三门道、两侧开廊。八级踏步与御路。照片用于核对斗拱下的竖匾、天花和板门，背侧门扇和戟架数量有推定。',osm('寿皇门',26390116),photo(200420060,'门前全景'),photo(184847999,'寿皇门匾额与天花'),wiki('景山公园')],
  jingShouStele:['东西两座碑亭，按八角石台、双层攒尖、宝顶、门扇和前台阶重建。廊深、柱位和碑石高度依照片估算。',osm('西碑亭',727012759),osm('东碑亭',654420560),photo(200420063,'碑亭实景')],
  jingShouWing:['两座五间配殿分别采用独立屋面、通长正脊和悬山出檐，神库与内院间留夹道。翼墙和背立面以影像和形制资料推定。',osm('西配殿',26390119),osm('东配殿',26390118),wiki('景山公园')],
  jingShouYard:['井亭、宰牲亭和南侧神库。按四面六米余柱距、低石栏和两季影像中的方形瓦顶重建。树下位置、亭内构件及各面细节有推定。',osm('井亭',727012760),osm('宰牲亭',654420570),wiki('景山公园')],
  jingShouEntry:['寿皇殿宫门。三道贯通拱券，中间画朱红门钉板门，门前两座石狮。屋脊、墙体比例与琉璃门罩参照实拍。狮身雕刻和背侧仍为近似。',photo(200420058,'宫门正面'),wiki('景山公园')],
  jingShouFang:['宫门外东、西、南三座四柱九楼牌坊。结合地图、两季影像补东坊。斜撑现状在文字资料与照片间有差异，此处按公开照片表现。坊额采用标准字，构件与彩画有推定。',osm('南牌坊',584628614),photo(200420056,'牌坊立面与戗柱'),wiki('景山公园')],
  shaRearTriple:['三片独立源面共用同一条地图记录。按两季屋脊和庭院间隙分开建模，共用一处俯视机位复核，屋檐高度及背侧门窗仍有推定。',osm('共同参照',1548591307)],
  wfChangAn:['长安俱乐部按临街照片分开玻璃窗、石材外框、上层窗列和山花。原高度样点与照片比例有冲突，山尖暂估约 40 米。',commons('长安俱乐部','长安俱乐部.jpg')],
  wfImmigration:['东长安街六号。参考带日期的正面实景核对石材条带、门口和雨篷。背街翼楼与树下构件为推估。',commons('沿街立面 · 2025 年','National_Immigration_Administration_at_6_E_Chang%27an_Ave_(20250519184017).jpg'),commons('入口','Entrance_of_PRC_National_Immigration_Administration.jpg')],
  wfChangAnBlue:['台基厂大街西侧。依据两期正射区分蓝瓦前后两翼，历史立面和房屋高度尚需核对。',osm('院内轮廓',477551722),osm('临街位置',477551720)],
  wfCommerce:['商务部临街主体。按照片区分三段檐口高差与基座，主楼约 32 米、两翼约 27 米。侧面开间和楼顶设备按影像估计。',commons('街面 · 2021 年','Ministry_of_Commerce_of_China_(20210527180200).jpg'),commons('主楼立面','Ministry_of_Commerce_of_the_People%27s_Republic_of_China.jpg'),osm('建筑轮廓',33459080)],
  wfShuaiSouth:['南口袋胡同与东单三条一带。高楼阴影下按两季屋脊拆分街坊低房，原始高度可能受邻近高层影响。附房立面与天井尚需地面核实。',osm('街坊轮廓',297690068),osm('瓦房',258088910),osm('相邻屋面',258088865)],
  zhengYiNorthWest:['正义路北段。149、164 暂按分翼体量，东北灰瓦群按影像还原。林下和短小线状面无清晰屋盖，保留树冠与地面。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.toutiao.com/article/7656358375194493459'],['建筑资料 · 2','https://hotels.ctrip.com/hotels/detail/?hotelId=469544&isFull=T&v2_mod=60&v2_version=E'],['地面参考 · 3','http://www1.biketo.com/tour/40944.html']],
  oldEmbassyHall:['日本使馆旧址与街区。日本使馆旧址 172 据公开照片与正射图重建红砖券窗楼群，照片所在建筑和后立面仍待核。189、190 园地，193 留出西院。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.huitu.com/photo/show/20200517/063220310020.html'],['建筑资料 · 2','https://www.toutiao.com/article/7671460783108227638'],['地面参考 · 3','https://m.163.com/dy/article/FS2C59EO0523D4DA.html'],['资料 · 4','https://www.360doc.cn/article/80048972_1067608376.html'],['补充资料 · 5','https://news.qq.com/rain/a/20200922A08GD800']],
  ruianHotelNorth:['瑞安宾馆与周边楼群。瑞安宾馆 155 立面参考公开街照，152 按可见外轮廓及庭院开口估算，层高与开间待核。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://hotels.ctrip.com/hotels/detail/?hotelId=469544&v2_mod=24&v2_version=E'],['建筑资料 · 2','https://www.toutiao.com/article/7656358375194493459'],['地面参考 · 3','https://hotels.ctrip.com/hotels/469544.html'],['资料 · 4','https://hotels.ctrip.com/hotels/detail/?hotelId=469544&isFull=T&v2_mod=60&v2_version=E']],
  jiaoWestHall:['东交民巷西段。东交民巷林带上短窄面暂按非楼体，233 多翼围合，中庭轮廓待核。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.toutiao.com/article/7591762129292657190'],['建筑资料 · 2','http://www1.biketo.com/tour/40944.html'],['地面参考 · 3','https://k.sina.cn/article_1929316261_72ff07a500100g8z4.html?from=travel'],['资料 · 4','https://k.sina.com.cn/article_6388604592_17cca5eb002700k5uj.html']],
  jiaoEastNorth:['东交民巷东段与正金银行旧址。正金银行旧址 222 仿照公开照片做红砖石券、条带装饰及西南角穹顶。东背面和进深待核。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://view.inews.qq.com/k/20230816A06U1J00?scene=wap&no-redirect=1'],['建筑资料 · 2','https://www.sohu.com/a/501458648_121106842'],['地面参考 · 3','https://s.visitbeijing.com.cn/gallery/22939'],['资料 · 4','https://www.sohu.com/a/203101203_786454'],['补充资料 · 5','https://www.so.com/link?m=e0t5AYtOKACHtvVhyNZYVbrO7FL9VBSFllzUHj8cvdU2l4WE98Lz9Omp7xPv0si3ByJ6Oru4cUx2k%2FeQ14e5%2Fc9x%2FVACcmQ5ing8XA2msByB9xMd6Ng0LORWzcfGcYVYWEuVXANubFA5wBRQxw%2B8H7GacVcoSX5ZBVP3ZootfyF4jDNFAkGqTlukdzdKO2FfJWWBZxN%2BNTXuElQDyuPCxJU%2FPswk%3D'],['图录 · 6','https://www.douyin.com/video/7562703178266070330']],
  jiaoSouthWest:['东交民巷南侧楼群。东交民巷南段按两季卫星图留出院落和停车空间，层高、背立面、种植及设备估算。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.toutiao.com/article/7591762129292657190'],['建筑资料 · 2','https://k.sina.cn/article_1929316261_72ff07a500100g8z4.html?from=travel'],['地面参考 · 3','https://k.sina.com.cn/article_6388604592_17cca5eb002700k5uj.html'],['资料 · 4','https://www.douyin.com/video/7562703178266070330']],
  zhiZhuCourtHall:['智珠寺与东景缘。智珠寺 1145 为整院复合面，按两季影像拆分殿宇、院墙、东院水池。934、443 亦为围院，壁画、门额及未开放面未实测。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.sina.cn/news/detail/4756284316325171.html'],['建筑资料 · 2','https://yoopay.cn/event/161026guitarduoconcert'],['地面参考 · 3','https://baike.baidu.com/item/%E6%99%BA%E7%8F%A0%E5%AF%BA/6206014?fromModule=lemma_inlink'],['资料 · 4','https://news.bjd.com.cn/2021/11/10/213629.shtml'],['补充资料 · 5','https://www.sina.cn/news/detail/5083486714858172.html'],['图录 · 6','http://dy.163.com/v2/article/detail/EITRT6EH0511DFFC.html']],
  songZhuCourtNorth:['嵩祝院与三眼井。西院灰瓦与河沿东侧板楼，936 层数及顶台设备待核。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://finance.sina.com.cn/jjxw/2022-04-27/doc-imcwiwst4310476.shtml'],['建筑资料 · 2','http://www.thepaper.cn/newsDetail_forward_8149326'],['地面参考 · 3','https://m.lianjia.com/news/bj/xiaoqu/1111027379571.html']],
  shaRearRowNorth:['沙滩后街与北排楼群。1116、1127、1156、1858 分翼，1131 狭长墙。红灰瓦色和设备高度估算。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.toutiao.com/w/1727194914340864/'],['建筑资料 · 2','http://dy.163.com/article/GJI7TKTE0548ATZ2.html'],['地面参考 · 3','https://m.lianjia.com/news/bj/xiaoqu/1111027379571.html']],
  pkuRedHall:['北大红楼与五四大街。北大红楼 1231 按实拍做灰石首层、红砖窗间墙、立柱与阳台，门廊尺寸、背立面与层高待核。1839 留出西侧天井。院内附屋、门窗和层高含推算。',['街区影像 · 1','http://www.visitbeijing.com.cn/a1/a-XCXP799353A93BBEE7790B'],['建筑资料 · 2','https://www.163.com/dy/article/DQMP36NT0525BLC4.html'],['地面参考 · 3','https://www.sohu.com/a/474517782_121106842'],['资料 · 4','https://www.toutiao.com/w/1727194914340864/'],['补充资料 · 5','https://zhuanlan.zhihu.com/p/401346174'],['图录 · 6','https://m.hswh.org.cn/wzzx/gmdb/2016-05-27/38023.html']],
  jingEastCourtNorth:['景山东街东侧胡同。1833 转角按底图，屋顶与插建低屋按冬季影像，院墙、门洞与树木估算。院内附屋、门窗和层高含推算。',['街区影像 · 1','http://dy.163.com/v2/article/detail/E4982CDM0525BLC4.html'],['建筑资料 · 2','https://finance.sina.com.cn/jjxw/2022-04-27/doc-imcwiwst4310476.shtml'],['地面参考 · 3','https://www.douyin.com/video/7631193438248038246'],['资料 · 4','https://fangchan.toutiao.com/xiaoqu/bj-6580943782122881288.html']],
  beiHeClassNorth:['北河沿东侧校园与礼堂。礼堂、教学楼分翼。939、1134 暂按低矮走廊，门廊和层高估算。院内附屋、门窗和层高含推算。',['街区影像 · 1','http://dy.163.com/article/GJI7TKTE0548ATZ2.html'],['建筑资料 · 2','https://www.douyin.com/video/7631193438248038246'],['地面参考 · 3','http://dy.163.com/v2/article/detail/E4982CDM0525BLC4.html']],
  artTheatreNorth:['美术馆后街与77剧场。77 剧场锈色立面和宾馆竖向遮阳据照片，982、984、1030 停车与场地按地面，设备及门牌尺度待核。院内附屋、门窗和层高含推算。',['街区影像 · 1','http://www.sohu.com/a/452827569_309168'],['建筑资料 · 2','https://www.visitbeijing.com.cn/article/47Qkl0ijyDw'],['地面参考 · 3','https://www.naddc.com.cn/anhui/article/365454.html'],['资料 · 4','http://www.sydcch.com/chanyedichan/chengshigengxin/2023/0707/9365.html'],['补充资料 · 5','http://nerago.com/newinfo_2256_70101388.html'],['图录 · 6','https://www.toutiao.com/w/1860639798880330/'],['图录 · 7','https://www.tripadvisor.cn/Hotel_Review-g294212-d447367-m13416.html']],
  artBackLaneWest:['美术馆后街南段。灰瓦胡同群含 1053 多翼楼，1023 与附屋分界待核。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.naddc.com.cn/anhui/article/365454.html'],['建筑资料 · 2','https://www.douyin.com/video/7642914565685192101'],['地面参考 · 3','https://m.lianjia.com/news/bj/xiaoqu/1111027379571.html']],
  artWestYardNorth:['美术馆西侧胡同。1089 冬夏均为高树，暂按植被。1096 缺口较大，按低屋处理。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://m.weelv.com/qa/10769/122226.html'],['建筑资料 · 2','https://www.douyin.com/video/7631193438248038246'],['地面参考 · 3','https://fangchan.toutiao.com/xiaoqu/bj-6580943782122881288.html']],
  artMuseumHall:['中国美术馆。中国美术馆 1069 按平面开间、北侧弧厅、公开实拍门廊及层叠黄瓦顶。檐口、牌匾、侧翼材质与檐高估算。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.topnews.cn/news/145ED1E149B04572'],['建筑资料 · 2','https://travelnews.qunar.com/ugc/beijing-free-museum'],['地面参考 · 3','http://www.thepaper.cn/newsDetail_forward_4384028'],['资料 · 4','https://m.ctrip.com/webapp/you/community/detail?articleId=326767589'],['补充资料 · 5','https://www.nipic.com/show/4814940.html'],['图录 · 6','https://tw.trip.com/moments/detail/beijing-1-143100470/'],['图录 · 7','https://www.culturedc.cn/venue-detail.html?resId=20426']],
  jingXiMen:['景山西门。屋面方向、门楼进深和垣墙转折对照地图与两季正射。朱门和灰砖参照检票口近照。上部彩画、出檐、开间与高度按同园门制推估。',osm('西门',26390246),photo(85698220,'西门检票处'),photo(182362921,'西门外 · Mapillary')],
  jingXiReader:['依据 2020 年检票处近照绘制蓝色读卡机、木窗、灰砖墙裙与开放门道。设备、显示内容和门内布置为历史参考，现状尚需核对。',photo(85698220,'西门检票处'),osm('西门',26390246)],
  jingXiLodge:['景山西街三翼院。原始高度 21.2 米，临街序列与两季影像均未见相符的高大立面。按三段低矮屋面和院心凹口重建，檐高、内院门窗与灰墙颜色仍须核实。',osm('三翼院',478118221),photo(153562752,'西街红墙'),photo(182362956,'西街地面轮廓'),photo(182362965,'过街线与墙体')],
  jingXiRow:['南侧四排房分别保留屋脊、出檐和檐间空隙，夹道东侧是园墙。依据屋顶影像区别四段进深，实际门窗和院内树木有推定。',osm('第一排',478118216),osm('第二排',478118217),osm('第三排',478118218),osm('第四排',478118219),photo(182362945,'沿街 · Mapillary')],
  jingXiWalk:['西门北侧树下低棚和横墙。棚顶部分可见，遮蔽处按影像范围试建，门窗、檐口、林下路径仍需核实。',photo(182362921,'西门外道路')],
  nmMain:['中国国家博物馆。对照实景和两季屋面，核对入口石梁透孔、国徽与红旗、两侧石塔的中英文馆名和东翼天窗。两侧下沉入口只表现地面围边，设备和女儿墙高度待核。',['中国国家博物馆','https://www.chnmuseum.cn/fw/zxhd/'],['立面参照','https://zhuanlan.zhihu.com/p/574734352']],
  nmForecourt:['广场东侧路。小型轻棚以道路边缘落点为准。'],
  nmMonument:['人民英雄纪念碑。碑高 37.94 米。南北题字采用标准字体，基座人物浮雕为轮廓示意，原碑书法与逐幅雕刻尚未还原。',['碑身比例','https://www.huitu.com/photo/show/20171105/173849790050.html']],
  nmMemorial:['毛主席纪念堂。44 根方柱、两层挑檐和格窗按实景。檐饰、门扇、题字细节近似。',['建筑资料','https://zh.wikipedia.org/zh-cn/%E6%AF%9B%E4%B8%BB%E5%B8%AD%E7%BA%AA%E5%BF%B5%E5%A0%82']],
  nmForecourtS:['纪念堂前后园地。连续绿篱、林带及铺地，未按原始面拉伸。附属雕塑仍为示意。',['建筑资料','https://zh.wikipedia.org/zh-cn/%E6%AF%9B%E4%B8%BB%E5%B8%AD%E7%BA%AA%E5%BF%B5%E5%A0%82']],
  nmPost:['天安门邮政所与西口。邮政所为西口角楼，屋面与小棚据正射，主入口雨篷颜色和开间推定。'],
  nmBlock:['东交民巷西段。浅色围院及南侧红瓦折楼，部分坡高按阴影估计。',['北京旅游网','https://s.visitbeijing.com.cn/gallery/8885']],
  nmPale:['东交民巷西南院落。807 轮廓进入相邻格，保留原始折角。815 为中国通广投资有限公司。'],
  nmTower:['东交民巷中段。881 按折角保留两个内院，树下附房低层。'],
  nmStreet:['东交民巷北侧楼群。873 立面细小凸窗、深色坡顶和侧翼。老照片不足，檐部与烟囱为推定。',['北京旅游网','https://s.visitbeijing.com.cn/gallery/8885']],
  nmBrick:['东交民巷红瓦院落。冬夏航空影像对齐屋脊，沿街红瓦与浅色墙，窗型和拱券间距待校。',['北京旅游网','https://s.visitbeijing.com.cn/gallery/8885']],
  nmCourt:['东交民巷南侧院落。保留折院与灰绿坡顶，侧院受树冠遮挡。'],
  ghSquare:['人民大会堂。按平面轮廓保留主体凹角、天井与台阶。东门柱脚、柱头和高窗分层表现，西门及侧门开间为推定。',['建筑资料','https://xinwen.bjd.com.cn/content/s5f800866e4b03c6143b020e8.html'],['立面参考','https://www.sohu.com/a/660125820_121320196']],
  ghGarden:['东门南侧花园。4、206 为花坛，跨季一致。浅色顶棚的落柱位置推定。'],
  ghLawn:['西北院。14 为折角楼，其余小件受树荫影响，作低楼与轻棚，952 可能是围墙阴影。'],
  ghEdge:['西门与西侧路。浅顶低亭，树木遮挡下的柱网推定。'],
  ghSouthWest:['西南门内院。折角楼、横楼独立，按北侧阴影分层。'],
  ghLamp:['广场西侧路。保留沿路附属设施和贯通的车行道。棚顶宽度和落柱位置依据正射影像推定。'],
  ghRoad:['西交民巷西端。97 落在大剧院东南采光设施范围，合并为低格栅。胡同小院单层开间推测。'],
  ghCourt:['西交民巷西段折院。107 保持开口。部分矮棚、退台和小型附属楼可辨度较低。'],
  ghSide:['人民大会堂宾馆。斜向入口、窗墙、雨篷按照片复原，内院依据正射影像勾画，窗格和屋顶设备仍有推定。',['宾馆立面','https://zh.wikipedia.org/zh-cn/%E4%BA%BA%E6%B0%91%E5%A4%A7%E4%BC%9A%E5%A0%82%E5%AE%BE%E9%A6%86']],
  ghBank:['中国钱币博物馆一带。241 门廊参照实景，240 两侧白色屋脊、242 锯齿状退台。树冠下小构件、柱廊与屋顶内部形制待校。',['街面参考','https://www.sohu.com/a/723584609_428863'],['周边实景','https://lyzz.visitbeijing.com.cn/news/detail?id=24884']],
  ghPath:['纪念堂西侧绿地。217 和 231 处于连续树荫，暂作绿地。243 为路缘小棚。'],
  stgDome:['现有国家大剧院钛金属壳体与水池，新增南侧广场、采光带和园路。水下空间仅表现外部可见部分。',['剧院介绍','https://s.visitbeijing.com.cn/attraction/101362'],['文化部门图文','https://www.mct.gov.cn/whzx/tpxw/200706/t20070622_828452.htm']],
  stgPlaza:['对照两季影像复查圆形采光顶和下沉空间边界，铺地、林荫道、采光带均不作为独立楼体。',['国家大剧院','https://s.visitbeijing.com.cn/attraction/101362']],
  stgCourt:['红瓦院与操场。核对球场轮廓与铺地、绿化及临街附房，树下轮廓和附房檐高按冬夏影像估算。',['街区资料','https://zh.wikipedia.org/wiki/东绒线胡同']],
  stgRotunda:['东绒线胡同七十八号的圆鼓和错层两翼按轮廓复核。未见同角度街面实拍，窗列参照同街段估计。',['街区资料','https://xinwen.bjd.com.cn/content/s6a4b177ae4b03fa51a80f0ee.html'],['东绒线胡同','https://zh.wikipedia.org/wiki/东绒线胡同']],
  stgLane12:['东绒线胡同一带按冬夏屋面、建筑轮廓和街区资料区分瓦房、附屋与较高街角楼房。树下院墙、门窗与檐高缺少逐栋近照。',['街巷资料','https://xinwen.bjd.com.cn/content/s6a4b177ae4b03fa51a80f0ee.html'],['东绒线胡同','https://zh.wikipedia.org/wiki/东绒线胡同'],['街区参考','https://www.sohu.com/a/773710621_121124760']],
  wfWangfu77:['王府 77 在地图中只标为商业用地。按街面照片复核三段开间、黑色挑檐与石材立面，依据两季影像补双中庭和屋面机房。西翼高度样点约 23 米，街侧高度与背街窗列仍有估计。',['临街实拍 · 2021 年','https://commons.wikimedia.org/wiki/File:77_Wangfujing_St_(20210601100156).jpg'],osm('商业用地轮廓',636389190)],
  duanKuNorth:['缎库胡同南侧。灰瓦和少量平屋按冬夏遥感影像，层高、门牌及门窗细节未实测。',['街区影像 · 1','https://api.linyouquan.net/v1/threads/68f2ffa8778f6064f54f2622?site_id=null'],['建筑资料 · 2','https://cj.sina.com.cn/articles/view/5013026954/p12accb88a00100pk7j?finpagefr=p_104'],['地面参考 · 3','https://www.sina.cn/news/detail/5280290006372368.html']],
  archiveYardCourt:['皇史宬院落与配殿。主殿单独记录。外院墙内保留院心。按实景区分灰砖隔墙、两座三拱券门和双檐碑亭，西墙临南池子街门有皇史宬匾。南院进深及墙高估算。院内附屋、门窗和层高含推算。',['街区影像 · 1','http://www.sohu.com/na/415591188_120073393'],['建筑资料 · 2','http://news.e23.cn/wanxiang/2020-05-08/2020050800759.html'],['地面参考 · 3','http://finance.sina.com.cn/wm/2021-10-14/doc-iktzscyx9639877.shtml'],['资料 · 4','https://xiaokang.bjd.com.cn/content/article/161960.html'],['补充资料 · 5','https://s.visitbeijing.com.cn/gallery/13528']],
  riverNorthNorth:['南河沿大街西院。#307、308、327 按轮廓拆翼；屋顶设备与灰瓦、米色外墙待核。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://web.toutiao.com/w/1878432767336643'],['建筑资料 · 2','https://www.sina.cn/news/detail/5280290006372368.html'],['地面参考 · 3','https://www.sina.cn/news/detail/5280290006372368.html']],
  nanWanWestNorth:['南湾子胡同西段。#1025 两季树冠，无可靠屋顶，暂按绿地。#1029 灰瓦低屋，树下进深待核。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://k.sina.com.cn/article_6403491974_17dad8886001004e3h.html'],['建筑资料 · 2','https://www.meipian.cn/57obx2si'],['地面参考 · 3','https://ishare.ifeng.com/c/s/v002H2zloQ--xTdGN-_f0uyU4i88LaNRoVjgHSQXItuqUdXHw__'],['资料 · 4','https://k.sina.cn/article_6403491974_17dad8886001004e3h.html']],
  nanWanEastNorth:['南湾子胡同东段。#1013、1014 按正射及金黄瓦顶围合留出内院，门窗、开间和植树为推定。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://ishare.ifeng.com/c/s/v002H2zloQ--xTdGN-_f0uyU4i88LaNRoVjgHSQXItuqUdXHw__'],['建筑资料 · 2','https://web.toutiao.com/w/1878432767336643'],['地面参考 · 3','https://www.sina.cn/news/detail/5278850189886622.html'],['资料 · 4','https://www.meipian.cn/57obx2si']],
  chenGuangNorth:['晨光街与东长安街北侧。#0、1030 作为东长安街红墙；#301 地面停车，#306 分段沿街楼；晨光街立面及设备未实测。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://m.thepaper.cn/newsDetail_forward_10762490'],['建筑资料 · 2','https://baijiahao.baidu.com/s?id=1585723595062872218&wfr=spider&for=pc'],['地面参考 · 3','https://www.wingontravel.com/hotel/detail?HotelID=429158&CheckInDate=2026-08-31&CheckOutDate=2026-09-01&Person=1&Room=1&Ages=&from=list']],
  eastChangHallWest:['东长安街南侧办公楼。#655、882 为按公开照片近似的街面建筑，层数、窗列、台阶和屋顶装置为估算。#893 叠道路，#1031、870–872、874–877 影像上未识别到清晰独立屋盖，暂保留道路与花园。院内附屋、门窗和层高含推算。',['街区影像 · 1','http://www.zhongkemeiji.com/h-nd-3277.html'],['建筑资料 · 2','https://www.meipian.cn/5d1ijqsf'],['地面参考 · 3','https://www.drft.com.cn/ywbk/yswhyggjz/gjfjz/art/2026/art_4e04ec8379004ddfb5afc4cd56f35982.html'],['资料 · 4','https://www.chinanews.com.cn/china?idt=54513']],
  wfCourtsNorth:['嘉德艺术中心以西院落。沿胡同的坡顶、树下通道和背侧院墙据冬夏影像推定，院内门窗缺少近照。',['胡同实景参考','https://commons.wikimedia.org/wiki/File:Old_districts_%27hutong%27_in_Beijing.jpg'],osm('巷内院落',369487967),osm('院落北侧',369487968)],
  wfCourtsCASS:['院内相连的楼翼按两季影像的屋顶位移暂估为五层和四层。原面 246、252 记作一层，实际高度仍待核实。',osm('楼翼位置',636389156),osm('院内轮廓',636389181),osm('相邻屋顶',636389189)],
  wfCourtsRoof:['小院中两处低屋的原始候选高度超过 23 米，可能受邻近高楼影响。按独立屋面试建两层，须再核对楼高。',osm('院落参考',369487967)],
  wfDuofu:['据原冶金工业部旧址临街实拍对照大门、侧楼和主楼门廊。开间、院内屋面及后立面据地图与两期影像推定。',commons('旧址 · 2023 年','Site_of_the_former_Ministry_of_Metallurgical_Industry_(20230605184815).jpg'),commons('旧址 · 2021 年','Site_of_the_former_Ministry_of_Metallurgical_Industry_(20210414134044).jpg'),osm('主楼',476128587)],
  wfDuofuVocational:['按东城职大实景照片、屋顶线与地图拆开校区门楼和后院建筑。隐蔽窗洞及高度有估算。',commons('美术馆校区','Dongcheng_Vocational_University,_Meishuguan_campus_(20230318142218).jpg'),osm('北楼',476128579)],
  wfDuofuMedicine:['依据医学会场地照片核对侧门与围墙开口。门内细节有推算。',commons('中华医学会','Chinese_Medical_Association_headquarters_(20261110165854).jpg'),osm('侧门位置',476128576)],
  wfDuofuCourts:['结合街景与俯视影像区分院内楼、红顶住宅、东四西大街公交站棚和墙体。沿街檐口、空调与窗距含估计。',commons('街面与公交站','Dongsi_West_Street_from_Meishuguan-Dong_Bus_Stop_(west).jpg'),osm('多福巷住宅',476128588),osm('南侧院楼',369487975)],
  bhWhite:['白塔与善因殿。塔高 35.9 米。龛饰、尖拱细部与基座高度估计。',['北海图录 · 1','https://zh.wikipedia.org/wiki/北海公园'],['北海图录 · 2','https://lyzz.visitbeijing.com.cn/news/detail?id=7294'],['北海图录 · 3','https://zhuanlan.zhihu.com/p/381626037'],osm('善因殿',1021040719),osm('白塔',561193504)],
  bhPuAn:['永安寺中院。檐口开间与楼梯高度估计。',['北海图录 · 1','https://zh.wikipedia.org/wiki/北海公园'],['北海图录 · 4','https://www.huitu.com/newmedia/detail/20170828/175342894900.html'],osm('普安殿',478118172),osm('圣果殿',478118170),osm('宗镜殿',478118171)],
  bhFaLun:['法轮殿及两侧山道。706 是带石栏的狭长平台，树下小亭位置与高差估计。',['北海图录 · 1','https://zh.wikipedia.org/wiki/北海公园'],['北海图录 · 4','https://www.huitu.com/newmedia/detail/20170828/175342894900.html'],osm('引胜亭',1021040711),osm('涤蔼亭',1021040710),osm('法轮殿',561193502)],
  bhWestCourt:['悦心殿与庆霄楼。场地同高，隐蔽外墙、窗格、台基地形推定。',['北海图录 · 5','https://www.slyar.com/blog/beijing-beihai-park.html'],osm('庆霄楼',262853255),osm('悦心殿',478118173),osm('静憩轩',478118167)],
  bhWestCove:['琼华岛西坡。据冬夏屋面配色，树木遮蔽较多。据地图与两期遥感比对。',osm('琼华岛西坡',727014850),osm('琼华岛西坡',727014852),osm('琼华岛西坡',478118174)],
  bhYueGu:['阅古楼。弧廊按外轮廓与照片重建，内廊栏杆简化。',['北海图录 · 6','https://s.visitbeijing.com.cn/gallery/21720'],['北海图录 · 7','https://www.maoyouhe.com/archives/91496']],
  bhNorthPath:['北坡林下。场地和阶梯高差估计。据地图与两期遥感比对。',osm('北坡林下',478550149),osm('北坡林下',1021040702)],
  bhYiLan:['漪澜堂与双层游廊。152 是临水码头。回廊转角和分间按屋面折线与照片估计。',['北海图录 · 8','https://s.visitbeijing.com.cn/attraction/120907'],['北海图录 · 9','https://s.visitbeijing.com.cn/index.php/gallery/15160'],osm('漪澜堂与双层游廊',478121927)],
  bhEastCourt:['琼华岛东坡。有明显树冠遮挡，体量与坡度待实测。据地图与两期遥感比对。',osm('琼华岛东坡',478118211),osm('琼华岛东坡',478118210),osm('琼华岛东坡',1021040715)],
  bhEastShore:['陟山桥东北。树林间小屋，屋檐、门窗估计。据地图与两期遥感比对。',wiki('北海公园')],
  bhWestBank:['北海西岸。依据两季正射，柱距和高度估计。据地图与两期遥感比对。',osm('北海西岸',654509913),osm('北海西岸',654509914)],
  bhWestGarden:['西岸折楼。按凹进处拆分，屋面设施估计。据地图与两期遥感比对。',osm('西岸折楼',654509911)],
  shaLaneCorner:['五四大街与沙滩南巷。按两季影像和街巷照片对照转角、沿街大楼和后排灰瓦屋。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.toutiao.com/w/1773581356420096/'],['建筑资料 · 2','https://m.xflapp.com/xiaoqu/bj-6587273789829021960.html'],['地面参考 · 3','https://m.cunfang.com/loupan/bj/detail/1010713193.html']],
  yinzhaWest:['银闸胡同与住院楼。复原沿街入口、门廊与相邻楼翼。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.sina.cn/news/detail/4745583593785960.html'],['建筑资料 · 2','https://www.toutiao.com/w/1773665157638156/'],['地面参考 · 3','https://m.xflapp.com/xiaoqu/bj-6587277316416602382.html'],['资料 · 4','https://www.cn-healthcare.com/api/third/article/1010163'],['补充资料 · 5','https://health.baidu.com/m/detail/ar_3582487597177214213']],
  qiNorthWestRear:['骑河楼北巷与学校。分开校舍、操场和巷内低屋，保留操场及通道。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.sina.cn/news/detail/4745583593785960.html'],['建筑资料 · 2','https://m.xflapp.com/xiaoqu/bj-6587277316416602382.html'],['地面参考 · 3','https://weibo.com/ttarticle/p/show?id=2309405029734969901171']],
  cuiNorthNorth:['翠花胡同北侧。按胡同影像和住宅资料分出折院、侧院及其屋脊。院内附屋、门窗和层高含推算。',['街区影像 · 1','http://www.obj.cc/thread-76597-1-1.html'],['建筑资料 · 2','https://hotels.ctrip.com/hotels/2338770.html']],
  dongchangCui:['东厂北巷。依街区影像识别各排屋与内院边界。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.meipian.cn/28lczalh'],['建筑资料 · 2','https://www.thepaper.cn/newsDetail_forward_9461514'],['地面参考 · 3','https://www.thepaper.cn/newsDetail_forward_9448228']],
  caoWestCourt:['小草厂胡同西侧。按两季影像区分街口、停车场和院墙。院内附屋、门窗和层高含推算。',['街区影像 · 1','http://www.obj.cc/thread-76597-1-1.html'],['建筑资料 · 2','https://www.thepaper.cn/newsDetail_forward_9461514'],['地面参考 · 3','https://news.ke.com/bj/xiaoqu/1111027380605.html']],
  caoEastNorth:['东厂胡同南侧。逐排定位红瓦与灰瓦院房及贴街配楼。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.meipian.cn/28lczalh'],['建筑资料 · 2','https://www.thepaper.cn/newsDetail_forward_9461514'],['地面参考 · 3','https://news.ke.com/bj/xiaoqu/1111027380605.html']],
  koudaiNorth:['北口袋胡同。依据街道影像和住宅资料对照沿街窗带、檐口、排房与庭院。院内附屋、门窗和层高含推算。',['街区影像 · 1','https://www.toutiao.com/w/1775882297827328/'],['建筑资料 · 2','https://news.ke.com/bj/xiaoqu/1111027380605.html']],
  ytSouthPan:['参照瀛台照片、地图与两期屋面影像，逐座对齐涵元殿、东西书屋、蓬莱阁、迎熏亭与水岸。临湖高程、门窗和彩画含推算。',['瀛台资料 · 北京日报','https://xinwen.bjd.com.cn/content/s6985b072d5de6b42d6cfd80e.html'],['瀛台图录','https://www.sohu.com/a/912912796_121124760'],osm('涵元殿',627840923),osm('蓬莱阁',627840927),osm('迎熏亭',617721417)],
  ytXinHua:['以公开照片、街面地图和两季影像核对门楼轴线、重檐、墙与两侧开口。匾额、彩饰与室外高度近似，墙后树带按两季影像估计。',['北京旅游网 · 街面','https://s.visitbeijing.com.cn/gallery/6103'],['北京日报 · 实景','https://xinwen.bjd.com.cn/content/s6397cf43e4b06154fc84a976.html'],osm('新华门',255625137),osm('五神祠',227323676)],
  ytEastBank:['依据地图与两期可见屋面区分沿岸屋顶、折形正楼、侧楼、球场和园地。屋高、窗格及林下院墙依比例推断。',wiki('中南海'),osm('瀛台东侧参照',627840929)],
  ytOfficeEast:['按地图与两季影像分别拟合沿街办公楼与后巷排房。屋顶推断以可见檐线为限，背街窗格和树位未实测。',osm('沿街东楼',854477028),osm('主楼',854477030),osm('后巷',1518701076)],
  ytTheatreN:['以冬夏影像核对国家大剧院北广场弧形步道、入口和树列。地面构筑物和树位含推断，未沿树冠轮廓生成高楼。',wiki('国家大剧院')],
  westParkArbour:['两期树冠遮挡，地图仅标有建筑。西园两处暂按原轮廓推算单层屋与灰瓦，檐高、屋顶形式、门窗和现状均未证实，未计入关联建筑。',parkMap,osm('树下大轮廓',468870456),osm('小径旁方形面',687596276),['西园实景','https://www.meipian.cn/5oyo216i']],
  eastParkPath:['对照公园导览图及两季树冠分布保留园地和步道。原有面缺少可辨认的屋脊，林下是否有附属设施待核。',parkMap,wiki('北京中山公园')],
  nanStreetShade:['以两季影像中街角的浅色短棚为依据，尝试还原分隔的薄顶、立柱和座板。棚的材质、用途、实际高度及是否常设待核。',wiki('南长街'),['南长街沿街照片','https://www.sina.cn/news/detail/4577211921990590.html']],
  wfSchool:['按学校地图、两季屋面及街景资料分开校舍、球场和跑道。开间、层高及树冠下设施为推算。',osm('灯市口小学',479455921),osm('南侧校舍',398697588)],
  wfSchoolLanes:['依据剧场东南侧地图和两季屋面，分别表现低屋、内院、十四段窄墙与林带。院门位置、推断的墙段及低屋高度需补近照。',osm('小院北排',1009207132),osm('东排',1009207133),osm('西排',1009207134),osm('院内附屋',1009207135)],
  wfSchoolWest:['按临街地图、两季影像分别拟合沿街转角、低屋和便利店。标志、货架、立面分段与店铺现状需核实。',osm('沿街建筑',793512963),osm('便利店',793512966)],
  donganNorth:['按双季屋面与街道实景复原晨光街至大甜水井胡同院落。南侧折楼保留退让，低棚与停车场分开。檐高、门窗、机房及背街立面含推算。',['街区实拍 · 澎湃新闻','https://www.thepaper.cn/newsDetail_forward_11145831'],['胡同影像','https://www.meipian.cn/cta2cx7'],['街巷记录 · 澎湃新闻','https://m.thepaper.cn/newsDetail_forward_10873234']],
  zhinanNorth:['按两季影像分出街门、折院、西排与后房。参考胡同实拍处理青砖墙、灰瓦和门框。贴路小屋适量后退，院内九处狭长附屋依檐线推算。',['街巷影像 · 澎湃新闻','https://www.thepaper.cn/newsDetail_forward_10552204'],['街区照片','https://www.sohu.com/picture/277188226']],
  nanyuanNorth:['参照住宅照片、街巷记录与两期屋面位置分开院墙、排房和单元楼。西楼折角留出内院，十三处附屋及开窗、层高与树位属估计。',['住宅影像 · 链家','https://ifeng-m.lianjia.com/bj/xiaoqu/1111027378705'],['街巷记录','https://www.douban.com/note/811792368']],
  nanbeiWest:['据两季遥感和街巷记录重建南河沿北排东西两翼、内院与通巷。河侧停车区域保留开敞地面。林下十二处小屋、树位、院门及屋高按相邻屋面与资料估计。',['街区照片 · 澎湃新闻','https://m.thepaper.cn/newsDetail_forward_10762490'],['街巷照片','https://www.meipian.cn/4zwfncnv']],
  nanhuaNorth:['对照双季影像分出河边院落、沿巷排房和退让的低屋。车位处不建高楼，院内十一处窄屋未独立编号。高度、门窗和树位为推算。',['街巷照片','https://www.meipian.cn/4zwfncnv'],['街区照片 · 澎湃新闻','https://m.thepaper.cn/newsDetail_forward_10762490']],
  jingWest50:['据带坐标的景山西街 50 号门牌近照、街景序列和两季屋面重建红墙、灰瓦、门板、灯笼和院口。灯笼见于冬季，数量、门宽及院内门窗按比例推算。',photo(115229241,'门牌与红墙'),photo(182362983,'街面 · Mapillary'),photo(182362989,'街墙 · Mapillary'),osm('中院',523775836)],
  jingWestTurn:['地图标注两层，按冬夏影像复原两次退让的南端、北翼及灰色屋面。实拍有树冠遮挡，外墙分缝、窗格和檐高须复核。',osm('街角两层楼',523775815),photo(182362993,'路口北侧'),photo(182362999,'街面与树列'),photo(85662705,'路口冬景')],
  jingWestNorth:['旧轮廓估高 19.9 米，沿街照片未见高楼轮廓。暂按两季可辨的三翼低屋、院墙和院心建模，实际高度、背街开窗和折角仍待核实。',osm('北院',478118220),photo(182362970,'沿街轮廓'),photo(182362978,'院门前'),photo(153562752,'街口与树列')],
  jingSouthSheds:['据两季影像分开墙内折形浅顶、东西短屋和北排坡屋顶。西南角在树下，墙色、遮棚、门窗与屋顶覆材均有推断。',osm('公园西南界墙',29201967),photo(52793523,'沿街红墙与树列'),photo(182362999,'路口树影')],
  wenJin:['按历史影像、馆舍照片、两期航片和地图还原古籍馆、南门、侧翼及院落。屋面采用冬季所见绿色瓦，未把夏季覆盖物作为常设屋面。台阶、门窗与楼高为估算。',['古籍馆资料','https://xinwen.bjd.com.cn/content/s624e6a59e4b0dd3a60215b7d.html'],['北京旅游网','https://s.visitbeijing.com.cn/attraction/117968'],['馆舍与街区','https://xinwen.bjd.com.cn/content/s62bc1870e4b01c9fa7b2254f.html'],osm('国家图书馆古籍馆',262853096)],
  westClinic:['依地图与两季影像区分岸边三翼、屋脊、折院及室外场地。门廊、开窗、树下填充、球场标线和机房有推算。',osm('临湖轮廓',652283884),osm('球场',652335687)],
  ziGuang:['依公开资料和屋脊线分开紫光阁、武成殿、连廊及西侧礼堂，前院留空。保留照片中檐口差别，标高和檐下装饰为估算。',['紫光阁资料','https://baike.baidu.com/item/紫光阁/8541971'],wiki('紫光阁'),osm('紫光阁',478553710),osm('武成殿',478553709),osm('礼堂',478553711)],
  tuanCheng:['参照历史资料和两季影像重建圆形城台、承光殿、弧廊、门亭和登城坡道。坡度、檐高、斗栱和墙口细部有估计。',['北京日报 · 北海建筑','https://xinwen.bjd.com.cn/content/s61b42ba3e4b0d5b7f35505f7.html'],['北海资料','https://www.visitbeijing.com.cn/article/47QkJClprt9'],osm('承光殿',123849167)],
  beiSouth:['依据北海南门照片、地图和夏冬屋面调整南门、院墙拐角、沿街建筑与岛上低房。琼华岛部分旧亭廊沿用原模型，院内细节仍需实景复核。',['西城区资料','https://www.bjxch.gov.cn/zt/schjmp/xxxq/pnidpv932683.html'],['游览照片','https://you.ctrip.com/travels/beijing1/4056583.html'],osm('南侧门址',478118193)],
  puduHall:['按照片与两季影像还原普度寺抬地、正殿抱厦、绿瓦黄剪边、铜炉和山门。梁架、檐高与背面细节有估算。',['正殿与院落','http://y.autohome.com.cn/details/v3/52524'],['普度寺近景','https://www.sina.cn/news/detail/4817656324555070.html'],['街巷和寺门','https://www.sina.cn/news/detail/4739006028058997.html'],['建筑实拍','https://www.huitu.com/newmedia/detail/20251126/105721006914.html'],['普度寺照片','https://gs.ctrip.com/html5/you/travels/1/3975258.html']],
  puduWest:['据街巷照片和两季影像分开灰砖院墙、白色二层楼和沿巷低屋。134、385 号屋檐退让道路。院内附属房和树冠下边缘仍有遮挡。',['普度寺周边','https://m.thepaper.cn/newsDetail_forward_10510683'],['住区资料','https://news.lianjia.com/vi/xiaoqu/1111027378705.html'],osm('东侧低屋',1424098370),osm('西侧屋面',1424098603)],
  nanheWest:['按南河沿街区照片和两季影像复原中庭、住宅阳台、外墙管道和支巷。部分屋檐退让街道和相邻屋，实际层高和背街门窗待核。',['住区实拍','https://m.58.com/xiaoqu/pudusidongxiang/'],['住宅资料','https://m.anjuke.com/bj/community/989722/'],['街区照片','https://m.thepaper.cn/newsDetail_forward_10510683'],['楼院资料','https://h5.fapai.cn/xiaoqu/8063.html?houseId=102122']],
  wfCapital:['比对 2016、2020 年照片和两季影像重建剧场正门、柱廊、台阶与前庭。国际戏剧中心按现存屋顶分栋，内院和设备为估计。',commons('首都剧场正面','Capital_Theatre_(20200924180151).jpg'),commons('街景旧照','Beijing_(November_2016)_-_315.jpg'),commons('剧场近景','北京首都剧场.jpg'),osm('首都剧场',263035029),osm('国际戏剧中心',1009204372),osm('售票厅',1009204373)],
  wfRen:['按街面照片、地图与两季影像区分万丽酒店裙房、V 形客房翼楼及车道入口，窗格与标高为估计。',commons('酒店正面','Renaissance_Beijing_Wangfujing_Hotel_(20210601101451).jpg'),commons('酒店另一角度','Renaissance_Beijing_Wangfujing_Hotel_(20200924180056).jpg'),osm('西翼',262848811),osm('裙房',822705065)],
  wfFuhao:['2021 年街景照片及其说明将旧富豪宾馆标为览海大厦，据此修正旧地图名称。依两期屋面影像分开主楼、翼楼与附属低屋，墙色、未见立面和招牌尺寸为估计。',commons('览海大厦 · 原富豪宾馆','Lanhai_Building_(20210601101856).jpg'),osm('主楼轮廓',262848810)],
  wfGuardian:['据北侧和街角实拍区分下部石材外墙和上部玻璃体量，顶部庭院按夏冬正射定位。石材孔洞、室外标高、幕墙尺寸有推算。',commons('街面实景','Guardian_Art_Center_(20200924181520).jpg'),commons('建筑外观','Guardian_Art_Center_(20210601102040).jpg'),commons('建筑近景','嘉德藝術中心.jpg'),osm('嘉德艺术中心',476128577)],
  wfPrime:['对照实拍与两季影像复原华侨大厦三翼、街角和檐口。设备、后勤窗洞及南侧停车施工场地为阶段性估算。',commons('华侨大厦街景','Prime_Hotel_Beijing_(20200924170716).jpg'),commons('酒店正面','北京华侨大厦_(2).jpg'),commons('立面','北京华侨大厦.jpg')],
  wfCASS:['按航片与临街转角分栋。屋顶设备、招牌和背街立面有估算。',osm('社科博源宾馆北段',267374515),osm('社科博源宾馆南段',267374516)],
  wfMuseumStation:['根据地图、站口实拍和两期影像复原地面出入口、电梯和周边铺地。地铁站体在地下，出入口高程有估算。',commons('A 口','Exit_A_of_National_Art_Museum_Station_(20181230143335).jpg'),commons('D 口','Exit_D_of_National_Art_Museum_Station_(20190628181305).jpg'),commons('D 口升降梯','Exit_D_lift_of_National_Art_Museum_Station_(20211026143230).jpg'),osm('车站入口',636389146),['A 口与周边','https://www.openstreetmap.org/node/6784165941'],['车站节点','https://www.openstreetmap.org/node/6784165947']],
  donghuaFrontage:['据街面照片、住宅资料和冬夏影像区分沿街门面、屋面转折与巷内院落。商户和店招随时间变化，层高、橱窗位置及檐下细节有推算。',['东华门街景','https://www.toutiao.com/w/1820647546902601/'],['院落资料','https://bj.5i5j.com/community/200781/'],['住宅资料','https://h5.fapai.cn/xiaoqu/8063.html?houseId=102122'],['街区旧影','https://m.thepaper.cn/newsDetail_forward_10510683']],
  fengZe:['据季节影像、地图与历史图像还原丰泽园屋顶、院落与门廊。颐年堂、澄怀堂参考历史单层形制，未沿用底库楼高估计。高度、开间与彩绘仍为估算。',['历史影像','https://www.sohu.com/a/912912796_121124760'],['北京日报 · 资料','https://xinwen.bjd.com.cn/content/s6985b072d5de6b42d6cfd80e.html'],osm('丰泽园',651001462),osm('颐年堂',651001466),osm('澄怀堂',651001460),osm('菊香书屋',651001474)],
  xiBa:['按轮廓内独立建筑和冬夏屋顶复建，围合大面不重复建成一栋。临湖院落的檐口高度和门窗开合有推算。',['勤政殿资料','https://baike.baidu.com/item/中南海勤政殿/8688246'],osm('西八所整体',1203015270),osm('勤政殿',262843601)],
  yingTai:['由影像和地图分开翔鸾阁、涵元门和牣鱼亭。参考历史图片的屋顶形制，梁架、廊柱间距、桥岸和林下细节有推断。',['瀛台资料','https://baike.baidu.com/item/瀛台/1916860'],['历史图像','https://www.wyzxwk.com/Article/lishi/2021/09/442526.html'],osm('翔鸾阁',227323673),osm('涵元门',1030194955),osm('牣鱼亭',1030227330)],
  southStrip:['对照两季影像及底图绘制南侧各段折楼、围合庭院和长屋脊。窗格、院墙高度和岸边植被有推断。',osm('西侧院落',262843163),osm('西侧排房',262843164)],
  wfEastHotel:['依冬夏屋面与地图分别处理灯市口南侧的斜角、退台、山墙及小翼楼。窗距、层高和颜色含推断。',osm('西侧楼',476128720),osm('楼体转角',476128725),osm('东院',476128729)],
  wfCourtyardRed:['以地图屋顶类型和两季航片定红瓦楼群轮廓、屋脊方向及台阶。门窗、栏杆和设备不具备逐件实测依据。',osm('红瓦楼',263037372),osm('院内楼',263037370),osm('东侧楼',263037374),osm('退台',1575023863)],
  wfEastLanes:['依东堂以东地图和两季影像区别斜屋脊、楼间通道及院心。沿街门头、立面分格和附属用房有推算。',osm('东院',476128730),osm('街坊',263037377),osm('东排',476128732),osm('南侧',476128733)],
  wfEastWestRow:['参照两期屋顶颜色与地图所载灰瓦坡顶，将两座东西向住宅分别建模。屋面障碍物、阳台形式有推算。',osm('北排',263037385),osm('南排',263037379)],
  wfEastOldCourts:['区分一层横向长屋脊、低排房和铺地。树冠下的独立小房不确定，保留为疑点。',osm('邻近街坊',263037377)],
  wfEastJinyu:['由地图与两季影像分开金鱼胡同北面各院楼。北侧林下未见独立屋面，院内附属物与设备仍需复核。',osm('北院',476128735),osm('南院',476128738),osm('临街楼',476128737)],
  wfHui:['根据东堂前庭实拍还原四根白色槽柱、深色卷饰、十字和铁栏。中央石像轮廓和衣褶简化，尺寸据照片估算。',osm('惠我东方亭',1593966615),commons('石像与柱廊',"201611_Statue_outside_of_St._Joseph's_Church_Beijing.jpg"),commons('堂前广场','WangfujingCathedral.jpg'),commons('东堂','东堂_-_panoramio.jpg')],
  jingCrest:['据五亭导览牌、地图、两季卫星影像和多角度实拍区分方亭、八角亭和圆亭。山体、峰间高差、登山石阶与林带位置有估算。',wiki('景山公园'),photo(108885269,'万春亭说明牌'),photo(108885132,'辑芳亭说明牌'),photo(108885201,'富览亭说明牌')],
  jingWanchun:['据说明牌取亭高 17.4 米，内外两圈共 32 根柱。按近照重建方形三重檐、绿剪边黄瓦、蓝匾和透空彩砖，台阶、斗栱及彩绘有推算。',osm('万春亭',26390235),photo(108885119,'正面'),photo(108885269,'说明牌'),photo(136100890,'台阶与石栏'),photo(136100906,'彩砖墙'),photo(136100951,'檐角'),photo(136100952,'围廊')],
  jingJifang:['双檐八角，绿瓦黄剪边，按导览牌取高 14.2 米。凭两季影像和轮廓定向，座高、匾额尺寸、格扇和门扇开合为估算。',photo(108885120,'外廊'),photo(108885132,'形制说明'),photo(136100924,'台明与门扇'),osm('辑芳亭',189309374)],
  jingGuanmiao:['按实拍恢复双重八角攒尖檐、红柱、雕花门扇和青绿色栏杆。柱网、室外台明及格心分格按照片比例推算。',photo(53607698,'观妙亭'),photo(136100892,'近景'),osm('观妙亭',189309372)],
  jingFulan:['据说明牌取高 11.3 米。双檐圆顶青蓝瓦，下层八面敞廊。实拍校对檐下彩绘和围栏，柱距及石座雕纹为估算。',photo(108885194,'富览亭与台明'),photo(108885201,'说明牌'),photo(108885203,'圆形屋顶'),osm('富览亭',189309373)],
  jingZhoushang:['蓝色双檐圆顶，檐下红柱与围栏据实拍重建。两季影像里南侧相邻圆斑未见独立亭顶，不再建第二座。',photo(53554491,'周赏亭'),photo(136100888,'石阶与外柱'),osm('周赏亭',189309369)],
  waterPoem:['对照太液秋风水云榭的照片、两季影像与地图，重绘双檐、栈桥和石栏。栏板、彩绘、题字尺寸和桥面高程为估算。',['水榭资料','https://www.sohu.com/a/824494739_121421878'],['历史图像','https://kknews.cc/zh-sg/travel/y8g3l4b.html'],osm('水云榭',650998447)],
  wanShan:['按底图、寺院形制和影像分开万善殿、千圣殿与配殿，东岸保留林带和草地。殿高、色彩细部和遮蔽面仍有推算。',['万善殿资料','https://baike.baidu.com/item/万善殿/1162045'],osm('万善殿',650995867),osm('千圣殿',478553667)],
  westBay:['根据两季影像和分栋轮廓估算滨水坡屋面及院落，树下山墙和西岸折角遮挡较多，门窗与立面颜色须补地面影像。',osm('西岸',652283885),osm('西南院落',1202449236)],
  northTemple:['比对寺院照片、两季影像与街区轮廓，区分主殿、院墙和相邻民居。屋檐方向以可辨屋脊为准，林下门洞、层高和檐下做法仍需核实。',['寺院记录','https://baike.baidu.com/item/静默寺/8216814'],['街区照片','https://news.qq.com/rain/a/20251021A077S100'],['外部实拍','https://www.huitu.com/photo/show/20220118/153651740070.html']],
  northParallel:['北长街西侧按地图和冬夏屋面分开长楼、低排房和院地。开窗、屋顶机组、林下细部、层高及院墙高程为估算。',osm('南段长楼',1421092143),osm('院落北楼',478553681),osm('巷口低房',478553661)],
  wfPress:['据 2024 年街面实拍复原竖排绿字、书店檐口和分层窗带。2016 年影像上的楼顶字在新照中不可见，背街设备和院落高程为估算。',commons('商务印书馆近照','The_Commercial_Press_headquarters_(20240417153837).jpg'),commons('街面旧照','Commercial_Press_in_Beijing_20160827.jpg'),commons('涵芬楼','涵芬楼书店.JPG'),commons('两间书店','涵芬楼书店及灿然书屋.JPG'),osm('商务印书馆',793512961),osm('涵芬楼书店',793512962)],
  wfDengWestern:['据冬夏正射分别处理街角院落的屋顶朝向和退界，矮房侧窗及林下院墙尚缺地面近照。',osm('西院南排',636389191),osm('西院北排',636389194)],
  wfCampusEast:['按校园周边地图轮廓和两季屋面区分低排房、红色坡屋顶、球场及临街楼。课堂窗数、架空构件和院内树木为估算。',osm('北排',636389202),osm('临街楼',263035033)],
  dengshiWest:['据地图、两季影像与街区照片整理灯市口西街南侧楼体、檐口与小院。597 号狭窄屋面按低房处理，门窗节距有推算。',['街区实景','https://m.thepaper.cn/newsDetail_forward_10335844'],osm('街面轮廓',262848814),osm('内院',521024087)],
  xilaNorth:['对照街区资料和冬夏影像，分开红墙住宅、浅窗框、防盗窗及沿巷低房。629、630 号按低房处理，1601 号转角绿顶与林下排房高度为估算。',['院落资料','https://m.anjuke.com/bj/community/79781/'],['小区实景','https://m.fang.com/xiaoqu/bj/1010215971.htm'],['居住区图片','https://m.99hdf.com/xiaoqu/bj-6587274060013502723.html'],['住区资料','http://bj.5i5j.com/community/178020/'],osm('北院',262848820),osm('南侧转角',521024095)],
  jianchaMain:['按影像和公开照片区分主楼门廊、临街门楼、院墙及院内各翼。528、530 号的对应关系有推断，徽标和背面窗格简化。',['建筑资料','https://www.ce.cn/xwzx/gnsz/gdxw/202602/t20260224_2784778.shtml'],['央视照片','https://big5.cctv.com/gate/big5/news.cctv.com/2026/03/10/ARTIzVrEx61RADc4pSYRpHah260310.shtml'],osm('主楼',419838178),osm('临街门楼',419838320)],
  jianganChen:['依据故居和胡同照片、地图以及两季航片还原门墙、屋顶和巷道。周围非开放院落的窗花、院门和设备位置有推算。',['北京旅游网 · 故居','https://www.visitbeijing.com.cn/article/4GlsLSBrh4j'],['人民图片 · 街区','http://vip.people.com.cn/albumsDetail?aid=1447424&pid=10231753'],osm('陈独秀故居',928123710)],
  erqiEast:['对照学校实拍、地图和两季影像重建蓝顶、绿色出檐、凸窗、操场和西廊，保留跑道内开敞地。1574、1576 号分翼有树遮，按低房估算。',['校内照片','https://m.163.com/dy/article/I4T6J3IJ0516DKUH.html'],['校园资料','https://m.163.com/dy/article/J25UU3010516DKUH.html'],['校园影集','https://www.meipian.cn/x1lcdww'],osm('东楼',398697587),osm('西楼',255795240),osm('操场及北侧建筑',523763752)],
  dgArch:['南牌楼据现状照片与筒子河北岸位置重建。旧照片中东西牌坊和习礼亭已拆。沿用南牌楼现状，彩画与木作细部有简化。',commons('南牌楼','大高玄殿南牌楼.jpg'),['大高玄殿沿革 · 人民网','http://art.people.com.cn/n1/2017/0302/c226026-29117650.html'],['牌坊拆建记载 · 搜狐','https://www.sohu.com/a/790908197_121124386']],
  dgYard:['据街景、地图与两季遥感分别复原大高玄殿山门、东西庑房、钟鼓楼和正殿。屋面脊饰、彩画和门扇状态有估算。',commons('大高玄殿山门','大高玄殿大门.jpg'),['大高玄殿资料 · 人民网','http://art.people.com.cn/n1/2017/0302/c226026-29117650.html'],osm('大高玄门',644302109),osm('钟楼',644302114),osm('正殿',262853257)],
  jgWestFront:['景山前街西段的沿街楼、办公楼与后院分别据地图和影像放样。各立面开窗、层高、设备及树位为推算。',osm('街角楼',523775817),osm('院内楼房',523775819),osm('北部院落',656342774)],
  stoneMouth:['大石作胡同按夏冬影像和道路走向区分路口、灰瓦院落和沿街各房。北侧 155 的 17.7 米估高与影像中矮坡顶不符，暂采用低屋。场地用途及后院高度仍待核实。',['胡同资料及照片','https://news.qq.com/rain/a/20240521A0A12K00'],['街巷照片','https://www.sohu.com/a/780528189_120124236'],osm('胡同走向',24804712),osm('南口',523775808),osm('北侧房屋',478118191)],
  kangjianWest:['参照胡同照片和两期影像，分开沿街墙、院门、门侧低房和多层楼，保留车道及院落开口。入口位置、层高和林下细节仍有估算。',['街巷照片 · 澎湃新闻','https://www.thepaper.cn/newsDetail_forward_9640421'],['胡同照片','https://m.toutiao.com/w/1773093481042055/'],['富强胡同沿革','https://www.baike.com/wiki/%E5%AF%8C%E5%BC%BA%E8%83%A1%E5%90%8C']],
  ningheGate:['结合院门及院落实拍，复原墙垛、灰瓦檐、绿黄边饰和门前隔离桩。匾额、门牌及细部尺度待核。',['凝和庙沿革与照片 · 澎湃新闻','https://www.thepaper.cn/newsDetail_forward_9404835'],osm('院内建筑',369969393)],
  jingshanGate:['按景山门内外实拍恢复三开间、红柱、黄瓦歇山、门扇与一对石狮。台基高度、门扇角度和石雕造型为估算。',photo(52793512,'南门及石狮'),photo(28097529,'门内柱间与立碑'),osm('景山南门',26390237)],
  jingEastWing:['参照门内实拍和夏冬影像分别制作门内东、西两侧灰瓦值房，入口朝向园内。台阶、窗格、开间和室外树位为推算。',photo(49117857,'自南门向北'),osm('东侧值房',984073429),osm('西侧值房',189309371)],
  jingSouthWall:['据两季影像区分三段红墙折线，结合实拍设置石基、琉璃瓦顶和沿街树列。树位及枝叶形状未逐株测量。',photo(52793523,'景山围墙树列'),photo(52793512,'南门墙体'),osm('园墙',29201967)],
  qiWang:['绮望楼按照片恢复五开间、两层廊柱、二层浅色栏板、下层裙檐和石阶。屋面曲度、梁架彩画、台阶数和栏杆间距据照片推算。',photo(53554532,'绮望楼南立面'),photo(49117857,'景山门内与山脊'),osm('绮望楼',26390236)],
  yuHua:['根据故宫图录恢复雨花阁的多层轮廓、彩色屋面和屋脊饰件。金顶、铜龙和细部比例为推算。',museum('雨花阁',236446),museumPhoto('雨花阁','dc/7985[1024]'),museumPhoto('屋顶','dc/3919[1024]'),osm('雨花阁',40627494)],
  yanQing:['分别按地图和卫星影像对齐延庆殿、广德门、延庆门与东西配房。门扇、屋瓦和柱距参照相邻院落，部分为推算。',osm('延庆殿',40627627),osm('广德门',42348516),osm('延庆门',42348517),museum('邻院雨花阁',236446)],
  zhongZheng:['两季影像对齐宝华殿、中正殿与配殿，院中另建香云亭。亭顶坡度、院内铺地和木构细部为估算。',osm('宝华殿',40627498),osm('中正殿',40627499),osm('香云亭',40627497),museum('邻院雨花阁',236446)],
  jianFu:['以院方资料区分建福门、抚辰殿、建福宫和惠风亭。亭顶颜色、廊柱、梁枋和台阶间距据照片推算。',museum('建福宫',236524),museumPhoto('建福宫','2020/04/20/s5e9d407b2a9fe'),osm('建福宫',40627623),osm('惠风亭',40627622)],
  jianGarden:['按院方资料及两季影像恢复西花园楼阁、短廊和院墙的相对位置。山石、林下门洞及局部檐口仍待近景校核。',museum('建福宫花园',236492),museumPhoto('西花园','dc/2648[1024]'),museumPhoto('院中建筑','dc/2642[1024]'),osm('延春阁',40627626),osm('凝晖堂',42348531)],
  northBankYard:['北长街北口东侧按两季影像和各栋轮廓分开处理折楼、院门、球场和草坪。树下开口、楼层、颜色及设备仍需实拍。',osm('南侧折楼',478118197),osm('球场',478118203),osm('北侧楼房',625787546),osm('西侧配楼',625787548)],
  wfDeptSports:['以 2025 年街景和两季遥感校核利生体育商厦转角、橱窗与门头，招牌和后院设备有推算。',commons('利生体育商厦','Beijing_Lisheng_Sports_Store_20251002142710.jpg'),osm('利生街角',476128750)],
  wfTao:['据路口夜景与两季遥感复原淘汇新天街角圆筒、沿街屏幕和屋顶。广告、店铺和外墙灯光会随时间变化。',commons('王府井路口','Wangfujing_North_Crossroads_at_night_20160825.jpg'),commons('街角夜景','Wangfujing_North_Crossroads_at_night_20160827.jpg'),osm('淘汇新天',262848828)],
  wfDental:['按建筑轮廓及两季影像区分王府井口腔医院与周边低屋。路口实景用于校正街墙关系，背立面、层高及开窗仍有估计。',osm('医院建筑',476128749),commons('邻近街角','Beijing_Lisheng_Sports_Store_20251002142710.jpg')],
  wfJinyuWest:['按两季遥感和地图轮廓校对金鱼胡同西口沿街房屋、后院及转角。局部材料、窗距和设备为推算。',osm('西侧房屋',476128744),osm('转角',476128746),osm('街口建筑',476128745),commons('路口街景','Wangfujing_North_Crossroads_at_night_20160827.jpg')],
  wfNorthWorks:['2025 年夏冬影像显示围挡、塔吊与施工中的基坑。撤掉旧版楼体，按两期可见轮廓表示施工状态，未测坑深。',osm('相邻路口',476128750),commons('工地附近','Beijing_Lisheng_Sports_Store_20251002142710.jpg')],
  ninghe:['用院落照片、两季正射和地图对齐凝和庙保留建筑与周边屋顶。梁架、木饰与邻院的门窗细节仍有估算。',['凝和庙照片 · 新浪','https://www.sina.cn/news/detail/5081671961937069.html'],['凝和庙实拍 · 携程','https://m.ctrip.com/webapp/you/community/detail?articleId=274899990'],osm('院落',369969393),osm('院内房屋',369969391)],
  qiheNorth:['骑河楼街和南巷按影像分别恢复两侧屋脊、狭长院落和零散附房。屋顶材质、背巷门位及树下设施尚待街景核实。',osm('街北侧房屋',1517563545),osm('西侧院落',419838300),osm('东侧院落',419838322),osm('北河沿一侧',255795234)],
  manxin:['据酒店公布的外观照片和两期遥感区分沿街入口与后方院落。靠墙三处遮挡物暂按低廊处理，具体形制待确认。',['酒店外观 · 携程','https://hotels.ctrip.com/hotels/129961293.html'],osm('酒店建筑',255795236),osm('后院',419838191)],
  beiheyanFlats:['按各楼地图轮廓与冬夏正射分别对齐红顶楼、端部转角和间距。层高、窗扇、设备及屋面坡度是估计值。',osm('北侧长楼',255795235),osm('北侧配楼',255795237),osm('南侧住宅',255795241),osm('南侧转角',255795239)],
  sfStage:['据故宫博物院图录区分漱芳斋戏台、前殿、后殿和四周回廊。藻井、檐高及木色为推算。',museum('漱芳斋',236449),museumPhoto('戏台','2020/07/03/s5efefa882002c'),museumPhoto('院落','2020/07/03/s5efefa881e51f'),osm('大戏台',40632241),osm('前殿',40632242)],
  chongCore:['重华宫的门、殿、北院与翠云馆分别按地图落位。按院方图录区分抱厦及配殿。局部彩画和窗饰为推算。',museum('重华宫',236506),museumPhoto('院内殿宇','2020/07/03/s5eff075737310'),osm('重华宫一带',40632232)],
  chongCook:['乾西三所附近南北院按两季遥感分开建模，沿北侧折线保留院墙。参考重华宫同类构件，后排房屋高度、开间和具体用途仍待查。',osm('南院',40632228),osm('北院',40632229),osm('北墙',639122657),museum('邻院重华宫',236506)],
  shouCore:['寿安宫保留春禧殿和后卷殿，两翼延楼按折线留出转角通道。未按历史记录重建已拆戏台。山石、门扇与局部屋面为推算。',museum('寿安宫',236505),osm('正殿',40624979),osm('春禧殿',40624980),osm('东延楼',40624997),osm('西延楼',40624995)],
  yingHall:['按院方介绍及地图轮廓区分山门、英华门、碑亭、月台和殿前菩提树。树冠、碑刻和门扇状态为推算。',museum('英华殿',236568),museumPhoto('院落','dc/3956[1024]'),osm('碑亭',40627057),osm('英华殿一带',40627060)],
  cityGod:['城隍庙沿西城墙分出院门、正殿、配房和后院值房。两季正射用于判断屋脊位置，值房开窗及院墙高度有估算。',museum('城隍庙',236481),osm('中院',40606199),osm('后院',40606189)],
  yxYong:['按院方图录恢复永寿宫前殿五开间、东西配殿、两进院和后院耳房。门窗分格及檐高为推算。',museum('永寿宫',236450),osm('正殿及两侧房屋',40631819),osm('后院房屋',40631816)],
  yxYi:['结合故宫博物院图录和两季影像，分别复原翊坤宫、院门、柱廊及铜鹤。铜像轮廓、门窗分格和门扇开度仍有估算。',museum('翊坤宫',236517),osm('正殿',40631806),osm('院门',42450634)],
  yxTihe:['体和殿作为两院间的穿堂，按图录区分穿堂、东西配房及通道。额枋、彩画和铺地比例为估算。',museum('体和殿',236529),museum('翊坤宫',236517),osm('穿堂',40631812)],
  yxChu:['按院方照片恢复储秀宫前檐、两侧台座与青铜陈设。瑞兽为简化造型，铜饰和细部雕刻仍需近照。',museum('储秀宫',236486),osm('储秀宫',40631826)],
  yxLijing:['后殿采用五开间单檐硬山，配两侧耳房及东西配殿。按院方说明保留井位，未恢复已拆的井亭。木窗细纹为估算。',museum('丽景轩',236554),museumPhoto('后院','dc/18008[1024]'),osm('丽景轩',40631828)],
  yxTai:['对照院方图录重建五开间黄瓦歇山顶、廊柱和配殿。屏门、雕刻与开窗细节仍有简化。',museum('太极殿',236475),osm('太极殿',40631788)],
  yxTiYuan:['结合院方资料区分后殿、抱厦和戏台，保留与长春宫相连的转角游廊。柱距和戏台装饰为推算。',museum('体元殿',236544),museum('太极殿',236475),osm('体元殿',40631789)],
  yxChang:['以长春宫与体元殿的院落连接和两期影像校核配殿、戏台及东南侧井亭。檐高、窗扇和井亭比例仍需近景。',museum('体元殿',236544),museum('太极殿与长春宫',236475),osm('长春宫',40631798)],
  yxXian:['按图录区分咸福宫及东西配殿，宫门和院墙按各自轮廓布置。木构细部和台阶高度为推算。',museum('咸福宫',236507),osm('咸福宫',40631832)],
  yxTong:['咸福宫总介与同道堂专页的屋顶描述有出入。依专页及正面照采用五开间歇山，后檐不开窗，耳房另设卷棚顶。柱径及彩绘为估算。',museum('同道堂',236583),museumPhoto('同道堂屋面','dc/18015[1024]'),museum('咸福宫',236507)],
  wfOldWards:['据院方导览图、楼群实拍、两期遥感及地图轮廓分别制作老楼多翼、退进和采光井。院内立面、门窗和设备细节仍有估算。',['协和医院东单院区导览图','https://www.pumch.cn/Uploads/Picture/2025/02/26/u67be6a80afd1d.jpg'],commons('协和老楼','Peking_Union_2.jpg'),commons('院内立面','Peking_Union_4.jpg'),commons('坡屋顶','Peking_Union_6.jpg'),osm('灰瓦楼',1303004691),osm('老楼西翼',476128767)],
  wfWestWardGate:['实拍定位在校尉胡同以东的西一门。入口有红柱门廊，两侧为绿瓦矮墙，门内铺地不另建过街楼。柱距和门前树位为推算。',commons('西一门','Old_building_of_Peking_Union_Medical_College_Hospital_(20180821142741).jpg'),osm('西侧老楼',476128767)],
  wfWardCorner:['东单三条北面的南院由三翼和两段弧廊连接。转角取自实测地图折线，弧廊净空、屋瓦和背面开窗仍需近照。',osm('正楼',476128782),osm('西南弧廊',1303004693),osm('东南弧廊',1303004692),commons('同院楼宇','Peking_Union_6.jpg')],
  wfShuai:['按夏冬遥感和地图逐块复原帅府园胡同附近条屋、后院与附房。照片仅覆盖西段，未获近照的门窗及背巷设备为推算。',osm('北侧院落',419838244),osm('胡同长屋',419838201),commons('西侧街巷','帅府园胡同.JPG')],
  wfGongmeiBack:['在工美后方保留院落、折线形房屋和入口间隙。以两季遥感核对边界，附房高度及临街细节为估算。',osm('院楼',476128764),osm('东侧楼群',331760832),osm('南院',331760789)],
  wfNorthCourt:['依据两季遥感、地图标注及大楼轮廓区分院楼、北侧裙房和低矮附属物。小型设施的材质、檐口和层高属推算。',osm('北侧主楼',476128705),['丽苑公寓 · OSM','https://www.openstreetmap.org/node/3412941324']],
  outerEast:['按两季影像比对东朝房屋面、廊柱、台阶和端门东侧附房。门扇状态、瓦色和阴影中的墙脚仍有推算。',wear,['端门资料','https://baike.baidu.com/item/端门/16840817']],
  eastStands:['按地图外轮廓处理观礼台分段、压顶与进出楼梯。临时座具和通行设施有变化，台阶高度含估算。',gate,['长安街实景','https://www.dotdotnews.com/a/202106/25/AP60d53ca5e4b0c070ccc408a7.html']],
  taimiaoEntry:['按南侧影像复原文化宫入口和两侧院落，区分广场、甬道、树列和配房。檐高、门洞宽度及林下边角部分推算。',['园内及周边实拍','https://www.meipian.cn/5ok1np1g'],osm('太庙戟门',60540212)],
  taimiaoPolice:['对照现场报道和两季遥感分开附属用房和院内道路。遮挡部分的房屋开窗与标高有估算。',['中国警察网 · 现场报道','https://special.cpd.com.cn/2023/pingan_beijing/ggpcs/723/t_1096194.html']],
  nanNorth:['南池子南部按两季遥感和街巷照片区分瓦房、院墙、前后檐和穿行巷道。门窗颜色、店面及院内遮挡区域仍需逐栋实拍。',['北京日报 · 南池子','https://news.bjd.com.cn/2022/09/08/10151450.shtml'],['南池子街景','https://www.sina.cn/news/detail/5231569506931410.html']],
  nanStreetGate:['按街景及地图复原南池子街口的三孔门洞，保证道路穿过中央开口。门洞高度和券石细部含估算。',osm('街口',653252753),['街口照片','https://www.sina.cn/news/detail/5231569506931410.html']],
  eastChangAnGate:['东长安街南侧以两季遥感对照街边院落、圆形园地和通行口。阴影内的浅色构筑物、棚架标高有估算。',gate,['东长安街周边','https://news.bjd.com.cn/2022/09/08/10151450.shtml']],
  wfRearMarket:['按历史街景对照 277 号牌楼背街的临街檐口、铺地和院落。屋顶按 2025 年两季遥感定位，后院门窗与被树遮挡的附房形态含推算。照片中的店铺不代表当前经营情况。',commons('街口牌楼','Entrance_of_277_Wangfujing_St_(20210601093824).jpg'),commons('背街沿线','2016-12-17_Wangfujing_Snack_Street_Beijing_01_anagoria.jpg'),commons('夜间檐口','Wangfujing_Snack_Street_at_night_20160825.jpg')],
  beichiAcademy:['校门立柱、校名、楼身窗格和跨路连廊根据学校照片及两季遥感还原。院内背墙和门窗尺寸含估算。',osm('校院',1517563535),['北京书法学校 · 校门照片','https://bkimg.cdn.bcebos.com/pic/d31b0ef41bd5ad6e597416e98acb39dbb6fd3c27'],['校舍图册','https://baike.baidu.com/item/北京书法学校/3125875']],
  xuanWall:['宣仁庙西墙按实景设置凹券门、灰瓦墙帽和转折。院内屋脊、瓦色与高程由两季影像及照片推算。', ['北京旅游网 · 宣仁庙','https://s.visitbeijing.com.cn/attraction/101741'],['宣仁庙照片','https://news.qq.com/rain/a/20240606A0B1ZF00'],['院落图册','https://baike.baidu.com/item/宣仁庙/3228644']],
  beichiCorner:['以两季遥感对照地图的折线和楼层轮廓，分开临水楼翼、屋面机房与后院。没有找到该楼正面实拍，临水栏廊和窗型为推算。',osm('临水楼翼',419838317),osm('临水房屋',419838246)],
  jingEastWall:['景山东南按地图和两季影像处理红墙转折、路口、短排房和树池。树冠和被遮挡的檐高、门位仍有估算。',['北京旅游网 · 景山前街','https://s.visitbeijing.com.cn/gallery/22245'],['景山前街实景','https://www.sohu.com/a/382337092_120465840']],
  jingWestCourt:['景山前街各段根据地图地块与双季遥感区分别院、单坡短屋、灰瓦屋脊和坡顶转角。街面开窗、店铺用途和高度没有逐栋照片确认。',osm('西院',584628629),osm('景山东街路口',584628627),osm('东侧院房',419838227),['街墙和树池照片','https://www.sohu.com/a/382337092_120465840']],
  wfCourts:['依据双季遥感与街道立面照片分开百货大楼北侧后院、上层楼座及短排房，背街开窗和低屋细部为估算。',osm('商场北侧',1393470226),osm('后院',258088837),commons('百货大楼','Beijing_Wangfujing_Department_Store_(20210601094548).jpg'),commons('沿街立面','北京市百货大楼-正门.jpg')],
  wfWestDome:['南北两侧屋面在两季正射中均可分辨。按可见的圆形采光顶和北侧弧带建模。外景主要显示沿街钟楼与北翼，采光顶的坡度与材料有估算。',osm('建筑轮廓',258088754),commons('百货大楼及周边','王府井百货.JPG')],
  zaisheng:['园内宰牲亭按重檐、台阶和柱间开口建模。旧地图标作幸牲亭。树下附房和吻兽比例有估算。',parkMap,osm('亭址',468870453),['宰牲亭照片','https://news.sina.com.cn/c/2019-07-10/doc-ihytcitm0966216.shtml']],
  lanting:['根据导览位置和兰亭实拍制作重檐八角绿瓦顶、八柱、石刻和月台。石刻表面及檐口尺寸含估算。',parkMap,osm('八柱亭',687754756),['兰亭八柱亭照片','https://news.sina.com.cn/c/2025-05-16/doc-inewthxn6377096.shtml']],
  xili:['按园内位置和照片处理习礼亭各面的柱网、黄瓦攒尖顶与台阶。栏饰和树下标高为估算。',parkMap,osm('习礼亭',468870439),['习礼亭实拍','https://www.meipian.cn/5q0wldyn']],
  siyixuan:['唐花坞依资料区分中央亭和两侧翼房，按地图折线恢复转角。门窗和屋面高度依据照片估算。',parkMap,osm('唐花坞',687754754),['园内实拍与导览','https://www.meipian.cn/5n1f7621']],
  shejiGallery:['按三条廊线分别处理廊道交叉、收放和转折处。标注高度可能含树冠，廊高与柱距按照片推算。',parkMap,osm('长廊',687754755),['园内廊道','https://www.toutiao.com/article/7636675169305641491/']],
  shejiPond:['据导览与两季影像复原四宜轩、临水房屋、庭院与池岸。林下房屋的门窗及屋高仍需近景核实。',parkMap,osm('四宜轩院落',687757750),['园内实拍','https://www.meipian.cn/5n1f7621']],
  shejiGardenGate:['结合南门实拍、园内导览和夏冬影像，区分三券门、两侧房屋、喷泉和入口广场。门洞净高、铺地细部和树位有估算。',parkMap,osm('南门附近',687754757),['园门与喷泉照片','https://www.meipian.cn/5n1f7621'],['园内实拍','https://m.mafengwo.cn/mweng/wengdetailssr/weng?id=1681685615038413']],
  shejiPeace:['按实景照片恢复石坊、跨间比例和屋顶轮廓。额枋字迹及石雕尚未逐项核对。',parkMap,['保卫和平坊照片','https://news.qq.com/rain/a/20211116A09Y5300']],
  shejiEastHall:['按园图及两季遥感区分中国营造学社旧址、游客中心及其附房。树下的檐线与开间待近景核实。',parkMap,osm('东侧房屋',687754759),osm('东侧附房',523763734)],
  shejiCorner:['公园西界按两季遥感区分多段排房与林下附房。靠墙小屋标高、瓦色和开窗为估算。',parkMap,osm('排房',478557024),osm('低屋',478557025)],
  duanWest:['端门西侧分列值房、红墙和西朝房。参照影像与照片恢复开敞的柱廊和台基。墙后窗扇及门洞尺寸含推算。',wear,osm('值房',638011747),osm('西朝房',637953173),['端门资料','https://baike.baidu.com/item/端门/16840817']],
  westStands:['根据地图和两季影像还原西侧两段观礼台与西端折角。阶梯高度、红墙细部与临时设施有估算。',osm('西观礼台',257208024),osm('观礼台东段',257208023),['现场照片','https://www.dotdotnews.com/a/202106/25/AP60d53ca5e4b0c070ccc408a7.html']],
  southSchool:['南长街西院按两季影像区分两处天井、相交的翼楼、坡顶和沿街院墙。层高、窗距与院内细节有估算。',osm('南侧院落',477732135),['南长街照片','https://www.sina.cn/news/detail/4577211921990590.html']],
  southTreeRows:['南长街沿线逐排分开低屋、前后院和临街墙面，保留空地和林带。两季影像用于核对屋面。树下低屋边角、门窗及脊高仍需近照。',osm('北侧院落',650989882),osm('中段院落',651770987),osm('南口房屋',651770986),['南长街街景','https://www.sina.cn/news/detail/4577211921990590.html']],
  squareWestHouse:['依据夏冬遥感复原西侧短房与东侧铺地，树冠和季节性设施的影响未排除。',osm('邻近院落',651770986)],
  wfDanRoof:['按照三块地图轮廓和两季遥感分开制作丹耀大厦沿街裙房、转角入口与后方两处楼体，保留退台和天井。照片来自不同年份，租户、招牌与设备布置仍有变化。',wfDanyao,commons('帅府园胡同','帅府园胡同.JPG'),commons('王府井亨得利','王府井亨得利.JPG'),osm('北侧凹口',258088926),osm('南侧转角',258088876),osm('临街商铺',258088793)],
  shangsiCourt:['按两季影像和地图折线分别制作东华门内院的条屋、折返房、小门和围墙，保留院内通车空间。车位线、屋脊高度和树下低房开口为推算。',osm('停车区',479246590),osm('东侧长房',649255114),osm('折形附房',419838326),osm('东院墙',42681358)],
  eastThree:['故宫博物院记载桥北有三座门。三门位置及桥面收分按各自地图轮廓制作。门罩样式、门扇状态、白石栏杆和桥面拱度为推算。',museum('东华门',236502),osm('中门',42681366),osm('西门',42681367),osm('东门',42681368),osm('中桥',685378545),commons('东华门内景','Forbiddencity_notopen06.JPG')],
  eastScreen:['南三所前影壁按地图走向和影像长度制作。琉璃壁心、须弥座与边饰借用宫内同类构件推算。',osm('影壁',43519305),museum('南三所',236452),commons('影壁照片条目','Forbiddencity_notopen05.jpg')],
  annalsStore:['东华门内长库的黄瓦屋顶及南侧两排灰瓦小房按两期影像分开处理。原地图标作“清代年鉴”，未核实现用途。木构和台阶参照故宫其他实拍，开间、檐高及门扇为估算。',osm('黄瓦长库',40478700),osm('南侧小房',40585918),osm('北侧小房',40585919),commons('同类柱廊与台阶','Forbiddencity_notopen09.jpg')],
  qianDongEast:['北墙沿地图折线布置，按北京三号两季影像恢复乾东五所夹道、宫墙转角与北横街两列灰顶。短房檐高和门面为推算。',museum('乾东五所',236577),osm('夹道短屋',40632376),osm('北墙',639122655),osm('北横街东值房',40606322)],
  wfHaoyou:['按影像区分商场、沿街短屋和后院。街景实拍拍摄于 2021 年，租户和店招可能变动，三处夏季棚位保留为露天空地。',osm('商场地块',838496660),commons('好友世界商场','Haoyou_Emporium_(20210601093811).jpg'),commons('街巷入口','Entrance_of_277_Wangfujing_St_(20210601093824).jpg')],
  wfArcade:['沿街铺面按实拍分别处理招牌、雨棚、柱跨和台阶。侧墙与院内小房受树影遮挡，部分构造为推算。',commons('279 至 281 号','279-281_Wangfujing_St_(20210601093727).jpg'),commons('283 号','283_Wangfujing_St_(20210601093703).jpg'),commons('289 号','289_Wangfujing_St_(20210601093700).jpg')],
  wfChafang:['参照王府井东侧历史店面照片还原沿街店招、门廊和檐口。当前商铺状态和背街高度仍待核实。',commons('吴裕泰','王府井吴裕泰.JPG'),commons('王府井街景','Wangfujing_Street_20160825-2.jpg'),osm('东侧建筑',331760774)],
  wfSouth:['对照两期影像分开喜悦购物中心采光顶和万豪行政公寓的三面楼翼。北京饭店外景可见邻楼局部。立面与设备高度仍在核对。',osm('王府井喜悦购物中心',233692527),osm('北京万豪行政公寓',233692528),commons('王府井喜悦','WFJ_Xiyue_and_Beijing_Hotel_Block_A_20251002160541.jpg'),commons('南口','Wangfujing_Street_from_Oriental_Plaza_20251002155933.jpg')],
  wfBook:['根据两期影像区分书店两段屋面和工美大厦的瓦顶及设备井。不同年代实拍用于复核主立面，临街商铺及广告可能已经更改。',osm('王府井书店',146633673),osm('工美大厦',331760888),commons('王府井书店','201611_Wangfujing_Bookstore_exterior.jpg'),commons('工美大厦','Gongmei_Emporium_(20230313144940).jpg'),commons('工美入口','Entrance_of_Gongmei_Emporium_(20220105183226).jpg')],
  shangsi:['沿用地图的上驷院名称。长屋按南北向灰瓦屋脊建模，两季影像分辨南部的多排短屋。外廊、开窗、石阶、背面和屋高依周围建筑推算。',osm('上驷院',40544226),osm('南排房',653251438),osm('东侧折墙',653251437),museum('东华门及周边',236502)],
  shangsiStele:['依两季影像和碑亭轮廓制作攒尖屋顶、柱架和石碑。碑文无近照，保留素面。宝顶、栏饰和碑座尺寸为推算。',osm('碑亭',40585915),museum('东华门及周边',236502)],
  shangsiField:['两期影像显示红绿相间的球场。按地图运动场地定位，撤去北侧旧轮廓挤出的房屋。场线、篮架尺寸及地面颜色为估计。',osm('球场',649255319),osm('北侧旧轮廓',649255320)],
  innerWings:['内廷三宫沿用原有殿身，依院方图录和地图核对弘德殿、昭仁殿及两侧庑房。树影下的短墙、开窗及部分标高为推算。',museum('乾清宫',236472),museum('弘德殿',236553),museum('昭仁殿',236581),museum('交泰殿',236467),museum('坤宁宫',236487)],
  qianBronze:['按乾清宫图录增补月台上的铜龟、铜鹤、日晷及嘉量。器物位置、姿态和纹样为近似，不另计为楼宇。',museum('乾清宫',236472),museumPhoto('乾清宫月台','dc/2568%5B1024%5D')],
  beichiSouth:['按两期遥感与地图核对北池子大街沿河院落。影像可区分院落和两坡屋面，将误合成高层的多排矮屋拆开。街拍用来比对院墙、门和瓦色。开窗、棚顶和树下屋角为估算。',osm('北池子大街',25081384),osm('南段院落',369969388),osm('北院',419838133),['北池子大街实拍','https://www.sohu.com/a/277348996_184435'],['沿街房舍照片','https://baike.baidu.com/tashuo/browse/content?id=287cbd9a5e6f7daeaaf470c3']],
  imperialNorth:['御花园北部按院方图录、两期影像和地图分设门、亭、桥、楼及山石。树位和亭顶高度为推算，石峰轮廓经过简化。',museum('御花园',236519),museum('位育斋',236445),museum('澄瑞亭',236443),museum('顺贞门',236543)],
  yujing:['御景亭坐落于堆秀山上，按图录区分叠石、石阶、通道和亭顶，缝隙与山体尺度未实测。',museum('御景亭',236490),museumPhoto('堆秀山','2020/04/17/s5e998c8cb3f9d'),osm('御景亭',42424174)],
  chengrui:['澄瑞亭与浮碧亭分别布置在成对的水池及桥面上，廊间开口、临池栏杆和屋面尺寸含估算。',museum('澄瑞亭',236443),museumPhoto('澄瑞亭','dc/7906'),osm('澄瑞亭',40795243),osm('浮碧亭',40795241)],
  yucui:['对照院方照片区分玉翠亭和凝香亭的位置与顶式。坐凳、木构纹样及檐口尺寸近似。',museum('玉翠亭和凝香亭',236444),osm('玉翠亭',42424162),osm('凝香亭',42424137)],
  yanhui:['按楼阁图录设置上下两层、廊柱和栏杆。立面分格、出檐及题字均有估算。',museum('延晖阁',236489),museumPhoto('延晖阁','2020/04/17/s5e998976bd09f'),osm('延晖阁',40795238)],
  shunzhen:['按顺贞门和两侧院墙轮廓布置开放通道、门罩及门扇。当前开放状态待核。',museum('顺贞门',236543),osm('顺贞门',639122654)],
  qinan:['御花园中轴依故宫博物院图录及两期影像放置钦安殿与天一门。匾额、檐高和四神祠细部为近似。',museum('钦安殿',236494),museum('天一门',236541),museum('四神祠',236488),osm('钦安殿',40795244)],
  wanchun:['御花园东西两亭按各自平面区分，另参考东西井亭图录。彩饰、栏杆及瓦件细部含估计。',museum('万春亭和千秋亭',236521),museum('东井亭',236530),museum('西井亭',236499),osm('万春亭',685673149),osm('千秋亭',685673150)],
  jiangxue:['按院方照片和影像分别复原绛雪轩及养性斋的屋顶、立面和旁侧走廊，树下局部、花纹和后窗为推算。',museum('绛雪轩',236466),museum('养性斋',236468),osm('绛雪轩',40795246),osm('养性斋',40795247)],
  kunningGate:['依图录和屋脊投影区分坤宁门、围墙和两侧附屋，门扇位置与瓦顶高度为估计。',museum('坤宁门',236582),osm('坤宁门',639060881)],
  neigeHall:['故宫博物院记载大堂与东西两厢各三间，黄琉璃瓦硬山顶。耳房各四间，灰瓦硬山顶。以院方实拍、地图和两期影像核对朝向与间隔。高度及后侧开窗近似。',museum('内阁大堂',236523),museumPhoto('大堂院落','dc/8036'),osm('内阁大堂',40478527)],
  hongben:['依据故宫博物院记载及照片处理内阁大库的砖石外墙和铁窗，区分红本库与实录库。细部尺寸及库前地面含估算。',museum('内阁大库',236579),museumPhoto('库房','dc/8358'),osm('红本库',40478520),osm('实录库',40478521)],
  luanjia:['根据院方资料复原东库五间、南库十间及北侧随门房六间。使用两期影像和地图核对院落。随门房受树冠遮挡，局部轮廓、门窗和檐高为推算。',museum('銮驾库',236525),museumPhoto('銮驾库','dc/8037'),osm('南库',40478517),osm('东库',40478518),osm('随门房',40585917)],
  taiyiyuan:['南三所以东五排房屋以地图轮廓定位，夏冬影像核对屋脊间隔、树列与通路。太医院和御药房沿用地图名称，现用途未核。门窗、廊深、高度和瓦色参考邻院实拍推算，照片未直接拍到这五排房屋。',osm('太医院',40544906),osm('中排房',40544907),osm('御药房',40544908),osm('南附房',40544879),osm('南倒座',40544878),museum('相邻南三所',236452),museumPhoto('邻院门窗','dc/7996'),museumPhoto('邻院廊柱','dc/7997')],
  neizuo:['内左门、东影壁和门内附房分别按图绘制。影壁和门顶参考乾清门院落实拍，附房入口、匾额细部及灰瓦颜色含推算。',museum('乾清门',236473),museumPhoto('乾清门前','2020/11/17/s5fb36b5c3db52'),osm('内左门',42623315),osm('东影壁',638807612)],
  twinCanopy:['两期影像都能分辨棚间空隙。按位置分开建立两座浅色棚，保留南侧通道。支撑间距和檐高为估计。',osm('北侧参照房屋',642560665)],
  eastGardenWall:['按围墙线及影像内可见的黄瓦墙帽还原长墙。树下遮挡部分和檐高为推算。',osm('院墙',41657447)],
  southHomes:['南池子南排院与中北院按两季影像拆分多列屋脊，保留院落与过道。西侧两段浅棚和东北短房的轮廓、门窗位置及高度含估算。',osm('南排院',331760920),osm('中院',331760700),['南池子沿街照片','https://www.sohu.com/a/685741281_121724817'],['南池子大街实拍','https://www.douban.com/note/811792368/']],
  eastCourtRow:['东朝房后区按两期影像区分玻璃小房、短屋、红色场地和露天停车位。树冠下的低屋只恢复可见范围。',osm('东朝房',638170124),osm('小房',625785863),['朝房外场地实拍','https://www.douyin.com/video/7630641968661792763']],
  southMoatGrove:['太庙北墙外根据夏冬两期影像恢复步道走向，区分河岸、绿地和林间空隙。树冠及林下设施位置为估计。',osm('太庙祧庙',60540211),['太庙庭院实拍','https://www.meipian.cn/3djj1ogk']],
  tianlun:['按酒店外观、屋顶影像和地图分别建立天伦王朝酒店的中庭、西立面和转角入口。灯市口对街楼单独建模。后窗、层高和装饰为估算。',osm('天伦王朝酒店',240529357),osm('对街楼',178326052),['天伦王朝酒店','https://www.sunworlddynastyhotel.cn/'],['酒店街角实景','https://dimg04.c-ctrip.com/images/1mc5w12000sk8qedyACA3_R_960_660_R5_D.jpg']],
  qiandong:['乾东五所按院方资料分别建立三进院落、东西厢房、井亭、院门和连墙。天穹宝殿与天穹门按各自屋面和入口建模。院内局部标高、连门、彩画与树位含估算。',museum('故宫建筑图录',236577),museum('故宫建筑图录',236542),museumPhoto('屋面及门窗','dc/8248'),museumPhoto('院落实景','dc/8397')],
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
refs.jingshi=refs.tianqiong=refs.tianqiongGate=refs.qiandong
refs.ningFarWest=refs.ningFarEast=refs.ningshouGarden
refs.taimiaoEast=refs.taimiaoBack=refs.taimiaoFull=refs.taimiaoHall
refs.taimiaoGlaze=refs.taimiaoGate
refs.yueshi=refs.changyinCourt=refs.changyin
refs.concertNorth=refs.concertAll=refs.concertMain
refs.touhu=refs.laijinyu
refs.orientalWest=refs.orientalHotel=refs.oriental
refs.beijingEast=refs.beijingGrand=refs.beijingNuo=refs.beijingHotel
refs.tianlunEntry=refs.dengshi=refs.tianlun
refs.wfJoy=refs.wfMarriott=refs.wfSouth
refs.wfArts=refs.wfBook
refs.shangsiLane=refs.shangsi
refs.wfDanSide=refs.wfDanShops=refs.wfDanRoof
refs.xiliClose=refs.xili
refs.shejiArch=refs.shejiSouthWest=refs.shejiGardenGate
refs.outerWest=refs.duanWest
refs.westCheck=refs.westStands
refs.southStreetWest=refs.southSchool
refs.southStreetYard=refs.southStreetSouth=refs.southStreetEnd=refs.nanStreetLane=refs.southTreeRows
refs.shangsiEast=refs.shangsiCourt
refs.eastBridges=refs.eastBridgeRail=refs.eastThree
refs.annalsSouth=refs.annalsStore
refs.qianDongWall=refs.northBend=refs.northRooms=refs.qianDongEast
refs.wfGap=refs.wfPortal=refs.wfHaoyou
refs.qianDial=refs.qianBronze
refs.hongde=refs.zhaoren=refs.jinghe=refs.longfu=refs.innerWings
refs.yxRear=refs.yxYong
refs.yxDoor=refs.yxCrane=refs.yxYi
refs.yxDeer=refs.yxChu
refs.yxTheatre=refs.yxTiYuan
refs.yxWell=refs.yxChang
refs.wfWardLane=[refs.wfOldWards[0],osm('老楼南巷',1498592386),...refs.wfOldWards.slice(1)]
refs.sfCourt=refs.sfMain=refs.sfRear=refs.sfStage
refs.chongGate=refs.chongNorth=refs.chongCore
refs.chongCookBack=refs.chongNorthWall=refs.chongCook
refs.shouFront=refs.shouVeranda=refs.shouReturn=refs.shouRock=refs.shouCore
refs.yingEntry=refs.yingDoor=refs.yingStone=refs.yingYard=refs.yingHall
refs.cityGodFront=refs.cityGodRear=refs.cityGod
refs.ningheYard=refs.ningheSouth=refs.ninghe
refs.qiheWest=refs.qiheCourt=refs.qiheEast=refs.qiheNorth
refs.manxinRear=refs.manxin
refs.beiheyanSouth=refs.beiheyanFlats
refs.jingSouthSteps=refs.jingshanGate
refs.jingWestWing=refs.jingEastWing
refs.qiWangUp=refs.qiWangYard=refs.qiWang
refs.yuPorch=refs.yuDragons=refs.yuRear=refs.yuHua
refs.baoHua=refs.zhongInner=refs.zhongZheng
refs.fuChen=refs.huiFeng=refs.jianFu
refs.jingYi=refs.yanChun=refs.yanEntry=refs.ningHui=refs.jianGarden
refs.northBankCourt=refs.northBankRiver=refs.northBankSouth=refs.northBankPlan=
  refs.northBankRoad=refs.northBankStreet=refs.northBankLawn=refs.northBankYard
refs.wfTaoRoof=refs.wfTao
refs.wfDentSouth=refs.wfDental
refs.dgGate=refs.dgSecond=refs.dgTower=refs.dgDrum=refs.dgMain=refs.dgAll=refs.dgYard
refs.jgWestOffices=refs.jgWestBack=refs.jgWestFront
refs.stoneCorner=refs.stoneWest=refs.stoneCourt=refs.stoneLane=refs.stoneBend=
  refs.stoneWater=refs.stoneYard=refs.stoneNorth=refs.stoneBack=refs.stoneMouth
refs.caochangWest=refs.caochangSouth=refs.kangjianInner=refs.kangjianGate=refs.fuqiangNorth=refs.fuqiangGate=
  refs.kangjianRoof=refs.kangjianEast=refs.kangjianSouth=refs.fengfuNorth=refs.fuqiangSouth=refs.kangjianWest
refs.beiheyanFlats.push(['小区立面','https://m.xflapp.com/xiaoqu/bj-6587273785815073027.html'],['住宅细部','http://www.fapai.cn/house/110356'])
refs.qiheFacade=refs.beiheyanFlats
refs.wfTao.push(...refs.wfTaohui.slice(2))
refs.wfPressBook=refs.wfPressRidge=refs.wfPress
refs.wfDengCourts=refs.wfCampusEast
refs.dengshiEast=refs.dengshiInner=refs.fengfuEast=refs.fengfuWest=refs.dengshiWest
refs.xilaEast=refs.xilaCorner=refs.xilaFlats=refs.xilaSouth=refs.xilaCourt=refs.xilaYard=refs.xilaNorth
refs.jianchaCourt=refs.jianchaRear=refs.jianchaYard=refs.jianchaSouth=refs.jianchaEast=refs.jianchaStreet=refs.jianchaMain
refs.jianganNorth=refs.jianganWest=refs.jianganLane=refs.jianganSouth=refs.jianganEast=refs.jianganCourt=refs.jianganChen
refs.erqiSports=refs.erqiWest=refs.erqiYard=refs.erqiLane=refs.erqiCorner=refs.erqiNorth=refs.erqiSouth=
  refs.erqiRear=refs.erqiEastYard=refs.erqiEastRear=refs.erqiEast
refs.jingWanchunRail=refs.jingWanchunRoof=refs.jingWanchunDeck=refs.jingWanchun
refs.jingGuanmiaoDoor=refs.jingGuanmiao
refs.jingJifangTop=refs.jingJifang
refs.jingZhoushangUp=refs.jingZhoushang
refs.waterRoof=refs.waterPoem
refs.qianSheng=refs.wanWing=refs.wanLawn=refs.wanShan
refs.westBank=refs.westGreen=refs.westBay
refs.northQuiet=refs.northTemple
refs.northOffset=refs.northTwins=refs.northTurns=refs.northRows=refs.northService=
  refs.northLane=refs.northHutong=refs.northYard=refs.northParallel
refs.jianchaPort=refs.jianchaGate=refs.jianchaMain
refs.chenGate=refs.jianganChen
refs.yiNian=refs.juXiang=refs.xiaZhu=refs.fengZe
refs.qinZheng=refs.xiSouth=refs.xiBa
refs.xiangLuan=refs.hanYuan=refs.renYu=refs.yingTai
refs.southAngle=refs.southWater=refs.southInner=refs.southPairs=refs.southRow=refs.southCourts=
  refs.southCorner=refs.southYard=refs.southEnd=refs.southStrip
refs.donghuaShopNorth=refs.donghuaMid=refs.donghuaNorthEast=refs.donghuaShops=refs.donghuaShopSouth=
  refs.donghuaYard=refs.donghuaWest=refs.donghuaFlats=refs.donghuaFlatsWest=refs.donghuaFlatsEast=
  refs.donghuaBack=refs.donghuaFrontage
refs.jingWestLodge=refs.jingWest50
refs.jingWestSide=refs.jingSouthwest=refs.jingWestTurn
refs.jingWestGables=refs.jingWestNorth
refs.jingRedCorner=refs.jingWestWall=refs.jingSouthSheds
refs.guJi=refs.guJiDoor=refs.guJiWing=refs.guJiNorth=refs.guJiEast=refs.wenJinBridge=refs.wenjinCourtTrees=refs.wenJin
refs.westReturn=refs.zhonghaiWestCourts=refs.wenjinTennisBank=refs.westClinic
refs.wuCheng=refs.xiLiTang=refs.ziGuang
refs.chengGuang=refs.beiNorth=refs.beihaiSouthWall=refs.tuanCheng
refs.beiGate=refs.beiWall=refs.qingFeng=refs.beiYongAn=refs.beiSouth
refs.northEast=refs.northGreen=refs.northAlleys=refs.northTiles=refs.northParallel
refs.puduGate=refs.puduCourt=refs.puduRear=refs.puduHall
refs.puduNorth=refs.puduEast=refs.puduEastSouth=refs.puduNorthWest=refs.puduWestLane=
  refs.puduWestYard=refs.puduFront=refs.puduWest
refs.nanheCorner=refs.nanheFlats=refs.nanheNorthYard=refs.nanheInner=refs.nanheMiddle=refs.nanheCourt=
  refs.nanheEastYard=refs.nanheSouthWest=refs.nanheSouth=refs.nanhePudu=refs.nanheWest
refs.wfCapitalDoor=refs.wfCapitalRoof=refs.wfCapitalCourt=refs.wfCapital
refs.wfRenAerial=refs.wfRen
refs.wfGuardianStreet=refs.wfGuardianSky=refs.wfGuardian
refs.wfPrimeNorth=refs.wfPrimePlot=refs.wfPrime
refs.jianchaMain.push(['光明网 · 正面','https://m.gmw.cn/2022-04/20/content_1302909562.htm'],['新华网 · 门廊','https://www.news.cn/20240812/c9c7ebe5285048ec8222e107c911d6bd/c.html'])
refs.zhinanEast=refs.zhinanGate=refs.zhinanYard=refs.zhinanWest=refs.zhinanLane=refs.zhinanFlat=refs.zhinanCourt=refs.zhinanRow=refs.zhinanSouth=refs.zhinanRear=refs.zhinanNorth
refs.nanyuanNorthEast=refs.nanyuanLane=refs.nanyuanRow=refs.nanyuanWest=refs.nanyuanCourt=refs.nanyuanEast=refs.nanyuanCorner=refs.nanyuanYard=refs.nanyuanMid=refs.nanyuanFlatWest=refs.nanyuanFlatEast=refs.nanyuanRear=refs.nanyuanNorth
refs.nanbeiEast=refs.nanbeiCourt=refs.nanbeiRow=refs.nanbeiLane=refs.nanbeiMiddle=refs.nanbeiSouthWest=refs.nanbeiSouthEast=refs.nanbeiRiverside=refs.nanbeiWest
refs.nanhuaNorthEast=refs.nanhuaRow=refs.nanhuaEast=refs.nanhuaWest=refs.nanhuaMid=refs.nanhuaRear=refs.nanhuaCourt=refs.nanhuaSouth=refs.nanhuaRiverside=refs.nanhuaNorth
refs.donganCourt=refs.donganRear=refs.donganWest=refs.donganEast=refs.donganSouth=refs.donganYard=refs.donganLane=refs.donganFront=refs.donganNorth
refs.donganCorner=refs.donganMiddle=refs.wfCentral
refs.wfSchoolCourt=refs.wfSchoolRoof=refs.wfSchool
refs.wfSchoolNorth=refs.wfSchoolGate=refs.wfSchoolLanes
refs.wfSchoolShop=refs.wfSchoolWest
refs.westParkTurn=refs.westParkArbour
refs.westApproachLane=refs.westApproachStone=refs.chaofang
refs.ytHanHall=refs.ytEastCourt=refs.ytWestCourt=refs.ytSouthBend=refs.ytPengLai=refs.ytYingXun=refs.ytQuay=refs.ytSouthPan
refs.ytXinHuaDetail=refs.ytWall=refs.ytFive=refs.ytXinHua
refs.ytEastGarden=refs.ytCourtNorth=refs.ytCourtSouth=refs.ytLongRows=refs.ytSouthCorner=refs.ytEastBank
refs.ytOfficeWest=refs.ytSouthLaneW=refs.ytSouthLaneC=refs.ytSouthLaneE=refs.ytLaneEnd=refs.ytOfficeEast
refs.shaLaneNorth=refs.shaLaneWest=refs.shaLaneRear=refs.shaLaneEast=refs.shaLaneStreet=refs.shaLaneMid=refs.shaLaneRow=refs.shaLaneSouthWest=refs.shaLaneSouth=refs.shaLaneSouthEast=refs.shaLaneBuilding=refs.shaLaneCorner
refs.yinzhaNorth=refs.yinzhaNorthEast=refs.yinzhaHospital=refs.yinzhaHall=refs.yinzhaRear=refs.yinzhaCourt=refs.yinzhaStreet=refs.yinzhaSouth=refs.yinzhaMiddle=refs.yinzhaEast=refs.yinzhaDoor=refs.yinzhaWest
refs.qiNorthCourt=refs.qiNorthEastRear=refs.qiNorthFlats=refs.qiNorthSchool=refs.qiNorthSchoolGate=refs.qiNorthWest=refs.qiNorthStreet=refs.qiNorthStadium=refs.qiNorthEast=refs.qiNorthSouthGate=refs.qiNorthSouthWest=refs.qiNorthFacade=refs.qiNorthWestRear
refs.cuiNorthEast=refs.cuiNorthNorthWest=refs.cuiNorthRow=refs.cuiNorthLane=refs.cuiNorthWest=refs.cuiNorthCourt=refs.cuiNorthSouth=refs.cuiNorthRear=refs.cuiNorthNorth
refs.dongchangNorth=refs.dongchangEast=refs.dongchangCourt=refs.dongchangNorthLane=refs.dongchangRear=refs.dongchangWest=refs.dongchangStreet=refs.dongchangSouth=refs.dongchangCui
refs.caoWestNorth=refs.caoWestMid=refs.caoWestFront=refs.caoWestSouth=refs.caoWestCorner=refs.caoWestCourt
refs.caoEastNorthEast=refs.caoEastCorner=refs.caoEastWest=refs.caoEastMid=refs.caoEastEast=refs.caoEastSouthWest=refs.caoEastSouth=refs.caoEastNorth
refs.koudaiNorthEast=refs.koudaiEast=refs.koudaiWest=refs.koudaiMiddle=refs.koudaiRow=refs.koudaiSouthWest=refs.koudaiSouthEast=refs.koudaiLane=refs.koudaiSouth=refs.koudaiNorth
refs.bhDagoba=refs.bhShanYin=refs.bhWhite
refs.bhTerrace=refs.bhZhengJue=refs.bhPuAn
refs.bhGates=refs.bhFaLun
refs.bhQingXiao=refs.bhWestCourt
refs.bhGallery=refs.bhLongWalk=refs.bhPier=refs.bhYiLan
refs.bhSlope=refs.bhEastCourt
refs.wfDuofuGate=refs.wfDuofuCampus=refs.wfDuofu
refs.wfDuofuRed=refs.wfDuofuStreet=refs.wfDuofuCourts
refs.wfCourtsAvenue=refs.wfCourtsRes=refs.wfCourtsWest=refs.wfCourtsLow=refs.wfCourtsNorth
refs.duanKuWest=refs.duanKuCourt=refs.duanKuMiddle=refs.duanKuLane=refs.duanKuEast=refs.duanKuBack=refs.duanKuNorth
refs.archiveYardWest=refs.archiveYardEast=refs.archiveYardStele=refs.archiveYardEntry=refs.archiveYardGate=refs.archiveYardSouth=refs.archiveYardLane=refs.archiveYardBack=refs.archiveYardCourt
refs.riverNorthWest=refs.riverNorthRoof=refs.riverNorthSouth=refs.riverNorthRear=refs.riverNorthNorth
refs.nanWanWestRear=refs.nanWanWestCourt=refs.nanWanWestCorner=refs.nanWanWestLane=refs.nanWanWestGarden=refs.nanWanWestNorth
refs.nanWanEastCorner=refs.nanWanEastLane=refs.nanWanEastCourt=refs.nanWanEastSouth=refs.nanWanEastGarden=refs.nanWanEastNorth
refs.chenGuangWest=refs.chenGuangRear=refs.chenGuangCourt=refs.chenGuangSouth=refs.chenGuangPark=refs.chenGuangWall=refs.chenGuangNorth
refs.eastChangHallFront=refs.eastChangHallEast=refs.eastChangHallStreet=refs.eastChangHallSide=refs.eastChangHallCourt=refs.eastChangHallRear=refs.eastChangHallLane=refs.eastChangHallWest
refs.stgGlass=refs.stgCanal=refs.stgSouth=refs.stgNorth=refs.stgEast=refs.stgWest=refs.stgDome
refs.stgOval=refs.stgRamp=refs.stgPlaza
refs.stgRotundaN=refs.stgRotunda
refs.stgTwin=refs.stgElbow=refs.stgUHall=refs.stgLane13=refs.stgLane14=refs.stgLane15=refs.stgLane16=refs.stgLane17=refs.stgLane18=refs.stgLane19=refs.stgLane20=refs.stgLane21=refs.stgLane22=refs.stgLane23=refs.stgLane24=refs.stgLane25=refs.stgLane26=refs.stgLane27=refs.stgLane28=refs.stgLane29=refs.stgLane30=refs.stgLane31=refs.stgLane32=refs.stgLane33=refs.stgLane34=refs.stgLane35=refs.stgLane36=refs.stgLane37=refs.stgLane38=refs.stgLane39=refs.stgLane40=refs.stgLane41=refs.stgLane12
refs.wfWangfu77Entry=refs.wfWangfu77Lane=refs.wfWangfu77Courts=refs.wfWangfu77
refs.ghColumn=refs.ghSquare
refs.ghSouth=refs.ghSquare
refs.ghNorth=refs.ghSquare
refs.ghWest=refs.ghSquare
refs.ghLight=refs.ghSquare
refs.ghUpper=refs.ghSquare
refs.ghBird=refs.ghSquare
refs.ghLane=refs.ghRoad
refs.ghPatio=refs.ghCourt
refs.ghHotel=refs.ghSide
refs.ghBankN=refs.ghBank
refs.nmPlaque=refs.nmMain
refs.nmRoof=refs.nmMain
refs.nmNorth=refs.nmMain
refs.nmSouth=refs.nmMain
refs.nmEast=refs.nmMain
refs.nmWing=refs.nmMain
refs.nmRail=refs.nmForecourt
refs.nmMonumentS=refs.nmMonument
refs.nmRelief=refs.nmMonument
refs.nmMemorialS=refs.nmMemorial
refs.nmMemorialE=refs.nmMemorial
refs.jingXiEntry=refs.jingXiReader
refs.jingXiRoof=refs.jingXiInside=refs.jingXiMen
refs.jingXiLane=refs.jingXiCourt=refs.jingXiLodge
refs.jingXiWall=refs.jingXiRow
refs.zhiZhuCourtPool=refs.zhiZhuCourtGate=refs.zhiZhuCourtWall=refs.zhiZhuCourtRear=refs.zhiZhuCourtSouth=refs.zhiZhuCourtHall
refs.songZhuCourtLane=refs.songZhuCourtEast=refs.songZhuCourtWest=refs.songZhuCourtHall=refs.songZhuCourtBack=refs.songZhuCourtCorner=refs.songZhuCourtRiver=refs.songZhuCourtSouth=refs.songZhuCourtNorth
refs.shaRearRowEast=refs.shaRearRowLane=refs.shaRearRowCourt=refs.shaRearRowWest=refs.shaRearRowRoof=refs.shaRearRowCorner=refs.shaRearRowSouth=refs.shaRearRowSide=refs.shaRearRowRear=refs.shaRearRowNorth
refs.pkuRedDoor=refs.pkuRedFront=refs.pkuRedEast=refs.pkuRedRear=refs.pkuRedGarden=refs.pkuRedNorth=refs.pkuRedWest=refs.pkuRedHall
refs.jingEastCourtWest=refs.jingEastCourtCourt=refs.jingEastCourtMiddle=refs.jingEastCourtLane=refs.jingEastCourtRow=refs.jingEastCourtRear=refs.jingEastCourtSouth=refs.jingEastCourtNorth
refs.beiHeClassHall=refs.beiHeClassGate=refs.beiHeClassSchool=refs.beiHeClassCourt=refs.beiHeClassRear=refs.beiHeClassSouth=refs.beiHeClassNorth
refs.artTheatreWest=refs.artTheatreEast=refs.artTheatreHotel=refs.artTheatreHotelFront=refs.artTheatreTheatre=refs.artTheatreStage=refs.artTheatreFactory=refs.artTheatreRear=refs.artTheatreSouth=refs.artTheatreNorth
refs.artBackLaneRear=refs.artBackLaneNorth=refs.artBackLaneCorner=refs.artBackLaneHouse=refs.artBackLaneMiddle=refs.artBackLaneLane=refs.artBackLaneSouth=refs.artBackLaneEast=refs.artBackLaneWest
refs.artWestYardCourt=refs.artWestYardHouse=refs.artWestYardMid=refs.artWestYardLane=refs.artWestYardSouth=refs.artWestYardEast=refs.artWestYardNorth
refs.artMuseumPortal=refs.artMuseumPavilion=refs.artMuseumWest=refs.artMuseumEast=refs.artMuseumBack=refs.artMuseumLane=refs.artMuseumNorth=refs.artMuseumHall
refs.zhengYiNorthSide=refs.zhengYiNorthCourt=refs.zhengYiNorthNorth=refs.zhengYiNorthRear=refs.zhengYiNorthSouth=refs.zhengYiNorthWest
refs.oldEmbassyFront=refs.oldEmbassyNorth=refs.oldEmbassyEast=refs.oldEmbassySouth=refs.oldEmbassyLane=refs.oldEmbassyHall
refs.ruianHotelSouth=refs.ruianHotelCourt=refs.ruianHotelRow=refs.ruianHotelWest=refs.ruianHotelNorth
refs.jiaoWestCourt=refs.jiaoWestSide=refs.jiaoWestWest=refs.jiaoWestLane=refs.jiaoWestSouth=refs.jiaoWestEast=refs.jiaoWestHall
refs.jiaoEastRear=refs.jiaoEastCourt=refs.jiaoEastLane=refs.jiaoEastRow=refs.jiaoEastBank=refs.jiaoEastBankSide=refs.jiaoEastSouth=refs.jiaoEastEast=refs.jiaoEastNorth
refs.jiaoSouthCourt=refs.jiaoSouthRear=refs.jiaoSouthMid=refs.jiaoSouthLane=refs.jiaoSouthEast=refs.jiaoSouthSouth=refs.jiaoSouthWest
refs.wfChangAnPediment=refs.wfChangAnWall=refs.wfChangAn
refs.wfChangAnGarden=refs.wfChangAnBlue
refs.wfImmigrationDoor=refs.wfImmigrationRear=refs.wfImmigration
refs.wfCommerceRoof=refs.wfCommerceDoor=refs.wfCommerceWest=refs.wfCommerceGardens=refs.wfCommerceEast=refs.wfCommercePlay=refs.wfCommerceCorner=refs.wfCommerce
refs.wfShuaiEast=refs.wfShuaiPark=refs.wfShuaiBook=refs.wfShuaiPath=refs.wfShuaiSouth
refs.nmText=refs.nmMonument
refs.nmTowerSign=refs.nmMain
refs.nmFigures=refs.nmMemorial
refs.stgTrack=refs.stgCourt
refs.jingShouPlan=refs.jingShouEast=refs.jingShouWest=refs.jingShouFront=refs.jingShouRoof=refs.jingShouHall
refs.jingShouTablet=refs.jingShouDoor
refs.jingShouPavilion=refs.jingShouStele
refs.jingShouCoffers=refs.jingShouGate
refs.jingShouKitchen=refs.jingShouWing
refs.jingShouCourt=refs.jingShouYard
refs.jingShouArch=refs.jingShouEntry
refs.jingShouLattice=refs.jingShouThree=refs.jingShouFang
refs.wfMichaelDoor=refs.wfMichaelSpire=refs.wfMichaelNave=refs.wfMichael
refs.wfMichaelEast=refs.wfMichaelOpposite=refs.wfMichaelSchool=refs.wfMichaelBlocks
refs.wfLegationGate=refs.wfLegationGarden=refs.wfLegationWest=refs.wfLegationSouth=refs.wfLegation
refs.wfFriendshipSide=refs.wfFriendship
refs.wfCapitalHotelEntry=refs.wfCapitalHotelCourt=refs.wfCapitalHotel
refs.wfTaijiHotel=refs.wfTaijiLane=refs.wfTaijiMiddle=refs.wfTaijiNorth=refs.wfTaijiResidence=refs.wfTaijiSouth=refs.wfTaiji
refs.wfBJHospitalCourt=refs.wfBJHospitalLane=refs.wfBJHospitalNorth=refs.wfBJHospitalSouth=refs.wfBJHospital
refs.qmOffice=refs.qmOfficeYard=refs.qmAnnex=refs.qmCongress
refs.qmPageN=refs.qmPage
refs.qmMall=refs.qmHutong=refs.qmRoast=refs.qmTai=refs.qmQuanye
refs.qeArrow=refs.qeOpen=refs.qeGate
refs.qeArchN=refs.qeAvenue=refs.qeAvenueE=refs.qeCoffee=refs.qeTea=refs.qeTianfu=refs.qeArch
refs.qeMiniso=refs.qeSweets=refs.qeWax=refs.qeArch
refs.qeClock=refs.qeRailN=refs.qeLodge=refs.qeStationSign=refs.qeRail
refs.qeExpoE=refs.qeExpo
refs.qmCourt02=refs.qmCourt03=refs.qmCourt04=refs.qmCourt05=refs.qmCourt10=refs.qmCourt12=refs.qmCourt00
refs.qmCourt13=refs.qmCourt14=refs.qmCourt15=refs.qmCourt20=refs.qmCourt22=refs.qmCourt23=refs.qmCourt00
refs.qmCourt24=refs.qmCourt25=refs.qmCourt32=refs.qmCourt33=refs.qmCourt34=refs.qmCourt35=refs.qmCourt00
refs.qmCourt41=refs.qmCourt42=refs.qmCourt43=refs.qmCourt44=refs.qmCourt45=refs.qmNW=refs.qmCourt00
refs.qmSW=refs.qmCourt00
refs.qeCourt01=refs.qeCourt02=refs.qeCourt03=refs.qeCourt04=refs.qeCourt05=refs.qeCourt11=refs.qeCourt00
refs.qeCourt12=refs.qeCourt13=refs.qeCourt14=refs.qeCourt15=refs.qeCourt20=refs.qeCourt21=refs.qeCourt00
refs.qeCourt22=refs.qeCourt23=refs.qeCourt24=refs.qeCourt25=refs.qeCourt30=refs.qeCourt31=refs.qeCourt00
refs.qeCourt32=refs.qeCourt33=refs.qeCourt34=refs.qeCourt35=refs.qeCourt41=refs.qeCourt43=refs.qeCourt00
refs.qeCourt44=refs.qeCourt45=refs.qeNE=refs.qeSE=refs.qeCourt00
refs.jiAnRightLane=refs.jiAnRightNorth=refs.jiAnRightRoof=refs.jiAnRightWest=refs.jiAnRightSouth=refs.jiAnRightCorner
refs.jiAnLeftLane=refs.jiAnLeftRoof=refs.jiAnLeftCourt=refs.jiAnLeftSouth=refs.jiAnLeftNorth
refs.naFuLaneFront=refs.naFuLaneLane=refs.naFuLaneCourt=refs.naFuLaneCorner=refs.naFuLaneNorth
refs.songNorthBack=refs.songNorthWest=refs.songNorthEast=refs.songNorthCourt=refs.songNorthLane=refs.songNorthCorner=refs.songNorthRoof
refs.songNorthSouth=refs.songNorthRoof
refs.sanYanWestGate=refs.sanYanWestEast=refs.sanYanWestLane=refs.sanYanWestSouth=refs.sanYanWestRear=refs.sanYanWestNorth
refs.sanYanMidEast=refs.sanYanMidCourt=refs.sanYanMidLane=refs.sanYanMidSouth=refs.sanYanMidBack=refs.sanYanMidWest
refs.sanYanEastNorth=refs.sanYanEastLane=refs.sanYanEastCourt=refs.sanYanEastSouth=refs.sanYanEastEast=refs.sanYanEastWest
refs.jingShanShopFront=refs.jingShanShopLane=refs.jingShanShopCourt=refs.jingShanShopRow=refs.jingShanShopDoor=refs.jingShanShopWest=refs.jingShanShopNorth
refs.jingShanShopSouth=refs.jingShanShopCorner=refs.jingShanShopNorth
refs.jingShanRowRoof=refs.jingShanRowLane=refs.jingShanRowWest=refs.jingShanRowSouth=refs.jingShanRowNorth
refs.universityLaneRow=refs.universityLaneCourt=refs.universityLaneHall=refs.universityLaneWest=refs.universityLaneSouth=refs.universityLaneGate=refs.universityLaneNorth
refs.universityLaneEast=refs.universityMathFront=refs.universityMathPorch=refs.universityMathBack=refs.universityLaneNorth
refs.gaoFangNorthCourt=refs.gaoFangNorthLane=refs.gaoFangNorthRoof=refs.gaoFangNorthEast=refs.gaoFangNorthWest
refs.gaoFangSouthEast=refs.gaoFangSouthCourt=refs.gaoFangSouthLane=refs.gaoFangSouthRow=refs.gaoFangSouthRoof=refs.gaoFangSouthSouth=refs.gaoFangSouthWest
refs.gaoFangSouthCorner=refs.gaoFangSouthWest
refs.shaTanWestWest=refs.shaTanWestLane=refs.shaTanWestRoof=refs.shaTanWestSouth=refs.shaTanWestNorth
refs.zhongLaoEastLane=refs.zhongLaoEastNorth=refs.zhongLaoEastWest=refs.zhongLaoEastEast=refs.zhongLaoEastSouth=refs.zhongLaoEastCourt
refs.jingShanBackRoof=refs.jingShanBackNorth=refs.jingShanBackRow=refs.jingShanBackMid=refs.jingShanBackLane=refs.jingShanBackCorner=refs.jingShanBackStation
refs.jingShanBackStreet=refs.jingShanBackHouse=refs.jingShanBackStation
refs.jsLake=refs.jsParkS
refs.jsIceDoor=refs.jsBlock
refs.jsCorner=refs.jsSouth
refs.jsRidge=refs.jsCourts
refs.jsRail=refs.jsTushan
refs.jsStreet=refs.jsShade
refs.jingEastPorch=refs.jingEastLion=refs.jingEastCourt=refs.jingEastWingWall=refs.jingEastGarden=refs.jingEastFlower=refs.jingEastEntry
refs.jingEastPath=refs.jingEastTicket=refs.jingEastEntry
refs.jingGuanDoor=refs.jingGuanHall=refs.jingGuanBeam=refs.jingGuanEast=refs.jingGuanRear=refs.jingGuanCourt=refs.jingGuanEntry
refs.jingZhenGate=refs.jingZhenHall=refs.jingZhenRoof=refs.jingGuanEntry
refs.jingYongNorth=refs.jingYongRear=refs.jingYongEast=refs.jingYongCourt=refs.jingYongWall=refs.jingYongPlan=refs.jingYongGate
refs.jingXiGreenCourt=refs.jingXiGreenWing=refs.jingXiPond=refs.jingXiSquare=refs.jingXiSchool=refs.jingXiClass=refs.jingXiGreen
refs.jingXiTrack=refs.jingXiAnnex=refs.jingXiLong=refs.jingXiPlot=refs.jingXiGreen
refs.jingNorthLawn=refs.jingNorthEast=refs.jingNorthWest=refs.jingNorthEaves=refs.jingNorthCorner=refs.jingNorthGarden=refs.jingNorthBed
refs.jingNorthTent=refs.jingNorthCanopy=refs.jingNorthBeds=refs.jingNorthBed
refs.jingNorthFront=refs.jingNorthReturn=refs.jingNorthCourts=refs.jingNorthHouse=refs.jingNorthHall=refs.jingNorthPlan=refs.jingNorthStreet
refs.hpBlueE=refs.hpBlueS=refs.hpNPC=refs.hpPlaza
refs.hpCourt=refs.hpSports
refs.hpTerrace=refs.hpBlockNW
refs.hpTerraceE=refs.hpBlockNE
refs.hpGate=refs.hpGateSide=refs.hpHall=refs.hpZhengyi
refs.hpCollege=refs.hpWestSchool=refs.hpSchool
refs.hpYardE=refs.hpYard55
refs.hpYardDoor=refs.hpYard25
refs.nlNanluoExit02=refs.nlNanluoExit03=refs.nlNanluoExit04=refs.nlNanluoExit05=refs.nlNanluoExit01
refs.nlDiAnAvenue02=refs.nlDiAnAvenue03=refs.nlDiAnAvenue01
refs.nlFireWest02=refs.nlFireWest03=refs.nlFireWest04=refs.nlFireWest05=refs.nlFireWest01
refs.nlBeiHeYard02=refs.nlBeiHeYard03=refs.nlBeiHeYard01
refs.nlZhiRan02=refs.nlZhiRan03=refs.nlZhiRan04=refs.nlZhiRan05=refs.nlZhiRan06=refs.nlZhiRan07=refs.nlZhiRan01
refs.nlYuJing02=refs.nlYuJing03=refs.nlYuJing04=refs.nlYuJing01
refs.nlDyeLane02=refs.nlDyeLane03=refs.nlDyeLane04=refs.nlDyeLane05=refs.nlDyeLane01
refs.nlDrumCourt02=refs.nlDrumCourt03=refs.nlDrumCourt04=refs.nlDrumCourt01
refs.nlBellSouth02=refs.nlBellSouth03=refs.nlBellSouth04=refs.nlBellSouth05=refs.nlBellSouth06=refs.nlBellSouth07=refs.nlBellSouth01
refs.nlBellSouth08=refs.nlBellSouth09=refs.nlBellSouth10=refs.nlBellSouth11=refs.nlBellSouth12=refs.nlBellSouth13=refs.nlBellSouth01
refs.nlBellSouth14=refs.nlBellSouth01
refs.nlBeiHeBlock02=refs.nlBeiHeBlock03=refs.nlBeiHeBlock04=refs.nlBeiHeBlock05=refs.nlBeiHeBlock06=refs.nlBeiHeBlock01
refs.nlTcmNorth02=refs.nlTcmNorth03=refs.nlTcmNorth04=refs.nlTcmNorth05=refs.nlTcmNorth06=refs.nlTcmNorth07=refs.nlTcmNorth01
refs.nlTcmNorth08=refs.nlTcmNorth01
refs.nlFineArtNorth02=refs.nlFineArtNorth03=refs.nlFineArtNorth04=refs.nlFineArtNorth05=refs.nlFineArtNorth01
refs.nlDaQu02=refs.nlDaQu03=refs.nlDaQu04=refs.nlDaQu05=refs.nlDaQu01
refs.nlXiaoQuDeng02=refs.nlXiaoQuDeng03=refs.nlXiaoQuDeng04=refs.nlXiaoQuDeng05=refs.nlXiaoQuDeng06=refs.nlXiaoQuDeng01
refs.nlYuHeN02=refs.nlYuHeN03=refs.nlYuHeN04=refs.nlYuHeN05=refs.nlYuHeN06=refs.nlYuHeN07=refs.nlYuHeN01
refs.nlYuHeN08=refs.nlYuHeN09=refs.nlYuHeN01
refs.nlDiAnMarket02=refs.nlDiAnMarket01
refs.nlDiAnCore02=refs.nlDiAnCore03=refs.nlDiAnCore01
refs.nlChurch02=refs.nlChurch03=refs.nlChurch04=refs.nlChurch05=refs.nlChurch01
refs.nlCiHuiNorth02=refs.nlCiHuiNorth03=refs.nlCiHuiNorth04=refs.nlCiHuiNorth01
refs.nlCiHuiEast02=refs.nlCiHuiEast03=refs.nlCiHuiEast04=refs.nlCiHuiEast01
refs.nlJiXiang02=refs.nlJiXiang03=refs.nlJiXiang04=refs.nlJiXiang05=refs.nlJiXiang06=refs.nlJiXiang07=refs.nlJiXiang01
refs.nlCiHuiSouth02=refs.nlCiHuiSouth01
refs.nlLianZiNorth02=refs.nlLianZiNorth03=refs.nlLianZiNorth04=refs.nlLianZiNorth01
refs.nlZhuiBaNorth02=refs.nlZhuiBaNorth03=refs.nlZhuiBaNorth04=refs.nlZhuiBaNorth01
refs.nlBanQiaoMid02=refs.nlBanQiaoMid01
refs.nlBanQiaoEast02=refs.nlBanQiaoEast03=refs.nlBanQiaoEast04=refs.nlBanQiaoEast01
refs.nlHuaMenNorth02=refs.nlHuaMenNorth03=refs.nlHuaMenNorth04=refs.nlHuaMenNorth05=refs.nlHuaMenNorth06=refs.nlHuaMenNorth07=refs.nlHuaMenNorth01
refs.nlHuaMenNorth08=refs.nlHuaMenNorth01
refs.nlLianZiSouth02=refs.nlLianZiSouth03=refs.nlLianZiSouth04=refs.nlLianZiSouth05=refs.nlLianZiSouth06=refs.nlLianZiSouth07=refs.nlLianZiSouth01
refs.nlZhuiBaSouth02=refs.nlZhuiBaSouth03=refs.nlZhuiBaSouth04=refs.nlZhuiBaSouth05=refs.nlZhuiBaSouth01
refs.nlHuaMenEast02=refs.nlHuaMenEast03=refs.nlHuaMenEast04=refs.nlHuaMenEast05=refs.nlHuaMenEast06=refs.nlHuaMenEast07=refs.nlHuaMenEast01
refs.nlHuaMenEast08=refs.nlHuaMenEast09=refs.nlHuaMenEast10=refs.nlHuaMenEast11=refs.nlHuaMenEast12=refs.nlHuaMenEast13=refs.nlHuaMenEast01
refs.nlHuaMenEast14=refs.nlHuaMenEast15=refs.nlHuaMenEast16=refs.nlHuaMenEast01
refs.nlHuaMenSouth02=refs.nlHuaMenSouth03=refs.nlHuaMenSouth04=refs.nlHuaMenSouth05=refs.nlHuaMenSouth06=refs.nlHuaMenSouth07=refs.nlHuaMenSouth01
refs.nlJiAnUpper02=refs.nlJiAnUpper03=refs.nlJiAnUpper04=refs.nlJiAnUpper05=refs.nlJiAnUpper06=refs.nlJiAnUpper07=refs.nlJiAnUpper01
refs.nlJiAnUpper08=refs.nlJiAnUpper01
refs.nlJiAnLeftRear02=refs.nlJiAnLeftRear03=refs.nlJiAnLeftRear04=refs.nlJiAnLeftRear05=refs.nlJiAnLeftRear06=refs.nlJiAnLeftRear07=refs.nlJiAnLeftRear01
refs.nlJiAnLeftRear08=refs.nlJiAnLeftRear01
refs.nlJiAnLeftSouth02=refs.nlJiAnLeftSouth03=refs.nlJiAnLeftSouth04=refs.nlJiAnLeftSouth01
refs.nlNaFuNorth02=refs.nlNaFuNorth01
refs.nlJiAnAlley02=refs.nlJiAnAlley03=refs.nlJiAnAlley04=refs.nlJiAnAlley05=refs.nlJiAnAlley06=refs.nlJiAnAlley07=refs.nlJiAnAlley01
refs.nlJiAnAlley08=refs.nlJiAnAlley01
refs.neigeYard=refs.neigeHall
refs.shilu=refs.hongben
refs.luanjiaEast=refs.luanjia
refs.tianyi=refs.qinan
refs.qianqiu=refs.wanchun
refs.yangxingZhai=refs.jiangxue
refs.beichiBank=refs.beichiLanes=refs.beichiCourt=refs.beichiStreet=refs.beichiWest=refs.beichiSouth
refs.beichiUpper=['据北京三号两季遥感与地图还原北池子北段。将沿河灰瓦院落、街东学校、树下院墙和转角分开。照片用于比对材料。门位、层高和院内屋脊含推算。',osm('北段临河房屋',419838246),osm('学校院落',1517563535),osm('转折屋面',419838286),...refs.beichiSouth.slice(-2)]
refs.beichiGate=refs.beichiCourts=refs.beichiRoof=refs.beichiTail=refs.beichiMoat=refs.beichiEast=refs.beichiUpper
refs.beichiWalk=refs.beichiSchool=refs.beichiAcademy
refs.beichiNorthEnd=refs.xuanWall
refs.jingSidePark=refs.jingEastWall
refs.jingCross=refs.jingGates=refs.jingWestStrip=refs.jingHipped=refs.jingHutong=refs.jingWestBack=
  refs.jingEastHutong=refs.jingBend=refs.jingEastBack=refs.jingEastMarket=refs.jingWestCourt
refs.wfWestLane=refs.wfWestDome
refs.wfWestYard=refs.wfCourts
refs.wfRearGate=refs.wfLanternRoof=refs.wfRearCourts=refs.wfRearMarket
refs.duanEast=refs.outerPines=refs.tianWing=refs.outerEast
refs.eastCheck=refs.eastNanWall=refs.eastStands
refs.taimiaoSouth=refs.taimiaoWestOffice=refs.taimiaoEastOffice=refs.taimiaoPines=refs.taimiaoServices=refs.taimiaoEntry
refs.nanCourtWest=refs.nanCourtEast=refs.nanJunction=refs.nanSideYard=refs.nanFeilong=refs.nanWorks=
  refs.nanSouthGate=refs.nanShopFront=refs.nanNorth
refs.eastChangAnYard=refs.eastChangAnRear=refs.eastChangAnGate
refs.wfDongStreet=['东安门大街转角商铺根据两季遥感、地图节点与同排街景推算。北排没有找到直接正面照，门窗、开间和店铺分界仍待核实。',['地图节点','https://www.openstreetmap.org/node/14233050049'],osm('临街建筑',1393470226),wfStreet]
refs.yuyaoSteps=refs.yuyaoRear=refs.yuyaoSouth=refs.yuyao=refs.taiyiyuan
refs.screenEast=refs.neizuoLane=refs.neizuoRoof=refs.neizuo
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
