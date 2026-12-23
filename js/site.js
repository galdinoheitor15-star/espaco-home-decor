import Lenis from '../vendor/lenis.mjs'
import {Pano} from './pano.js'
import {CAIXAS} from './caixas.js'
import {aquece} from './aquece.js'
import {ZAP,ABAS,INICIO,PECAS,ROLOS} from './dados.js'

const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)]
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,mqCel=matchMedia('(max-width:899px) and (max-aspect-ratio:1/1)')
const {gsap,ScrollTrigger}=window;gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true})
const lim=(v,a,b)=>Math.min(b,Math.max(a,v)),faixa=(v,a,b)=>lim((v-a)/(b-a),0,1),suave=t=>t*t*(3-2*t)
const zap=t=>`https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`
const ligaZap=(a,t)=>{a.href=zap(t);a.target='_blank';a.rel='noopener'}
$$('[data-zap]').forEach(a=>ligaZap(a,a.dataset.zap))

/* rolagem */
let lenis=null
if(!calmo){lenis=new Lenis({lerp:.11,anchors:false});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const rola=(y,d=1.4)=>lenis?lenis.scrollTo(y,{duration:d,easing:t=>1-Math.pow(1-t,4)}):scrollTo(0,y)
const topoDe=e=>e.getBoundingClientRect().top+scrollY
const abre=$('.abre'),yProvador=()=>calmo?topoDe($('.cena'))-72:topoDe(abre)+(abre.offsetHeight-innerHeight)*.72
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1),el=document.getElementById(id);if(!el)return
  e.preventDefault();rola(id==='inicio'?0:id==='provador'?yProvador():topoDe(el));if(a.classList.contains('pular')){el.tabIndex=-1;el.focus({preventScroll:true})}})
let yAnt=0;const topo=$('.topo')
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-yAnt)<6)return;topo.classList.toggle('sobe',y>yAnt&&y>abre.offsetHeight-innerHeight*.6);yAnt=y},{passive:true})
topo.addEventListener('focusin',()=>topo.classList.remove('sobe'))

/* lótus: cópia do símbolo no lugar do <use>, para animar pétala por pétala */
$$('.flor').forEach(f=>{f.innerHTML=$('#lotus').innerHTML})
const abreFlor=(f,o={})=>gsap.fromTo($$('.pt',f),{rotation:i=>[62,-62,31,-31,0][i],scaleX:.35,scaleY:.8,opacity:0,svgOrigin:'144 192'},{rotation:0,scaleX:1,scaleY:1,opacity:1,duration:1.7,ease:'power3.out',stagger:{each:.09,from:'end'},...o})

