import {dreamDesign} from './dream-board-layouts.js';
export const lifeRatio=1199/1312;
export const lifeOverlay='/assets/life-paper-overlay.png';
const image='/assets/hayalimdeki-yasam-original.png';
// Clean photographic regions from the approved artwork. Crops remain replaceable slots.
export const lifePhotos=[
 [0,0,300,255],[520,0,410,330],[980,130,190,270],[0,300,225,290],
 [0,675,345,285],[385,748,340,215],[800,740,360,190],[0,1010,280,285],
 [355,1020,250,270],[860,1030,330,270]
].map(region=>image+'#crop='+region.join(','));
export const lifeTiles=[
 {x:20,y:15,w:40,h:30},{x:66,y:15,w:62,h:30},
 {x:89,y:19.5,w:24,h:30},{x:15.5,y:35,w:31,h:29},
 {x:15.5,y:62,w:31,h:28},{x:47,y:63,w:34,h:30},
 {x:81,y:62,w:38,h:29},{x:14,y:88,w:28,h:26},
 {x:44,y:88,w:33,h:26},{x:83,y:86,w:34,h:29}
];
export const lifeTexts=[
 {key:'headline',label:'Başlık',value:'HAYALİMDEKİ\nYAŞAM',x:50,y:38.5,w:50,h:17,size:7,serif:true,angle:0},
 {key:'tape',label:'Sol üst not',value:'Kendime\nalan\naçıyorum',x:35,y:13,w:15,h:13,size:3.5,angle:-7},
 {key:'quote',label:'Sağdaki niyet',value:'Yeni yerler,\nyeni\nbaşlangıçlar',x:89.5,y:43.5,w:18,h:14,size:3.6,angle:-8},
 {key:'tagline',label:'Orta şerit yazısı',value:'Ev · Yolculuk · Denge · Üretmek',x:48,y:53,w:32,h:5,size:2.6,angle:-4},
 {key:'memory',label:'Sol alt not',value:'Güzel anılar\nbiriktiriyorum',x:16,y:87,w:15,h:13,size:3,angle:18},
 {key:'wish',label:'Alt kâğıt notu',value:'Küçük adımlar,\nbüyük\nhayaller',x:63,y:83,w:18,h:14,size:3.4,angle:-9}
];
export function lifeFit(width,height){const ratio=width/height;const w=ratio>lifeRatio?height*lifeRatio:width;const h=w/lifeRatio;return {x:(width-w)/2,y:(height-h)/2,width:w,height:h};}

export function layeredDesign(template,ratio){return dreamDesign(template,ratio)??{photos:lifePhotos,tiles:lifeTiles,texts:lifeTexts,overlay:lifeOverlay,background:'#f6e8cc',fill:true};}
export function layeredFit(template,width,height){return {x:0,y:0,width,height};}

export function layeredTextSize(item,value){const longest=Math.max(1,...String(value??" ").split(/\s+/).map(word=>Array.from(word).length));return Math.min(item.size,item.w/(longest*(item.serif?.66:.58)));}
