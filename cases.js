const rows=String.raw`Fitpass Pro membership issue with BoB Eterna credit card|Complaint|CE|I am writing to request assistance with the Fitpass Pro membership linked to my BoB Eterna credit card.\n\nWhen I try to redeem the offer, I get an error saying “Membership expired”. I have tried several times, but the issue persists.\n\nCould you please check this and help me activate my membership?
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
Payment status unavailable||CE|Has my payment been received? I have not included any account details.`.split('\n').map((s,i)=>{let [subject,target,dept,msg]=s.split('|'),name=['Aarav Mehta','Diya Rao','Kabir Sen','Neha Jain','Dev Shah','Sara Roy'][i%6],email=name.toLowerCase().replace(' ','.')+i+'@example.com';return {id:17834257+i,subject,target:target.trim(),dept,msg:msg.replaceAll('\\n','\n'),name,email,from:i===32?'alternate@example.org':i===33?'unknown@example.org':email,account:'AC-'+(420001+i),mobile:'XXXXXX'+(4102+i),pan:'DEMO'+(1100+i),card:'CARD-'+(5100+i)}})
