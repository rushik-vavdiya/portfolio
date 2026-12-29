import { useEffect, useRef, useState } from 'react'
import { AlertCircle, Check, Mail } from 'lucide-react'
import { api } from '../../services/api.js'
import { isPreview } from '../../utils/preview.js'
import { validateContact } from '../../utils/validateContact.js'
import Button from '../common/Button.jsx'

const EMPTY = { name: '', email: '', subject: '', message: '' }

function Field({ name, label, error, multiline, className, ...props }) {
  const Control = multiline ? 'textarea' : 'input'
  return (
    <div className={className}>
      <label htmlFor={`contact-${name}`} className="mb-2 block text-sm font-semibold text-ink">{label}</label>
      <Control
        id={`contact-${name}`}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `contact-${name}-error` : undefined}
        className="field"
        {...props}
      />
      {error && <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  )
}

export default function ContactForm({ copy, text, email, start }) {
  const [values, setValues] = useState({ ...EMPTY, subject: start?.subject ?? '', message: start?.message ?? '' })
  const [applied, setApplied] = useState(start)
  const form = useRef(null)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  // A prepared message chosen on this page fills the form, and keeps anything the visitor wrote.
  if (start && start.key !== applied?.key) {
    setApplied(start)
    setErrors({})
    setStatus('idle')
    setValues((v) => {
      const own = v.message.trim() && v.message !== applied?.message
      return { ...v, subject: start.subject, message: own && start.message ? `${v.message}\n\n${start.message}` : start.message ?? v.message }
    })
  }

  // Bring a prepared form into view, ready for the visitor's name.
  useEffect(() => {
    if (!start?.message) return
    form.current?.scrollIntoView({ block: 'center', behavior: 'instant' })
    form.current?.elements.name.focus({ preventScroll: true })
  }, [start?.key])

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validateContact(values, text)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return e.currentTarget.elements[first].focus()
    const website = e.currentTarget.elements.website.value
    setStatus('sending')
    try {
      if (!isPreview()) await api('/messages', { method: 'POST', body: { ...values, website } })
      setValues(EMPTY)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const mailto = `mailto:${email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`)}`
  if (status === 'sent' || status === 'failed') {
    const sent = status === 'sent'
    const Icon = sent ? Check : AlertCircle
    return (
      <div role="status" className="card card-pad fade-in">
        <span className="icon-tile"><Icon className="size-5" aria-hidden="true" /></span>
        <h2 className="heading mt-5 text-h3">{sent ? text.sentTitle : text.failedTitle}</h2>
        <p className="mt-3 max-w-lg">{sent ? text.sentText : text.failedText}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {!sent && <Button href={mailto} icon={Mail}>{text.openMail}</Button>}
          <Button variant="secondary" onClick={() => setStatus('idle')}>{sent ? text.sendAnother : text.edit}</Button>
        </div>
      </div>
    )
  }

  return (
    <form ref={form} noValidate onSubmit={onSubmit} className="card grid gap-6 p-6 shadow-soft sm:grid-cols-2 sm:p-10">
      <Field name="name" label={text.name} autoComplete="name" value={values.name} error={errors.name} onChange={onChange} />
      <Field name="email" label={text.email} type="email" autoComplete="email" value={values.email} error={errors.email} onChange={onChange} />
      <Field name="subject" label={text.subject} className="sm:col-span-2" placeholder={copy.subjectPlaceholder} value={values.subject} error={errors.subject} onChange={onChange} />
      <Field name="message" label={text.message} className="sm:col-span-2" multiline rows={8} placeholder={copy.messagePlaceholder} value={values.message} error={errors.message} onChange={onChange} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === 'sending'}>{status === 'sending' ? text.sending : copy.submitLabel}</Button>
      </div>
    </form>
  )
}
