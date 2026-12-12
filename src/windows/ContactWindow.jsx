import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import { useState, memo } from 'react';
import { contact } from '../data/portfolio';

function ContactWindow() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
    }, 2000);
  };

  return (
    <div className="p-5 space-y-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="space-y-2">
        <div className="flex items-center gap-3 p-2 rounded hover:bg-white/5 transition-colors">
          <Mail size={14} className="text-cyan-400" />
          <div>
            <p className="text-slate-500 text-xs">Email</p>
            <a href={`mailto:${contact.email}`} className="text-white text-xs hover:text-cyan-400 transition-colors">
              {contact.email}
            </a>
          </div>
        </div>
        <div className="flex items-center gap-3 p-2 rounded hover:bg-white/5 transition-colors">
          <Phone size={14} className="text-cyan-400" />
          <div>
            <p className="text-slate-500 text-xs">Phone</p>
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="text-white text-xs hover:text-cyan-400 transition-colors">
              {contact.phone}
            </a>
          </div>
        </div>
        <div className="flex items-center gap-3 p-2 rounded">
          <MapPin size={14} className="text-cyan-400" />
          <div>
            <p className="text-slate-500 text-xs">Location</p>
            <p className="text-white text-xs">{contact.location}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-2 rounded hover:bg-white/5 transition-colors">
          <Github size={14} className="text-cyan-400" />
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="text-white text-xs hover:text-cyan-400 transition-colors">
            github.com/Sanjay282007
          </a>
        </div>
        <div className="flex items-center gap-3 p-2 rounded hover:bg-white/5 transition-colors">
          <Linkedin size={14} className="text-cyan-400" />
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-white text-xs hover:text-cyan-400 transition-colors">
            linkedin.com/in/sanjay-theretipally
          </a>
        </div>
      </motion.div>

      <div className="border-t border-white/10" />

      <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} onSubmit={handleSubmit} className="space-y-2">
        {sent && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-2 rounded bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-xs text-center">
            Message sent!
          </motion.div>
        )}
        <input type="text" placeholder="Your name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-2 py-1.5 rounded text-xs bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400/40" />
        <input type="email" placeholder="Your email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-2 py-1.5 rounded text-xs bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400/40" />
        <textarea placeholder="Your message..." required rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-2 py-1.5 rounded text-xs bg-white/5 border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400/40 resize-none" />
        <button type="submit" className="w-full py-2 rounded-lg bg-gradient-to-r from-cyan-500/30 to-blue-600/30 border border-cyan-400/30 text-cyan-400 text-xs font-semibold hover:from-cyan-500/40 hover:to-blue-600/40 transition-all">
          Send Message
        </button>
      </motion.form>
    </div>
  );
}

export default memo(ContactWindow);
