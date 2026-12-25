import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, MapPin, Mail, Globe, CheckCircle, AlertCircle } from 'lucide-react';

interface ContactProps {
  darkMode: boolean;
}

const socialLinks = [
  {
    platform: 'Instagram',
    handle: '@dibas_sanjel',
    url: 'https://instagram.com/dibas_sanjel',
    emoji: '📸',
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-500/10',
    borderColor: 'border-pink-500/20',
    textColor: 'text-pink-400',
    description: 'Follow my journey',
  },
  {
    platform: 'Facebook',
    handle: 'Dibas Sanjel',
    url: 'https://www.facebook.com/khaias.sanjel',
    emoji: '👤',
    color: 'from-blue-600 to-blue-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/20',
    textColor: 'text-blue-400',
    description: 'Connect on Facebook',
  },
  {
    platform: 'LinkedIn',
    handle: 'Dibas Sanjel',
    url: 'https://www.linkedin.com/in/dibas-sanjel-438bb5325 ',
    emoji: '💼',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/20',
    textColor: 'text-cyan-400',
    description: 'Professional network',
  },
  {
    platform: 'Website',
    handle: 'dibassanjel.com.np',
    url: 'https://dibassanjel.com.np',
    emoji: '🌐',
    color: 'from-indigo-500 to-purple-500',
    bgColor: 'bg-indigo-500/10',
    borderColor: 'border-indigo-500/20',
    textColor: 'text-indigo-400',
    description: 'Visit my website',
  },
  {
    platform: 'Email',
    handle: 'dibassanjel91@gmail.com',
    url: 'mailto:dibassanjel91@gmail.com',
    emoji: '✉️',
    color: 'from-green-500 to-teal-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/20',
    textColor: 'text-green-400',
    description: 'Send me an email',
  },
];

const contactInfo = [
  {
    icon: MapPin,
    label: 'Location',
    value: 'Nepal',
    sub: 'Open to remote opportunities',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'dibassanjel@gmail.com',
    sub: 'Typically replies within 24hrs',
  },
  {
    icon: Globe,
    label: 'Website',
    value: 'dibasssanjel.com.np',
    sub: 'My personal hub',
  },
];

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function Contact({ darkMode }: ContactProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, margin: '-80px' });

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.trim().length < 10)
      newErrors.message = 'Message must be at least 10 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setFormStatus('sending');
    // Simulate sending
    await new Promise((r) => setTimeout(r, 1500));
    setFormStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormStatus('idle'), 4000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const inputClass = (field: string) => `
    w-full px-4 py-3.5 rounded-xl text-sm font-medium border outline-none transition-all duration-300
    ${errors[field] ? 'border-red-500/60 focus:border-red-500' : darkMode
      ? 'bg-gray-800/60 border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500 focus:bg-gray-800'
      : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-400 focus:bg-white'
    }
  `;

  return (
    <section
      id="contact"
      className={`py-24 lg:py-32 transition-colors duration-500 ${
        darkMode ? 'bg-gray-950' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className={`inline-block text-xs font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-4 ${
              darkMode ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
            }`}
          >
            Contact
          </span>
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins tracking-tight mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p
            className={`max-w-2xl mx-auto text-base leading-relaxed ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            I'm open to collaborations, opportunities, and tech-related discussions. Whether you have
            a project idea, want to connect, or just say hi — feel free to reach out through any
            platform below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Contact info + social links */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Contact Info */}
            <div className="space-y-4">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all hover:-translate-y-1 ${
                      darkMode
                        ? 'bg-gray-900/60 border-gray-800 hover:border-gray-700'
                        : 'bg-gray-50 border-gray-100 hover:border-gray-200 hover:shadow-sm'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        darkMode ? 'bg-indigo-500/10 border border-indigo-500/20' : 'bg-indigo-50 border border-indigo-100'
                      }`}
                    >
                      <Icon size={18} className="text-indigo-500" />
                    </div>
                    <div>
                      <p className={`text-xs font-semibold uppercase tracking-wider mb-0.5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        {info.label}
                      </p>
                      <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {info.value}
                      </p>
                      <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        {info.sub}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Social Links */}
            <div>
              <h3 className={`text-sm font-bold mb-4 uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Connect With Me
              </h3>
              <div className="space-y-3">
                {socialLinks.map((link, i) => (
                  <motion.a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.08 }}
                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg group ${
                      darkMode
                        ? `${link.bgColor} ${link.borderColor} hover:border-opacity-50`
                        : `bg-white border-gray-100 hover:${link.borderColor} hover:shadow-indigo-50`
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${link.bgColor} border ${link.borderColor}`}
                    >
                      {link.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {link.platform}
                      </p>
                      <p className={`text-xs truncate ${darkMode ? link.textColor : 'text-gray-500'}`}>
                        {link.handle}
                      </p>
                    </div>
                    <div
                      className={`text-xs font-medium px-3 py-1 rounded-lg border transition-all ${
                        darkMode
                          ? `${link.bgColor} ${link.textColor} ${link.borderColor}`
                          : 'bg-gray-50 text-gray-500 border-gray-200'
                      } group-hover:scale-105`}
                    >
                      Visit →
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div
              className={`relative p-6 sm:p-8 rounded-3xl border ${
                darkMode
                  ? 'bg-gray-900/60 border-gray-800'
                  : 'bg-gray-50 border-gray-200 shadow-sm'
              }`}
            >
              {/* Decorative gradient */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-indigo-500/5 blur-2xl" />
                <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-purple-500/5 blur-2xl" />
              </div>

              <h3
                className={`text-xl font-bold mb-2 relative ${darkMode ? 'text-white' : 'text-gray-900'}`}
              >
                Send a Message
              </h3>
              <p className={`text-sm mb-6 relative ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                I'll get back to you as soon as possible.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 relative">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Your Name *
                  </label>
                  <input
                    name="name"
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Dibas Sanjel"
                    className={inputClass('name')}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Email Address *
                  </label>
                  <input
                    name="email"
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass('email')}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Message *
                  </label>
                  <textarea
                    name="message"
                    id="contact-message"
                    rows={5}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hi Dibas, I'd love to connect and discuss..."
                    className={`${inputClass('message')} resize-none`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="text-red-400 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle size={10} /> {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <motion.button
                  type="submit"
                  disabled={formStatus === 'sending' || formStatus === 'success'}
                  className={`w-full py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                    formStatus === 'success'
                      ? 'bg-green-500 text-white cursor-default'
                      : 'btn-primary text-white cursor-pointer'
                  } disabled:opacity-80`}
                  whileHover={formStatus === 'idle' ? { scale: 1.02, y: -2 } : {}}
                  whileTap={formStatus === 'idle' ? { scale: 0.98 } : {}}
                >
                  {formStatus === 'sending' ? (
                    <>
                      <motion.div
                        role="status"
                        aria-live="polite"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Sending...
                    </>
                  ) : formStatus === 'success' ? (
                    <>
                      <CheckCircle size={16} />
                      Message Sent Successfully!
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </motion.button>

                {formStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-sm text-green-400 flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={14} />
                    Thanks! I'll get back to you soon.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
