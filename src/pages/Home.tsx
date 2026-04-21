import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronRight, Star } from 'lucide-react';
import { bikes } from '../data/bikes';

gsap.registerPlugin(ScrollTrigger);

function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      
      tl.fromTo(
        titleRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }
      )
      .fromTo(
        subtitleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        imageRef.current,
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out' },
        '-=0.8'
      );

      gsap.to(imageRef.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen w-full overflow-hidden">
      <div
        ref={imageRef}
        className="absolute inset-0 w-full h-[120%] -top-[10%]"
      >
        <img
          src="/images/aero-one.jpg"
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-veloce-black/60 via-veloce-black/30 to-veloce-black" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-end pb-24 px-6 lg:px-12">
        <div className="max-w-4xl">
          <p className="text-veloce-accent text-xs tracking-[0.5em] uppercase mb-6">
            Est. 1987 — Milan, Italy
          </p>
          <h1
            ref={titleRef}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight mb-8"
          >
            ENGINEERED
            <br />
            <span className="text-white/40">FOR</span> VELOCITY
          </h1>
          <p
            ref={subtitleRef}
            className="text-lg md:text-xl text-white/60 max-w-xl mb-10 leading-relaxed"
          >
            Where Italian craftsmanship meets cutting-edge aerodynamics. 
            Every pedal stroke becomes poetry.
          </p>
          <div className="flex gap-6">
            <Link
              to="/catalogue"
              className="group inline-flex items-center gap-3 bg-white text-veloce-black px-8 py-4 text-sm tracking-[0.2em] uppercase font-medium hover:bg-veloce-accent transition-colors duration-500"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-3 border border-white/20 text-white px-8 py-4 text-sm tracking-[0.2em] uppercase hover:border-white/50 transition-colors duration-300"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/40">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}

function FeaturedSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.featured-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.15,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const featuredBikes = bikes.slice(0, 3);

  return (
    <section ref={sectionRef} className="py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex justify-between items-end mb-20"
        >
          <div>
            <p className="text-veloce-accent text-xs tracking-[0.5em] uppercase mb-4">
              Featured
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              THE COLLECTION
            </h2>
          </div>
          <Link
            to="/catalogue"
            className="hidden md:flex items-center gap-2 text-sm tracking-[0.2em] uppercase text-white/50 hover:text-white transition-colors group"
          >
            View All
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredBikes.map((bike) => (
            <Link
              key={bike.id}
              to={`/details/${bike.id}`}
              className="featured-card group relative block"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-veloce-gray mb-6">
                <img
                  src={bike.image}
                  alt={bike.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-veloce-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                  <span className="text-xs tracking-[0.2em] uppercase text-veloce-accent">
                    {bike.category}
                  </span>
                  <p className="text-sm text-white/70 mt-2 line-clamp-2">
                    {bike.description}
                  </p>
                </div>
              </div>
              <h3 className="text-xl font-medium mb-1 group-hover:text-veloce-accent transition-colors duration-300">
                {bike.name}
              </h3>
              <p className="text-sm text-white/40">${bike.price.toLocaleString()}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.philosophy-item').forEach((item, i) => {
        gsap.fromTo(
          item,
          { x: i % 2 === 0 ? -60 : 60, opacity: 0 },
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

      gsap.to('.philosophy-image', {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 lg:px-12 bg-veloce-dark">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-veloce-accent text-xs tracking-[0.5em] uppercase mb-6">
              Our Philosophy
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12">
              OBSESSION
              <br />
              IN EVERY DETAIL
            </h2>

            <div className="space-y-12">
              {[
                {
                  num: '01',
                  title: 'Aerodynamic Purity',
                  desc: 'Every tube profile is sculpted in the wind tunnel, not on a computer screen. We test, refine, and test again until drag is minimized to the absolute limit.',
                },
                {
                  num: '02',
                  title: 'Material Mastery',
                  desc: 'Our carbon fiber layup process involves over 400 individual pieces, each placed by hand. The result is a frame that is simultaneously lighter and stronger than anything mass-produced.',
                },
                {
                  num: '03',
                  title: 'Ride Feel',
                  desc: 'Stiffness where you need it, compliance where you want it. Our frames transmit power without punishing the rider. This is the Veloce difference.',
                },
              ].map((item) => (
                <div key={item.num} className="philosophy-item flex gap-6">
                  <span className="text-veloce-accent text-sm font-medium mt-1">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium mb-2">{item.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[600px] lg:h-[800px] overflow-hidden">
            <div className="philosophy-image absolute inset-0 w-full h-[120%] -top-[10%]">
              <img
                src="/images/bike-detail-1.jpg"
                alt="Craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.stat-number').forEach((stat) => {
        const target = parseInt(stat.dataset.value || '0');
        gsap.fromTo(
          stat,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            ease: 'power2.out',
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: stat,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-6 lg:px-12 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { value: '37', suffix: '+', label: 'Years of Excellence' },
            { value: '12', suffix: '', label: 'World Championships' },
            { value: '400', suffix: '+', label: 'Hand-Laid Layers' },
            { value: '6.8', suffix: 'kg', label: 'Lightest Frame' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-3">
                <span className="stat-number" data-value={stat.value}>
                  0
                </span>
                <span className="text-veloce-accent">{stat.suffix}</span>
              </div>
              <p className="text-xs tracking-[0.2em] uppercase text-white/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={sectionRef} className="py-32 px-6 lg:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-veloce-accent text-veloce-accent" />
            ))}
          </div>
          <blockquote className="text-2xl md:text-3xl font-light leading-relaxed mb-8 italic">
            "Riding a Veloce is like discovering a new language. The frame communicates with you in ways 
            no other bike can. It is not just a machine — it is an extension of your will."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-veloce-gray overflow-hidden">
              <img
                src="/images/bike-detail-3.jpg"
                alt="Rider"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium">Marco Rossi</p>
              <p className="text-xs text-white/40">Professional Cyclist, Team Ineos</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="relative py-40 px-6 lg:px-12 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/enduro-beast.jpg"
          alt="CTA Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-veloce-black/70" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-3xl mx-auto text-center"
      >
        <p className="text-veloce-accent text-xs tracking-[0.5em] uppercase mb-6">
          Begin Your Journey
        </p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
          YOUR PERFECT
          <br />
          RIDE AWAITS
        </h2>
        <p className="text-white/60 mb-10 max-w-xl mx-auto">
          Every Veloce is built to order. Configure your dream machine and our master builders 
          will bring it to life in our Milan workshop.
        </p>
        <Link
          to="/catalogue"
          className="inline-flex items-center gap-3 bg-white text-veloce-black px-10 py-5 text-sm tracking-[0.2em] uppercase font-medium hover:bg-veloce-accent transition-colors duration-500"
        >
          Configure Yours
          <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturedSection />
      <PhilosophySection />
      <StatsSection />
      <TestimonialSection />
      <CtaSection />
    </main>
  );
}