/* provador */
const sala=$('#sala'),palco=$('.palco'),ops=$('#ops'),abas=$('.abas'),escolha={...INICIO}
const LUGAR={pc:{assento:[47.3,87.2,32.2],planta:[91,76.5,25.5],objeto:[73.3,54.8,24]},cel:{assento:[40,87,30.6],planta:[92,80.8,27.7],objeto:[70,54.6,22.85]}}
const cam=()=>mqCel.matches?'cel':'pc',op=(a,id)=>ABAS.find(x=>x.id===a).ops.find(o=>o.id===id)
const poe=(el,b)=>Object.assign(el.style,{left:b[0]+'%',top:b[1]+'%',width:b[2]+'%',height:b[3]+'%'})
const carrega=src=>new Promise(ok=>{const i=new Image;i.alt='';i.onload=()=>(i.decode?i.decode():Promise.resolve()).then(()=>ok(i),()=>ok(i));i.onerror=()=>ok(null);i.src=src})
const vez={}
async function troca(a,anima=true){
  const id=escolha[a],c=cam(),n=vez[a]=(vez[a]||0)+1,velho=()=>vez[a]!==n;anima=anima&&!calmo
  if(a==='parede'){const i=await carrega(`img/sala/${c}-parede-${id}.webp`);if(!i||velho())return;const p=$('.parede',sala),fica=[...p.children];p.append(i)
    const fim=()=>fica.forEach(x=>x.remove());anima&&fica.length?gsap.fromTo(i,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.15,ease:'power3.inOut',onComplete:fim}):fim()}
  if(a==='tapete'){const p=$('.cam.tapete',sala),i=id==='nenhum'?null:await carrega(`img/sala/${c}-tapete-${id}.webp`);if(velho())return
    if(anima&&p.firstChild)await gsap.to(p,{clipPath:'inset(0 100% 0 0)',duration:.45,ease:'power3.in'});if(velho())return
    p.replaceChildren();if(!i)return;poe(p,CAIXAS[c]['tapete-'+id]);p.append(i);anima?gsap.fromTo(p,{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:.9,ease:'power3.out'}):gsap.set(p,{clipPath:'none'})}
  if(a==='cortina'){const L=[['esq',$('.cort.esq',sala)],['dir',$('.cort.dir',sala)]],im=await Promise.all(L.map(([s])=>carrega(`img/sala/${c}-cortina-${id}-${s}.webp`)));if(velho())return
    const els=L.map(l=>l[1]);if(anima&&els[0].firstChild)await gsap.to(els,{scaleX:.12,opacity:0,duration:.5,ease:'power3.in'});if(velho())return
    L.forEach(([s,e],k)=>{poe(e,CAIXAS[c]['cortina-'+s]);im[k]&&e.replaceChildren(im[k])})
    anima?gsap.fromTo(els,{scaleX:.12,skewX:k=>k?-5:5,opacity:0},{scaleX:1,skewX:0,opacity:1,duration:1.15,ease:'back.out(1.25)'}):gsap.set(els,{scaleX:1,skewX:0,opacity:1})}
  if(a==='assento'||a==='objeto'||a==='planta'){const e=$('.peca.'+a,sala),i=$('img',e),o=a==='planta'?{id:'plantas',m:1.3}:op(a,id);if(id==='nenhum'){vez[a]=n;e.classList.add('vazia');return}
    const g=await carrega(`img/pecas/${o.id}.webp`);if(!g||velho())return;const[x,y,m]=LUGAR[c][a];e.classList.remove('vazia');Object.assign(e.style,{left:x+'%',top:y+'%',height:m*o.m+'%'});i.src=g.src
    if(anima)gsap.fromTo(i,{y:-46,opacity:0,rotation:-2},{y:0,opacity:1,rotation:0,duration:.75,ease:'power3.out',overwrite:true}),gsap.fromTo($('i',e),{opacity:0},{opacity:1,duration:.75})}
}
const montaSala=()=>['parede','tapete','cortina','planta','objeto','assento'].forEach(a=>troca(a,false))
let abaAtual='cortina'
const amostra=(a,o)=>{const i=document.createElement('i');if(o.cor)i.style.backgroundColor=o.cor;else if(o.am)i.style.backgroundImage=`url(img/sala/am-${a}-${o.id}.webp)`;else if(o.id!=='nenhum'){i.className='cont';i.style.backgroundImage=`url(img/pecas/${o.id}.webp)`}else i.className='nada';return i}
function mostraAba(id){abaAtual=id;const a=ABAS.find(x=>x.id===id)
  $$('button',abas).forEach(b=>{const on=b.dataset.id===id;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&abas.scrollWidth>abas.clientWidth)abas.scrollTo({left:b.offsetLeft-60,behavior:'smooth'})})
  $$('.ponto').forEach(p=>p.classList.toggle('on',p.dataset.aba===id));ops.setAttribute('aria-labelledby','aba-'+id)
  ops.replaceChildren(...a.ops.map(o=>{const b=document.createElement('button');b.className='op';b.append(amostra(id,o),o.nome);b.setAttribute('aria-pressed',escolha[id]===o.id)
    b.onclick=()=>{if(escolha[id]===o.id)return;escolha[id]=o.id;$$('.op',ops).forEach(x=>x.setAttribute('aria-pressed',x===b));troca(id);pedido()};return b}));ops.scrollLeft=0}
