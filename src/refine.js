import {cityFile,readJSON} from './data.js'
import {geo,xy} from './geometry.js'
import {harnessPanel,variantButton} from './harness.js'
import {fieldNote,reviewGroups,blockReview} from './faceReview.js'

function region(site,rings){
  const [x,z]=xy(site[3],site[4])
  for(const [i,r] of rings.entries()){
    let inside=false
    for(let j=0,k=r.length-2;j<r.length;k=j,j+=2){
      const a=r[j]/10,b=r[j+1]/10,c=r[k]/10,d=r[k+1]/10
      if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))inside=!inside
    }
    if(inside)return i===0&&x>=-1024&&x<1024&&z>=-1536&&z<1536?0:i+1
  }
  return 6
}

// IDs are tied to the grid and ring, never to a changing label or page.
const idOf=(band,[x,z])=>[band,x,z].join('_')
const count=n=>n.toLocaleString('zh-CN')
const ordinal=i=>String(i+1).padStart(2,'0')
const limit=6
// A landmark can replace several source faces, and one source face can
// describe two connected halls. Keep this separate from the photo queue.
// A source without a way ID uses its version, tile and stable face index.
const modeled=new Map([
  ['beijingHotel',[236379917,236379916,236379914,909380173,'gardens7/1_0/6',236379915,236379912,
    33459001,236379913]],
  ['taimiaoHall',[684772333,'gardens7/0_0/778']],
  ['taimiaoBack',[685264546,685264524,685106004,60540211,684772232,684772314,685264505,685264549]],
  ['taimiaoEast',[685264531,685264530,685264567,685256681,685253280,60540203,684772301,684772294,
    685264532,685264529,685264539,685264528]],
  ['taimiaoGlaze',[685107465,685107463,60540226]],
  ['taimiaoGate',[649544517,684772274,685258054,685285686,685109817,60540212,685109824,685109829,
    685253278,685107468,684772276,625783852,625783853]],
  ['taimiaoFull',[685106007,685106006]],
  ['ningWest',[639161594,43525075,40591195,40591197,40591198,40591199,40591200,40591201,40592741,
    40592742,40592743,40592744,42681396,42681377,42681381,42681382,42681398]],
  ['ningEast',[41657461,43525073,40591189,40591190,40591191,40591192,40591193,40591194,40591204,
    40591205,40591207,40591208,40591209,40591211,40591212,40591213,40591214,40591215,40591217,
    40591218,40591219,40591220,40591221,40592577,40592578,40592579,40592580,40592582,40592583,
    649220456,42681356,42681385,42681388,42681401]],
  ['lushunGate',[43525074]],
  ['leshouTang',[40629260,40629282,40629284,40629280,40629281,40629278,40629276,43525095,43525096,
    40629275]],
  ['jingfuGong',[40628843,40628836,40628841,40628840,40628845,40628846,40628842,40628835,40628839,
    40628837,40628838,650020278,650020279]],
  ['suiChu',[40629269,40629267,40629268]],
  ['fuwang',[40629261,43525093,40629264,40629263,43525094,1341826246,40629285,1341826236]],
  ['ningshouGarden',[42681394,40629271,43525091,43525092,1341826229,1341826227,42681408,40629272,
    40629273,1341826245,43525070,1341826230,1341826231,42681395,1341826228,1341826234,1341826235,
    1341826237,1341826238,1341826239,1341826240,1341826241,1341826243,1341826244,1341826247]],
  ['oriental',[59174481,59174510,59174483,59174562,59174544,59174489,59174430,59174513,59174550,
    59174457,33458936,'gardens7/1_0/20','gardens7/1_0/22','gardens7/1_0/93']],
  ['changyinCourt',[40628847,40628833,40628834,627819177,627819179]],
  ['concertMain',[149216919]],
  ['laijinyu',[468870446,468870447,468870445,'gardens7/-1_0/109','gardens7/-1_0/111']],
  ['touhu',['gardens7/-1_0/112']],
  ['cstmRoof',[161298694]],
  ['cnccMain',[55884004]],
  ['ningFront',[40592355]],
  ['ningHall',[40592356]],
  ['ningGate',[40592357]],
  ['ningCourt',[40592358,40592359,40592360,40592361,40592362,40592363,41662971,41662972]],
  ['eastCourtGate',[649463139,331760824,331760741,331760773,331760692]],
  ['eastCourtBank',[419838194,419838136,'gardens7/0_0/403',419838174,419838139,'gardens7/0_0/407',
    'gardens7/0_0/409',419838321,'gardens7/0_0/411','gardens7/0_0/412','gardens7/0_0/413',
    'gardens7/0_0/414','gardens7/0_0/415']],
  ['eastCourtLane',[331760821,331760720,'gardens7/0_0/726',584628769,584628768,584628767,331760838,
    331760867,331760740,331760752,331760767,331760881]],
  ['eastCourtSouth',['gardens7/0_0/730','gardens7/0_0/732',625784922,625784923,650009906,331760840,
    331760667,'gardens7/0_0/738','gardens7/0_0/739','gardens7/0_0/742',331760875,331760817,331760703,
    331760763]],
  ['wfGardenYard',['gardens7/0_0/290']],
  ['wfUnion',[368736893,'gardens7/1_0/194','gardens7/1_0/195','gardens7/1_0/197']],
  ['wfUnionMuseum',[419838254,419838142,258088745,476128768,476128769,476128770,476128771,
    'gardens7/1_0/305']],
  ['wfUnionEast',[1302974653,1302974654,1302974652,1302974655,1302974658]],
  ['huangjimen',[41661998]],
  ['jiulongbi',[41661995]],
  ['huangjiCourt',[40591202,40591203,40591186,40591188,40591187]],
  ['lianxi',[43519298]],
  ['parkWestYard',[650008856,650008858]],
  ['parkWestGarden',[650009396]],
  ['zhongshanWest',['gardens7/-1_0/380','gardens7/-1_0/382','gardens7/-1_0/383']],
  ['parkWestCheck',['gardens7/-1_0/385']],
  ['wfMacao',[986528990]],
  ['wfHilton',[368736558]],
  ['wfWaldorf',[457743832]],
  ['wfCourt',[476128734]],
  ['wfBaihuo',[258088834]],
  ['wfAnnex',[1393470225]],
  ['wfTaohui',[262848828]],
  ['wfCentral',[476128760]],
  ['wfIn88',[476128739]],
  ['apmMuslim',[784165274]],
  ['apmRetail',[1393470224]],
  ['apm',[216729654]],
  ['apmTower',[368736892]],
  ['apmSouth',[258088876,258088926,258088793]],
  ['duanku',[40629557,40629551,40629556,40629552,40629553,40629554,40629555,685368834,685368835,
    685368836,685368859,42623365,685368856,685368852]],
  ['jishenku',[40629549,40629550,42623367,639161595]],
  ['chaku',[40629564,40629562,40629563,42623395,685368837,685368838]],
  ['nanguo',[40629558,40629560,40629559,40629561,40629565,685368839,685368840]],
  ['chengqian',[40631340,40631342,40631332,40631339,40631333,40631338,40631337,40631341,683954210,
    683954211,683954213,683954214,683954217,639122651]],
  ['yonghe',[40631116,40631118,40631112,40631113,40631114,40631115,40631117,40631111,40631119,
    685312510,685312508,685312512]],
  ['zhongcui',[40631343,40631351,40631345,40631347,40631346,40631348,40631349,40631350,42623360,
    683717580,683717583,683717586,683717587,683954212,42623374,683954225,639122652]],
  ['jingyang',[40631121,40631126,40631122,40631123,40631124,40631125,40631127,40631128,685312494,
    685312495,685312506,685312507,685312511,42623402,42623404,42623405,42623408,42623410]],
  ['nansuoGate',[40544875,40544894,419838290,40544895,40544880]],
  ['nansuoWest',[42684273,42684274,42684276,40544904,40545342,42684309,40544915,42684269,42684266,
    42684271,42684270,42684255,42684278,42684280,42684281,42684272,42684265,42684275,42684252,
    42684249,42684277,42684283,42684282]],
  ['nansansuo',[42684293,42684294,42684247,42684242,42684307,42684311,42684310,42684260,42684259,
    42684258,42684251,42684248,42684250,42684261,42684244,42684291,42684288,42684289,42684284,
    42684254,42684305,42684306,42684245]],
  ['xiefang',[42684297,40544916,42684302,42684243,42684308,42684312,40544905,42684296,42684287,
    42684301,42684285,42684253,42684303,42684304,42684246,42684235,42684237,42684236,42684232,
    42684231,42684230,42684238,42684239]],
  ['yuchaNorth',[40544888,40544892,40544889,40544890,40548197,40544225,654664352]],
  ['xiqing',[654664353,409771411,685500189,43519299]],
  ['donghuaRow',[42740564,'gardens7/0_-1/974']],
  ['donghuaBank',[42740565]],
  ['donghuaStreet',[649454407,1575020317,419838268,'gardens7/0_-1/1539','gardens7/0_-1/1542',
    'gardens7/0_-1/1543','gardens7/0_-1/1544']],
  ['donghuaNorth',[419838319,419838273,419838327,'gardens7/0_-1/798','gardens7/0_-1/799']],
  ['donghuaSouth',[419838199,419838212,419838156,419838299,419838154,419838311,'gardens7/0_0/23',
    'gardens7/0_0/25','gardens7/0_0/29']],
  ['jingren',[40631331,687020423,42623324,684753149,684753150,684753136,684753137,684753133,
    684753134,684753131,684753132,684753140,684753143,684753127,684753128,639122650,684753151]],
  ['jingrenRear',[684753135,684753129,684753130,684753138,684753139,683954218,683954219,42623372,
    42623373]],
  ['yanxi',[685316170,42623351,685316160,685316159,42623352,42623353,42623354,42623362]],
  ['yanxiNorth',[40631110,40631108,40631109,42623387,685312505,685312504,42623391,42623393,42623394]],
  ['jiuqing',[40605846,638807738,687866541,40605842,40605845]],
  ['jingyunWell',[638807769,523763697,478109300,642560665]],
  ['yuchashan',[40544887,40544224]],
  ['yuchaLane',[654664221,654664220,654664222,654664223,654664224,654664226,654664225]],
  ['zhaigong',[40605850,685441235,685428156,40605858,685441234,685441255,639122648,685441251,
    40605857,685441233,685441236,685428155,42623320,40605855,638807626,685428157,685428158,685428159,
    685428160]],
  ['renxiang',[42623321]],
  ['chengsu',[40605851,685441244,685441237,685441240,687018970,685312513]],
  ['yuqing',[43525087,43525088,40605841,40605853,40605856,40605854]],
  ['dunben',[40605852,42623340,685505671,685505673,40605859,685505669,685505672,40605860]],
  ['qianxing',[42623338,639165634,639165633,685505668,42623332,685505666,685505667,42623342,
    685505665]],
  ['jianting',[40544223]],
  ['changWest',[40606306,40606296,40606301,40606305,40606304,40606302,40606295,40606303,
    40606297,42311943,40606190,42311501,42311945,40606299,42311942,42311941,42311944,42311939]],
  ['changEast',[40606309,40606316,40606314,40606311,40606317,40606315,40606318,40606312,
    40606313,40606308,42311947,40606310,42311948]],
  ['shenwuDeck',[42740569,638741717,42740572,638741716]],
  ['shenwuInner',[40606307,638741720,638741721]],
  ['chuanxin',[40478703]],['jingxing',[40478707,653252118]],['zhisheng',[40478706]],
  ['chuanxinBack',[40585920,40585916,40478710,40478709]],
  ['fengxian',[43525082,40605609,685500174,685500173,685500211,685500202,685500204,685500198,
    685428154,639165635,685500203,685428153,685500199,639165636,639165637]],
  ['fengxianRear',[43525086,369969394,369969395]],
  ['fengxianGate',[685500200,43525076,40605606,40605608]],
  ['wenhua',[43519304]],['wenhuaGate',[40478705]],['benren',[41657453]],['jiyi',[40478701]],
  ['nanStreet',[627816470]],['nanStreetSouth',[650006039]],
  ['nanStreetNorth',['gardens7/-1_0/324','gardens7/-1_0/329']],
  ['moatCornerHall',[468870457]],['moatCornerCourt',[468870459,468870458,650008860]],
  ['southParkCourt',['gardens7/-1_0/387',650009394,478557026,650009395]],
  ['shenwu',[638741722]],['rampartNW',[156148390]],['rampartNE',[156148328]],
  ['zhongshanEast',[478557028]],['parkEastCourts',[523750659,468870449]],
  ['shenchu',[60540224,650009398,650009399,650009400]],['shenku',[60540193]],
  ['shejiSW',[523763732,523763728,523763730]],
  ['xihuaBank',[42740548,42740549]],
  ['xihuaWestCourt',[660731178,660731180,656349093,656349094,656349095,656349097,656349096]],
  ['moatSouthRow',[652280950,650006875,650006871,650006873,660667475,660667474,660667470,660667472,
    'gardens7/-1_0/293','gardens7/-1_0/294','gardens7/-1_0/422']],
  ['moatTurn',[650006877,650006883,650006880,650006882,650006885]],
  ['queyou',[638170121,642595800]],['quezuo',[638170124]],
  ['chaofang',[638170716,638170728]],['wumenRooms',[685292441,685292442,638156248,638156236]],
  ['geyan',[1339767109]],['shejiNW',['gardens7/-1_0/375','gardens7/-1_0/376','gardens7/-1_0/377']],
  ['shejiNE',[649991853,649991858,650006038,'gardens7/-1_0/245']],
  ['turretSW',[156145763]],['turretSE',[156146468]],
  ['turretNW',[156145604,42740554]],['turretNE',[156146621,42740573]],
  ['rampartSW',[156149281]],['rampartSouth',[638206927]],['rampartDrain',[156149069]],
  ['rampartSE',[156151148]],['rampartEast',[156151306]],
  ['westEaves',[638590075]],['eastEaves',[638590074]],['westLink',[638590146]],
  ['tiren',[638590133]],['westTurn',[638807747]],['jingyun',[638807739]],
  ['sheji',['gardens7/-1_0/121',687599164,687587940,687587941,687587942,687587943,649991830]],
  ['baidian',[60540199]],['shejiNorth',[60540221]],['jimen',[60540192]],
  ['shejiWest',[523750665]],['shejiSouth',[60540205,687599163,687599162]],
  ['nanxun',[40478532,660730549]],['nanxunGate',[42569627,40586541]],
  ['dengku',[40478533,40586546,40586545,40478535,40478536,660730548,660730546,
    40478537,40478541,40478542,660666776,40478538,40478543,40478544]],
  ['xihe',[638218765,638218799]],['xiheWing',[638218767]],
  ['xiehe',[638238294,638238311]],['xieheWing',[638238303]],
  ['fuyouRear',['gardens7/-1_-1/825',650010549,650010547]],
  ['westWorks',['gardens7/-1_-1/652','gardens7/-1_-1/664']],
  ['wuyingEast',[40542459]],['wuyingWest',[40542460]],['wuyingSouth',[42569635,42569637]],
  ['wuyingBank',[42569629,'gardens7/-1_-1/343']],
  ['chongNW',[638507657]],['chongNE',[638507610]],['chongSW',[638344324]],['chongSE',[638344315]],
  ['duanning',[639080214,42623328]],['longguang',[639080211,639080213,42623325]],
  ['fuyou',[650010551,1021068650,1021068648,1021068649,650010548,650010552]],
  ['fuyouHall',[650010550]],['fuyouGate',['gardens7/-1_-1/832']],
  ['moatNorth',[650010571,650010570,650010568,650010566,478553703,650010562]],
  ['moatUpper',[650010559,650010560,650010561,650010558,650010557]],
  ['moatMiddle',[650010554,650010555,650010553,650010556,478553694,'gardens7/-1_-1/745','gardens7/-1_-1/579',652345084]],
  ['moatLane',[478553688,478553689]],['moatCourt',['gardens7/-1_-1/608']],
  ['moatBend',['gardens7/-1_-1/612',625786044,625786045]],
  ['moatSouth',['gardens7/-1_-1/315',650006867,'gardens7/-1_-1/316',650006870]],['moatRow',[42740551]],
  ['westRampart',[156150832]],
  ['westScreens',[157719514,157719513,157719511,157718865,157718680,40543882,40542469]],
  ['westHospital',[625787541,625787542,625787543,40606184,40606185,40606186]],
  ['westService',[40542461]],['riverRoom',[42569631]],
  ['shouLane',[42311514,42311515,42311516,42311517,42311518,42509070,42509085,'gardens7/-1_-1/868','gardens7/-1_-1/869']],
  ['chunhua',[688124105,688124106,42348535]],
  ['zhongsi',[42450626,42450627,42450628,688124104,688124103]],
  ['laneGates',[42450632,42450622,688124108,688124107,688124101,688124102,688124116,688124117,42450621]],
  ['kitchenLane',[40606452,40606455,688124118,638807713,638807744,639109054,639109053,42509110,42509104]],
  ['westScreenWall',[42509106,638807616,638959718,638959719,228767332]],
  ['gardenNorth',[42509835,42509836,42509837]],['gardenSouth',[42509828]],
  ['gardenWestGate',[42569647,42569648,42569646,42509061,42509062]],
  ['gardenEastGate',[42569653,42569654,42569655,40605414,40605413,40605415]],
  ['gardenEast',[650781517,40587065,40587064,40587066,40543896,40543897,40543898,650784555]],
  ['eastWorks',[40543904,40543903,40543901,650784553,40543899,40543900,650784548,650784551,
    40543906,40543907,40543908]],
  ['junji',[40605848,40605849,638807768,638807563]],
  ['youyi',[638590169]],['zuoyi',[638590140]],['ningdao',[40542455]],['huanzhang',[40542456]],
  ['neiwu',[40542466,40543902,40543905]],
  ['fanglue',[40542462,40542463,40542464,40542465,40586556,40586557,40586558]],
  ['westOffices',[40586551,40586552,40586553,40586554]],
  ['westBend',[650787467,650787466]],
  ['zhongyou',[638507841,638517042,638513245,638449270]],
  ['houyou',[638507769,638507502,638460865]],
  ['zhongzuo',[638507783,638517041,638513244,638449259]],
  ['houzuo',[638507747,638507491,638460864]],
  ['zhendu',[638320793,638329250,638344012]],['zhaode',[638320792,638329249,638344003]],
  ['baoyun',[40586549]],['xianan',[40542452]],
  ['kitchens',[40606451,688124114,688124115]],['nanku',[40606449,40606450]],
  ['westCourts',[40605555,42509064,40605553,42509075,40605554,42509074,
    40605544,40605545,40605547,40605548,40605549,40605550,40605551,40605552,
    1008750883,1008750884,1008750885,40605559]],
  ['threeCourts',[40605556,42509078,42509079,42509080,40605420,40605422,40605421,
    40605417,40605425,40605423,40605424,40605419,40605416,40605418]],
  ['maoqin',[639070133,42509107]],['fengcai',[639070135,639070134]],
  ['nanShufang',[639048827]],['shangShufang',[639048723]],['yuehua',[639048970]],['rijing',[639048965]],
  ['shoukang',[40593159,40593160,40593161,40593162,40593163,40593164,40593165,40593166,40593167,40593168,42509065]],
  ['yangxin',[40606461,688124109,43512263,40606459,40606458,40606460,40606456,40606457,42509102,688124112,688124113,40606453,40606454,688124111]],
  ['xianruo',[40543884]],['xianruoGarden',[40543909,40543910,40543911,40543883,42509830,40543894,42509825,40587067,40587068,40587069,40587070]],
  ['westRanges',[40543886,40543887,40543888,40543889,40543890,40543891,40543892,40543893]],
  ['hongyi',[638590123]],['tiren',[638590122]],['longzong',[638807749]],['jingyun',[638807748]],
  ['dafotang',[40593736]],['xihua',[40343948,40478531,40542467,40586547,40586548]],['donghua',[40343947]],
  ['yude',[40542457,650971293,40542542]],['hengshou',[40542458]],
  ['wuying',[43512262]],['wuyingGate',[40542454]],['wenyuan',[40478704]],
  ['ciningGate',[40593737]],['cining',[40593735,40593738,40593739,40593741,40593742,40593743,40593744,650780269,650780270]],
  ['taihe',[638449347,638449433]],['meridian',[638156366]],
  ['zhonghe',['gardens7/-1_-1/641','gardens7/-1_-1/640']],
  ['baoheNorth',[638467894]],['qianqingWay',[638807694,638981261]],
  ['jiaotai',[638981229,638981206,638981215,638981227,638981228]],
  ['kunning',[639012193,639012133,639012159,639012166]],
  ['palace',[638473398,638807674,638308745,638981317]],
  ['gate',['gardens7/0_0/864']],['duanmen',[25097188]],['theatre',[4974233]],
  ['xishiku',[442393124,654426433,654426434]],['wangfujing',[85902975]],
  ['archive',[258088839]],['dacheng',[227782229]],
  ['pku',[240825562]],['pkuGate',[226703926]],
  ['ruc',[182855514,515161761,515161760,515161759,515161757,515161756]],
  ['thuHall',[33457842]],['bnu',[267948584]],['buaa',[265004775]],
  ['miaoying',[1021040770]],['yongding',[228041535]],['nest',[152301551]],
  ['cube',[29201257]],['centralTV',[403383764]]
].flatMap(([site,ids])=>ids.map(id=>[id,site])))
const updated=([tile,index,,,,,,oid])=>modeled.get(oid||'gardens7/'+tile+'/'+index)
const names={
  '1_2_-1':'王府井银泰 · 王府井天主堂',
  '1_2_0':'北京 apm · 王府井大街',
  '0_-1_-1':'武英殿 · 慈宁宫','0_-1_0':'武英门 · 宝蕴楼','0_0_-1':'太和殿 · 文渊阁','0_0_0':'午门 · 太和门',
  '0_-2_-1':'万善殿 · 水云榭','0_-2_0':'丰泽园 · 涵元门','0_-1_-2':'神武门 · 乾清宫','0_-1_1':'中山公园音乐堂 · 来今雨轩',
  '0_0_-2':'宁寿宫 · 乐寿堂','0_0_1':'天安门 · 端门','0_1_-1':'凝和庙旧址 · 陈独秀故居','0_1_0':'普度寺 · 南河沿大街',
  '0_-2_-2':'团城 · 承光殿','0_-2_1':'新华门 · 五神祠','0_1_-2':'北河沿大街 · 五四大街','0_1_1':'皇史宬',
  '0_-1_-3':'景山万春亭 · 寿皇殿','0_-1_2':'人民大会堂','0_0_-3':'景山东门 · 观妙亭','0_0_2':'纪念碑 · 国家博物馆',
  '0_-2_-3':'北海白塔 · 阅古楼','0_-2_2':'国家大剧院','0_1_-3':'美术馆 · 北大红楼','0_1_2':'东交民巷 · 正义路'
}
const blockTitle=(id,r)=>names[id]||r[8]||'街区 '+id
const curated=(a,b)=>Number(!!updated(b))-Number(!!updated(a))
// Load one index chunk, then reuse the original source tiles for attributes.
async function loadRows(manifest,id,index,grid){
  const [band,x,z]=id.split('_').map(Number)
  const chunk=await readJSON('register/'+band+'_'+Math.floor(index/256)+'.json.gz')
  if(chunk.version!==manifest.version)throw Error('stale index')
  const parts=await Promise.all(Object.entries(chunk.blocks[id]).map(async ([key,ids])=>{
    const {b,survey}=await cityFile(manifest,key,false)
    const checked=new Set(survey.check),omitted=new Set(survey.omit),entries=[]
    for(let j=0;j<ids.length;j+=3){
      const i=ids[j],[h,src,name]=b[i],[osm,photo]=survey.a[i]
      const ll=geo(x*512+ids[j+1]/10,z*512+ids[j+2]/10)
      const flags=(omitted.has(i)?2:checked.has(i)?1:0)|(photo?.[3]>=30?4:0)
      entries.push([key,i,name||'',...ll,h,src,osm?.[0],flags])
    }
    return entries
  }))
  const rows=parts.flat()
  if(rows.length!==grid[2]||rows.filter(r=>r[8]&1).length!==grid[4])
    throw Error('inconsistent street register')
  return rows.sort((a,b)=>curated(a,b)||(b[8]&1)-(a[8]&1)||Number(!!b[2])-Number(!!a[2])||b[5]-a[5])
}
function append(parent,tag,text,cls=''){
  const el=document.createElement(tag)
  el.className=cls
  el.textContent=text
  parent.append(el)
  return el
}
function button(parent,text,action,cls=''){
  const b=append(parent,'button',text,cls)
  b.onclick=action
  return b
}
function pager(parent,at,total,visit){
  const bar=append(parent,'div','','paging')
  button(bar,'上一页',()=>visit(at-1)).disabled=at===0
  const field=append(bar,'input','')
  field.type='number'
  field.setAttribute('aria-label','跳至页码')
  field.min=1
  field.max=Math.max(1,Math.ceil(total/limit))
  field.value=at+1
  field.onchange=()=>visit(Math.min(+field.max,Math.max(1,Math.floor(+field.value)))-1)
  append(bar,'span','/ '+count(+field.max))
  button(bar,'下一页',()=>visit(at+1)).disabled=at+1>=+field.max
}

