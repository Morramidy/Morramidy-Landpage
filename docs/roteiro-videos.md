# Morramidy | Roteiro dos vídeos

Os seis vídeos têm trilhas instrumentais originais, sem narração. A apresentação e as quatro demonstrações tocam com som ao clicar. A animação de fundo começa no mudo e tem um botão para ativar a música. Quando outra trilha começa, a página silencia o fundo ou pausa o vídeo anterior.

As telas Nexo são [conceitos fictícios](product-image-prompts.md). O aviso “Produto e dados fictícios” acompanha cada tela, inclusive na apresentação. Os valores, prazos, indicadores e aprovações servem apenas para demonstrar o funcionamento dos produtos.

## Abertura

O [vídeo de ondas](../public/assets/motion/ondas.mp4) é uma animação original de 10 segundos em loop, a 24 fps e 1920 × 1080, codificada em H.264. O [pôster estático](../public/assets/motion/ondas.webp) corresponde ao primeiro quadro. A página usa o pôster quando o navegador indica movimento reduzido ou economia de dados.

Para recriar a direção visual em outro gerador, use esta descrição com [a referência de linhas da marca](../public/assets/illusion.png).

> Animação abstrata de dez segundos em loop contínuo, câmera fixa, proporção 16:9. Sobre fundo preto grafite #030407, duas fitas de luz azul elétrica compostas por centenas de linhas finas ondulam nas extremidades laterais. As linhas de cada fita convergem e voltam a se abrir com movimento suave. Preserve o terço central e a parte superior quase pretos para a leitura do título. Sem texto, logotipo, objetos flutuantes ou flashes. O último quadro dá continuidade ao primeiro.

## Reprodução local

Na raiz do projeto, abra um dos MP4 no player do sistema. No macOS, por exemplo: `open public/assets/motion/apresentacao.mp4`. Não é necessário iniciar o Next. Ative a repetição apenas nas quatro demos; a apresentação termina no contato.

Todos os pares estão em [public/assets/motion](../public/assets/motion/). A apresentação e as quatro demonstrações usam 1536 × 864 px (16:9). No site, preserve o quadro inteiro para manter as legendas e o aviso visíveis. O tempo do pôster se refere à composição original, antes da compressão H.264.

| Vídeo | Duração | Pôster WebP | Ação em cena |
| --- | ---: | ---: | --- |
| [Gestão](../public/assets/motion/gestao.mp4) | 8 s | [0,50 s](../public/assets/motion/gestao.webp) | O cartão passa de Qualificação para Proposta. As contagens e os totais mudam; o detalhe mostra responsável e prazo. |
| [Indicadores](../public/assets/motion/indicadores.mp4) | 8 s | [3,60 s](../public/assets/motion/indicadores.webp) | O traçado acompanha a receita de janeiro a dezembro. O gráfico por canal destaca a loja física. |
| [Automações](../public/assets/motion/automacoes.mp4) | 8 s | [4,20 s](../public/assets/motion/automacoes.webp) | A linha azul percorre validação, aprovação e atualização do ERP. O histórico destaca a execução do pedido #4587. |
| [Portal](../public/assets/motion/portal.mp4) | 8 s | [1,40 s](../public/assets/motion/portal.webp) | As barras mostram o avanço dos projetos. A câmera encontra o PDF do cronograma e amplia a dúvida sobre ele no suporte. |
| [Apresentação](../public/assets/motion/apresentacao.mp4) | 26 s | [5,30 s](../public/assets/motion/apresentacao.webp) | Problema, proposta da Morramidy, quatro exemplos e convite para conversar. |

Nas demos, a primeira legenda apresenta o contexto. A segunda entra em 1,87 s e a terceira em 4,88 s. A partir de 7,53 s retorna a legenda inicial. A composição em 8 s coincide com a de 0 s; o quadro de 8 s não é duplicado no arquivo.

## Apresentação

| Tempo (s) | Texto e imagem |
| --- | --- |
| 0 a 3,25 | “O mesmo pedido. Digitado quantas vezes?” |
| 3,25 a 6,50 | Assinatura Morramidy. “Software sob medida para conectar sua operação.” |
| 6,50 a 10,25 | “Da oportunidade à proposta.” Movimento do cartão no painel comercial. |
| 10,25 a 14 | “Do pedido ao ERP.” O pedido válido segue o ramo de aprovação. |
| 14 a 17,75 | “Receita mês a mês.” A linha percorre os pontos do gráfico. |
| 17,75 a 21,50 | “Projetos e documentos.” Progresso e localização do cronograma. |
| 21,50 a 26 | Assinatura Morramidy. “Vamos falar do seu projeto?” e `morramidy.development@gmail.com`. |

