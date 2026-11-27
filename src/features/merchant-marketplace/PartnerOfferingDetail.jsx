import { useState } from 'react'
import { CheckCircle2, CircleDollarSign, Star, Users } from 'lucide-react'
import backIcon from '../../assets/figma/device-detail/431f8.svg'
import guideImage from '../../assets/figma/device-detail/ea8ee.png'
import chevronDown from '../../assets/figma/device-detail/a2ad8.svg'
import step1 from '../../assets/figma/google-ads/00e32.png'
import step2 from '../../assets/figma/google-ads/dbcbe.png'
import step3 from '../../assets/figma/google-ads/c5e1b.png'
import step4 from '../../assets/figma/google-ads/535c3.png'
import step5 from '../../assets/figma/google-ads/c1387.png'
import searchIcon from '../../assets/figma/google-ads/7a223.svg'
import budgetIcon from '../../assets/figma/google-ads/be2d5.svg'
import reportIcon from '../../assets/figma/google-ads/b8fa4.svg'
import benefit1 from '../../assets/figma/google-ads/48097.svg'
import benefit2 from '../../assets/figma/google-ads/c5a59.svg'
import benefit3 from '../../assets/figma/google-ads/5e7a3.svg'
import benefit4 from '../../assets/figma/google-ads/0905f.svg'
import benefit5 from '../../assets/figma/google-ads/0e510.svg'
import CallbackDialog from './CallbackDialog'
import './payment-device-detail.css'
import './partner-offering-detail.css'

const benefits = [
  [benefit1, 'Get the quality leads your business needs', 'Show your business to people searching for relevant products or services.'],
  [benefit2, 'Promote what makes your business unique', 'Create ads that communicate your products, services and offers.'],
  [benefit3, 'Choose a budget for your goals', 'Set an average daily campaign budget and adjust it as your needs change.'],
  [benefit4, 'Understand campaign performance', 'Review results in Google Ads and learn how your campaigns are performing.'],
  [benefit5, 'Get help when you need it', 'Google Ads provides help resources and expert support for its products.'],
]
const visualSteps = [[step1,'Add your business details - name and website'],[step2,'Select your business goal - Increase sales, reach'],[step3,'Add images/videos and create your ad'],[step4,'Select your audience and choose your budget'],[step5,'Review details and launch your campaign']]
const faqs = [
  ['What is Google Ads for business?', 'Google Ads helps businesses reach customers across Google products with advertising campaigns. The PineOne offering and its specific benefits are illustrative and still need to be confirmed.'],
  ['Where will I complete activation?', 'In this proposed journey, you review and purchase the offering in PineOne, then continue activation in Google Ads. This handoff is not connected in the prototype.'],
  ['How much will it cost?', 'You choose an advertising budget in Google Ads. Any PineOne plan price, fees, taxes and billing terms for this proposed offering are yet to be confirmed.'],
  ['Do I need a Google Ads account?', 'You may need to sign in to an existing Google account or create a Google Ads account when setting up your campaign.'],
  ['What business information will be shared?', 'The exact information and permissions are yet to be confirmed. The merchant should review them before proceeding to the partner.'],
  ['Who can help me with setup?', 'PineOne and Google support responsibilities for this offering are yet to be confirmed.'],
]

