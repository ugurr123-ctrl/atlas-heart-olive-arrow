// Isolated material fragments, not flattened boards: each paper can sit at the traced reference position.
// Crops use normalized bounds within the generated transparent material atlas.
import materialSizes from './dream-material-sizes.js';
export const paperSources=[
 [[36,13,26,12,0,true],[25,48,22,10,0,false],[50,52,22,11,0,false],[0,68,33,12,0,true],[50,52,22,11,0,false],[51,89,30,11,0,true]],
 [[0,17,49,12,0,true],[13,51,25,11,0,true],[79,60,21,11,0,false],[59,84,28,11,0,false]],
 [[27,3,29,9,-3,false],[61,14,25,11,-7,false],[3,43,28,11,-7,false],[77,26,23,11,6,false],[66,40,29,9,5,false],[23,83,24,12,-5,false]],
 [[27,3,32,12,-7,true],[48,68,26,10,-6,true]],
 [[59,1,24,10,-5,true],[10,21,29,10,-5,true],[33,59,24,10,-2,false],[65,85,28,11,-9,true]],
 [[1,1,22,9,-8,false],[0,39,34,7,-7,false],[46,24,24,12,4,false],[47,52,23,8,-7,false],[34,59,23,13,3,false],[50,75,23,10,-7,false]],
 [[39,13,22,10,-7,false],[30,34,20,10,-7,true],[24,53,32,14,-8,true],[60,72,23,11,-3,true],[46,88,31,11,-2,true]],
 [[28,18,28,10,-7,true],[58,37,17,10,-3,false],[20,54,19,8,-4,false],[57,61,22,8,-6,true],[26,88,27,10,-6,true]],
 [[21,8,33,11,-8,true],[78,37,22,9,-3,true],[22,58,30,13,-8,false],[71,65,28,9,-4,true],[43,87,31,12,-2,true]]
];
export const materialStickers=[
 [[0,0,22,12,6,5,14,9,-5],[36,81,15,18,47,92,13,16,4]],
 [[0,0,17,26,6,11,13,23,0],[0,86,22,14,10,95,18,12,0]],
 [[81,94,19,6,88,97,23,6,0],[70,26,8,11,27,96,8,10,0]],
 [[34,59,28,14,48,67,24,12,0],[27,87,14,12,27,95,13,12,0],[57,92,20,5,19,96,22,5,0],[0,22,44,31,22,39.5,44,31,0]],
 [[0,75,38,25,17,89,33,25,0]],
 [[46,1,52,4,72,2,54,4,-1],[46,21,25,4,57,22,26,4,-1]],
 [[17,69,20,17,26,80,21,18,0],[0,86,25,14,13,95,22,13,0],[71,29,17,10,76,34,24,9,0],[85,0,15,9,90,5,17,9,0],[0,49,18,18,8,68,14,18,0]],
 [[0,74,17,26,9,85,17,27,0]],
 [[3,1,23,17,11,9,20,14,0]]
];
export function materialLayers(index,texts){
 const url='/assets/dream-boards/reference-overlay-'+(index+1)+'.png';
 const [width,height]=materialSizes[index];
 const src=box=>url+'#crop='+[Math.round(box[0]*width/100),Math.round(box[1]*height/100),Math.round(box[2]*width/100),Math.round(box[3]*height/100)].join(',');
 return [...(paperSources[index]??[]).map((box,i)=>{const note=texts[i];return {src:src(box),x:note.x,y:note.y,w:note.w+4,h:note.h+3,angle:note.angle-box[4],paper:true};}),...(materialStickers[index]??[]).map(box=>({src:src(box),x:box[4],y:box[5],w:box[6],h:box[7],angle:box[8]}))];
}
