import { FileText, Upload, X } from 'lucide-react';
import { useRef, useState } from 'react';

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function isValidPdf(file) {
  return Boolean(file && file.name.toLowerCase().endsWith('.pdf') && (!file.type || file.type === 'application/pdf'));
}

export default function ResumeUpload({ file, onChange, error }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  function chooseFile(nextFile) {
    if (nextFile) onChange(nextFile);
  }

  return (
    <div className="upload-field">
      <input
        ref={inputRef}
        className="visually-hidden"
        type="file"
        accept="application/pdf,.pdf"
        aria-label="Upload resume PDF"
        onChange={(event) => {
          chooseFile(event.target.files?.[0]);
          event.target.value = '';
        }}
      />
      {file ? (
        <div className="file-selected">
          <span className="file-icon"><FileText size={21} /></span>
          <span className="file-details"><strong>{file.name}</strong><small>PDF document · {formatFileSize(file.size)}</small></span>
          <button className="icon-button remove-file" type="button" aria-label="Remove resume" onClick={() => onChange(null)}><X size={18} /></button>
          <button className="replace-file" type="button" onClick={() => inputRef.current?.click()}>Replace</button>
        </div>
      ) : (
        <button
          className={`upload-dropzone${isDragging ? ' is-dragging' : ''}`}
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            chooseFile(event.dataTransfer.files?.[0]);
          }}
        >
          <span className="upload-icon"><Upload size={19} /></span>
          <strong>Drop your resume here, or <span>browse</span></strong>
          <small>PDF only · Up to 10 MB</small>
        </button>
      )}
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  );
}