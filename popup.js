const SECTIONS={
"Outside":["Body has no cracks or bent corners","Hinges are firm, lid opens and closes smoothly","All screws are present","Rubber feet and bottom cover are intact"],
"Screen":["No dead pixels or yellow patches on white and black screens","Brightness changes correctly","No flicker when the screen is moved","Webcam and microphone work"],
"Keyboard and pointer":["Every key types correctly","Touchpad and click buttons work","Backlight works (if fitted)","Fingerprint reader works (if fitted)"],
"Power":["Charger fits tightly and charges the laptop","Battery report checked (powercfg /batteryreport)","Battery lasts a reasonable time on a short test"],
"Inside (Windows)":["Specs match the listing: CPU, RAM, SSD (Task Manager, This PC)","Storage health is good (check SMART in CrystalDiskInfo)","BIOS has no password or company lock","Windows is activated","No overheating or loud fan after 10 minutes of use"],
"Ports":["USB ports, HDMI, headphone jack and card reader work","WiFi and Bluetooth connect","Charging port is not loose"],
"Before you pay":["Ask what warranty is given and what it covers, in writing","Get the seller's shop address and phone number","Check the serial number on the sticker matches the BIOS"]};
const list=document.getElementById('list'),count=document.getElementById('count');
const store=(chrome&&chrome.storage&&chrome.storage.local)||(typeof browser!=='undefined'&&browser.storage.local);
let state={};
function render(){list.innerHTML='';let n=0,t=0;
for(const [s,items] of Object.entries(SECTIONS)){const h=document.createElement('div');h.className='sec';h.textContent=s;list.appendChild(h);
items.forEach(i=>{t++;const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.checked=!!state[i];if(c.checked)n++;
c.onchange=()=>{state[i]=c.checked;store.set({state});render()};l.append(c,' '+i);list.appendChild(l)})}
count.textContent=n+' of '+t+' checked'}
store.get('state',r=>{state=(r&&r.state)||{};render()});
document.getElementById('reset').onclick=()=>{state={};store.set({state});render()};
document.getElementById('f').onsubmit=e=>{e.preventDefault();const q=document.getElementById('q').value.trim();
window.open('https://luqman.com.pk/?s='+encodeURIComponent(q)+'&post_type=product','_blank','noopener')};
