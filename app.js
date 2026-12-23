const paths={mail:'M2 5H22V19H2Z M2 6L12 13 22 6',grid:'M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z',search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',user:'M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8M4 21Q4 14 12 14T20 21Z',route:'M3 6H21L17 2M21 6L17 10M21 18H3L7 14M3 18L7 22',reply:'M10 4L2 11L10 18V13Q18 13 22 20Q22 8 10 8Z',all:'M7 5L1 11L7 17M14 5L8 11L14 17V13Q20 13 23 19Q23 9 14 9Z',forward:'M14 4L22 11L14 18V13Q6 13 2 20Q2 8 14 8Z',note:'M4 3H20V15L14 21H4Z M14 21V15H20M8 8H16M8 12H12',left:'M15 6L9 12L15 18',right:'M9 6L15 12L9 18',close:'M5 5L19 19M19 5L5 19',refresh:'M21 10A9 9 0 1 0 20 17M21 4V10H15',shield:'M12 2L21 6Q21 18 12 22Q3 18 3 6Z M12 8V13M12 16V16.2',book:'M2 4Q8 3 12 6Q16 3 22 4V20Q16 19 12 22Q8 19 2 20Z M12 6V22',save:'M3 3H17L21 7V21H3Z M7 3V9H16V3M7 21V14H17V21',edit:'M3 21L5 15L17 3L21 7L9 19Z M14 6L18 10',history:'M3 11A9 9 0 1 1 5 18M3 5V11H9M12 7V12L16 14',list:'M4 5H20V20H4Z M8 3V7M16 3V7M8 11H16M8 15H13',more:'M12 5h.1M12 12h.1M12 19h.1',plus:'M12 4V20M4 12H20'}
const $=id=>document.getElementById(id),esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),icon=k=>k?'<svg viewBox="0 0 24 24" aria-hidden=true><path d="'+paths[k]+'" '+(k=='more'?'style="stroke-width:4"':'')+'/></svg>':'',btn=(k,t,a,c='',label='')=>'<button class="'+c+'" title="'+t+'" aria-label="'+t+'" onclick="'+a+'">'+icon(k)+label+'</button>',act=(t,a,k='',c='line')=>btn(k,t,a,c,t),field=(l,v)=>'<label>'+l+'</label><div class=value>'+v+'</div>',inp=(id,v='',hint='')=>'<input id="'+id+'" value="'+esc(v)+'" placeholder="'+hint+'">',opts=(arr,v)=>arr.map(a=>'<option '+(v==a?'selected':'')+'>'+esc(a)+'</option>').join(''),select=(key,arr)=>'<select aria-label="'+key+'" onchange="update(\''+key+'\',this.value)">'+opts(arr,d[key])+'</select>'
let db=JSON.parse(localStorage.getItem('practice-v3')||'{}'),i=db.current||0,r,d,tab=0,timer
function save(){db.current=i;localStorage.setItem('practice-v3',JSON.stringify(db))}
function update(k,v){d[k]=v;save()}
function toast(msg){$('toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2600)}
function pop(t,html){$('modal').innerHTML='<div class=bar><h2 class=grow>'+esc(t)+'</h2>'+btn('close','Close','closePop()')+'</div><div class=pad>'+html+'<div id=err role=alert class=warn></div></div>';if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0}
function closePop(){$('modal').close();render()}
function fail(s){$('err').textContent=s;$('err').scrollIntoView({block:'nearest'})}
function go(n){i=(n+rows.length)%rows.length;tab=0;closePop();save()}
function details(){return field('Subject',esc(d.subject||r.subject))+field('Created','23 Dec 2026, 10:'+String(12+i).padStart(2,'0')+' AM')+field('Interaction priority',select('priority',['Normal','High','Low','Urgent']))+field('Assigned to',select('owner',['Rajan Prajapati','Unassigned','Team queue']))+field('Interaction state','<span class=pill>'+d.state+'</span>')+field('Contact',act(r.name,'profile()','user','blue'))+field('Team',esc(d.team))+act('AccessPlus','lookup()','search')+act('Interaction details','tag()','edit')+act('Transfer','transfer()','route')}
const tabs=['Contacts','Interaction details','Comments','History','Complaint Status By Agent','Add-On Card','EMI Closure']
function render(){
r=rows[i];d=db[i]??={state:'Open',team:'Allocators',events:[],notes:[],sent:[]}
let nav=[['mail','Inbox','queue()'],['search','Find','findTicket()'],['user','AccessPlus','lookup()'],['route','Transfer','transfer()'],['note','Notes','note()'],['book','SOP','guide()']]
$('app').innerHTML=`<nav><div class="brand desktop">${icon('mail')}</div>${nav.map(([k,t,a],j)=>btn(k,t,a,j?'':'active','<span class=mobile>'+t+'</span>')).join('')}<div class="grow desktop"></div>${btn('history','History','switchTab(3)','desktop')}</nav>
<header><strong>TALISMA</strong><div class=sep></div><b class=grow>Interaction <span class=desktop>:</span> ${r.id}</b><span class=badge>Practice</span><div class="sep desktop"></div><div class="flex desktop">${btn('search','Go to interaction (Ctrl + G)','findTicket()')+btn('edit','Edit interaction','tag()')+btn('save','Save interaction','save();toast(\'Saved on this browser\')')+btn('note','Add comment','note()','optional')+btn('route','Transfer','transfer()')+btn('refresh','Refresh','render();toast(\'Interaction refreshed\')','optional')}</div><div class="avatar online desktop">RP</div></header>
<aside><div class=bar><b class=grow>#${r.id}</b>${arrows()}</div>${details()}</aside>
<main><div class="bar mobile">${act('Details','mobileDetails()','list','blue')}<span class=grow>${d.state} · ${esc(d.team)}</span>${arrows()}</div>
<div class="flex subject"><h1 class=grow>${esc(d.subject||r.subject)}</h1>${btn('all','Reply all','compose(1)','desktop blue')+btn('forward','Forward','compose(2)','desktop blue')+btn('note','Add comment','note()','desktop blue')+act('Reply','compose(0)','reply','primary')+btn('more','More actions','more()')}</div>
<div class=mail><div class="sender flex"><div class=avatar>${r.name.split(' ').map(x=>x[0]).join('')}</div><div class=grow><b>${r.name}</b> <span class=muted>&lt;${r.from}&gt;</span><small>To: BOBCARD Customer Care</small></div><time class=muted>23 Dec 2026, 10:${12+i} AM</time></div>
<div class=notice>${icon('shield')}<span><b>External email</b> &nbsp; This email originated outside BOBCARD. Do not click links or open attachments unless you know the sender.</span></div>
<div class=letter>Dear BOBCARD Team,

${esc(r.msg)}

Regards,
${r.name}</div>${d.sent.map(m=>'<hr><b>'+esc(m.title)+'</b><div class=copy>'+esc(m.body)+'</div>').join('')}</div>
<section class=lower><div class=tabs>${tabs.map((t,j)=>act(t,'switchTab('+j+')','',tab==j?'active':'')).join('')}</div><div id=panel class=scroll></div></section></main>
<footer><span class=dot></span>Practice mode · Fictional data only<div class=grow></div>Saved locally <div class=sep></div> Interaction ${i+1} of ${rows.length}</footer>`
panel()
}
function arrows(){return btn('left','Previous','go(i-1)')+btn('right','Next','go(i+1)')}
function mobileDetails(){pop('Interaction #'+r.id,details())}
function switchTab(n){tab=n;render();document.querySelector('.tabs .active').scrollIntoView({block:'nearest',inline:'nearest'});if(innerWidth<=800)$('panel').scrollIntoView({block:'end'})}
function panel(){
$('panel').innerHTML=tab===0?`<div class=tools>${act('View contact','profile()','user','blue')}<div class=grow></div><small>1 - 1 of 1 items</small>${btn('refresh','Refresh contacts','panel();toast(\'Contact refreshed\')')}</div><table><tr>${['Contact ID','Name','PAN','E-mail','Phone','Mobile','Interactions'].map(t=>'<th>'+t+'</th>').join('')}</tr><tr><td>${act(710300+i,'profile()','','blue')}</td><td>${r.name}</td><td>${i===33?'—':r.pan}</td><td>${r.from}</td><td>—</td><td>${i===33?'—':r.mobile}</td><td>1</td></tr></table>`:'<div class=pad>'+[null,act('Edit details','tag()','edit')+' '+esc(d.tags?.join(' / ')||'Tagging pending'),act('Add comment','note()','plus')+d.notes.map(n=>'<div class=copy>'+esc(n)+'</div>').join(''),['Received in Allocators',...d.events].map(esc).join('<br>'),'Current interaction · '+d.state+' · '+esc(d.team),'No add-on card linked in this case.','No EMI closure record in this case.'][tab]+'</div>'
}
function more(){pop('Interaction actions',['Reply','Reply all','Forward'].map((t,j)=>act(t,'compose('+j+')','','item')).join('')+act('Edit interaction','tag()','','item')+act('Add comment','note()','','item')+act('Transfer','transfer()','','item')+act('Reopen in Allocators','reopen()','','item')+act('Allocation guide','guide()','','item'))}
function reopen(){d.state='Open';d.team='Allocators';log('Reopened in Allocators');closePop()}
function log(t){d.events.push(new Date().toLocaleTimeString()+' · '+t);save()}
render()
