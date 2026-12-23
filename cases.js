const rows=String.raw`Fitpass Pro membership issue with BoB Eterna credit card|Complaint|CE|My fictional membership voucher is not working. The redemption screen shows an error. Please review the issue and advise.
Payment update confirmation||CE|I made a payment of ₹15,000 yesterday. Please confirm whether it has been credited to my account.
Credit limit increase or decrease||CE|Could you increase my credit limit? Please let me know the current status of my request.
Redemption of bonus points||CE|Can you confirm whether my bonus points redemption request has been processed?
Voluntary card closure or cancellation|Cancellation|CE|Please close my credit card as I no longer use it.
Block, deblock or UPI transaction decline|Block/Deblock|CE|My UPI payment was declined. Can you check if my card is blocked?
Application status|Card Application|CE|Could you update me on my card application?
Fuel surcharge waiver|Fuel Surcharge|CE|Please check why I did not receive a fuel surcharge waiver.
Portal issue|Portal & Limit Mismatch|CE|The limit displayed on the portal looks incorrect. Please check.
Mobile app issue|Mobile App|CE|The app closes as soon as I open it.
Annual fee, LPC, billed finance or overlimit charges|Reversal of charges|CE|Please reverse the late payment fee of ₹1,000 on my card.
Statement request|Statement|CE|Please send me my latest card statement.
Mobile number update|Email Mobile Updation|CO|I need to update my registered mobile number.
Reward points complaint|Complaint|CE|My reward points are missing after a purchase.
Email ID update|Email Mobile Updation|CO|I would like to update my registered email address.
Auto debit activation or deactivation|Direct debit Activation|CO|Please stop the auto debit on my card.
EMI activation or deactivation|Post Purchase EMI|CO|I would like to convert my latest purchase into EMIs.
NPA, charge-off, settlement or recovery complaint|Collection|Coll|I have a complaint about the recovery agency. Please review.
Address modification|Address/GST|CO|I have moved and need to change my mailing address.
Excess amount refund|Refund Action|CO|I paid twice by mistake. Please refund the excess balance.
Card replacement|Replacement|CI|My card is damaged. Can I get a replacement?
Card upgrade or renewal|CARD UPGRADATION|CI|Please review my request for a card upgrade.
Card variant change|Conversion|CI|I would like to switch from Visa to RuPay.
New card dispatch status|R card|CI|Has my new card been dispatched?
Re-KYC request|Re-KYC|CO|Please help me complete my re-KYC.
Fraud or failed transaction|Dispute|CO|I do not recognise a transaction on my card. Please investigate.
Digital to physical card (Vikram)|Concerned ZRM|ZRM|I need a physical version of my Vikram card.
Digital to physical card (other cards)| |CE|Please confirm the status of my physical card request for a non-Vikram card.
OTP missing for online transactions|complaint|CE|I am not getting an OTP for online purchases.
OTP missing for mobile app or portal|Mobile App/Portal|CE|I am unable to receive the login OTP for the portal.
Statement and replacement request|Statement|CE|Please send my latest statement and also replace my damaged card.
Voucher or card activation benefit|Complaint|CE|I have not received my activation voucher. Could you look into this?
Statement not received|Statement|CE|I need a copy of my statement. I am writing from a different email address.
Payment status unavailable||CE|Has my payment been received? I have not included any account details.`.split('\n').map((s,i)=>{let [subject,target,dept,msg]=s.split('|'),name=['Aarav Mehta','Diya Rao','Kabir Sen','Neha Jain','Dev Shah','Sara Roy'][i%6],email=name.toLowerCase().replace(' ','.')+i+'@example.com';return {id:90010001+i,subject,target:target.trim(),dept,msg:msg.replaceAll('\\n','\n'),name,email,from:i===32?'alternate@example.org':i===33?'unknown@example.org':email,account:'AC-'+(420001+i),mobile:'XXXXXX'+(4102+i),pan:'DEMO'+(1100+i),card:'CARD-'+(5100+i)}})

