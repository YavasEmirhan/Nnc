/* the ring of dust round the tower, drawn by the graphics card: a cloud with real thickness and dark lanes, and tens of thousands of single grains in front of and inside it.
   Galaxy(phone) gives null when the card cannot do it; the page then keeps its simpler ring */
window.Galaxy=phone=>{
const cv=document.createElement('canvas'),gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});if(!gl)return null;
const TW=2048,TH=256,N=phone?18000:60000,M0=.62,M1=1.38;
const NOISE=`
float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*p.y*7.13+p.x*3.1);}
float vn(vec2 p,float w){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=vec2(mod(i.x,w),i.y),b=vec2(mod(i.x+1.,w),i.y);return mix(mix(h2(a+.5),h2(b+.5),f.x),mix(h2(a+vec2(.5,1.5)),h2(b+vec2(.5,1.5)),f.x),f.y);}
float fb(vec2 p,float w){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p,w);p=p*2.+vec2(0.,17.3);w*=2.;a*=.5;}return s/.97;}`;
/* the map of the cloud, worked out once: along x the way round, along y from the inner to the outer edge. r: how much dust, g: dark lanes, b: fine threads, a: bright knots */
const MAP=`#version 300 es
precision highp float;out vec4 o;${NOISE}
float bell(float x,float c,float w){x=(x-c)/w;return exp(-x*x);}
void main(){float u=gl_FragCoord.x/${TW}.,m=mix(${M0},${M1},gl_FragCoord.y/${TH}.);float t=u;
 float w1=fb(vec2(t*9.,m*7.),9.)-.5,w2=fb(vec2(t*21.,m*17.+5.),21.)-.5;float r=m+w1*.13+w2*.05;          /* the edges wander */
 float big=fb(vec2(t*5.,3.+m*1.5),5.);
 float p=bell(r,.985,.090)+.13*bell(r,.99,.20)+.62*bell(r,.868,.042)*smoothstep(.36,.62,fb(vec2(t*7.,41.),7.))+.55*bell(r,1.105,.04)*smoothstep(.40,.66,fb(vec2(t*6.,63.),6.));
 float s=t*3.;vec2 q=vec2(t*34.,(m+t*0.)*30.+w1*5.);float c=fb(q+vec2(0.,w2*3.),34.);
 float d=p*mix(.26,1.,smoothstep(.16,.78,c))*mix(.86,1.18,smoothstep(.30,.68,big));
 float l=1.-abs(2.*fb(vec2(t*18.,r*34.+w2*1.2+80.),18.)-1.);float lane=smoothstep(.66,.98,l)*bell(r,.985,.075)+.55*smoothstep(.60,.80,fb(vec2(t*40.,m*52.+120.),40.))*bell(r,.97,.08);
 float th=1.-abs(2.*fb(vec2(t*44.,r*78.+w1*1.5+200.),44.)-1.);float thr=pow(th,5.)*p;
 float kn=pow(smoothstep(.55,.86,fb(vec2(t*48.,m*40.+300.),48.)),1.6)*p;
 o=vec4(clamp(d,0.,1.),clamp(lane,0.,1.),clamp(thr,0.,1.),clamp(kn,0.,1.));}`;
