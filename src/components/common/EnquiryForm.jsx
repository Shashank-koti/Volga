import { button } from '../../styles/volga';
import { useState } from 'react';
import { contactInfo } from '../../data/navigation';

const quoteFields = [
  { name: 'name', label: 'Full name', autoComplete: 'name', required: true },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', required: true },
  { name: 'company', label: 'Company', autoComplete: 'organization', required: true },
  { name: 'phone', label: 'Phone (optional)', type: 'tel', autoComplete: 'tel' },
  { name: 'service', label: 'Service', options: ['Ground-Mount Solar', 'Rooftop Solar CAPEX', 'Rooftop Solar OPEX', 'Battery Energy Storage', 'Other'], required: true },
  { name: 'details', label: 'Project details', textarea: true, required: true },
];

const careerFields = [
  { name: 'name', label: 'Full Name *', autoComplete: 'name', placeholder: 'Enter your full name', required: true },
  { name: 'email', label: 'Email Address *', type: 'email', autoComplete: 'email', placeholder: 'Enter your email', required: true },
  { name: 'phone', label: 'Phone Number *', type: 'tel', autoComplete: 'tel', placeholder: 'Enter your phone number', required: true },
  { name: 'area', label: 'Area of Interest *', options: ['Solar Engineering', 'Operations & Maintenance', 'Project Management', 'Energy Analytics', 'Other Opportunities'], required: true },
  { name: 'resume', label: 'Resume / Portfolio Link', type: 'url', placeholder: 'Paste your resume link' },
  { name: 'details', label: 'Tell Us About Yourself', textarea: true, placeholder: 'Briefly introduce yourself and your experience...', required: true },
];

const contactFields = [
  { name: 'name', label: 'Name *', autoComplete: 'name', placeholder: 'Enter your name', required: true },
  { name: 'company', label: 'Company', autoComplete: 'organization', placeholder: 'Your company name' },
  { name: 'email', label: 'Email *', type: 'email', autoComplete: 'email', placeholder: 'Enter your email', required: true },
  { name: 'phone', label: 'Phone *', type: 'tel', autoComplete: 'tel', placeholder: 'Enter your phone number', required: true },
  { name: 'message', label: 'Message *', textarea: true, placeholder: 'How can we help you?', required: true },
];

export default function EnquiryForm({ career = false, contact = false }) {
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

  return (
    <form className={`
      grid grid-cols-2 gap-3.5 [&_label]:grid [&_label]:gap-[7px] [&_label]:text-heading [&_label]:text-[length:.875rem]
      [&_label]:font-[750] [&_:is(input,select,textarea)]:w-full [&_:is(input,select,textarea)]:min-h-[45px]
      [&_:is(input,select,textarea)]:[padding:10px_12px] [&_:is(input,select,textarea)]:[border:1px_solid_#d6cfcd]
      [&_:is(input,select,textarea)]:rounded
      [&_:is(input,select,textarea)]:text-heading [&_:is(input,select,textarea)]:text-[length:1rem]
      [&_:is(input,select,textarea)]:[font-weight:500] [&_textarea]:[resize:vertical] form-phone:grid-cols-1
      ${career || contact
        ? 'rounded-[7px] bg-surface [padding:clamp(15px,2.5vw,28px)] [border:1px_solid_var(--brand-line)] [&_:is(input,select,textarea)]:bg-white'
        : '[&_:is(input,select,textarea)]:bg-white/55 [&_:is(input,select,textarea)]:focus:bg-white/85'}
    `} onSubmit={openEmail} onChange={() => setEmailDraft('')}>
      {fields.map(({ name, label, type = 'text', autoComplete, placeholder, required, options, textarea }) => (
        <label key={name} className={textarea || options || type === 'url' ? 'col-span-full' : ''}>
          <span>{label}</span>
          {options ? (
            <select name={name} required={required} defaultValue="">
              <option value="" disabled>Select one</option>
              {options.map((option) => <option key={option}>{option}</option>)}
            </select>
          ) : textarea ? (
            <textarea name={name} rows={4} maxLength={1000} placeholder={placeholder} required={required} />
          ) : (
            <input name={name} type={type} autoComplete={autoComplete} placeholder={placeholder} maxLength={type === 'url' ? 350 : 150} required={required} />
          )}
        </label>
      ))}
      <div className="col-span-full [&_p]:mt-2.5 [&_p]:text-[length:.88rem] [&_a]:text-primary-deep [&_a]:underline">
        <button className={button} type="submit">
          {career ? 'Submit Application' : contact ? 'Send Inquiry' : 'Open Quote Email'}
        </button>
        <p>{career ? 'Your email app opens a draft. You can attach your résumé before sending.' : 'Your email app opens a draft for you to review and send.'}</p>
        {emailDraft && <p role="status">If your draft didn’t open, <a href={emailDraft}>try opening it again</a> or email <a href={'mailto:' + contactInfo.email}>{contactInfo.email}</a>.</p>}
      </div>
    </form>
  );
}
