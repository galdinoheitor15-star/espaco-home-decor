// Cortina em tela cheia: o tecido é um campo de altura calculado por pixel (pregas, trama, luz de trás).
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FS=`precision highp float;uniform vec2 R;uniform float T,A,V,N,D,L;uniform vec2 M;
float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float prega(float u,float y,float s){float w=N*6.2832,a=u*w+s*2.1+sin(u*7.+s)*1.1+sin(u*17.-s)*.35;
 a+=(1.-y)*(sin(u*5.+T*.55+s)*.5+sin(u*11.-T*.8)*.16)*(1.+V*1.6);
 float r=1.-abs(sin(a*.5));return pow(.5+.5*sin(a),1.25)*.75+r*.25+.12*sin(a*2.+y*3.)*(1.-y);}
void main(){vec2 q=gl_FragCoord.xy/R;float y=q.y,asp=R.x/R.y;
 float lado=q.x<.5?0.:1.,x=lado<.5?q.x:1.-q.x;
 float larg=mix(.5+D,.0,A);larg=max(larg,mix(.52,.085,A));
 float solto=(1.-y);larg+=-V*.05*solto*solto+.006*sin(y*6.+T*.7+lado*2.)*solto*(1.-A*.4);
 float bor=.006*sin(y*31.+lado)+.004*sin(y*13.+T*.4);larg+=bor*smoothstep(0.,.2,A);
 if(x>larg+.17){gl_FragColor=vec4(0.);return;}
 float u=x/larg,e=.0016;
 vec2 dm=(q-M)*vec2(asp,1.);float vento=exp(-dot(dm,dm)*9.)*.35;
 float s=lado*3.7;float H=prega(u,y,s)+vento*sin(u*N*6.28+T*2.);
 float Hx=(prega(u+e/larg,y,s)-prega(u-e/larg,y,s))/(2.*e),Hy=(prega(u,y+e,s)-prega(u,y-e,s))/(2.*e);
 float ap=mix(.021,.03,A);vec3 n=normalize(vec3(-Hx*ap*(lado<.5?1.:-1.)/asp*1.7,-Hy*ap,1.));
 vec3 luz=normalize(vec3(-.55+.5*M.x,.42,.75));float d=max(dot(n,luz),0.);
 float rim=pow(1.-n.z,1.6);
 vec2 px=gl_FragCoord.xy;float fio=n2(vec2(u*R.x*.55,y*R.y*.045))*.5+n2(vec2(u*R.x*.03,y*R.y*.6))*.5;float grao=h1(floor(px));
 vec3 base=vec3(.955,.915,.840);
 float vale=smoothstep(.0,.75,H);
 vec3 c=base*(.46+.56*d)*(.68+.36*vale);
 float tr=(.25+.75*vale)*(.35+.65*smoothstep(-.1,1.,y));
 float sol=exp(-pow((q.x-.5-.12*(1.-y))*1.9,2.))*.8+.35;
 c+=vec3(1.,.80,.50)*tr*sol*.30*L;
 c+=vec3(1.,.9,.72)*rim*.10*L;
 c*=.90+.17*fio;c+=(grao-.5)*.018;c=mix(c,vec3(.965,.925,.845),.50*exp(-dot((q-vec2(.5,.5))*vec2(min(asp,1.5)*1.5,1.9),(q-vec2(.5,.5))*vec2(min(asp,1.5)*1.5,1.9)))*(1.-smoothstep(0.,.35,A))*L);
 c*=mix(.62,1.,smoothstep(0.,.10,1.-y))*mix(.74,1.,smoothstep(0.,.35,y));
 c*=mix(.33,1.,L);
 float al=smoothstep(larg,larg-1.4/R.x,x);
 float so=(1.-al)*.42*exp(-(x-larg)*30.)*smoothstep(0.,.06,A);
 float ba=smoothstep(.006*sin(u*N*6.28)+.004,.006*sin(u*N*6.28)+.007,y);
 gl_FragColor=vec4(c*al,max(al,so));}`
export class Pano{
  constructor(cv,o={}){this.cv=cv;this.a=o.abre??0;this.v=0;this.luz=o.luz??1;this.folga=.02;this.m=[.5,.5];this.mt=[.5,.5];this.ativo=true
    const g=this.g=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'});if(!g){this.falhou=true;return}
    const P=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)){console.error(g.getShaderInfoLog(h));this.falhou=true;return}g.attachShader(P,h)}
    g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'p');g.vertexAttribPointer(g.getAttribLocation(P,'p'),2,g.FLOAT,false,0,0)
    this.U=n=>g.getUniformLocation(P,n);this.u={};for(const n of'R T A V N D L M'.split(' '))this.u[n]=this.U(n)
    this.mede();addEventListener('resize',()=>this.mede())}
  mede(){const r=this.cv.getBoundingClientRect(),cel=innerWidth<760,d=Math.min(devicePixelRatio,cel?1.5:1.25);const w=Math.round(r.width*d),h=Math.round(r.height*d);if(w&&(w!==this.cv.width||Math.abs(h-this.cv.height)>140*d)){this.cv.width=w;this.cv.height=h}this.n=cel?5:11}
  desenha(t){if(this.falhou||!this.cv.width)return;const g=this.g,u=this.u;this.m[0]+=(this.mt[0]-this.m[0])*.05;this.m[1]+=(this.mt[1]-this.m[1])*.05
    g.viewport(0,0,this.cv.width,this.cv.height);g.uniform2f(u.R,this.cv.width,this.cv.height);g.uniform1f(u.T,t);g.uniform1f(u.A,this.a);g.uniform1f(u.V,this.v);g.uniform1f(u.N,this.n);g.uniform1f(u.D,this.folga);g.uniform1f(u.L,this.luz);g.uniform2f(u.M,this.m[0],this.m[1]);g.drawArrays(g.TRIANGLES,0,3)}
}