const COMMON=`
uniform vec2 R;uniform vec4 G;/* rx, ry, cos and sin of the tilt */uniform vec2 O;/* middle on the canvas */uniform float K,T,LA,SEEN;uniform sampler2D D;uniform vec4 L[6];uniform float Q[6];/* where the names stand: the dust thins out behind them */
const float TAU=6.28318530718,CI=.955;
float ad(float a){return mod(a-LA+3.14159265,TAU)-3.14159265;}
float shown(float a){if(SEEN>=TAU)return 1.;float p=mod(LA-a,TAU);return clamp(max(1.-(p-SEEN)*4.,1.-(TAU-p)*7.),0.,1.);}
vec4 dust(float a,float m){return textureLod(D,vec2(fract((a-T*.030)/TAU),(m-${M0})/${(M1-M0).toFixed(2)}),0.);}
vec4 soft(float a,float m){return textureLod(D,vec2(fract((a-T*.030)/TAU),(m-${M0})/${(M1-M0).toFixed(2)}),${phone?'3.':'2.5'});}
float shy(vec2 p){float k=1.;for(int i=0;i<6;i++){vec2 d=abs(p-L[i].xy);d.x=max(d.x-L[i].z+L[i].w*.6,0.);k*=1.-Q[i]*smoothstep(1.,.0,length(d)/(L[i].w*3.1));}return k;}
float rise(float a){return .014*sin(a*2.+T*.11)+.008*sin(a*5.-T*.17+1.);}  /* the sheet is not quite flat, it swells slowly */`;
const QUAD=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const CLOUD=`#version 300 es
precision highp float;out vec4 o;${COMMON}
void main(){vec2 s=(vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)-O)/K;vec2 q=vec2(s.x*G.z+s.y*G.w,-s.x*G.w+s.y*G.z);
 float e=length(vec2(q.x/G.x,q.y/G.y));if(e<.60||e>1.42){o=vec4(0.);return;}
 float jit=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float am=atan(q.y/G.y,q.x/G.x);vec4 f=textureLod(D,vec2(fract((am-T*.030)/TAU),(e+rise(am)*.6-${M0})/${(M1-M0).toFixed(2)}),1.3);float th=smoothstep(.0,.6,f.b),ln=f.g;
 float sh=shy(vec2(gl_FragCoord.x,R.y-gl_FragCoord.y));vec3 C=vec3(0.);float A=0.;const int S=${phone?9:16};
 for(int i=0;i<S;i++){float h=(float(i)+.5+(jit-.5)*.35)/float(S)*2.-1.;                      /* from the side facing us through the cloud */
  float z=-h*.062;                                   /* height above the sheet, in ring widths */
  vec2 w=vec2(q.x/G.x,(q.y+z*G.x*CI)/G.y);float m=length(w),a=atan(w.y,w.x);float zz=(z-rise(a))/.0235;float v=exp(-zz*zz);if(v<.01)continue;
  vec4 n=soft(a,m+z*.25);n.g=mix(n.g,ln,.45)*.95;n.b=mix(n.b,th,.5);n.r*=mix(.84,1.2,th);float near=.5+.5*sin(a);
  float d=n.r*v*1.12*shown(a);float da=ad(a),lit=exp(-da*da*5.5),hot=exp(-da*da*34.);
  vec3 cool=mix(vec3(.17,.31,.56),vec3(.72,.77,.84),smoothstep(.22,.95,n.r))+vec3(.10,.04,-.03)*smoothstep(.5,.9,n.a);
  vec3 gold=mix(vec3(.88,.52,.13),vec3(1.,.86,.52),smoothstep(.15,.8,n.r));
  vec3 c=mix(cool*mix(.86,1.,near),gold*1.12,clamp(lit*.92,0.,1.))+vec3(1.,.90,.62)*hot*.34;
  c*=.78+1.1*n.a+.8*n.b;
  float ex=(d*.52+n.g*v*.42*shown(a)*smoothstep(.10,.42,n.r)*mix(.35,1.,near))*${phone?'.46':'.265'}*mix(.95,1.2,near);float al=1.-exp(-ex*1.35);
  vec3 em=c*(1.-n.g*.82);C+=(1.-A)*al*em;A+=(1.-A)*al*.86;if(A>.96)break;}
 /* light that hangs in the air round the dust */
 float a=atan(q.y/G.y,q.x/G.x),da=ad(a),x=(e-.985)/.15,on=shown(a);float ha=exp(-x*x)*on;vec3 H=mix(vec3(.22,.36,.60)*.105,vec3(1.,.70,.26)*.17,exp(-da*da*6.))*ha;
 C+=(1.-A)*H;A=max(A,max(C.r,max(C.g,C.b)));o=vec4(min(C,vec3(A)),A)*mix(1.,sh,.62);}`;
const GRAINV=`#version 300 es
in vec4 g;/* angle, distance, height, size */in vec4 e;/* brightness, color, own pace, phase */out vec4 c;out float soft_;${COMMON}
void main(){float a=g.x+T*(.030+e.z),m=g.y,s=sin(a);vec4 n=dust(a,m);float near=.5+.5*s,z=g.z+rise(a);
 vec2 q=vec2(cos(a)*m*G.x,s*m*G.y-z*G.x*CI);vec2 p=vec2(q.x*G.z-q.y*G.w,q.x*G.w+q.y*G.z)*K+O;gl_Position=vec4(p.x/R.x*2.-1.,1.-p.y/R.y*2.,0.,1.);
 float da=ad(a),lit=exp(-da*da*7.),hot=exp(-da*da*40.),tw=.80+.20*sin(T*(1.1+e.w)+e.w*40.),big=step(4.5,g.w);
 float sz=g.w*mix(.62,1.32,near)*K*clamp(G.x/520.,.72,1.35)*(1.+hot*.35);gl_PointSize=max(sz*2.6,1.4);soft_=big;
 float b=e.x*tw*shown(a)*mix(.80,1.,near)*(mix(.26,1.2,smoothstep(.02,.45,n.r))+n.a*.7)*(1.-n.g*.45)*(1.+lit*.75+hot*.35);b*=mix(1.,.10+.75*lit,big)*shy(p);
 if(sz*2.6<1.4)b*=pow(sz*2.6/1.4,2.);
 vec3 k=mix(mix(vec3(.62,.78,1.),vec3(1.,.97,.90),smoothstep(.0,.55,e.y)),vec3(1.,.80,.50),smoothstep(.72,1.,e.y));k=mix(k,mix(vec3(1.,.76,.34),vec3(1.,.95,.80),hot),clamp(lit*1.05,0.,1.));c=vec4(k*b,b);}`;
