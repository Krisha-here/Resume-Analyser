import { ArrowDownToLine, ArrowUpRight, Check, CircleHelp, FileText, Lightbulb, Sparkles, Target } from 'lucide-react';
import ScoreCard from './ScoreCard.jsx';
import SkillsSection from './SkillsSection.jsx';

function hasValue(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isSafeReportUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol);
  } catch {
    return false;
  }
}

function DetailList({ title, items, icon: Icon, tone }) {
  const values = Array.isArray(items) ? items : [];
  return (
    <section className="result-section">
      <div className="section-heading"><div><span className="section-overline">PERSONALISED INSIGHT</span><h2>{title}</h2></div></div>
      {values.length ? <div className="detail-list">{values.map((item, index) => <article className="detail-item" key={`${title}-${index}`}><span className={`detail-icon ${tone}`}><Icon size={17} /></span><p>{String(item)}</p></article>)}</div> : <div className="empty-panel"><CircleHelp size={18} /><span>No {title.toLowerCase()} were included in the webhook response.</span></div>}
    </section>
  );
}

export default function ResultsDashboard({ analysis, submittedCandidate }) {
  const candidateName = analysis.candidateName || submittedCandidate?.fullName;
  const email = analysis.email || submittedCandidate?.email;
  const targetRole = analysis.targetRole || submittedCandidate?.targetRole;
  const reportUrl = typeof analysis.reportUrl === 'string' && isSafeReportUrl(analysis.reportUrl) ? analysis.reportUrl : null;
  const hasAnalysis = ['resumeScore', 'jobMatchScore', 'skills', 'experienceSummary', 'strengths', 'improvements', 'recommendations', 'finalVerdict'].some((key) => analysis[key] !== undefined && analysis[key] !== null);

  return (
    <div className="results-dashboard">
      <section className="candidate-overview">
        <div className="candidate-avatar">{candidateName ? candidateName.trim().charAt(0).toUpperCase() : <FileText size={20} />}</div>
        <div className="candidate-copy"><span className="section-overline">CANDIDATE OVERVIEW</span><h2>{candidateName || 'Candidate details not returned'}</h2><p>{email || 'Email not returned'}{targetRole && <><span className="overview-divider">/</span><span className="role-label"><Target size={14} />{targetRole}</span></>}</p></div>
        {reportUrl && <a className="button button-outline report-button" href={reportUrl} target="_blank" rel="noreferrer"><ArrowDownToLine size={17} /> Download report</a>}
      </section>

      {!hasAnalysis && <div className="processing-note"><Sparkles size={19} /><div><strong>Your submission was received.</strong><p>The workflow returned no analysis fields yet. Check the n8n response configuration; this page will show the analysis when those fields are returned.</p></div></div>}

      <section className="result-section scores-section">
        <div className="section-heading"><div><span className="section-overline">YOUR SNAPSHOT</span><h2>At a glance</h2></div><span className="result-note">Scores are provided by your analysis workflow</span></div>
        <div className="scores-grid"><ScoreCard label="Overall resume score" score={analysis.resumeScore} detail="Overall profile strength" /><ScoreCard label="Job match score" score={analysis.jobMatchScore} detail="Alignment with target role" /></div>
      </section>

      <SkillsSection skills={analysis.skills} />

      <section className="result-section">
        <div className="section-heading"><div><span className="section-overline">EXPERIENCE</span><h2>Experience summary</h2></div></div>
        {hasValue(analysis.experienceSummary) ? <div className="summary-panel"><FileText size={19} /><p>{analysis.experienceSummary}</p></div> : <div className="empty-panel"><CircleHelp size={18} /><span>No experience summary was included in the webhook response.</span></div>}
      </section>

      <div className="insight-grid">
        <DetailList title="Strengths" items={analysis.strengths} icon={Check} tone="detail-positive" />
        <DetailList title="Areas for improvement" items={analysis.improvements} icon={Target} tone="detail-attention" />
      </div>
      <DetailList title="Recommendations" items={analysis.recommendations} icon={Lightbulb} tone="detail-purple" />

      <section className="verdict-panel">
        <span className="verdict-icon"><Sparkles size={20} /></span>
        <div><span className="section-overline">THE BIG PICTURE</span><h2>Final verdict</h2>{hasValue(analysis.finalVerdict) ? <p>{analysis.finalVerdict}</p> : <p className="verdict-empty">No final assessment was included in the webhook response.</p>}</div>
        <ArrowUpRight className="verdict-arrow" size={19} />
      </section>
    </div>
  );
}