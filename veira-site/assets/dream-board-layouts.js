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
export const dreamDesigns=names.map((name,index)=>{
 const [background,paper,ink,accent]=palettes[index],[w,h]=atlasSizes[index];
 const photos=Array.from({length:16},(_,n)=>'/assets/dream-boards/photos-'+(index+1)+'.png#crop='+[Math.round(n%4*w/4),Math.round(Math.floor(n/4)*h/4),Math.round(w/4),Math.round(h/4)].join(','));
 const texts=notesFor(index).map((note,n)=>{const box=paperSources[index][n];if(index===0&&n===4)return note;return {...note,x:box[0]+box[2]/2-(box[5]?box[2]*.06:0),y:box[1]+box[3]/2,w:box[2]*(box[5]? .70:.86),h:box[3]*.8,angle:box[4]||note.angle,bakedHeart:box[5]===true};});
 // The complete approved material PNG is required. Fragment-only crops omitted film frames, foliage and hearts.
 const d={index,name,background,paper,ink,accent,ratio:.8,tiles:referenceTiles(index),texts,photos,fill:true,framed:false,overlay:'/assets/dream-boards/reference-overlay-'+(index+1)+'.png',materials:[]};
 // The natural panel has one additional editable note, beyond the five papers in its material sheet.
 if(index===0)d.materials=materialLayers(index,notesFor(index)).filter((_,n)=>n===4);
 return d;
});
export function dreamDesign(template){return dreamDesigns.find(d=>d.index===template.dreamIndex);}
export function dreamTemplates(base){return dreamDesigns.map(d=>({...base,id:'dream-layered-'+(d.index+1),num:'#0',name:d.name,desc:'16 fotoğraf · '+d.texts.length+' değiştirilebilir not',badge:'Katmanlı kolaj',layout:'collage',layeredLife:true,dreamIndex:d.index,paper:d.background,ink:d.ink,headline:d.texts[0].value,tape:d.texts[1]?.value??'',quote:d.texts[2]?.value??'',imgs:d.photos,thumbnails:d.photos}));}
