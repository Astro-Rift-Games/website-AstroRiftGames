// src/sections/Contact.jsx
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionHeader, SectionReveal } from '../components/Index';
import { CONTACT_EMAIL } from '../constants';

const EMPTY_FORM = { nombre: '', email: '', mensaje: '' };

const STATUS = {
  idle: 'idle',
  sending: 'sending',
  sent: 'sent',
  error: 'error'
};

const sendContactEmails = async ({ nombre, email, mensaje }) => {
  const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const autoReplyTemplateID = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceID || !templateID || !publicKey) {
    throw new Error('Missing EmailJS environment variables');
  }

  const templateParams = {
    from_name: nombre,
    from_email: email,
    message: mensaje,
    // Still referenced by the EmailJS template from when the form listed attachments.
    attachments_count: 0,
    attachments_info: ''
  };

  await emailjs.send(serviceID, templateID, templateParams, publicKey);

  if (autoReplyTemplateID) {
    try {
      await emailjs.send(serviceID, autoReplyTemplateID, templateParams, publicKey);
    } catch (error) {
      // The studio already received the message, so this is not a failure for the visitor.
      console.warn('Auto-reply failed:', error);
    }
  }
};

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState(STATUS.idle);
  const isSending = status === STATUS.sending;

  const handleChange = ({ target }) => {
    setFormData((previous) => ({ ...previous, [target.name]: target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(STATUS.sending);

    try {
      await sendContactEmails(formData);
      setFormData(EMPTY_FORM);
      setStatus(STATUS.sent);
    } catch (error) {
      console.error('Contact form failed:', error);
      setStatus(STATUS.error);
    }
  };

  const emailLink = (
    <a href={`mailto:${CONTACT_EMAIL}`} className="text-link inline-block">{CONTACT_EMAIL}</a>
  );

  return (
    <section id="contact" className="section section--raised">
      <SectionReveal className="mx-auto grid max-w-6xl grid-cols-1 gap-x-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow={t('contact.eyebrow')}
            title={t('contact.title')}
            subtitle={t('contact.subtitle')}
          />
          <p className="-mt-4 mb-10 leading-7 text-gray-300">
            {t('contact.directEmail')} {emailLink}
          </p>
        </div>

        <div className="lg:col-span-7">
          {status === STATUS.sent ? (
            <div role="status" className="rounded-lg border border-white/15 p-8">
              <h3 className="text-2xl font-bold text-white">{t('contact.success.title')}</h3>
              <p className="mt-3 text-lg text-gray-300">{t('contact.success.description')}</p>
              <button
                type="button"
                onClick={() => setStatus(STATUS.idle)}
                className="btn btn-secondary mt-6"
              >
                {t('contact.success.sendAnother')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="nombre" className="field-label">{t('contact.form.name')}</label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    autoComplete="name"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="field-label">{t('contact.form.email')}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="mensaje" className="field-label">{t('contact.form.message')}</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows="6"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  aria-describedby="mensaje-hint"
                  className="field resize-y"
                />
                <p id="mensaje-hint" className="mt-2 text-base text-gray-400">
                  {t('contact.form.filesHint')}
                </p>
              </div>

              {status === STATUS.error && (
                <p role="alert" className="rounded-md border border-red-400/50 bg-red-500/10 p-4 text-red-200">
                  {t('contact.error')} {emailLink}
                </p>
              )}

              <button type="submit" disabled={isSending} className="btn btn-primary w-full sm:w-auto">
                {isSending ? t('contact.form.sending') : t('contact.form.sendMessage')}
              </button>
            </form>
          )}
        </div>
      </SectionReveal>
    </section>
  );
};

export default Contact;
