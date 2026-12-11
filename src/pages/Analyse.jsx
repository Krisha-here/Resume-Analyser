import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AnalysisForm from '../components/AnalysisForm.jsx';
import { submitResume } from '../services/n8nService.js';

export default function Analyse({ onComplete }) {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [loadingStep, setLoadingStep] = useState('uploading');
  const [serverError, setServerError] = useState('');

  async function handleSubmit(candidate) {
    setSubmitting(true);
    setServerError('');
    setLoadingStep('uploading');
    const progressTimer = window.setTimeout(() => setLoadingStep('analysing'), 1400);
    try {
      const result = await submitResume(candidate);
      onComplete(result, candidate);
      navigate('/complete');
    } catch (error) {
      setServerError(error.message || 'An unexpected error occurred. Please try again.');
    } finally {
      window.clearTimeout(progressTimer);
      setSubmitting(false);
    }
  }

  return (
    <section className="analyse-page section-wrap">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Back home</Link>
      <div className="analyse-layout">
        <div className="analyse-intro">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR CAREER, IN FOCUS</span>
          <h1>Let’s find your<br /><span>next advantage.</span></h1>
          <p>Share the role you’re aiming for and we’ll help you see how your experience fits.</p>
          <div className="privacy-note"><ShieldCheck size={19} /><div><strong>Your information stays yours</strong><span>Your resume is sent to the configured analysis workflow. It is never stored in this browser.</span></div></div>
          <div className="form-aside-note"><span>01</span><span>Resume and role details are required for an accurate comparison.</span></div>
        </div>
        <div className="form-panel">
          <div className="form-panel-heading"><span className="form-icon"><ShieldCheck size={20} /></span><div><h2>Build your analysis</h2><p>All fields are required</p></div><span className="form-step-tag">STEP 01 / 01</span></div>
          <AnalysisForm onSubmit={handleSubmit} submitting={submitting} loadingStep={loadingStep} serverError={serverError} />
        </div>
      </div>
    </section>
  );
}