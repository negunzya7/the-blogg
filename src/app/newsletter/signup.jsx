'use client';
import { useState } from 'react';
export default function Newsletter() {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true); setMessage('');
    try {
      const response = await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: new FormData(form).get('email') }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to subscribe.');
      setMessage(result.message); form.reset();
    } catch (error) { setMessage(error.message || 'Unable to subscribe.'); }
    finally { setBusy(false); }
  }
  return <><form className="newsletter-form" onSubmit={submit}><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" name="email" placeholder="Your email address" required maxLength={254}/><button className="primary-button" disabled={busy}>{busy ? 'Saving…' : 'Subscribe'}</button></form><p role="status">{message}</p></>;
}
