import { ArrowRight } from 'lucide-react';
import { button } from '../../styles/volga';
import { useState } from 'react';
import { contactInfo } from '../../data/navigation';

const quoteFields = [
  { name: 'name', label: 'Full name', autoComplete: 'name', placeholder: 'Enter your full name', required: true },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', placeholder: 'name@company.com', required: true },
  { name: 'company', label: 'Company', autoComplete: 'organization', placeholder: 'Your company name', required: true },
  { name: 'phone', label: 'Phone (optional)', type: 'tel', autoComplete: 'tel', placeholder: 'Phone number' },
  { name: 'service', label: 'Service', options: ['Ground-Mount Solar', 'Rooftop Solar CAPEX', 'Rooftop Solar OPEX', 'Battery Energy Storage', 'Other'], required: true, full: true },
  { name: 'details', label: 'Project details', textarea: true, placeholder: 'Share site capacity, location, or project requirements...', required: true, full: true },
];

const careerFields = [
  { name: 'name', label: 'Full Name *', autoComplete: 'name', placeholder: 'Enter your full name', required: true },
  { name: 'email', label: 'Email Address *', type: 'email', autoComplete: 'email', placeholder: 'name@example.com', required: true },
  { name: 'phone', label: 'Phone Number *', type: 'tel', autoComplete: 'tel', placeholder: '+91 XXXXX XXXXX', required: true },
  { name: 'area', label: 'Area of Interest *', options: ['Solar Engineering', 'Operations & Maintenance', 'Project Management', 'Energy Analytics', 'Other Opportunities'], required: true },
  { name: 'resume', label: 'Resume / Portfolio Link', type: 'url', placeholder: 'Paste link to your resume or LinkedIn', full: true },
  { name: 'details', label: 'Tell Us About Yourself *', textarea: true, placeholder: 'Briefly introduce yourself and your experience...', required: true, full: true },
];

const contactFields = [
  { name: 'name', label: 'Name *', autoComplete: 'name', placeholder: 'Enter your name', required: true },
  { name: 'company', label: 'Company', autoComplete: 'organization', placeholder: 'Your company name' },
  { name: 'email', label: 'Email *', type: 'email', autoComplete: 'email', placeholder: 'name@company.com', required: true },
  { name: 'phone', label: 'Phone *', type: 'tel', autoComplete: 'tel', placeholder: '+91 XXXXX XXXXX', required: true },
  { name: 'message', label: 'Message *', textarea: true, placeholder: 'Tell us about your project, partnership, or service request...', required: true, full: true },
];

const fieldControlStyle = `
  w-full min-h-[46px] rounded-xl border border-[#e2d8d5] bg-white px-3.5 py-2.5 text-sm font-medium text-heading
  placeholder:font-normal placeholder:text-[#8b8180] shadow-[0_1px_2px_rgba(23,22,22,0.03)] transition-all
  hover:border-[#cbbcb8] focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10
`;

export default function EnquiryForm({ career = false, contact = false, embedded = false }) {
  const [emailDraft, setEmailDraft] = useState('');
  const fields = career ? careerFields : contact ? contactFields : quoteFields;

  function openEmail(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = career
      ? 'Job enquiry: ' + form.get('area')
      : contact
        ? 'Contact enquiry: ' + form.get('name')
        : 'Quote request: ' + form.get('service');
    const body = fields
      .filter(({ name }) => String(form.get(name)).trim())
      .map(({ name, label }) => label.replace(' (optional)', '').replace(' *', '') + ': ' + String(form.get(name)).trim())
      .join('\r\n\r\n');
    const draft = 'mailto:' + contactInfo.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setEmailDraft(draft);
    window.location.href = draft;
  }

  const wrapperClass = embedded
    ? ''
    : career || contact
      ? 'rounded-2xl border border-[#e8dad7] bg-white p-[clamp(22px,3vw,34px)] shadow-[0_14px_40px_rgba(45,22,22,0.06)]'
      : '';

  return (
    <form
      className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${wrapperClass}`}
      onSubmit={openEmail}
      onChange={() => setEmailDraft('')}
    >
      {fields.map(({ name, label, type = 'text', autoComplete, placeholder, required, options, textarea, full }) => (
        <label key={name} className={`grid gap-1.5 ${full ? 'sm:col-span-2' : ''}`}>
          <span className="text-[13px] font-semibold tracking-[-0.01em] text-heading">{label}</span>
          {options ? (
            <select name={name} required={required} defaultValue="" className={fieldControlStyle}>
              <option value="" disabled>Select one</option>
              {options.map((option) => <option key={option}>{option}</option>)}
            </select>
          ) : textarea ? (
            <textarea
              name={name}
              rows={4}
              maxLength={1000}
              placeholder={placeholder}
              required={required}
              className={`${fieldControlStyle} min-h-[112px] resize-y py-3`}
            />
          ) : (
            <input
              name={name}
              type={type}
              autoComplete={autoComplete}
              placeholder={placeholder}
              maxLength={type === 'url' ? 350 : 150}
              required={required}
              className={fieldControlStyle}
            />
          )}
        </label>
      ))}
      <div className="sm:col-span-2 pt-2 flex flex-col gap-2.5 [&_a]:text-primary-deep [&_a]:underline">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-copy">
            {career ? 'Opens your email draft so you can attach your résumé before sending.' : 'Opens a pre-filled email draft for you to review and send.'}
          </p>
          <button
            className={`${button} group w-full sm:w-auto min-h-[46px] rounded-xl px-6 shadow-[0_6px_18px_rgba(192,2,15,0.2)]`}
            type="submit"
          >
            <span>{career ? 'Submit Application' : contact ? 'Send Inquiry' : 'Open Quote Email'}</span>
            <ArrowRight size={16} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
        {emailDraft && (
          <p role="status" className="text-xs text-copy">
            If your draft didn’t open, <a href={emailDraft}>try opening it again</a> or email <a href={'mailto:' + contactInfo.email}>{contactInfo.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
