import { useState } from 'react'
import backIcon from '../../assets/figma/device-detail/431f8.svg'
import guideImage from '../../assets/figma/device-detail/ea8ee.png'
import googleLogo from '../../assets/figma/discover-page/9c031.png'
import checkIcon from '../../assets/figma/google-ads-setup/check.svg'
import lockIcon from '../../assets/figma/google-ads-setup/lock.svg'
import './google-ads-setup.css'

const steps = ['Offer', 'Permissions', 'Payment', 'Activate']
const offers = [
  { id:'a', name:'Offer A', credit:5000, amount:2000, validity:'Valid for 3 months' },
  { id:'b', name:'Offer B', credit:15000, amount:5000, validity:'Valid for 12 months' },
]
const money = amount => `₹${amount.toLocaleString('en-IN')}`
const price = amount => `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const googleAdsUrl = 'https://ads.google.com/aw/overview'
const termsUrl = 'https://ads.google.com/intl/en_in/home/terms-and-conditions/incentives/?bc=IN'

export default function GoogleAdsSetup({product, onBack, onGuide, onFinish}) {
  const [step,setStep]=useState(0)
  const [offerId,setOfferId]=useState('a')
  const [consent,setConsent]=useState(false)
  const [paid,setPaid]=useState(false),[purchase,setPurchase]=useState(null)
  const offer=offers.find(item=>item.id===offerId)
  const canContinue=step!==1||consent
  const next=()=>{if(step<3)setStep(step+1)}
  const back=()=>{if(step===0)onBack();else setStep(step-1)}

  return <div className="ads-setup">
    <header className="ads-setup-header"><div><div className="device-breadcrumb"><button onClick={onBack} aria-label="Back to Google Ads for business"><img src={backIcon} alt=""/></button><button onClick={onBack}>Store</button><span>/</span><button onClick={onBack}>Google Ads for business</button><span>/</span><span>Set up</span></div><h1><span className="ads-setup-logo"><img src={googleLogo} alt=""/></span>Set up Google Ads for business</h1></div><button className="device-ask" onClick={onGuide}><img src={guideImage} alt=""/> Ask Guide</button></header>
    {step!==3?<><main className="ads-setup-main"><div className="ads-setup-inner"><div className="ads-stepper" aria-label="Setup progress"><div className="ads-stepper-track"><span style={{width:`${step/4*100+1}%`}}/></div><ol>{steps.map((label,index)=><li key={label} className={index<=step?'current':''} aria-current={index===step?'step':undefined}><i/>{label}</li>)}</ol></div>
    {step===0&&<section><h2>Choose an offer</h2><p className="ads-muted">These offers are only applicable for Pine Labs merchants.</p><div className="ads-plans ads-offers" role="radiogroup" aria-label="Choose an offer">{offers.map(item=><button key={item.id} type="button" role="radio" aria-checked={offerId===item.id} className={`ads-plan ads-offer ${offerId===item.id?'selected':''}`} onClick={()=>{setOfferId(item.id);setPaid(false)}}><span className="ads-plan-radio"/><strong>{item.name}</strong><b>Pay {money(item.amount)}</b><p>Get {money(item.credit)} in credits to spend on your marketing budget.</p>{item.validity&&<span className="ads-offer-caption">{item.validity}</span>}</button>)}</div><p className="ads-plan-note">Ad credit is subject to eligibility and <a href={termsUrl} target="_blank" rel="noopener noreferrer">Google Ads terms and conditions</a>.</p></section>}
    {step===1&&<section><h2>Review permissions</h2><p className="ads-muted">Review what you agree to share with Google to get started.</p><div className="ads-permissions"><div><h3>Google can receive</h3><ul><li><img src={checkIcon} alt=""/>Your business name and category</li><li><img src={checkIcon} alt=""/>Your contact details and selected offer</li><li><img src={checkIcon} alt=""/>Information you provide during Google Ads setup</li></ul></div><div><h3>You stay in control</h3><ul><li><img src={checkIcon} alt=""/>You choose your campaign budget in Google Ads</li><li><img src={checkIcon} alt=""/>You review your campaign before launching it</li></ul></div></div><label className="ads-consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>I consent to Pine Labs sharing the information listed above with Google to set up this offering.</span></label></section>}
    {step===2&&<section><h2>Payment</h2><p className="ads-muted">Review your offer and payment details.</p><div className="ads-payment-summary"><div><span>{offer.name}</span><strong>{price(offer.amount)}</strong></div><div><span>GST (18%)</span><strong>{price(offer.amount*.18)}</strong></div><div className="ads-payment-total"><span>Due today</span><strong>{price(offer.amount*1.18)}</strong></div></div><div className="ads-pay-row"><button className="ads-primary" onClick={()=>{setPaid(true);setPurchase({orderId:`DEMO-GA-${Date.now()}`,amount:price(offer.amount*1.18),offer:`${offer.name} · ${money(offer.credit)} marketing credits`,purchasedAt:new Date().toISOString(),paymentStatus:'Paid',sample:true})}} disabled={paid}>{paid?'Payment complete':`Pay ${price(offer.amount*1.18)}`}</button><span><img src={lockIcon} alt=""/> UPI, cards, netbanking and wallets through Plural</span></div></section>}
    </div></main><footer className="ads-setup-footer"><button className="ads-back" onClick={back}>Back</button><div>{step===1&&!consent&&<span>Allow the permissions to continue</span>}{step===2&&!paid&&<span>Complete the payment to continue</span>}<button className="ads-primary" onClick={next} disabled={!canContinue||(step===2&&!paid)}>Continue</button></div></footer></>:<main className="ads-setup-success"><div className="ads-success-logo"><img src={googleLogo} alt=""/></div><h1>Let’s set up your Google Ads account now</h1><p>Sign in to your Google account to complete your Google Ads setup and start using your marketing credits.</p><p className="ads-activation-disclaimer">You must set up your Google Ads account using this link for the offer to apply.</p><a className="ads-primary ads-external-link" href={googleAdsUrl} target="_blank" rel="noopener noreferrer" onClick={()=>onFinish(product,'Setup in progress',{offer:offer.name,providerDataSharingConsent:consent,purchase})}>Continue to Google Ads ↗</a><button className="ads-back" onClick={back}>Back</button></main>}
  </div>
}
