// Work in premultiplied colour to keep the outside of a transparent key line
// from borrowing the RGB values of the transparent surround.
export function sampleGrid(native, size) {
  const { data: src, info: { width, height } } = native
  const q = size / Math.max(width, height)
  const w = Math.max(1,Math.round(width*q)),h = Math.max(1,Math.round(height*q))
  if(w===width && h===height) return native
  const out=new Uint8ClampedArray(4*w*h)
  const samples = Math.max(1,Math.ceil(.81/q))
  const normal = 1 / (samples*samples)
  for (let y=0,pos=0;y<h;y++)for(let x=0;x<w;x++,pos+=4) {
    let alpha=0,r=0,g=0,b=0
    for(let v=0;v<samples;v++){
      const py=Math.max(0,(y+(v+.5)/samples)*height/h-.5)
      const iy=Math.floor(py),fy=py-iy,next=iy+1<height?4*width:0
      for(let u=0;u<samples;u++){
        const px=Math.max(0,(x+(u+.5)/samples)*width/w-.5)
        const ix=Math.floor(px),fx=px-ix,j=4*(iy*width+ix)
        const k=j+(ix+1<width?4:0)
        const a0=src[j+3]*(1-fx)*(1-fy),a1=src[k+3]*fx*(1-fy)
        const a2=src[j+next+3]*(1-fx)*fy,a3=src[k+next+3]*fx*fy
        alpha+=a0+a1+a2+a3
        r+=a0*src[j]+a1*src[k]+a2*src[j+next]+a3*src[k+next]
        g+=a0*src[j+1]+a1*src[k+1]+a2*src[j+next+1]+a3*src[k+next+1]
        b+=a0*src[j+2]+a1*src[k+2]+a2*src[j+next+2]+a3*src[k+next+2]
      }
    }
    if(alpha>0){out[pos]=r/alpha;out[pos+1]=g/alpha;out[pos+2]=b/alpha;out[pos+3]=alpha*normal}
  }
  return {data:new Uint8Array(out.buffer),info:{width:w,height:h,channels:4}}
}

// A second, portable path fitter for a mask of flat inks. Each boundary is
// walked once. Its midpoints are smoothed over a few samples, then fitted to
// straight lines or quadratic Béziers with the error bounded at each sample.
// The returned path uses the same five-unit, bottom-up grid as the other fits.
export function outline(fields, w, h, number, options = {}) {
  const pixels = new Uint8Array((w + 2) * (h + 2))
  const stride = w + 2
  let first = h, last = 0
  for (let y=0; y<h; y++) {
    for (let x=0, i=y*w, j=(y+1)*stride+1; x<w; x++, i++, j++) {
      const v=fields[i]
      if (v===number || (v>number && (number===1 && options.underlay ||
          !options.noTrap && (x && fields[i-1]===number || x+1<w && fields[i+1]===number ||
            y && fields[i-w]===number || y+1<h && fields[i+w]===number)))) {
        pixels[j]=1
        if (y<first) first=y
        if (y>last) last=y
      }
    }
  }
  const delta = [1,stride,-1,-stride]
  const dx = [1,0,-1,0], dy = [0,1,0,-1]
  // Each oriented edge has ink to its right. At a diagonal contact, keep
  // the two outlines separate. This also preserves tiny counters in type.
  const right = [0,-1,-stride-1,-stride]
  const left = [-stride,0,-1,-stride-1]
  const result = []
  const dust = Math.max(0,options.dust ?? 4)
  const tol = options.accuracy ?? .67
  for (let y=first;y<=last;y++) {
    for (let x=0,p=(y+1)*stride+1;x<w;x++,p++) {
      if (pixels[p]!==1 || (pixels[p-stride]&1)) continue
      const xs=[], ys=[]
      let d=0, pos=p, a=x, b=y, area=0
      do {
        if (!d) pixels[pos]|=2
        xs.push(a+dx[d]*.5)
        ys.push(b+dy[d]*.5)
        area+=a*dy[d]
        pos+=delta[d];a+=dx[d];b+=dy[d]
        if (pixels[pos+left[d]]&1) {
          if (pixels[pos+right[d]]&1) d=(d+3)&3
          else d=(d+1)&3
        } else if (!(pixels[pos+right[d]]&1)) d=(d+1)&3
        if (xs.length>4*w*h+4) throw Error('Check outline')
      } while (pos!==p || d!==0)
      if (Math.abs(area)<=dust) continue
      result.push(curve(xs,ys,h,tol))
    }
  }
  return result.join('')
}

