const section=document.querySelector('#phone-app');
const install=document.querySelector('#install-fitpadi');
const help=document.querySelector('#installation-help');
const status=document.querySelector('#offline-status');
let installPrompt;
window.addEventListener('beforeinstallprompt',ev=>{
 ev.preventDefault();installPrompt=ev;install.hidden=false;
});
window.addEventListener('appinstalled',()=>{installPrompt=null;install.hidden=true;help.open=false});
install.addEventListener('click',async()=>{
 if(!installPrompt)return;
 const prompt=installPrompt;installPrompt=null;install.hidden=true;
 try{await prompt.prompt()}catch{help.open=true}
});
const installed=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if(installed)help.hidden=true;
section.hidden=false;
if('serviceWorker' in navigator&&window.isSecureContext){
 status.textContent='Getting FitPadi ready to work offline…';
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{
  status.textContent='Ready for offline use on this device.';
 }).catch(()=>{status.textContent='Offline setup didn’t finish. Keep this tab online and reload to try again.'});
}else{
 status.textContent='Offline use needs a secure website or localhost.';
}
