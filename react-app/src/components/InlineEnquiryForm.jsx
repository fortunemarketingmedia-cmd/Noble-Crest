import { useRef, useState } from 'react'
import { submitEnquiry } from '../data/config'

/**
 * Inline enquiry form for the redesigned homepage contact section. Calls
 * the same `submitEnquiry` function the existing EnquireModal popup uses —
 * only the markup/styling differs, not the submission behaviour.
 */
export default function InlineEnquiryForm() {
  const [status, setStatus] = useState('idle')
  const openedAt = useRef(Date.now())

  async function onSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.website || Date.now() - openedAt.current < 1500) return
    setStatus('sending')
    try {
      const result = await submitEnquiry({ ...data, source: window.location.href })
      setStatus(result.configured ? 'success' : 'unavailable')
      if (result.configured) form.reset()
    } catch { setStatus('error') }
  }

  if (status === 'success') {
    return <div className="rd-form-success" role="status"><p>Thank you. Your enquiry has been received — a member of our team will be in touch.</p></div>
  }

  return (
    <form className="rd-form-grid" onSubmit={onSubmit}>
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex="-1" autoComplete="off" /></label>
      <label className="rd-field"><span className="rd-label">Full Name</span><input required name="name" autoComplete="name" /></label>
      <label className="rd-field"><span className="rd-label">Email</span><input type="email" name="email" autoComplete="email" /></label>
      <label className="rd-field"><span className="rd-label">Phone</span><input type="tel" required name="phone" autoComplete="tel" /></label>
      <label className="rd-field"><span className="rd-label">Message</span><input name="message" autoComplete="off" /></label>
      {status === 'unavailable' && <p className="form-message warning" role="alert">Online delivery is awaiting the confirmed company endpoint. Your information has not been sent.</p>}
      {status === 'error' && <p className="form-message error" role="alert">The enquiry could not be sent. Please try again later.</p>}
      <button className="rd-btn rd-form-submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send Enquiry'}</button>
    </form>
  )
}
