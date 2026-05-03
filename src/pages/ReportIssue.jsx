import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle, Upload, MapPin, ShieldAlert } from 'lucide-react';

const ReportIssue = () => {
  const [formData, setFormData] = useState({
    location: '',
    type: '',
    description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.location || !formData.type || !formData.description) return;
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const resetForm = () => {
    setFormData({ location: '', type: '', description: '' });
    setIsSuccess(false);
  };

  return (
    <div className="page-container">
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: '40px' }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '100px', background: 'rgba(244, 63, 94, 0.1)', color: 'var(--accent-tertiary)', border: '1px solid rgba(244, 63, 94, 0.2)', marginBottom: '16px', fontSize: '0.9rem', fontWeight: '600' }}>
          <ShieldAlert size={16} /> CONFIDENTIAL
        </div>
        <h1 className="title-xl heading-gradient">Report an Issue</h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          Help ensure a fair and transparent election process. Report voter suppression, long queues, machine malfunctions, or intimidation.
        </p>
      </motion.div>

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.form 
              key="form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel" 
              style={{ padding: '40px' }}
              onSubmit={handleSubmit}
            >
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Polling Station Location</label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={20} color="var(--text-secondary)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="text" 
                    className="glass-input" 
                    placeholder="E.g. Central High School, District 4" 
                    style={{ paddingLeft: '48px' }}
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Issue Type</label>
                <select 
                  className="glass-input" 
                  style={{ appearance: 'none', background: 'var(--bg-secondary)', cursor: 'pointer' }}
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  required
                >
                  <option value="" disabled>Select an issue category...</option>
                  <option value="queue">Extremely Long Queue (&gt; 2 hours)</option>
                  <option value="machine">Voting Machine Malfunction</option>
                  <option value="intimidation">Voter Intimidation/Harassment</option>
                  <option value="accessibility">Lack of Accessibility for Disabled</option>
                  <option value="other">Other Issue</option>
                </select>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Description</label>
                <textarea 
                  className="glass-input" 
                  placeholder="Please provide details about the issue..." 
                  rows="4"
                  style={{ resize: 'vertical', minHeight: '100px' }}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  required
                ></textarea>
              </div>

              <div style={{ marginBottom: '32px' }}>
                <button type="button" className="glass-button secondary" style={{ width: '100%', justifyContent: 'center', borderStyle: 'dashed' }}>
                  <Upload size={18} /> Optional: Upload Photo/Video
                </button>
              </div>

              <button 
                type="submit" 
                className="glass-button" 
                style={{ width: '100%', justifyContent: 'center', background: 'linear-gradient(135deg, var(--accent-tertiary), #be123c)' }}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting Report...' : <><AlertTriangle size={18} /> Submit Anonymous Report</>}
              </button>
            </motion.form>
          ) : (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel"
              style={{ padding: '60px 40px', textAlign: 'center', border: '1px solid var(--accent-success)' }}
            >
              <motion.div 
                initial={{ scale: 0 }} 
                animate={{ scale: 1 }} 
                transition={{ type: 'spring', damping: 10, stiffness: 100 }}
                style={{ marginBottom: '24px', color: 'var(--accent-success)' }}
              >
                <CheckCircle size={80} style={{ margin: '0 auto' }} />
              </motion.div>
              <h2 className="title-lg" style={{ color: 'var(--accent-success)', marginBottom: '16px' }}>Report Submitted</h2>
              <p className="text-muted" style={{ marginBottom: '32px', fontSize: '1.1rem' }}>
                Thank you for your vigilance. Your report has been securely transmitted to the independent election monitoring committee.
              </p>
              <button className="glass-button secondary" onClick={resetForm}>
                Submit Another Report
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ReportIssue;
