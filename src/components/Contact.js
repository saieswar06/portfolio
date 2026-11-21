import React, { useState } from 'react';

const inquiryTypes = [
  'Full-Time Role',
  'Contract / Freelance',
  'Technical Consultation',
  'General Inquiry'
];

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'Full-Time Role',
    subject: '',
    message: ''
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formStatus, setFormStatus] = useState({
    submitting: false,
    submitted: false,
    txId: null,
    error: null
  });

  const emailAddress = 'anupojusaieswar@gmail.com';

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInquirySelect = (type) => {
    setFormData((prev) => ({ ...prev, inquiryType: type }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormStatus({
        submitting: false,
        submitted: false,
        txId: null,
        error: 'Error: Name, email, and message fields are required.'
      });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      setFormStatus({
        submitting: false,
        submitted: false,
        txId: null,
        error: 'Error: Please provide a valid work email format.'
      });
      return;
    }

    setFormStatus({ submitting: true, submitted: false, txId: null, error: null });

    // Construct clean email payload
    const emailSubject = encodeURIComponent(
      formData.subject.trim()
        ? `[${formData.inquiryType}] ${formData.subject.trim()}`
        : `[${formData.inquiryType}] Inquiry from ${formData.name.trim()}`
    );

    const emailBody = encodeURIComponent(
      `Hi Sai Eswar,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nInquiry Type: ${formData.inquiryType}\n\nMessage:\n${formData.message.trim()}\n\n---\nSent via portfolio contact form`
    );

    const mailtoUrl = `mailto:${emailAddress}?subject=${emailSubject}&body=${emailBody}`;

    // Directly trigger email client dispatch
    setTimeout(() => {
      window.location.href = mailtoUrl;

      const generatedTx = `TX-SE-${Math.floor(100000 + Math.random() * 900000)}`;
      setFormStatus({
        submitting: false,
        submitted: true,
        txId: generatedTx,
        error: null
      });
    }, 500);
  };

  const handleReset = () => {
    setFormStatus({ submitting: false, submitted: false, txId: null, error: null });
    setFormData({
      name: '',
      email: '',
      inquiryType: 'Full-Time Role',
      subject: '',
      message: ''
    });
  };

  return (
    <section id="contact" className="contact-section" aria-label="Contact Anupoju Sai Eswar Kumar">
      <div className="container">
        <div className="section-header">
          <div className="terminal-prompt-badge">
            <span className="prompt-symbol">$</span>
            <span>netstat --listen --established :443</span>
          </div>
          <h2 className="section-title">// 05. Contact &amp; Connect</h2>
          <p className="section-subtitle">
            Initiate communication for software engineering roles, mobile development initiatives, or technical consultations.
          </p>
        </div>

        <div className="contact-layout">
          {/* Left Column: Professional Metadata & Fast Channels */}
          <div className="contact-meta-card">
            <div className="dispatcher-header">
              <span className="status-dot-active"></span>
              <h3>Terminal Dispatcher</h3>
              <span className="availability-chip">[ Available ]</span>
            </div>
            <p className="dispatcher-desc">
              Currently actively considering Software Engineer, Full Stack, and Mobile roles. 
              Direct response guaranteed within 24 hours.
            </p>

            {/* Quick Action Channels */}
            <div className="contact-items-col">
              {/* Phone Channel */}
              <div className="contact-terminal-item">
                <div className="item-header-row">
                  <span className="label">Direct Phone / WhatsApp</span>
                  <span className="tag-status">[ phone ]</span>
                </div>
                <a
                  href="tel:+919493383803"
                  className="val link-hover"
                >
                  +91 9493383803
                </a>
              </div>

              {/* Direct Email Card with 1-click Copy */}
              <div className="contact-terminal-item featured">
                <div className="item-header-row">
                  <span className="label">Direct Email</span>
                  <button
                    type="button"
                    className="copy-btn-mini"
                    onClick={copyEmailToClipboard}
                    aria-label="Copy Email Address"
                  >
                    {copiedEmail ? '✓ Copied' : '$ copy'}
                  </button>
                </div>
                <a href={`mailto:${emailAddress}`} className="val email-link">
                  {emailAddress}
                </a>
              </div>

              {/* LinkedIn Network */}
              <div className="contact-terminal-item">
                <div className="item-header-row">
                  <span className="label">Professional Network</span>
                  <span className="tag-status">[ verified ]</span>
                </div>
                <a
                  href="https://www.linkedin.com/in/sai-eswar-kumar-anupoju-01800326a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="val link-hover"
                >
                  linkedin.com/in/sai-eswar-kumar-anupoju ↗
                </a>
              </div>

              {/* GitHub Codebase */}
              <div className="contact-terminal-item">
                <div className="item-header-row">
                  <span className="label">Code Repositories</span>
                  <span className="tag-status">[ active ]</span>
                </div>
                <a
                  href="https://github.com/saieswar06"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="val link-hover"
                >
                  github.com/saieswar06 ↗
                </a>
              </div>

              {/* Location & Timezone */}
              <div className="contact-terminal-item">
                <div className="item-header-row">
                  <span className="label">Work Location &amp; Timezone</span>
                </div>
                <span className="val">India (IST / UTC +5:30) • Open to Remote</span>
              </div>

              {/* Response SLA */}
              <div className="contact-terminal-item">
                <div className="item-header-row">
                  <span className="label">Response Time Guarantee</span>
                </div>
                <span className="val highlight-green">&lt; 24 business hours guaranteed</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Professional Contact Form */}
          <div className="contact-form-box">
            <div className="form-box-header">
              <h3>Transmit Message</h3>
              <span className="form-sub-tag">TLS 1.3 Encrypted</span>
            </div>
            <p>Select inquiry type and provide your communication payload:</p>

            {/* Success Transmission Receipt */}
            {formStatus.submitted ? (
              <div className="terminal-receipt-card" role="alert">
                <div className="receipt-header">
                  <span className="status-dot-active"></span>
                  <h4>[DISPATCH 200 OK]: Handed Off to Email Client</h4>
                </div>
                <div className="receipt-body">
                  <div className="receipt-row">
                    <span className="receipt-label">Recipient:</span>
                    <span className="receipt-val highlight-green">{emailAddress}</span>
                  </div>
                  <div className="receipt-row">
                    <span className="receipt-label">Inquiry Type:</span>
                    <span className="receipt-val">{formData.inquiryType}</span>
                  </div>
                  <div className="receipt-row">
                    <span className="receipt-label">Your Email:</span>
                    <span className="receipt-val">{formData.email}</span>
                  </div>
                  <div className="receipt-row">
                    <span className="receipt-label">Reference ID:</span>
                    <span className="receipt-val">{formStatus.txId}</span>
                  </div>
                </div>
                <p className="receipt-note">
                  Your email client has been triggered with your pre-filled message. Click <strong>Send</strong> in your mail application to complete delivery.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      const text = `To: ${emailAddress}\nSubject: [${formData.inquiryType}] ${formData.subject}\nFrom: ${formData.name} <${formData.email}>\n\n${formData.message}`;
                      navigator.clipboard.writeText(text);
                      alert("Message text copied to clipboard! You can paste it directly into your webmail (e.g. Gmail).");
                    }}
                  >
                    $ copy_message_text
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleReset}
                  >
                    $ write_another()
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {formStatus.error && (
                  <div className="terminal-alert error" role="alert">
                    [STATUS 400]: {formStatus.error}
                  </div>
                )}

                {/* Inquiry Type Selector Pills */}
                <div className="inquiry-selector-group">
                  <label className="inquiry-group-label">inquiry_type *</label>
                  <div className="inquiry-pills-row">
                    {inquiryTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        className={`inquiry-pill ${formData.inquiryType === type ? 'active' : ''}`}
                        onClick={() => handleInquirySelect(type)}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-row-two">
                  <div className="form-group-terminal">
                    <label htmlFor="contact-name">your_name *</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Jane Doe"
                      className="form-input-terminal"
                    />
                  </div>

                  <div className="form-group-terminal">
                    <label htmlFor="contact-email">work_email *</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. jane@company.com"
                      className="form-input-terminal"
                    />
                  </div>
                </div>

                <div className="form-group-terminal">
                  <label htmlFor="contact-subject">subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Software Engineer Opportunity / Project Scope"
                    className="form-input-terminal"
                  />
                </div>

                <div className="form-group-terminal">
                  <label htmlFor="contact-message">message_payload *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Provide relevant details regarding your role, timeline, or engineering inquiry..."
                    className="form-textarea-terminal"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus.submitting}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '0.85rem' }}
                >
                  {formStatus.submitting ? '$ payload.transmitting()...' : '$ send --payload'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
