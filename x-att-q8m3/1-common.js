const SB='https://yjpbrbkzfbjzostumifs.supabase.co',KEY='sb_publishable_y9fKab3M9yu7syodWUziLA_qSSi9jOj';
async function rpc(n,b){const r=await fetch(SB+'/rest/v1/rpc/'+n,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw new Error('x');return r.json()}
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function dname(d){return DAYS[new Date(d+'T12:00:00Z').getUTCDay()]}
function t12(t){if(!t)return'';let[h,m]=t.split(':').map(Number);const s=h>=12?'م':'ص';h=h%12||12;return h+':'+String(m).padStart(2,'0')+' '+s}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function cairoNow(){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).reduce((a,x)=>(a[x.type]=x.value,a),{});return{date:p.year+'-'+p.month+'-'+p.day,time:(p.hour==='24'?'00':p.hour)+':'+p.minute}}
