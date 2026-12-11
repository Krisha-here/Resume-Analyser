import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import Analyse from './pages/Analyse.jsx';
import Complete from './pages/Complete.jsx';
import Home from './pages/Home.jsx';
import Results from './pages/Results.jsx';

export default function App() {
  const [analysis, setAnalysis] = useState(null);
  const [submittedCandidate, setSubmittedCandidate] = useState(null);

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/analyse"
            element={
              <Analyse
                onComplete={(result, candidate) => {
                  setAnalysis(result);
                  setSubmittedCandidate(candidate);
                }}
              />
            }
          />
          <Route
            path="/complete"
            element={<Complete analysis={analysis} submittedCandidate={submittedCandidate} />}
          />
          <Route
            path="/results"
            element={<Results analysis={analysis} submittedCandidate={submittedCandidate} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}