function pedido(){const l=ABAS.filter(a=>escolha[a.id]!=='nenhum').map(a=>`- ${a.nome}: ${op(a.id,escolha[a.id]).nome}`);ligaZap($('#levar'),`Olá! Montei esta sala no site:\n${l.join('\n')}\nO que vocês têm parecido na loja?`)}
ABAS.forEach(a=>{const b=document.createElement('button');b.id='aba-'+a.id;b.dataset.id=a.id;b.role='tab';b.textContent=a.nome;b.setAttribute('aria-controls','ops');b.onclick=()=>mostraAba(a.id);abas.append(b)})
abas.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const k=ABAS.findIndex(a=>a.id===abaAtual),n=ABAS[(k+d+ABAS.length)%ABAS.length].id;mostraAba(n);$('#aba-'+n).focus()})
$$('.ponto').forEach(p=>p.onclick=()=>mostraAba(p.dataset.aba))
mostraAba('cortina');pedido();montaSala()
mqCel.addEventListener('change',()=>{montaSala();fundoPadrao()})
// as outras opções entram em cache quando o visitante chega perto do provador
let adiantou='';const adianta=async()=>{const c=cam();if(adiantou===c)return;adiantou=c;for(const a of ABAS)for(const o of a.ops){if(o.id==='nenhum')continue;for(const s of a.id==='cortina'?['-esq','-dir']:[''])await new Promise(ok=>{const i=new Image;i.onload=i.onerror=ok;i.src=['assento','objeto'].includes(a.id)?`img/pecas/${o.id}.webp`:`img/sala/${c}-${a.id}-${o.id}${s}.webp`})}}

/* cortina de abertura e de encerramento */
const titulo=$('.titulo'),pano=calmo?null:new Pano($('#pano'),{abre:0,luz:.12}),fecha=$('.fecha'),pano2=new Pano($('#pano2'),{abre:calmo?0:1.3,luz:1})
let pronto=false;const fica=v=>{if(v===pronto)return;pronto=v;palco.classList.toggle('pronto',v);if(v)adianta()}
if(calmo){fica(true);pano2.desenha(1)}
else{
  if(pano.falhou)$('#pano').style.display='none'
  gsap.to(pano,{luz:1,duration:2.4,ease:'power2.inOut'})
  const florHero=$('.flor',titulo);abreFlor(florHero,{delay:.35})
  gsap.from([$('h1'),$('.titulo>p'),$('.titulo .acoes')],{y:34,opacity:0,duration:1.1,ease:'power3.out',stagger:.12,delay:.75})
  $('#abrir').onclick=()=>rola(yProvador(),2.6)
  let v=0,yv=scrollY,visto1=true,visto2=false
  new IntersectionObserver(e=>visto1=e.at(-1).isIntersecting).observe(palco);new IntersectionObserver(e=>visto2=e.at(-1).isIntersecting).observe(fecha)
  addEventListener('pointermove',e=>{for(const p of[pano,pano2])p.mt=[e.clientX/innerWidth,1-e.clientY/innerHeight]},{passive:true})
  gsap.ticker.add(t=>{
    const y=scrollY,d=y-yv;yv=y;v+=(lim(d/38,-1,1)-v)*.09
    if(visto1){const p=faixa(y,0,(abre.offsetHeight-innerHeight)*.66),a=suave(p);pano.a=a*1.32;pano.v=v
      const some=pano.a>=1.3;pano.cv.style.visibility=some?'hidden':'';if(!some)pano.desenha(t)
      titulo.style.opacity=1-faixa(p,.06,.3);titulo.style.transform=`translate3d(0,${-p*70}px,0) scale(${1+p*.12})`
      sala.style.transform=`translateX(-50%) scale(${1.2-.2*a})`;fica(p>.86)}
    if(visto2){const p=faixa(fecha.getBoundingClientRect().top,innerHeight*.85,innerHeight*.08);pano2.a=1.3*(1-suave(p));pano2.v=v;pano2.desenha(t);const f=$('.fim');f.style.opacity=faixa(p,.72,1);f.style.pointerEvents=p>.8?'':'none'}
  })
  let florFim=false;ScrollTrigger.create({trigger:fecha,start:'top 22%',onEnter:()=>{if(!florFim){florFim=true;abreFlor($('.flor',fecha))}}})
}

