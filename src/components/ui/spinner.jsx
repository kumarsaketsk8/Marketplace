// Adapted from the shadcn/ui Spinner registry component for the Pine theme.
import { Loader2Icon } from 'lucide-react'

export function Spinner({ className = '', ...props }) {
  return <Loader2Icon role="status" aria-label="Loading" className={`ui-spinner ${className}`} {...props}/>
}
