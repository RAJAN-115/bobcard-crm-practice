const paths={mail:'M2 5H22V19H2Z M2 6L12 13 22 6',grid:'M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z',search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',user:'M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8M4 21Q4 14 12 14T20 21Z',route:'M3 6H21L17 2M21 6L17 10M21 18H3L7 14M3 18L7 22',reply:'M10 4L2 11L10 18V13Q18 13 22 20Q22 8 10 8Z',all:'M7 5L1 11L7 17M14 5L8 11L14 17V13Q20 13 23 19Q23 9 14 9Z',forward:'M14 4L22 11L14 18V13Q6 13 2 20Q2 8 14 8Z',note:'M4 3H20V15L14 21H4Z M14 21V15H20M8 8H16M8 12H12',left:'M15 6L9 12L15 18',right:'M9 6L15 12L9 18',close:'M5 5L19 19M19 5L5 19',refresh:'M21 10A9 9 0 1 0 20 17M21 4V10H15',shield:'M12 2L21 6Q21 18 12 22Q3 18 3 6Z M12 8V13M12 16V16.2',book:'M2 4Q8 3 12 6Q16 3 22 4V20Q16 19 12 22Q8 19 2 20Z M12 6V22',save:'M3 3H17L21 7V21H3Z M7 3V9H16V3M7 21V14H17V21',edit:'M3 21L5 15L17 3L21 7L9 19Z M14 6L18 10',history:'M3 11A9 9 0 1 1 5 18M3 5V11H9M12 7V12L16 14',list:'M4 5H20V20H4Z M8 3V7M16 3V7M8 11H16M8 15H13',more:'M12 5h.1M12 12h.1M12 19h.1',plus:'M12 4V20M4 12H20'}
const $=id=>document.getElementById(id),esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;"),icon=k=>k?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'" '+(k==='more'?'style="stroke-width:4"':'')+'/></svg>':'',btn=(k,t,a,c='',label='')=>'<button type="button" class="'+c+'" title="'+esc(t)+'" aria-label="'+esc(t)+'" onclick="'+esc(a)+'">'+icon(k)+label+'</button>',act=(t,a,k='',c='line')=>btn(k,t,a,c,esc(t)),field=(l,v,id='')=>'<label '+(id?'for="'+id+'"':'')+'>'+esc(l)+'</label><div class="value">'+v+'</div>',inp=(id,v='',hint='')=>'<input autocomplete="off" id="'+id+'" value="'+esc(v)+'" placeholder="'+esc(hint)+'">',opts=(arr,v)=>arr.map(a=>'<option '+(v===a?'selected':'')+'>'+esc(a)+'</option>').join('');
const testMode=new URLSearchParams(location.search).get('regression')==='1';
const storageArea=testMode?sessionStorage:localStorage;
const STORE=testMode?'practice-v5-regression':'practice-v5',LEGACY=testMode?[]:['practice-v4','practice-v3'];
let db={},storeFailed=false;
try{for(const key of [STORE,...LEGACY]){const raw=storageArea.getItem(key);if(raw){try{const s=JSON.parse(raw);if(s&&typeof s==='object'&&!Array.isArray(s)){db=s;break}}catch{}}}}catch{storeFailed=true}
let i=Number.isInteger(db.current)&&db.current>=0&&db.current<rows.length?db.current:0,r,d,tab=0,timer,dialogReturnFocus=null;
const agent='Rajan Prajapati';
const defaults=()=>({state:'Open',team:'Allocators',owner:'Team queue',priority:'Normal',events:[],notes:[],sent:[],drafts:{},completedRoutes:[],verification:'Not checked',checked:false});
function normalize(j){let old=db[j];if(!old||typeof old!=='object'||Array.isArray(old))return db[j]=defaults();
 if(!old.owner)old.owner=agent; // v4 treated an absent owner as My Open.
 const a={...defaults(),...old};for(const k of ['events','notes','sent','completedRoutes'])if(!Array.isArray(a[k]))a[k]=[];
 if(!a.drafts||typeof a.drafts!=='object')a.drafts={};
 if(a.draft&&!a.drafts.reply)a.drafts.reply={body:String(a.draft),subject:a.title||'',to:rows[j].from,cc:'',bcc:''};
 if(a.checked&&!a.verifiedAccount&&rows[j].verification==='Match'){a.checked=false;a.verification='Not checked'}
 if(!['Match','Mismatch','Details missing'].includes(a.verification)){a.checked=false;a.verification='Not checked'}
 if(!['Open','Pending','Resolved','Transferred'].includes(a.state))a.state='Open';
 if(!['Normal','High','Low','Urgent'].includes(a.priority))a.priority='Normal';
 return db[j]=a;
}
function save(){db.current=i;try{storageArea.setItem(STORE,JSON.stringify(db));storeFailed=false}catch{storeFailed=true;toast('Local storage is unavailable. Export progress before closing.')} }
function update(k,v){d[k]=v;save()}
function toast(msg){$('toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',3200)}
function pop(t,html){const m=$('modal');if(!m.open)dialogReturnFocus=document.activeElement;m.innerHTML='<div class="bar"><h2 id="dialogTitle" class="grow">'+esc(t)+'</h2>'+btn('close','Close','closePop()')+'</div><div class="pad">'+html+'<div id="err" role="alert" class="warn" tabindex="-1"></div></div>';if(!m.open)m.showModal();m.scrollTop=0}
function closePop(){if($('modal').open)$('modal').close();render();if(dialogReturnFocus?.isConnected)dialogReturnFocus.focus();dialogReturnFocus=null}
function fail(s){const err=$('err');if(err){err.textContent=s;err.scrollIntoView({block:'nearest'});err.focus({preventScroll:true})}else toast(s)}
function go(n){i=(n+rows.length)%rows.length;tab=0;closePop();save()}
function log(t){d.events.push(new Date().toLocaleString()+' · '+t);save()}
function badge(s,cls=''){return '<span class="pill '+cls+'">'+esc(s)+'</span>'}
function stateBadge(){return badge(d.state,d.state.toLowerCase())}
function verificationBadge(){return badge(d.verification,d.verification==='Match'?'resolved':d.verification==='Not checked'?'pending':'blocked')}
function details(){return field('Subject',esc(d.subject||r.subject))+field('Created','23 Dec · Practice ticket')+field('Interaction priority','<select aria-label="Interaction priority" onchange="update(\'priority\',this.value)">'+opts(['Normal','High','Low','Urgent'],d.priority)+'</select>')+field('Assigned to',esc(d.owner)+(d.owner!==agent&&d.state==='Open'?'<div class="actions">'+act('Pick to My Open','pick()','user','primary')+'</div>':''))+field('Interaction state',stateBadge())+field('Verification',verificationBadge())+field('Contact',act(r.name,'profile()','user','blue'))+field('Team',esc(d.team))+field('Tags',badge(validTags(d)?'Complete':'Required',validTags(d)?'resolved':'pending'))+'<div class="detailActions">'+act('Account lookup','lookup()','search')+act('Interaction details','tag()','edit')+act('Transfer','transfer()','route')+act('Hold / Pending','hold()','history')+act('Case coach','caseCoach()','book')+act(d.bookmark?'Remove bookmark':'Bookmark','bookmark()','save')+'</div>'}
const tabs=['Contacts','Interaction details','Internal comments','History','Complaint status','Add-On Card','EMI Closure'];
function render(){r=rows[i];d=normalize(i);
 const nav=[['mail','Inbox','queue()'],['search','Search','findTicket()'],['user','AccessPlus','lookup()'],['route','Transfer','transfer()'],['note','Notes','note()'],['book','SOP','guide()'],['grid','Learn','academy()']];
 $('app').innerHTML=`<nav aria-label="Practice navigation"><div class="brand desktop">${icon('mail')}</div>${nav.map(([k,t,a],j)=>btn(k,t,a,j?'':'active','<span class="navlabel">'+t+'</span>')).join('')}<div class="grow desktop"></div>${btn('history','History','switchTab(3)','desktop')}</nav>
<header><div class="brandText"><strong>CRM PRACTICE</strong><small>BOBCARD training simulator</small></div><div class=sep></div><b class="grow ticketHeader">Interaction <span class=desktop>#</span>${r.id}</b><span class="badge">v5</span><div class="flex desktop toolbar">${btn('mail','Open queue','queue(1)')+btn('search','Go to interaction (Ctrl + G)','findTicket()')+btn('user','Pick interaction','pick()')+btn('edit','Edit interaction','tag()')+btn('save','Save interaction','save();toast(\'Saved locally\')')+btn('note','Internal comment','note()')+btn('route','Transfer','transfer()')+btn('history','Hold / Pending','hold()')+btn('shield','Resolve','resolve()')+btn('refresh','Refresh','render();toast(\'Interaction refreshed\')')+btn('more','Interaction actions','more()')}</div><div class="avatar online desktop">RP</div></header>
<aside><div class="bar"><b class="grow">#${r.id}</b>${arrows()}</div>${details()}</aside>
<main><div class="bar mobile mobileInfo">${act('Details','mobileDetails()','list','blue')}<span class="grow">${stateBadge()} <small>${esc(d.team)}</small></span>${arrows()}</div>
<div class="subject"><div class="flex"><h1 class="grow">${esc(d.subject||r.subject)}</h1>${btn('more','More actions','more()')}</div><div class="bar mailActions">${stateBadge()} ${verificationBadge()}<span class="grow"></span>${act('Reply','compose(0)','reply','primary')}${btn('all','Reply all','compose(1)','blue','<span>Reply all</span>')}${btn('forward','Forward','compose(2)','blue','<span>Forward</span>')}${btn('note','Internal note','note()','desktop blue')}</div></div>
<div class="mail"><div class="sender flex"><div class="avatar">${r.name.split(' ').map(x=>x[0]).join('')}</div><div class="grow"><b>${esc(r.name)}</b><small>From: ${esc(r.from)}</small><small>To: support@example.com${r.cc.length?' · CC: '+esc(r.cc.join(', ')):''}</small></div><time class="muted">Practice case</time></div>
<div class="notice">${icon('shield')}<span><b>External email</b> · Fictional training message. Verify the sender before disclosing account information.</span></div>
<div class="letter">Dear BOBCARD Team,

${esc(r.msg)}

Regards,
${esc(r.name)}</div>${d.sent.filter(m=>m.kind!=='internal'&&!/^Fwd:/i.test(m.title||'')).map(m=>'<div class="message-out"><b>'+esc(m.title)+'</b><div class="copy">'+esc(m.body)+'</div></div>').join('')}</div>
<section class="lower"><div class="tabs" role="tablist">${tabs.map((t,j)=>act(t,'switchTab('+j+')','',tab===j?'active':'')).join('')}</div><div id="panel" class="scroll"></div></section></main>
<footer><span class="dot"></span>Unofficial simulator · Fictional data only<div class="grow"></div>${storeFailed?'Storage unavailable':'Saved locally'}<div class="sep"></div>Interaction ${i+1} of ${rows.length}</footer>`;
 panel();
}
function arrows(){return btn('left','Previous ticket','go(i-1)')+btn('right','Next ticket','go(i+1)')}
function mobileDetails(){pop('Interaction #'+r.id,details())}
function switchTab(n){tab=n;render();if(innerWidth<=800)$('panel').scrollIntoView({block:'nearest'});}
function panel(){const unlocked=d.checked&&d.verification==='Match'&&d.verifiedAccount===r.account;
 const contactRow=[act(710300+i,'profile()','','blue'),esc(r.name),unlocked?esc(r.pan):'Hidden',esc(r.from),'—',unlocked?esc(r.mobile):'Hidden','1'];
 const cols=['Contact ID','Name','PAN','Email received from','Phone','Mobile','Interactions'];
 $('panel').innerHTML=tab===0?('<div class="tools">'+act('View contact','profile()','user','blue')+'<div class="grow"></div><small>1 of 1 contact</small>'+btn('refresh','Refresh contacts','panel();toast(\'Contact refreshed\')')+'</div><table class="contactTable"><thead><tr>'+cols.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody><tr>'+contactRow.map((x,j)=>'<td data-label="'+cols[j]+'">'+x+'</td>').join('')+'</tr></tbody></table>'):('<div class="pad">'+[null,act('Edit details','tag()','edit')+'<div class="copy">'+esc(d.tags?.join(' / ')||'Tagging pending')+'</div>',act('Add internal comment','note()','plus')+'<p class="muted">Agent-only. Never added to customer messages.</p>'+d.notes.map(n=>'<div class="copy">'+esc(n)+'</div>').join('')+d.sent.filter(m=>m.kind==='internal'||/^Fwd:/i.test(m.title||'')).map(m=>'<div class="copy"><b>Internal forward</b> · '+esc(m.title)+'\n'+esc(m.body)+'</div>').join(''),['Received in Allocators',...d.events].map(e=>'<div class="historyEntry">'+esc(e)+'</div>').join(''),'Current interaction · '+esc(d.state)+' · '+esc(d.team)+'<p>TAT: not specified in the allocation reference.</p>','No add-on card record supplied for this fictional case.','No EMI closure record supplied for this fictional case.'][tab]+'</div>');
}
function more(){pop('Interaction actions',[
 ['Pick to My Open','pick()'],['Reply','compose(0)'],['Reply all','compose(1)'],['Forward internally','compose(2)'],['Edit interaction','tag()'],['Add internal comment','note()'],['Transfer','transfer()'],['Hold / Pending','hold()'],['Resume Open','resume()'],['Resolve','resolve()'],['Reopen in Allocators','reopen()'],['Allocation guide','guide()'],['Case coach','caseCoach()'],['Learning center','academy()'],['Bookmark case','bookmark()']
].map(([t,a])=>act(t,a,'','item')).join(''))}
