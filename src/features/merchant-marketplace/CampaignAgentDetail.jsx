import { useState } from 'react'
import { X } from 'lucide-react'
import backIcon from '../../assets/figma/device-detail/431f8.svg'
import guideImage from '../../assets/figma/device-detail/ea8ee.png'
import usersIcon from '../../assets/figma/device-detail/97860.svg'
import headerStar from '../../assets/figma/device-detail/2703e.svg'
import statStar from '../../assets/figma/device-detail/0f33a.svg'
import statUsers from '../../assets/figma/device-detail/10af3.svg'
import starFilled from '../../assets/figma/device-detail/e371e.svg'
import starEmpty from '../../assets/figma/device-detail/7bb12.svg'
import chevronDown from '../../assets/figma/device-detail/a2ad8.svg'
import buttonChevron from '../../assets/figma/campaign-agent/15fb3.svg'
import playIcon from '../../assets/figma/campaign-agent/41b97.svg'
import checkIcon from '../../assets/figma/campaign-agent/6232b.svg'
import linkIcon from '../../assets/figma/campaign-agent/9df4d.svg'
import searchIcon from '../../assets/figma/campaign-agent/b1b68.svg'
import chartIcon from '../../assets/figma/campaign-agent/cbb1b.svg'
import statChart from '../../assets/figma/campaign-agent/5b5d5.svg'
import './payment-device-detail.css'
import './campaign-agent-detail.css'

const capabilities = [
  ['Account information', "Reads the configured Meta account's ID, name, status, currency and timezone."],
  ['Campaign inventory', "Lists each campaign's name, objective, status and dates."],
  ['Campaign insights', 'Reads summary or daily metrics for chosen campaigns, with breakdowns like age, region and device.'],
  ['Performance review', 'Calculates account and campaign metrics, compares them with the previous period and notes any data gaps.'],
]
const steps = [[linkIcon,'Connect Meta','Connect through Meta or enter an access token, and choose one ad account.'],[searchIcon,'Ask for a review','Ask for a daily, weekly, monthly or custom period, or for one campaign.'],[chartIcon,'Read the report','See spend, leads and cost per lead by campaign, against the period before.']]
const faqs = [['Can it pause or change my campaigns?', 'No. It only has read access to your Meta account, so changes stay in Meta Ads Manager.'],['Does it show sales or ROAS?', "It reports what Meta returns; it doesn't calculate sales or ROAS."],['Which ad platforms does it cover?', 'This agent is designed for one connected Meta Ads account.'],['What period does it compare against?', 'It compares the selected period with the preceding period.']]
const reviews = [['KF','Kavya Fashion House','The PineLabs payment device streamlined our transaction management, saving us hours of manual effort. It efficiently flagged disputed payments and supported us in crafting effective responses. Highly recommended for any Indian retail business.',4],['GD','Gunsbery Drinks','Using the PineLabs payment device transformed our payment dispute handling. It automatically collected all required evidence, making chargeback responses much simpler. We’ve seen a notable boost in our recovery rates.',3]]

function Stars({count=4}) { return <span className="campaign-stars" aria-label={`${count} out of 5 stars`}>{[0,1,2,3,4].map(i=><img key={i} src={i<count?starFilled:starEmpty} alt=""/>)}</span> }
function ReportCard({side=false}) { return <div className={side?'campaign-preview-card campaign-preview-side':'campaign-preview-card'}><strong>Pine AI</strong><small>Campaign Analyzer Agent</small>{side?<p>You have 4 active campaigns, all with a leads objective.</p>:<><p>Last week you spent ₹2,800 on Meta Ads and got 77 leads.</p><p>Leads are down 21.43% and cost per lead is up 49.69%.</p><p>Diwali gift hampers got the most leads: 35 at ₹20 each.</p></>}</div> }

