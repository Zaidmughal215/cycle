import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  ShoppingBag,
  Check,
  Weight,
  Settings,
  Circle,
  Ruler,
  Frame,
} from 'lucide-react';
import { bikes } from '../data/bikes';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

export default function Details() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const bike = bikes.find((b) => b.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const { addItem, triggerFlyAnimation } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (!detailsRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.spec-item').forEach((item, i) => {
        gsap.fromTo(
          item,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.1,
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.feature-item').forEach((item, i) => {
        gsap.fromTo(
          item,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.1,
          }
        );
      });
    }, detailsRef);

    return () => ctx.revert();
  }, []);

  if (!bike) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white/50">Bike not found</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    // Trigger flying animation
    if (addButtonRef.current) {
      const rect = addButtonRef.current.getBoundingClientRect();
      triggerFlyAnimation(rect, bike.image);
    }

    // Add to cart
    addItem({
      id: bike.id,
      name: bike.name,
      price: bike.price,
      image: bike.image,
      color: bike.colors[selectedColor],
      colorName: bike.colorNames[selectedColor],
    });

    // Show success state
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % bike.gallery.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + bike.gallery.length) % bike.gallery.length);
  };

  const specIcons = [
    { icon: Frame, label: 'Frame', value: bike.specs.frame },
    { icon: Settings, label: 'Groupset', value: bike.specs.groupset },
    { icon: Circle, label: 'Wheels', value: bike.specs.wheels },
    { icon: Weight, label: 'Weight', value: bike.specs.weight },
    { icon: Ruler, label: 'Geometry', value: bike.specs.geometry },
  ];

  return (
    <main ref={detailsRef} className="pt-24 pb-20 min-h-screen">
      <div className="px-6 lg:px-12">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/catalogue')}
          className="flex items-center gap-2 text-sm tracking-[0.2em] uppercase text-white/50 hover:text-white transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Collection
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative aspect-[4/5] bg-veloce-gray overflow-hidden mb-4">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  src={bike.gallery[selectedImage]}
                  alt={bike.name}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {bike.gallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === selectedImage ? 'bg-white w-6' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              {bike.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 overflow-hidden transition-all duration-300 ${
                    i === selectedImage ? 'ring-2 ring-veloce-accent' : 'opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="mb-8">
              <span className="text-veloce-accent text-xs tracking-[0.3em] uppercase">
                {bike.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-2 mb-3">
                {bike.name}
              </h1>
              <p className="text-lg text-white/50 italic">{bike.tagline}</p>
            </div>

            <p className="text-white/60 leading-relaxed mb-10">
              {bike.description}
            </p>

            <div className="mb-10">
              <p className="text-xs tracking-[0.3em] uppercase text-white/40 mb-4">
                Select Color
              </p>
              <div className="flex gap-4">
                {bike.colors.map((color, i) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(i)}
                    className={`relative w-10 h-10 rounded-full transition-all duration-300 ${
                      i === selectedColor
                        ? 'ring-2 ring-veloce-accent ring-offset-2 ring-offset-veloce-black'
                        : 'hover:scale-110'
                    }`}
                    style={{ backgroundColor: color }}
                    title={bike.colorNames[i]}
                  />
                ))}
              </div>
              <p className="text-sm text-white/40 mt-3">{bike.colorNames[selectedColor]}</p>
            </div>

            <div className="mb-10">
              <p className="text-xs tracking-[0.3em] uppercase text-white/40 mb-4">
                Quantity
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-white/20 flex items-center justify-center hover:border-white/50 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-lg font-medium w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-white/20 flex items-center justify-center hover:border-white/50 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between mb-10 pb-10 border-b border-white/10">
              <div>
                <p className="text-xs tracking-[0.3em] uppercase text-white/40 mb-1">Total</p>
                <p className="text-3xl font-bold">
                  ${(bike.price * quantity).toLocaleString()}
                </p>
              </div>
              <motion.button
                ref={addButtonRef}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddToCart}
                className={`flex items-center gap-3 px-8 py-4 text-sm tracking-[0.2em] uppercase font-medium transition-all duration-300 ${
                  addedToCart
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-veloce-black hover:bg-veloce-accent'
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-4 h-4" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </>
                )}
              </motion.button>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-6">Specifications</h3>
              <div className="space-y-4">
                {specIcons.map((spec) => (
                  <div
                    key={spec.label}
                    className="spec-item flex items-center gap-4 py-3 border-b border-white/5"
                  >
                    <spec.icon className="w-5 h-5 text-veloce-accent" />
                    <div className="flex-1">
                      <p className="text-xs tracking-[0.2em] uppercase text-white/40">
                        {spec.label}
                      </p>
                      <p className="text-sm">{spec.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-32">
          <h3 className="text-2xl font-medium mb-12">Key Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bike.features.map((feature, i) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="feature-item p-6 bg-veloce-gray/50 border border-white/5 hover:border-veloce-accent/30 transition-colors duration-300"
              >
                <div className="w-8 h-8 rounded-full bg-veloce-accent/10 flex items-center justify-center mb-4">
                  <Check className="w-4 h-4 text-veloce-accent" />
                </div>
                <p className="text-sm leading-relaxed">{feature}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
