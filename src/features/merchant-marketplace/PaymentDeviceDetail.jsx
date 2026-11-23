import { useState } from 'react'
import { CircleDollarSign, X } from 'lucide-react'
import heroImage from '../../assets/figma/device-detail/8e30e.png'
import chargerImage from '../../assets/figma/device-detail/b2921.png'
import adapterImage from '../../assets/figma/device-detail/34a7a.png'
import soundboxImage from '../../assets/figma/device-detail/a9a78.png'
import guideImage from '../../assets/figma/device-detail/ea8ee.png'
import backIcon from '../../assets/figma/device-detail/431f8.svg'
import usersIcon from '../../assets/figma/device-detail/97860.svg'
import headerStar from '../../assets/figma/device-detail/2703e.svg'
import paymentIcon from '../../assets/figma/device-detail/a1299.svg'
import billingIcon from '../../assets/figma/device-detail/c2280.svg'
import batteryIcon from '../../assets/figma/device-detail/f99df.svg'
import benefitPayments from '../../assets/figma/device-detail/f081e.svg'
import benefitPrinter from '../../assets/figma/device-detail/8bfab.svg'
import benefitConnection from '../../assets/figma/device-detail/74d28.svg'
import benefitPortable from '../../assets/figma/device-detail/9ed22.svg'
import chevronDown from '../../assets/figma/device-detail/a2ad8.svg'
import starFilled from '../../assets/figma/device-detail/e371e.svg'
import starEmpty from '../../assets/figma/device-detail/7bb12.svg'
import statStar from '../../assets/figma/device-detail/0f33a.svg'
import statUsers from '../../assets/figma/device-detail/10af3.svg'
import CallbackDialog from './CallbackDialog'
import './payment-device-detail.css'

const benefits = [
  [benefitPayments, 'Receive instant audio alerts', 'Offer flexible EMI options to increase customer purchase ticket size.'],
  [benefitPrinter, 'Support in multiple languages', 'Alerts are available in Indian languages for better convenience.'],
  [benefitConnection, 'Ensure connectivity with SIM + Wi-Fi', 'Enjoy smooth and uninterrupted payments with dual connectivity options.'],
  [benefitPortable, 'Save space with a compact design', 'Mini’s sleek form factor maximizes your counter space.'],
  [benefitPortable, 'Stay powered all day', 'Mini’s long-lasting battery ensures reliability during peak business hours.'],
]
const faqs = [
  ['What is the Pine Labs Mini payment device?', 'Pine Labs Mini is a compact payment device that helps businesses accept digital payments at the counter or on the go.'],
  ['Which payment methods does Pine Labs Mini support?', 'Contact sales to confirm the payment methods available for your business.'],
  ['How do I set up my Pine Labs Mini?', 'Contact sales to confirm the setup process.'],
  ['How do I share a payment receipt with a customer?', 'Contact sales to confirm the receipt options for your device.'],
  ['How can I get support for my Pine Labs Mini?', 'Contact Pine Labs support for help with your device.'],
]
const reviews = [
  ['KF', 'Kavya Fashion House', 'The Chargeback Agent saved us hours of manual work. It quickly identified disputed transactions and helped us prepare strong responses. Highly recommend for any Indian e-commerce business.'],
  ['GD', 'Gunsbery Drinks', 'This tool is a game changer for our payment dispute process. It gathered all necessary evidence automatically and made responding to chargebacks much easier. Our recovery rate has improved significantly.'],
]

