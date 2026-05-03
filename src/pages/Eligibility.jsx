import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight, ArrowLeft } from 'lucide-react';

const Eligibility = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    citizenship: '',
    age: '',
    felony: ''
  });

  const [result, setResult] = useState(null);

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  const checkEligibility = () => {
    // Simple logic
    if (formData.citizenship === 'yes' && formData.age === 'yes' && formData.felony === 'no') {
      setResult('eligible');
    } else {
      setResult('ineligible');
    }
  };

  const updateForm = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <motion.div key="step1" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <h2 className="title-md">Are you a legally recognized citizen?</h2>
            <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
              <button 
                className={`glass-button ${formData.citizenship === 'yes' ? '' : 'secondary'}`} 
                onClick={() => updateForm('citizenship', 'yes')}
                style={{ flex: 1, justifyContent: 'center' }}
              >Yes</button>
              <button 
                className={`glass-button ${formData.citizenship === 'no' ? '' : 'secondary'}`} 
                onClick={() => updateForm('citizenship', 'no')}
                style={{ flex: 1, justifyContent: 'center' }}
              >No</button>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div key="step2" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <h2 className="title-md">Are you 18 years of age or older?</h2>
            <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
              <button 
                className={`glass-button ${formData.age === 'yes' ? '' : 'secondary'}`} 
                onClick={() => updateForm('age', 'yes')}
                style={{ flex: 1, justifyContent: 'center' }}
              >Yes</button>
              <button 
                className={`glass-button ${formData.age === 'no' ? '' : 'secondary'}`} 
                onClick={() => updateForm('age', 'no')}
                style={{ flex: 1, justifyContent: 'center' }}
              >No</button>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div key="step3" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <h2 className="title-md">Do you have any felony convictions that restrict your voting rights?</h2>
            <p className="text-muted" style={{ fontSize: '0.9rem', marginTop: '8px' }}>Requirements vary by state/region.</p>
            <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
              <button 
                className={`glass-button ${formData.felony === 'yes' ? '' : 'secondary'}`} 
                onClick={() => updateForm('felony', 'yes')}
                style={{ flex: 1, justifyContent: 'center' }}
              >Yes</button>
              <button 
                className={`glass-button ${formData.felony === 'no' ? '' : 'secondary'}`} 
                onClick={() => updateForm('felony', 'no')}
                style={{ flex: 1, justifyContent: 'center' }}
              >No</button>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="page-container">
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: '40px' }}
      >
        <h1 className="title-xl heading-gradient">Eligibility Checker</h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          Find out if you meet the requirements to register and vote in the upcoming election.
        </p>
      </motion.div>

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {!result ? (
          <div className="glass-panel" style={{ padding: '40px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', position: 'absolute', top: 0, left: 0, right: 0 }}>
              <motion.div 
                style={{ height: '100%', background: 'var(--accent-primary)' }}
                initial={{ width: 0 }}
                animate={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
            
            <div style={{ minHeight: '180px' }}>
              <AnimatePresence mode="wait">
                {renderStep()}
              </AnimatePresence>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px', borderTop: '1px solid var(--border-glass)', paddingTop: '20px' }}>
              <button 
                className="glass-button secondary" 
                onClick={handlePrev} 
                disabled={step === 1}
                style={{ opacity: step === 1 ? 0.5 : 1 }}
              >
                <ArrowLeft size={16} /> Back
              </button>
              
              {step < 3 ? (
                <button 
                  className="glass-button" 
                  onClick={handleNext}
                  disabled={step === 1 && !formData.citizenship || step === 2 && !formData.age}
                >
                  Next <ArrowRight size={16} />
                </button>
              ) : (
                <button 
                  className="glass-button" 
                  style={{ background: 'var(--accent-success)' }}
                  onClick={checkEligibility}
                  disabled={!formData.felony}
                >
                  Check Status <CheckCircle size={16} />
                </button>
              )}
            </div>
          </div>
        ) : (
          <motion.div 
            className="glass-panel"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ 
              padding: '40px', 
              textAlign: 'center',
              border: `1px solid ${result === 'eligible' ? 'var(--accent-success)' : 'var(--accent-tertiary)'}`
            }}
          >
            {result === 'eligible' ? (
              <>
                <motion.div 
                  initial={{ scale: 0 }} 
                  animate={{ scale: 1 }} 
                  transition={{ type: 'spring', damping: 10, stiffness: 100 }}
                  style={{ marginBottom: '20px', color: 'var(--accent-success)' }}
                >
                  <CheckCircle size={80} style={{ margin: '0 auto' }} />
                </motion.div>
                <h2 className="title-lg" style={{ color: 'var(--accent-success)' }}>You are Eligible!</h2>
                <p className="text-muted" style={{ marginBottom: '24px' }}>
                  Based on your answers, you meet the basic requirements to vote. Make sure you register before the deadline!
                </p>
                <button className="glass-button" style={{ background: 'var(--accent-success)' }}>
                  Register to Vote Now
                </button>
              </>
            ) : (
              <>
                <motion.div 
                  initial={{ scale: 0 }} 
                  animate={{ scale: 1 }} 
                  transition={{ type: 'spring', damping: 10, stiffness: 100 }}
                  style={{ marginBottom: '20px', color: 'var(--accent-tertiary)' }}
                >
                  <XCircle size={80} style={{ margin: '0 auto' }} />
                </motion.div>
                <h2 className="title-lg" style={{ color: 'var(--accent-tertiary)' }}>Not Eligible</h2>
                <p className="text-muted" style={{ marginBottom: '24px' }}>
                  Based on your answers, it seems you do not meet the requirements to vote at this time.
                </p>
                <button className="glass-button secondary" onClick={() => { setResult(null); setStep(1); setFormData({citizenship:'', age:'', felony:''}); }}>
                  Start Over
                </button>
              </>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Eligibility;
