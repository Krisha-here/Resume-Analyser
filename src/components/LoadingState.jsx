import { BrainCircuit, FileUp, LoaderCircle } from 'lucide-react';

export default function LoadingState({ step = 'uploading' }) {
  const analysing = step === 'analysing';
  const ActiveIcon = analysing ? BrainCircuit : FileUp;
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <div className="loading-art"><span className="loading-ring" /><span className="loading-icon"><ActiveIcon size={30} /></span><LoaderCircle className="loading-spinner" size={20} /></div>
      <span className="loading-kicker">YOUR NEXT CHAPTER, IN PROGRESS</span>
      <h2>{analysing ? 'AI is analysing your profile...' : 'Uploading your resume...'}</h2>
      <p>{analysing ? 'We’re comparing your experience with the role you selected.' : 'Sending your PDF securely to the analysis workflow.'}</p>
      <div className="loading-steps"><span className={analysing ? 'step-done' : 'step-current'}>Resume received</span><i /><span className={analysing ? 'step-current' : ''}>Profile analysis</span><i /><span>Report</span></div>
    </div>
  );
}