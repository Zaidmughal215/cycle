import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Award, Users, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { year: '1987', title: 'The Beginning', desc: 'Founded in a small workshop in Milan by Giovanni Veloce, a former aerospace engineer with a passion for cycling.' },
  { year: '1995', title: 'First Carbon Frame', desc: 'Introduced the world\'s first monocoque carbon fiber frame, revolutionizing bicycle construction.' },
  { year: '2003', title: 'World Championship', desc: 'The Aero One prototype wins its first UCI World Championship, validating our wind tunnel approach.' },
  { year: '2012', title: 'Global Expansion', desc: 'Opened flagship stores in London, Tokyo, and New York, bringing Italian craftsmanship to the world.' },
  { year: '2024', title: 'The Future', desc: 'Launching our most advanced collection yet, featuring AI-optimized frame geometry and sustainable materials.' },
];

const values = [
  {
    icon: Award,
    title: 'Excellence',
    desc: 'We refuse to compromise. Every component, every weld, every paint job must meet our impossible standards.',
  },
  {
    icon: Users,
    title: 'Community',
    desc: 'Our riders are family. We listen, learn, and evolve based on the feedback of those who push our bikes to the limit.',
  },
  {
    icon: Globe,
    title: 'Sustainability',
    desc: 'From recycled carbon fiber to solar-powered factories, we are committed to reducing our environmental footprint.',
  },
  {
    icon: MapPin,
    title: 'Heritage',
    desc: 'Made in Milan since 1987. Our workshop is where tradition meets innovation, where every frame is born from obsession.',
  },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.milestone-item').forEach((item, i) => {
        gsap.fromTo(
          item,
          { x: i % 2 === 0 ? -50 : 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.value-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.1,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={sectionRef} className="pt-32 pb-20">
      <div className="px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <p className="text-veloce-accent text-xs tracking-[0.5em] uppercase mb-4">
            Since 1987
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            OUR STORY
          </h1>
          <p className="text-lg text-white/50 max-w-2xl leading-relaxed">
            What began as one man&apos;s obsession in a Milan workshop has grown into a global 
            symbol of cycling excellence. This is the story of Veloce.
          </p>
        </motion.div>

        <div className="relative mb-32">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10" />
          
          <div className="space-y-24">
            {milestones.map((milestone, i) => (
              <div
                key={milestone.year}
                className={`milestone-item relative flex flex-col md:flex-row items-start gap-8 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <span className="text-veloce-accent text-5xl font-bold">{milestone.year}</span>
                </div>
                
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 bg-veloce-accent rounded-full mt-3" />
                
                <div className="flex-1 pl-12 md:pl-0">
                  <h3 className="text-xl font-medium mb-2">{milestone.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-veloce-accent text-xs tracking-[0.5em] uppercase mb-4">
              What Drives Us
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              OUR VALUES
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="value-card p-8 bg-veloce-gray/30 border border-white/5 hover:border-veloce-accent/20 transition-colors duration-300"
              >
                <value.icon className="w-8 h-8 text-veloce-accent mb-6" />
                <h3 className="text-xl font-medium mb-3">{value.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative h-[500px] overflow-hidden mb-32">
          <img
            src="/images/summit-pro.jpg"
            alt="Workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-veloce-black via-veloce-black/50 to-transparent" />
          <div className="absolute inset-0 flex items-center px-6 lg:px-12">
            <div className="max-w-lg">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-veloce-accent text-xs tracking-[0.5em] uppercase mb-4">
                  The Workshop
                </p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                  WHERE MAGIC HAPPENS
                </h2>
                <p className="text-white/50 leading-relaxed">
                  Our Milan workshop is more than a factory — it is a sanctuary for craftsmen 
                  who have dedicated their lives to the art of bicycle making. Each frame takes 
                  over 40 hours of meticulous handwork to complete.
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: '50+', label: 'Master Craftsmen' },
            { num: '12', label: 'Countries' },
            { num: '25K+', label: 'Bikes Delivered' },
            { num: '100%', label: 'Handmade' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-3xl md:text-4xl font-bold text-veloce-accent mb-2">{stat.num}</p>
              <p className="text-xs tracking-[0.2em] uppercase text-white/40">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
