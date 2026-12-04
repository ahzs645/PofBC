import catalogue from '../data/catalogue.json';

// Coordinates belong to the original reconstructed SVG artwork. All lengths in
// the scene are metres. Only Migration's nominal panel size is documented.
const configs = [
 {id:'fire-day-1938',short:'Fire-day notice',date:'1938',width:.76,clearance:.88,material:'painted timber',posts:'timber',postX:[55,495],panels:[[0,0,550,424]],mechanism:'notice',reference:0},
 {id:'deer-lake-1960s',short:'Deer Lake',date:'1960s',width:1.55,clearance:.72,material:'painted timber',posts:'white-timber',postX:[50,930],postTopY:248,postWidthSvg:58,panels:[[145,3,710,240],[20,248,960,472]],mechanism:'reposition',centres:[220,361.5,513,651,782],mountY:98,reference:4},
 {id:'surrey-1962',short:'Surrey Hall 13',date:'1962',width:1.55,clearance:.74,material:'painted timber',posts:'timber',postX:[20,975],postTopY:282,postWidthSvg:24,panels:[[150,60,710,216],[20,282,960,405]],mechanism:'reposition',centres:[232,365,498,636,776],mountY:156,reference:1},
 {id:'queen-charlotte-2008',short:'Queen Charlotte',date:'2008',width:1.6,clearance:.66,material:'timber / sign sheet',posts:'round-timber',postX:[40,988],postTopY:0,postWidthSvg:80,frontFixings:false,panels:[[90,50,850,210],[48,293,904,346],[85,260,860,30]],mechanism:'reposition',centres:[200,406,612,818],mountY:212,reference:0},
 {id:'lantzville-2010',short:'Lantzville',date:'2010',width:1.2,clearance:.38,material:'sign sheet',posts:'timber',postX:[-35,1035],roof:true,panels:[[10,10,980,880]],mechanism:'reposition',centres:[144,373,610,849],mountY:218,reference:3,banRect:[20,300,960,230],banType:'insert',water:{centres:[121,368.5,627,885],mountY:858,reference:2}},
 {id:'metro-vancouver-2016',short:'Metro Vancouver',date:'2016',width:1.3,clearance:1.12,material:'sign sheet',posts:'round-steel',postX:[35,955],postWidthSvg:23,postTopY:-87,panels:[[0,0,1000,500]],mechanism:'reposition',centres:[100,300,500,700,900],mountY:396,reference:2},
 {id:'bcfs-flame',short:'Flame header',date:'2017',width:1.25,clearance:.82,material:'sign sheet',posts:'dark-timber',postX:[-53,1176],postTopY:-118,postWidthSvg:48,frameTop:{y:-94,height:48},panels:[[0,0,1100,560],[0,600,1100,275]],mechanism:'reposition',centres:[167.5,430,689,942.5],mountY:790,reference:1},
 {id:'bcfs-smokey',short:'Smokey header',date:'2017',width:1.25,clearance:.27,material:'sign sheet',posts:'timber',postX:[25,1040],postWidthSvg:36,panels:[[0,0,1100,830]],mechanism:'reposition',centres:[143,399.5,666,936.5],mountY:768,reference:1},
 {id:'lake-cowichan-2019',short:'Lake Cowichan',date:'2019',width:1.6,clearance:1.04,material:'sign sheet',posts:'steel',postX:[120,1480],frontFixings:false,panels:[[0,0,1600,800]],mechanism:'reposition',centres:[215,508,804,1103,1391],mountY:714,reference:1,concept:true},
 {id:'migration-2022',short:'Port Renfrew',date:'2021 / 22',width:1.2192,clearance:1.05,material:'aluminum',posts:'timber',postX:[80,880],frontFixings:true,panels:[[0,0,960,720]],mechanism:'bolted',centres:[106.2500,353.31587,601.12623,849.78597],mountY:637.33846,reference:3,banRect:[-475,757,1910,238],banType:'bolted',dimensionsDocumented:true,drill:.00635},
 {id:'firesmart-dial-2022',short:'FireSmart dial',date:'2022',width:1.15,clearance:.37,material:'sign sheet',posts:'white-timber',postX:[450],postTopY:220,postWidthSvg:77,frontFixings:false,markerFastener:'rear',panels:[[0,0,900,600]],mechanism:'pivot',pivot:[449,520],reference:0,concept:true},
 {id:'kamloops-2023',short:'Kamloops',date:'2023',width:1.25,clearance:.52,material:'sign sheet',posts:'timber',postX:[-59,1136],postWidthSvg:85,panels:[[0,0,1100,620]],mechanism:'slider',centres:[156,415,677,944],mountY:586,reference:2,railY:601},
 {id:'golden-ears-2024',short:'Golden Ears',date:'2024',width:1.5,clearance:1.16,material:'sign sheet',posts:'white-timber',postX:[100,1100],panels:[[0,0,1200,430]],mechanism:'reposition',centres:[150.875,451.125,751.375,1051.625],mountY:265,reference:3,banRect:[110,485,980,263],banType:'chains'},
 {id:'vernon-2025',short:'Vernon dial',date:'2025',width:1.25,clearance:1.0,material:'sign sheet',posts:'perforated-steel',postX:[254,716],postWidthSvg:24,postTopY:20,frontFixings:false,panelRadiusSvg:17,panels:[[5,5,990,650]],mechanism:'pivot',pivot:[498,528],reference:1},
 {id:'archival-five-class',short:'Ranger station',date:'Undated',width:1.75,clearance:.68,material:'painted timber',posts:'white-timber',postX:[0,1107],postTopY:265,postWidthSvg:60,panels:[[165,20,770,250],[20,265,1060,535]],mechanism:'reposition',centres:[235,372,540,703,846.5],mountY:118,reference:3}
];

const descriptions={
 notice:'Whole notice on a removable carrier',
 reposition:'Lift, reposition, and reseat the marker',
 bolted:'Bolt, nylon nut, washer, and removable pointer',
 pivot:'Central axle with a rotating pointer',
 slider:'Captive carriage in a horizontal guide'
};
export const installations=configs.map(c=>{
 const v=catalogue.find(v=>v.id===c.id);
 const vb=Array.isArray(v.viewBox)?v.viewBox:String(v.viewBox).split(/[ ,]+/).map(Number);
 return {...v,frontFixings:false,...c,markerFastener:c.markerFastener||(c.mechanism==='reposition'||c.mechanism==='slider'?'rear':'front'),svgWidth:vb[2],svgHeight:vb[3],scale:c.width/vb[2],mechanismLabel:descriptions[c.mechanism],thickness:c.material==='painted timber'?.025:c.id==='queen-charlotte-2008'?.024:.003,scaleNote:c.dimensionsDocumented?'Main panel: documented 48 × 36 in (1.2192 × 0.9144 m). Other construction dimensions are model assumptions.':'Installation scale, material thickness and hidden hardware are model assumptions; visible proportions are fitted to the source photographs.'};
});
export const byId=Object.fromEntries(installations.map(v=>[v.id,v]));

