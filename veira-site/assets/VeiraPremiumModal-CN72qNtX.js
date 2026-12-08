import{r as runtime}from"./rolldown-runtime-Drvvfanw.js";
import{c as jsx,d as react}from"./vendor-react-Cyg13_s7.js";
import{isAndroidTest,premiumPlans,loadPremiumProducts,purchasePremium,restorePremium,refreshPremium}from"./premium-access.js";
const R=runtime(react(),1),e=jsx();
function VeiraPremiumModal({isOpen,onClose,onShowToast}) {
 const ref=R.useRef(null),[open,setOpen]=R.useState(false),[selected,setSelected]=R.useState(0),[products,setProducts]=R.useState([]),[busy,setBusy]=R.useState(false),[message,setMessage]=R.useState('');
 const close=()=>{setOpen(false);onClose?.();};
 R.useEffect(()=>{const fn=()=>{if(!isAndroidTest())setOpen(true);};window.addEventListener('veira:premium-open',fn);return()=>window.removeEventListener('veira:premium-open',fn);},[]);
 R.useEffect(()=>{if(isOpen&&!isAndroidTest())setOpen(true);},[isOpen]);
 R.useEffect(()=>{if(!open){ref.current?.close();return;}ref.current?.showModal();let live=true;setMessage('Planlar mağazadan yükleniyor…');setProducts([]);loadPremiumProducts().then(items=>{if(live){setProducts(items);setMessage(items.length?'':'Abonelikler henüz mağazada satışa açık değil.');}}).catch(error=>{if(live)setMessage(error.message||'Mağazaya bağlanılamadı. Tekrar deneyebilirsin.');});return()=>{live=false;};},[open]);
 const plan=premiumPlans[selected],product=products.find(p=>[p.productIdentifier,p.planIdentifier,p.identifier].includes(plan.id));
 const action=async restore=>{if(busy)return;setBusy(true);setMessage('');try{const active=restore?await restorePremium():await purchasePremium(plan,product);if(active){onShowToast?.('Premium erişimin açıldı.','check');close();}else setMessage(restore?'Bu mağaza hesabında etkin Premium aboneliği bulunamadı.':'Satın alma henüz doğrulanmadı. Bekleyen işlemi mağazadan kontrol et.');}catch(error){setMessage(/cancel|dismiss/i.test(error.message)?'Satın alma iptal edildi.':error.message||'İşlem tamamlanamadı. Tekrar dene.');}finally{setBusy(false);}};
 if(isAndroidTest())return null;
 const glyph=name=>(0,e.jsx)('span',{className:'material-symbols-outlined','aria-hidden':true,children:name});
 return(0,e.jsxs)('dialog',{ref,className:'veira-premium-dialog veira-premium-showcase',onCancel:close,onClose:()=>{if(open)close();},'aria-labelledby':'veira-premium-title',children:[
 (0,e.jsx)('button',{type:'button',className:'veira-premium-close',onClick:close,'aria-label':'Kapat',children:glyph('close')}),
 (0,e.jsxs)('div',{className:'veira-premium-art','aria-hidden':true,children:[(0,e.jsx)('img',{className:'veira-premium-collage',src:'/assets/hayalimdeki-yasam-original.png',alt:''}),(0,e.jsx)('img',{className:'veira-premium-seal',src:'/apple-touch-icon.png',alt:''}),(0,e.jsx)('span',{className:'veira-premium-wordmark',children:'Veira Premium'})]}),
 (0,e.jsx)('h2',{id:'veira-premium-title',children:'Hayallerine sınır koyma.'}),
 (0,e.jsx)('p',{className:'veira-premium-lead',children:'Sana ait bir pano. Kendine ayırdığın daha özel bir alan.'}),
 (0,e.jsx)('ul',{className:'veira-premium-benefits',children:[['collections','Tüm kolaj koleksiyonu','Katmanlı şablonlar, değiştirilebilir fotoğraflar ve kâğıt notları.'],['auto_awesome','Astro’da daha fazlası','Doğum haritası, elementler, gezegenler ve transitler.']].map(([icon,title,body])=>(0,e.jsxs)('li',{children:[glyph(icon),(0,e.jsxs)('div',{children:[(0,e.jsx)('strong',{children:title}),(0,e.jsx)('p',{children:body})]})]},title))}),
 (0,e.jsx)('div',{className:'veira-premium-plans',role:'group','aria-label':'Abonelik planı',children:premiumPlans.map((p,index)=>{const store=products.find(item=>[item.productIdentifier,item.planIdentifier,item.identifier].includes(p.id));return(0,e.jsxs)('button',{type:'button',onClick:()=>setSelected(index),'aria-pressed':selected===index,children:[(0,e.jsxs)('span',{className:'veira-premium-plan-name',children:[p.label,glyph(selected===index?'check_circle':'radio_button_unchecked')]}),(0,e.jsx)('strong',{className:'veira-premium-price',children:store?.priceString||p.price}),(0,e.jsx)('span',{className:'veira-premium-period',children:index===0?'Her ay yenilenir':'12 ay · Yıllık yenilenir'})]},p.id);})}),
 (0,e.jsx)('p',{className:'veira-premium-message',role:'status','aria-live':'polite',children:message}),
 (0,e.jsxs)('button',{type:'button',className:'veira-premium-purchase',disabled:busy||!product,onClick:()=>action(false),children:[busy?'İşlem sürüyor…':'Premium’a geç',glyph('arrow_forward')]}),
 (0,e.jsx)('p',{className:'veira-premium-free',children:'3 pano şablonu ve günlük burç yorumu her zaman ücretsiz.'}),
 (0,e.jsx)('p',{className:'veira-premium-terms',children:'Abonelik otomatik yenilenir. Ödeme mağaza hesabından alınır. Bir sonraki yenilemeyi mağaza hesap ayarlarından iptal edebilirsin. Kesin fiyat ve dönem satın alma ekranında gösterilir.'}),
 (0,e.jsx)('button',{type:'button',className:'veira-premium-restore',disabled:busy,onClick:()=>action(true),children:'Satın alımları geri yükle'}),
 (0,e.jsxs)('p',{className:'veira-premium-links',children:[(0,e.jsx)('a',{href:'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',target:'_blank',rel:'noopener',children:'Kullanım koşulları'}),(0,e.jsx)('a',{href:'https://veira.life/privacy',target:'_blank',rel:'noopener',children:'Gizlilik politikası'})]})]});
}
export{VeiraPremiumModal};
