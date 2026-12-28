// Some of the available website rasters need a different palette from
// the version fitted around a separately published component.
const measurements = {
  'anspayaxw-emblem': {neutral: 37, dust: 1, size: 1380},
  'boston-bar-logo': {inks: ['#000000', '#e52530'], size: 1690, dust: 3, alpha: 97},
  'chawathil-logo': {inks: ['#ffffff', '#493534', '#7a7788', '#eeea31', '#dcae9e', '#978885', '#d58988'], size: 1450, dust: 2},
  'cheslatta-carrier-logo': {inks: ['#ffffff', '#231f20', '#fff200', '#777475', '#c5c2c1'], size: 1900, dust: 2},
  'gitlaxtaamiks-banner': {size: 2400, dust: 2, keepGreys: false, inks: ['#ffffff', '#231f20', '#a62413', '#554a42', '#948d88', '#ded8d5', '#ebe5e4', '#e9dade']},
  'gwasala-nakwaxdaxw-logo': {inks: ['#ffffff', '#8e1a1a', '#c12729', '#191c26', '#e4dbd3'], size: 2440, dust: 3, alpha: 110},
  'mamalilikulla-logo': {inks: ['#ffffff', '#000000', '#a6c9d9', '#dbe9ef', '#eef5f8', '#242526', '#6c787b'], neutral: 12, dust: 5, size: 1080},
  'okanagan-emblem': {size: 2120, dust: 2},
  'osoyoos-logo': {inks: ['#0c0c0f', '#fdfdfd', '#98552e', '#b8112b', '#a51a34', '#4d1221', '#965634', '#472a1c', '#07538f', '#e2ae05', '#363538', '#6d6b6b', '#a3a3a4', '#d1d0d0', '#1c1c1c', '#515155', '#b7b8b9'], neutral: 29, size: 835, accuracy: 0.98, dust: 15},
  'scianew-logo': {inks: ['#231f20', '#ffffff', '#e1282b', '#939162', '#5e65a1', '#a9adce', '#8289b6', '#d2d5e5', '#878686', '#6d73aa', '#757cb1', '#9299bf', '#9da3c7', '#b8bfd9', '#c4c8dd', '#dbdeec', '#ebeef6', '#4f598e'], size: 2020, dust: 3, neutral: 13},
  'seabird-island-logo': {inks: ['#000000', '#951318'], size: 1760, dust: 2, alpha: 129},
  'skwlax-te-secwepemculecw-logo': {inks: ['#ffffff', '#2d2824', '#938b88', '#ad302a', '#e9e8e6', '#89a2cd', '#557243', '#263d23', '#82916f', '#376a32', '#bfc7ae', '#201a19'], size: 1760, dust: 3, neutral: 18},
  'snaw-naw-as-logo': {size: 2380, dust: 2},
  'tsay-keh-dene-emblem': {inks: ['#fbfefc', '#4a2e1c', '#fd7201', '#01b9fe', '#bab2a6', '#2ca602', '#000100', '#ba944b', '#022d9d', '#153a01', '#008afe', '#f3cf04', '#756252', '#e9dfd6', '#d1d1d1', '#b4b4b4', '#949494', '#6e6d6d', '#49484a', '#202020', '#361a0d', '#d5be93', '#465438', '#779f35'], size: 1510, dust: 9, neutral: 21, accuracy: 0.88},
  'tsou-ke-emblem': {size: 1660, dust: 3, neutral: 38},
  'wetsuweten-first-nation-emblem': {inks: ['#fff200', '#2d2a26', '#f1f2f2', '#ce0e2d', '#4caf45', '#2b3d93', '#5dccf5', '#a8d26e', '#8c776c', '#288ecd', '#9ee0f9', '#c2ded2', '#2965af', '#296702', '#258337', '#81c268', '#e9eda2', '#60432a', '#f5f5f9', '#dde8ee', '#326528'], size: 735, dust: 6, accuracy: 1.05},
  'whispering-pines-clinton-logo': {inks: ['#9d8967', '#fefefe', '#000000', '#514738', '#322500', '#2e6b88', '#7a6a54', '#c27e00', '#8d2600', '#c5beae', '#2a3a62', '#878686', '#0f3808', '#295913', '#5c7726', '#f0b425', '#9a162b', '#3d2111', '#635882'], size: 1140, dust: 3, neutral: 0}
}

