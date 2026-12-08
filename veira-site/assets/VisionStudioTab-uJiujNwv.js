import {layeredDesign,layeredFit,layeredTextSize} from './life-board-layout.js';
import {hasPremium,isFreeTemplate,requestPremium} from "./premium-access.js";
import {exportBoardPng} from "./board-export.js";
import {collageTemplates,collageTiles,collageCaptions,collagePhoto,collageNotes} from "./board-collage.js";
const boardFormats=[
 {id:"dream-original",label:"Kolajın özgün boyutu",width:1080,height:1350,layouts:["collage"]},
 {id:"artwork-life",label:"Özgün görsel boyutu",width:1199,height:1312,layouts:["collage"]},
 {id:"iphone",label:"iPhone ekranı",width:1179,height:2556,layouts:["phone-"]},
 {id:"story",label:"Instagram Hikâye",width:1080,height:1920,layouts:["phone-"]},
 {id:"square",label:"Kare",width:1080,height:1080,layouts:["polaroid-scatter","aura-gradient","bento-lux"]},
 {id:"medium",label:"Orta widget",width:1080,height:540,layouts:["horizontal-panels","editorial-newspaper"]},
 {id:"large",label:"Büyük widget",width:1080,height:1080,layouts:["bento-lux","editorial-newspaper","polaroid-scatter"]}
];
import{listBoards,saveBoard,readBoardPhoto,drawBoardPhotos,drawBoardLayers,drawCollage}from"./board-storage.js";
import{r as Z}from"./rolldown-runtime-Drvvfanw.js";import{c as Y,d as J}from"./vendor-react-Cyg13_s7.js";import{n as X}from"./index-14glUDO-.js";var x=Z(J(),1),e=Y(),A={"bg-secondary":{bg:"#f5d061",fg:"#241a00"},"bg-emerald-400":{bg:"#34d399",fg:"#022c22"},"bg-teal-200":{bg:"#99f6e4",fg:"#042f2e"},"bg-amber-300":{bg:"#fcd34d",fg:"#451a03"},"bg-lime-300":{bg:"#bef264",fg:"#1a2e05"},"bg-cyan-300":{bg:"#67e8f9",fg:"#083344"},"bg-rose-300":{bg:"#fda4af",fg:"#4c0519"},"bg-purple-300":{bg:"#d8b4fe",fg:"#3b0764"},"bg-sky-200":{bg:"#bae6fd",fg:"#082f49"},"bg-amber-100":{bg:"#fef3c7",fg:"#1c1917"}};function H(l){const t=l.tapeColor.split(" ")[0];return A[t]||A["bg-secondary"]}function B(l,t){const u=l.filter(Boolean);return u.length?Array.from({length:t},(i,b)=>u[b%u.length]):Array.from({length:t},()=>"")}function ee({src:l,className:t}){const[u,i]=(0,x.useState)(!0);return!l||!u?(0,e.jsx)("div",{className:`grid place-items-center bg-gradient-to-br from-[#2a3158] to-[#12162c] text-[#c0c1ff] ${t||""}`,children:(0,e.jsx)("span",{className:"material-symbols-outlined text-[16px]",children:"image"})}):(0,e.jsx)("img",{src:l,alt:"",className:`h-full w-full object-cover object-center ${t||""}`,onError:()=>i(!1)})}function E(props){return(0,e.jsx)("div",{className:"veira-board-art veira-layer-surface",children:[(0,e.jsx)(BoardArtwork,props),(0,e.jsx)(BoardLayers,{layers:props.edit?.layers??[],moveLayer:props.edit?.moveLayer,onSelect:props.edit?.onSelectLayer,selected:props.edit?.selectedLayer})]})}
const layerStyles = [
  {label:"Altın",color:"#f5d061"},
  {label:"Lavanta",color:"#b9a6f5"},
  {label:"Adaçayı",color:"#a2d3b4"},
  {label:"Gül",color:"#efaab8"}
];

