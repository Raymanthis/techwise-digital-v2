import { AlertCircle } from 'lucide-react'
import { useId, type ComponentProps, type ReactNode } from 'react'

type FieldProps = {
  label: string
  hint?: ReactNode
  error?: string
  /** Marks the field optional: `true` reads "(optional)"; a string is the word to show (from Site copy). */
  optional?: boolean | string
  state?: 'focus'
  className?: string
}

function Meta({ hintId, errId, hint, error }: { hintId: string; errId: string; hint?: ReactNode; error?: string }) {
  return (
    <>
      {hint && !error && <span id={hintId} className="field-hint">{hint}</span>}
      {error && (
        <span id={errId} className="field-error">
          <AlertCircle aria-hidden /> {error}
        </span>
      )}
    </>
  )
}

export function TextField({ label, hint, error, optional, state, className = '', ...input }: FieldProps & Omit<ComponentProps<'input'>, 'className'>) {
  const id = useId()
  const hintId = `${id}-h`
  const errId = `${id}-e`
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id} className="field-label">
        {label}
        {optional && <span className="opt"> ({typeof optional === 'string' ? optional : 'optional'})</span>}
      </label>
      <input
        id={id}
        className={`input ${state ? `is-${state}` : ''}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hint && !error ? hintId : '', error ? errId : ''].filter(Boolean).join(' ') || undefined}
        {...input}
      />
      <Meta hintId={hintId} errId={errId} hint={hint} error={error} />
    </div>
  )
}

export function TextArea({ label, hint, error, optional, className = '', ...input }: FieldProps & Omit<ComponentProps<'textarea'>, 'className'>) {
  const id = useId()
  const hintId = `${id}-h`
  const errId = `${id}-e`
  return (
    <div className={`field ${className}`}>
      <label htmlFor={id} className="field-label">
        {label}
        {optional && <span className="opt"> ({typeof optional === 'string' ? optional : 'optional'})</span>}
      </label>
      <textarea
        id={id}
        className="input"
        aria-invalid={error ? true : undefined}
        aria-describedby={[hint && !error ? hintId : '', error ? errId : ''].filter(Boolean).join(' ') || undefined}
        {...input}
      />
      <Meta hintId={hintId} errId={errId} hint={hint} error={error} />
    </div>
  )
}

export function CheckRow({ children, type = 'checkbox', className = '', ...input }: { children: ReactNode; type?: 'checkbox' | 'radio'; className?: string } & Omit<ComponentProps<'input'>, 'type' | 'className' | 'children'>) {
  return (
    <label className={`check-row ${className}`}>
      <input type={type} className="check" {...input} />
      <span>{children}</span>
    </label>
  )
}
