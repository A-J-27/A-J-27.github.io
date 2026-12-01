import { useRef, useState, type FormEvent, type FocusEvent } from 'react'
import { ArrowUpRight, Check, LoaderCircle, Send } from 'lucide-react'
import { site } from '../lib/site'

type Fields = 'name' | 'email' | 'message'

function fieldError(field: HTMLInputElement | HTMLTextAreaElement): string {
  if (!field.value.trim())
    return `Please enter your ${field.name === 'message' ? 'message' : field.name}.`
  if (field.name === 'name' && field.value.trim().length < 2)
    return 'Please enter at least 2 characters.'
  if (field.name === 'email' && field.validity.typeMismatch)
    return 'Please enter a valid email address.'
  if (field.name === 'message' && field.value.trim().length < 10)
    return 'A little more detail, please — at least 10 characters.'
  return ''
}

export function ContactForm() {
  const [status, setStatus] = useState<
    'idle' | 'pending' | 'error' | 'success'
  >('idle')
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({})
  const submitting = useRef(false)

  function validateField(
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const field = event.currentTarget
    setErrors((previous) => ({ ...previous, [field.name]: fieldError(field) }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current || status === 'success') return
    const form = event.currentTarget
    const nextErrors: Partial<Record<Fields, string>> = {}
    for (const name of ['name', 'email', 'message'] as Fields[]) {
      const field = form.elements.namedItem(name) as
        HTMLInputElement | HTMLTextAreaElement
      const error = fieldError(field)
      if (error) nextErrors[name] = error
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      const firstInvalid = form.elements.namedItem(
        Object.keys(nextErrors)[0],
      ) as HTMLElement
      firstInvalid.focus()
      return
    }
    const body = new URLSearchParams()
    new FormData(form).forEach((value, key) => body.append(key, String(value)))
    submitting.current = true
    setStatus('pending')
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok || /\bdata-netlify\s*=/i.test(await response.text()))
        throw new Error('Message was not accepted')
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      submitting.current = false
    }
  }

  return (
    <div className="contact-form-card">
      {status === 'success' ? (
        <div className="form-success" role="status">
          <span className="success-icon">
            <Check size={28} />
          </span>
          <p className="mono">A NEW CONNECTION</p>
          <h3>Message received.</h3>
          <p>
            Thanks for reaching out. I’m looking forward to connecting with you.
          </p>
          <button
            type="button"
            className="button button-secondary"
            onClick={() => {
              setStatus('idle')
              setErrors({})
            }}
          >
            Send another message <ArrowUpRight size={16} />
          </button>
        </div>
      ) : (
        <>
          <div className="form-heading">
            <h3>Drop a message.</h3>
            <Send size={18} />
          </div>
          <form
            name="contact"
            method="POST"
            action="/__forms.html"
            data-netlify="true"
            netlify-honeypot="bot-field"
            noValidate
            aria-busy={status === 'pending'}
            onSubmit={submit}
          >
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>
                Leave this empty
                <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <fieldset disabled={status === 'pending'}>
              <legend className="sr-only">Your message</legend>
              <div className="form-field-row">
                <div className="form-field">
                  <label htmlFor="name">
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="What should I call you?"
                    onBlur={validateField}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="field-error">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="form-field">
                  <label htmlFor="email">
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    placeholder="you@example.com"
                    onBlur={validateField}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="field-error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="message">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={5}
                  placeholder="Tell me what’s on your mind…"
                  onBlur={validateField}
                  aria-invalid={!!errors.message}
                  aria-describedby={
                    errors.message ? 'message-error' : undefined
                  }
                />
                {errors.message && (
                  <p id="message-error" className="field-error">
                    {errors.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="button button-primary form-submit"
              >
                {status === 'pending' ? (
                  <>
                    Sending your message{' '}
                    <LoaderCircle size={17} className="spin" />
                  </>
                ) : (
                  <>
                    Send Message <ArrowUpRight size={17} />
                  </>
                )}
              </button>
            </fieldset>
            <p className="form-privacy">Just a conversation. No spam, ever.</p>
            <p role="status" className="sr-only">
              {status === 'pending' ? 'Sending your message…' : ''}
            </p>
            {status === 'error' && (
              <p className="form-error" role="alert">
                Your message couldn’t be sent. Your details are still here —
                please try again, or{' '}
                <a href={`mailto:${site.email}`}>email me directly</a>.
              </p>
            )}
          </form>
        </>
      )}
    </div>
  )
}
