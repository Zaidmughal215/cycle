import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <main className="pt-32 pb-20 px-6 lg:px-12 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <p className="text-veloce-accent text-xs tracking-[0.5em] uppercase mb-4">
            Get in Touch
          </p>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            CONTACT
          </h1>
          <p className="text-lg text-white/50 max-w-xl">
            Whether you have questions about our bikes, want to schedule a test ride, 
            or just want to say hello — we would love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-8 mb-12">
              {[
                {
                  icon: MapPin,
                  title: 'Visit Us',
                  lines: ['Via della Moscova 33', '20121 Milan, Italy'],
                },
                {
                  icon: Phone,
                  title: 'Call Us',
                  lines: ['+39 02 1234 5678', 'Mon-Fri, 9am-6pm CET'],
                },
                {
                  icon: Mail,
                  title: 'Email Us',
                  lines: ['info@veloce.com', 'support@veloce.com'],
                },
                {
                  icon: Clock,
                  title: 'Opening Hours',
                  lines: ['Monday - Friday: 9:00 - 18:00', 'Saturday: 10:00 - 14:00'],
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-12 h-12 bg-veloce-accent/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-veloce-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">{item.title}</h3>
                    {item.lines.map((line) => (
                      <p key={line} className="text-sm text-white/50">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="relative h-[300px] bg-veloce-gray overflow-hidden">
              <img
                src="/images/bike-detail-2.jpg"
                alt="Milan Workshop"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-veloce-accent mx-auto mb-2" />
                  <p className="text-sm font-medium">Milan, Italy</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2">
                  Subject
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="sales">Sales & Orders</option>
                  <option value="support">Technical Support</option>
                  <option value="testride">Book a Test Ride</option>
                  <option value="partnership">Partnership</option>
                </select>
              </div>

              <div>
                <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors resize-none"
                  placeholder="Tell us how we can help..."
                />
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className={`w-full flex items-center justify-center gap-3 py-4 text-sm tracking-[0.2em] uppercase font-medium transition-all duration-500 ${
                  isSubmitted
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-veloce-black hover:bg-veloce-accent'
                }`}
              >
                {isSubmitted ? (
                  <>
                    <Check className="w-4 h-4" />
                    Message Sent
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            {
              city: 'London',
              address: '12 Regent Street, Mayfair',
              phone: '+44 20 7123 4567',
            },
            {
              city: 'New York',
              address: '456 Broadway, SoHo',
              phone: '+1 212 555 0123',
            },
            {
              city: 'Tokyo',
              address: '1-1-2 Omotesando, Shibuya',
              phone: '+81 3 1234 5678',
            },
          ].map((location) => (
            <div
              key={location.city}
              className="p-8 bg-veloce-gray/30 border border-white/5 hover:border-veloce-accent/20 transition-colors duration-300"
            >
              <MapPin className="w-6 h-6 text-veloce-accent mb-4" />
              <h3 className="text-lg font-medium mb-2">{location.city}</h3>
              <p className="text-sm text-white/50 mb-1">{location.address}</p>
              <p className="text-sm text-white/50">{location.phone}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