// Existing case IDs and ordering are stable so older local progress remains usable.
// A rule is one row of the allocation table. Split cases are practice variations.
const ruleGroups=[
 ['Voucher / Fitpass / activation benefit','Rewards','voucher|fitpass|membership|activation benefit'],
 ['Payment update confirmation','Payments','payment|credited|credit'],
 ['Limit increase / decrease','Card services','limit|enhancement|increase|decrease'],
 ['Redemption of bonus points','Rewards','redemption|bonus|points'],
 ['Voluntary closure / cancellation','Card services','close|closure|cancel'],
 ['Block / Deblock / UPI decline','Card services','block|deblock|upi|declin'],
 ['Application status','Card services','application'],
 ['Fuel surcharge waiver','Charges','fuel|surcharge|waiver'],
 ['Portal / limit mismatch','Digital services','portal|limit'],
 ['Mobile App','Digital services','app'],
 ['Annual fee / LPC / billed finance / overlimit','Charges','fee|charge|reversal|payment|overlimit|finance'],
 ['Statement','Account','statement'],
 ['Mobile number update','Account','mobile|number|update'],
 ['Reward points complaint','Rewards','reward|points'],
 ['Email ID update','Account','email|update'],
 ['Auto debit activation / deactivation','Payments','debit'],
 ['EMI activation / deactivation','Card services','emi|installment'],
 ['NPA / charge-off / settlement / recovery complaint','Payments','recovery|settlement|npa|charge-off'],
 ['Address update / modification','Account','address|gst'],
 ['Excess amount refund','Payments','refund|excess|paid'],
 ['Replacement','Card services','replace|replacement|damaged'],
 ['Card upgrade / renewal','Card services','upgrade|renew'],
 ['Card variant change','Card services','variant|visa|rupay|switch|conversion'],
 ['New card dispatch status','Card services','dispatch|delivery|new card'],
 ['Re-KYC','Account','kyc'],
 ['Fraud / failed transaction','Card services','fraud|transaction|dispute|recognise|failed'],
 ['Digital to physical · Vikram','Card services','physical|vikram'],
 ['Digital to physical · other cards','Card services','physical|card'],
 ['Online transaction OTP','Digital services','otp|online'],
 ['Mobile app / portal OTP','Digital services','otp|portal|app']
];
rows.forEach((r,i)=>Object.assign(r,{rule:i<30?i:i===30?11:i===31?0:i===32?11:1,verification:i===32?'Mismatch':i===33?'Details missing':'Match',finding:({1:'Payment of ₹15,000 credited.',2:'Credit limit increase request under review.',3:'Redemption request received; outcome pending.',27:'Physical card request under review.'})[i]||'No outcome confirmed in the fictional record.'}));
rows[28].target='Complaint';
rows[30].secondary=20;
rows[1].finding='Payment of ₹15,000 credited.';
const allocations=ruleGroups.map(([label,category,keywords],i)=>({rule:i,label,category,keywords,action:rows[i].target?'Transfer':'Reply',team:rows[i].target|| (i===27?'CE':'—'),department:rows[i].dept,tat:null}));
const variants=[
 [2,'Credit limit decrease','Please reduce my credit limit.','Limit decrease request received; outcome pending.'],
 [1,'Payment not reflected','I paid ₹800 yesterday, but it is not reflected.','₹800 payment not found in the fictional record.'],
 [5,'Lost card / block request','My card is missing. Please help me block it.'],
 [5,'Deblock request','I would like to unblock my card.'],
 [10,'Annual fee reversal','Please reverse the annual fee on my card.'],
 [10,'Billed finance charge dispute','I do not understand the finance charges on my statement.'],
 [10,'Overlimit charges','Why was an overlimit charge applied to my card?'],
 [0,'Fitpass redemption complaint','My membership voucher cannot be redeemed.'],
 [0,'Card activation benefit not received','My activation benefit has not been received.'],
 [15,'Activate automatic debit','Please enable automatic debit for my card.'],
 [16,'EMI deactivation / closure request','Please review my request to close an EMI.'],
 [17,'Settlement request','Please review my request for settlement.'],
 [17,'NPA / charge-off query','Please check the status of my account in collection.'],
 [21,'Card renewal request','My card is expiring. Please review my renewal request.'],
 [25,'Failed transaction complaint','My purchase failed, but I believe a charge was recorded.'],
 [29,'Mobile app sign-in OTP missing','I cannot receive the sign-in OTP in the mobile app.'],
 [8,'Portal limit mismatch','The available limit in the portal seems incorrect.'],
 [19,'Refund excess credit balance','I overpaid and would like a refund.'],
 [11,'Statement from unregistered email','I need my statement; I am contacting you from an alternate email.',null,'Mismatch'],
 [12,'Missing registered details · mobile update','Please update my mobile number. I have not provided account details.',null,'Details missing'],
 [1,'Multi-account payment lookup','Please confirm the payment on my card ending 8842. I have two linked demo cards.','Payment of ₹15,000 credited.', 'Match','multi'],
 [1,'Partial identifier · payment confirmation','I can only find the last four digits of my demo card. Please check my payment.','Payment of ₹15,000 credited.','Match','partial'],
 [1,'Invalid identifier · payment status','The number I sent may be incorrect. Can you confirm my payment?','No outcome confirmed in the fictional record.','Details missing','invalid'],
 [30,'Multiple concerns · statement and damaged card','Please send a statement and replace my damaged card.'],
 [28,'OTP missing for online purchase','My online payment OTP is not arriving.'],
 [1,'Payment update · timed exercise','Please confirm my ₹15,000 payment.','Payment of ₹15,000 credited.','Match','exam'],
 [2,'Credit limit review · timed exercise','Could you review my credit limit request?','Credit limit increase request under review.','Match','exam'],
 [3,'Reward redemption · timed exercise','Has my bonus point redemption been processed?','Redemption request received; outcome pending.','Match','exam']
];
variants.forEach(([base,subject,msg,finding,verification='Match',kind=''],k)=>{
 const i=rows.length,a=rows[base],name=['Aarav Mehta','Diya Rao','Kabir Sen','Neha Jain','Dev Shah','Sara Roy'][i%6],email='practice'+i+'@example.com';
 rows.push({id:90010001+i,subject,msg,rule:a.rule,target:a.target,dept:a.dept,secondary:a.secondary,name,email,from:verification==='Mismatch'?'alternate'+i+'@example.org':verification==='Details missing'?'unknown'+i+'@example.org':email,account:'AC-'+(420001+i),mobile:'XXXXXX'+(4102+i),pan:'DEMO'+(1100+i),card:kind==='multi'?'CARD-8842':'CARD-'+(5100+i),finding:finding||'No outcome confirmed in the fictional record.',verification,kind});
});
const examCases=rows.map((r,j)=>r.kind==='exam'?j:-1).filter(j=>j>=0);
rows.forEach(r=>{r.cc=r.rule===1&&r.verification==='Match'&&r.kind!=='exam'?['copy-'+r.id+'@example.com']:[];r.accounts=r.verification==='Details missing'?[]:[{account:r.account,card:r.card,pan:r.pan,mobile:r.mobile,email:r.email,finding:r.finding,requested:true}];if(r.kind==='multi')r.accounts.push({account:r.account+'B',card:'CARD-9917',pan:r.pan,mobile:r.mobile,email:r.email,finding:'Payment status unavailable for the other demo account.',requested:false})});
const routeFor=r=>allocations[r.rule], teamLabel=a=>a.department+' · '+a.team;
const routesFor=r=>[routeFor(r),...(r.secondary==null?[]:[allocations[r.secondary]])];
const teams=[...new Set(allocations.filter(a=>a.action==='Transfer').map(teamLabel))].sort();