export default function PaymentDeviceDetail({ product, onBack, backLabel, onGuide, onCallback, onViewRequests }) {
  const [buyOpen, setBuyOpen] = useState(false)
  const [callbackOpen, setCallbackOpen] = useState(false)
  const [allReviews, setAllReviews] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  return <div className="device-detail">
    <header className="device-header"><div><div className="device-breadcrumb"><button onClick={onBack} aria-label={`Back to ${backLabel}`}><img src={backIcon} alt=""/></button><button onClick={onBack}>{backLabel === 'Marketplace' ? 'Discover' : backLabel}</button><span>/</span><span>Pine Labs Mini Pro</span></div>
      <h1>Pine Labs Mini Pro</h1><div className="device-header-meta"><span><img src={usersIcon} alt=""/>Provided by PineLabs</span><i/><span><img src={headerStar} alt=""/>4/5 (1127 reviews)</span><i/><span><CircleDollarSign size={16}/>Starting @ ₹120 per month</span></div></div>
      <button className="device-ask" onClick={onGuide}><img src={guideImage} alt=""/> Ask Guide</button></header>
    <div className="device-content">
      <section className="device-hero" aria-label="Pine Labs Mini Pro overview" style={{backgroundImage:`linear-gradient(90deg, rgba(12,12,9,.88) 0%, rgba(12,12,9,.5) 38%, transparent 76%), url(${heroImage})`}}><div className="device-hero-copy"><div className="device-tags"><span>Recommended for your business</span><span>Built by Pine Labs</span></div><h2>Pine Labs Mini Pro</h2><p>Dynamic QR | NFC Tap to Pay | Built in Keyboard | Integrated Speaker</p><ul><li><img src={paymentIcon} alt=""/> Supports Dynamic QR and Tap to Pay</li><li><img src={billingIcon} alt=""/> Seamless billing POS integration</li><li><img src={batteryIcon} alt=""/> 2000mAh battery with long life</li></ul><div className="device-hero-actions"><button onClick={()=>setBuyOpen(true)}>Buy now</button><button onClick={()=>setCallbackOpen(true)}>Contact sales</button></div></div></section>
      <div className="device-layout"><main className="device-main">
        <section className="device-section"><h2>Key benefits</h2><div className="device-benefits">{benefits.map(([icon,title,description])=><div className="device-benefit" key={title}><span className="device-benefit-icon"><img src={icon} alt=""/></span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></section>
        <section className="device-section"><h2>What is inside the box</h2><div className="device-box-grid">{[[chargerImage,'POS Machine Charger'],[adapterImage,'Power Adpater'],[soundboxImage,'Tap & Scan Soundbox']].map(([img,label])=><div className="device-box-card" key={label}><div><img src={img} alt=""/></div><span>{label}</span></div>)}</div></section>
        <section className="device-section device-faq"><h2>Frequently asked questions</h2>{faqs.map(([question,answer],i)=><details key={question} open={openFaq===i}><summary onClick={e=>{e.preventDefault();setOpenFaq(openFaq===i?null:i)}}>{question}<img src={chevronDown} alt=""/></summary><p>{answer}</p></details>)}</section>
        <section className="device-section device-reviews"><div className="device-section-title"><h2>Reviews</h2><button onClick={()=>setAllReviews(!allReviews)}>View all reviews</button></div><div className="device-rating"><div><strong>4</strong><span>{[0,1,2,3,4].map(i=><img key={i} src={i<4?starFilled:starEmpty} alt=""/>)}</span></div><span>12 reviews</span></div>{reviews.map(([initials,name,description])=><article className="device-review" key={initials}><div className="device-review-header"><div className="device-review-identity"><span className="device-review-avatar">{initials}</span><div><strong>{name}</strong><span>April 15, 2024</span></div></div><span>April 15, 2024</span></div><p>{description}</p></article>)}{allReviews&&<p className="device-review-note">These are sample reviews from the design.</p>}</section>
      </main><aside className="device-aside"><h2>At a glance</h2><div className="device-stats"><div><span className="device-stat-icon device-stat-star"><img src={statStar} alt=""/></span><span>Rating</span><strong>4/5 (1127)</strong></div><div><span className="device-stat-icon device-stat-support"><img src={statUsers} alt=""/></span><span>Active users</span><strong>1.2lakh users</strong></div><div><span className="device-stat-icon device-stat-price"><CircleDollarSign size={13}/></span><span>Pricing</span><strong>₹120 per month*</strong></div></div></aside></div>
    </div>
    {buyOpen&&<div className="device-modal-overlay" onClick={()=>setBuyOpen(false)}><div className="device-modal" role="dialog" aria-modal="true" aria-labelledby="device-buy-title" onClick={e=>e.stopPropagation()}><button className="device-modal-close" onClick={()=>setBuyOpen(false)} aria-label="Close"><X size={18}/></button><h2 id="device-buy-title">Buy Pine Labs Mini Pro</h2><p>The purchase journey is not connected in this prototype. Contact sales to share your requirements.</p><button className="device-aside-cta" onClick={()=>{setBuyOpen(false);setCallbackOpen(true)}}>Contact sales</button></div></div>}
    {callbackOpen&&<CallbackDialog product={product} onClose={()=>setCallbackOpen(false)} onSubmit={onCallback} onViewRequests={onViewRequests}/>}
  </div>
}