## Regeneração local

As imagens vêm de `public/assets/products/{gestao,indicadores,automacoes,portal}.webp` (1536 × 1024). A assinatura e as linhas vêm de `public/assets/brand-wall-light.png` e `public/assets/illusion.png`. Os recortes usam coordenadas dos originais e uma escala única nos dois eixos. Se a disposição das telas mudar, revise as coordenadas antes de exportar.

Na raiz do projeto, com Node e o `sharp` do projeto disponíveis (versão usada: 0.34.5), os comandos abaixo extraem o gerador deste documento e isolam as ferramentas em uma pasta temporária. Ambiente usado: macOS Apple Silicon. Para outra arquitetura, adapte o pacote e o caminho do FFmpeg.

```sh
work=$(mktemp -d)
npm install --prefix "$work" --no-audit --no-fund @ffmpeg-installer/darwin-arm64@4.1.5 @napi-rs/canvas@1.2.1 @fontsource-variable/inter@5.3.2
awk '/^```js$/ { code=1; next } /^```$/ && code { exit } code' docs/roteiro-videos.md > "$work/motion.cjs"
node "$work/motion.cjs" sheet
```

Confira as folhas de quadros JPG em `$work`. O comando seguinte **substitui os cinco pares** na pasta de mídia. Para gerar só um, acrescente o nome sem extensão, por exemplo `make portal`.

```sh
node "$work/motion.cjs" make
```

O Canvas compõe 30 quadros por segundo. O Sharp gera o WebP do quadro escolhido (qualidade 91). O FFmpeg recebe RGBA e codifica em H.264 High, CRF 19, preset slow, BT.709, `yuv420p` e `-movflags +faststart`.

O gerador copia a trilha de cada MP4 versionado em `public/assets/motion/`. Mantenha esses arquivos no lugar durante a regeneração. Todas as trilhas usam AAC estéreo a 48 kHz. A apresentação e as quatro demonstrações têm volume integrado de aproximadamente −17 LUFS. Cada demonstração tem um arranjo próprio com acentos nas trocas de legenda. A animação de fundo usa uma trilha ambiente de aproximadamente −22 LUFS.

<details>
<summary>Gerador local das quatro demos e da apresentação (Node.js)</summary>

