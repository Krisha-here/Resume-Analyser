import { ArrowRight, BriefcaseBusiness, FileText, Mail, UserRound } from 'lucide-react';
import { useState } from 'react';
import LoadingState from './LoadingState.jsx';
import ResumeUpload, { isValidPdf } from './ResumeUpload.jsx';

const initialValues = { fullName: '', email: '', targetRole: '', jobDescription: '' };

export default function AnalysisForm({ onSubmit, submitting, loadingStep, serverError }) {
  const [values, setValues] = useState(initialValues);
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
    setErrors((current) => ({ ...current, [event.target.name]: '' }));
  }

  function updateFile(file) {
    setResumeFile(file);
    setErrors((current) => ({ ...current, resumeFile: '' }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!values.fullName.trim()) nextErrors.fullName = 'Enter your full name.';
    if (!values.email.trim()) nextErrors.email = 'Enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) nextErrors.email = 'Enter a valid email address.';
    if (!resumeFile) nextErrors.resumeFile = 'Choose a PDF resume to continue.';
    else if (!isValidPdf(resumeFile)) nextErrors.resumeFile = 'This file does not look like a PDF. Choose a .pdf file.';
    else if (resumeFile.size > 10 * 1024 * 1024) nextErrors.resumeFile = 'Your PDF must be smaller than 10 MB.';
    if (!values.targetRole.trim()) nextErrors.targetRole = 'Enter the role you are targeting.';
    if (!values.jobDescription.trim()) nextErrors.jobDescription = 'Add the job description to get a relevant match analysis.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    await onSubmit({ ...values, fullName: values.fullName.trim(), email: values.email.trim(), targetRole: values.targetRole.trim(), jobDescription: values.jobDescription.trim(), resumeFile });
  }

  if (submitting) return <LoadingState step={loadingStep} />;

  return (
    <form className="analysis-form" onSubmit={handleSubmit} noValidate>
      {serverError && <div className="form-alert" role="alert"><strong>We couldn’t complete the analysis.</strong><span>{serverError}</span></div>}
      <div className="form-grid">
        <label className="form-field">
          <span className="field-label">Full name</span>
          <span className={`input-wrap${errors.fullName ? ' has-error' : ''}`}><UserRound size={17} /><input name="fullName" autoComplete="name" placeholder="e.g. Alex Morgan" value={values.fullName} onChange={updateField} aria-invalid={Boolean(errors.fullName)} /></span>
          {errors.fullName && <span className="field-error">{errors.fullName}</span>}
        </label>
        <label className="form-field">
          <span className="field-label">Email address</span>
          <span className={`input-wrap${errors.email ? ' has-error' : ''}`}><Mail size={17} /><input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={updateField} aria-invalid={Boolean(errors.email)} /></span>
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>
      </div>
      <div className="form-field">
        <span className="field-label">Your resume <span className="field-hint">PDF, up to 10 MB</span></span>
        <ResumeUpload file={resumeFile} onChange={updateFile} error={errors.resumeFile} />
      </div>
      <label className="form-field">
        <span className="field-label">Target job role</span>
        <span className={`input-wrap${errors.targetRole ? ' has-error' : ''}`}><BriefcaseBusiness size={17} /><input name="targetRole" placeholder="e.g. Product Designer" value={values.targetRole} onChange={updateField} aria-invalid={Boolean(errors.targetRole)} /></span>
        {errors.targetRole && <span className="field-error">{errors.targetRole}</span>}
      </label>
      <label className="form-field">
        <span className="field-label">Job description</span>
        <span className={`textarea-wrap${errors.jobDescription ? ' has-error' : ''}`}><FileText size={17} /><textarea name="jobDescription" rows="6" placeholder="Paste the job description you have in mind..." value={values.jobDescription} onChange={updateField} aria-invalid={Boolean(errors.jobDescription)} /></span>
        {errors.jobDescription && <span className="field-error">{errors.jobDescription}</span>}
      </label>
      <div className="form-submit-row">
        <p>Your resume is sent securely to the analysis workflow and is not saved in this browser.</p>
        <button className="button button-primary submit-button" type="submit">Analyse My Resume <ArrowRight size={18} /></button>
      </div>
    </form>
  );
}