export default function PartnerOfferingDetail({ product, onBack, backLabel, onStart, onOpen, products, onGuide, onCallback, onViewRequests }) {
  const [openFaq,setOpenFaq]=useState(0)
  const [callbackOpen,setCallbackOpen]=useState(false)
  const related=products.filter(item=>['campaign-agent','chargeback-agent'].includes(item.id))
  return <div className="device-detail partner-detail">
    <header className="device-header"><div><div className="device-breadcrumb"><button onClick={onBack} aria-label={`Back to ${backLabel}`}><img src={backIcon} alt=""/></button><button onClick={onBack}>{backLabel==='Store'?'Discover':backLabel}</button><span>/</span><span>{product.title}</span></div><h1>{product.title}</h1><div className="device-header-meta"><span><Users size={16}/> Provided by Google</span><i/><span><Star size={16}/> 4.6/5 (84 reviews) · Sample</span><i/><span><CircleDollarSign size={16}/> Pricing to be confirmed</span></div></div><button className="device-ask" onClick={onGuide}><img src={guideImage} alt=""/> Ask Guide</button></header>
    <div className="device-content">
      <section className="device-hero partner-hero" aria-label="Google Ads for business overview"><div className="partner-hero-image" aria-hidden="true"/><div className="device-hero-copy"><div className="device-tags"><span>Recommended for your business</span></div><h2>Google Ads for business</h2><p>Reach more customers and grow your business with campaigns built around your goals.</p><ul><li><img src={searchIcon} alt=""/> Connect with customers searching on Google</li><li><img src={budgetIcon} alt=""/> Choose a campaign budget that works for you</li><li><img src={reportIcon} alt=""/> Review your campaign results</li></ul><div className="device-hero-actions"><button onClick={onStart}>View Offers</button><button onClick={()=>setCallbackOpen(true)}>Contact sales</button></div></div></section>
      <div className="device-layout"><main className="device-main">
        <section className="device-section partner-audience"><h2>What is Google Ads?</h2><p>Google Ads is an advertising platform that helps businesses reach people who are searching for products or services, watching videos, or browsing online. Businesses create campaigns around their goals and choose how much they want to spend.</p><div><span>Retail businesses</span><span>Service businesses</span><span>Restaurants & cafés</span></div></section>
        <section className="device-section"><h2>How will it help my business?</h2><div className="device-benefits">{benefits.map(([icon,title,description])=><div className="device-benefit" key={title}><span className="device-benefit-icon"><img src={icon} alt=""/></span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></section>
        <section className="device-section"><h2>Setup google ads in 5 simple steps</h2><div className="partner-visual-steps" tabIndex={0} role="region" aria-label="Google Ads setup steps; scroll horizontally to see all five">{visualSteps.map(([img,label])=><article key={label}><div><img src={img} alt=""/></div><p>{label}</p></article>)}</div></section>
        <section className="device-section device-faq"><h2>Frequently asked questions</h2>{faqs.map(([q,a],i)=><details key={q} open={openFaq===i}><summary onClick={e=>{e.preventDefault();setOpenFaq(openFaq===i?null:i)}}>{q}<img src={chevronDown} alt=""/></summary><p>{a}</p></details>)}</section>
        <section className="device-section partner-reviews"><h2>Ratings and reviews</h2><div><Star size={18} fill="#fe9a00" stroke="#fe9a00"/><strong>4.6</strong><span>(84 reviews)</span><small>Illustrative prototype rating · reviews are not available</small></div></section>
        <section className="device-section"><h2>More products like this</h2><div className="device-related">{related.map(item=>{const Icon=item.icon;return <button key={item.id} onClick={()=>onOpen(item)}><span>{item.logo&&item.type?.includes('agent')?<img src={item.logo} alt="" width="32" height="32"/>:<Icon size={20}/>}</span><div><strong>{item.title}</strong><p>{item.desc}</p></div></button>})}</div></section>
      </main><aside className="device-aside"><h2>At a glance</h2><div className="device-stats"><div><span className="device-stat-icon device-stat-star"><Star size={12}/></span><span>Rating</span><strong>4.6/5 (84)</strong></div><div><span className="device-stat-icon device-stat-support"><Users size={12}/></span><span>Provider</span><strong>Google</strong></div><div><span className="device-stat-icon device-stat-price"><CircleDollarSign size={13}/></span><span>Pricing</span><strong>To be confirmed</strong></div><div><span className="partner-stat-icon"><CheckCircle2 size={13}/></span><span>Activation</span><strong>Google Ads</strong></div></div></aside></div>
    </div>
    {callbackOpen&&<CallbackDialog product={product} onClose={()=>setCallbackOpen(false)} onSubmit={onCallback} onViewRequests={onViewRequests}/>}
  </div>
}