```js
const fs = require('node:fs');
const path = require('node:path');
const {spawn} = require('node:child_process');
const {once} = require('node:events');
const {createCanvas, loadImage, GlobalFonts} = require('@napi-rs/canvas');
const sharp = require(require.resolve('sharp',{paths:[process.cwd()]}));
const ffmpeg = path.join(__dirname, 'node_modules/@ffmpeg-installer/darwin-arm64/ffmpeg');
const root = path.resolve('public/assets'), out = path.join(root, 'motion');
const W=1536, H=864, fps=30, blue='#2997ff', white='#f8f9fb', black='#030407';
const main = createCanvas(W,H), ctx = main.getContext('2d');
const a = {};
const demos = {
  gestao: ['Gestão comercial', 'Negócios |por etapa.', 'Da qualificação |à proposta.', 'Responsável |e prazo.'],
  indicadores: ['Painel executivo', 'Indicadores |de vendas.', 'Receita |mês a mês.', 'Vendas |por canal.'],
  automacoes: ['Automação de pedidos', 'Validação |do pedido.', 'Do pedido |ao ERP.', 'Histórico |de execuções.'],
  portal: ['Portal do cliente', 'Progresso |dos projetos.', 'Cronograma |atualizado.', 'Dúvidas |no suporte.']
};
const names = [...Object.keys(demos), 'apresentacao'];
const clamp = x => Math.min(1,Math.max(0,x));
const mix = (a,b,t) => a+(b-a)*t;
const ramp = (t,a,b) => clamp((t-a)/(b-a));
function ease(t,a,b) {const x=ramp(t,a,b);return x*x*x*(10+x*(-15+6*x));}
const win = (t,a,b,c,d) => ease(t,a,b)-ease(t,c,d);
const blend = (a,b,k) => a.map((v,i)=>mix(v,b[i],k));
function layer(alpha,fn) {
  if(alpha<=0) return;
  ctx.save(); ctx.globalAlpha*=clamp(alpha); fn(); ctx.restore();
}
function rect(x,y,w,h,r=0){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function solid(c,x=0,y=0,w=W,h=H,r=0){
  ctx.fillStyle=c;
  if(r){rect(x,y,w,h,r);ctx.fill()}else ctx.fillRect(x,y,w,h);
}
function rim(c,l,x,y,w,h,r=0) {
  rect(x,y,w,h,r);ctx.lineWidth=l;ctx.strokeStyle=c;ctx.stroke();
}
function dot(x,y,r,c) {
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();
}
function line(c,l,points) {
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(const p of points.slice(1))ctx.lineTo(...p);
  ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=c;ctx.lineWidth=l;ctx.stroke();
}
function label(str,x,y,size,weight=500,color=white,align='left'){
  ctx.font=weight+' '+size+'px InterVideo';ctx.textAlign=align;
  ctx.fillStyle=color;ctx.fillText(str,x,y);
  return ctx.measureText(str).width;
}
function headline(str,y) {
  const [l,r]=str.split('|');
  const x=72+label(l,72,y,60,600);
  const end=x+label(r,x,y,60,600,blue);
  if(end>1190)throw Error('Long line: '+str);
}
function brand(cx,cy,w){
  let h=w*a.logo.height/a.logo.width;
  ctx.drawImage(a.logo,cx-w/2,cy-h/2,w,h);
}
function stage(img,box,paint) {
  const [x,y,w,h]=box,s=1392/w, height=s*h, top=444-height/2;
  const mask=[72,top,1392,height,20];
  layer(1,()=>{
    rect(...mask);ctx.clip();ctx.translate(72,top);ctx.scale(s,s);ctx.translate(-x,-y);
    ctx.drawImage(img,0,0);paint();
  });
  rim('#ffffff2b',1.4,...mask);
}
function shade(strength){
  layer(strength,()=>solid(black,-100,-100,1900,1400));
}
function spotlight(img,box,p,strength=.59,scale=1,target=null,radius=9,decor=null){
  if (p<=0) return;
  const [x,y,w,h]=box;
  const [cx,cy]=[x+w/2,y+h/2];
  const [dx,dy]=target||[cx,cy];
  if(target) layer(ease(p,0,.36),()=>solid(img===a.indicadores?'#16191c':'#eff1f5',...box,radius));
  shade(strength*p);
  layer(1,()=>{
    ctx.translate(mix(cx,dx,p),mix(cy,dy,p));ctx.scale(mix(1,scale,p),mix(1,scale,p));
    ctx.translate(-cx,-cy);
    const args=[...box,radius];
    layer(1,()=>{rect(...args);ctx.clip();ctx.drawImage(img,0,0)});
    layer(p,()=>rim(blue,2.5,...args));
    if(decor)decor();
  });
}
function captions(name,t,reelCaption){
  const [title,...copy]=demos[name], times=[1.87,4.88,7.53];
  brand(1353,88,222);
  const cue=(text,inT,outT)=>{
    const e=ease(t,inT,inT+.29), f=ease(t,outT-.27,outT);
    layer(e-f,()=>headline(text,110+24*(1-e)-21*f));
  };
  if(reelCaption)headline(reelCaption,110);
  else {
    cue(copy[0],-1,times[0]);cue(copy[1],times[0],times[1]);
    cue(copy[2],times[1],times[2]);cue(copy[0],times[2],10);
  }
  const n=reelCaption?4:3;
  const active=reelCaption?['gestao','automacoes','indicadores','portal'].indexOf(name):0;
  for(let i=0;i<n;i++){
    const k=reelCaption?Number(i===active):
      (i===0 ? 1-win(t,1.55,2.08,7.2,7.79) :
        i===1 ? win(t,1.55,2.08,4.56,5.12):win(t,4.56,5.12,7.2,7.79));
    solid('#36373c',72+i*43,790,34,5,2.5);
    layer(k,()=>solid(blue,72+i*43,790,34,5,2.5));
  }
  label(title,72+n*43+16,802,27,500,'#e2e5ea');
  label('Produto e dados fictícios',1464,802,25,450,'#acb0b8','right');
}

function gestao(t) {
  const img=a.gestao;
  const push=win(t,.84,2.28,6.93,8), lift=win(t,2.14,2.68,3.78,4.24);
  const move=win(t,2.55,3.92,6.48,6.8), clear=t>=6.75;
  const box=blend([256,63,1280,502],[268,290,837,274],push);
  const detail=win(t,4.48,5.38,6.84,7.6);
  stage(img,box,()=>{
    if(t<=2.12 || t>=7.61) return;
    const offset=ease(t,2.94,3.78)*105;
    const rise=ease(t,2.54,3.43)*105;
    if(clear) solid('#eff1f4',293,354,385,101);
    layer(Number(!clear),()=>{
      // Open a slot before the drop and keep adjacent rows attached.
      solid('#eff1f4',292,353,387,315);
      solid('#eff1f4',706,353,385,315);
      ctx.drawImage(img,292,458,387,319,292,458-rise,387,319);
      layer(lift,()=>solid('#d9eafb',709,356,379,96,7));
      ctx.drawImage(img,706,354,385,315,706,354+offset,385,315);
      layer(ease(t,3.82,4.08),()=>{
        for (const [x,str,align] of [[421,'(5)','left'],[666,'R$ 308.000','right'],[806,'(7)','left'],[1077,'R$ 432.000','right']]){
          solid('#eff1f4',align==='right'?x-103:x-2,317,align==='right'?108:35,27);
          label(str,x,337,16,500,align==='right'?'#131a24':'#525965',align);
        }
      });
    });
    shade(.21*lift+.75*detail+.25*win(t,6.21,6.66,6.82,7.39));
    const x=mix(485+413*move,box[0]+box[2]/2,detail);
    const y=mix(404-9*Math.sin(move*Math.PI),box[1]+box[3]/2,detail);
    const scale=1+.055*lift+.52*detail;
    layer(1,()=>{
      ctx.translate(x,y);ctx.scale(scale,scale);ctx.translate(-485,-404);
      const card=[295,356,380,97,7];
      layer(lift+detail,()=>{
        ctx.shadowColor='#01041077';ctx.shadowBlur=24;ctx.shadowOffsetY=10;
        solid('#fff',...card);
      });
      layer(1,()=>{rect(...card);ctx.clip();ctx.drawImage(img,0,0)});
      layer(lift+detail,()=>rim(blue,1.65,...card));
      const track=win(t,5.24,6,6.77,7.07);
      if(track>0)line(blue,1.8,[[311,446],[311+249*track,446]]);
    });
  });
}
function indicadores(t){
  const img=a.indicadores;
  const push=win(t,.92,2.18,4.21,5.32);
  const box=blend([236,161,1300,477],[248,311,799,320],push);
  stage(img,box,()=>{
    const points=[[352,548],[410,531],[468,515],[526,526],[584,506],[641,518],[699,499],[757,478],[815,492],[873,467],[932,468],[989,440]];
    const progress=ease(t,1.75,4.26)*11;
    const i=Math.min(10,Math.floor(progress));
    const pt=blend(points[i],points[i+1],progress-i);
    layer(win(t,1.65,2.24,4.28,4.82),()=>{
      const [x,y]=pt;
      solid('#10121488',x,403,994-x,178);
      line('#d7ecffba',1.1,[[x,579],[x,y]]);
      line('#5eb9ff',2.7,[...points.slice(0,i+1),pt]);
      dot(x,y,13,'#2997ff55');dot(x,y,6.8,white);dot(x,y,4.5,blue);
    });
    const p=win(t,4.86,5.75,6.99,7.98);
    spotlight(img,[1052,319,463,304],p,.83,1.39,[886,400],9,()=>layer(win(t,5.59,6.3,6.91,7.38),()=>{
      const end=-Math.PI/2+Math.PI*.965*ease(t,5.65,6.52);
      ctx.beginPath();ctx.arc(1181,497,106,-Math.PI/2,end);
      ctx.strokeStyle='#7fcaff';ctx.lineWidth=2.8;ctx.lineCap='round';ctx.stroke();
      rim(blue,1.7,1304,400,197,48,7);
    }));
  });
}

function trace(t,start,end,points){
  const p=ease(t,start,end);
  if(!p)return;
  let total=0;
  const lengths=points.slice(1).map(([x,y],i)=>{
    const len=Math.hypot(x-points[i][0],y-points[i][1]);total+=len;return len;
  });
  let j=0,left=p*total;
  while(j<lengths.length-1 && left>lengths[j])left-=lengths[j++];
  const pt=blend(points[j],points[j+1],left/lengths[j]);
  line('#1787f2',4,[...points.slice(0,j+1),pt]);
  if(p<1){dot(...pt,10,'#2997ff41');dot(...pt,5,'#0d7ce4');}
}
function automacoes(t){
  const img=a.automacoes;
  const pan=win(t,1.44,3.96,4.27,5.83);
  const log=win(t,4.32,5.73,6.9,8);
  const overview=[244,176,1292,470];
  const box=blend(blend(overview,[553,210,982,352],pan),[244,564,1292,457],log);
  stage(img,box,()=>{
    layer(1-ease(t,4.46,5.16),()=>{
      trace(t,.83,1.56,[[531,392],[598,392]]);
      trace(t,2.04,2.91,[[836,392],[874,392],[874,300],[932,300]]);
      trace(t,3.34,4.1,[[1159,300],[1257,300]]);
      const nodes=[
        [288,350,243,84,.03,1.52],[598,350,238,84,1.4,2.82],
        [932,258,227,83,2.78,4.01],[1257,258,239,83,3.98,4.68]
      ];
      for(const [x,y,w,h,on,off] of nodes) {
        const active=win(t,on,on+.36,off,off+.31);
        const visited=ease(t,on,on+.26);
        layer(visited,()=>{
          rim('#2997ff',1.8+1.7*active,x,y,w,h,9);
          layer(active,()=>rim('#2997ff40',6,x-3,y-3,w+6,h+6,11));
        });
      }
    });
    const focus=win(t,5.44,5.97,6.74,7.26);
    spotlight(img,[467,751,786,43],focus,.68,1.54,[890,793],5);
  });
}
function portal(t){
  const img=a.portal;
  const overview=[224,74,1312,538];
  const docs=win(t,1.5,2.78,4.28,5.73);
  const help=win(t,4.28,5.73,7.13,7.99);
  const box=blend(overview,[224,425,1312,517],docs+help);
  stage(img,box,()=>{
    // Reveal the original progress bars while preserving reported percentages.
    const p=win(t,.05,1.38,7.44,7.99);
    for(const [x,bw] of [[272,241],[695,120]]){
      if(p<1)layer(.83,()=>{
        rect(x,284,bw,17,8.5);ctx.clip();
        solid('#e7ebee',x+bw*p,284,bw,17);
      });
    }
    const file=win(t,2.47,3.12,4.1,4.74);
    spotlight(img,[262,454,436,154],file,.77,2.08,[880,683],7);
    const support=win(t,4.9,5.7,6.61,7.22);
    spotlight(img,[1104,596,411,110],support,.76,2.18,[880,683],9,()=>layer(win(t,5.88,6.22,6.73,7.02),()=>{
      const u=ease(t,5.9,6.44);
      line(blue,1.6,[[1120,695],[1120+154*u,695]]);
    }));
  });
}
const shots={gestao,indicadores,automacoes,portal};
function demo(name,t,caption){
  solid(black);shots[name](t);captions(name,t,caption);
}

const reelShots=[
  ['gestao',.9,5.02,'Da oportunidade |à proposta.'],
  ['automacoes',.06,4.98,'Do pedido |ao ERP.'],
  ['indicadores',.93,4.69,'Receita |mês a mês.'],
  ['portal',.04,4.25,'Projetos |e documentos.']
];
function signature(t) {
  // Use the studio's original line artwork behind the opening and sign-off.
  layer(.58,()=>{
    const w=2240+8*t;
    ctx.drawImage(a.lines, -400+15*t,386+12*Math.sin(.7*t),w,w*a.lines.height/a.lines.width);
    const fade=ctx.createLinearGradient(0,372,0,900);
    fade.addColorStop(0,black);fade.addColorStop(.59,'#03040760');fade.addColorStop(1,'#0304070a');
    solid(fade);
  });
}
function reel(t) {
  solid(black);
  if (t<6.5){
    signature(t);
    const first=1-ease(t,2.94,3.46);
    layer(first,()=>{
      const p=ease(t,-.42,.55),q=ease(t,.47,1.34);
      layer(p,()=>label('O mesmo pedido.',768,374+37*(1-p)-36*(1-first),85,600,white,'center'));
      layer(q,()=>label('Digitado quantas vezes?',768,480+48*(1-q)-36*(1-first),85,600,blue,'center'));
    });
    const enter=ease(t,3.09,3.95),tag=ease(t,3.5,4.32);
    layer(enter,()=>brand(768,309+35*(1-enter),712));
    layer(tag,()=>{
      label('Software sob medida',768,502+31*(1-tag),68,600,white,'center');
      label('para conectar sua operação.',768,581+31*(1-tag),65,600,blue,'center');
    });
    shade(ease(t,6.08,6.5));
  }else if(t<21.5) {
    const index=Math.floor((t-6.5)/3.75), seconds=t-6.5-index*3.75;
    const [name,from,to,caption]=reelShots[index];
    const local=mix(from,to,seconds/3.75);
    const open=ease(seconds,0,.32), close=ease(seconds,3.47,3.75);
    layer(open-close,()=>{
      ctx.translate(0,(1-open)*20-close*14);
      shots[name](local);captions(name,local,caption);
    });
  }else{
    const s=t-21.5;
    signature(s);
    const p=ease(s,0,.74),q=ease(s,.28,1.14),r=ease(s,.63,1.44);
    layer(p,()=>brand(768,300+34*(1-p),645));
    layer(q,()=>label('Vamos falar do seu projeto?',768,496+32*(1-q),69,600,white,'center'));
    layer(r,()=>label('morramidy.development@gmail.com',768,580+26*(1-r),43,500,blue,'center'));
  }
}
const posters={gestao:0.5,indicadores:3.6,portal:1.4,automacoes:4.2,apresentacao:5.3};
function render(name,t){
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  if(name==='apresentacao')reel(t);else demo(name,t);
}
async function load(){
  if (!GlobalFonts.registerFromPath(path.join(__dirname,'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'),'InterVideo')) throw Error('No Inter font');
  for(const key of Object.keys(demos))a[key]=await loadImage(await sharp(path.join(root,'products',key+'.webp')).png().toBuffer());
  a.logo=await loadImage(await sharp(path.join(root,'brand-wall-light.png')).trim({threshold:4}).png().toBuffer());
  a.lines=await loadImage(path.join(root,'illusion.png'));
}
async function sheet(name){
  const samples=name==='apresentacao'?[1.6,5.3,8.4,12.6,16.4,20.5,24,25.95]:[0,1.35,2.35,3.45,4.42,5.45,6.56,7.35];
  const sheet=createCanvas(1472,1656),g=sheet.getContext('2d');
  for(const [i,t] of samples.entries()){
    render(name,t);g.drawImage(main,i%2*736,Math.floor(i/2)*414,736,414);
  }
  fs.writeFileSync(path.join(__dirname,name+'.jpg'),sheet.toBuffer('image/jpeg',95));
}
async function encode(name){
  if(!names.includes(name))throw Error(name);
  const frames=fps*(name==='apresentacao'?26:8);
  const posterFrame=Math.round(posters[name]*fps);
  const basename=path.join(__dirname,name);
  const proc=spawn(ffmpeg,[
    '-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba',
    '-s',W+'x'+H,'-r',String(fps),'-i','pipe:0',
    '-i',path.join(out,name+'.mp4'),'-map','0:v:0','-map','1:a:0','-c:a','copy',
    '-vf','scale=out_color_matrix=bt709:flags=lanczos+accurate_rnd,format=yuv420p,setsar=1',
    '-c:v','libx264','-preset','slow','-crf','19','-g','90','-threads','6',
    '-pix_fmt','yuv420p','-profile:v','high','-level:v','4.0',
    '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
    '-movflags','+faststart',basename+'.mp4'
  ],{stdio:['pipe','ignore','inherit']});
  const exit=once(proc,'close');
  let first;
  for(let i=0;i<frames;i++){
    render(name,i/fps);
    const data=main.data();
    if(i===0)first=Buffer.from(data);
    if(i===posterFrame)await sharp(data,{raw:{width:W,height:H,channels:4}}).webp({quality:91,effort:6,smartSubsample:true}).toFile(basename+'.webp');
    if(!proc.stdin.write(data))await once(proc.stdin,'drain');
  }
  proc.stdin.end();
  const [code]=await exit;
  if(code)throw Error('FFmpeg code: '+code);
  if(name!=='apresentacao'){
    render(name,8);
    if(!first.equals(main.data()))throw Error('Loop boundary mismatch: '+name);
  }
  fs.mkdirSync(out,{recursive:true});
  for(const ext of ['.mp4','.webp'])fs.copyFileSync(basename+ext,path.join(out,name+ext));
  console.log(name,frames+' frames',fs.statSync(basename+'.mp4').size+' bytes', 'poster @'+posterFrame,fs.statSync(basename+'.webp').size+' bytes');
}
async function run(){
  await load();
  const [mode,...args]=process.argv.slice(2);
  for(const name of (args.length?args:names)){
    if(mode==='sheet')await sheet(name);
    if(mode==='make')await encode(name);
  }
}
run().catch(e=>{console.error(e);process.exit(1)});
```

</details>
