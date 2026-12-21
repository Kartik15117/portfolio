import { useState } from 'react';
import { Copy, ArrowUpRight } from 'lucide-react';
import { profile as p } from '../../data/profile';
export function Contact() {
  const [status, set] = useState('');
  const [sending, setSending] = useState(false);
  const [feedback, report] = useState('');
  return (
    <div>
      <div className="actions">
        <a className="link" href={'mailto:' + p.email}>
          {p.email}
        </a>
        <button
          className="icon"
          aria-label="Copy email"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(p.email);
              set('Email copied.');
            } catch {
              set('Select the email address to copy it manually.');
            }
          }}
        >
          <Copy />
        </button>
        <a href={p.linkedin}>
          LinkedIn <ArrowUpRight />
        </a>
        <a href={p.github}>
          GitHub <ArrowUpRight />
        </a>
      </div>

      <p role="status">{status}</p>
      <form
        method="post"
        action="https://api.web3forms.com/submit"
        aria-busy={sending}
        onSubmit={async (e) => {
          e.preventDefault();
          if (sending) return;
          const form = e.currentTarget;
          const fields = new FormData(form);
          if (fields.get('botcheck')) return;
          const message = String(fields.get('message')).trim();
          if (!message) {
            report('Please enter a message.');
            return;
          }
          fields.set('message', message);
          const controller = new AbortController();
          const timer = window.setTimeout(() => controller.abort(), 20000);
          setSending(true);
          report('Sending your message…');
          try {
            const response = await fetch(form.action, {
              method: 'POST',
              headers: { Accept: 'application/json' },
              body: fields,
              signal: controller.signal,
              credentials: 'omit',
            });
            if (!response.ok) throw new Error();
            const result = await response.json();
            if (result.success !== true) throw new Error();
            form.reset();
            report('Thanks! Your message was submitted.');
          } catch {
            report(
              'Submission couldn’t be confirmed. Your message is still here. You can email me directly using the link above.',
            );
          } finally {
            window.clearTimeout(timer);
            setSending(false);
          }
        }}
      >
        <input
          type="hidden"
          name="access_key"
          value="f7649133-6578-4871-8954-020e889c6c19"
        />
        <input type="hidden" name="subject" value="New portfolio inquiry" />
        <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
        <label>
          Your email
          <input
            type="email"
            name="email"
            required
            maxLength={160}
            autoComplete="email"
            readOnly={sending}
          />
        </label>
        <label>
          Message
          <textarea
            name="message"
            required
            maxLength={3000}
            rows={4}
            readOnly={sending}
          />
        </label>
        <div className="actions">
          <button type="submit" className="btn fill" disabled={sending}>
            {sending ? 'Sending…' : 'Send Message'} <ArrowUpRight />
          </button>
          <small>Web3Forms processes your email and message.</small>
        </div>
      </form>
      <p role="status" className="mt-3">
        {feedback}
      </p>
    </div>
  );
}
