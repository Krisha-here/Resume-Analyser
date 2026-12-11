import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-wrap">
        <Link className="footer-brand" to="/">resumewise</Link>
        <span>Thoughtful tools for your next chapter.</span>
        <span className="footer-note">Your resume is handled securely for analysis.</span>
      </div>
    </footer>
  );
}