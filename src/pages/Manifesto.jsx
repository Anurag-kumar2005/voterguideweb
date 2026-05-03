import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, HeartPulse, Briefcase, TreePine, Bot, Sparkles, Scale } from 'lucide-react';

const topics = [
  { id: 'economy', icon: Briefcase, label: 'Economy' },
  { id: 'healthcare', icon: HeartPulse, label: 'Healthcare' },
  { id: 'environment', icon: TreePine, label: 'Environment' },
  { id: 'education', icon: BookOpen, label: 'Education' }
];

const mockData = {
  economy: {
    partyA: {
      raw: "Implement a progressive taxation restructuring to optimize revenue streams while incentivizing localized small-cap business ventures through targeted subsidies and regulatory sandboxes.",
      simple: "Raise taxes on the wealthy to fund programs, and give tax breaks to small local businesses to help them grow."
    },
    partyB: {
      raw: "Focus on deregulation of critical industrial sectors to stimulate free-market competition, coupled with across-the-board marginal tax rate reductions to spur consumer spending.",
      simple: "Lower taxes for everyone and remove rules on big industries to encourage spending and create jobs."
    }
  },
  healthcare: {
    partyA: {
      raw: "Transition towards a single-payer universal healthcare model, phasing out private insurance redundancies and establishing price ceilings on essential pharmaceuticals.",
      simple: "Provide free healthcare for all citizens paid by the government, and strictly limit how much medicines can cost."
    },
    partyB: {
      raw: "Expand Health Savings Accounts (HSAs) and foster cross-state insurance purchasing to drive down premiums through market-driven competition rather than federal mandates.",
      simple: "Keep private health insurance but let companies compete across states to lower your monthly costs."
    }
  },
  environment: {
    partyA: {
      raw: "Enact a comprehensive carbon pricing mechanism and mandate a 100% transition to renewable energy grids by 2035, subsidizing clean-tech manufacturing.",
      simple: "Charge companies a fee for pollution, and switch the whole country to solar and wind power by 2035."
    },
    partyB: {
      raw: "Prioritize energy independence through an 'all-of-the-above' energy portfolio, streamlining permitting for both fossil fuel extraction and next-generation nuclear facilities.",
      simple: "Produce all our own energy at home by using a mix of oil, gas, and new nuclear power plants."
    }
  },
  education: {
    partyA: {
      raw: "Forgive existing federally held student debt and guarantee tuition-free matriculation at public tertiary institutions, funded by reallocation of defense appropriations.",
      simple: "Cancel student loans and make public college free for everyone by using some of the military budget."
    },
    partyB: {
      raw: "Expand school choice initiatives via federally backed educational vouchers, promoting charter school proliferation to induce competitive quality improvements in public districts.",
      simple: "Give parents money (vouchers) to send their kids to any school they choose, including private or charter schools."
    }
  }
};

const Manifesto = () => {
  const [activeTopic, setActiveTopic] = useState('economy');
  const [isSimplified, setIsSimplified] = useState(false);
  const [isSimplifying, setIsSimplifying] = useState(false);

  const handleSimplify = () => {
    if (isSimplified) {
      setIsSimplified(false);
      return;
    }
    
    setIsSimplifying(true);
    setTimeout(() => {
      setIsSimplifying(false);
      setIsSimplified(true);
    }, 1200);
  };

  return (
    <div className="page-container">
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: '40px' }}
      >
        <h1 className="title-xl heading-gradient">AI Manifesto Simplifier</h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          Compare where the major parties stand on key issues. Use AI to cut through the political jargon and understand what it really means for you.
        </p>
      </motion.div>

      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '16px', marginBottom: '24px', scrollbarWidth: 'none' }}>
          {topics.map((topic) => {
            const Icon = topic.icon;
            const isActive = activeTopic === topic.id;
            return (
              <button
                key={topic.id}
                onClick={() => setActiveTopic(topic.id)}
                className={`glass-button ${isActive ? '' : 'secondary'}`}
                style={{ 
                  borderRadius: '100px', 
                  padding: '10px 20px',
                  whiteSpace: 'nowrap',
                  background: isActive ? 'var(--accent-primary)' : 'rgba(255,255,255,0.05)',
                  boxShadow: isActive ? '0 0 20px rgba(139, 92, 246, 0.4)' : 'none'
                }}
              >
                <Icon size={18} /> {topic.label}
              </button>
            );
          })}
        </div>

        {/* AI Action Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', background: 'rgba(139, 92, 246, 0.1)', padding: '16px 24px', borderRadius: 'var(--border-radius-md)', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Bot size={24} color="var(--accent-primary)" />
            <span style={{ fontWeight: '600' }}>Reading level: {isSimplified ? 'Simple (ELI5)' : 'Original Jargon'}</span>
          </div>
          <button 
            className="glass-button" 
            onClick={handleSimplify}
            style={{ 
              background: isSimplified ? 'var(--bg-glass)' : 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              border: isSimplified ? '1px solid var(--border-glass)' : 'none'
            }}
            disabled={isSimplifying}
          >
            {isSimplifying ? (
              <><motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}><Sparkles size={16} /></motion.div> Processing...</>
            ) : isSimplified ? (
              <><Scale size={16} /> Show Original</>
            ) : (
              <><Sparkles size={16} /> Simplify with AI</>
            )}
          </button>
        </div>

        {/* Comparison Panels */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTopic + (isSimplified ? 'simple' : 'raw')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}
          >
            {/* Party A */}
            <div className="glass-panel" style={{ padding: '32px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'var(--accent-secondary)' }}></div>
              <h2 className="title-md" style={{ color: 'var(--accent-secondary)', marginBottom: '20px' }}>Progress Party</h2>
              <div style={{ 
                fontSize: '1.1rem', 
                lineHeight: '1.8', 
                color: isSimplified ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontStyle: isSimplified ? 'normal' : 'italic'
              }}>
                "{isSimplified ? mockData[activeTopic].partyA.simple : mockData[activeTopic].partyA.raw}"
              </div>
            </div>

            {/* Party B */}
            <div className="glass-panel" style={{ padding: '32px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'var(--accent-warning)' }}></div>
              <h2 className="title-md" style={{ color: 'var(--accent-warning)', marginBottom: '20px' }}>Liberty Party</h2>
              <div style={{ 
                fontSize: '1.1rem', 
                lineHeight: '1.8', 
                color: isSimplified ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontStyle: isSimplified ? 'normal' : 'italic'
              }}>
                "{isSimplified ? mockData[activeTopic].partyB.simple : mockData[activeTopic].partyB.raw}"
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Manifesto;