function BoardLayers({layers,moveLayer,onSelect,selected}) {
  return layers.map(layer=>(0,e.jsx)("div",{
    className:"veira-free-layer veira-free-"+layer.kind+(selected===layer.id?" veira-layer-selected":""),
    style:{left:layer.x+"%",top:layer.y+"%",backgroundColor:(layer.kind==="washi"||layer.kind==="label")?layer.color:undefined},
    tabIndex:moveLayer?0:undefined,
    role:moveLayer?"group":undefined,
    "aria-label":layer.kind==="photo"?"Fotoğraf":layer.text,
    ref:element=>{
      if(!element)return;
      element.onpointerdown=moveLayer?event=>{
      if(event.button!==0)return;
      onSelect?.(layer.id);
      event.preventDefault();
      const surface=event.currentTarget.parentElement.getBoundingClientRect();
      const bounds=event.currentTarget.getBoundingClientRect();
      if(!surface.width||!surface.height)return;
      const limitX=Math.min(50,bounds.width*50/surface.width);
      const limitY=Math.min(50,bounds.height*50/surface.height);
      const element=event.currentTarget;
      const pointer=event.pointerId;
      const startX=event.clientX;
      const startY=event.clientY;
      const listeners=new AbortController();
      let moved=false;
      const update=pointerEvent=>{
        if(pointerEvent.pointerId!==pointer)return;
        const dx=pointerEvent.clientX-startX;
        const dy=pointerEvent.clientY-startY;
        if(!moved&&Math.hypot(dx,dy)<8)return;
        moved=true;
        moveLayer(layer.id,layer.x+dx*100/surface.width,layer.y+dy*100/surface.height,limitX,limitY);
      };
      const finish=pointerEvent=>{
        if(pointerEvent.pointerId===pointer)listeners.abort();
      };
      const options={signal:listeners.signal};
      element.setPointerCapture(pointer);
      element.addEventListener("pointermove",update,options);
      element.addEventListener("pointerup",pointerEvent=>{update(pointerEvent);finish(pointerEvent)},options);
      element.addEventListener("pointercancel",finish,options);
      element.addEventListener("lostpointercapture",finish,options);
      }:null;
    },
    onFocus:()=>onSelect?.(layer.id),
    onKeyDown:moveLayer?event=>{
      const delta={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[event.key];
      if(!delta)return;
      event.preventDefault();
      moveLayer(layer.id,layer.x+delta[0],layer.y+delta[1]);
    }:undefined,
    children:layer.kind==="photo"?(0,e.jsx)("img",{src:layer.src,alt:"",draggable:false}):layer.text
  },layer.id));
}

function CollagePhoto({source,position}) {
 const {url,crop}=collagePhoto(source),[image,setImage]=x.useState(null),container=x.useRef(null),[size,setSize]=x.useState(null);
 x.useEffect(()=>{if(!container.current)return;const observer=new ResizeObserver(([entry])=>setSize(entry.contentRect));observer.observe(container.current);return()=>observer.disconnect()},[source]);
 const style={objectPosition:(position?.x??50)+"% "+(position?.y??50)+"%"};
 if(size&&image?.src===url){const [left,top,width,height]=crop??[0,0,image.width,image.height];const scale=Math.max(size.width/width,size.height/height)*(position?.zoom??1);Object.assign(style,{width:image.width*scale,height:image.height*scale,maxWidth:"none",position:"absolute",left:(size.width-width*scale)*(position?.x??50)/100-left*scale,top:(size.height-height*scale)*(position?.y??50)/100-top*scale});}
 return (0,e.jsx)("span",{ref:container,className:"veira-photo-frame",children:(0,e.jsx)("img",{key:url,src:url,alt:"",loading:"lazy",decoding:"async",draggable:false,style,onLoad:event=>setImage({src:url,width:event.currentTarget.naturalWidth,height:event.currentTarget.naturalHeight})})});
}
function CollageArtwork({template,edit,format}) {
  const ratio=format?format.width/format.height:1;
  const photos=(edit?.slots??template.thumbnails).slice(0,template.imgs.length);
  const tiles=collageTiles(photos.length,ratio,template.variant);
  const captions=collageCaptions[template.variant%3];
  const [stamp,note]=collageNotes[template.variant];
  const captionStyle=index=>{
    const {x,y,angle}=captions[index];
    return {left:x+"%",top:y+"%",transform:"translate(-50%,-50%) rotate("+angle+"deg)"};
  };
  return (0,e.jsxs)("div",{className:"veira-collage veira-collage-"+["scrapbook","editorial","polaroid"][template.variant%3]+(edit?.serif===false?" veira-collage-sans":""),style:{aspectRatio:ratio,backgroundColor:template.paper,"--collage-paper":template.ink},children:[
    ...tiles.map(({x:left,y:top,w:width,h:height,angle},index)=>(0,e.jsx)(edit?.onPick?"button":"div",{
      type:edit?.onPick?"button":undefined,
      "aria-label":edit?.onPick?"Fotoğraf "+(index+1)+" değiştir":undefined,
      onClick:edit?.onPick?()=>edit.onPick(index):undefined,
      className:"veira-collage-photo"+(edit?.selectedPhoto===index?" veira-photo-selected":""),
      style:{left:left+"%",top:top+"%",width:width+"%",height:height+"%",transform:"translate(-50%,-50%) rotate("+angle+"deg)"},
      children:(0,e.jsx)(CollagePhoto,{source:photos[index],position:edit?.photoPositions?.[index]})
    },index)),
    (0,e.jsx)("span",{className:"veira-collage-tape",style:captionStyle(0),children:edit?.tape??template.tape}),
    template.variant%3===0&&(0,e.jsx)("span",{className:"veira-collage-paper-star","aria-hidden":true,children:"✧"}),
    (0,e.jsx)("strong",{className:"veira-collage-title",style:captionStyle(1),children:edit?.headline??template.headline}),
    (0,e.jsx)("em",{className:"veira-collage-quote",style:captionStyle(2),children:edit?.quote??template.quote}),
    (0,e.jsx)("span",{className:"veira-paper-stamp",children:stamp}),
    (0,e.jsx)("span",{className:"veira-paper-note",children:note}),
    (0,e.jsx)("span",{className:"veira-photo-washi veira-photo-washi-top","aria-hidden":true}),
    (0,e.jsx)("span",{className:"veira-photo-washi veira-photo-washi-bottom","aria-hidden":true})
  ]});
}
function BoardArtwork({template:l,edit:t,format}){if(l.layeredLife)return (0,e.jsx)(LifeArtwork,{template:l,edit:t,format});if(l.artwork)return (0,e.jsx)("div",{className:"veira-artwork-original",style:{aspectRatio:format?format.width/format.height:1199/1312},children:(0,e.jsx)("img",{src:l.artwork,alt:l.name,draggable:false})});if(l.layout==="collage")return (0,e.jsx)(CollageArtwork,{template:l,edit:t,format});const u=H(l),i=t?.headline??l.headline,b=t?.quote??l.quote,g=t?.tape??l.tape,j=t?.press??l.press??"",m=t?.slots?.length?t.slots:B(l.imgs,8),f=t?.serif===!1?"font-sans":"font-serif",a=!!t?.fill,k=o=>m[o%Math.max(m.length,1)],n=({index:o,className:r})=>{const w=(0,e.jsx)(CollagePhoto,{source:k(o),position:t?.photoPositions?.[o]});return t?.onPick?(0,e.jsx)("button",{type:"button",onClick:()=>t.onPick?.(o),className:`relative block overflow-hidden text-left ${r}`,children:w}):(0,e.jsx)("div",{className:`relative overflow-hidden ${r}`,children:w})},z=({className:o})=>t?.onHeadline?(0,e.jsx)("textarea",{ref:t.headlineRef,value:i,onChange:r=>t.onHeadline?.(r.target.value),rows:2,className:`w-full resize-none bg-transparent outline-none ${o}`}):(0,e.jsx)("p",{className:o,children:i}),$=({className:o})=>t?.onQuote?(0,e.jsx)("textarea",{ref:t.quoteRef,value:b,onChange:r=>t.onQuote?.(r.target.value),rows:2,className:`w-full resize-none bg-transparent outline-none ${o}`}):(0,e.jsxs)("p",{className:o,children:['"',b,'"']}),p=(0,e.jsx)("span",{className:"rounded-sm px-2 py-0.5 text-[8px] font-bold uppercase tracking-widest",style:{background:u.bg,color:u.fg},children:g});if(l.layout.startsWith("phone-")){const o=a?"h-full min-h-0":"mx-auto aspect-[9/16] w-full max-w-[340px]",r="h-full min-h-0 w-full",w=(h,T,c)=>(0,e.jsx)("div",{className:`grid h-[16%] shrink-0 gap-1 ${c}`,children:Array.from({length:T},(F,S)=>(0,e.jsx)(n,{index:h+S,className:`${r} rounded-md`},`${l.layout}-${h}-${S}`))});let N=null;return l.layout==="phone-polaroid"?N=(0,e.jsx)("div",{className:`${o} overflow-hidden rounded-2xl border border-white/10 bg-[#0c1024]`,children:(0,e.jsxs)("div",{className:"flex h-full min-h-0 flex-col gap-2 p-2.5",children:[(0,e.jsxs)("div",{className:"flex shrink-0 items-center justify-between",children:[p,(0,e.jsx)("span",{className:"max-w-[46%] truncate text-[8px] uppercase tracking-wider text-[#f5d061]",children:l.badge})]}),(0,e.jsxs)("div",{className:"flex min-h-0 flex-1 items-center justify-center gap-2 overflow-hidden",children:[(0,e.jsx)("div",{className:"w-[46%] -rotate-2 rounded-lg bg-white p-1 pb-2 shadow-xl",children:(0,e.jsx)(n,{index:0,className:"aspect-[3/4] w-full rounded-sm"})}),(0,e.jsx)("div",{className:"mt-5 w-[46%] rotate-2 rounded-lg bg-white p-1 pb-2 shadow-xl",children:(0,e.jsx)(n,{index:1,className:"aspect-[3/4] w-full rounded-sm"})})]}),w(2,6,"grid-cols-6")]})}):l.layout==="phone-film"?N=(0,e.jsx)("div",{className:`${o} overflow-hidden rounded-2xl border border-white/10 bg-[#080b18]`,children:(0,e.jsxs)("div",{className:"flex h-full min-h-0 flex-col gap-1.5 p-2",children:[(0,e.jsxs)("div",{className:"flex shrink-0 items-center justify-between",children:[p,(0,e.jsx)("span",{className:"text-[8px] font-mono tracking-widest text-white/70",children:"35MM"})]}),(0,e.jsx)("div",{className:"grid min-h-0 flex-1 grid-cols-3 gap-1 rounded-lg bg-black p-1",children:[0,1,2].map(h=>(0,e.jsx)(n,{index:h,className:`${r} rounded`},`film-${h}`))}),w(3,5,"grid-cols-5")]})}):l.layout==="phone-asymmetric"?N=(0,e.jsx)("div",{className:`${o} overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d20]`,children:(0,e.jsxs)("div",{className:"flex h-full min-h-0 flex-col gap-1.5 p-2",children:[(0,e.jsxs)("div",{className:"flex shrink-0 items-center justify-between",children:[p,(0,e.jsx)("span",{className:"max-w-[46%] truncate text-[8px] font-mono text-[#c0c1ff]",children:l.badge})]}),(0,e.jsxs)("div",{className:"grid min-h-0 flex-1 grid-cols-12 gap-1",children:[(0,e.jsx)(n,{index:0,className:`col-span-5 ${r} rounded-lg`}),(0,e.jsx)("div",{className:"col-span-7 grid min-h-0 grid-cols-2 grid-rows-2 gap-1",children:[1,2,3,4].map(h=>(0,e.jsx)(n,{index:h,className:`${r} rounded`},`asy-${h}`))})]}),(0,e.jsxs)("div",{className:"grid h-[18%] shrink-0 grid-cols-12 gap-1",children:[(0,e.jsx)("div",{className:"col-span-7 grid grid-cols-3 gap-1",children:[5,6,7].map(h=>(0,e.jsx)(n,{index:h,className:`${r} rounded`},`asyb-${h}`))}),(0,e.jsx)("div",{className:"col-span-5 flex items-center overflow-hidden rounded-lg bg-[#161c38] px-1.5",children:(0,e.jsxs)("p",{className:`line-clamp-3 text-[9px] italic leading-tight text-white/90 ${f}`,children:['"',b,'"']})})]})]})}):l.layout==="phone-bento"?N=(0,e.jsx)("div",{className:`${o} overflow-hidden rounded-2xl border border-white/10 bg-[#10142b]`,children:(0,e.jsxs)("div",{className:"flex h-full min-h-0 flex-col gap-1.5 p-2",children:[(0,e.jsxs)("div",{className:"relative shrink-0 rounded-lg border border-white/10 bg-[#181d3d] px-2 pb-1.5 pt-3",children:[(0,e.jsx)("span",{className:"absolute -top-2 left-3 max-w-[70%] truncate",children:p}),(0,e.jsx)("span",{className:"block truncate text-[8px] uppercase tracking-widest text-[#8a8ea8]",children:j}),(0,e.jsx)("p",{className:`line-clamp-2 text-[12px] font-bold leading-tight text-white ${f}`,children:i})]}),(0,e.jsxs)("div",{className:"grid min-h-0 flex-1 grid-cols-12 gap-1",children:[(0,e.jsx)(n,{index:0,className:`col-span-7 ${r} rounded-lg`}),(0,e.jsxs)("div",{className:"col-span-5 grid min-h-0 grid-rows-2 gap-1",children:[(0,e.jsx)(n,{index:1,className:`${r} rounded-lg`}),(0,e.jsx)(n,{index:2,className:`${r} rounded-lg`})]})]}),(0,e.jsx)("div",{className:"shrink-0 overflow-hidden rounded bg-[#1d2342] px-2 py-1",children:(0,e.jsxs)("p",{className:`line-clamp-2 text-[10px] italic text-white/90 ${f}`,children:['"',b,'"']})}),w(3,5,"grid-cols-5")]})}):N=(0,e.jsx)("div",{className:`${o} overflow-hidden rounded-2xl border border-white/10 bg-[#0d1127]`,children:(0,e.jsxs)("div",{className:"flex h-full min-h-0 flex-col gap-1.5 p-2",children:[(0,e.jsxs)("div",{className:"flex shrink-0 items-center justify-between gap-2",children:[p,(0,e.jsx)("span",{className:"max-w-[46%] truncate text-[8px] font-mono text-[#f5d061]",children:l.badge})]}),(0,e.jsx)(n,{index:0,className:"aspect-[4/5] w-full shrink-0 rounded-lg"}),(0,e.jsxs)("div",{className:"grid min-h-0 flex-1 grid-cols-2 gap-1",children:[(0,e.jsx)(n,{index:1,className:`${r} rounded-lg`}),(0,e.jsx)(n,{index:2,className:`${r} rounded-lg`})]}),w(3,5,"grid-cols-5")]})}),N}if(l.layout==="editorial-newspaper-8"||l.layout==="bento-lux-8"){const o=l.layout==="bento-lux-8";return(0,e.jsxs)("div",{className:`flex flex-col gap-1.5 rounded-xl border border-white/10 bg-[#10142b] p-2 ${a?"h-full min-h-0":""}`,children:[(0,e.jsxs)("div",{className:"relative shrink-0 rounded-lg border border-white/10 bg-[#181d3d] px-2 pb-1.5 pt-3",children:[(0,e.jsx)("span",{className:"absolute -top-2 left-3",children:p}),(0,e.jsx)("span",{className:"block text-[8px] uppercase tracking-widest text-[#8a8ea8]",children:j}),(0,e.jsx)(z,{className:`font-bold leading-tight text-white ${a?"text-sm":"truncate text-[12px]"} ${f}`})]}),o?(0,e.jsxs)("div",{className:`grid grid-cols-12 gap-1 ${a?"min-h-0 flex-1":"h-32"}`,children:[(0,e.jsx)(n,{index:0,className:"col-span-5 h-full w-full rounded-md"}),(0,e.jsx)("div",{className:"col-span-7 grid h-full grid-cols-2 grid-rows-2 gap-1",children:[1,2,3,4].map(r=>(0,e.jsx)(n,{index:r,className:"h-full w-full rounded"},`b-${r}`))})]}):(0,e.jsxs)("div",{className:`grid grid-cols-12 gap-1 ${a?"min-h-0 flex-1 grid-rows-1":""}`,children:[(0,e.jsx)(n,{index:0,className:`col-span-7 w-full rounded-md ${a?"h-full":"h-24"}`}),(0,e.jsx)(n,{index:1,className:`col-span-5 w-full rounded-md ${a?"h-full":"h-24"}`})]}),(0,e.jsx)($,{className:`shrink-0 px-1 italic text-white/80 ${a?"line-clamp-3 text-[11px]":"truncate text-[10px]"} ${f}`}),(0,e.jsx)("div",{className:`grid grid-cols-6 gap-1 ${a?"h-16 shrink-0":"h-12"}`,children:[2,3,4,5,6,7].map(r=>(0,e.jsx)(n,{index:r,className:"h-full w-full rounded"},`s-${r}`))})]})}return l.layout==="polaroid-scatter"?(0,e.jsxs)("div",{className:`relative flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0c1024] ${a?"h-full min-h-0":"h-52"}`,children:[(0,e.jsx)("span",{className:"absolute left-4 top-2 z-20",children:p}),(0,e.jsxs)("div",{className:`absolute left-[6%] -rotate-6 rounded-lg bg-white p-1 pb-3 shadow-xl ${a?"w-[42%]":"w-28"}`,children:[(0,e.jsx)(n,{index:0,className:"aspect-square h-auto w-full rounded"}),(0,e.jsx)("span",{className:"mt-1 block text-center font-serif text-[8px] font-bold text-slate-800",children:"Manifest"})]}),(0,e.jsxs)("div",{className:`absolute right-[6%] rotate-6 rounded-lg bg-white p-1 pb-3 shadow-xl ${a?"w-[42%]":"w-28"}`,children:[(0,e.jsx)(n,{index:1,className:"aspect-square h-auto w-full rounded"}),(0,e.jsx)("span",{className:"mt-1 block text-center font-serif text-[8px] font-bold text-slate-800",children:"Divine Flow"})]})]}):l.layout==="aura-gradient"?(0,e.jsxs)("div",{className:`flex flex-col items-center justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-tr from-[#140f2b] via-[#10142c] to-[#0a182b] p-3 ${a?"h-full min-h-0":"h-52"}`,children:[p,(0,e.jsxs)("div",{className:"flex min-h-0 flex-1 items-center gap-2 py-2",children:[(0,e.jsx)(n,{index:0,className:`${a?"h-full max-h-40 w-28":"h-24 w-24"} shrink-0 rounded-full border-2 border-[#f5d061]/60`}),(0,e.jsx)(n,{index:1,className:`${a?"h-full max-h-44 w-32":"h-24 w-28"} shrink-0 rounded-2xl`})]}),(0,e.jsx)($,{className:`text-center italic text-white ${a?"text-sm":"text-xs"} ${f}`})]}):l.layout==="bento-lux"?(0,e.jsxs)("div",{className:`grid grid-cols-12 gap-1.5 rounded-xl border border-white/10 bg-[#0a0d1e] p-2 ${a?"h-full min-h-0":"h-52"}`,children:[(0,e.jsxs)("div",{className:"relative col-span-7 overflow-hidden rounded-lg",children:[(0,e.jsx)(n,{index:0,className:"absolute inset-0 h-full w-full"}),(0,e.jsx)("span",{className:"absolute left-2 top-2",children:p})]}),(0,e.jsxs)("div",{className:"col-span-5 flex flex-col gap-1.5",children:[(0,e.jsx)(n,{index:1,className:"min-h-0 w-full flex-1 rounded-lg"}),(0,e.jsx)(n,{index:2,className:"min-h-0 w-full flex-1 rounded-lg"})]})]}):(0,e.jsxs)("div",{className:`flex flex-col justify-between rounded-xl border border-white/10 bg-[#13172e] p-2 ${a?"h-full min-h-0":"h-52"}`,children:[(0,e.jsxs)("div",{className:"shrink-0 rounded-lg border border-white/10 bg-[#1b203d] px-2 py-1.5",children:[(0,e.jsx)("span",{className:"text-[8px] uppercase tracking-widest text-[#8a8ea8]",children:j}),(0,e.jsx)(z,{className:`font-bold text-white ${a?"text-sm":"truncate text-[13px]"} ${f}`})]}),(0,e.jsx)("div",{className:`grid grid-cols-3 gap-1.5 py-1.5 ${a?"min-h-0 flex-1 grid-rows-1":""}`,children:[0,1,2].map(o=>(0,e.jsx)(n,{index:o,className:`w-full rounded-lg ${a?"h-full":"h-28"}`},`n-${o}`))}),(0,e.jsx)($,{className:`italic text-[#abaec9] ${a?"line-clamp-3 text-[11px]":"truncate text-[10px]"} ${f}`})]})}var ae=({onShowToast:l})=>{const[i,b]=(0,x.useState)(null),[g,j]=(0,x.useState)(""),[m,f]=(0,x.useState)(""),[a,k]=(0,x.useState)(""),[n,z]=(0,x.useState)(""),[$,p]=(0,x.useState)([]),[o,r]=(0,x.useState)(!0),[w,N]=(0,x.useState)(!1),[h,T]=(0,x.useState)(!1),[c,F]=(0,x.useState)("phone"),[formatId,setFormatId]=(0,x.useState)(null),[galleryFilter,setGalleryFilter]=x.useState("all"),galleryScroll=x.useRef(0),[boards,setBoards]=(0,x.useState)(()=>{try{return listBoards(localStorage)}catch{return[]}}),[paperTexts,setPaperTexts]=x.useState({}),[photoPositions,setPhotoPositions]=x.useState({}),[layers,setLayers]=x.useState([]),[layerText,setLayerText]=x.useState(""),[layerStyle,setLayerStyle]=x.useState(layerStyles[0].color),[showSaved,setShowSaved]=x.useState(false),[boardId,setBoardId]=(0,x.useState)(null),[exporting,setExporting]=(0,x.useState)(false),[readingPhoto,setReadingPhoto]=(0,x.useState)(false),S=(0,x.useRef)(null),W=(0,x.useRef)(0),P=(0,x.useRef)(null),M=(0,x.useRef)(null),R=(0,x.useRef)(null),v=(0,x.useMemo)(()=>[...collageTemplates(X),...X].sort((s,d)=>Number(s.num.replace("#",""))-Number(d.num.replace("#",""))),[]),format=boardFormats.find(size=>size.id===formatId),G=v.filter(s=>!s.archived&&(!format||s.layout==="collage"||format.layouts.some(layout=>s.layout.startsWith(layout)))),I=(template,saved)=>{if(!saved&&!isFreeTemplate(template)&&!hasPremium()){requestPremium();return;}galleryScroll.current=window.scrollY;if(saved)setFormatId(saved.formatId??"story");setBoardId(saved?.id??crypto.randomUUID());b(template);setPaperTexts(saved?.paperTexts??{});setPhotoPositions(saved?.photoPositions??{});setLayers(saved?.layers??[]);setLayerText("");j(saved?.headline??template.headline);f(saved?.quote??template.quote);k(saved?.tape??template.tape);z(saved?.press??template.press??"");p(B(template.imgs,Math.max(template.imgs.length,8)).map((photo,index)=>saved?.slots?.[index]??photo));r(saved?.serif??true);N(false);T(false);requestAnimationFrame(()=>window.scrollTo({top:0,behavior:"smooth"}))},q=s=>{W.current=s,S.current?.click()},addLayer=(kind,content)=>{
  setLayers(previous=>{
    const column=previous.length%3;
    const row=Math.floor(previous.length/3)%3;
    return [...previous,{id:crypto.randomUUID(),kind,x:24+column*26,y:30+row*20,...content}];
  });
},moveLayer=(id,left,top,limitX=13,limitY=14)=>setLayers(previous=>previous.map(layer=>layer.id===id?{...layer,x:Math.max(limitX,Math.min(100-limitX,left)),y:Math.max(limitY,Math.min(100-limitY,top))}:layer)),O=async file=>{
  if (!file || readingPhoto) return;
  const slot = W.current;
  setReadingPhoto(true);
  try {
    const photo = await readBoardPhoto(file);
    if(slot===null)addLayer("photo",{src:photo});
    else p(slots=>slots.map((value,index)=>index===slot?photo:value));
  } catch {
    l?.("Fotoğraf açılamadı. Başka bir görsel seç.","error");
  } finally {
    setReadingPhoto(false);
  }
},saveCurrentBoard=()=>{
  if (!i || !boardId || readingPhoto) return;
  try {
    const saved = saveBoard(localStorage,{id:boardId,templateId:i.id,formatId,headline:g,quote:m,tape:a,press:n,slots:$,serif:o,layers,photoPositions,paperTexts});
    setBoards(previous=>[saved,...previous.filter(board=>board.id!==saved.id)]);
    l?.("Pano cihazına kaydedildi. Panom → Kayıtlılar.","check");
    return true;
  } catch {
    l?.("Pano kaydedilemedi. Cihaz depolamasında yer açıp tekrar dene.","error");return false;
  }
},Q=async()=>{
  if (!i || exporting || readingPhoto) return;
  setExporting(true);
  try {
    const canvas = document.createElement("canvas");
    canvas.width=format?.width??1080;canvas.height=format?.height??1920;
    const context=canvas.getContext("2d");
    if(i.artwork){const image=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=i.artwork});context.fillStyle="#f6e8cc";context.fillRect(0,0,canvas.width,canvas.height);const fit=Math.min(canvas.width/image.width,canvas.height/image.height);context.drawImage(image,(canvas.width-image.width*fit)/2,(canvas.height-image.height*fit)/2,image.width*fit,image.height*fit);
    }else if(i.layout==="collage"){
      await drawCollage(context,i,$,{headline:g,tape:a,quote:m,serif:o,photoPositions,paperTexts},canvas.width,canvas.height);
    } else {
    context.fillStyle="#050713";context.fillRect(0,0,canvas.width,canvas.height);
    const scale=Math.min(canvas.width/1080,canvas.height/1920);
    context.translate((canvas.width-1080*scale)/2,(canvas.height-1920*scale)/2);
    context.scale(scale,scale);
    context.fillStyle="#f5d061";context.font="700 28px sans-serif";context.fillText(a,72,110,936);
    context.fillStyle="#ffffff";context.font=o?"600 54px Georgia":"600 54px sans-serif";
    for (const [index,line] of wrapBoardText(context,g,936).slice(0,4).entries()) context.fillText(line,72,185+index*57);
    await drawBoardPhotos(context,$,photoPositions);
    context.fillStyle="#edeefc";context.font=o?"italic 38px Georgia":"italic 38px sans-serif";
    for (const [index,line] of wrapBoardText(context,m,936).slice(0,7).entries()) context.fillText(line,72,1410+index*52);
    context.fillStyle="#abaec9";context.font="24px sans-serif";context.fillText(n||i.name,72,1810,936);
    }
    context.setTransform(1,0,0,1,0,0);
    await drawBoardLayers(context,layers,canvas.width,canvas.height);
    const result=await exportBoardPng(canvas);
    if(result!=="cancelled") l?.(result==="native"?"Kaydetmek için paylaşım ekranından Dosyalara Kaydet veya görseli kaydet seçeneğini kullan.":"Pano PNG olarak indirildi.","wallpaper");
  } catch (error) {
    console.error("Board export failed",error);
    l?.("Pano indirilemedi. Bağlantını kontrol et veya açılamayan görseli cihazından bir fotoğrafla değiştir.","error");
  } finally {
    setExporting(false);
  }
};return i?H(i):A["bg-secondary"],i?(0,e.jsx)(BoardEditor,{key:boardId,template:i,format:format??boardFormats.find(item=>item.id==="story"),headline:g,onHeadline:j,quote:m,onQuote:f,tape:a,onTape:k,slots:$,setSlots:p,serif:o,onSerif:r,layers,setLayers,moveLayer,photoPositions,setPhotoPositions,paperTexts,setPaperTexts,onSave:saveCurrentBoard,onBack:()=>{b(null);requestAnimationFrame(()=>window.scrollTo(0,galleryScroll.current))},onExport:Q,exporting,readingPhoto,onPick:q,fileInput:S,onFile:O,onShowToast:l,onOriginalSize:()=>setFormatId(i.artwork?"artwork-life":"dream-original")}):(0,e.jsxs)("div",{className:"veira-board px-4 pb-8",children:[(0,e.jsxs)("nav",{className:"veira-gallery-nav","aria-label":"Pano galerisi",children:[(0,e.jsxs)("div",{className:"veira-gallery-tabs",children:[(0,e.jsx)("button",{type:"button","aria-pressed":!showSaved,onClick:()=>setShowSaved(false),children:"Şablonlar"}),(0,e.jsx)("button",{type:"button","aria-pressed":showSaved,onClick:()=>setShowSaved(true),children:"Kayıtlılar ("+boards.length+")"})]}),(0,e.jsxs)("button",{type:"button",className:"veira-gallery-size",onClick:()=>{setShowSaved(false);setFormatId(null);setGalleryFilter("all");window.scrollTo(0,0)},children:[(0,e.jsx)("span",{className:"material-symbols-outlined","aria-hidden":true,children:"aspect_ratio"}),format?"Boyutu değiştir":"Boyut seç"]})]}),showSaved&&(0,e.jsxs)("section",{className:"veira-saved-gallery",children:[(0,e.jsx)("h2",{className:"veira-gallery-section-title",children:"Kayıtlı panolar"}),boards.length?(0,e.jsx)("div",{className:"veira-template-gallery",children:boards.map(board=>{const template=v.find(item=>String(item.id)===String(board.templateId));const savedFormat=boardFormats.find(size=>size.id===board.formatId)||boardFormats.find(item=>item.id==="story");return template&&(0,e.jsx)(BoardGalleryCard,{template,format:savedFormat,saved:board,onOpen:()=>I(template,board)},board.id)})}):(0,e.jsxs)("div",{className:"veira-gallery-empty",children:[(0,e.jsx)("span",{className:"material-symbols-outlined","aria-hidden":true,children:"collections_bookmark"}),(0,e.jsx)("h3",{children:"Hayallerine burada yer ayır"}),(0,e.jsx)("p",{children:"Kaydettiğin panolar, seçtiğin boyut ve düzenlemelerinle bu cihazda burada görünür."}),(0,e.jsx)("button",{type:"button",onClick:()=>setShowSaved(false),children:"Şablonları keşfet"})]})]}),!showSaved&&!format&&(0,e.jsxs)("section",{className:"veira-size-picker",children:[
 (0,e.jsx)("h2",{children:"Pano boyutunu seç"}),
 (0,e.jsx)("div",{className:"veira-size-grid",children:boardFormats.filter(size=>!["artwork-life","dream-original"].includes(size.id)).map(size=>(0,e.jsxs)("button",{type:"button",onClick:()=>{setFormatId(size.id);setGalleryFilter("all");window.scrollTo(0,0)},children:[
  (0,e.jsx)("span",{className:"veira-size-preview","aria-hidden":true,children:(0,e.jsx)("span",{style:{aspectRatio:size.width+"/"+size.height,width:size.width<size.height?"44%":"68%"}})}),
  (0,e.jsx)("span",{children:size.label})
 ]},size.id))})
]}),!showSaved&&format&&(0,e.jsxs)("div",{className:"veira-size-selection",children:[
 (0,e.jsxs)("p",{className:"veira-selected-format",children:[(0,e.jsx)("span",{children:format.label}),(0,e.jsx)("span",{children:format.width+" × "+format.height})]}),
]}),!showSaved&&format&&(0,e.jsxs)("div",{className:"veira-template-filters",role:"group","aria-label":"Şablon türü",children:[
 ...[["all","Tümü"],["collage","Fotoğraflı kolaj"],["classic","Klasik"]].map(([value,label])=>(0,e.jsx)("button",{type:"button","aria-pressed":galleryFilter===value,onClick:()=>setGalleryFilter(value),children:label},value))
]}),!showSaved&&format&&(0,e.jsx)("div",{className:"veira-template-gallery",children:G.filter(template=>galleryFilter==="all"||(template.layout==="collage")===(galleryFilter==="collage")).sort((a,b)=>Number(isFreeTemplate(b))-Number(isFreeTemplate(a))||Number(b.dreamIndex!==undefined)-Number(a.dreamIndex!==undefined)||Number(b.layout==="collage")-Number(a.layout==="collage")).map(template=>(0,e.jsx)(BoardGalleryCard,{template,format,onOpen:()=>I(template)},template.id))})]})};function y({icon:l,label:t,tone:u,onClick:i}){return(0,e.jsxs)("button",{type:"button",onClick:i,className:"flex flex-col items-center rounded-xl border border-white/5 bg-[#1d2342] py-2.5 active:scale-95",children:[(0,e.jsx)("span",{className:"material-symbols-outlined text-[20px]",style:{color:u},children:l}),(0,e.jsx)("span",{className:"text-[10px]",children:t})]})}function wrapBoardText(context,text,width){
  const lines=[];
  let line="";
  for(const word of text.trim().split(/\s+/)){
    const next=line?line+" "+word:word;
    if(line&&context.measureText(next).width>width){lines.push(line);line=word}
    else line=next;
  }
  if(line)lines.push(line);
  return lines;
}
export{ae as VisionStudioTab};

