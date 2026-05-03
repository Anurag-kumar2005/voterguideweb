import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Clock, Users, Navigation } from 'lucide-react';

const BoothFinder = () => {
  const [zipCode, setZipCode] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!zipCode.trim()) return;

    setIsSearching(true);
    setResult(null);

    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      setResult({
        name: 'Central High School Gymnasium',
        address: '123 Education Blvd, District 4',
        distance: '1.2 miles away',
        queueLength: 45, // people
        waitTime: '20 mins',
        status: 'Moderate', // Fast, Moderate, Busy
      });
    }, 1500);
  };

  return (
    <div className="page-container">
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: '40px' }}
      >
        <h1 className="title-xl heading-gradient">Polling Booth Finder</h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          Find your assigned polling station and check live queue wait times before you head out.
        </p>
      </motion.div>

      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <motion.div 
          className="glass-panel" 
          style={{ padding: '30px' }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '16px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={20} color="var(--text-secondary)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                className="glass-input" 
                placeholder="Enter your Zip Code or Voter ID..." 
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                style={{ paddingLeft: '48px', fontSize: '1.1rem' }}
              />
            </div>
            <button type="submit" className="glass-button" disabled={isSearching}>
              {isSearching ? 'Searching...' : 'Find Booth'}
            </button>
          </form>
        </motion.div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              style={{ marginTop: '30px' }}
            >
              <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ padding: '30px', borderBottom: '1px solid var(--border-glass)' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                    <div>
                      <h2 className="title-md" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)' }}>
                        <MapPin size={24} /> {result.name}
                      </h2>
                      <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{result.address}</p>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem', color: 'var(--accent-secondary)' }}>
                        <Navigation size={14} /> {result.distance}
                      </span>
                    </div>
                    <button className="glass-button secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                      Get Directions
                    </button>
                  </div>
                </div>
                
                <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)' }}>
                  <div style={{ flex: 1, padding: '24px', textAlign: 'center', borderRight: '1px solid var(--border-glass)' }}>
                    <Users size={32} color="var(--text-secondary)" style={{ margin: '0 auto 12px' }} />
                    <div style={{ fontSize: '2rem', fontWeight: '800', lineHeight: 1 }}>{result.queueLength}</div>
                    <div className="text-muted" style={{ fontSize: '0.9rem', marginTop: '4px' }}>People in Line</div>
                  </div>
                  <div style={{ flex: 1, padding: '24px', textAlign: 'center', borderRight: '1px solid var(--border-glass)' }}>
                    <Clock size={32} color="var(--accent-warning)" style={{ margin: '0 auto 12px' }} />
                    <div style={{ fontSize: '2rem', fontWeight: '800', lineHeight: 1, color: 'var(--accent-warning)' }}>{result.waitTime}</div>
                    <div className="text-muted" style={{ fontSize: '0.9rem', marginTop: '4px' }}>Est. Wait Time</div>
                  </div>
                  <div style={{ flex: 1, padding: '24px', textAlign: 'center' }}>
                    <div style={{ 
                      width: '32px', height: '32px', borderRadius: '50%', 
                      background: 'var(--accent-warning)', margin: '0 auto 12px',
                      boxShadow: '0 0 15px var(--accent-warning)'
                    }}></div>
                    <div style={{ fontSize: '1.2rem', fontWeight: '700', marginTop: '16px' }}>{result.status}</div>
                    <div className="text-muted" style={{ fontSize: '0.9rem', marginTop: '4px' }}>Current Flow</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BoothFinder;
