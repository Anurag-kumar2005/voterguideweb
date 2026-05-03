import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Users, TrendingUp, MapPin, Clock } from 'lucide-react';

const mockRegions = [
  { name: 'District 1 (North)', turnout: 68, color: 'var(--accent-primary)' },
  { name: 'District 2 (South)', turnout: 54, color: 'var(--accent-secondary)' },
  { name: 'District 3 (East)', turnout: 72, color: 'var(--accent-success)' },
  { name: 'District 4 (West)', turnout: 45, color: 'var(--accent-tertiary)' },
  { name: 'District 5 (Central)', turnout: 81, color: 'var(--accent-warning)' },
];

const mockUpdates = [
  "District 5 turnout crossed 80%, highest in the region.",
  "Heavy queues reported in District 4, expect delays.",
  "Voting extended by 1 hour in District 2 due to morning weather.",
  "Overall national turnout is 4% higher compared to 2022."
];

const LiveTurnout = () => {
  const [overallTurnout, setOverallTurnout] = useState(0);

  useEffect(() => {
    // Animate the main number on load
    const target = 64.2;
    let current = 0;
    const interval = setInterval(() => {
      current += 1.5;
      if (current >= target) {
        setOverallTurnout(target);
        clearInterval(interval);
      } else {
        setOverallTurnout(Number(current.toFixed(1)));
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-container">
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: '40px' }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '100px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-success)', border: '1px solid rgba(16, 185, 129, 0.2)', marginBottom: '16px', fontSize: '0.9rem', fontWeight: '600' }}>
          <span style={{ display: 'block', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-success)', boxShadow: '0 0 8px var(--accent-success)' }} className="pulse-dot"></span>
          LIVE UPDATES
        </div>
        <h1 className="title-xl heading-gradient">Live Voter Turnout</h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          Real-time statistics on voter participation across the country. Data refreshes every 5 minutes.
        </p>
      </motion.div>

      <div className="grid-auto-fit" style={{ marginBottom: '24px' }}>
        {/* Main Stat Card */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gridColumn: '1 / -1' }}>
          <Activity size={32} color="var(--accent-primary)" style={{ marginBottom: '16px' }} />
          <h2 className="text-muted" style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '600', marginBottom: '8px' }}>National Turnout</h2>
          <div style={{ fontSize: '5rem', fontWeight: '800', lineHeight: '1', color: 'var(--text-primary)', textShadow: '0 0 30px rgba(139, 92, 246, 0.5)' }}>
            {overallTurnout}%
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px', color: 'var(--accent-success)' }}>
            <TrendingUp size={18} /> <span>+4.2% from last election</span>
          </div>
        </motion.div>

        {/* Regional Breakdown */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="glass-panel" style={{ padding: '30px', gridColumn: 'span 2' }}>
          <h3 className="title-md" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}><MapPin size={20} color="var(--accent-secondary)" /> Regional Breakdown</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {mockRegions.map((region, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontWeight: '500' }}>{region.name}</span>
                  <span style={{ fontWeight: '700', color: region.color }}>{region.turnout}%</span>
                </div>
                <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${region.turnout}%` }} 
                    transition={{ duration: 1, delay: 0.3 + (idx * 0.1) }}
                    style={{ height: '100%', background: region.color, borderRadius: '10px' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Live Feed */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column' }}>
          <h3 className="title-md" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}><Clock size={20} color="var(--accent-warning)" /> Recent Updates</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
            {mockUpdates.map((update, idx) => (
              <div key={idx} style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--border-radius-sm)', borderLeft: `3px solid ${idx === 0 ? 'var(--accent-warning)' : 'var(--border-glass)'}` }}>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.5' }}>{update}</p>
                <span className="text-muted" style={{ fontSize: '0.8rem', display: 'block', marginTop: '8px' }}>{idx * 15 + 2} mins ago</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LiveTurnout;