function curve(xs,ys,h,tolerance) {
  const n=xs.length
  const X=new Float64Array(n+1),Y=new Float64Array(n+1),arc=new Float64Array(n+1)
  // Begin near the top of the contour. A split at the opposite point
  // avoids a degenerate chord when fitting a closed ring.
  const r=Math.min(n>>1,Math.max(2,Math.min(4,Math.round(tolerance*4))))
  for(let i=0;i<n;i++){
    let xt=0,yt=0
    for(let j=1-r;j<r;j++){
      const k=(n+i+j)%n, weight=r-Math.abs(j)
      xt+=xs[k]*weight; yt+=ys[k]*weight
    }
    X[i]=xt/(r*r)
    Y[i]=h-yt/(r*r)
    if(i)arc[i]=arc[i-1]+Math.hypot(X[i]-X[i-1],Y[i]-Y[i-1])
  }
  X[n]=X[0];Y[n]=Y[0]
  arc[n]=arc[n-1]+Math.hypot(X[n]-X[n-1],Y[n]-Y[n-1])
  let path='M'+point(X[0],Y[0])
  const tol2=tolerance*tolerance
  function point(x,y){return Math.round(5*x)+' '+Math.round(5*y)}
  function fit(a,b,level) {
    const x=X[a],y=Y[a],u=X[b],v=Y[b],dx=u-x,dy=v-y,dd=dx*dx+dy*dy
    const length=arc[b]-arc[a]
    let straight=true,sx=0,sy=0,mass=0
    for(let i=a+1;i<b;i++){
      const px=X[i]-x,py=Y[i]-y
      const at=Math.min(1,Math.max(0,(px*dx+py*dy)/(dd||1)))
      if((px-at*dx)**2+(py-at*dy)**2>tol2*.63)straight=false
      const t=(arc[i]-arc[a])/(length||1),s=1-t,c=2*s*t
      sx+=c*(X[i]-s*s*x-t*t*u)
      sy+=c*(Y[i]-s*s*y-t*t*v)
      mass+=c*c
    }
    if(straight||!mass||level>40){
      if(b<n)path+='L'+point(u,v)
      return
    }
    const bx=sx/mass,by=sy/mass
    let peak=0,k=a+1
    for(let i=a+1;i<b;i++){
      const t=(arc[i]-arc[a])/length,s=1-t,c=2*s*t
      const err=(X[i]-s*s*x-t*t*u-c*bx)**2+(Y[i]-s*s*y-t*t*v-c*by)**2
      if(err>peak){peak=err;k=i}
    }
    if(peak<=tol2){
      path+='Q'+point(bx,by)+' '+point(u,v)
      return
    }
    if(b-a>100&&(k-a<.05*(b-a)||b-k<.05*(b-a))) k=(a+b)>>1
    fit(a,k,level+1);fit(k,b,level+1)
  }
  fit(0,n>>1,0)
  fit(n>>1,n,0)
  return path+'Z'
}

export function adjustInks(inks,native,settings){
 if(!settings.keepGreys||settings.inks)return inks
 const greys=inks.filter(ink=>Math.max(...ink)-Math.min(...ink)<24)
 let count=0,dark=0,middle=0,d=native.data
 for(let i=0;i<d.length;i+=4){
   if(d[i+3]<128)continue
   count++
   if(Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])>=27)continue
   if(d[i+1]<60)dark++
   if(d[i+1]>68&&d[i+1]<184)middle++
 }
 if(dark>=20&&dark>count*.0009&&!greys.some(i=>i[1]<68))inks.push([26,24,24])
 if(middle>=40&&middle>count*.007&&!greys.some(i=>i[1]>=68&&i[1]<188))inks.push([135,134,134])
 if(inks.some(i=>i[1]<81&&Math.max(...i)-Math.min(...i)<16)&&inks.some(i=>i[1]>222&&Math.max(...i)-Math.min(...i)<16))settings.neutral=28
 return inks
}
