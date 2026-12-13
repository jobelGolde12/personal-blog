import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { RESUME_URL, site } from '../data/site';

const contactMethods = [
  { title: 'Email', value: site.email, href: `mailto:${site.email}`, note: 'For projects, collaboration and proposals' },
  { title: 'Phone', value: site.phone, href: site.phoneHref, note: 'Best for urgent inquiries' },
  { title: 'GitHub', value: 'github.com/jobelGolde12', href: site.github, note: 'Source code and project history' },
];

const fields = [
  { id: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { id: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { id: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
];

const emptyForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSubmitted(false);
    setError(null);

    try {
      const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

      if (!formEndpoint) {
        setError(`Form service is not configured yet. Please email me directly at ${site.email}.`);
        return;
      }

      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || `Server responded with ${response.status}`);
      }

      setSubmitted(true);
      setFormData(emptyForm);
    } catch (err) {
      console.error('Form error:', err);
      setError(`Failed to send message. Please try again or email me directly at ${site.email}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <SEO
        title="Contact"
        description="Get in touch with Jobel V. Golde for projects, collaboration, and proposals. Reach out via email, phone, or GitHub."
        canonical="https://jobelgolde.com/contact"
      />
      <PageHeader
        title="Contact"
        lead="I’m open to full-time positions, freelance projects and collaboration."
      />

      <div className="wrap grid gap-12 pb-20 md:grid-cols-2 md:gap-16">
        <div className="min-w-0">
          <ul>
            {contactMethods.map((method) => (
              <li key={method.title} className="border-t border-border py-5">
                <h2 className="text-xl">{method.title}</h2>
                <a
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="link link-block break-all"
                >
                  {method.value}
                </a>
                <p className="text-sm text-muted">{method.note}</p>
              </li>
            ))}
          </ul>
          {RESUME_URL && (
            <a href={RESUME_URL} className="btn btn-quiet mt-4">
              Download resume (PDF)
            </a>
          )}
        </div>

        <form onSubmit={handleSubmit} className="min-w-0 space-y-4 border-t border-border pt-5">
          <h2 className="text-xl">Send a message</h2>
          {fields.map((field) => (
            <label key={field.id} className="block text-sm text-text-secondary">
              {field.label}
              <input
                type={field.type}
                name={field.id}
                autoComplete={field.autoComplete}
                value={formData[field.id]}
                onChange={handleChange}
                required
                className="field mt-1.5"
              />
            </label>
          ))}
          <label className="block text-sm text-text-secondary">
            Message
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="6"
              className="field mt-1.5 resize-y"
            />
          </label>

          {error && (
            <p role="alert" className="rounded-lg border border-red-400/40 px-4 py-3 text-sm text-red-200">
              {error}
            </p>
          )}
          <p role="status" className="text-sm text-accent">
            {submitted ? 'Message sent. I’ll get back to you as soon as possible.' : ''}
          </p>

          <button type="submit" disabled={sending} className="btn btn-primary w-full">
            {sending ? 'Sending…' : 'Send message'}
          </button>
        </form>
      </div>
    </>
  );
}
