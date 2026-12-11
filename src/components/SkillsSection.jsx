import { Check, CircleDashed, CircleHelp, Plus, X } from 'lucide-react';

const groups = [
  { key: 'technical', title: 'Identified skills', icon: CircleDashed, tone: 'neutral' },
  { key: 'matching', title: 'Matching skills', icon: Check, tone: 'positive' },
  { key: 'missing', title: 'Skills to build', icon: Plus, tone: 'attention' },
  { key: 'unverified', title: 'Unverified skills', icon: CircleHelp, tone: 'muted' },
];

export default function SkillsSection({ skills }) {
  return (
    <section className="result-section">
      <div className="section-heading"><div><span className="section-overline">ROLE ALIGNMENT</span><h2>Skills analysis</h2></div></div>
      <div className="skills-grid">
        {groups.map(({ key, title, icon: Icon, tone }) => {
          const items = Array.isArray(skills?.[key]) ? skills[key] : [];
          return (
            <article className="skill-group" key={key}>
              <h3><span className={`skill-icon skill-${tone}`}><Icon size={15} /></span>{title}<span className="skill-count">{items.length}</span></h3>
              {items.length ? <ul className="skill-list">{items.map((item, index) => <li key={`${item}-${index}`}>{String(item)}</li>)}</ul> : <p className="empty-detail">No {title.toLowerCase()} returned.</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}