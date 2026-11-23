import { useState } from 'react'
import backIcon from '../../assets/figma/device-detail/431f8.svg'
import guideImage from '../../assets/figma/device-detail/ea8ee.png'
import zohoLogo from '../../assets/figma/discover-page/a13cd.png'
import checkIcon from '../../assets/figma/google-ads-setup/check.svg'
import CallbackDialog from './CallbackDialog'
import './google-ads-setup.css'

const offers=[
  {id:'standard', name:'Standard', price:'₹899', features:['Invoices, expenses and bills','Banking and GST reports','Up to 3 users']},
  {id:'professional', name:'Professional', price:'₹1,799', features:['Everything in Standard','Projects and multi-currency transactions','Up to 5 users']},
]

export default function ZohoBooksOffers({product,onBack,onGuide,onCallback,onViewRequests}) {
  const [selected,setSelected]=useState('standard')
  const [callbackOpen,setCallbackOpen]=useState(false)
  const offer=offers.find(item=>item.id===selected)
  return <div className="ads-setup zoho-offers">
    <header className="ads-setup-header"><div><div className="device-breadcrumb"><button onClick={onBack} aria-label="Back to Zoho Books"><img src={backIcon} alt=""/></button><button onClick={onBack}>Zoho Books</button><span>/</span><span>Offers</span></div><h1><span className="ads-setup-logo"><img src={zohoLogo} alt=""/></span>Zoho Books offers</h1></div><button className="device-ask" onClick={onGuide}><img src={guideImage} alt=""/> Ask Guide</button></header>
    <main className="ads-setup-main"><div className="ads-setup-inner"><section><h2>Choose an offer</h2><p className="ads-muted">Explore plans for managing your business finances.</p><div className="ads-plans" role="radiogroup" aria-label="Choose a Zoho Books offer">{offers.map(item=><button type="button" key={item.id} role="radio" aria-checked={selected===item.id} className={`ads-plan ${selected===item.id?'selected':''}`} onClick={()=>setSelected(item.id)}><span className="ads-plan-radio"/><strong>{item.name}</strong><b>{item.price} / month</b><p>Per organisation, billed monthly.</p><ul>{item.features.map(feature=><li key={feature}><img src={checkIcon} alt=""/>{feature}</li>)}</ul></button>)}</div><p className="ads-plan-note">Prices exclude local taxes. Plan details and availability will be confirmed when you enquire.</p></section></div></main>
    <footer className="ads-setup-footer"><button className="ads-back" onClick={onBack}>Back</button><button className="ads-primary" onClick={()=>setCallbackOpen(true)}>Send enquiry</button></footer>
    {callbackOpen&&<CallbackDialog product={product} selectedOffer={offer.name} onClose={()=>setCallbackOpen(false)} onSubmit={details=>onCallback({...details,selectedOffer:offer.name})} onViewRequests={onViewRequests}/>}
  </div>
}