/* catálogo */
const panos=$('#panos')
PECAS.forEach(p=>{const li=document.createElement('li');li.className='pano-i'
  li.innerHTML=`<div class="pende"><div class="aros" aria-hidden="true">${'<i></i>'.repeat(6)}</div><button class="ver" aria-pressed="${calmo}" aria-label="${p.nome}: ver no ambiente" style="--cx:${p.x}%;--cy:${p.y}%;--fundo:${p.fundo}"><img class="so" src="img/cat/${p.id}-peca.webp" alt="" loading="lazy" width="720" height="1280"><img class="amb" src="img/cat/${p.id}.webp" alt="${p.nome} no ambiente da loja" loading="lazy" width="720" height="1280"></button></div><div class="leg"><b>${p.nome}</b></div>`
  const b=document.createElement(p.leva?'button':'a');b.className='acao'
  if(p.leva){b.textContent='Pôr na minha sala';b.onclick=()=>{novaPeca(p.leva);rola(topoDe(mqCel.matches?$('.quadro'):$('#sua-casa'))-(mqCel.matches?90:0))}}else{b.textContent='Perguntar preço';ligaZap(b,`Olá! Vi no site: ${p.nome}. Qual o preço?`)}
  $('.leg',li).append(b);const ver=$('.ver',li);ver.onclick=()=>{li.dataset.tocado=1;ver.setAttribute('aria-pressed',ver.getAttribute('aria-pressed')!=='true')};panos.append(li)})
if(!calmo){
  const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,k)=>{io.unobserve(e.target);setTimeout(()=>{if(!e.target.dataset.tocado)$('.ver',e.target).setAttribute('aria-pressed',true)},650+k*170)}),{threshold:.55});$$('.pano-i').forEach(x=>io.observe(x))
  // os panos balançam com a rolagem, cada um no seu tempo
  const pd=$$('.pende').map((e,k)=>({e,g:0,w:0,k:.05+(k%5)*.006}));let ys=scrollY,xs=0,vendo=false;new IntersectionObserver(e=>vendo=e.at(-1).isIntersecting).observe($('.varal'))
  gsap.ticker.add(()=>{const y=scrollY,x=panos.scrollLeft,f=lim((y-ys)*.035+(x-xs)*.05,-1.4,1.4);ys=y;xs=x;if(!vendo)return
    pd.forEach((p,i)=>{p.w+=(f*(i%2?1:-.8)*.16-p.g*p.k);p.w*=.94;p.g+=p.w;if(Math.abs(p.g)>.004||Math.abs(p.w)>.004)p.e.style.transform=`rotate(${lim(p.g,-5,5).toFixed(3)}deg)`})})
}

/* na sua casa */
const mural=$('#mural'),fundo=$('.fundo',mural),tam=$('#tam'),NOMES={'plantas':'Plantas em vaso','aroma':'Aromatizador','vaso-ambar':'Vaso âmbar','pote-azul':'Pote de porcelana','vaso-fume':'Vaso fumê','vaso-azul':'Vaso de porcelana','poltrona':'Poltrona giratória','balanco-escuro':'Balanço escuro'}
const TAM={poltrona:34,'balanco-escuro':30,plantas:23,'vaso-azul':10,'vaso-ambar':14,'pote-azul':10,'vaso-fume':9,aroma:7}
let sel=null,propria=false,frente=1
const fundoPadrao=()=>{if(!propria)fundo.src=`img/sala/${cam()}-parede-linho.webp`};fundoPadrao()
function escolhe(e){$$('.solta',mural).forEach(x=>x.classList.toggle('sel',x===e));sel=e;$('#regua').classList.toggle('sem',!e);tam.disabled=$('#virar').disabled=$('#tirar').disabled=!e;if(e){tam.value=parseFloat(e.style.width);e.style.zIndex=++frente}}
function novaPeca(id,x,y){const e=document.createElement('div');e.className='solta';e.tabIndex=0;e.role='img';e.dataset.id=id;e.setAttribute('aria-label',NOMES[id]+'. Arraste ou use as setas para mover.');const i=new Image;i.src=`img/pecas/${id}.webp`;i.alt='';i.draggable=false;e.append(i)
  const n=$$('.solta',mural).length;Object.assign(e.style,{left:(x??38+n*9%34)+'%',top:(y??66)+'%',width:TAM[id]*(mqCel.matches?1.35:1)+'%'});mural.append(e);escolhe(e)
  if(!calmo)gsap.fromTo(i,{y:-40,opacity:0},{y:0,opacity:1,duration:.6,ease:'power3.out',clearProps:'transform'})
  let d=null;e.onpointerdown=v=>{escolhe(e);const r=mural.getBoundingClientRect();d={r,dx:v.clientX-r.left-parseFloat(e.style.left)/100*r.width,dy:v.clientY-r.top-parseFloat(e.style.top)/100*r.height};e.setPointerCapture(v.pointerId)}
  e.onpointermove=v=>{if(!d)return;e.style.left=lim((v.clientX-d.r.left-d.dx)/d.r.width*100,0,100)+'%';e.style.top=lim((v.clientY-d.r.top-d.dy)/d.r.height*100,0,100)+'%'};e.onpointerup=e.onpointercancel=()=>d=null
  e.onfocus=()=>sel!==e&&escolhe(e)
  e.onkeydown=v=>{const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[v.key];if(m){v.preventDefault();e.style.left=lim(parseFloat(e.style.left)+m[0],0,100)+'%';e.style.top=lim(parseFloat(e.style.top)+m[1],0,100)+'%'}if(v.key==='Delete'){e.remove();escolhe($('.solta:last-of-type',mural))}}}
