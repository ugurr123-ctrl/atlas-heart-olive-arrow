import { registerPlugin } from './capacitor-core.js';
export const usesNativeAudio = () => window.Capacitor?.isNativePlatform?.() === true;
const audio = registerPlugin('NativeAudio');
const loaded = new Set();
let configured, queue = Promise.resolve(), currentTone, currentNature, active = false;
let frequency = 432, ambience = 'fire_rain', toneVolume = .85, natureVolume = .6;
const report = error => { console.warn('Veira native audio:', error?.message); window.dispatchEvent(new Event('veira:audio-error')); };
function serial(task) { const result = queue.catch(()=>{}).then(task); queue = result.catch(()=>{}); return result; }
function changed() { window.dispatchEvent(new Event('veira:audio-change')); }
export function backgroundEnabled() { return localStorage.getItem('veira_background_audio') !== 'false'; }
async function setup() {
 if (!configured) configured = (async()=>{
  await audio.configure({backgroundPlayback:backgroundEnabled(),showNotification:true,focus:true});
  await audio.addListener('playbackState',event=>{
   if (!event.reason?.startsWith('remote')) return;
   if (event.isPlaying) startNativeAudio(frequency).catch(report);
   else stopNativeAudio();
  });
  await audio.addListener('interrupt',event=>{if(event.interrupted)stopNativeAudio();});
 })().catch(error=>{configured=null;throw error});
 await configured;
}
async function preload(assetId,assetPath,volume,title) {
 if(loaded.has(assetId))return;
 await audio.preload({assetId,assetPath,volume,audioChannelNum:1,isUrl:false,notificationMetadata:{title,artist:'Veira',album:'Dinlenme sesleri'}});
 loaded.add(assetId);
}
async function stopAssets(deactivate=false) {
 // Keep the session active until both tracks have stopped.
 const assets=[currentNature,currentTone].filter(Boolean);
 for(const [index,assetId] of assets.entries()) await audio.stop({assetId,deactivateAudioSession:deactivate&&index===assets.length-1});
}
async function playMix() {
 await setup();await stopAssets();
 currentTone='veira-tone-'+frequency;currentNature='veira-nature-'+ambience;
 const paths={fire_rain:'rain_and_fire',rain:'rain',fireplace:'fireplace',waves:'lake_waves'};
 await preload(currentTone,'audio/tone-'+frequency+'.wav',toneVolume,frequency+' Hz');
 await preload(currentNature,'audio/'+paths[ambience]+'.mp3',natureVolume,'Veira · Dinlenme sesleri');
 try {
  await audio.setVolume({assetId:currentTone,volume:toneVolume});
  await audio.setVolume({assetId:currentNature,volume:natureVolume});
  await audio.configure({background:true,backgroundPlayback:backgroundEnabled(),showNotification:true,focus:true});
  await audio.loop({assetId:currentNature});await audio.loop({assetId:currentTone});
  active=true;changed();
 } catch(error) {await stopAssets(true).catch(()=>{});active=false;changed();throw error;}
}
export function nativeIsPlaying(){return active;}
export function startNativeAudio(hz){frequency=hz;return serial(playMix);}
export function stopNativeAudio(){active=false;changed();return serial(async()=>{await stopAssets(true);active=false;changed()}).catch(report);}
export function setNativeFrequency(hz){frequency=hz;if(active)return serial(playMix).catch(report);}
export function setNativeAmbience(value){ambience=value;return serial(playMix);}
export function setNativeVolume(value,nature=false){if(nature)natureVolume=value;else toneVolume=value;return serial(async()=>{const assetId=nature?currentNature:currentTone;if(assetId&&loaded.has(assetId))await audio.setVolume({assetId,volume:value})}).catch(report);}
export async function setBackgroundEnabled(enabled){localStorage.setItem('veira_background_audio',String(enabled));if(usesNativeAudio()){await setup();await audio.configure({backgroundPlayback:enabled,showNotification:true,focus:true});}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!backgroundEnabled()){if(usesNativeAudio())stopNativeAudio();window.dispatchEvent(new Event('veira:audio-pause'));}});
