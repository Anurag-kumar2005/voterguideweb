import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, CheckCircle, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="page-container">
      <header className="hero-section" style={{ textAlign: 'center', padding: '80px 0', position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '100px', background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '24px', color: 'var(--accent-primary)', fontWeight: '600' }}>
            <span style={{ display: 'block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-primary)', boxShadow: '0 0 10px var(--accent-primary)' }}></span>
            General Elections 2026
          </div>
          <h1 className="title-xl">
            Empowering Your <br />
            <span className="heading-gradient">Democratic Voice</span>
          </h1>
          <p className="text-muted" style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 40px' }}>
            Your smart, AI-powered companion for navigating the election. From finding your polling booth to understanding manifestos, we've got you covered.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Link to="/eligibility" className="glass-button">
              Check Eligibility <ArrowRight size={18} />
            </Link>
            <Link to="/booth" className="glass-button secondary">
              Find Polling Booth
            </Link>
          </div>
        </motion.div>
      </header>

      <section style={{ padding: '60px 0' }}>
        <h2 className="title-lg" style={{ textAlign: 'center', marginBottom: '40px' }}>Explore Features</h2>
        <div className="grid-auto-fit">
          <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: '32px' }}>
            <Calendar size={40} color="var(--accent-primary)" style={{ marginBottom: '20px' }} />
            <h3 className="title-md">Timeline Tracker</h3>
            <p className="text-muted" style={{ marginBottom: '24px' }}>Never miss an important date. Track voter registration deadlines, debate schedules, and election day.</p>
            <Link to="/timeline" style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>View Timeline <ArrowRight size={16} /></Link>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: '32px' }}>
            <MapPin size={40} color="var(--accent-secondary)" style={{ marginBottom: '20px' }} />
            <h3 className="title-md">Booth & Queue</h3>
            <p className="text-muted" style={{ marginBottom: '24px' }}>Find your assigned polling booth and view estimated real-time queue lengths to plan your visit.</p>
            <Link to="/booth" style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>Find Booth <ArrowRight size={16} /></Link>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: '32px' }}>
            <Bot size={40} color="var(--accent-success)" style={{ marginBottom: '20px' }} />
            <h3 className="title-md">AI Manifesto Simplifier</h3>
            <p className="text-muted" style={{ marginBottom: '24px' }}>Complex political jargon decoded. Understand what each candidate stands for in plain language.</p>
            <Link to="/manifesto" style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>Read Manifestos <ArrowRight size={16} /></Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
