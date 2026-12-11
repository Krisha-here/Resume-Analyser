import { ArrowLeft, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import ResultsDashboard from '../components/ResultsDashboard.jsx';

export default function Results({ analysis, submittedCandidate }) {
  if (!analysis) {
    return (
      <section className="results-page section-wrap empty-results">
        <div className="empty-results-icon"><Sparkles size={24} /></div>
        <span className="eyebrow"><span className="eyebrow-dot" /> YOUR CAREER, IN FOCUS</span>
        <h1>Your analysis<br /><span>will live here.</span></h1>
        <p>Submit your resume and target role to see your personalised results.</p>
        <Link className="button button-primary" to="/analyse">Start an analysis <ArrowLeft className="arrow-forward" size={17} /></Link>
      </section>
    );
  }

  return (
    <section className="results-page section-wrap">
      <div className="results-topline"><Link to="/complete" className="back-link"><ArrowLeft size={16} /> Submission complete</Link><span className="results-badge"><span /> WORKFLOW RESPONSE</span></div>
      <div className="results-title"><div><span className="eyebrow"><span className="eyebrow-dot" /> YOUR PROFILE, DECODED</span><h1>Your analysis<span>.</span></h1></div><p>Insights provided by your n8n analysis workflow.</p></div>
      <ResultsDashboard analysis={analysis} submittedCandidate={submittedCandidate} />
    </section>
  );
}