Object.keys(NOMES).forEach(id=>{const b=document.createElement('button');b.setAttribute('aria-label','Colocar '+NOMES[id]);b.title=NOMES[id];b.innerHTML=`<img src="img/pecas/${id}.webp" alt="" loading="lazy">`;b.onclick=()=>novaPeca(id);$('#gaveta').append(b)})
novaPeca('poltrona',36,72);escolhe(null)
mural.addEventListener('pointerdown',e=>{if(!e.target.closest('.solta'))escolhe(null)})
tam.oninput=()=>{if(sel)sel.style.width=tam.value+'%'};$('#virar').onclick=()=>sel?.classList.toggle('vira');$('#tirar').onclick=()=>{sel?.remove();escolhe($$('.solta',mural).at(-1)||null)}
$('#foto').onchange=e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f),i=new Image;i.onload=()=>{if(propria)URL.revokeObjectURL(fundo.src);propria=true;fundo.src=u;mural.style.aspectRatio=lim(i.width/i.height,.72,1.78);ScrollTrigger.refresh()};i.onerror=()=>{URL.revokeObjectURL(u);aviso('Não consegui abrir essa foto. Tente em JPG ou PNG.')};i.src=u;e.target.value=''}
function aviso(t){let a=$('.aviso');if(!a){a=document.createElement('p');a.className='aviso';a.role='status';$('.casa .txt').append(a)}a.textContent=t}
$('#baixar').onclick=async()=>{const r=mural.getBoundingClientRect(),k=1600/Math.max(r.width,r.height),c=document.createElement('canvas'),W=c.width=Math.round(r.width*k),H=c.height=Math.round(r.height*k),g=c.getContext('2d')
  const s=Math.max(W/fundo.naturalWidth,H/fundo.naturalHeight),fw=fundo.naturalWidth*s,fh=fundo.naturalHeight*s;g.drawImage(fundo,(W-fw)/2,(H-fh)/2,fw,fh)
  $$('.solta',mural).sort((a,b)=>a.style.zIndex-b.style.zIndex).forEach(e=>{const i=$('img',e),w=parseFloat(e.style.width)/100*W,h=w*i.naturalHeight/i.naturalWidth,x=parseFloat(e.style.left)/100*W,y=parseFloat(e.style.top)/100*H
    g.save();g.translate(x,y+h*.47);g.scale(1,.13*h/w);const s=g.createRadialGradient(0,0,0,0,0,w*.46);s.addColorStop(0,'#0009');s.addColorStop(1,'#0000');g.fillStyle=s;g.fillRect(-w/2,-w/2,w,w);g.restore()
    g.save();g.translate(x,y);if(e.classList.contains('vira'))g.scale(-1,1);g.drawImage(i,-w/2,-h/2,w,h);g.restore()})
  g.font=`600 ${Math.round(W*.018)}px Ysabeau,sans-serif`;const t='Simulação. Espaço Home Decor, Recife',tw=g.measureText(t).width,q=W*.012;g.fillStyle='#ffffffd9';g.fillRect(W-tw-q*3,H-W*.045,tw+q*2,W*.034);g.fillStyle='#1b1812';g.fillText(t,W-tw-q*2,H-W*.0215)
  c.toBlob(b=>{if(!b)return aviso('Não consegui gerar a imagem.');const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='minha-sala.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);aviso('Imagem salva. Agora é só mandar para a loja.')},'image/jpeg',.9)}

/* rolos */
ROLOS.forEach((r,k)=>{const d=document.createElement('div');d.className='rolo';d.style.setProperty('--tx',`url(${new URL(`img/rolos/${r.capa}.webp`,document.baseURI).href})`)
  d.innerHTML=`<h3><button aria-expanded="false" aria-controls="rolo${k}"><span>${r.nome}</span><em>Puxar</em></button></h3><div class="folha" id="rolo${k}"><div><div class="miolo"><div><p>${r.texto}</p><a class="bt ouro">Pedir orçamento</a></div><div class="fotos">${r.fotos.map(f=>`<img src="img/rolos/${f}.webp" alt="${r.nome} na loja" loading="lazy">`).join('')}</div></div></div></div>`
  ligaZap($('a',d),'Olá! '+r.pede);const b=$('button',d);b.onclick=()=>{const v=!d.classList.contains('aberto');$$('.rolo').forEach(x=>{const o=x===d&&v;x.classList.toggle('aberto',o);$('h3 button',x).setAttribute('aria-expanded',o);$('em',x).textContent=o?'Enrolar':'Puxar'});setTimeout(()=>ScrollTrigger.refresh(),850)};$('#rolos').append(d)})

/* mesa posta, visita e entradas */
const itens=$$('.posta li'),pratos=$$('.prato img')
if(calmo)pratos.at(-1).style.clipPath='none'
else{
  const marca=n=>itens.forEach((l,k)=>l.classList.toggle('on',k===n));marca(0)
  const tl=gsap.timeline({scrollTrigger:{trigger:'.posta',start:'top top',end:'bottom bottom',scrub:.5,onUpdate:s=>marca(lim(Math.floor(s.progress*5.2),0,4))}})
  pratos.forEach((i,k)=>{if(k)tl.fromTo(i,{clipPath:'circle(.06% at 50% 50%)',scale:1.22},{clipPath:'circle(71% at 50% 50%)',scale:1,duration:.7,ease:'power2.inOut'},k-.35)});tl.to({},{duration:.5})
  gsap.fromTo('.prato',{rotation:-26},{rotation:0,ease:'none',scrollTrigger:{trigger:'.posta',start:'top bottom',end:'top top',scrub:true}})
  gsap.fromTo('.visita img',{yPercent:-10},{yPercent:0,ease:'none',scrollTrigger:{trigger:'.visita',start:'top bottom',end:'bottom top',scrub:true}})
  gsap.from('.rolo',{xPercent:k=>k%2?16:-16,opacity:0,duration:1.1,ease:'power3.out',stagger:.09,scrollTrigger:{trigger:'.rolos',start:'top 82%'},clearProps:'transform'})
  const n=$('.nota strong'),o={v:0};gsap.to(o,{v:4.8,duration:1.5,ease:'power3.out',scrollTrigger:{trigger:n,start:'top 85%'},onUpdate:()=>n.textContent=o.v.toFixed(1).replace('.',',')})
}
if(!calmo&&scrollY<9){
  gsap.globalTimeline.pause()
  aquece([$('.cab'),$('.pano-i'),$('.quadro'),$('.gaveta'),$('.fixo'),$('.rolo'),$('.mesa-ctrl'),$('.falam'),$('.visita')],c=>{
    if(c.matches('.pano-i')){c.style.cssText='width:260px;list-style:none';$('.amb',c).style.setProperty('--r','40%');$('.pende',c).style.transform='rotate(1deg)'}
    if(c.matches('.fixo'))[...c.querySelectorAll('.prato img')].forEach((x,k)=>x.style.clipPath=`circle(${70-k*12}% at 50% 50%)`)
    if(c.matches('.rolo'))c.style.opacity=.9
  }).finally(()=>gsap.globalTimeline.resume())
}
document.fonts?.ready.then(()=>ScrollTrigger.refresh())
window.__pronto=true