export function localFit(key, settings) {
  if (!settings.inks) {
    settings.keepGreys = true
    settings.colours ??= 13
  }
  Object.assign(settings, measurements[key])
  tuneNation(key, settings)
  return settings
}

function tuneNation(key,settings){
  if(key==='yale-logo'){
    settings.inks='7f5120 ffffff 3280c2 211e1f ca7129 ea212a 2d3292 00a9eb 005ead'.split(' ').map(c=>'#'+c)
    settings.isolate=({data,info:{width}})=>{
      for(let y=366;y<865;y++)for(let x=28;x<width-28;x++){
        const i=4*(y*width+x),r=data[i],g=data[i+1],b=data[i+2]
        if(r<42||g<115||r>250&&b>218||g>246&&r>230||g-r>102)continue
        if(Math.max(r,g,b)-Math.min(r,g,b)<12)continue
        if((r>g+24&&r>b+20)||g<b-83)continue
        data.set([50,128,194],i)
      }
    }
  }
  // Preserve the narrow crossbars and diagonals in the second line.
  if(key==='boston-bar-logo'){
    settings.alpha=125
    settings.isolate=({data,info})=>{
      for(let y=67;y<info.height;y++)for(let x=97;x<info.width;x++){
       const i=4*(y*info.width+x)
       data[i+3]=Math.min(255,data[i+3]*2.7)
      }
    }
  }
  if(key==='xwisten-logo'){
    settings.alpha=140;settings.size=1520;settings.dust=3
    settings.isolate=({data})=>{for(let i=0;i<data.length;i+=4)data[i+3]=Math.round(data[i+3]*data[i]/255)}
  }
}
export function enhancement(key,drawing){
 let svg=drawing.svg
 if(key==='xwisten-logo'){
  const duplicate=svg.slice(svg.indexOf('  <g id="artwork"'),svg.indexOf('</svg>'))
    .replace('id="artwork"','id="shadow"').replaceAll('id="ink-', 'id="shade-').replaceAll('fill="#ffffff"','fill="#000000"')
  const defs='  <defs>\n    <filter id="soften" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>\n  </defs>\n'
  svg=svg.replace('  <g id="artwork"',defs+'  <g opacity=".7" filter="url(#soften)" transform="translate(1 3)">\n'+duplicate+'  </g>\n  <g id="artwork"')
 }
 if(key==='scianew-logo'||key==='yale-logo'){
  const scale=svg.match(/scale\(([\d.]+) -([\d.]+)\)/)
  const sx=+scale[1],sy=+scale[2],h=drawing.height
  const X=v=>Math.round(v/sx),Y=v=>Math.round((h-v)/sy)
  const radial=key==='scianew-logo'
  const grad=radial?'radialGradient':'linearGradient'
  const description=radial?'cx="'+X(846)+'" cy="'+Y(847)+'" r="'+X(560)+'"':'x1="0" y1="'+Y(380)+'" x2="0" y2="'+Y(830)+'"'
  const stops=radial?[[0,'ffffff'],[.175,'eaecf3'],[.34,'c7cadf'],[.56,'9da3c7'],[.77,'757cae'],[1,'5b63a0']]:[[0,'3280c2'],[.15,'5d95cc'],[.43,'a8d0e3'],[.76,'d6df94'],[1,'f0e94c']]
  let markup='<'+grad+' id="wash" gradientUnits="userSpaceOnUse" '+description+'>\n'
  for(const [t,c] of stops)markup+='      <stop offset="'+t+'" stop-color="#'+c+'"/>\n'
  markup+='    </'+grad+'>'
  let ids=new Set(radial?'5e65a1 a9adce 8289b6 d2d5e5 6d73aa 757cb1 9299bf 9da3c7 b8bfd9 c4c8dd dbdeec ebeef6 4f598e'.split(' '):'3280c2 d5df95 8dbadd b9d5c9 6299ce'.split(' '))
  svg=svg.replace('  <g id="artwork"', '  <defs>\n    '+markup+'\n  </defs>\n  <g id="artwork"')
    .replace(/fill="#(\w+)"/g,(tag,c)=>ids.has(c)?'fill="url(#wash)"':tag)
 }
 return {...drawing,svg}
}
