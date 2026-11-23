import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import successCheck from '../../assets/figma/device-detail/callback-success-check.svg'
import './callback-dialog.css'

export default function CallbackDialog({ product, selectedOffer, onClose, onSubmit, onViewRequests }) {
  const dialogRef=useRef(null)
  const [name,setName]=useState('Krishnan'),[phone,setPhone]=useState('9876543210'),[quantity,setQuantity]=useState('1'),[note,setNote]=useState(''),[error,setError]=useState(''),[submitted,setSubmitted]=useState(false)
  const isExternalProvider=product.type==='Partner solution'
  const [sharingConsent,setSharingConsent]=useState(false)
  useEffect(()=>{dialogRef.current?.showModal()},[])
  const submit=e=>{
    e.preventDefault()
    if(!name.trim()){setError('Enter your name.');return}
    if(!/^\d{10}$/.test(phone)){setError('Enter a valid 10-digit mobile number.');return}
    if(product.type==='Pine Labs device'&&!['1','1-5','more than 5'].includes(quantity)){setError('Select a quantity.');return}
    if(isExternalProvider&&!sharingConsent){setError('Please consent to sharing your information before requesting a callback.');return}
    setError('');onSubmit({name:name.trim(),phone,quantity:product.type==='Pine Labs device'?quantity:undefined,note:note.trim(),...(isExternalProvider?{providerDataSharingConsent:true}:{})});setSubmitted(true)
  }
  return <dialog className={`callback-dialog${submitted?' callback-dialog-success':''}`} ref={dialogRef} onClose={onClose} aria-labelledby="callback-title">
    <div className="callback-modal"><button type="button" className="callback-close" onClick={onClose} aria-label="Close"><X size={18}/></button>
      {!submitted?<><h2 id="callback-title">Request a callback</h2><p className="callback-intro">Share your requirements for {product.title}{selectedOffer?` · ${selectedOffer}`:''} and our team will get in touch.</p>
        <form onSubmit={submit} noValidate><div className="callback-fields"><label htmlFor="callback-name"><span className="callback-label">Your name <b>*</b></span><input id="callback-name" value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name" autoComplete="name" autoFocus/></label><label htmlFor="callback-phone"><span className="callback-label">Mobile number <b>*</b></span><input id="callback-phone" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} value={phone} onChange={e=>setPhone(e.target.value.replace(/\D/g,''))} placeholder="Enter 10-digit mobile number"/></label>{product.type==='Pine Labs device'&&<label htmlFor="callback-quantity" className="callback-full"><span className="callback-label">Number of devices <b>*</b></span><select id="callback-quantity" value={quantity} onChange={e=>setQuantity(e.target.value)}><option value="1">1</option><option value="1-5">1-5</option><option value="more than 5">More than 5</option></select></label>}<label htmlFor="callback-note" className="callback-full"><span className="callback-label">Anything else we should know? <small>Optional</small></span><textarea id="callback-note" rows="4" maxLength={300} value={note} onChange={e=>setNote(e.target.value)} placeholder="Tell us about your requirements"/></label></div>
          {isExternalProvider&&<><label className="callback-consent"><input type="checkbox" checked={sharingConsent} onChange={e=>{setSharingConsent(e.target.checked);if(e.target.checked)setError('')}} required/><span>I consent to Pine Labs sharing my business details, transaction history, category and contact details with <strong>{product.provider}</strong> to assess my request. <b aria-hidden="true">*</b></span></label><p className="callback-consent-notice">You can withdraw consent later from Settings → Privacy → Shared info.</p></>}
          {error&&<p className="callback-error" role="alert">{error}</p>}<div className="callback-footer"><div><button className="callback-cancel" type="button" onClick={onClose}>Cancel</button><button className="callback-submit" type="submit">Request callback</button></div></div></form></>:<div className="callback-success" role="status"><div className="callback-success-icon"><img src={successCheck} alt=""/></div><h2 id="callback-title">Your request has been sent successfully.</h2><p className="callback-success-subtitle">{isExternalProvider?`${product.provider} will call you back within 48 hours.`:'PineLabs advisor will call back you within 48 hours.'}</p><button className="callback-submit" onClick={onViewRequests}>Back to marketplace</button></div>}
    </div>
  </dialog>
}
