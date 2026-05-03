import { motion } from 'framer-motion';
import { CheckCircle2, Clock, CalendarRange, Users, AlertCircle, FileText, Megaphone } from 'lucide-react';
import './Timeline.css';

const events = [
  {
    id: 1,
    title: 'Voter Registration Opens',
    date: 'Jan 15, 2026',
    description: 'Citizens can start registering to vote or updating their details online or at designated centers.',
    status: 'past',
    icon: <Users size={20} />
  },
  {
    id: 2,
    title: 'Candidate Nominations Close',
    date: 'Mar 10, 2026',
    description: 'Final day for candidates to submit their nomination papers to the Electoral Commission.',
    status: 'past',
    icon: <FileText size={20} />
  },
  {
    id: 3,
    title: 'Manifesto Release Deadline',
    date: 'Apr 05, 2026',
    description: 'All participating political parties must publish their official manifestos.',
    status: 'past',
    icon: <Megaphone size={20} />
  },
  {
    id: 4,
    title: 'National Televised Debates',
    date: 'May 10, 2026',
    description: 'Presidential and Vice-Presidential candidates debate live on national television.',
    status: 'present',
    icon: <Clock size={20} />
  },
  {
    id: 5,
    title: 'Voter Registration Closes',
    date: 'May 15, 2026',
    description: 'Last day to register to vote. No new registrations will be accepted after this date.',
    status: 'future',
    icon: <AlertCircle size={20} />
  },
  {
    id: 6,
    title: 'General Election Day',
    date: 'Jun 05, 2026',
    description: 'Polling booths open from 7 AM to 6 PM. Citizens cast their votes.',
    status: 'future',
    icon: <CalendarRange size={20} />
  },
  {
    id: 7,
    title: 'Results Announcement',
    date: 'Jun 10, 2026',
    description: 'The Electoral Commission officially declares the election results.',
    status: 'future',
    icon: <CheckCircle2 size={20} />
  }
];

const Timeline = () => {
  return (
    <div className="page-container">
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center' }}
      >
        <h1 className="title-xl heading-gradient">Election Timeline</h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          Stay up to date with the complete schedule for the upcoming 2026 General Elections.
        </p>
      </motion.div>

      <div className="timeline-container">
        {events.map((event, index) => (
          <motion.div 
            key={event.id}
            className={`timeline-item ${event.status}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="timeline-dot">
              {event.icon}
            </div>
            <div className="timeline-content glass-panel" style={{ padding: '24px' }}>
              <span className="timeline-date">{event.date}</span>
              <h3 className="timeline-title">{event.title}</h3>
              <p className="timeline-desc">{event.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