const GRAINF=`#version 300 es
precision highp float;in vec4 c;in float soft_;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float f=mix(exp(-r*5.2)*(1.-r),smoothstep(1.,.62,r)*(.55+.45*r)*.5,soft_);vec3 k=min(c.rgb*f,vec3(1.));float a=max(k.r,max(k.g,k.b));o=vec4(k,a);}`;
/* the programs are only ordered here. Asking for one before it is done would stop the whole page, on a phone for up to a second */
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},order=(v,f,at)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));at.forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);return p},prog=p=>{if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('ring '+gl.getProgramInfoLog(p));const u={};['R','G','O','K','T','LA','SEEN','D','L','Q'].forEach(n=>u[n]=gl.getUniformLocation(p,n));return{p,u}};
const l4=new Float32Array(24),l1=new Float32Array(6);let cloud,grain,vq,vg,tex,lost=true,state=0;const par=gl.getExtension('KHR_parallel_shader_compile');
const place=()=>[order(QUAD,MAP,['p']),order(QUAD,CLOUD,['p']),order(GRAINV,GRAINF,['g','e'])];
const build=P=>{
 const map=prog(P[0]);cloud=prog(P[1]);grain=prog(P[2]);
 vq=gl.createVertexArray();gl.bindVertexArray(vq);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,TW,TH,0,gl.RGBA,gl.UNSIGNED_BYTE,null);[[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(q=>gl.texParameteri(gl.TEXTURE_2D,...q));
 const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);gl.viewport(0,0,TW,TH);gl.disable(gl.BLEND);gl.useProgram(map.p);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.generateMipmap(gl.TEXTURE_2D);
 /* the grains keep to the dust: most in the main band, some astray, a few large ones close to us and out of focus */
 let q=4321;const r=()=>(q=(q*16807)%2147483647)/2147483647,gs=()=>(r()+r()+r()+r()-2)*.866,B=new Float32Array(N*8);
 for(let i=0;i<N;i++){const k=r(),far=k>.84,big=i<(phone?16:46);let m=k<.52?.985+gs()*.054:k<.69?.868+gs()*.029:k<.84?1.105+gs()*.030:.99+gs()*.15;m=Math.min(1.33,Math.max(.68,m));const sz=big?5+r()*9:.36+Math.pow(r(),10)*2.4+r()*.30;
  B.set([r()*Math.PI*2,big?.9+r()*.28:m,gs()*(far?.030:.0125)*(big?2.4:1),sz,big?.10+r()*.16:.20+Math.pow(r(),3.4)*.95,r(),(r()-.5)*.011+(1-m)*.012+(big?.01:0),r()],i*8)}
 vg=gl.createVertexArray();gl.bindVertexArray(vg);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,B,gl.STATIC_DRAW);[0,1].forEach(i=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,i*16)});gl.bindVertexArray(null)};
const begin=()=>{const P=place(),t0=performance.now(),look=()=>{if(par?!P.every(p=>gl.getProgramParameter(p,par.COMPLETION_STATUS_KHR))&&performance.now()-t0<8000:performance.now()-t0<500){setTimeout(look,60);return}try{build(P);lost=false;state=1;/* one picture out of sight, so that the first real one comes without a hitch */draw({lx:120,ly:200,rx:300,ry:80,cy:300,C:1,Z:.1},0,7,0,innerWidth,innerHeight,1,Array.from({length:6},()=>[0,0,1,1,0]))}catch(e){console.warn(e.message);state=-1}};look()};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});cv.addEventListener('webglcontextrestored',begin);
/* one picture of the whole ring. Gives back where it belongs on the page, null while the card is away or still preparing (state 0; -1 means it cannot do it) */
const draw=(o,la,seen,clock,W,H,S,names)=>{if(lost)return null;
 const x0=Math.max(0,o.lx-o.rx*1.42),x1=Math.min(W,o.lx+o.rx*1.42),hh=Math.min(H,((o.ry+o.rx*Math.abs(o.Z))*1.36+o.rx*.09)*2),Y=o.cy-hh/2,w=Math.ceil((x1-x0)*S/16)*16,h=Math.ceil(hh*S/64)*64;if(cv.width!==w||cv.height<h||cv.height>h+192){cv.width=w;cv.height=h+64}
 const ch=cv.height;gl.viewport(0,0,w,ch);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.enable(gl.BLEND);
 names.forEach((n,i)=>{l4.set([(n[0]-x0)*S,(n[1]-Y)*S,n[2]*S,Math.max(1,n[3]*S)],i*4);l1[i]=n[4]});
 const put=(P,va)=>{gl.useProgram(P.p);gl.bindVertexArray(va);const u=P.u;gl.uniform2f(u.R,w,ch);gl.uniform4f(u.G,o.rx,o.ry,o.C,o.Z);gl.uniform2f(u.O,(o.lx-x0)*S,(o.cy-Y)*S);gl.uniform1f(u.K,S);gl.uniform1f(u.T,clock);gl.uniform1f(u.LA,la);gl.uniform1f(u.SEEN,seen);gl.uniform1i(u.D,0);gl.uniform4fv(u.L,l4);gl.uniform1fv(u.Q,l1)};
 put(cloud,vq);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.TRIANGLES,0,3);
 put(grain,vg);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_COLOR);gl.drawArrays(gl.POINTS,0,N);
 return{x0,Y,w,hh:ch,S,cv}};
begin();return{draw,state:()=>state}};
