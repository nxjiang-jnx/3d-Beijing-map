// Field notes cover the named street or group. A road view does not
// establish details behind a building or beneath a tree canopy.
export function addLaneNotes(refs){
  const osm=(id,label)=>[label+' · OSM','https://www.openstreetmap.org/way/'+id]
  const street=(name,pid)=>[name+' · 百度街景','https://map.baidu.com/?panotype=street&panopid='+pid]
  const add=(keys,note,...links)=>{
    for(const key of keys.split(' '))refs[key]=[note,...links]
  }
  add('wfJinyuHomes wfDengArch wfDengBalcony',
    '金鱼胡同与灯市口。按街景核对红色住宅的拱窗、阳台、护栏和空调位。楼层高度、内院窗格和个别设备有估计。',
    street('金鱼胡同北侧 2023 年 1 月','09002200122301091140292941C'),street('灯市口大街 2023 年 1 月','09002200122301081531156671C'),
    street('沿街住宅 2023 年 1 月','09002200122301081531181631C'),
    osm(263037370,'住宅轮廓'),osm(476128730,'街坊位置'))
  add('wfMacauRibbon wfMacauEntry wfMacauShops',
    '澳门中心。按金鱼胡同、王府井东街实拍绘制深色石柱、金色雕塑、门廊和斜面雨篷。雕塑按轮廓近似，店招反映 2023 年初的街景。楼层高度和背立面仍需核实。',
    street('北门与雕塑 2023 年 1 月','09002200122301091140277621C'),street('北门斜视','09002200122301091140317591C'),
    street('王府井东街店面','09002200122301091250300861C'),street('裙楼与商铺','09002200122301091250337431C'),
    osm(986528990,'裙房轮廓'))
  add('wfHiltonShelter wfHiltonStair',
    '王府井希尔顿酒店南门。格栅雨棚、入口台阶和车道玻璃围挡参照 2017 年街景。雨棚进深和檐下灯距按外观估算，街景与现况可能有别。',
    street('酒店南门 2017 年 7 月','09002200121707111128206912M'),street('入口侧面','09002200121707111128255162M'),
    street('车道转角','09002200121707111128161102M'),osm(368736558,'酒店轮廓'))
  add('wfJbHotel wfJbEntry wfJbEast wfJbGarden',
    '励骏酒店。街景和两季影像可辨西北斜面、玻璃门廊、沿街拱窗、圆顶与南翼退台。石雕采用线脚和压顶概括，高度、窗间距、花园细部为估计。',
    street('西北斜面 2023 年 1 月','09002200122301091232273791C'),street('酒店门廊 2019 年 1 月','09002200121901271441167752K'),
    street('临街阳台','09002200122301091232166501C'),street('东翼拱窗','09002200122301091410158231C'),
    street('东堂子胡同南翼','09002200121901271313219432Q'),osm(415670001,'酒店西楼'),osm(415670002,'酒店东楼'))
  add('wfJbCai wfJbLane',
    '东堂子胡同与蔡元培故居。临街灰瓦、红门和窗棂参考 2019 年 1 月街景。院内厢房按屋面影像估计，未复原室内。街景和现状可能存在差异。',
    street('旧居门口','09002200121901271313509252Q'),street('胡同西口','09002200121901271313599282Q'),
    street('沿街窗台','09002200121901271312480052Q'),osm(932754737,'故居轮廓'))
  add('wfJbBible wfJbGlass',
    '东单北大街西侧。中华圣经会旧址按街景做成两层灰砖大屋顶。路口办公楼、圆角幕墙与百叶层数按实景估计，广告画面省略。',
    street('旧址东立面 2021 年','09002200122104191005042787C'),street('山墙与铁栏 2019 年','09002200121901271108340842Q'),
    street('路口幕墙 2023 年','09002200122301091233196911C'),osm(229774177,'旧址轮廓'))
  add('wfJbPeninsula wfJbGate wfJbWest',
    '王府半岛酒店及金鱼胡同东段。入口三间牌楼和上层红白窗带参照 2019 年街景。楼层、后院设备、侧楼轮廓和牌楼彩画细部含估计。',
    street('酒店牌楼与正立面','09002200121901271150232372Q'),street('胡同东段 2023 年','09002200122301091233483361C'),
    street('东侧回墙','09002200122301091233196911C'),osm(476128706,'酒店轮廓'))
  add('wfJnRegent wfJnDoor wfJnGarden',
    '北京丽晶酒店与北院。2023 年街景可辨西南斜面幕墙、居中阳台、门前玻璃雨篷和旗杆。后方丽亭酒店仅有较早的街景，设备和层高为估计。',
    street('街角及正面','09002200122301091233053931C'),street('门廊','09002200122301091232258541C'),
    street('后院 2015 年','0900220000150519093015913T5'),osm(263039509,'丽晶酒店'),osm(263039506,'丽亭酒店'))
  add('wfJnTower wfJnBridge',
    '金宝大厦。根据 2023 年 1 月金宝街近景区分临街的拱形玻璃顶和后方横跨车道的连廊。幕墙层距、桥宽与设备为估计。',
    street('大厦及银行门面','09002200122301091232124461C'),street('玻璃顶和后方连廊','09002200122301091232192281C'),
    osm(263039505,'金宝大厦轮廓'))
  add('wfJnBallroom wfJnPortico',
    '东四南大街东侧。东立面蓝色拱窗、放射形窗格和弧形玻璃顶参照 2013 年街景，正门与南翼采用 2016 年街景。雕花和细部简化，廊柱与楼层高度为估计。',
    street('东窗和玻璃顶','0100220000130824164747768J5'),street('北侧正门','09002200011602051422117632Q'),
    street('南翼外墙','09002200011602210918450352Q'),osm(476128704,'北楼轮廓'),osm(636389235,'东翼轮廓'))
  add('wfJnPeace wfJnNovotel',
    '北京和平宾馆。按 2019 和 2023 年街景区分西翼老楼、南侧入口和玻璃高楼。主楼高度取现有高度数据，其余层高、出挑尺寸和窗间距为估计。',
    street('金鱼胡同西翼','09002200122301091233483361C'),street('高楼下部','09002200121901271150298312Q'),
    street('门廊及沿街立面','09002200121901271150247372Q'),osm(456620643,'主楼'),osm(456620642,'裙楼'))
  add('wfJnOffice wfJnFacades',
    '东四南大街西侧。2019 至 2023 年街景可见转角的石材横窗、沿街住宅外挑窗和底层商铺。楼层按外观估计，商号可能更替。',
    street('路口玻璃立面','09002200122301091233226181C'),street('口腔门店及楼上住宅','09002200122104191002128677C'),
    street('转角餐饮','09002200122301081532447701C'),street('北楼商铺','09002200122104191000268097C'),
    osm(476128708,'路口轮廓'),osm(476128710,'沿街住宅'))
  add('wfJnCourt wfJnWest wfJnLanes',
    '金鱼胡同和金宝街北侧。成排住宅、坡顶、东侧院落和屋顶朝向参考 2025 年冬夏影像，街景只覆盖外围。树下棚屋、屋脊、阳台、设备和内侧窗墙为估计。',
    street('金鱼胡同街面','09002200121901271150170392Q'),street('东侧院落沿街','09002200011602210918450352Q'),
    osm(263039503,'南排住宅'),osm(263037382,'西侧住宅'),osm(636389238,'东侧院落'))
  add('wfDeWhite',
    '东单北大街东侧院内。2025 年 6 月和 12 月两季影像均可见浅色屋面，北楼有向南突出的短翼。街景只覆盖外围，层数、窗墙和屋面细节仍是估计。',
    street('院外街景 2019 年','09002200121901271113249382Q'))
  add('wfDeBook wfDeShops wfDeRed',
    '东单北大街东侧。按街景区分两层新华书店、沿街店面和红砖建筑。街景最晚为 2023 年，店招会变，退进和楼高为估计。',
    street('新华书店 2023 年 1 月','09002200122301060910005761C'),street('邮政与沿街橱窗 2021 年','09002200122104191006156807C'),
    street('东侧店面 2021 年','09002200122104191006311867C'),street('红砖楼与烟囱 2019 年','09002200121901271113249382Q'),
    street('南段商业 2023 年','09002200122301060909456061C'))
  add('wfDeHomes wfDeWalls wfDePair',
    '东堂子胡同南侧院落。冬夏两季屋面影像可辨红坡顶住宅、平顶板楼和树带。贴街灰瓦院墙和小店参照 2016 年街景。窗户、附房及室外机位按比例估计。',
    street('瓦顶与院门 2016 年','09002200011602200926507562Q'),street('旧墙与窄巷 2016 年','09002200011602200926360272Q'),
    street('小店 2016 年','09002200011602200927122902Q'),osm(263044762,'北排住宅'),osm(521024072,'内院北楼'))
  add('wfDePrince wfDeSouth wfDeEast',
    '宁郡王府旧址及东侧院地。原始单一轮廓拆成多进院落，屋面走向参照两期遥感。没有可核对的完整内院街景，院墙、单体、屋脊高度均为近似。老街景只参考周边民居。',
    osm(932754739,'旧址范围'),street('灰砖院墙 2013 年','0100220000130825154018613J5'),
    street('东侧灰瓦民居 2013 年','0100220000130825154037022J5'),street('窄巷楼墙 2021 年','09002200122104191244597127C'))
  add('wfDdSchool wfDdResearch wfDdWuxian wfDdOld',
    '帅府园胡同东段。按街景区分老校舍两层石柱、灰瓦门与吴宪大楼的红柱和百叶。楼高、石材比例与后院屋面设备按影像估计。',
    street('吴宪大楼正门 2023 年','09002200122301091121145071C'),street('暖灰石窗与百叶','09002200122301091121080731C'),
    street('老校舍南门 2017 年','09002200121708191216138302M'),street('校舍转角','09002200122301091121307381C'),
    street('灰瓦旧门 2021 年','09002200122104271533241537C'),osm(476128785,'科研楼轮廓'))
  add('wfDdEast wfDdBank wfDdTrans',
    '东单北大街西侧。按 2021 年、2023 年街景区分转化楼东门、沿街商业和转角银行。不同年份的商号可能更替，门脸进深和楼高为估计。',
    street('转化楼东侧','09002200122104191006156807C'),street('肯德基与路口','09002200122104191006239097C'),
    street('东侧商铺','09002200122104191006327207C'),street('银行转角','09002200122301060909399801C'),
    street('银行南门','09002200122301091121017201C'))
  add('wfDdMedicine wfDdNurses',
    '协和医院南院。对照两季影像和医院院区图区分内科楼退台与护士楼内院。院内没有可用的近景，门窗、瓦顶高度和楼顶设备均按比例估算。',
    ['北京协和医院 · 院区图','https://www.pumch.cn/azimuth.html'],osm(476128774,'内科楼轮廓'),osm(476128777,'护士楼轮廓'))
  add('wfUnionFrieze wfUnionCourtGate wfUnionLettering',
    '协和医院。参照帅府园胡同实景分别绘制石柱廊、院史馆长窗、金属围栏、绿瓦门楼和石阶。浮雕只保留外轮廓，未复原图案。',
    ['北京协和医院 · 院区图','https://www.pumch.cn/azimuth.html'],
    street('帅府园胡同 2017 年 7 月','09002200121707111130560632M'),street('帅府园胡同 2023 年 1 月','09002200122301091309441901C'))
  add('wfUnionHall wfUnionSide',
    '协和学术会堂。按实景区分会堂宽玻璃门厅和院史馆深色长窗。台阶、扶手和路牌比例为估计，东侧花窗仅保留主要格纹。',
    street('会堂台阶 2017 年 7 月','09002200121707111130478392M'),street('会堂东侧与连廊','09002200121707111130509872M'),
    street('路牌与东墙 2023 年 1 月','09002200122301091309441901C'))
  add('wfBaihuoHeritage wfBaihuoDoor',
    '北京市百货大楼。正门三道弧拱、两侧海报、金色圆饰和门前栏链参照北京市公开照片及街景。广告、陈列和临时设施随时间变化。',
    ['北京市政府 · 照片一','https://www.beijing.gov.cn/tsbj/sys/zwm/202108/W020210823365805378116.jpg'],
    ['北京市政府 · 照片二','https://www.beijing.gov.cn/tsbj/sys/zwm/202108/W020210823365805575468.jpg'],
    street('王府井大街 2013 年 8 月','0100220000130824130408018J5'))
  add('wfLishengStreet',
    '利生体育商厦。对照王府井大街两期街景及 2025 年正面实拍核对首层入口和上层门窗。海报、招贴与檐下广告为示意。',
    ['利生体育商厦 · 2025 年 10 月','https://commons.wikimedia.org/wiki/File:Beijing_Lisheng_Sports_Store_20251002142710.jpg'],
    street('王府井大街 2017 年 7 月','09002200121707101512046962M'),street('王府井大街 2019 年 1 月','09002200121901271311124282K'))
  add('wfGuardianCorner',
    '嘉德艺术中心。按东北角实拍区分上层悬挑、砖墙和旗杆。石幕墙孔隙、拼缝与后侧门窗有估算。',
    ['嘉德艺术中心 · 2020 年 9 月','https://commons.wikimedia.org/wiki/File:Guardian_Art_Center_(20200924181520).jpg'],
    street('五四大街与王府井大街 2023 年 1 月','09002200122301081526118401C'))
  add('wfPrimeTerrace',
    '华侨大厦。按沿街实景修正入口门廊、二层石栏和露台。柱距、栏板宽度和背面窗格为估计。',
    ['华侨大厦 · 2020 年 9 月','https://commons.wikimedia.org/wiki/File:Prime_Hotel_Beijing_(20200924170716).jpg'],
    street('路口街景 2023 年 1 月','09002200122301081556254741C'))
  const archivePhoto=['第一历史档案馆东立面 · 2022 年','https://commons.wikimedia.org/wiki/File:The_First_Historical_Archives_of_China_(20220215111322).jpg']
  add('wfArchives wfArchivesDoor wfArchivesRoof wfArchivesWest',
    '中国第一历史档案馆。东立面参照 2022 年实拍，围合的两处天井按独立内环留空。屋面机房位置对照两季正射，主檐高度、门厅进深和遮阳构件尺寸为估计。',
    archivePhoto,osm(1041481347,'档案馆轮廓'))
  add('wfGifts wfGiftsCourt giftsSouthWing archiveAnnex',
    '礼品文物中心与档案馆附楼。南楼按双天井、退台和连廊分段，西侧小楼单列。依据 2025 年冬夏影像判断屋面，院内门窗和设备有推定。北侧档案馆照片仅作街区方位参照。',
    osm(1041481347,'相邻档案馆'),archivePhoto)
  add('wfNewWorld wfNewWorldDrive wfNewWorldSouth wfNewWorldFacade wfNewWorldCanopy',
    '北京新世界酒店。按酒店公布的西北外观和露台照片分出六联竖窗、深色雨棚和露台木平台。主屋面约 36 米，南端低屋面、背街窗型和设备位置仍需核实。',
    ['酒店官网 · 西北立面','https://newworldhotels.com/wp-content/uploads/2024/12/NWBJG_Exterior-酒店外观图的副本2.jpg'],
    ['酒店官网 · 聚贤荟露台','https://newworldhotels.com/wp-content/uploads/2024/12/NWBJG_Residence-Club-Terrace-聚贤荟露台-1.jpg'],
    street('祈年大街 2019 年 1 月','09002200121901251452435762Q'))
  add('wfXinyi wfXinyiGarden wfXinyiShops wfXinyiBalcony wfXinyiWest wfXinyiEast wfXinyiShopDoors xinyiNorthCourt xinyiSouthCourt',
    '新怡家园。北楼以 2023 年 1 月街景区分首层十五段店面、内退阳台和凸窗。两侧山墙另参考 2016 和 2017 年街景。店名按拍摄时能辨认的文字绘制，背立面和高度仍按影像估计。',
    street('北楼西段','09002200122301041548344877C'),street('沿街窗墙','09002200122301041545183717C'),
    street('底商与阳台','09002200122301041545152457C'),street('街角','09002200122301041545099637C'),
    street('门楣与空调机位','09002200122301041545141837C'),street('东段店面','09002200122301041548172497C'),
    street('西山墙 2016 年 1 月','09002200011601301043489752Q'),street('东山墙 2017 年 7 月','09002200121707021634080372Q'))
  add('wfXinyiSchool xinyiSchoolYard wfDongxinglong xingLongEastRow xingLongWestRow',
    '东兴隆街一带。按 2025 年两季正射影像区分校舍、操场、低层附房和街南两栋长楼，保留体育场地。楼层高度、院内窗距及围网未经实测。',
    osm(707995795,'新怡家园周边轮廓'),osm(707995796,'相邻街坊'))
  add('wfTainan wfTainanCorner wfTainanWest taiNanNorth taiNanCourts taiNanAvenue',
    '台南大厦与相邻院楼。路口实拍可见圆角开敞柱廊、银行竖牌、通高窗与切角石墙。西侧各院按两季屋顶拆分，窗格数量、进深和层高取近似值。',
    street('西打磨厂街 2023 年 1 月','09002200122301041449310997C'),street('祈年大街 2023 年 1 月','09002200122301041647126377C'))
  add('wfNewLife wfNewLifeCorner wfNewLifeEast wfTaijiRoad wfChongwenWest newLifeNorth newLifeEastCourt chongwenCourt',
    '新活馆和崇文门西大街。依据路口街景、地图和两季屋顶，分开广告裙房、采光带、凹院及两侧高楼。东侧球场保留空地。广告画面、屋顶设备和背街开间为估计。',
    street('祈年大街 2019 年 1 月','09002200121901251452238742Q'),street('祈年大街 2023 年 1 月','09002200122301041647126377C'),
    osm(478330689,'路口轮廓'),osm(478330684,'街坊东侧轮廓'))
  add('wfLifeWestArch wfLifeSouth wfLifeRose wfLifeEastArch wfLifeStores',
    '新活馆南面与两侧转角。按街景区分三个入口、玻璃圆厅、紫色圆柱和粉色金属饰板。花纹为近似绘制，店招采用拍摄时名称，檐高、弧面进深和屋面设备为估计。',
    street('西南转角 2023 年 1 月','09002200122301041545320077C'),street('西段沿街商铺','09002200122301041545244917C'),
    street('宝鼎中心 B 座','09002200122301041548344877C'),street('南门与圆厅','09002200122301041545183717C'),
    street('宝鼎中心 A 座','09002200122301041545152457C'),street('东段沿街商铺','09002200122301041545141837C'),
    street('东南转角 2017 年 7 月','09002200121707021645290772Q'),osm(478330684,'街坊轮廓'))
  add('wfQinianWest wfDaiJia wfDaiJiaGate qiNianSouthTurn',
    '戴家胡同。冬季影像补足树下的短屋顶，2017 年街景用于核对红砖窗墙、单坡附房和木门。旧门脸是否仍保留有待核实。',
    street('戴家胡同 2017 年 7 月','09002200121707081443194932Q'))
  add('wfTongrentang wfTongrentangCourt wfXiheyan wfFuhong wfXinglongWest xiHeEastRow fuHongSouthCourt tongRenNorthCourt',
    '祈年大街西侧、同仁堂中医医院与西河沿。按轮廓和冬夏屋顶拆出主翼、连廊与采光棚。胡同低房以灰瓦和金属平顶区分，院内开间、雨棚和管线属推测。',
    osm(1431673187,'街坊轮廓'),osm(1431673181,'相邻院落'),osm(59216979,'街道位置'))
  add('wfQianmenEast wfZhengyiSchool wfXiheNorth wfZhengyiNorth wfQianmenBank wfQianmenForeign wfQianmenBridge zhengyiSchoolEast zhengyiAvenueEast zhengyiAvenueWest qianmenLongRows xiHeCourts schoolForeignCourt zhengyiNorthWest qianmenBankWest qianmenCrossRow',
    '前门东大街、正义路口与校园。按各自轮廓重建临街楼、教学楼和附楼。路口院地与操场按两季影像保留开敞空间，门厅、分窗、场地标线和设备均有估算。',
    osm(477732082,'前门东大街一带'),osm(478555219,'沿街轮廓'),osm(962574353,'周边院落'))
  add('wfZhengyiSouth wfMochangEast wfFuhongWest wfBeixiangEast wfMochangLane wfXiheHomes wfMochangGate fuHongSouth fuHongEast mochangEastYard beiXiangCorner xiHeSouth mochangInner beixiangEastLane xiHeCourtyardEast',
    '西打磨厂街东段至北翔凤胡同。南侧木格门窗、台阶和架空线依据 2017 年街景，瓦房轮廓参照 2025 年两季影像。店铺现状、背巷窗格和墙顶高度仍需复核。',
    street('西打磨厂街 2017 年 7 月','09002200121707081358223222Q'),osm(1431673178,'街坊位置'),osm(30752919,'院落轮廓'))
  add('wfCaochang wfLuangqing wfLuangqingEast wfHaijing wfNanshen wfBeixiangWest wfMochangShops wfLuanLane wfLuanWestGate caochangWestRow caochangNorthRow caochangWestYard luanQingSouthWest luanQingSouthEast luanQingEastRow northStreetSouth northStreetWest luanWestLane',
    '銮庆胡同、好景胡同与西打磨厂街西段。按两季影像分出硬山瓦屋、平顶棚、树带和临时覆盖。北侧墙裙、高窗和电线参考 2015 年街景，翻修改动及门牌未核实。',
    street('銮庆胡同 2015 年 9 月','09002200011509190328015165E'),osm(982838522,'街坊位置'),osm(30765865,'沿巷轮廓'))
  add('wfDamo wfCaochangEight wfCaochangSix wfCaochangThree wfCaochangOne wfXianyukou wfChangxiang wfThreeGate caochangEastTurn caochangEastYard caochangNorthYard caochangMiddle caochangFirstYard xianYuWest caochangThreeYard',
    '西兴隆街、草厂各条北口至鲜鱼口。草厂三条的院墙、门墩和屋脊参考 2022 年冬季街景。其他屋面按两季影像拆分，树下附屋、胡同内墙面和开口位置仍有推定。',
    street('西兴隆街 2022 年 12 月','09002200122212301054564501C'),osm(59217085,'街坊位置'),osm(30765872,'院落轮廓'))
  add('wfOrientalEastGate wfOrientalWestGate wfOrientalColonnade',
    '东方新天地。对照东西入口及东长安街实景，分开转角圆筒、内退双层拱门、通高圆柱和条窗。拱深和背街开间为估计。',
    ['东方广场官网','https://www.orientalplaza.com/Menu/view/id/6.html'],
    ['项目照片','https://www.orientalplaza.com/upfile/202502/67aad1fe82cc9.png'],
    street('东长安街 2022 年 12 月','09002200122212301011348831C'),street('东单一侧 2023 年 1 月','09002200122301091258216981C'))
  add('wfTaijiRedDoor wfTaijiArches wfTaijiCourt',
    '台基厂大街与台基厂二条。街面实拍用于核对 245 号源面的低院红门、211 号上层拱窗和墙身退线。院内房屋位置、檐高和屋面坡度仍待核实。',
    street('台基厂大街 2023 年 1 月','09002200122301041630035601C'),street('台基厂二条 2023 年 1 月','09002200122301041602411241C'),
    street('街巷 2019 年 1 月','09002200121901251321132342Q'))
}
