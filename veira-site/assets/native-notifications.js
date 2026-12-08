import { registerPlugin } from './capacitor-core.js';
let plugin;

export function nativeNotifications() {
  const capacitor = window.Capacitor;
  if (typeof capacitor?.isNativePlatform !== "function" || !capacitor.isNativePlatform()) return;
  return plugin ??= registerPlugin("LocalNotifications");
}


const signs=['Koç','Boğa','İkizler','Yengeç','Aslan','Başak','Terazi','Akrep','Yay','Oğlak','Kova','Balık'];
const intentions=['Bugün kendine küçük bir alan aç.','Hayal panona seni heyecanlandıran bir ayrıntı ekle.','Bugünün niyetini seç; tek bir küçük adımla başla.','Kendine iyi gelen bir şeye zaman ayır.','Güzel bir fikrini kaybetmeden not al.','Hayaline yaklaşmak için bugün ne yapabilirsin?','Yeni haftaya taşımak istediğin niyeti düşün.'];
const evening=['Bugün sana iyi gelen bir anı hatırla.','Yarın için tek bir küçük niyet belirle.','Hayal panona yeniden bak; seni ne heyecanlandırıyor?','Ekrana ara verip sakin bir nefes al.','Kendin için yaptığın küçük bir şeyi fark et.','Dinlenmeye alan aç; dilersen sakin seslere eşlik et.','Haftanın güzel bir anını kendine hatırlat.'];
function signName(){try{const name=JSON.parse(localStorage.getItem('veira_user_birth_chart')||'null')?.sun?.sign;return signs.includes(name)?name:'';}catch{return '';}}
function reminderIds(id){return Array.from({length:7},(_,index)=>(id===8101?8201:8301)+index);}
function signature(time){return 'weekly-v2|'+time+'|'+signName()+'|'+Intl.DateTimeFormat().resolvedOptions().timeZone;}
export function reminderMessages(id){const sign=signName();return (id===8101?intentions:evening).map(body=>({title:id===8101?(sign?sign+' · Günlük burç & niyet':'Veira · Günün niyeti'):'Veira · Kendine bir mola',body:id===8101&&sign?'Günlük burç yorumuna göz at. '+body:body}));}
export async function updateReminder(plugin,id,enabled,time){
 if(![8101,8102].includes(id))throw new Error('Bilinmeyen hatırlatma');
 const ids=reminderIds(id),key='veira_reminder_signature_'+id;
 if(!enabled){await plugin.cancel({notifications:[id,...ids].map(id=>({id}))});localStorage.removeItem(key);return;}
 if(!/^\d{2}:\d{2}$/.test(String(time)))throw new Error('Geçersiz bildirim saati');
 const [hour,minute]=String(time).split(':').map(Number);
 if(!Number.isInteger(hour)||!Number.isInteger(minute)||hour<0||hour>23||minute<0||minute>59)throw new Error('Geçersiz bildirim saati');
 if(window.Capacitor?.getPlatform?.()==='android')await plugin.createChannel({id:'veira-reminders',name:'Veira hatırlatmaları',importance:4,visibility:1});
 const messages=reminderMessages(id),fingerprint=signature(time);
 await plugin.schedule({notifications:ids.map((id,index)=>({id,...messages[index],channelId:'veira-reminders',extra:{screen:id<8300?'astro':'cosmos'},schedule:{on:{weekday:index+1,hour,minute,second:0},repeats:true,allowWhileIdle:true}}))});
 await plugin.cancel({notifications:[{id}]});localStorage.setItem(key,fingerprint);
}
export async function testReminder(plugin){if(window.Capacitor?.getPlatform?.()==='android')await plugin.createChannel({id:'veira-reminders',name:'Veira hatırlatmaları',importance:4,visibility:1});await plugin.schedule({notifications:[{id:8103,title:'Veira',body:'Bildirimler açık. Günlük burç ve niyet hatırlatmaların seçtiğin saatte gelecek.',channelId:'veira-reminders',schedule:{at:new Date(Date.now()+3000)}}]});}
let restoring;
export function restoreReminders(){if(restoring)return restoring;restoring=restore().finally(()=>{restoring=null});return restoring;}
async function restore(){const plugin=nativeNotifications();if(!plugin)return;const {display}=await plugin.checkPermissions();if(display!=='granted')return;
 const {notifications}=await plugin.getPending();
 for(const [id,key,fallback] of [[8101,'daily','08:30'],[8102,'evening','21:30']]){const enabled=localStorage.getItem('veira_'+key+'_notif_enabled'),time=localStorage.getItem('veira_'+key+'_notif_time')||fallback,ids=reminderIds(id);
 if(enabled==='true'&&(ids.some(id=>!notifications.some(item=>item.id===id))||localStorage.getItem('veira_reminder_signature_'+id)!==signature(time)))await updateReminder(plugin,id,true,time);
 else if(enabled!=='true'&&notifications.some(item=>[id,...ids].includes(item.id)))await updateReminder(plugin,id,false,time);}
}
if(typeof window!=='undefined'){restoreReminders().catch(()=>{});document.addEventListener('visibilitychange',()=>{if(!document.hidden)restoreReminders().catch(()=>{});});window.addEventListener('veira:birth-chart-updated',()=>restoreReminders().catch(()=>{}));}

if(typeof window!=='undefined'){const tapPlugin=nativeNotifications();if(tapPlugin)tapPlugin.addListener('localNotificationActionPerformed',({notification})=>{const target=notification?.extra?.screen==='astro'?'astro':'bugun';try{sessionStorage.setItem('veira_notification_target',target)}catch{}window.dispatchEvent(new CustomEvent('veira:notification-open',{detail:target}));}).catch(()=>{});}
