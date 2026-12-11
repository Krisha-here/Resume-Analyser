import { ArrowDown, ArrowRight, Check, FileText, LockKeyhole, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero section-wrap">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot" /> CAREER CLARITY, STARTS HERE</div>
        <h1>Your Resume.<br />Smarter. Stronger.<br /><span>Career Ready.</span></h1>
        <p className="hero-lede">Get AI-powered insights into your resume, discover skill gaps and understand how well your profile matches your dream job.</p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/analyse">Analyse My Resume <ArrowRight size={18} /></Link>
          <a className="button button-quiet" href="#how-it-works"><span className="play-mark"><ArrowDown size={15} /></span> How It Works</a>
        </div>
        <div className="hero-assurance"><LockKeyhole size={15} /> Your document stays private and secure</div>
      </div>

      <div className="hero-visual" aria-label="A preview of the resume analysis workspace">
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
        <div className="resume-sheet">
          <div className="sheet-topline"><span className="sheet-logo"><FileText size={14} /></span><span className="sheet-menu"><i /><i /><i /></span></div>
          <div className="sheet-name" /><div className="sheet-role" />
          <div className="sheet-rule" />
          <div className="sheet-section-title" />
          <div className="sheet-line wide" /><div className="sheet-line" /><div className="sheet-line short" />
          <div className="sheet-section-title second" />
          <div className="sheet-line wide" /><div className="sheet-line" />
          <div className="sheet-tags"><span /><span /><span /></div>
        </div>
        <div className="insight-chip"><span className="insight-spark"><Sparkles size={16} /></span><span><strong>Made for your next move</strong><small>Role-specific insight, in minutes</small></span><Check className="chip-check" size={17} /></div>
        <div className="visual-caption"><span className="caption-dot" /> A clearer view of your potential</div>
      </div>
      <a className="hero-scroll" href="#features" aria-label="Scroll to features"><ArrowDown size={17} /></a>
    </section>
  );
}