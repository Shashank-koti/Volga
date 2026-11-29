import { useRef, useState } from 'react';
import { AlertCircle, ArrowRight, FileText, ShieldCheck, Sparkles, TrendingUp, Upload, X } from 'lucide-react';
import AnimatedSection from '../components/common/AnimatedSection';
import ProcurementSystem from '../components/common/ProcurementSystem';
import { contactInfo } from '../data/navigation';
import { procurementData } from '../data/services';
import { button, detailCard, eyebrow, outlineButton, pageWidth, sectionSpacing } from '../styles/volga';

const registrationFields = [
  { name: 'companyName', label: 'Company name', autoComplete: 'organization', placeholder: 'Legal company name', full: true },
  { name: 'firstName', label: 'First name', autoComplete: 'given-name', placeholder: 'First name' },
  { name: 'position', label: 'Position', autoComplete: 'organization-title', placeholder: 'e.g. Sales Director' },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', placeholder: 'name@company.com' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', placeholder: 'Phone number' },
  { name: 'companyDescription', label: 'Company description', placeholder: 'Briefly describe the products or services you supply.', multiline: true, full: true },
];

const considerationIcons = [Sparkles, ShieldCheck, TrendingUp];

const emptyFields = Object.fromEntries(registrationFields.map(({ name }) => [name, '']));
const allowedExtensions = ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.zip'];
const fileSizeLimit = 25 * 1024 * 1024;
const maxFileSizeLabel = '25 MB';
const inputStyle = 'block w-full min-h-[46px] rounded-xl border border-[#e2d8d5] bg-white px-3.5 py-2.5 text-sm text-heading placeholder:text-[#8b8180] shadow-[0_1px_2px_rgba(23,22,22,0.03)] transition-all hover:border-[#cbbcb8] focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10 aria-[invalid=true]:border-primary';

function fieldIssue({ name, label }, value) {
  if (!value.trim()) return label + ' is required.';
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return 'Enter a valid email address.';
  return '';
}