function BoardGalleryCard({template,format,saved,onOpen}) {
 const viewport=x.useRef(null);
 const [width,setWidth]=x.useState(160);
 x.useEffect(()=>{const element=viewport.current;if(!element)return;const observer=new ResizeObserver(entries=>{const next=entries[0].contentRect.width;if(next>0)setWidth(next)});observer.observe(element);return()=>observer.disconnect()},[]);
 const ratio=format.width/format.height;
 const free=isFreeTemplate(template);
 const title=saved?.headline?.trim()&&saved.headline!==template.headline?saved.headline:template.name;
 return (0,e.jsxs)("article",{className:"veira-board-template veira-template-card",children:[
  (0,e.jsx)("button",{type:"button",ref:viewport,className:"veira-template-preview",style:{aspectRatio:ratio},onClick:onOpen,"aria-label":title+" panosunu aç",children:(0,e.jsx)("div",{className:"veira-gallery-stage",style:{width:360,height:360/ratio,transform:"scale("+width/360+")"},"aria-hidden":true,children:(0,e.jsx)(E,{template,format,edit:{...saved,fill:true}})})}),
  (0,e.jsxs)("div",{className:"veira-template-footer",children:[
   (0,e.jsx)("h3",{children:title}),
   (0,e.jsx)("span",{className:"veira-gallery-format",children:format.label}),
   (0,e.jsxs)("div",{className:"veira-gallery-card-actions",children:[
    (0,e.jsx)("span",{className:"veira-gallery-badge"+(free?"":" veira-gallery-badge-premium"),children:saved?"Kayıtlı":free?"Ücretsiz":"Premium"}),
    (0,e.jsxs)("button",{type:"button",onClick:onOpen,"aria-label":title+" şablonunu düzenle",children:[(0,e.jsx)("span",{className:"material-symbols-outlined","aria-hidden":true,children:!saved&&!free&&!hasPremium()?"lock":"edit"}),"Düzenle"]})
   ]})
  ]})
 ]});
}
function BoardEditor(props) {
 const [largePreview,setLargePreview]=x.useState(true);
 const {template,format,headline,onHeadline,quote,onQuote,tape,onTape,slots,setSlots,serif,onSerif,layers,setLayers,moveLayer,photoPositions,setPhotoPositions,onSave,onBack,onExport,exporting,readingPhoto,onPick,fileInput,onFile,onShowToast,paperTexts={},setPaperTexts}=props;
 const [tab,setTab]=x.useState(template.artwork?'decorate':'photos'),[photo,setPhoto]=x.useState(0),[selected,setSelected]=x.useState(null),[text,setText]=x.useState(''),[color,setColor]=x.useState(layerStyles[0].color),[busy,setBusy]=x.useState(false),[saved,setSaved]=x.useState(false),[history,setHistory]=x.useState([]);
 const batch=x.useRef(null),panel=x.useRef(null);
 const locked=busy||readingPhoto||exporting;
 const count=template.imgs.length;
 const position=photoPositions[photo]??{x:50,y:50,zoom:1};
 const selectedItem=layers.find(item=>item.id===selected);
 x.useEffect(()=>setSaved(false),[headline,quote,tape,slots,layers,photoPositions,serif,paperTexts]);
 const icon=name=>(0,e.jsx)('span',{className:'material-symbols-outlined','aria-hidden':true,children:name});
 const remember=()=>setHistory(previous=>[...previous.slice(-9),layers]);
 const changeLayer=patch=>{remember();setLayers(previous=>previous.map(item=>item.id===selected?{...item,...patch}:item));};
 const choosePhoto=index=>{setPhoto(index);setSelected(null);setTab('photos');requestAnimationFrame(()=>panel.current?.scrollIntoView({block:'nearest',behavior:'smooth'}));};
 const chooseLayer=id=>{setSelected(id);setTab('decorate');};
 const add=kind=>{if((kind==='text'||kind==='label'||kind==='quote')&&!text.trim())return;remember();const id=crypto.randomUUID();setLayers(previous=>[...previous,{id,kind,text:text.trim(),color,x:50,y:45}]);setSelected(id);setText('');};
 const save=()=>{if(onSave()){setSaved(true);return true}return false;};
 const addPhotos=async files=>{
  if(!files?.length||locked)return;setBusy(true);
  const next=slots.slice(),positions={...photoPositions};let done=0,failed=0;
  for(const [index,file] of Array.from(files).slice(0,count).entries())try{next[index]=await readBoardPhoto(file);delete positions[index];done++}catch{failed++}
  if(done){setSlots(next);setPhotoPositions(positions);setPhoto(0);onShowToast?.(done+' fotoğraf panoya yerleştirildi.','photo_library');}
  if(failed)onShowToast?.(failed+' fotoğraf açılamadı. Başka bir fotoğraf seç.','warning');setBusy(false);
 };
 const adjust=(key,value)=>setPhotoPositions(previous=>({...previous,[photo]:{...position,[key]:Number(value)}}));
 return (0,e.jsxs)('section',{className:'veira-board veira-easy-editor'+(largePreview?' veira-editor-large-preview':''),children:[
  (0,e.jsxs)('header',{className:'veira-editor-bar',children:[
   (0,e.jsxs)('button',{type:'button',disabled:locked,onClick:onBack,className:'veira-editor-back',children:[icon('arrow_back'),'Geri çık']}),
   (0,e.jsxs)('div',{className:'veira-editor-commit',children:[(0,e.jsxs)('button',{type:'button',disabled:locked,onClick:onExport,children:[icon('ios_share'),exporting?'Hazırlanıyor…':'PNG indir']})]})
  ]}),
  (0,e.jsxs)('div',{className:'veira-editor-intro',children:[(0,e.jsx)('h2',{children:'Hayallerine yer aç'}),(0,e.jsx)('p',{children:format.label+' · '+format.width+' × '+format.height}),(0,e.jsx)('p',{children:template.artwork?'Bu görselin tasarımı aynen korunur. Üzerine kendi fotoğraf, yazı ve etiketlerini ekleyebilirsin; görselin içindeki parçalar ayrı düzenlenmez.':'Fotoğraflarını yerleştir, niyetini yaz ve panonu kendine ait yap.'}),(template.artwork||template.layeredLife)&&(0,e.jsx)('button',{type:'button',onClick:props.onOriginalSize,children:template.artwork?'Özgün boyutu kullan · 1199 × 1312':'Dikey boyutu kullan · 1080 × 1350'})]}),
  (0,e.jsx)('input',{ref:fileInput,type:'file',accept:'image/*',className:'hidden',onChange:event=>{onFile(event.target.files?.[0]);event.target.value=''}}),
  (0,e.jsx)('input',{ref:batch,type:'file',accept:'image/*',multiple:true,className:'hidden',onChange:event=>{addPhotos(event.target.files);event.target.value=''}}),
  (0,e.jsxs)('div',{className:'veira-editor-workspace',children:[
   (0,e.jsxs)('div',{className:'veira-editor-canvas-area',children:[(0,e.jsxs)('div',{className:'veira-editor-preview-heading',children:[(0,e.jsx)('span',{children:'Pano önizlemesi'}),(0,e.jsx)('button',{type:'button','aria-pressed':largePreview,onClick:()=>setLargePreview(value=>!value),children:largePreview?'Önizlemeyi küçült':'Önizlemeyi büyüt'})]}),(0,e.jsx)('div',{className:'veira-editor-canvas',style:{aspectRatio:format.width/format.height,'--canvas-ratio':format.width/format.height},children:(0,e.jsx)(E,{template,format,edit:{headline,quote,tape,slots,serif,layers,photoPositions,paperTexts,fill:true,moveLayer,onPick:choosePhoto,onSelectLayer:chooseLayer,selectedLayer:selected,selectedPhoto:tab==='photos'?photo:undefined}})}),(0,e.jsxs)('p',{className:'veira-editor-hint',children:[icon('touch_app'),template.artwork?'Orijinal görsel kesilmez. Eklediğin öğeleri sürükleyebilirsin.':'Fotoğrafa dokunarak kadrajını ayarla. Eklediğin öğeleri sürükle.']})]}),
   (0,e.jsxs)('div',{className:'veira-editor-panel',ref:panel,children:[
    (0,e.jsx)('nav',{'aria-label':'Pano araçları',className:'veira-editor-tabs',children:[['photos','Fotoğraflar','photo_library'],['words','Yazılar','text_fields'],['decorate','Süsle','auto_awesome']].filter(([id])=>!template.artwork||id==='decorate').map(([id,label,glyph])=>(0,e.jsxs)('button',{type:'button','aria-pressed':tab===id,onClick:()=>setTab(id),children:[icon(glyph),label]},id))}),
    tab==='photos'&&(0,e.jsxs)('section',{className:'veira-editor-tool',children:[
     (0,e.jsxs)('button',{type:'button',className:'veira-editor-add-photos',disabled:locked,onClick:()=>batch.current?.click(),children:[icon('add_photo_alternate'),busy?'Fotoğraflar hazırlanıyor…':'Fotoğraflarımı yerleştir']}),
     (0,e.jsx)('p',{children:'Birden fazla fotoğraf seçebilirsin. İlk '+count+' fotoğraf şablondaki alanlara sırayla yerleşir.'}),
     (0,e.jsx)('div',{className:'veira-editor-photo-list',children:slots.slice(0,count).map((source,index)=>(0,e.jsx)('button',{type:'button','aria-label':'Fotoğraf '+(index+1)+' seç','aria-pressed':photo===index,onClick:()=>setPhoto(index),children:(0,e.jsx)(CollagePhoto,{source,position:photoPositions[index]})},index))}),
     (0,e.jsxs)('div',{className:'veira-editor-photo-heading',children:[(0,e.jsx)('h3',{children:'Fotoğraf '+(photo+1)}),(0,e.jsx)('button',{type:'button',disabled:locked,onClick:()=>onPick(photo),children:'Fotoğrafı değiştir'})]}),
     ...[['y','Aşağı / yukarı',0,100,1],['x','Sola / sağa',0,100,1],['zoom','Yakınlaştır',1,2.5,.05]].map(([key,label,min,max,step])=>(0,e.jsxs)('label',{className:'veira-editor-slider',children:[label,(0,e.jsx)('input',{type:'range',min,max,step,value:position[key]??(key==='zoom'?1:50),onChange:event=>adjust(key,event.target.value)})]},key)),
     (0,e.jsx)('button',{type:'button',onClick:()=>setPhotoPositions(previous=>({...previous,[photo]:{x:50,y:50,zoom:1}})),children:'Kadrajı ortala'})
    ]}),
    tab==='words'&&(0,e.jsxs)('section',{className:'veira-editor-tool',children:[
     (0,e.jsx)('h3',{children:'Hayalinin başlığı ne olsun?'}),
     ...(template.layeredLife?layeredDesign(template).texts.map(item=>[item.label,item.key==='headline'?headline:item.key==='tape'?tape:item.key==='quote'?quote:paperTexts[item.key]??item.value,item.key==='headline'?onHeadline:item.key==='tape'?onTape:item.key==='quote'?onQuote:value=>setPaperTexts(previous=>({...previous,[item.key]:value})),item.key==='tagline'?2:3]):[['Başlık',headline,onHeadline,2],['Niyet cümlem',quote,onQuote,3],['Kâğıt notu',tape,onTape,2]]).map(([label,value,change,rows])=>(0,e.jsxs)('label',{className:'veira-editor-field',children:[label,(0,e.jsx)('textarea',{'aria-label':label,value,rows,maxLength:180,onChange:event=>change(event.target.value)})]},label)),
     (0,e.jsx)('p',{children:'İlham almak için bir niyet seç:'}),
     (0,e.jsx)('div',{className:'veira-editor-suggestions',children:['Hayal ettiğim hayatı adım adım kuruyorum.','Kendime ve hayallerime alan açıyorum.','Yeni yerler, yeni başlangıçlar.'].map(value=>(0,e.jsx)('button',{type:'button',onClick:()=>onQuote(value),children:value},value))}),
     (0,e.jsx)('button',{type:'button','aria-pressed':serif,onClick:()=>onSerif(!serif),children:serif?'Yazı stili: Klasik':'Yazı stili: Sade'})
    ]}),
    tab==='decorate'&&(0,e.jsxs)('section',{className:'veira-editor-tool',children:[
     (0,e.jsx)('h3',{children:'Panona küçük dokunuşlar'}),
     (0,e.jsxs)('label',{className:'veira-editor-field',children:['Eklemek istediğin yazı',(0,e.jsx)('input',{'aria-label':'Eklemek istediğin yazı',value:text,maxLength:80,placeholder:'Örn. Hayalimdeki yaşam',onChange:event=>setText(event.target.value)})]}),
     (0,e.jsx)('div',{className:'veira-editor-colors',role:'group','aria-label':'Süsleme rengi',children:layerStyles.map(item=>(0,e.jsx)('button',{type:'button','aria-label':item.label,'aria-pressed':color===item.color,style:{'--swatch':item.color},onClick:()=>setColor(item.color),children:item.label},item.color))}),
     (0,e.jsx)('div',{className:'veira-editor-layer-actions',children:[['washi','Washi ekle','label'],['label','Etiket ekle','sell'],['text','Yazı ekle','text_fields'],['quote','Niyet ekle','format_quote']].map(([kind,label,glyph])=>(0,e.jsxs)('button',{type:'button',disabled:locked||(kind!=='washi'&&!text.trim()),onClick:()=>add(kind),children:[icon(glyph),label]},kind))}),
     (0,e.jsx)('button',{type:'button',disabled:locked,onClick:()=>onPick(null),children:'Serbest fotoğraf ekle'}),
     layers.length>0&&(0,e.jsxs)('div',{className:'veira-editor-selection',children:[
      (0,e.jsx)('h3',{children:'Eklediklerin'}),
      (0,e.jsx)('div',{className:'veira-editor-layer-list',children:layers.map((item,index)=>(0,e.jsx)('button',{type:'button','aria-pressed':selected===item.id,onClick:()=>setSelected(item.id),children:(item.kind==='photo'?'Fotoğraf':item.text||'Washi bant')+' · '+(index+1)},item.id))}),
      selectedItem&&(0,e.jsxs)('div',{children:[
       selectedItem.kind!=='photo'&&(0,e.jsxs)('label',{className:'veira-editor-field',children:['Öğe yazısı',(0,e.jsx)('input',{'aria-label':'Öğe yazısı',value:selectedItem.text??'',maxLength:80,onChange:event=>changeLayer({text:event.target.value})})]}),
       (0,e.jsx)('p',{children:'Sürükle veya oklarla yerini değiştir.'}),
       (0,e.jsx)('div',{className:'veira-editor-nudge',children:[['west','Sola taşı',-3,0],['north','Yukarı taşı',0,-3],['south','Aşağı taşı',0,3],['east','Sağa taşı',3,0]].map(([glyph,label,dx,dy])=>(0,e.jsx)('button',{type:'button','aria-label':label,onClick:()=>{remember();moveLayer(selected,selectedItem.x+dx,selectedItem.y+dy)},children:icon(glyph)},label))}),
       (0,e.jsx)('button',{type:'button',className:'veira-editor-remove',onClick:()=>{remember();setLayers(previous=>previous.filter(item=>item.id!==selected));setSelected(null)},children:'Seçili öğeyi kaldır'})
      ]})
     ]}),
     (0,e.jsxs)('button',{type:'button',disabled:!history.length,onClick:()=>{const previous=history[history.length-1];setLayers(previous);setHistory(items=>items.slice(0,-1));setSelected(null)},children:[icon('undo'),'Öğe değişikliğini geri al']})
    ]})
   ]})
  ]}),
  (0,e.jsx)('footer',{className:'veira-editor-save-footer',children:(0,e.jsx)('button',{type:'button',disabled:locked,onClick:save,className:'veira-editor-save',children:saved?'Kaydedildi':'Panoyu kaydet'})})
 ]});
}

