import { registerPlugin } from './capacitor-core.js';
let plugin;

export function nativeNotifications() {
  const capacitor = window.Capacitor;
  if (typeof capacitor?.isNativePlatform !== "function" || !capacitor.isNativePlatform()) return;
  return plugin ??= registerPlugin("LocalNotifications");
}

export async function updateReminder(plugin, id, enabled, time) {
  if (!enabled) { await plugin.cancel({ notifications: [{ id }] }); return; }
  const [hour, minute] = time.split(":").map(Number);
  if (!Number.isInteger(hour)||!Number.isInteger(minute)||hour<0||hour>23||minute<0||minute>59) throw new Error("Geçersiz bildirim saati");
  if(window.Capacitor?.getPlatform?.()==="android") await plugin.createChannel({id:"veira-reminders",name:"Veira hatırlatmaları",importance:4,visibility:1});
  const body = id === 8101 ? "Günün niyetine bir göz at." : "Gününü değerlendirmek için kendine bir dakika ayır.";
  await plugin.schedule({ notifications: [{ id, title: "Veira", body, channelId:"veira-reminders", schedule: { on: { hour, minute }, repeats: true, allowWhileIdle:true } }] });
}

export async function testReminder(plugin) {
  await plugin.schedule({ notifications: [{ id: 8103, title: "Veira", body: "Bildirimler çalışıyor.", schedule: { at: new Date(Date.now() + 3000) } }] });
}

// Existing user choices are restored without showing a permission prompt at launch.
export async function restoreReminders() {
 const plugin=nativeNotifications();if(!plugin)return;
 const {display}=await plugin.checkPermissions();if(display!=="granted")return;
 const {notifications}=await plugin.getPending();
 for(const [id,key,fallback] of [[8101,"daily","08:30"],[8102,"evening","21:00"]]){
  const enabled=localStorage.getItem("veira_"+key+"_notif_enabled");
  if(enabled==="true"&&!notifications.some(item=>item.id===id))await updateReminder(plugin,id,true,localStorage.getItem("veira_"+key+"_notif_time")||fallback);
  else if(enabled==="false"&&notifications.some(item=>item.id===id))await updateReminder(plugin,id,false,fallback);
 }
}
if(typeof window!=="undefined"){
 restoreReminders().catch(()=>{});
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)restoreReminders().catch(()=>{});});
}