function FieldIssue({ id, children }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-primary-deep" role="alert">
      <AlertCircle size={13} className="shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

function RegistrationField({ field, value, error, onChange }) {
  const { name, label, placeholder, autoComplete, type = 'text', multiline, full } = field;
  const inputId = 'procurement-' + name;
  const errorId = inputId + '-issue';
  const inputProps = {
    id: inputId, name, placeholder, autoComplete, value, onChange, required: true,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
  };

  return (
    <div className={full ? 'min-w-0 sm:col-span-2' : 'min-w-0'}>
      <label htmlFor={inputId} className="mb-1.5 block text-[13px] font-semibold tracking-[-0.01em] text-heading">{label}</label>
      {multiline
        ? <textarea {...inputProps} className={inputStyle + ' min-h-[92px] resize-y'} rows={3} />
        : <input {...inputProps} className={inputStyle} type={type} />}
      {error && <FieldIssue id={errorId}>{error}</FieldIssue>}
    </div>
  );
}

export default function Procurement() {
  const fileInput = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [values, setValues] = useState(emptyFields);
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [errors, setErrors] = useState({});
  const [reviewing, setReviewing] = useState(false);

  const emailBody = reviewing
    ? registrationFields
      .map(({ name, label }) => label + ': ' + values[name].trim())
      .concat('Supporting document: ' + selectedFile.name)
      .join('\r\n\r\n')
    : '';

  function updateField(event) {
    const { name, value } = event.currentTarget;
    setValues((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: '' }));
  }

  function selectFile(file) {
    if (!file) return;
    const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    let issue = '';
    if (!allowedExtensions.includes(extension)) issue = 'Choose a PDF, DOC, DOCX, XLS, XLSX or ZIP file.';
    else if (file.size > fileSizeLimit) issue = 'Choose a file that is ' + maxFileSizeLabel + ' or smaller.';
    setSelectedFile(issue ? null : file);
    setErrors((previous) => ({ ...previous, file: issue }));
  }

  function reviewDetails(event) {
    event.preventDefault();
    const issues = Object.fromEntries(registrationFields
      .map((field) => [field.name, fieldIssue(field, values[field.name])])
      .filter(([, issue]) => issue));
    if (!selectedFile) issues.file = errors.file || 'Choose a supporting document.';
    setErrors(issues);
    const firstInvalid = Object.keys(issues)[0];
    if (firstInvalid) {
      document.getElementById('procurement-' + firstInvalid)?.focus();
      return;
    }
    setReviewing(true);
  }

  return (
    <div className="bg-white">
      {/* 01 & 02. Quality in Every Choice. Every Procurement Decision Starts with Quality. */}
      <section className={`${pageWidth} ${sectionSpacing}`} aria-labelledby="procurement-quality-title">
        <div className="mb-8 max-w-[66ch]">
          <p className={eyebrow}>Procurement Philosophy</p>
          <h1 id="procurement-quality-title">Every Procurement Decision <span className="text-primary">Starts with Quality.</span></h1>
          <p className="mt-3">
            {procurementData.intro} {procurementData.subIntro}
          </p>
          <p className="mt-2">
            At Volga Solar Solutions, procurement follows a structured approach focused on three core considerations:
          </p>
        </div>
        <AnimatedSection as="div" stagger={100} margin="-40px" className="grid grid-cols-3 gap-5 compact:grid-cols-1">
          {procurementData.considerations.map((item, idx) => {
            const Icon = considerationIcons[idx] || Sparkles;
            return (
              <div key={item.title} className={detailCard}>
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-heading">{item.title}</h3>
                <p className="mt-2 text-sm text-copy leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </AnimatedSection>
      </section>

      {/* 03. Sourcing Across the Renewable Energy Ecosystem. (9 Categories Interactive Visual Grid) */}
      <section className="bg-surface [border-block:1px_solid_var(--brand-line)]" aria-labelledby="procurement-categories-title">
        <div className={`${pageWidth} ${sectionSpacing}`}>
          <div className="mb-8">
            <h2 id="procurement-categories-title">Sourcing Across the <span>Renewable Energy Ecosystem.</span></h2>
            <p className="mt-3">
              Our procurement portfolio covers equipment and categories supporting renewable energy infrastructure.
            </p>
          </div>
          <AnimatedSection
            as="div"
            stagger={70}
            margin="-40px"
            className="grid grid-cols-3 gap-5 portfolio-tablet:grid-cols-2 portfolio-phone:grid-cols-1"
          >
            {procurementData.categoryGrid.map(({ number, title, image }, idx) => {
              const isSelected = selectedCategory === idx;
              return (
                <button
                  key={number}
                  type="button"
                  onClick={() => setSelectedCategory(idx)}
                  aria-pressed={isSelected}
                  className={`
                    group text-left overflow-hidden rounded-xl border bg-white transition-all duration-250
                    hover:-translate-y-1 hover:shadow-[0_12px_28px_#2d161614]
                    ${isSelected ? 'border-primary ring-2 ring-primary/20 shadow-[0_12px_28px_#c0020f14]' : 'border-[var(--brand-line)]'}
                  `}
                >
                  <div className="relative aspect-[1.65] overflow-hidden bg-surface">
                    <img
                      src={image}
                      alt={title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-4">
                    <h3 className="text-base font-extrabold text-heading group-hover:text-primary transition-colors">
                      {number}. {title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </AnimatedSection>
        </div>
      </section>

      {/* 04. Building Strong Supplier Partnerships & 05. Become a Vendor Partner */}
      <section className={`${pageWidth} ${sectionSpacing}`} aria-labelledby="vendor-partner-title">
        <div className="mb-8 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-6 rounded-2xl border border-[var(--brand-line)] bg-surface p-[clamp(22px,3.5vw,38px)] compact:grid-cols-1">
          <div className="space-y-3">
            <span className="inline-block rounded-full bg-primary/15 px-3 py-1 text-xs font-bold text-primary-deep">
              Vendor Partnerships
            </span>
            <h2 id="vendor-partner-title" className="text-[length:var(--section-title-size)] font-extrabold text-heading">
              Building Strong Supplier Partnerships.
            </h2>
            <p className="text-sm sm:text-base text-copy leading-relaxed">
              Interested in working with Volga? {procurementData.vendorPartnerships.text} Connect with our procurement team to explore potential vendor partnerships.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--brand-line)] bg-white p-5 space-y-3 shadow-[0_6px_18px_#2d161608]">
            <h3 className="text-lg font-extrabold text-heading">Vendor Partnership Enquiry</h3>
            <p className="text-xs sm:text-sm text-copy">
              {procurementData.vendorPartnerships.ctaText}
            </p>
            <a
              href="#procurement-registration-panel"
              className={`${button} w-full rounded-xl`}
            >
              Contact Our Procurement Team <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Supplier registration form + animated ProcurementSystem */}
        <div
          id="procurement-registration-panel"
          className="grid overflow-hidden rounded-2xl border border-[#e8dad7] bg-white shadow-[0_14px_45px_#4826260a] min-[900px]:grid-cols-[minmax(0,2fr)_minmax(0,3.2fr)] min-[900px]:grid-rows-[auto_1fr]"
        >
          <header className="bg-[#fbf2ef] px-5 pb-5 pt-6 sm:px-8 sm:pt-8 min-[900px]:col-start-1 min-[900px]:row-start-1">
            <div />
            <h2 className="text-[length:clamp(1.5rem,2.2vw,2rem)] font-extrabold leading-tight">Procurement</h2>
            <p className="mt-2 max-w-[33ch] text-[.93rem] leading-relaxed text-copy">
              Partner with Volga Solar Solutions to supply equipment for solar and energy storage projects.
            </p>
          </header>

          <section className="min-w-0 border-t border-[#eee4e1] bg-[#fcfbfa] px-5 py-7 sm:px-9 sm:py-8 min-[900px]:col-start-2 min-[900px]:row-span-2 min-[900px]:row-start-1 min-[900px]:border-l min-[900px]:border-t-0" aria-labelledby="procurement-registration">
            <div className="mb-6">
              <h3 id="procurement-registration" className="text-[1.35rem] font-extrabold tracking-tight text-heading sm:text-[1.5rem]">Supplier registration</h3>
              <p className="mt-1 text-sm text-copy">Share your company details and supporting documents.</p>
            </div>

            {reviewing ? (
              <div className="rounded-xl border border-[#e7d8d4] bg-white p-5 shadow-sm motion-safe:animate-reveal-scale sm:p-6">
                <h4 tabIndex={-1} ref={(heading) => heading?.focus()} className="text-lg font-extrabold outline-none">Supplier details ready for review</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-copy">Open your email draft, attach the selected document, and send it to Volga.</p>
                <dl className="mt-4 grid gap-x-5 gap-y-3 border-y border-[#eee4e1] py-4 text-sm sm:grid-cols-2">
                  {registrationFields.map(({ name, label, multiline }) => (
                    <div key={name} className={multiline ? 'min-w-0 sm:col-span-2' : 'min-w-0'}>
                      <dt className="text-xs text-copy">{label}</dt>
                      <dd className="mt-0.5 whitespace-pre-wrap break-words font-semibold text-heading">{values[name].trim()}</dd>
                    </div>
                  ))}
                  <div className="min-w-0 sm:col-span-2">
                    <dt className="text-xs text-copy">Supporting document</dt>
                    <dd className="mt-0.5 break-words font-semibold text-heading">{selectedFile.name}</dd>
                  </div>
                </dl>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a href={'mailto:' + contactInfo.email + '?subject=Supplier%20registration&body=' + encodeURIComponent(emailBody)} className={`${button} rounded-xl`}>
                    Open email draft <ArrowRight size={16} aria-hidden="true" />
                  </a>
                  <button type="button" className={`${outlineButton} rounded-xl`} onClick={() => setReviewing(false)}>Edit details</button>
                  <button type="button" className={`${outlineButton} rounded-xl`} onClick={() => {
                    setValues(emptyFields);
                    setSelectedFile(null);
                    setReviewing(false);
                  }}>Start over</button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={reviewDetails} className="grid gap-4 sm:grid-cols-2">
                {registrationFields.map((field) => (
                  <RegistrationField key={field.name} field={field} value={values[field.name]} error={errors[field.name]} onChange={updateField} />
                ))}

                <div className="min-w-0 sm:col-span-2">
                  <span className="mb-1.5 block text-[13px] font-semibold tracking-[-0.01em] text-heading">Supporting document</span>
                  <input ref={fileInput} type="file" hidden accept={allowedExtensions.join(',')} onChange={(event) => {
                    selectFile(event.currentTarget.files[0]);
                    event.currentTarget.value = '';
                  }} />
                  <div
                    onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
                    onDragLeave={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false);
                    }}
                    onDrop={(event) => {
                      event.preventDefault();
                      setDragging(false);
                      selectFile(event.dataTransfer.files[0]);
                    }}
                    className={`
                      flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed p-3.5 shadow-[0_1px_2px_rgba(23,22,22,0.02)] transition-all
                      ${dragging || errors.file ? 'border-primary bg-[#fff4f2]' : 'border-[#d9cac6] bg-white hover:border-[#bfa9a4]'}
                    `}
                  >
                    <div className="flex min-w-0 flex-1 basis-52 items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#faeeeb] text-primary-deep">
                        {selectedFile ? <FileText size={18} aria-hidden="true" /> : <Upload size={18} aria-hidden="true" />}
                      </span>
                      <div className="min-w-0">
                        <p className="break-words text-sm font-semibold text-heading">{selectedFile ? selectedFile.name : 'Upload company profile or brochure'}</p>
                        <p id="procurement-file-types" className="mt-0.5 text-xs text-copy">PDF, DOC, DOCX, XLS, XLSX or ZIP · up to {maxFileSizeLabel}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        id="procurement-file"
                        type="button"
                        onClick={() => fileInput.current?.click()}
                        aria-describedby={errors.file ? 'procurement-file-types procurement-file-issue' : 'procurement-file-types'}
                        className="min-h-9 rounded-lg border border-[#e2d4d0] bg-[#fcfaf9] px-3.5 text-xs font-bold text-heading transition-colors hover:border-primary/40 hover:bg-[#fff4f2] hover:text-primary-deep"
                      >
                        {selectedFile ? 'Replace' : 'Choose file'}
                      </button>
                      {selectedFile && (
                        <button type="button" aria-label="Remove file" onClick={() => setSelectedFile(null)} className="grid size-9 place-items-center rounded-lg text-copy hover:bg-[#fff4f2] hover:text-primary-deep">
                          <X size={16} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                  {errors.file && <FieldIssue id="procurement-file-issue">{errors.file}</FieldIssue>}
                </div>

                <div className="pt-2 sm:col-span-2 flex justify-end">
                  <button type="submit" className={`${button} group w-full sm:w-auto min-h-[46px] rounded-xl px-6`}>
                    Review supplier details
                    <ArrowRight size={17} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </section>

          <ProcurementSystem />
        </div>
      </section>
    </div>
  );
}
