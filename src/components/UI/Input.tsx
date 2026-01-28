import { forwardRef } from 'react'
import './Input.css'

export interface BaseFieldProps {
  label?: string
  error?: string
  hint?: string
}

export type InputProps = BaseFieldProps &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & {
    textarea?: false
  }

export type TextareaProps = BaseFieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement> & { textarea: true }

export type FieldProps = InputProps | TextareaProps

export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, FieldProps>(function Input(
  { label, error, hint, className = '', textarea, id, ...props },
  ref,
) {
  const fieldId = id ?? (label ? `field-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined)

  return (
    <div className={`field ${className}`.trim()}>
      {label && (
        <label className="fieldLabel" htmlFor={fieldId}>
          {label}
        </label>
      )}

      {textarea ? (
        <textarea
          {...(props as TextareaProps)}
          id={fieldId}
          ref={ref as React.Ref<HTMLTextAreaElement>}
          className={`fieldControl fieldTextarea ${error ? 'fieldControlError' : ''}`.trim()}
        />
      ) : (
        <input
          {...(props as InputProps)}
          id={fieldId}
          ref={ref as React.Ref<HTMLInputElement>}
          className={`fieldControl ${error ? 'fieldControlError' : ''}`.trim()}
        />
      )}

      {error ? <div className="fieldError">{error}</div> : hint ? <div className="fieldHint">{hint}</div> : null}
    </div>
  )
})

