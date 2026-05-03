import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ChatAssistant from './components/ChatAssistant';
import Home from './pages/Home';
import Timeline from './pages/Timeline';
import BoothFinder from './pages/BoothFinder';
import Eligibility from './pages/Eligibility';
import Manifesto from './pages/Manifesto';
import ReportIssue from './pages/ReportIssue';
import LiveTurnout from './pages/LiveTurnout';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/booth" element={<BoothFinder />} />
          <Route path="/eligibility" element={<Eligibility />} />
          <Route path="/manifesto" element={<Manifesto />} />
          <Route path="/report" element={<ReportIssue />} />
          <Route path="/turnout" element={<LiveTurnout />} />
        </Routes>
        <ChatAssistant />
      </div>
    </Router>
  );
}

export default App;
