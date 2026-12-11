import { ArrowRight, Check, Mail, MailCheck, MailX, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Complete({ analysis, submittedCandidate }) {
  const emailSent = analysis?.emailSent;
  const hasAnalysis = ['resumeScore', 'jobMatchScore', 'skills', 'experienceSummary', 'strengths', 'improvements', 'recommendations', 'finalVerdict'].some((key) => analysis?.[key] !== undefined && analysis?.[key] !== null);
  return (
    <section className="complete-page section-wrap">
      <div className="complete-card">
        <div className="complete-check"><Check size={28} /></div>
        <span className="eyebrow"><span className="eyebrow-dot" /> {hasAnalysis ? 'ANALYSIS COMPLETE' : 'SUBMISSION RECEIVED'}</span>
        <h1>{hasAnalysis ? <>Your next step<br /><span>starts here.</span></> : <>Your submission<br /><span>is in.</span></>}</h1>
        <p className="complete-lede">{hasAnalysis ? 'Your resume has been processed by the analysis workflow. Your results are ready to explore.' : 'The n8n form endpoint accepted your submission. Analysis details will appear here only if the workflow returns them.'}</p>
        {submittedCandidate?.email && <div className="complete-recipient"><Mail size={17} /><span>Submitted for <strong>{submittedCandidate.email}</strong></span></div>}
        <div className={`email-status${emailSent === true ? ' email-success' : emailSent === false ? ' email-failed' : ''}`}>
          {emailSent === true ? <MailCheck size={19} /> : emailSent === false ? <MailX size={19} /> : <Sparkles size={19} />}
          <span>{emailSent === true ? 'Your report email was sent.' : emailSent === false ? 'The workflow did not confirm report email delivery.' : 'Email delivery status was not confirmed by the workflow.'}</span>
        </div>
        <div className="complete-actions">
          <Link className="button button-primary" to="/results">{hasAnalysis ? 'View analysis' : 'View submission'} <ArrowRight size={18} /></Link>
          <Link className="text-link" to="/">Return home</Link>
        </div>
      </div>
      <div className="complete-aside"><span className="complete-aside-icon"><Sparkles size={21} /></span><p>Every next move gets clearer when you know what you bring to the table.</p></div>
    </section>
  );
}