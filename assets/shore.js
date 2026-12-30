/* The water under our name. One small shader draws the evening sky, the lake and the reflection of the logo in it; the logo itself is the untouched drawing in the page.
   The stars are drawn on top at the full sharpness of the screen and turn slowly around the lamp of the lighthouse. Everything rests while the footer is covered. */
(()=>{
const f=document.querySelector('.shore');if(!f)return;
const c=f.querySelector('.lake'),n=f.querySelector('.night'),g2=n.getContext('2d'),logo=f.querySelector('.name'),cover=document.querySelector('.about'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const g=c.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});
let W=0,H=0,D=1,hz=0,wl=0,L=[0,0,1,1],lamp=[0,0],words=[],on=false,raf=0,then=0,t0=0,time=8,ready=false,U={},tex;
/* ---------- water */
const V=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`,S=`#version 300 es
precision highp float;out vec4 o;
uniform vec2 R;uniform float D,T,hz,wl,F;uniform vec4 L;uniform sampler2D M;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y*p.x);}
/* value noise with its slopes */
vec3 nz(vec2 x){vec2 i=floor(x),f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.),d=30.*f*f*(f*(f-2.)+1.);float a=h(i),b=h(i+vec2(1,0)),c=h(i+vec2(0,1)),e=h(i+vec2(1,1)),k=a-b-c+e;return vec3(a+(b-a)*u.x+(c-a)*u.y+k*u.x*u.y,d*vec2(b-a+k*u.y,c-a+k*u.x));}
vec3 sky(float e){e=max(e,0.);vec3 a=vec3(.018,.070,.132),b=vec3(.128,.268,.402);return mix(mix(b,vec3(.040,.150,.262),smoothstep(0.,.17,e)),a,smoothstep(.10,.62,e));}
vec4 name(vec2 q,float b){vec2 u=(q-L.xy)/L.zw;return textureLod(M,vec2(.03125,.125)+u*vec2(.9375,.75),b);}
void main(){vec2 q=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;float cx=R.x*.5;vec3 k;
 if(q.y<hz){float e=(hz-q.y)/F;k=sky(e);
  vec2 u=q-vec2(clamp(q.x,L.x,L.x+L.z),L.y+L.w*.165);float g=length(u*vec2(.8,1.))/L.w;k+=vec3(.94,.66,.24)*(.050*exp(-g*3.4)+.026*exp(-g*1.15));
  float m=nz(vec2(q.x*.0031-T*.012,e*13.+4.)).x*nz(vec2(q.x*.009+T*.02,e*34.)).x;k+=vec3(.05,.085,.12)*m*exp(-e*15.);
 }else{float d=max((q.y-hz)/F,.0009),z=1./d,ax=(q.x-cx)/F,fz=z*z/(F*D);vec2 P=vec2(ax*z,z);
  /* six sizes of waves; each fades where it gets smaller than a pixel */
  vec2 s=vec2(0);float l=6.2,A=.030;for(int i=0;i<7;i++){float w=1.-smoothstep(.22,.85,fz/l);if(w>0.){float r=float(i)*1.7+.25,cs=cos(r*.21-.3),sn=sin(r*.21-.3);mat2 m=mat2(cs,-sn,sn,cs);vec2 x=m*P*vec2(.62,1.)/l+vec2(T*.07*float((i%2)*2-1),T*(.36/sqrt(l)))+float(i)*17.3;vec3 v=nz(x);s+=(v.yz*m)*vec2(.62,1.)*A*w;}l*=.53;A*=1.02;}
  float gust=.55+.9*nz(P*vec2(.10,.05)+vec2(T*.03,T*.05)).x;s*=gust;
  float e=abs(d+2.*s.y),a=ax+2.*s.x;float cosv=clamp(d+s.y*.9,0.,1.),fr=.02+.98*pow(1.-cosv,5.);
  vec3 r=sky(e*1.15+.012);
  /* the name stands at wl; what lies in front of it carries its reflection */
  if(q.y>wl-1.){float z0=F/(wl-hz),t=1.-z/z0,b=1.2+3.1*smoothstep(0.,1.,t);vec4 v=vec4(0);float sp=F*t;
   for(int i=0;i<5;i++){float j=float(i)-2.;vec2 y=vec2(q.x+2.*s.x*sp*.32,wl-(e+j*.0052)*sp);v+=name(y,b);}v/=5.;
   r=mix(r,v.rgb/max(v.a,.001)*.86,clamp(v.a,0.,1.)*.92);vec2 y=vec2(q.x+2.*s.x*sp*.5,wl-e*sp);vec2 u=y-vec2(clamp(y.x,L.x,L.x+L.z),L.y+L.w*.165);r+=vec3(.94,.62,.18)*.10*exp(-length(u*vec2(.8,1.))/L.w*3.);}
  k=mix(vec3(.006,.026,.046),r,fr);k+=sky(.02)*.10*exp(-d*60.);
 }
 k+=(h(gl_FragCoord.xy+fract(T)*61.)-.5)/255.*1.6;o=vec4(k,1.);}`;
const make=()=>{const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw g.getShaderInfoLog(x);return x},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,V));g.attachShader(p,sh(g.FRAGMENT_SHADER,S));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw g.getProgramInfoLog(p);g.useProgram(p);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(p,'p');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
 for(const k of['R','D','T','hz','wl','F','L','M'])U[k]=g.getUniformLocation(p,k);tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v)};
/* the logo as a picture for the water, with clear space around it */
const ink=()=>new Promise((ok,no)=>{const s=logo.cloneNode(true);s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('width',1920);s.setAttribute('height',384);s.setAttribute('preserveAspectRatio','none');s.setAttribute('style','color:#F7F5EF');const i=new Image;i.onload=()=>{const k=document.createElement('canvas');k.width=2048;k.height=512;k.getContext('2d').drawImage(i,64,64,1920,384);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,k);g.generateMipmap(g.TEXTURE_2D);ok()};i.onerror=no;i.src='data:image/svg+xml,'+encodeURIComponent(new XMLSerializer().serializeToString(s).replace(/var\(--beam\)/g,'#F0BA31'))});
const size=()=>{const t=f.getBoundingClientRect(),b=logo.getBoundingClientRect();W=f.clientWidth;H=f.clientHeight;const px=devicePixelRatio||1;D=Math.min(px,W*H*px*px>2.6e6?1.5:2,2);
 L=[b.left-t.left,b.top-t.top,b.width,b.height];wl=L[1]+L[3]*(80.45/101);hz=wl-Math.max(14,b.width*.034);lamp=[L[0]+L[2]*(332.4/528.54),L[1]+L[3]*.12];
 if(ready){c.width=Math.round(W*D);c.height=Math.round(H*D);g.viewport(0,0,c.width,c.height)}
 const q=Math.min(3,px);n.width=W*q;n.height=H*q;g2.setTransform(q,0,0,q,0,0);
 words=[...f.querySelectorAll('.bar p,.bar h2,.call,.reach a')].map(e=>{const r=document.createRange();r.selectNodeContents(e);const q=r.getBoundingClientRect();return[q.left-t.left-9,q.top-t.top-6,q.right-t.left+9,q.bottom-t.top+6]})};
/* ---------- stars */
let s=41;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,mix=(a,b,t)=>a+(b-a)*t;
const P=Array.from({length:1500},(_,i)=>{const m=Math.pow(rnd(),3.6);return{r:Math.sqrt(rnd()),a:rnd()*6.283,m,s:mix(.55,1.4,m),o:mix(.42,1,m),w:mix(.5,1.7,rnd()),p:rnd()*6.283,c:rnd()<.16?'255,226,190':rnd()<.5?'255,255,255':'205,224,255'}});
let shot=null,next=5;
const stars=()=>{g2.clearRect(0,0,W,H);const far=Math.hypot(Math.max(lamp[0],W-lamp[0]),hz)*1.02,k=Math.max(.9,Math.min(1.45,W/1300)),turn=time*.0032;
 for(const q of P){const a=q.a+turn,x=lamp[0]+Math.cos(a)*q.r*far,y=lamp[1]+Math.sin(a)*q.r*far;if(x<0||x>W||y<0||y>hz)continue;const low=Math.min(1,(hz-y)/(hz*.42)),o=q.o*low*low*(1-.34*q.m+.34*q.m*Math.sin(time*q.w+q.p));if(o<.03||words.some(b=>x>b[0]&&x<b[2]&&y>b[1]&&y<b[3]))continue;
  const r=q.s*k;g2.fillStyle=`rgba(${q.c},${o.toFixed(3)})`;g2.beginPath();g2.arc(x,y,r,0,6.283);g2.fill();
  if(q.m>.72){const R=r*4.4,h=g2.createRadialGradient(x,y,0,x,y,R);h.addColorStop(0,`rgba(${q.c},${(o*.26).toFixed(3)})`);h.addColorStop(1,`rgba(${q.c},0)`);g2.fillStyle=h;g2.fillRect(x-R,y-R,R*2,R*2)}}
 if(calm)return;if(!shot&&time>next)shot={x:W*mix(.12,.95,Math.random()),y:hz*mix(.02,.22,Math.random()),t:time,d:Math.random()<.5?-1:1};
 if(shot){const u=(time-shot.t)/.85;if(u>=1){shot=null;next=time+mix(7,15,Math.random())}else{const l=Math.min(W*.3,330),x=shot.x+shot.d*l*u*1.5,y=shot.y+l*u*.52,tx=x-shot.d*l*.42*Math.min(1,u*3),ty=y-l*.146*Math.min(1,u*3),h=g2.createLinearGradient(x,y,tx,ty),o=Math.sin(Math.PI*u)*.9;h.addColorStop(0,`rgba(255,255,255,${o})`);h.addColorStop(1,'rgba(205,224,255,0)');g2.strokeStyle=h;g2.lineWidth=1.5;g2.lineCap='round';g2.beginPath();g2.moveTo(x,y);g2.lineTo(tx,ty);g2.stroke()}}};
const draw=()=>{if(ready){g.uniform2f(U.R,W,H);g.uniform1f(U.D,c.width/W);g.uniform1f(U.T,time);g.uniform1f(U.hz,hz);g.uniform1f(U.wl,wl);g.uniform1f(U.F,Math.max(560,Math.min(1200,W*.72)));g.uniform4f(U.L,...L);g.drawArrays(g.TRIANGLES,0,3)}stars()};
const loop=t=>{raf=0;if(!on)return;if(t-then>30){time+=Math.min(.1,(t-then)/1000);then=t;draw()}raf=requestAnimationFrame(loop)};
const wake=()=>{if(on&&!calm&&!raf)raf=requestAnimationFrame(loop)};
(async()=>{if(g)try{make();await ink();ready=true}catch(e){ready=false}if(!ready)c.remove();size();draw();document.fonts&&document.fonts.ready.then(()=>{size();draw()})})();
size();stars();let w0=innerWidth;addEventListener('resize',()=>{if(innerWidth===w0&&W<=820)return;w0=innerWidth;size();draw()});
if(g)c.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;c.style.display='none'});
/* the footer lies under the sheet: it is awake once the lower edge of the sheet is in the window */
const eye=document.createElement('i');eye.style.cssText='position:absolute;left:0;right:0;bottom:0;height:1px;pointer-events:none';cover.append(eye);
new IntersectionObserver(e=>{const r=e.at(-1);on=r.isIntersecting||r.boundingClientRect.top<0;wake()}).observe(eye);
})();
