// Adapted from the shadcn/ui Message registry component for the Pine theme.
export function Message({ align = 'start', className = '', ...props }) {
  return <div data-slot="message" data-align={align} className={className} {...props}/>
}
