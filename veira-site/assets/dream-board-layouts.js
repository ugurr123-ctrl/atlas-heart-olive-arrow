import {materialLayers,paperSources} from './dream-paper-pieces.js';
import {referenceTiles} from './dream-reference-geometry.js';
// The approved nine directions reconstructed as independent photo and writing layers.
// Source atlases contain photographs only: paper, frames, tape and words live above them.
import atlasSizes from './dream-atlas-sizes.js';
const names=['Doğal ve Katmanlı','Pembe Günlük','Dergi Kupürleri','Mavi Rotalar','Sakin ve Yeşil','Anı Defteri','Renkli Cesaret','Siyah Beyaz Hayaller','Gece ve Yeni Başlangıçlar'];
const palettes=[['#e6dfcc','#f8efdb','#48442c','#b7ac7d'],['#e8cfd0','#f9e7e2','#643942','#c99ba8'],['#ddd9d0','#f5f0e5','#24211f','#d33335'],['#c8d4dc','#f4e9d3','#283d52','#6693ae'],['#d1d5bb','#f3ecd5','#3b4630','#9baa76'],['#bda382','#f3e4cb','#4c392b','#b98b56'],['#f0ce66','#fff0af','#3e341e','#448fbd'],['#d6d3ca','#f4efe4','#292927','#b6afa1'],['#252c45','#f0e5d7','#33304b','#b5a4bd']];
const noteSpecs=[
 [[51,17,24,10,-5,'kendime\ninanıyorum ♡'],[35,51,20,9,5,'denge'],[61,58,19,10,-4,'küçük\nadımlar'],[16,77,27,10,-5,'iyi\nhissediyorum ♡'],[88,80,22,10,5,'keşfet'],[65,95,28,8,-5,'birlikte ♡']],
 [[24,24,43,9,-6,'kendime inanıyorum ♡'],[23,57,28,8,-7,'cesaret ♡'],[89,65,20,8,5,'denge'],[81,91,28,9,-8,'keşfet ♡'],[49,95,13,8,7,'♡'],[87,51,16,12,6,'yeni\nanılar']],
 [[46,5,26,8,-3,'cesaret'],[82,17,24,8,-8,'keşfet'],[18,47,25,8,-7,'birlikte'],[85,45,28,10,5,'denge'],[77,63,33,11,-5,'iyi\nhissediyorum'],[41,89,25,12,-5,'küçük\nadımlar']],
 [[44,8,29,9,-7,'yola çık ♡'],[37,65,23,9,6,'yeni rotalar'],[63,78,32,9,-7,'yeni anılar ♡'],[15,96,25,8,3,'birlikte'],[84,96,25,8,-5,'keşfet ♡'],[17,48,23,8,-3,'özgürüm']],
 [[80,5,29,8,4,'denge ♡'],[34,25,28,10,-6,'iyi\nhissediyorum ♡'],[53,73,24,12,-4,'küçük\nadımlar'],[83,95,30,9,-8,'keşfet ♡'],[19,91,25,9,5,'yavaşla'],[71,49,22,9,3,'kök sal']],
 [[9,5,18,7,-9,'12.06 ♡'],[22,45,29,8,-8,'birlikte ♡'],[57,32,28,12,5,'iyi\nhissediyorum'],[60,57,25,8,-8,'cesaret ♡'],[46,69,26,12,5,'küçük\nadımlar'],[62,84,26,8,-7,'güzel anılar ♡']],
 [[47,16,24,9,-8,'cesaret'],[40,39,23,9,-6,'keşfet'],[32,59,33,12,-8,'kendime\ninanıyorum ♡'],[73,77,26,11,5,'yeni\nanılar ♡'],[64,93,27,9,-6,'denge ♡'],[13,95,17,8,2,'güneş']],
 [[44,23,31,11,-6,'kendime\ninanıyorum ♡'],[68,44,24,11,5,'küçük\nadımlar'],[38,56,28,10,-5,'iyi\nhissediyorum'],[73,68,24,9,-7,'keşfet ♡'],[42,94,30,10,-6,'birlikte ♡'],[17,77,24,9,5,'üretmeye devam']],
 [[34,13,36,9,-6,'bir adım daha ♡'],[91,42,24,9,6,'denge ♡'],[35,62,33,12,-8,'hayallerime\ndoğru ♡'],[87,76,26,10,-6,'keşfet ♡'],[61,94,38,11,-5,'iyi hissediyorum ♡'],[15,91,25,8,4,'yeniden başla']]
];
// Keep only the written notes present in the approved panel; the remaining marks are decoration.
noteSpecs[1]=noteSpecs[1].slice(0,4);
noteSpecs[3]=[noteSpecs[3][0],noteSpecs[3][2]];
noteSpecs[4]=noteSpecs[4].slice(0,4);
noteSpecs[5][5][5]='24.08 ♡';
noteSpecs[6]=noteSpecs[6].slice(0,5);
noteSpecs[7]=noteSpecs[7].slice(0,5);
noteSpecs[8]=noteSpecs[8].slice(0,5);
function notesFor(index){return noteSpecs[index].map(([x,y,w,h,angle,value],n)=>({key:['headline','tape','quote','note3','note4','note5'][n],label:['Üst not','İkinci not','Üçüncü not','Dördüncü not','Beşinci not','Alt not'][n],value,x:Math.max(w/2+2,Math.min(98-w/2,x)),y:Math.max(h/2+1,Math.min(99-h/2,y)),w,h,angle,size:index===2?4.3:3.9,serif:index===2,color:palettes[index][2]}));}
function rippedRect(x,y,w,h,seed){const points=[];const steps=16;for(let k=0;k<=steps;k++)points.push([x+w*k/steps,y+(k%3===0?2:0)+(k*seed%5)]);for(let k=steps;k>=0;k--)points.push([x+w*k/steps,y+h-(k%3===1?2:0)-(k*(seed+1)%5)]);return points.map(p=>p.join(',')).join(' ');}
function overlayFor(d,ratio=.8){const height=1000/ratio,unit=height/100;const shapes=[];const color=d.paper;for(const [i,tile] of d.tiles.entries()){
 const x=tile.x*10,y=tile.y*unit,w=tile.w*10,h=tile.h*unit;
 // Real frame geometry stays above each replaceable photograph.
 if([1,3,6,9,12,15].includes(i))shapes.push(`<rect x="${x-w*.17}" y="${y-h/2-4}" width="${w*.34}" height="14" fill="${d.accent}" opacity=".72" transform="rotate(${i%2?7:-9} ${x} ${y-h/2})"/>`);
 }
 if(!d.materials?.length)d.texts.forEach((note,i)=>{const w=note.w*10+20,h=note.h*unit+8,x=note.x*10,y=note.y*unit;const fill=d.index===6&&i%2===0?'#f7d567':d.index===1&&i%2?'#e9bdc5':color;shapes.push(`<g transform="translate(${x} ${y}) rotate(${note.angle})"><polygon points="${rippedRect(-w/2,-h/2,w,h,i+3)}" fill="#302820" opacity=".12" transform="translate(0 4)"/><polygon points="${rippedRect(-w/2,-h/2,w,h,i+3)}" fill="${fill}"/><path d="M ${-w/2+5} ${-h/2+4} L ${w/2-4} ${-h/2+3}" stroke="#fff" opacity=".5" stroke-width="2"/></g>`);});
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="${height}" viewBox="0 0 1000 ${height}" preserveAspectRatio="none">${shapes.join('')}</svg>`);
}
export const dreamDesigns=names.map((name,index)=>{const [background,paper,ink,accent]=palettes[index];const [w,h]=atlasSizes[index];const photos=Array.from({length:16},(_,n)=>'/assets/dream-boards/photos-'+(index+1)+'.png#crop='+[Math.round(n%4*w/4),Math.round(Math.floor(n/4)*h/4),Math.round(w/4),Math.round(h/4)].join(','));const d={index,name,background,paper,ink,accent,ratio:.8,tiles:referenceTiles(index),texts:notesFor(index),photos,fill:true,framed:[1,5,7].includes(index)};d.materials=materialLayers(index,d.texts);d.texts.forEach((note,n)=>note.bakedHeart=paperSources[index]?.[n]?.[5]===true);d.overlay=overlayFor(d);return d;});
const overlays=new Map();
export function dreamDesign(template,ratio){const d=dreamDesigns.find(d=>d.index===template.dreamIndex);if(!d||!ratio)return d;const key=d.index+':'+ratio;if(!overlays.has(key)){const adapted={...d};if(ratio>1.4){const rows=[[16,18,16,17,18,15],[21,18,23,20,18],[18,22,19,22,19]];adapted.tiles=rows.flatMap((widths,row)=>{let left=0;return widths.map((width,n)=>{const tile={x:left+width/2,y:row*33.3+16.7,w:width+1,h:34,angle:((n+d.index)%3-1)*.6};left+=width;return tile;});});}adapted.overlay=ratio>1.4?overlayFor(adapted,ratio):d.overlay;overlays.set(key,adapted);};return overlays.get(key);}
export function dreamTemplates(base){return dreamDesigns.map(d=>({...base,id:'dream-layered-'+(d.index+1),num:'#0',name:d.name,desc:'16 fotoğraf · '+d.texts.length+' değiştirilebilir not',badge:'Katmanlı kolaj',layout:'collage',layeredLife:true,dreamIndex:d.index,paper:d.background,ink:d.ink,headline:d.texts[0].value,tape:d.texts[1]?.value??'',quote:d.texts[2]?.value??'',imgs:d.photos,thumbnails:d.photos}));}