function LifeArtwork({template,edit,format}){
 const design=layeredDesign(template,format?format.width/format.height:.8),lifeTiles=design.tiles,lifePhotos=design.photos,lifeTexts=design.texts,lifeOverlay=design.overlay;
 const fit=layeredFit(template,format?.width??1199,format?.height??1312),width=format?.width??1199,height=format?.height??1312;
 return (0,e.jsx)("div",{className:"veira-life-board",style:{aspectRatio:width/height,background:design.background},children:(0,e.jsxs)("div",{className:"veira-life-stage",style:{left:fit.x/width*100+"%",top:fit.y/height*100+"%",width:fit.width/width*100+"%",height:fit.height/height*100+"%"},children:[
  ...lifeTiles.map((tile,index)=>(0,e.jsx)(edit?.onPick?"button":"div",{type:edit?.onPick?"button":undefined,className:"veira-life-photo"+(design.framed?" veira-life-framed":"")+(edit?.selectedPhoto===index?" veira-photo-selected":""),"aria-label":edit?.onPick?"Fotoğraf "+(index+1)+" seç":undefined,onClick:edit?.onPick?()=>edit.onPick(index):undefined,style:{"--frame-color":design.paper,left:tile.x+"%",top:tile.y+"%",width:tile.w+"%",height:tile.h+"%",transform:"translate(-50%,-50%) rotate("+(tile.angle??0)+"deg)"},children:(0,e.jsx)(CollagePhoto,{source:edit?.slots?.[index]??lifePhotos[index],position:edit?.photoPositions?.[index]})},index)),
  (0,e.jsx)("img",{className:"veira-life-overlay",src:lifeOverlay,alt:"",draggable:false}),
  ...(design.materials??[]).map((item,index)=>(0,e.jsx)("div",{className:"veira-life-material",style:{left:item.x+"%",top:item.y+"%",width:item.w+"%",height:item.h+"%",transform:"translate(-50%,-50%) rotate("+item.angle+"deg)"},children:(0,e.jsx)(CollagePhoto,{source:item.src})},"material-"+index)),
  ...lifeTexts.map(item=>{const value=item.key==="headline"?(edit?.headline??template.headline):item.key==="tape"?(edit?.tape??template.tape):item.key==="quote"?(edit?.quote??template.quote):edit?.paperTexts?.[item.key]??item.value;return (0,e.jsx)("span",{className:"veira-life-writing"+(item.serif?" veira-life-heading":""),style:{left:item.x+"%",top:item.y+"%",width:item.w+"%",height:item.h+"%",fontSize:design.fill?"min("+layeredTextSize(item,value)+"cqw, "+(item.h/Math.max(1,String(value??"").split("\n").length)/1.1)+"cqh)":layeredTextSize(item,value)+"cqw",color:item.color,fontWeight:item.serif&&template.dreamIndex===2?700:undefined,transform:"translate(-50%,-50%) rotate("+item.angle+"deg)"},children:item.bakedHeart&&value===item.value?value.replace(/♡/g,"").trim():value},item.key)})
 ]})});
}
