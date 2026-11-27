import { useEffect, useRef, useState } from 'react'
import { ThumbsDown, ThumbsUp, X } from 'lucide-react'

const reasons=['The offerings were not relevant','The response was unclear','I expected more options','The information seemed incorrect','Other']
function FeedbackDialog({onClose,onSubmit}){
  const ref=useRef(null)
  const [reason,setReason]=useState('')
  const [details,setDetails]=useState('')
  useEffect(()=>{ref.current?.showModal()},[])
  return <dialog ref={ref} className="guide-feedback-dialog" aria-labelledby="guide-feedback-title" onCancel={event=>{event.preventDefault();onClose()}} onClose={onClose}>
    <form onSubmit={event=>{event.preventDefault();if(reason)onSubmit({reason,details:details.trim()})}}>
      <button type="button" className="guide-feedback-close" onClick={onClose} aria-label="Close"><X size={18}/></button>
      <h2 id="guide-feedback-title">What could be better?</h2><p>Tell us why these recommendations weren’t helpful.</p>
      <fieldset><legend>Choose a reason</legend>{reasons.map(item=><label key={item}><input type="radio" name="feedback-reason" checked={reason===item} onChange={()=>setReason(item)}/><span>{item}</span></label>)}</fieldset>
      <label className="guide-feedback-details">Anything else? <span>Optional</span><textarea value={details} onChange={event=>setDetails(event.target.value)} rows="3" maxLength={500}/></label>
      <div className="guide-feedback-footer"><button type="button" onClick={onClose}>Cancel</button><button type="submit" disabled={!reason}>Submit feedback</button></div>
    </form>
  </dialog>
}
export default function RecommendationFeedback(){
 const [feedback,setFeedback]=useState(null),[dialogOpen,setDialogOpen]=useState(false)
 return <div className="guide-feedback"><span>Was this helpful?</span><button type="button" className={feedback?.rating==='up'?'guide-feedback-positive-selected':''} aria-label="Helpful recommendations" aria-pressed={feedback?.rating==='up'} onClick={()=>setFeedback({rating:'up'})}><ThumbsUp size={16} fill={feedback?.rating==='up'?'currentColor':'none'}/></button><button type="button" aria-label="Unhelpful recommendations" aria-pressed={feedback?.rating==='down'} onClick={()=>setDialogOpen(true)}><ThumbsDown size={16} fill={feedback?.rating==='down'?'currentColor':'none'}/></button>{feedback&&<span role="status">Thanks for your feedback</span>}{dialogOpen&&<FeedbackDialog onClose={()=>setDialogOpen(false)} onSubmit={details=>{setFeedback({rating:'down',...details});setDialogOpen(false)}}/>}</div>
}
