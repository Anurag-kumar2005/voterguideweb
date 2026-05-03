import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Calendar, MapPin, CheckCircle, BookOpen, AlertTriangle, Activity } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <motion.nav 
      className="navbar glass-panel"
      initial={{ y: -100, x: "-50%" }}
      animate={{ y: 0, x: "-50%" }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo">
          <motion.div whileHover={{ rotate: 10, scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
            <ShieldCheck size={32} className="logo-icon" />
          </motion.div>
          <span className="logo-text heading-gradient">VoterSmart</span>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/timeline" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Calendar size={18} />
            <span>Timeline</span>
          </NavLink>
          <NavLink to="/booth" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <MapPin size={18} />
            <span>Booth Finder</span>
          </NavLink>
          <NavLink to="/eligibility" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <CheckCircle size={18} />
            <span>Eligibility</span>
          </NavLink>
          <NavLink to="/manifesto" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <BookOpen size={18} />
            <span>Manifestos</span>
          </NavLink>
          <NavLink to="/report" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <AlertTriangle size={18} />
            <span>Report Issue</span>
          </NavLink>
          <NavLink to="/turnout" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Activity size={18} />
            <span>Turnout</span>
          </NavLink>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
