import { useState } from 'react'
import { CircleDollarSign } from 'lucide-react'
import backIcon from '../../assets/figma/device-detail/431f8.svg'
import guideImage from '../../assets/figma/device-detail/ea8ee.png'
import usersIcon from '../../assets/figma/device-detail/97860.svg'
import headerStar from '../../assets/figma/device-detail/2703e.svg'
import statStar from '../../assets/figma/device-detail/0f33a.svg'
import statUsers from '../../assets/figma/device-detail/10af3.svg'
import statChart from '../../assets/figma/campaign-agent/5b5d5.svg'
import checkIcon from '../../assets/figma/campaign-agent/6232b.svg'
import searchIcon from '../../assets/figma/device-detail/f081e.svg'
import folderIcon from '../../assets/figma/device-detail/8bfab.svg'
import documentIcon from '../../assets/figma/device-detail/74d28.svg'
import userIcon from '../../assets/figma/device-detail/9ed22.svg'
import pineLogo from '../../assets/figma/chargeback/6cda0.png'
import zohoLogo from '../../assets/figma/chargeback/09068.png'
import dhlLogo from '../../assets/figma/chargeback/1c902.png'
import intercomLogo from '../../assets/figma/chargeback/27b01.png'
import './payment-device-detail.css'
import './campaign-agent-detail.css'
import './chargeback.css'

const capabilities=[['Understand disputes instantly','Automatically analyses chargebacks, explains dispute reasons, and identifies the actions required.'],['Gather supporting evidence','Collects transaction records, payment details, and relevant documents to help build your case.'],['Prepare dispute responses','Creates evidence-backed responses for your review, helping you challenge eligible chargebacks with confidence.']]
const steps=[[searchIcon,'Review chargeback','Spots new chargebacks, explains the reason and flags cases close to their deadline.'],[folderIcon,'Gather evidence','Pulls chargeslips, payment records, invoices and delivery proof from your connected tools.'],[documentIcon,'Prepare response','Drafts a rebuttal letter with every document attached, ready for you to check.'],[userIcon,'Approve and submit','You sign and approve the letter. The agent emails it and tracks the case until the bank decides.']]
const connectors=[[pineLogo,'Pine Labs Payments'],[zohoLogo,'ZOHO Books'],[dhlLogo,'DHL Delivery'],[intercomLogo,'Intercom Customer Support']]
function Preview({side=false}){return <div className={side?'campaign-preview-card campaign-preview-side':'campaign-preview-card'}><strong>Pine AI</strong><small>Chargeback Agent</small><p>You have 3 chargebacks requiring attention, worth ₹9,997.</p><p>I've gathered the evidence for CB-24116 and CB-24118. CB-24117 is due first, on 16 Oct.</p><p>I've prepared a response for your review.</p></div>}
export default function ChargebackDetail({onBack,backLabel,onStart,onGuide}){
 const [demo,setDemo]=useState(false)
 return <div className="device-detail campaign-detail chargeback-detail"><header className="device-header"><div><div className="device-breadcrumb"><button onClick={onBack} aria-label={`Back to ${backLabel}`}><img src={backIcon} alt=""/></button><button onClick={onBack}>{backLabel==='Marketplace'?'Discover':backLabel}</button><span>/</span><span>Chargeback Agent</span></div><h1>Chargeback Agent</h1><div className="device-header-meta"><span><img src={usersIcon} alt=""/>1.2k users</span><i/><span><img src={headerStar} alt=""/>4/5 (12 reviews)</span><i/><span><CircleDollarSign size={16}/> ₹12 per chargeback</span></div></div><button className="device-ask" onClick={onGuide}><img src={guideImage} alt=""/> Ask Guide</button></header>
 <div className="device-content"><section className="campaign-hero chargeback-hero"><div className="campaign-hero-copy"><div className="chargeback-tags"><span className="campaign-tag">Risk Management</span><span className="campaign-tag">Payments</span></div><h2>Chargeback Agent</h2><p>Your AI-powered dispute assistant that helps you manage chargebacks effortlessly. It investigates disputed transactions, gathers supporting evidence, and prepares responses to help you protect your earnings.</p><div className="campaign-actions"><button onClick={onStart}>Get started</button><button onClick={()=>setDemo(true)}>Watch demo</button></div></div><div className="campaign-preview" aria-label="Illustrative chargeback summary"><div className="campaign-preview-left"><Preview side/></div><div className="campaign-preview-right"><Preview side/></div><Preview/></div></section>
 <div className="device-layout"><main className="device-main"><section className="device-section"><h2>What is this agent?</h2><p className="campaign-copy">The Chargeback Agent helps you handle payment disputes without the manual effort. It understands why a transaction was disputed, collects relevant evidence, and prepares responses on your behalf—helping you save time and protect your revenue.</p></section><section className="device-section"><h2>What this agent does</h2><div className="campaign-list">{capabilities.map(([title,desc])=><div className="campaign-list-item" key={title}><span className="campaign-icon"><img src={checkIcon} alt=""/></span><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div></section><section className="device-section"><h2>How it works</h2><div className="campaign-list">{steps.map(([icon,title,desc])=><div className="campaign-list-item" key={title}><span className="campaign-icon campaign-step-icon"><img src={icon} alt=""/></span><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div></section></main>
 <aside className="device-aside"><h2>At a glance</h2><div className="device-stats"><div><span className="device-stat-icon device-stat-star"><img src={statStar} alt=""/></span><span>Rating</span><strong>4/5 (12)</strong></div><div><span className="device-stat-icon device-stat-support"><img src={statUsers} alt=""/></span><span>Active installs</span><strong>1.2k users</strong></div><div><span className="device-stat-icon device-stat-price"><img src={statChart} alt=""/></span><span>Success rate</span><strong>100%</strong></div></div><div className="chargeback-connectors"><h2>Connectors used</h2><div>{connectors.map(([logo,name])=><div key={name}><img src={logo} alt=""/><span>{name}</span></div>)}</div></div></aside></div></div>
 {demo&&<div className="device-modal-overlay" onClick={()=>setDemo(false)}><div className="device-modal" role="dialog" aria-modal="true" aria-labelledby="chargeback-demo" onClick={e=>e.stopPropagation()}><h2 id="chargeback-demo">Chargeback Agent demo</h2><p>The preview illustrates how the agent can help prepare a chargeback response.</p><button className="device-aside-cta" onClick={()=>setDemo(false)}>Close</button></div></div>}</div>
}