export default function CampaignAgentDetail({product,onBack,backLabel,onStart,onGuide}) {
  const [openFaq,setOpenFaq]=useState(0),[demoOpen,setDemoOpen]=useState(false),[showReviews,setShowReviews]=useState(false)
  return <div className="device-detail campaign-detail">
    <header className="device-header"><div><div className="device-breadcrumb"><button onClick={onBack} aria-label={`Back to ${backLabel}`}><img src={backIcon} alt=""/></button><button onClick={onBack}>{backLabel==='Marketplace'?'Discover':backLabel}</button><span>/</span><span>{product.title}</span></div><h1>{product.title}</h1><div className="device-header-meta"><span><img src={usersIcon} alt=""/>Provided by Pine Labs</span><i/><span><img src={headerStar} alt=""/>4/5 (58 reviews)</span><i/><span className="campaign-free"><span>ⓘ</span> Free</span></div></div><button className="device-ask" onClick={onGuide}><img src={guideImage} alt=""/> Ask Guide</button></header>
    <div className="device-content"><section className="campaign-hero"><div className="campaign-hero-copy"><span className="campaign-tag">Sales</span><h2>Campaign Analyzer Agent</h2><p>See how each Meta Ads campaign did this week, compared with the week before, from one read-only connection.</p><div className="campaign-actions"><button onClick={onStart}>Get Started <img src={buttonChevron} alt=""/></button><button onClick={()=>setDemoOpen(true)}>Watch demo <img src={playIcon} alt=""/></button></div></div><div className="campaign-preview" aria-label="Illustrative campaign report"><div className="campaign-preview-left"><ReportCard side/></div><div className="campaign-preview-right"><ReportCard side/></div><ReportCard/></div></section>
      <div className="device-layout"><main className="device-main"><section className="device-section"><h2>What is this agent?</h2><p className="campaign-copy">Campaign Analyzer Agent reads one Meta ad account and reports spend, delivery and leads for the account and each campaign, as daily, weekly, monthly or custom reviews. The figures are calculated the same way every time and compared with the preceding period. It reports what Meta returns: it doesn't calculate sales or ROAS, and it can't change your campaigns.</p></section>
        <section className="device-section"><h2>What this agent does</h2><div className="campaign-list">{capabilities.map(([title,description])=><div className="campaign-list-item" key={title}><span className="campaign-icon"><img src={checkIcon} alt=""/></span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></section>
        <section className="device-section"><h2>How it works</h2><div className="campaign-how-cards">{steps.map(([icon,title,description])=><article className="campaign-how-card" key={title}><span className="campaign-icon campaign-step-icon"><img src={icon} alt=""/></span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></section>
        <section className="device-section device-faq"><h2>Frequently asked questions</h2>{faqs.map(([q,a],i)=><details key={q} open={openFaq===i}><summary onClick={e=>{e.preventDefault();setOpenFaq(openFaq===i?null:i)}}>{q}<img src={chevronDown} alt=""/></summary><p>{a}</p></details>)}</section>
        <section className="device-section device-reviews"><div className="device-section-title"><h2>Reviews</h2><button onClick={()=>setShowReviews(!showReviews)}>View all reviews</button></div><div className="device-rating"><div><strong>4</strong><Stars/></div><span>1127 reviews</span></div>{reviews.map(([initial,name,description,rating])=><article className="device-review" key={initial}><div className="device-review-header"><div className="device-review-identity"><span className="device-review-avatar">{initial}</span><div><strong>{name}</strong><span>April 15, 2024</span></div></div><Stars count={rating}/></div><p>{description}</p></article>)}{showReviews&&<p className="device-review-note">These reviews are sample content from the design.</p>}</section>
      </main><aside className="device-aside"><h2>At a glance</h2><div className="device-stats"><div><span className="device-stat-icon device-stat-star"><img src={statStar} alt=""/></span><span>Rating</span><strong>4/5 (58)</strong></div><div><span className="device-stat-icon device-stat-support"><img src={statUsers} alt=""/></span><span>Active installs</span><strong>640 users</strong></div><div><span className="device-stat-icon device-stat-price"><img src={statChart} alt=""/></span><span>Success rate</span><strong>97%</strong></div></div><div className="campaign-connectors"><h2>Connectors used</h2><div><span>M</span> Meta Ads</div></div></aside></div>
    </div>
    {demoOpen&&<div className="device-modal-overlay" onClick={()=>setDemoOpen(false)}><div className="device-modal" role="dialog" aria-modal="true" aria-labelledby="campaign-demo-title" onClick={e=>e.stopPropagation()}><button className="device-modal-close" onClick={()=>setDemoOpen(false)} aria-label="Close"><X size={18}/></button><h2 id="campaign-demo-title">Campaign Analyzer Agent demo</h2><p>A video demo is not connected in this prototype. The example report on this page illustrates the kind of campaign summary the agent could provide.</p><button className="device-aside-cta" onClick={()=>setDemoOpen(false)}>Close</button></div></div>}
  </div>
}
