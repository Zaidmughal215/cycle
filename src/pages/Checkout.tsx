import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Truck,
  Shield,
  Check,
  ChevronRight,
  Minus,
  Plus,
  Trash2,
  MessageCircle,
  ShoppingBag,
  MapPin,
  User,
  Mail,
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    phone: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shipping = subtotal > 10000 ? 0 : 150;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleWhatsAppRedirect = () => {
    setIsSubmitting(true);

    // Build WhatsApp message
    const itemsList = items
      .map(
        (item) =>
          `• ${item.name} (${item.colorName}) x${item.quantity} - $${(item.price * item.quantity).toLocaleString()}`
      )
      .join('\n');

    const message = `
*VELOCE ORDER REQUEST*

*Customer Details:*
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}

*Shipping Address:*
${formData.address}
${formData.city}, ${formData.postalCode}
${formData.country}

*Order Items:*
${itemsList}

*Order Summary:*
Subtotal: $${subtotal.toLocaleString()}
Shipping: ${shipping === 0 ? 'Free' : `$${shipping}`}
Tax: $${tax.toLocaleString()}
*Total: $${total.toLocaleString()}*

${formData.notes ? `*Notes:* ${formData.notes}` : ''}
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/923394807064?text=${encodedMessage}`;

    // Small delay for animation
    setTimeout(() => {
      clearCart();
      window.open(whatsappUrl, '_blank');
      setIsSubmitting(false);
    }, 800);
  };

  const isShippingValid =
    formData.email &&
    formData.firstName &&
    formData.lastName &&
    formData.address &&
    formData.city &&
    formData.phone;

  if (items.length === 0 && step === 1) {
    return (
      <main className="min-h-screen flex items-center justify-center px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-full bg-veloce-gray/50 flex items-center justify-center mx-auto mb-8">
            <ShoppingBag className="w-10 h-10 text-white/30" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-white/50 mb-8">
            Discover our collection of premium bicycles crafted for the discerning rider.
          </p>
          <Link
            to="/catalogue"
            className="inline-flex items-center gap-3 bg-white text-veloce-black px-8 py-4 text-sm tracking-[0.2em] uppercase font-medium hover:bg-veloce-accent transition-colors duration-500"
          >
            Browse Collection
          </Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="pt-32 pb-20 px-6 lg:px-12 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link
            to="/catalogue"
            className="flex items-center gap-2 text-sm tracking-[0.2em] uppercase text-white/50 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>

          <h1 className="text-4xl font-bold tracking-tight mb-4">Checkout</h1>

          <div className="flex items-center gap-4">
            {['Cart', 'Shipping'].map((s, i) => (
              <div key={s} className="flex items-center gap-4">
                <span
                  className={`text-sm tracking-[0.2em] uppercase ${
                    step > i + 1
                      ? 'text-veloce-accent'
                      : step === i + 1
                      ? 'text-white'
                      : 'text-white/30'
                  }`}
                >
                  {s}
                </span>
                {i < 1 && <ChevronRight className="w-4 h-4 text-white/20" />}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="cart"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <h2 className="text-lg font-medium mb-6">Shopping Cart</h2>
                  <div className="space-y-6">
                    {items.map((item) => (
                      <motion.div
                        key={`${item.id}-${item.color}`}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex gap-6 p-6 bg-veloce-gray/30 border border-white/5"
                      >
                        <div className="w-24 h-24 bg-veloce-gray overflow-hidden flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-medium">{item.name}</h3>
                              <div className="flex items-center gap-2 mt-1">
                                <div
                                  className="w-3 h-3 rounded-full border border-white/20"
                                  style={{ backgroundColor: item.color }}
                                />
                                <span className="text-xs text-white/40">{item.colorName}</span>
                              </div>
                            </div>
                            <button
                              onClick={() => removeItem(item.id, item.color)}
                              className="text-white/30 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => updateQuantity(item.id, item.color, item.quantity - 1)}
                                className="w-8 h-8 border border-white/10 flex items-center justify-center hover:border-white/30 transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-sm w-6 text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.color, item.quantity + 1)}
                                className="w-8 h-8 border border-white/10 flex items-center justify-center hover:border-white/30 transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-medium">
                              ${(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={() => setStep(2)}
                      className="flex items-center gap-3 bg-white text-veloce-black px-8 py-4 text-sm tracking-[0.2em] uppercase font-medium hover:bg-veloce-accent transition-colors duration-500"
                    >
                      Proceed to Shipping
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <h2 className="text-lg font-medium mb-6">Shipping Information</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2 flex items-center gap-2">
                        <Mail className="w-3 h-3" />
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2 flex items-center gap-2">
                          <User className="w-3 h-3" />
                          First Name
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2 flex items-center gap-2">
                          <User className="w-3 h-3" />
                          Last Name
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors"
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2 flex items-center gap-2">
                        <MapPin className="w-3 h-3" />
                        Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors"
                        placeholder="123 Main Street"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2">
                          City
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors"
                          placeholder="Milan"
                        />
                      </div>
                      <div>
                        <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2">
                          Postal Code
                        </label>
                        <input
                          type="text"
                          name="postalCode"
                          value={formData.postalCode}
                          onChange={handleInputChange}
                          className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors"
                          placeholder="20121"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2">
                        Country
                      </label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors"
                      >
                        <option value="">Select Country</option>
                        <option value="Pakistan">Pakistan</option>
                        <option value="Italy">Italy</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Germany">Germany</option>
                        <option value="France">France</option>
                        <option value="Spain">Spain</option>
                        <option value="UAE">UAE</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2 flex items-center gap-2">
                        <MessageCircle className="w-3 h-3" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors"
                        placeholder="+92 300 1234567"
                      />
                    </div>

                    <div>
                      <label className="text-xs tracking-[0.2em] uppercase text-white/40 block mb-2">
                        Order Notes (Optional)
                      </label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full bg-veloce-gray/30 border border-white/10 px-4 py-3 text-sm focus:border-veloce-accent focus:outline-none transition-colors resize-none"
                        placeholder="Any special requests or delivery instructions..."
                      />
                    </div>
                  </div>

                  <div className="mt-8 p-4 bg-veloce-accent/5 border border-veloce-accent/20">
                    <div className="flex items-start gap-3">
                      <MessageCircle className="w-5 h-5 text-veloce-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-white/80 mb-1">
                          Order via WhatsApp
                        </p>
                        <p className="text-xs text-white/50">
                          After filling your details, we will redirect you to WhatsApp with your complete order summary. Our team will confirm your order and arrange payment.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="text-sm tracking-[0.2em] uppercase text-white/50 hover:text-white transition-colors"
                    >
                      Back to Cart
                    </button>
                    <motion.button
                      onClick={handleWhatsAppRedirect}
                      disabled={!isShippingValid || isSubmitting}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-3 bg-green-600 text-white px-8 py-4 text-sm tracking-[0.2em] uppercase font-medium hover:bg-green-500 transition-colors duration-500 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                            className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <MessageCircle className="w-4 h-4" />
                          Send Order on WhatsApp
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-32 p-8 bg-veloce-gray/30 border border-white/5">
              <h3 className="text-sm tracking-[0.3em] uppercase text-white/40 mb-6">
                Order Summary
              </h3>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={`${item.id}-${item.color}`} className="flex justify-between text-sm">
                    <span className="text-white/60">
                      {item.name} x{item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Tax</span>
                  <span>${tax.toLocaleString()}</span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6 mt-6">
                <div className="flex justify-between">
                  <span className="font-medium">Total</span>
                  <span className="text-2xl font-bold">${total.toLocaleString()}</span>
                </div>
                <p className="text-xs text-white/30 mt-2">Including VAT</p>
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-3 text-xs text-white/40">
                  <Truck className="w-4 h-4" />
                  <span>Free shipping on orders over $10,000</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-white/40">
                  <Shield className="w-4 h-4" />
                  <span>2-year warranty included</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-white/40">
                  <Check className="w-4 h-4" />
                  <span>WhatsApp order confirmation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