export function refinement({go,locate,toggle,close,manifest,sites,sources,rings}){
  const root=document.getElementById('ledger'),panel=document.getElementById('queue')
  const params=new URLSearchParams(location.search)
  let jump=params.get('block')
  let filter=jump?params.get('filter'):'all'
  const cache=new Map()
  let band=0,page=0,block=-1,part=0,queue,scan,register,done=new Set(),failed=new Set()
  let revision=0
  let reviewCount=0
  const landmarks=Object.keys(sites).map(key=>[key,region(sites[key],rings)])
  const draw=()=>{
    const {bands}=queue
    const b=bands[band]
    root.replaceChildren()
    const top=append(root,'div','','queueLine')
    const select=append(top,'select','')
    select.setAttribute('aria-label','精修区域')
    bands.forEach((v,i)=>{append(select,'option',ordinal(i)+'　'+v.name).value=i})
    select.value=band
    select.onchange=()=>{band=+select.value;block=-1;page=0;draw()}
    const link=append(top,'a','同机位对比 ↗')
    link.href="./review/index.html"
    link.target='_blank'
    link.rel='noopener'
    const cards=append(root,'div','','queueFacts')
    for(const [label,n] of [['建筑面',b.total],['估高',b.estimated],['道路待核',b.review]]){
      const cell=append(cards,'div','')
      append(cell,'b',count(n))
      append(cell,'span',label)
    }
    const total=b.blocks.length
    const rendered=b.blocks.filter(r=>done.has(idOf(band,r))).length
    const reports=new Map()
    for(const row of b.blocks){
      const id=idOf(band,row)
      const report=blockReview(id,register?.blocks[id]||cache.get(id),updated,manifest.version)
      if(report&&report.faces===row[2])reports.set(id,report)
    }
    const signed=[...reports.values()].filter(r=>r.signed).length
    const state=scan?.updated?' · '+(manifest.packed?'快照':'更新')+' '+new Date(scan.updated).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Shanghai'}):''
    append(root,'p',count(total)+' 格 · 每格 512 × 512 米 · 已出图 '+count(rendered)+state,'scanNote')
    if(!band&&register)append(root,'p','本区 '+count(reviewCount)+' 面关联专门模型 · 整格复核 '+reports.size+' / '+total+' · 人工签收 '+signed+' / '+total,'modeled')
    harnessPanel(root,manifest,readJSON)
    if(block<0){
      const list=append(root,'div','','blockList')
      b.blocks.slice(page*limit,(page+1)*limit).forEach((r,i)=>{
        const [, ,n,est,check,green,lon,lat]=r
        const k=i+page*limit,id=idOf(band,r)
        const item=append(list,'div','','blockRow')
        const aim=button(item,'',()=>locate(lon,lat,850,blockTitle(id,r),b.name,id),'aim')
        aim.dataset.block=id
        append(aim,'b',ordinal(k)+'　'+blockTitle(id,r))
        append(aim,'small',n+' 面 · '+est+' 估高 · '+check+' 道路待核')
        aim.title=id+' · '+green+' 面夏季绿像素占比 ≥ 30% · 点击定位'
        if(!manifest.packed||manifest.faceIndex||register?.blocks[id]){
          const number=(register?.blocks[id]||cache.get(id))?.filter(updated).length
          button(item,(number?number+' 精修 · ':'')+'逐栋 ›',()=>{part=0;filter='all';block=k;open()},'drill')
        }
        const report=reports.get(id)
        append(item,'small',report?report.signed?'已签收':'复核有保留':done.has(id)?'已出图':failed.has(id)?'需重试':'待出图',done.has(id)||report?'ready':'')
      })
      pager(root,page,total,n=>{page=n;draw()})
    }else{
      const id=idOf(band,b.blocks[block]),rows=register?.blocks[id]||cache.get(id)
      const heading=append(root,'div','','queueLine')
      button(heading,'‹ 返回街区',()=>{block=-1;draw()},'back')
      append(heading,'b','第 '+ordinal(block)+' 格')
      const permalink=append(heading,'a',id+' ↗')
      permalink.href='?block='+id
      permalink.title='打开此格台账固定链接'
      const r=b.blocks[block],title=blockTitle(id,r)
      const focus=button(root,title+'　定位此格 ↗',()=>locate(r[6],r[7],850,title,b.name,id),'back')
      focus.title='每格按本区复核顺序编号'
      variantButton(root,manifest,id,locate,r[6],r[7])
      if(!rows||rows.length!==b.blocks[block][2]){
        append(root,'p','逐栋清单待同步，请稍后再查。')
      }else{
        const groups=reviewGroups(rows,updated,manifest.version)
        const report=reports.get(id)
        if(report){
          const detail=append(root,'details','','blockReport')
          append(detail,'summary',report.signed?'已签收':'多代理整格复核 · '+report.obscured.length+' 处遮挡待核 · 未签收')
          append(detail,'p',report.date+'　'+report.text)
          append(detail,'p','未关联的 '+report.reviewed.length+' 面有逐面记录，其中 '+(report.reviewed.length-report.obscured.length)+' 处涉及铺装、旧址或其他地物。遮挡待核编号为 '+report.obscured.join('、')+'。')
          append(detail,'p','高度达到 1.9 米的建筑、墙或屋顶投影覆盖不足 65% 的关联面为 '+report.low.join('、')+'。矮墙、台阶和坛面另行核对。')
        }
        if(!Object.hasOwn(groups,filter)||!groups[filter].length)filter='all'
        if(filter!=='all')permalink.href+='&filter='+filter
        append(root,'p','本格 '+count(rows.length)+' 个源建筑面，已有 '+count(groups.linked.length)+' 面关联精修模型。')
        const filters=append(root,'div','','faceFilters')
        filters.setAttribute('role','group')
        filters.setAttribute('aria-label','按建筑面的复核状态筛选')
        for(const [key,label] of [['all','全部'],['linked','专门建模'],['notes','有疑点'],['open','待查']]){
          if(!groups[key].length&&key!=='all')continue
          const tab=button(filters,label+' '+count(groups[key].length),()=>{
            filter=key
            part=0
            draw()
          })
          tab.dataset.filter=key
          tab.setAttribute('aria-pressed',String(key===filter))
        }
        if(filter==='notes')append(root,'p','对照 2025 年 6 月和 12 月正射记录，以下疑点均未计入精修。','noteHint')
        const filtered=groups[filter]
        for(const record of filtered.slice(part*limit,(part+1)*limit)){
          const [tile,index,name,lon,lat,h,src,oid,flags]=record
          const key=tile+' / '+index
          const row=append(root,'div','','blockRow')
          const site=updated(record),note=!site&&fieldNote(manifest.version,record)
          const label=sites[site]?.[0]
          const btn=button(row,'',()=>locate(lon,lat,Math.max(85,Math.min(450,h*4+65)),name?.slice(0,12)||'建筑面 '+index,b.name,key),'aim')
          append(btn,'b',name||(label?label+' · 关联面':note?.label||'未命名建筑面'))
          append(btn,'small',key+' · '+h.toFixed(1)+' m · '+(sources[src]||'估计'))
          if(note)append(btn,'small',note.description,'faceNote')
          btn.title=lon.toFixed(6)+', '+lat.toFixed(6)
          if(oid&&/^\d+$/.test(oid)){
            const map=append(row,'a','地图 ↗')
            map.href='https://www.openstreetmap.org/way/'+oid
            map.target='_blank'
            map.rel='noopener'
          }
          if(site)button(row,'看精修',()=>{close();go(site)},'drill').title=label
          else append(row,'small',note?'有疑点':flags&2?'已隐藏':flags&1?'道路待核':flags&4?'绿覆待核':'待核')
        }
        pager(root,part,filtered.length,n=>{part=n;draw()})
      }
    }
    const points=append(root,'div','','queueSites')
    for(const [key,area] of landmarks)if(area===band){
      button(points,sites[key][0],()=>{close();go(key)})
    }
    append(root,'p','由内向外逐格复核。点名称定位，地标可查看核验依据。统计基于替换前的建筑面，出图和局部精修均不计作整格验收。')
    panel.scrollTop=0
  }
  async function open(){
    const rev=++revision
    root.textContent='正在读取街区清单…'
    try{
      queue??=await readJSON('refine.json.gz')
      if(queue.version!==manifest.version)throw Error('version')
      if(jump){
        const area=Number(jump.split('_')[0])
        const i=queue.bands[area]?.blocks.findIndex(r=>idOf(area,r)===jump)
        if(i>=0){
          band=area;page=Math.floor(i/limit);block=i
          const lon=queue.bands[band].blocks[i][6],lat=queue.bands[band].blocks[i][7]
          locate(lon,lat,850,blockTitle(jump,queue.bands[band].blocks[i]),queue.bands[band].name,jump)
          panel.hidden=false
        }
        jump=null
      }
      if(!register&&(!manifest.packed||manifest.register)){
        register=await readJSON('register.json.gz').catch(()=>null)
        if(register?.version!==manifest.version)register=null
        if(register){
          reviewCount=0
          for(const rows of Object.values(register.blocks)){
            rows.sort(curated)
            reviewCount+=rows.filter(updated).length
          }
        }
      }
      if(block>=0){
        const grid=queue.bands[band].blocks[block],id=idOf(band,grid)
        if(!register?.blocks[id]&&!cache.has(id)){
          const rows=await loadRows(manifest,id,block,grid)
          if(cache.size>=12)cache.delete(cache.keys().next().value)
          cache.set(id,rows)
        }
      }
      if(!manifest.packed||manifest.scan){
        const current=await readJSON('scan.json').catch(()=>null)
        if(current?.version===manifest.version){
          scan=current
          done=new Set(scan.done)
          failed=new Set(scan.failed)
        }
      }
      if(rev===revision)draw()
    }catch{
      root.textContent='台账载入失败，请稍后重试。'
      button(root,'重试',open)
    }
  }
  document.getElementById('queueToggle').onclick=()=>{
    toggle('queue')
    if(!panel.hidden)open()
  }
  if(jump||params.get('queue')==='1')document.getElementById('queueToggle').click()
}
