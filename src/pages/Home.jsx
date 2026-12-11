import { ArrowRight, BadgeCheck, BrainCircuit, ChartNoAxesCombined, FileText, MailCheck, SearchCheck, Sparkles, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/FeatureCard.jsx';
import Hero from '../components/Hero.jsx';

const features = [
  { icon: BrainCircuit, title: 'AI Resume Evaluation', description: 'Understand what your resume communicates and where it can be stronger.' },
  { icon: Target, title: 'Job Description Matching', description: 'See how your experience lines up with the role you want.' },
  { icon: SearchCheck, title: 'Skill Gap Detection', description: 'Spot the skills to highlight and the ones worth developing.' },
  { icon: Sparkles, title: 'Personalised Recommendations', description: 'Get practical next steps shaped around your career goals.' },
  { icon: FileText, title: 'Downloadable PDF Report', description: 'Receive a PDF report when your workflow makes one available.' },
  { icon: MailCheck, title: 'Email Delivery', description: 'Your n8n workflow can send the completed report straight to you.' },
];

const steps = [
  { number: '01', icon: FileText, title: 'Share your resume', description: 'Upload your current resume as a PDF. It is sent securely to the analysis workflow.' },
  { number: '02', icon: Target, title: 'Choose your direction', description: 'Add the target role and job description you want your profile compared against.' },
  { number: '03', icon: ChartNoAxesCombined, title: 'Get your insights', description: 'Review your AI-powered analysis and any report delivered by the workflow.' },
];

export default function Home() {
  return (
    <>
      <Hero />
      <section className="features-section" id="features">
        <div className="section-wrap">
          <div className="section-intro"><span className="eyebrow"><span className="eyebrow-dot" /> A BETTER WAY FORWARD</span><h2>Make your next move<br /><span>with intention.</span></h2><p>More than a quick scan. Get a clearer understanding of how your experience meets the opportunity ahead.</p></div>
          <div className="feature-grid">{features.map((feature, index) => <FeatureCard key={feature.title} {...feature} number={String(index + 1).padStart(2, '0')} />)}</div>
        </div>
      </section>
      <section className="how-section" id="how-it-works">
        <div className="section-wrap how-wrap">
          <div className="how-intro"><span className="eyebrow"><span className="eyebrow-dot" /> SIMPLE BY DESIGN</span><h2>Three steps to<br />a stronger story.</h2><p>Bring your resume and a role in mind. We’ll take it from there.</p><Link className="text-link" to="/analyse">Start your analysis <ArrowRight size={17} /></Link></div>
          <div className="steps-list">{steps.map(({ number, icon: Icon, title, description }) => <article className="step-row" key={number}><span className="step-number">{number}</span><span className="step-icon"><Icon size={20} /></span><div><h3>{title}</h3><p>{description}</p></div><BadgeCheck className="step-check" size={19} /></article>)}</div>
        </div>
      </section>
      <section className="closing-cta"><div className="section-wrap closing-wrap"><div><span className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> YOUR NEXT CHAPTER</span><h2>Ready to see what’s possible?</h2><p>Bring your experience into focus.</p></div><Link className="button button-light" to="/analyse">Analyse My Resume <ArrowRight size={18} /></Link></div></section>
    </>
  );
}