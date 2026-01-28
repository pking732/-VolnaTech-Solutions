import type { HTMLAttributes, ReactNode } from 'react'
import './Card.css'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  footer?: ReactNode
}

export function Card({ title, description, footer, className = '', children, ...props }: CardProps) {
  return (
    <div {...props} className={`card ${className}`.trim()}>
      {(title || description) && (
        <div className="cardHead">
          {title && <div className="cardTitle">{title}</div>}
          {description && <div className="cardDesc">{description}</div>}
        </div>
      )}
      {children && <div className="cardBody">{children}</div>}
      {footer && <div className="cardFooter">{footer}</div>}
    </div>
  )
}

