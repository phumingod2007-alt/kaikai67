import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingBag,
  Menu,
  X,
  Truck,
  Lock,
  ShieldCheck,
  Sparkles,
  Mail,
  ArrowRight,
  Phone,
  MapPin,
  MessageSquare,
  Plus,
  Minus,
  Trash2,
  Check,
  CheckCircle,
  Award,
  Globe,
  ChevronRight,
  Star,
  Shield
} from 'lucide-react';
import { Language, Product, CartItem, ContactMessage } from './types';
import { PRODUCTS, STORIES, REVIEWS } from './data';

export default function App() {
  // Navigation & Localization States
  const [currentTab, setCurrentTab] = useState<'home' | 'collections' | 'shipping' | 'about'>('home');
  const [lang, setLang] = useState<Language>('EN');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // Shopping Cart States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // Checkout Form States
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'success'>('details');
  const [orderForm, setOrderForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Thailand',
    phone: '',
    paymentMethod: 'card'
  });

  // Product Quick-view / Details Modal State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Floating Concierge Assistant States
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'concierge', text: string }[]>([]);
  const [chatInput, setChatInput] = useState('');

  // Local Storage integration for Cart
  useEffect(() => {
    const savedCart = localStorage.getItem('elegance_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse saved cart');
      }
    }
  }, []);

  const saveCartToStorage = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('elegance_cart', JSON.stringify(newCart));
  };

  // Cart operations
  const addToCart = (product: Product, quantity = 1) => {
    const existing = cart.find(item => item.product.id === product.id);
    let newCart: CartItem[];
    if (existing) {
      newCart = cart.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      newCart = [...cart, { product, quantity }];
    }
    saveCartToStorage(newCart);
    
    // Toast notification or immediate feedback
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    const newCart = cart.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQty) };
      }
      return item;
    });
    saveCartToStorage(newCart);
  };

  const removeFromCart = (productId: string) => {
    const newCart = cart.filter(item => item.product.id !== productId);
    saveCartToStorage(newCart);
  };

  const clearCart = () => {
    saveCartToStorage([]);
  };

  // Pricing calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const promoDiscount = discountApplied ? subtotal * 0.15 : 0; // 15% discount code
  const total = subtotal - promoDiscount;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'ELEGANCE15') {
      setDiscountApplied(true);
    } else {
      alert(lang === 'EN' ? 'Invalid luxury code' : 'รหัสสิทธิพิเศษไม่ถูกต้อง');
    }
  };

  // Simulation of Checkout submit
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderForm.name || !orderForm.email || !orderForm.address) {
      alert(lang === 'EN' ? 'Please complete the required details' : 'กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน');
      return;
    }
    setCheckoutStep('success');
    // Save to storage
    clearCart();
  };

  // Setup initial automated messages for Concierge
  useEffect(() => {
    if (chatMessages.length === 0) {
      setChatMessages([
        {
          sender: 'concierge',
          text: lang === 'EN' 
            ? "Welcome to L'ÉLÉGANCE. I am your personal concierge advisor. How may I assist you with your intimate selections today?" 
            : "ยินดีต้อนรับสู่ เลอเลก็องซ์ (L'ÉLÉGANCE) ดิฉันคือที่ปรึกษาส่วนตัวของคุณ วันนี้มีอะไรให้ดิฉันรับใช้เกี่ยวกับคอลเลกชันระดับพรีเมียมคะ?"
        }
      ]);
    }
  }, [lang]);

  // Automated chatbot response triggers
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    const nextMessages = [...chatMessages, { sender: 'user', text: userMsg }];
    setChatMessages(nextMessages);
    setChatInput('');

    // Generate smart mock advisor response
    setTimeout(() => {
      let reply = '';
      const text = userMsg.toLowerCase();
      if (lang === 'EN') {
        if (text.includes('thin') || text.includes('silk') || text.includes('midnight')) {
          reply = "Our 'Midnight Silk' collection is exceptionally lubricated with pure silk-infused serum. It provides an absolute near-frictionless glide for those seeking maximum intimacy.";
        } else if (text.includes('gold') || text.includes('classic')) {
          reply = "The 'Classic Gold' set features real 24k gold foil-embossed individual wrapping. It represents our traditional Parisian heritage and timeless luxury.";
        } else if (text.includes('discreet') || text.includes('privacy') || text.includes('pack')) {
          reply = "Discretion is our cornerstone. All orders are packed in non-branded, matte black artisanal outer cartons with custom tamper-evident gold seals. Absolutely no branding is visible on the package.";
        } else if (text.includes('delivery') || text.includes('ship') || text.includes('free')) {
          reply = "We offer complimentary worldwide express shipping via local priority networks. Delivery inside Thailand takes 1-2 business days, and international delivery via DHL Express takes 3-5 business days.";
        } else {
          reply = "Our custom curated collections are dermatologically evaluated and tested to the highest international safety standards. Please let me know if you would like me to add 'Discovery Set' to your shopping bag to sample all textures.";
        }
      } else {
        // Thai response
        if (text.includes('บาง') || text.includes('ซิลก์') || text.includes('ไหม')) {
          reply = "รุ่น 'Midnight Silk' มีการหล่อลื่นด้วยเซรั่มสกัดจากโปรตีนรังไหมบริสุทธิ์ มอบความบางเบาและลื่นละมุนขั้นสุดจนลืมสัมผัสเสียดทานเดิมๆ ไปเลยค่ะ";
        } else if (text.includes('ทอง') || text.includes('โกลด์')) {
          reply = "คอลเลกชัน 'Classic Gold' ตกแต่งด้วยลายฟอยล์ทอง 24k พิมพ์นูนหรูหราสะกดทุกสายตา เป็นตัวแทนแห่งเกียรติยศและงานดีไซน์อมตะจากปารีสค่ะ";
        } else if (text.includes('ส่วนตัว') || text.includes('กล่อง') || text.includes('ลับ')) {
          reply = "ความเป็นส่วนตัวเป็นสิ่งที่เราใส่ใจที่สุดค่ะ ทุกคำสั่งซื้อจะบรรจุในกล่องนอกสีดำด้านไม่มีแบรนด์ ประทับตราครั่งสีทองพิเศษ มิดชิดไร้กังวล 100% ค่ะ";
        } else if (text.includes('ส่ง') || text.includes('ฟรี') || text.includes('ต่างประเทศ')) {
          reply = "เลอเลก็องซ์ มีบริการจัดส่งด่วนพิเศษฟรีทั่วโลกค่ะ ในประเทศไทยจะใช้เวลาเพียง 1-2 วันทำการ ส่วนบริการขนส่งระหว่างประเทศผ่าน DHL จะใช้เวลาประมาณ 3-5 วันทำการค่ะ";
        } else {
          reply = "ผลิตภัณฑ์ทั้งหมดของเราผ่านการตรวจสอบความปลอดภัยระดับสากลและมอบสุนทรียภาพระดับไฮแฟชันค่ะ แนะนำให้เริ่มต้นกับ 'Discovery Set' เพื่อสัมผัสเนื้อยางที่แตกต่างกันทั้งสามแบบได้เลยค่ะ";
        }
      }

      setChatMessages(prev => [...prev, { sender: 'concierge', text: reply }]);
    }, 800);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background relative flex flex-col font-sans selection:bg-primary selection:text-on-primary">
      
      {/* 1. Header / Navigation Bar */}
      <header className="fixed top-0 w-full z-50 border-b border-outline-variant glass-nav">
        <div className="flex justify-between items-center px-6 md:px-16 h-20 max-w-[1200px] mx-auto">
          {/* Menu Drawer Switch */}
          <div className="flex items-center gap-4">
            <button 
              id="nav-menu-btn"
              onClick={() => setIsDrawerOpen(true)}
              className="text-primary cursor-pointer active:opacity-70 p-2 hover:scale-105"
            >
              <Menu size={28} />
            </button>
            <nav className="hidden md:flex gap-8 ml-8">
              <button 
                id="tab-home-btn"
                onClick={() => setCurrentTab('home')} 
                className={`font-semibold tracking-wider text-xs uppercase ${currentTab === 'home' ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}
              >
                {lang === 'EN' ? 'HOME' : 'หน้าหลัก'}
              </button>
              <button 
                id="tab-collections-btn"
                onClick={() => setCurrentTab('collections')} 
                className={`font-semibold tracking-wider text-xs uppercase ${currentTab === 'collections' ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}
              >
                {lang === 'EN' ? 'PRODUCTS' : 'ผลิตภัณฑ์'}
              </button>
              <button 
                id="tab-about-btn"
                onClick={() => setCurrentTab('about')} 
                className={`font-semibold tracking-wider text-xs uppercase ${currentTab === 'about' ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}
              >
                {lang === 'EN' ? 'ABOUT' : 'เกี่ยวกับเรา'}
              </button>
              <button 
                id="tab-shipping-btn"
                onClick={() => setCurrentTab('shipping')} 
                className={`font-semibold tracking-wider text-xs uppercase ${currentTab === 'shipping' ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}
              >
                {lang === 'EN' ? 'SHIPPING' : 'การจัดส่ง'}
              </button>
            </nav>
          </div>

          {/* Central Logo */}
          <div 
            onClick={() => setCurrentTab('home')} 
            className="font-serif text-2xl md:text-3xl tracking-widest text-primary uppercase cursor-pointer select-none font-bold"
          >
            L'ÉLÉGANCE
          </div>

          {/* Localization & Cart trigger */}
          <div className="flex items-center gap-6 text-primary font-semibold text-xs tracking-wider">
            <button 
              id="lang-toggle-btn"
              onClick={() => setLang(lang === 'EN' ? 'TH' : 'EN')} 
              className="cursor-pointer hover:text-[#A88C6F] transition-colors flex items-center gap-1 border border-primary/30 px-2 py-1 bg-surface-container-low"
            >
              <Globe size={14} />
              <span>{lang === 'EN' ? 'TH' : 'EN'}</span>
            </button>
            <button 
              id="cart-toggle-btn"
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 cursor-pointer group hover:scale-105 p-1 relative"
            >
              <div className="relative">
                <ShoppingBag size={24} className="group-hover:text-[#A88C6F] transition-colors" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </div>
              <span className="hidden md:inline group-hover:text-[#A88C6F] uppercase">
                {lang === 'EN' ? 'CART' : 'ตะกร้า'} ({cart.length})
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. Side Navigation Drawer Overlay */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 flex" id="drawer-container">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsDrawerOpen(false)}
            />
            <motion.aside 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="relative h-full w-80 bg-surface-container-lowest border-r border-outline-variant shadow-2xl flex flex-col p-6 z-10"
            >
              <div className="flex justify-between items-center mb-10">
                <div className="font-serif text-xl text-primary font-bold">L'ÉLÉGANCE</div>
                <button 
                  id="close-drawer-btn"
                  onClick={() => setIsDrawerOpen(false)} 
                  className="text-primary hover:text-[#A88C6F] p-2"
                >
                  <X size={24} />
                </button>
              </div>
              <nav className="flex flex-col gap-4">
                <button 
                  onClick={() => { setCurrentTab('home'); setIsDrawerOpen(false); }}
                  className={`flex items-center gap-4 p-4 rounded-sm tracking-wider font-semibold text-xs uppercase text-left transition-colors ${currentTab === 'home' ? 'bg-primary-container/20 text-primary border-l-4 border-primary' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'}`}
                >
                  <span>{lang === 'EN' ? 'HOME' : 'หน้าหลัก'}</span>
                </button>
                <button 
                  onClick={() => { setCurrentTab('collections'); setIsDrawerOpen(false); }}
                  className={`flex items-center gap-4 p-4 rounded-sm tracking-wider font-semibold text-xs uppercase text-left transition-colors ${currentTab === 'collections' ? 'bg-primary-container/20 text-primary border-l-4 border-primary' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'}`}
                >
                  <span>{lang === 'EN' ? 'COLLECTIONS' : 'ผลิตภัณฑ์'}</span>
                </button>
                <button 
                  onClick={() => { setCurrentTab('about'); setIsDrawerOpen(false); }}
                  className={`flex items-center gap-4 p-4 rounded-sm tracking-wider font-semibold text-xs uppercase text-left transition-colors ${currentTab === 'about' ? 'bg-primary-container/20 text-primary border-l-4 border-primary' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'}`}
                >
                  <span>{lang === 'EN' ? 'ABOUT STORY' : 'ประวัติความเป็นมา'}</span>
                </button>
                <button 
                  onClick={() => { setCurrentTab('shipping'); setIsDrawerOpen(false); }}
                  className={`flex items-center gap-4 p-4 rounded-sm tracking-wider font-semibold text-xs uppercase text-left transition-colors ${currentTab === 'shipping' ? 'bg-primary-container/20 text-primary border-l-4 border-primary' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'}`}
                >
                  <span>{lang === 'EN' ? 'SHIPPING & LOGISTICS' : 'การจัดส่งด่วนพิเศษ'}</span>
                </button>
              </nav>

              <div className="mt-auto pt-6 border-t border-outline-variant text-center">
                <p className="text-[10px] tracking-widest text-on-surface-variant mb-2">เลอเลก็องซ์ - นิยามใหม่แห่งความหรูหรา</p>
                <p className="text-[11px] text-primary">T: +66 (0) 2 123 4567</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Main Content Views */}
      <main className="flex-grow pt-20">
        
        {/* VIEW: HOME */}
        {currentTab === 'home' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="w-full"
          >
            {/* Hero Section */}
            <section className="relative min-h-[640px] md:min-h-[795px] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background z-10"></div>
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ 
                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCKpmH7y4Pdf8I7HxZBEGskmL07z1KLOtgOQJ7XqDwtletlxkvi4ocl3DLh2_kcJB_hEGAOzXZ1libBvv2lNv3fb4UukrD6pW93WwMrW4NaffPigBdM5o64xWE83UUdEUkdOSNytrpmUZM2PPCHxF64qYK8UvM7MdqDi0YzUc4yuVTWA9mN8GUax984ZdzORcoF-9ImHM3DVS8Qt7pSqUHwP5DmcqDU3IzATUuL8sek_-yDDzVeaTgfLeg-KJmCUuof0xZ0UFkOZMA')` 
                  }}
                ></div>
              </div>

              <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-sans text-xs md:text-sm text-primary tracking-[0.4em] mb-4 font-bold"
                >
                  {lang === 'EN' ? 'LEAVE A LASTING IMPRESSION' : 'สะกดทุกความประทับใจให้อยู่หมัด'}
                </motion.h2>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-serif text-3xl md:text-6xl lg:text-7xl leading-tight text-white mb-8 text-shadow-gold font-bold uppercase"
                >
                  {lang === 'EN' ? 'ELEGANCE IN EVERY MOMENT' : 'ความสง่างามในทุกชั่วขณะ'}
                </motion.h1>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-md sm:max-w-none"
                >
                  <button 
                    onClick={() => setCurrentTab('collections')}
                    className="w-full sm:w-auto bg-primary text-white font-semibold text-xs px-12 py-5 tracking-widest hover:bg-primary-container hover:scale-105 active:scale-95 transition-all"
                  >
                    {lang === 'EN' ? 'SHOP NOW 999฿' : 'เลือกซื้อเลย 999฿'}
                  </button>
                  <button 
                    onClick={() => setCurrentTab('about')}
                    className="w-full sm:w-auto luxury-border text-primary font-semibold text-xs px-12 py-5 tracking-widest hover:bg-primary/5 hover:scale-105 active:scale-95 transition-all"
                  >
                    {lang === 'EN' ? 'DISCOVER THE COLLECTION' : 'สัมผัสประวัติความเป็นมา'}
                  </button>
                </motion.div>
              </div>
            </section>

            {/* Feature Badges Section */}
            <section className="py-20 border-y border-outline-variant bg-surface-container-lowest">
              <div className="max-w-[1200px] mx-auto px-6 md:px-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                  <div className="flex flex-col items-center group">
                    <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center border border-primary/30 mb-4 group-hover:scale-110 transition-transform">
                      <Truck className="text-primary" size={32} />
                    </div>
                    <h3 className="font-serif text-xl mb-2 font-semibold text-primary">
                      {lang === 'EN' ? 'FREE SHIPPING' : 'จัดส่งด่วนฟรี'}
                    </h3>
                    <p className="text-xs text-on-surface-variant max-w-xs leading-relaxed">
                      {lang === 'EN' 
                        ? 'Nationwide and Worldwide. Secure delivery across global boundaries.' 
                        : 'จัดส่งฟรีทั้งในประเทศและต่างประเทศอย่างไร้รอยต่อ ปลอดภัย รวดเร็ว'}
                    </p>
                  </div>

                  <div className="flex flex-col items-center group">
                    <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center border border-primary/30 mb-4 group-hover:scale-110 transition-transform">
                      <Lock className="text-primary" size={32} />
                    </div>
                    <h3 className="font-serif text-xl mb-2 font-semibold text-primary">
                      {lang === 'EN' ? 'DISCREET PACKAGING' : 'บรรจุภัณฑ์มิดชิด'}
                    </h3>
                    <p className="text-xs text-on-surface-variant max-w-xs leading-relaxed">
                      {lang === 'EN' 
                        ? 'Your privacy is our utmost priority. Packed without external brand indicators.' 
                        : 'ความเป็นส่วนตัวของคุณสำคัญที่สุด บรรจุภัณฑ์ไร้โลโก้เพื่อสิทธิส่วนตัวขั้นสูงสุด'}
                    </p>
                  </div>

                  <div className="flex flex-col items-center group">
                    <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center border border-primary/30 mb-4 group-hover:scale-110 transition-transform">
                      <ShieldCheck className="text-primary" size={32} />
                    </div>
                    <h3 className="font-serif text-xl mb-2 font-semibold text-primary">
                      {lang === 'EN' ? 'PREMIUM QUALITY' : 'คุณภาพระดับพรีเมียม'}
                    </h3>
                    <p className="text-xs text-on-surface-variant max-w-xs leading-relaxed">
                      {lang === 'EN' 
                        ? 'Tested to the highest international standards. French-formulated elegance.' 
                        : 'ผ่านการรับรองมาตรฐานสากลระดับสูงสุด ออกแบบและคิดค้นด้วยสูตรพรีเมียมจากฝรั่งเศส'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Bento Grid Product Preview */}
            <section className="py-20 max-w-[1200px] mx-auto px-6 md:px-16">
              <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                <div>
                  <span className="text-xs text-on-surface-variant font-bold tracking-widest uppercase block mb-2">LA COLLECTION</span>
                  <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary">{lang === 'EN' ? 'THE ART OF INTIMACY' : 'วิจิตรศิลป์แห่งความใกล้ชิด'}</h2>
                </div>
                <button 
                  onClick={() => setCurrentTab('collections')} 
                  className="text-on-surface-variant hover:text-primary transition-colors border-b border-primary/30 hover:border-primary pb-1 text-xs font-bold tracking-wider uppercase"
                >
                  {lang === 'EN' ? 'VIEW ALL PRODUCTS' : 'ดูสินค้าคอลเลกชันทั้งหมด'}
                </button>
              </div>

              {/* Bento Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-none md:grid-rows-2 gap-6">
                {/* Product Box 1: Midnight Silk (Large Main Box) */}
                <div className="md:col-span-2 md:row-span-2 relative luxury-border overflow-hidden group min-h-[400px]">
                  <div 
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-[4s]"
                    style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAvk46o5qh2VomfeY8-azlM__ojmr97s8zSLjefiuaS6TfAKsuSbUO6w2u9Lc3_V3oMRXNhOeXIzoASm-w8cMs2lobQsPtme90tuU55QZTHhXTEGcBH2CYJWUOB66K8TXkYL_bzaRXUPojafU3eEtRjC4mYjpO_G-ho71WzOa65eXSty_UYwC-S8Dc4vOZtXiE7YtvBnNkwveDp44uWjbILBwP6d7EmYwZd9Rw0ZLoBZONVNe-TCNKpImPAjLvUNKdfCvG9K40aG_4')` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                  
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                    <span className="inline-block px-3 py-1 bg-primary-container text-white font-bold text-[10px] tracking-widest uppercase mb-4">
                      {lang === 'EN' ? 'LIMITED EDITION' : 'รุ่นลิมิเต็ดเอดิชัน'}
                    </span>
                    <h3 className="font-serif text-3xl font-bold mb-2 text-white">MIDNIGHT SILK</h3>
                    <p className="text-xs text-on-surface-variant mb-6 max-w-sm leading-relaxed">
                      {lang === 'EN' 
                        ? 'Ultra-thin latex for the most natural sensation. Excellence in every touch.' 
                        : 'น้ำยางบางเบาพิเศษเพื่อความรู้สึกธรรมชาติล้ำลึก สัมผัสความประณีตเหนือระดับในทุกก้าว'}
                    </p>
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => {
                          const prod = PRODUCTS.find(p => p.id === 'midnight-silk');
                          if (prod) addToCart(prod);
                        }}
                        className="bg-primary text-white px-6 py-3 text-xs font-bold tracking-widest hover:bg-primary-container transition-all uppercase"
                      >
                        {lang === 'EN' ? 'DISCOVER 1,299฿' : 'ครอบครอง 1,299฿'}
                      </button>
                      <button 
                        onClick={() => {
                          const prod = PRODUCTS.find(p => p.id === 'midnight-silk');
                          if (prod) setSelectedProduct(prod);
                        }}
                        className="border border-white/30 text-white hover:bg-white/10 px-4 py-3 text-xs tracking-wider"
                      >
                        {lang === 'EN' ? 'DETAILS' : 'รายละเอียด'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Product Box 2: Velvet Touch */}
                <div className="md:col-span-2 md:row-span-1 relative bg-surface-container luxury-border overflow-hidden group p-6 flex flex-col justify-between min-h-[220px]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
                    <div className="flex flex-col justify-center">
                      <h3 className="font-serif text-2xl font-bold text-primary mb-2">VELVET TOUCH</h3>
                      <p className="text-xs text-[#121212]/70 mb-4 leading-relaxed">
                        {lang === 'EN' ? 'The ultimate in softness and deep lubrication.' : 'ที่สุดของความอ่อนละมุนและสารหล่อลื่นชุ่มชื้นเข้มข้น'}
                      </p>
                      <div className="flex items-center gap-4">
                        <span className="text-primary-container font-bold text-lg">999฿</span>
                        <button 
                          onClick={() => {
                            const prod = PRODUCTS.find(p => p.id === 'velvet-touch');
                            if (prod) addToCart(prod);
                          }}
                          className="bg-primary hover:bg-primary-container text-white px-4 py-2 text-[10px] font-bold tracking-wider"
                        >
                          {lang === 'EN' ? 'ADD TO BAG' : 'หยิบใส่ตะกร้า'}
                        </button>
                      </div>
                    </div>
                    <div className="relative overflow-hidden h-40 sm:h-full min-h-[140px] luxury-border">
                      <div 
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                        style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAbUr-8XsOFjnhQ0FQwbFGP2SVJk8-SdEKAoWrCpqGWoQOXEqmRtcj-GHgPuuYxj9AZRFOZcG0FmxaG1uJ_7MxeRp7NpWFtRlELpSvKXjE6UvOTd3cFqA28MfB3EBCsECEG1zMWc0FRSaatzMPRuZpOYZK0UaJzEPLNO8iAeDlX2qGb_oGdSgehwD1fsRYLRvJWpOyRN_qB8wOzWvZMYz5K1Jijh6FKsdRpkIT5y7PQN3_6V19Xyf1updyeFyhU5xbvCD6MLpDMQ1s')` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Product Box 3: Royal Gold */}
                <div className="md:col-span-1 md:row-span-1 relative bg-surface-container luxury-border overflow-hidden group min-h-[200px] flex flex-col justify-end">
                  <div 
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                    style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAUUnwYT5bAsQ1hw_mjzCvKa7FMVh_E8ppoIgi9EJoWk3qxvRosqRuB_GCROo4WDBpVjFWwHV2tDJzfp2zTFXIKLXIeBYeZAkj3Dl0ltB-POrGd_S_NUNeYSLmVqkr7Sk3F286taQghkbiMV6rxygb7IJVyi9De5oIZzkWdJbPUB_4ajovt12517_6w3OcV8Vm2fsex1uwWodxhzAhc4rmbZGhFwoefzlvlrlPJbu88clUvFgLevNVPatGTOWDc1pQs8ygGUeCjMrM')` }}
                  ></div>
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors"></div>
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-10">
                    <h3 className="font-serif text-lg font-bold text-white mb-1">ROYAL GOLD</h3>
                    <span className="text-primary-container font-bold mb-3">1,490฿</span>
                    <button 
                      onClick={() => {
                        const prod = PRODUCTS.find(p => p.id === 'royal-gold');
                        if (prod) addToCart(prod);
                      }}
                      className="bg-primary text-white px-4 py-2 text-[10px] font-bold tracking-widest hover:bg-primary-container uppercase"
                    >
                      {lang === 'EN' ? 'ADD TO BAG' : 'หยิบใส่ตะกร้า'}
                    </button>
                  </div>
                </div>

                {/* Product Box 4: Discovery Set */}
                <div className="md:col-span-1 md:row-span-1 relative bg-surface-container luxury-border overflow-hidden group min-h-[200px] flex flex-col justify-end">
                  <div 
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                    style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCTU_9NqV1c8qmrXzM0Qa_xOhoMTrelrY-KSjCJWPjSAykgxH3yGOl7hUyPiY5YZwDE85MOEOE-QX-4iEX_5mMbwZ71CQg-IGUgmYoYRL0YaoEB6uAlmeLsrk6uSdwM7aaCflz9z--dQayzLU8AjfRmPyn9c8ykLF1isYdwMbR0A4FDlQw7T20eCCf8uhKMObgyGX0Abd0XDjoCk5dyqXETCxM8LUG5iRa_NN97Y26feVXxjSz_VXURKL6sXvN_MPQ82dYoJvBqAgo')` }}
                  ></div>
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors"></div>
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-10">
                    <h3 className="font-serif text-lg font-bold text-white mb-1">DISCOVERY SET</h3>
                    <span className="text-primary-container font-bold mb-3">2,400฿</span>
                    <button 
                      onClick={() => {
                        const prod = PRODUCTS.find(p => p.id === 'discovery-set');
                        if (prod) addToCart(prod);
                      }}
                      className="bg-primary text-white px-4 py-2 text-[10px] font-bold tracking-widest hover:bg-primary-container uppercase"
                    >
                      {lang === 'EN' ? 'ADD TO BAG' : 'หยิบใส่ตะกร้า'}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Immersive Sensual Experience Quote Section */}
            <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0">
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-fixed filter brightness-50"
                  style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAOdzQNyORgZ-CIsHS1SPfG2AyJncAJERv6Qg20muVd2Vsas1kbSEorebYVUurIHY1RcTq5-jTpzrBgdeYCRRw0KKJ2M48R1etHXszEjgsxfRw2AZBD0xPs3I6TUXVyPtECZrrA-anl9HIjepSA5ihIDIOXNsNmVytgM6ta4yT0kIvAAa0k0z4pSKAVkW8oEhmr8tvb9Y8uVdSrU4kHfOHKk9AZqQdH38kZfBWUdddU2dAbHaGm4wkIfJqpDFW9jcr-6-oiElV4Afo')` }}
                ></div>
                <div className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"></div>
              </div>

              <div className="relative z-10 text-center max-w-3xl px-6 mx-auto">
                <Sparkles className="text-primary mx-auto mb-6 hover:scale-125 transition-transform" size={48} />
                <h2 className="font-serif text-2xl md:text-4xl text-white mb-6 italic leading-relaxed text-shadow-gold">
                  {lang === 'EN' 
                    ? '"True luxury is found in the moments that belong only to you."' 
                    : '"ความหรูหราที่แท้จริง ค้นพบได้ในห้วงเวลาที่เป็นของคุณเพียงผู้เดียวเท่านั้น"'}
                </h2>
                <p className="text-sm md:text-base text-on-surface-variant mb-8 max-w-xl mx-auto leading-relaxed font-light">
                  {lang === 'EN' 
                    ? 'Elevate your most intimate experiences with L\'ÉLÉGANCE. Sophistication, redefined for the modern connoisseur.' 
                    : 'ยกระดับประสบการณ์ส่วนตัวอันลึกซึ้งของคุณด้วย เลอเลก็องซ์ นิยามใหม่แห่งความประณีตสำหรับผู้มีรสนิยมเหนือระดับยุคใหม่'}
                </p>
                <div className="w-20 h-px bg-primary mx-auto"></div>
              </div>
            </section>

            {/* Client Reviews Carousel or Grid */}
            <section className="py-20 max-w-[1200px] mx-auto px-6 md:px-16 border-t border-outline-variant">
              <div className="text-center mb-12">
                <span className="text-xs text-[#A88C6F] font-bold tracking-widest uppercase">{lang === 'EN' ? 'PATRON TESTIMONIALS' : 'เสียงชื่นชมจากผู้มีอุปการคุณ'}</span>
                <h2 className="font-serif text-2xl md:text-4xl font-bold mt-2 text-primary">{lang === 'EN' ? 'Whispers of Satisfaction' : 'สัมผัสแห่งความพึงพอใจ'}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {REVIEWS.map((rev, idx) => (
                  <div key={idx} className="bg-surface-container-low p-8 border border-outline-variant flex flex-col justify-between hover:border-primary-container/50 transition-colors">
                    <div>
                      <div className="flex gap-1 text-[#A88C6F] mb-4">
                        {[...Array(rev.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                      </div>
                      <p className="text-xs text-[#121212]/80 leading-relaxed italic mb-6">
                        "{rev.text[lang]}"
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-primary tracking-wide">{rev.author}</h4>
                      <p className="text-[10px] text-on-surface-variant uppercase mt-0.5">{rev.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Newsletter Subscription */}
            <section className="py-20 border-t border-outline-variant bg-surface-container-lowest">
              <div className="max-w-[600px] mx-auto px-6 text-center">
                <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 text-primary uppercase">{lang === 'EN' ? 'JOIN THE ELITE' : 'เข้าร่วมกลุ่มผู้นำ'}</h2>
                <p className="text-xs text-on-surface-variant mb-8">
                  {lang === 'EN' 
                    ? 'Subscribe to receive exclusive offers and private collection reveals.' 
                    : 'ลงทะเบียนรับข้อเสนอพิเศษ ข้อมูลสินค้าคอลเลกชันใหม่ และสิทธิพิเศษสำหรับสมาชิก'}
                </p>
                
                {newsletterSubscribed ? (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-6 luxury-border bg-surface-container flex flex-col items-center gap-2"
                  >
                    <CheckCircle className="text-[#A88C6F]" size={32} />
                    <h4 className="text-sm font-bold text-[#A88C6F]">{lang === 'EN' ? 'WELCOME TO THE ELITE' : 'ยินดีต้อนรับสู่กลุ่มผู้มีรสนิยม'}</h4>
                    <p className="text-[11px] text-on-surface-variant">{lang === 'EN' ? 'A private confirmation has been initiated for your email.' : 'เราได้ลงทะเบียนอีเมลของคุณเรียบร้อยแล้วค่ะ'}</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 justify-center items-stretch">
                    <input 
                      type="email" 
                      required
                      placeholder={lang === 'EN' ? 'EMAIL ADDRESS' : 'ที่อยู่อีเมลของคุณ'}
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="flex-grow bg-transparent border-b border-on-surface-variant text-primary text-xs py-3 px-1 focus:border-primary focus:ring-0 outline-none uppercase font-semibold"
                    />
                    <button 
                      type="submit" 
                      className="bg-primary hover:bg-primary-container text-white font-bold text-xs tracking-widest py-3 px-8 transition-colors uppercase"
                    >
                      {lang === 'EN' ? 'SUBSCRIBE' : 'สมัครสมาชิก'}
                    </button>
                  </form>
                )}
              </div>
            </section>
          </motion.div>
        )}

        {/* VIEW: COLLECTIONS */}
        {currentTab === 'collections' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="max-w-[1200px] mx-auto px-6 md:px-16 py-12"
          >
            <section className="text-center md:text-left mb-12">
              <span className="text-xs text-[#A88C6F] font-bold tracking-widest uppercase">{lang === 'EN' ? 'THE ART OF INTIMACY' : 'สุนทรียศาสตร์แห่งสัมผัส'}</span>
              <h1 className="font-serif text-3xl md:text-5xl font-bold text-primary mt-2 mb-4">{lang === 'EN' ? 'Exquisite Collections' : 'คอลเลกชันอันประณีต'}</h1>
              <div className="w-24 h-0.5 bg-[#A88C6F] mx-auto md:mx-0"></div>
            </section>

            {/* Product Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PRODUCTS.map((prod) => (
                <div 
                  key={prod.id} 
                  className="relative group bg-surface-container-lowest border border-outline-variant hover:border-primary transition-all duration-500 flex flex-col justify-between overflow-hidden"
                >
                  {prod.isLimited && (
                    <div className="absolute top-4 left-4 z-10 bg-surface-container-lowest/95 backdrop-blur border border-primary px-3 py-1">
                      <span className="text-[9px] font-bold tracking-wider text-primary uppercase">
                        {lang === 'EN' ? 'LIMITED EDITION' : 'รุ่นจำกัดพิเศษ'}
                      </span>
                    </div>
                  )}
                  
                  <div className="absolute top-4 right-4 z-10 bg-surface-container-lowest/80 backdrop-blur px-2 py-0.5 rounded-sm">
                    <span className="text-[8px] tracking-widest text-on-surface-variant uppercase">{lang === 'EN' ? 'FREE SHIPPING' : 'จัดส่งฟรี'}</span>
                  </div>

                  {/* Product Image */}
                  <div 
                    onClick={() => setSelectedProduct(prod)}
                    className="aspect-[4/5] overflow-hidden bg-surface-container cursor-pointer relative"
                  >
                    <img 
                      src={prod.image} 
                      alt={prod.name[lang]} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-background/95 text-primary text-[10px] tracking-widest px-4 py-2 border border-primary/50 uppercase">
                        {lang === 'EN' ? 'QUICK VIEW' : 'ดูข้อมูลอย่างย่อ'}
                      </span>
                    </div>
                  </div>

                  {/* Product Details Block */}
                  <div className="p-6 flex flex-col flex-grow justify-between border-t border-outline-variant bg-surface-container-low">
                    <div>
                      <span className="text-[10px] font-bold text-[#A88C6F] tracking-widest uppercase block mb-1">
                        {prod.category[lang]}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-primary mb-2">{prod.name[lang]}</h3>
                      <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed mb-6">
                        {prod.tagline[lang]}
                      </p>
                    </div>

                    <div className="mt-auto flex justify-between items-center pt-4 border-t border-outline-variant/30">
                      <span className="font-serif text-lg font-bold text-primary tracking-wider">{prod.price.toLocaleString()}฿</span>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setSelectedProduct(prod)}
                          className="border border-primary/25 hover:border-primary text-primary hover:text-[#A88C6F] px-3 py-2 text-[10px] tracking-wider transition-colors"
                        >
                          {lang === 'EN' ? 'INFO' : 'รายละเอียด'}
                        </button>
                        <button 
                          onClick={() => addToCart(prod)}
                          className="bg-primary text-white font-bold px-4 py-2 text-[10px] tracking-widest hover:bg-primary-container transition-all uppercase"
                        >
                          {lang === 'EN' ? 'ADD TO BAG' : 'หยิบใส่ตะกร้า'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sub-promos section (Bento grid style) */}
            <section className="mt-20">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-2 bg-surface-container-low p-10 flex flex-col justify-center border border-outline-variant">
                  <span className="text-xs text-[#A88C6F] font-bold tracking-widest mb-4 uppercase">{lang === 'EN' ? 'THE PROMISE' : 'คำมั่นสัญญาของเรา'}</span>
                  <h4 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-6">
                    {lang === 'EN' ? 'Discretion is our hallmark.' : 'ความมิดชิดเป็นหัวใจบริการของเรา'}
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {lang === 'EN' 
                      ? 'Every order is delivered in unbranded, artisanal black boxes. No logos, no labels, just absolute privacy guaranteed.' 
                      : 'ทุกคำสั่งซื้อบรรจุในกล่องดำทำมือแบบเรียบหรูไร้ฉลากระบุสินค้าหรือชื่อแบรนด์ภายนอก มอบความเป็นส่วนตัวที่สมบูรณ์แบบสูงสุดให้คุณ'}
                  </p>
                </div>

                <div className="md:col-span-2 bg-primary/5 p-10 border border-primary/30 flex flex-col items-center text-center justify-center">
                  <Sparkles className="text-primary mb-4" size={32} />
                  <span className="text-[10px] text-[#A88C6F] tracking-widest uppercase font-bold mb-2">{lang === 'EN' ? 'MEMBERSHIP' : 'สมาชิกคนสำคัญ'}</span>
                  <h4 className="font-serif text-xl md:text-2xl font-bold text-primary mb-4">
                    {lang === 'EN' ? 'Join The Gilded Circle' : 'ร่วมเป็นส่วนหนึ่งของสมาคม Gilded Circle'}
                  </h4>
                  <p className="text-xs text-on-surface-variant mb-6 max-w-sm">
                    {lang === 'EN' 
                      ? 'Receive monthly curated luxury selections and priority access to limited edition series.' 
                      : 'รับสิทธิ์สุ่มรับเซ็ตผลิตภัณฑ์คอลเลกชันพรีเมียมส่วนตัวประจำเดือน และสิทธิ์การจับจองรุ่นลิมิเต็ดเอดิชันก่อนใคร'}
                  </p>
                  <button 
                    onClick={() => {
                      alert(lang === 'EN' ? 'The Gilded Circle registrations are currently invite-only.' : 'ขณะนี้การสมัครสมาชิก Gilded Circle อยู่ในช่วงเรียนเชิญเท่านั้นค่ะ');
                    }}
                    className="border-b border-primary text-primary hover:text-[#A88C6F] font-bold text-xs pb-1 uppercase tracking-wider"
                  >
                    {lang === 'EN' ? 'EXPLORE PRIVILEGES' : 'ดูสิทธิประโยชน์ที่คู่ควร'}
                  </button>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {/* VIEW: SHIPPING */}
        {currentTab === 'shipping' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="w-full"
          >
            {/* Shipping Hero */}
            <section className="relative py-24 bg-surface-container-lowest border-b border-outline-variant flex items-center justify-center text-center">
              <div className="max-w-2xl px-6">
                <h1 className="font-serif text-3xl md:text-6xl text-primary font-bold mb-4 uppercase">{lang === 'EN' ? 'WORLDWIDE DELIVERY' : 'จัดส่งพิเศษทั่วโลก'}</h1>
                <p className="text-xs md:text-sm text-on-surface-variant tracking-[0.3em] font-semibold uppercase">
                  {lang === 'EN' ? 'CRAFTED IN PARIS. DELIVERED TO YOUR DOOR.' : 'รังสรรค์ในปารีส ส่งตรงอย่างปลอดภัยถึงมือคุณ'}
                </p>
              </div>
            </section>

            {/* Exclusive shipping promo banner */}
            <section className="bg-surface-container-low py-12 border-b border-outline-variant">
              <div className="max-w-[1200px] mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                  <Globe className="text-primary" size={40} />
                  <span className="font-serif text-xl font-bold text-primary">{lang === 'EN' ? 'COMPLIMENTARY EXPRESS DELIVERY' : 'บริการจัดส่งด่วนพิเศษฟรี'}</span>
                </div>
                <div className="hidden md:block h-8 w-px bg-outline-variant"></div>
                <p className="text-xs text-on-surface-variant max-w-lg text-center md:text-left leading-relaxed">
                  {lang === 'EN' 
                    ? 'We are pleased to offer complimentary express shipping on all orders, regardless of destination. Experience luxury without boundaries.' 
                    : 'เรามีความยินดีอย่างยิ่งที่จะขอมอบสิทธิ์บริการจัดส่งด่วนพิเศษโดยไม่มีค่าใช้จ่ายในทุกๆ คำสั่งซื้อ สัมผัสความหรูหราแบบไร้พรมแดนคัดสรรอย่างบรรจงเพื่อคุณ'}
                </p>
              </div>
            </section>

            {/* Bento Grid delivery schedule details */}
            <section className="py-20 max-w-[1200px] mx-auto px-6 md:px-16">
              <h2 className="font-serif text-2xl md:text-4xl text-primary font-bold mb-10 border-l-4 border-primary pl-6 uppercase">
                {lang === 'EN' ? 'DELIVERY TIMELINES' : 'กำหนดการจัดส่งสินค้า'}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Local Priority Card */}
                <div className="md:col-span-7 bg-surface-container-high p-8 border border-primary/30 flex flex-col justify-between hover:border-primary transition-colors">
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <h3 className="font-serif text-xl font-bold text-primary">{lang === 'EN' ? 'Thailand & SEA' : 'ประเทศไทย และภูมิภาคเอเชียใต้'}</h3>
                      <span className="bg-primary/20 text-primary border border-primary/50 text-[10px] font-bold px-3 py-1 uppercase rounded-sm">
                        {lang === 'EN' ? 'LOCAL PRIORITY' : 'จัดส่งด่วนอันดับหนึ่ง'}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed mb-8">
                      {lang === 'EN' 
                        ? 'For our regional patrons, we utilize a dedicated private logistics network ensuring swift arrival and impeccable handling of your curated intimacy pieces.' 
                        : 'สำหรับผู้มีอุปการคุณในภูมิภาค เรามีระบบขนส่งเอกชนด่วนพิเศษส่วนบุคคล เพื่อการันตีความปลอดภัยและคงความงดงามเรียบร้อยของสินค้าจนถึงบ้านคุณ'}
                    </p>
                  </div>
                  <div className="flex items-baseline gap-2 pt-4 border-t border-outline-variant/30">
                    <span className="text-4xl font-serif text-primary font-bold">1-2</span>
                    <span className="text-[10px] text-on-surface-variant font-bold tracking-wider uppercase">{lang === 'EN' ? 'BUSINESS DAYS' : 'วันทำการ'}</span>
                  </div>
                </div>

                {/* International Shipping Card */}
                <div className="md:col-span-5 bg-surface-container p-8 border border-outline-variant flex flex-col justify-between hover:border-primary/50 transition-colors">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-primary mb-6">{lang === 'EN' ? 'International' : 'การจัดส่งระหว่างประเทศ'}</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed mb-8">
                      {lang === 'EN' 
                        ? 'Global priority shipping via premium air couriers (DHL Express & FedEx International). Fully tracked and certified from our Parisian atelier to your private residence.' 
                        : 'จัดส่งด่วนระดับเวิลด์คลาสผ่านสายการบินชั้นนำ (DHL Express & FedEx) พร้อมรหัสติดตามพัสดุและใบรับรองคุณภาพตั้งแต่ปารีสถึงบ้านท่าน'}
                    </p>
                  </div>
                  <div className="flex items-baseline gap-2 pt-4 border-t border-outline-variant/30">
                    <span className="text-4xl font-serif text-primary font-bold">3-5</span>
                    <span className="text-[10px] text-on-surface-variant font-bold tracking-wider uppercase">{lang === 'EN' ? 'BUSINESS DAYS' : 'วันทำการ'}</span>
                  </div>
                </div>

                {/* Immersive Delivery Vehicle Banner */}
                <div className="md:col-span-12 h-64 relative overflow-hidden luxury-border mt-6">
                  <div className="absolute inset-0 bg-black/50 z-10"></div>
                  <div 
                    className="bg-cover bg-center w-full h-full filter brightness-75 hover:scale-105 transition-transform duration-[6s]"
                    style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBRQAaCsLZy7oQaQrekyr0VGZs-iDS5nc4AwvHZtHQHS5vlI6pZeVwbtSVXvTUaJK-r4htbvCN54t0704MgWrOaHCuZm-R5BtoQpO5-Mdmg0aUA-dhrhfAZWu15VoAd1Vz2rcPbH4_4-u9gZTNbGY7wj9HpRDQYETxH0gtTjperd0z4-wINIJpCJxdKNxVcSyF3MjGr8f3mim-lVT73EQQiORG2JtfoSdaiIqkJ6DfXjx4qScURec5b2VFZn_IlbQ491xOcpL03CuA')` }}
                  ></div>
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center">
                    <span className="text-xs text-white tracking-[0.5em] font-bold uppercase mb-2">FULLY INSURED SECURE LOGISTICS</span>
                    <p className="text-[10px] text-primary tracking-widest">{lang === 'EN' ? 'DELIVERY STATUS: PRIVATE & MONITORED' : 'สถานะการขนส่ง: ปกปิดมิดชิดและดูแลอย่างใกล้ชิด'}</p>
                    <div className="h-px w-24 bg-primary mt-4"></div>
                  </div>
                </div>
              </div>
            </section>

            {/* Discreet Packaging Deep-dive */}
            <section className="bg-surface-container-lowest py-20 border-t border-outline-variant">
              <div className="max-w-[1200px] mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1 flex flex-col items-center">
                  <div className="relative p-6 luxury-border bg-surface-container-high w-full max-w-sm">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4lf_f8I-JNhWD4W9qzS5snFWZ-Z-lhq4JoqEFA_KUQWcl9-bUirII1hqHiAQ9V3dG-blCbN2vgfHa5AEDuBDrCRsBOlzhl696t-8g09OQ_M3rfPjRISMBmF1Kzxn9pTwtXQMFHJlNi4loIlUlVi2KM_I3prS9KiGQFv5nkqJrN0utqsVEcQI1v-zKSTzLcOu1vcsAx6TxEnfR3d7ngVeKKATI6wgBrLVQecCq7cUw5G_c_H0Ia6KGlwgr93jiIiSYBdnekjUI2ZA" 
                      alt="Signature black box" 
                      className="w-full object-cover aspect-square"
                    />
                    <div className="absolute bottom-4 left-4 font-sans text-primary text-[10px] bg-black/85 px-3 py-1 border border-primary/30 tracking-widest">
                      SIGNATURE PACKAGING
                    </div>
                  </div>
                </div>

                <div className="order-1 md:order-2">
                  <span className="text-xs text-[#A88C6F] font-bold tracking-widest uppercase block mb-4">CONFIDENTIALITY</span>
                  <h2 className="font-serif text-2xl md:text-4xl text-primary font-bold mb-6">{lang === 'EN' ? 'DISCREET GUARANTEE' : 'การันตีความเป็นส่วนตัวสูงสุด'}</h2>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-8">
                    {lang === 'EN' 
                      ? 'At L\'ÉLÉGANCE, we understand the profound importance of absolute privacy. Every order is packed and shipped in a premium, non-branded plain cardboard outer carton, ensuring the contents remain entirely your secret. No mention of the intimate product type, brand logo, or description ever appears on the external logistics label.' 
                      : 'ที่ เลอเลก็องซ์ เราเข้าใจถึงความสำคัญอันลึกซึ้งของการรักษาความลับส่วนบุคคล สินค้าทุกกล่องจะถูกบรรจุในกล่องกระดาษแข็งนอกสีน้ำตาลเรียบหรูไม่มีการระบุโลโก้แบรนด์หรือประเภทสินค้า ประทับตราปิดแน่นหนา เพื่อให้มั่นใจว่าความลับส่วนตัวของคุณจะถูกปกปิดเป็นอย่างดีตั้งแต่ที่ร้านจนถึงตอนแกะกล่องใช้งาน'}
                  </p>

                  <ul className="space-y-4 text-xs text-on-surface font-semibold">
                    <li className="flex items-center gap-4">
                      <CheckCircle className="text-primary" size={18} />
                      <span>{lang === 'EN' ? 'Unbranded plain external shipping box' : 'กล่องส่งพัสดุภายนอกเรียบง่าย ไร้โลโก้'}</span>
                    </li>
                    <li className="flex items-center gap-4">
                      <CheckCircle className="text-primary" size={18} />
                      <span>{lang === 'EN' ? 'Tamper-Evident luxury wax gold seal' : 'ซีลทองพิเศษป้องกันการเปิดตรวจสอบโดยไม่ได้รับอนุญาต'}</span>
                    </li>
                    <li className="flex items-center gap-4">
                      <CheckCircle className="text-primary" size={18} />
                      <span>{lang === 'EN' ? 'Minimalist billing documentation (no details on statement)' : 'เอกสารบันทึกยอดเงินแบบปกปิดรายละเอียดเฉพาะ'}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Support Help Options */}
            <section className="py-20 max-w-[1200px] mx-auto px-6 md:px-16 text-center border-t border-outline-variant">
              <div className="max-w-2xl mx-auto">
                <h2 className="font-serif text-2xl md:text-3xl text-primary font-bold mb-6">{lang === 'EN' ? 'CONCIERGE LOGISTICS SUPPORT' : 'แผนกคอนเซียร์จช่วยเหลือการขนส่ง'}</h2>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-10">
                  {lang === 'EN' 
                    ? 'Our dedicated logistics ambassadors are available 24/7 to assist with active delivery tracking or specific bespoke scheduling requests.' 
                    : 'ทูตบริการผู้ดูแลความสะดวกด้านโลจิสติกส์ของเราพร้อมบริการคุณตลอด 24 ชั่วโมง เพื่อการช่วยเหลือติดตามพัสดุหรือจัดแจงตารางนัดรับพิเศษ'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg mx-auto">
                  <a 
                    href="mailto:concierge@lelegance.com"
                    className="p-6 bg-surface-container border border-outline-variant hover:border-primary flex flex-col items-center gap-3"
                  >
                    <Mail className="text-primary" size={32} />
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">{lang === 'EN' ? 'EMAIL CONCIERGE' : 'ส่งอีเมลหาทีมงาน'}</span>
                  </a>
                  <button 
                    onClick={() => setIsChatOpen(true)}
                    className="p-6 bg-surface-container border border-outline-variant hover:border-primary flex flex-col items-center gap-3 cursor-pointer"
                  >
                    <MessageSquare className="text-primary" size={32} />
                    <span className="text-xs font-bold tracking-wider text-primary uppercase">{lang === 'EN' ? 'LIVE ASSISTANCE' : 'เปิดแชทรับคำปรึกษา'}</span>
                  </button>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {/* VIEW: ABOUT */}
        {currentTab === 'about' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="w-full"
          >
            {/* Philosophical Hero */}
            <section className="relative py-32 bg-surface-container-lowest flex items-center justify-center text-center">
              <div className="max-w-3xl px-6">
                <span className="text-xs text-[#A88C6F] font-bold tracking-widest uppercase block mb-4">ESTABLISHED 1924</span>
                <h1 className="font-serif text-3xl md:text-6xl text-primary font-bold leading-tight uppercase mb-8">
                  {lang === 'EN' ? 'Crafting the Future of ' : 'สรรค์สร้างอนาคตแห่ง '}
                  <span className="text-[#A88C6F]">{lang === 'EN' ? 'Discreet Luxury' : 'ความหรูหราปกปิด'}</span>
                </h1>
                <div className="w-px h-24 bg-gradient-to-b from-[#A88C6F] to-transparent mx-auto"></div>
              </div>
            </section>

            {/* Parisian Roots Bento Grid with handbag representing core leather work roots */}
            <section className="max-w-[1200px] mx-auto px-6 md:px-16 py-20 border-t border-outline-variant">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                <div className="md:col-span-6 relative group">
                  <div className="absolute -inset-2 border border-primary/20 group-hover:border-primary/50 transition-colors"></div>
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC43P6TaU9fXvT0rdlgZ9WHD0JFCo9SO9gzp1pYJce_5nhD-w3NDdJxBVc7G3XQ0sl3wUPmaZlee9R99h3RHmEh_X8y9_ffAAXMDj8ojJgdHh82sjUkJFQ1LsQVk-Z7DgeRNB22LsvLYKLIExVVqglsYevx0-DagKdqzBCXuBP1FfwZk7rgbPrcR-PpQ18wW2IRf5UJXPrbSSghCUlmw-VWw6WWT-dGFkgiO-OTYNniBHFXbHkJclu3nR0Z0DwGQtPUFw535Fo1m2k" 
                    alt="Bespoke leather handbag" 
                    className="w-full object-cover aspect-[4/5] luxury-border"
                  />
                </div>

                <div className="md:col-span-6 flex flex-col justify-center">
                  <span className="text-xs text-[#A88C6F] tracking-widest font-bold uppercase mb-2">{lang === 'EN' ? 'PARISIAN CREATION' : 'มรดกจากกรุงปารีส'}</span>
                  <h3 className="font-serif text-2xl md:text-4xl text-primary font-bold mb-6 uppercase">
                    {lang === 'EN' ? 'THE SOUL OF SOPHISTICATION' : 'จิตวิญญาณของความประณีต'}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-6">
                    {lang === 'EN' 
                      ? 'L\'ÉLÉGANCE was born from a singular vision: to redefine luxury through the lens of modern minimalism. We believe that true status isn\'t shouted; it is whispered through the quality of a stitch, the weight of a fabric, and the timelessness of a silhouette.' 
                      : 'เลอเลก็องซ์ กำเนิดขึ้นจากวิสัยทัศน์เดียว นั่นคือนิยามความหรูหราผ่านมุมมองของลัทธิมินิมอลลิสต์ร่วมสมัย เราเชื่อว่าสถานภาพที่แท้จริงไม่ได้มาจากการป่าวประกาศ แต่คือการกระซิบผ่านความประณีตของรอยเย็บ น้ำหนักของเนื้อวัสดุ และรูปทรงที่งดงามเหนือกาลเวลา'}
                  </p>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-8">
                    {lang === 'EN' 
                      ? 'Our Parisian atelier serves as the heart of our creation, where traditional master craftsmanship meets avant-garde material safety protocols, ensuring that every piece is as exceptionally safe as it is aesthetically perfect.' 
                      : 'ห้องเสื้อสตูดิโอของเราในปารีสเปรียบเสมือนหัวใจสำคัญของงานสร้างสรรค์ ที่ซึ่งความชำนาญโบราณดั้งเดิมมาพบกับความปลอดภัยทางชีวภาพของเครื่องมืออันล้ำสมัย มอบความปลอดภัยสูงสุดควบคู่กับความงดงามเหนือระดับ'}
                  </p>
                  
                  <div>
                    <button 
                      onClick={() => setCurrentTab('collections')}
                      className="bg-primary text-white font-bold text-xs tracking-widest px-8 py-4 hover:bg-primary-container hover:scale-105 active:scale-95 uppercase transition-all"
                    >
                      {lang === 'EN' ? 'DISCOVER THE CRAFT' : 'เยี่ยมชมคอลเลกชัน'}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Core Values Section */}
            <section className="bg-surface-container-lowest py-20 border-y border-outline-variant">
              <div className="max-w-[1200px] mx-auto px-6 md:px-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                  <div className="p-8 hover:bg-surface-container-low border border-transparent hover:border-primary/30 transition-colors">
                    <Shield className="text-primary text-4xl mx-auto mb-6" />
                    <h4 className="font-serif text-xl font-bold text-primary mb-4 uppercase">{lang === 'EN' ? 'SAFETY FIRST' : 'ความปลอดภัยอันดับหนึ่ง'}</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {lang === 'EN' 
                        ? 'Every single material is rigorously dermatologically evaluated against elite luxury standards, ensuring non-toxic, skin-safe, and sustainable interactions.' 
                        : 'วัสดุทั้งหมดได้รับการทดสอบทางชีววิทยาและผิวหนังอย่างเคร่งครัดตามมาตรฐานลักชัวรีสูงสุด ปราศจากสารพิษ ปลอดภัย 100%'}
                    </p>
                  </div>

                  <div className="p-8 hover:bg-surface-container-low border border-transparent hover:border-primary/30 transition-colors border-y md:border-y-0 md:border-x border-outline-variant">
                    <Award className="text-primary text-4xl mx-auto mb-6" />
                    <h4 className="font-serif text-xl font-bold text-primary mb-4 uppercase">{lang === 'EN' ? 'PURE ARTISTRY' : 'งานช่างศิลป์แท้จริง'}</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {lang === 'EN' 
                        ? 'We collaborate exclusively with certified master artisans who have spent decades perfecting material precision in the historic fashion districts of France.' 
                        : 'เราร่วมมือแบบเอกสิทธิ์กับช่างทองช่างศิลป์มือเอกผู้ผ่านประสบการณ์หลายทศวรรษในการสร้างสรรค์ชิ้นงานวิจิตรในปารีส'}
                    </p>
                  </div>

                  <div className="p-8 hover:bg-surface-container-low border border-transparent hover:border-primary/30 transition-colors">
                    <Sparkles className="text-primary text-4xl mx-auto mb-6" />
                    <h4 className="font-serif text-xl font-bold text-primary mb-4 uppercase">{lang === 'EN' ? 'CONSCIOUS CARE' : 'ใส่ใจสิ่งแวดล้อม'}</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {lang === 'EN' 
                        ? 'Luxury that gives back. Our "Circular Elegance" initiative ensures entirely zero-waste packaging production and ethically sourced organic ingredients.' 
                        : 'ความหรูหราที่คืนประโยชน์สู่ธรรมชาติ โครงการพิเศษของเราช่วยให้มั่นใจว่ากระบวนการบรรจุภัณฑ์ไร้ขยะสะสมและเป็นมิตรกับสิ่งแวดล้อม'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Timeless Heritage Timeline with photo gallery */}
            <section className="py-20 max-w-[1200px] mx-auto px-6 md:px-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-5 flex flex-col justify-center">
                  <span className="text-xs text-[#A88C6F] font-bold tracking-widest uppercase mb-2">{lang === 'EN' ? 'OUR LEGACY' : 'มรดกตกทอดของเรา'}</span>
                  <h3 className="font-serif text-3xl md:text-5xl font-bold text-primary leading-tight mb-8">
                    {lang === 'EN' ? 'A Century of ' : 'หนึ่งศตวรรษแห่ง '} <br/>
                    <span className="text-[#A88C6F] italic font-light">{lang === 'EN' ? 'Uncompromising Excellence' : 'ความดีเลิศไม่ยอมลดละ'}</span>
                  </h3>

                  <div className="space-y-6">
                    {STORIES.map((st, i) => (
                      <div key={i} className="flex gap-6 pb-6 border-b border-outline-variant/30">
                        <span className="text-[#A88C6F] font-serif text-2xl font-bold">{st.year}</span>
                        <div>
                          <h5 className="font-sans text-xs font-bold tracking-widest text-primary uppercase mb-1">{st.title[lang]}</h5>
                          <p className="text-xs text-on-surface-variant leading-relaxed">{st.description[lang]}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div className="relative group overflow-hidden border border-outline-variant">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZ5U8r68GdCGCifF3dVJsCQdg-igISdpylMqjzkx-zl7VgvKYEinP0Y6WdK9ZHLvo6CeaYTq9EsFFZ-oLyHq9_zlzLp-NY7rmGtd0qRwtTdjU1RI3dykiupEqvanilu1LNY1HdJ-LDeQo4AwpyV-dsiygTiaXgMuf_9bAQ-IHW9wMaOHQbHgwm1lydBnxHgR45OoxsR0HPmuM2qAwqXSBvutEZcmggd0b7sTgAQqnT0FW8A4BzXcOc-ZyU8__gi3CZEL-8RE4fwEs" 
                          alt="Artisan hands" 
                          className="w-full object-cover grayscale aspect-square filter brightness-75 hover:brightness-100 transition-all"
                        />
                      </div>
                      <div className="relative group overflow-hidden border border-outline-variant">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzK8iQYCJcrMSJp4jAlzsK8iDcaVYlZDBq2poB-mNwa487CsoZxtiTXSY_qcpF_jh1cKw5X4lrFtra-ksdBpu16eKTdvTeQTqpjCfv0Qf75y4FCVRvv6fbEPKGkeDt1eyFVBvszyI4aM8SXzrFv3g-DReYKfwFE_aokRYsN_6YlIeylWtpz5tcx43XoDj-WZopvrLJnACf4J967eTFLw20dhBsDKzBfvavjUuKEGM7dCt-iXMFnFremBM6ZlgO_8-sVTxlpRR5vsY" 
                          alt="Luxury facade" 
                          className="w-full object-cover aspect-[3/4] filter brightness-75 hover:brightness-100 transition-all"
                        />
                      </div>
                    </div>

                    <div className="pt-12 space-y-4">
                      <div className="relative group overflow-hidden border border-outline-variant">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAflKEqAS8etRIeteYFMgKt76T3cRP9oBeTFnueoEV2AmEL-_HBdMHLDn2lzBApGniuLMZijN6mWnefR--I4euzpDqKhs6uOcZAEFaaoqwXGsKx4KF2XyJm4Mfpq0QG8xiesCG3VKs9Jy4qfzvPUWV6XyMEnsxgnvfnuxDVgZkj3N1UU6i1K2YoouyqRwAadL5kt88OOY1wGJrDg8A6UMhzw3YAg5hF8kueg5sMSaGW9neH_Lk1OVKvoyM1ptpqmNK4iUY-6Y9c_Z8" 
                          alt="Jewelry details" 
                          className="w-full object-cover aspect-[3/4] filter brightness-75 hover:brightness-100 transition-all"
                        />
                      </div>
                      <div className="relative group overflow-hidden border border-outline-variant">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuOf0yU7lqQFF6aQEecRrs_PVeL-WAdfe98wh2YxRDHkF30hAyUIZJUUObJvTWpYVo82of56lReNt9NoGwuNfNLDJ5-GQupAPELE0kaHMR_lnvfTvV0Bx4it8KYk_GGjYosc74sc-P5v0QZAyM1hR6dZrljwY2EWmMqiimjBfB6deqmab7XCjLa4GWUO8VkfEEHPVoMHVs6LzSsYrbJM7wdfj2RowJclmjDZ_SQEnLzSqPJXsO2BdjELu-xYKaLhEWdlBDStROYdI" 
                          alt="Model portrait" 
                          className="w-full object-cover grayscale aspect-square filter brightness-75 hover:brightness-100 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Static trust markers with icons */}
            <section className="py-12 border-t border-outline-variant bg-surface-container-lowest">
              <div className="max-w-[1200px] mx-auto px-6 md:px-16 flex flex-wrap justify-center sm:justify-between items-center opacity-60 gap-8">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="text-primary text-xl" />
                  <span className="text-[10px] font-bold tracking-widest text-primary">CERTIFIED PARISIAN CRAFT</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="text-primary text-xl" />
                  <span className="text-[10px] font-bold tracking-widest text-primary">ELITE ENCRYPTED LOGISTICS</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="text-primary text-xl" />
                  <span className="text-[10px] font-bold tracking-widest text-primary">GLOBAL SUSTAINABILITY AWARD</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="text-primary text-xl" />
                  <span className="text-[10px] font-bold tracking-widest text-primary">LIFETIME EXCELLENCE GUARANTEE</span>
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </main>

      {/* 4. Product Quickview Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" id="detail-modal-overlay">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-surface-container border border-primary/40 p-6 md:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative text-left"
            >
              <button 
                id="close-modal-btn"
                onClick={() => setSelectedProduct(null)} 
                className="absolute top-4 right-4 text-primary hover:text-[#A88C6F] p-1 hover:scale-110"
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                <div className="luxury-border p-4 bg-surface-container-low flex items-center justify-center">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name[lang]} 
                    className="w-full object-cover max-h-[380px] rounded-sm"
                  />
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-[#A88C6F] uppercase mb-2 block">{selectedProduct.category[lang]}</span>
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-3">{selectedProduct.name[lang]}</h2>
                    <span className="text-lg font-serif font-bold text-primary tracking-wide block mb-4">{selectedProduct.price.toLocaleString()}฿</span>
                    
                    <p className="text-xs text-on-surface-variant leading-relaxed mb-6 italic">
                      "{selectedProduct.tagline[lang]}"
                    </p>
                    
                    <p className="text-xs text-on-surface leading-relaxed mb-6">
                      {selectedProduct.description[lang]}
                    </p>

                    <h4 className="text-[11px] font-bold text-[#A88C6F] tracking-widest uppercase mb-3">{lang === 'EN' ? 'PREMIUM FEATURES' : 'คุณสมบัติเด่นพิเศษ'}</h4>
                    <ul className="space-y-2 mb-6">
                      {selectedProduct.features?.map((feat, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs">
                          <Check className="text-primary" size={14} />
                          <span>{feat[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-4 mt-6 pt-6 border-t border-outline-variant/30">
                    <button 
                      onClick={() => {
                        addToCart(selectedProduct);
                        setSelectedProduct(null);
                      }}
                      className="flex-grow bg-primary hover:bg-primary-container text-white font-bold text-xs tracking-widest py-4 transition-colors uppercase"
                    >
                      {lang === 'EN' ? 'ADD TO SHOPPING BAG' : 'เพิ่มใส่ถุงกระดาษช้อปปิ้ง'}
                    </button>
                    <button 
                      onClick={() => setSelectedProduct(null)}
                      className="border border-primary/20 hover:border-primary text-primary px-6 py-4 text-xs tracking-wider"
                    >
                      {lang === 'EN' ? 'BACK' : 'ย้อนกลับ'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. Shopping Cart Sidebar Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" id="cart-drawer-overlay">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsCartOpen(false)}
            />
            <motion.aside 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="relative h-full w-full sm:w-96 bg-surface-container-lowest border-l border-outline-variant shadow-2xl flex flex-col z-10 p-6 text-left"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 text-primary font-serif text-xl font-bold">
                  <ShoppingBag size={24} />
                  <span>{lang === 'EN' ? 'SHOPPING BAG' : 'ถุงช้อปปิ้ง'}</span>
                </div>
                <button 
                  id="close-cart-btn"
                  onClick={() => setIsCartOpen(false)} 
                  className="text-primary hover:text-[#A88C6F] p-2"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Free Express Shipping Meter */}
              <div className="bg-surface-container-low border border-primary/30 p-3 mb-6">
                <p className="text-[10px] tracking-wide text-[#A88C6F] font-bold uppercase mb-1 flex justify-between">
                  <span>{lang === 'EN' ? 'FREE EXPRESS SHIPPING' : 'บริการจัดส่งด่วนพิเศษฟรี'}</span>
                  <span>100% {lang === 'EN' ? 'UNLOCKED' : 'ปลดล็อกแล้ว'}</span>
                </p>
                <div className="w-full bg-surface-container-high h-1.5 luxury-border">
                  <div className="bg-primary h-full w-full"></div>
                </div>
                <p className="text-[9px] text-on-surface-variant mt-1">
                  {lang === 'EN' ? 'Complimentary priority delivery is applied to your bag.' : 'คุณได้รับสิทธิ์ส่งด่วนพิเศษฟรีทันทีไม่มีข้อจำกัด'}
                </p>
              </div>

              {/* Cart Items List */}
              <div className="flex-grow overflow-y-auto space-y-4 pr-1">
                {cart.length === 0 ? (
                  <div className="text-center py-20 flex flex-col items-center gap-4 text-on-surface-variant">
                    <ShoppingBag size={48} className="opacity-30" />
                    <p className="text-xs uppercase tracking-widest">{lang === 'EN' ? 'Your bag is empty.' : 'ถุงช้อปปิ้งของคุณยังว่างอยู่'}</p>
                    <button 
                      onClick={() => { setIsCartOpen(false); setCurrentTab('collections'); }}
                      className="border border-primary text-primary px-4 py-2 text-[10px] tracking-wider uppercase hover:bg-primary/10"
                    >
                      {lang === 'EN' ? 'BROWSE COLLECTIONS' : 'ชมผลิตภัณฑ์เพื่อเริ่มเลือกซื้อ'}
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex gap-4 p-3 bg-surface-container border border-outline-variant/50 relative">
                      <div className="w-20 h-24 bg-surface-container-lowest overflow-hidden flex items-center justify-center border border-outline-variant/30 flex-shrink-0">
                        <img src={item.product.image} alt={item.product.name[lang]} className="w-full h-full object-cover" />
                      </div>
                      
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <h4 className="font-serif text-sm font-bold text-primary pr-6 line-clamp-1">{item.product.name[lang]}</h4>
                          <span className="text-[10px] text-[#A88C6F]">{item.product.category[lang]}</span>
                        </div>
                        
                        <div className="flex justify-between items-center mt-2">
                          <div className="flex items-center gap-2 border border-outline-variant bg-surface-container-low px-1 py-0.5">
                            <button 
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="text-primary hover:text-[#A88C6F] p-1"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-xs font-semibold px-2 text-primary">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="text-primary hover:text-[#A88C6F] p-1"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          
                          <span className="text-xs font-serif font-bold text-primary">{(item.product.price * item.quantity).toLocaleString()}฿</span>
                        </div>
                      </div>

                      {/* Remove item button */}
                      <button 
                        onClick={() => removeFromCart(item.product.id)}
                        className="absolute top-2 right-2 text-on-surface-variant hover:text-red-400 p-1"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Promo code & Totals footer */}
              {cart.length > 0 && (
                <div className="pt-6 border-t border-outline-variant/60 bg-surface-container-lowest mt-4 space-y-4">
                  {/* Promo Input */}
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder={lang === 'EN' ? 'PRIVILEGE PROMO CODE' : 'รหัสโปรโมชันสิทธิพิเศษ'}
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      disabled={discountApplied}
                      className="bg-surface-container-low border border-outline-variant text-primary text-[10px] px-3 py-2 flex-grow outline-none focus:border-primary uppercase font-bold"
                    />
                    <button 
                      type="submit"
                      disabled={discountApplied}
                      className="bg-primary/20 hover:bg-primary border border-primary text-primary hover:text-white font-bold text-[10px] px-4 py-2 transition-colors disabled:opacity-50"
                    >
                      {discountApplied ? (lang === 'EN' ? 'APPLIED' : 'ใช้แล้ว') : (lang === 'EN' ? 'APPLY' : 'ใช้รหัส')}
                    </button>
                  </form>
                  {discountApplied && (
                    <p className="text-[10px] text-green-400 font-semibold uppercase flex items-center gap-1">
                      <Check size={12} />
                      <span>{lang === 'EN' ? '15% privilege discount applied successfully!' : 'ส่วนลดสิทธิพิเศษ 15% ถูกปรับใช้แล้วค่ะ!'}</span>
                    </p>
                  )}

                  {/* Pricing Overview */}
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-on-surface-variant">
                      <span>{lang === 'EN' ? 'Subtotal' : 'ยอดรวมสินค้า'}</span>
                      <span>{subtotal.toLocaleString()}฿</span>
                    </div>
                    {discountApplied && (
                      <div className="flex justify-between text-green-400">
                        <span>{lang === 'EN' ? 'Privilege Promo (15%)' : 'ส่วนลดพิเศษ (15%)'}</span>
                        <span>-{promoDiscount.toLocaleString()}฿</span>
                      </div>
                    )}
                    <div className="flex justify-between text-on-surface-variant">
                      <span>{lang === 'EN' ? 'Express Worldwide Shipping' : 'บริการจัดส่งด่วนทั่วโลก'}</span>
                      <span className="text-primary font-bold uppercase">{lang === 'EN' ? 'FREE' : 'ฟรี'}</span>
                    </div>
                    <div className="h-px bg-outline-variant my-2"></div>
                    <div className="flex justify-between text-sm font-serif font-bold text-primary">
                      <span>{lang === 'EN' ? 'GRAND TOTAL' : 'ยอดสุทธิรวม'}</span>
                      <span className="text-[#A88C6F] text-lg">{total.toLocaleString()}฿</span>
                    </div>
                  </div>

                  {/* Checkout Actions */}
                  <div className="pt-2">
                    <button 
                      id="checkout-init-btn"
                      onClick={() => {
                        setIsCartOpen(false);
                        setIsCheckoutOpen(true);
                        setCheckoutStep('details');
                      }}
                      className="w-full bg-primary hover:bg-primary-container text-white font-bold text-xs tracking-widest py-4 transition-colors uppercase text-center block"
                    >
                      {lang === 'EN' ? 'PROCEED TO DISCREET CHECKOUT' : 'ชำระเงินมิดชิดอย่างปลอดภัย'}
                    </button>
                    <p className="text-[9px] text-on-surface-variant text-center mt-2">
                      {lang === 'EN' ? '🔒 256-bit bank encrypted, fully secured transaction.' : '🔒 การชำระเงินเข้ารหัสธนาคาร 256 บิต ปลอดภัย 100%'}
                    </p>
                  </div>
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* 6. Checkout Mockup Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" id="checkout-modal-overlay">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-surface-container border border-primary/50 p-6 md:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto relative text-left"
            >
              <button 
                id="close-checkout-btn"
                onClick={() => setIsCheckoutOpen(false)} 
                className="absolute top-4 right-4 text-primary hover:text-[#A88C6F] p-1 hover:scale-110"
              >
                <X size={24} />
              </button>

              {checkoutStep === 'details' ? (
                <div>
                  <h2 className="font-serif text-2xl font-bold text-primary mb-2 uppercase flex items-center gap-2">
                    <Lock className="text-primary" size={22} />
                    <span>{lang === 'EN' ? 'SECURE PRIVATE CHECKOUT' : 'การชำระเงินที่ปลอดภัยแบบปกปิด'}</span>
                  </h2>
                  <p className="text-[10px] text-on-surface-variant mb-6 uppercase">
                    {lang === 'EN' 
                      ? 'No brand name L\'ÉLÉGANCE will appear on your financial bank statement or parcel.' 
                      : 'จะไม่มีชื่อแบรนด์ปรากฏบนบันทึกธุรกรรมธนาคารหรือฉลากพัสดุของคุณอย่างเด็ดขาด'}
                  </p>

                  <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-[#A88C6F] tracking-widest uppercase block mb-1">{lang === 'EN' ? 'FULL NAME' : 'ชื่อ-นามสกุล'}</label>
                        <input 
                          type="text" 
                          required
                          value={orderForm.name}
                          onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                          className="w-full bg-surface-container-lowest border border-outline text-xs text-primary p-3 outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-[#A88C6F] tracking-widest uppercase block mb-1">{lang === 'EN' ? 'EMAIL ADDRESS' : 'อีเมล'}</label>
                        <input 
                          type="email" 
                          required
                          value={orderForm.email}
                          onChange={(e) => setOrderForm({ ...orderForm, email: e.target.value })}
                          className="w-full bg-surface-container-lowest border border-outline text-xs text-primary p-3 outline-none focus:border-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-[#A88C6F] tracking-widest uppercase block mb-1">{lang === 'EN' ? 'SHIPPING ADDRESS (PRIVATE DISCREET PARCEL)' : 'ที่อยู่จัดส่ง (ปกปิดพัสดุมิดชิด)'}</label>
                      <textarea 
                        required
                        rows={2}
                        value={orderForm.address}
                        onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                        className="w-full bg-surface-container-lowest border border-outline text-xs text-primary p-3 outline-none focus:border-primary"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-[#A88C6F] tracking-widest uppercase block mb-1">{lang === 'EN' ? 'CITY' : 'จังหวัด/เมือง'}</label>
                        <input 
                          type="text" 
                          required
                          value={orderForm.city}
                          onChange={(e) => setOrderForm({ ...orderForm, city: e.target.value })}
                          className="w-full bg-surface-container-lowest border border-outline text-xs text-primary p-3 outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-[#A88C6F] tracking-widest uppercase block mb-1">{lang === 'EN' ? 'POSTAL CODE' : 'รหัสไปรษณีย์'}</label>
                        <input 
                          type="text" 
                          required
                          value={orderForm.postalCode}
                          onChange={(e) => setOrderForm({ ...orderForm, postalCode: e.target.value })}
                          className="w-full bg-surface-container-lowest border border-outline text-xs text-primary p-3 outline-none focus:border-primary"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-[#A88C6F] tracking-widest uppercase block mb-1">{lang === 'EN' ? 'CONTACT TELEPHONE' : 'เบอร์โทรศัพท์ติดต่อ'}</label>
                      <input 
                        type="tel" 
                        required
                        value={orderForm.phone}
                        onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                        placeholder="e.g. +66 81 234 5678"
                        className="w-full bg-surface-container-lowest border border-outline text-xs text-primary p-3 outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-[#A88C6F] tracking-widest uppercase block mb-2">{lang === 'EN' ? 'DISCREET PAYMENT METHOD' : 'วิธีการชำระเงินที่ปลอดภัย'}</label>
                      <div className="grid grid-cols-3 gap-3">
                        <button 
                          type="button"
                          onClick={() => setOrderForm({ ...orderForm, paymentMethod: 'card' })}
                          className={`p-3 border text-xs text-center font-bold flex flex-col items-center justify-center gap-1 ${orderForm.paymentMethod === 'card' ? 'border-primary bg-primary/10 text-primary' : 'border-outline-variant text-primary'}`}
                        >
                          <Award size={18} />
                          <span>LUXURY CARD</span>
                        </button>
                        <button 
                          type="button"
                          onClick={() => setOrderForm({ ...orderForm, paymentMethod: 'transfer' })}
                          className={`p-3 border text-xs text-center font-bold flex flex-col items-center justify-center gap-1 ${orderForm.paymentMethod === 'transfer' ? 'border-primary bg-primary/10 text-primary' : 'border-outline-variant text-primary'}`}
                        >
                          <ShieldCheck size={18} />
                          <span>BANK TRANSFER</span>
                        </button>
                        <button 
                          type="button"
                          onClick={() => setOrderForm({ ...orderForm, paymentMethod: 'apple' })}
                          className={`p-3 border text-xs text-center font-bold flex flex-col items-center justify-center gap-1 ${orderForm.paymentMethod === 'apple' ? 'border-primary bg-primary/10 text-primary' : 'border-outline-variant text-primary'}`}
                        >
                          <Sparkles size={18} />
                          <span>APPLE PAY</span>
                        </button>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-outline-variant/30 flex justify-between items-center">
                      <div>
                        <span className="text-[10px] text-on-surface-variant block uppercase">{lang === 'EN' ? 'DUE TOTAL' : 'ยอดที่ต้องชำระ'}</span>
                        <span className="font-serif text-lg font-bold text-primary">{total.toLocaleString()}฿</span>
                      </div>
                      <button 
                        type="submit"
                        className="bg-primary hover:bg-primary-container text-white font-bold text-xs tracking-widest px-8 py-4 transition-colors uppercase"
                      >
                        {lang === 'EN' ? 'PLACE SECURE ORDER' : 'สั่งซื้ออย่างปลอดภัยทันที'}
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="text-center py-10 space-y-6">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto border border-primary">
                    <Check className="text-primary" size={44} />
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-primary uppercase">{lang === 'EN' ? 'TRANSACTION SECURED' : 'สั่งซื้อเสร็จสิ้นปลอดภัย'}</h2>
                  <p className="text-xs text-primary max-w-md mx-auto leading-relaxed">
                    {lang === 'EN' 
                      ? 'Thank you for choosing L\'ÉLÉGANCE. Your order details have been captured with absolute security. A secret confirmation email has been dispatched, and your parcel will begin packaging with discreet outer layers.' 
                      : 'ขอบพระคุณอย่างยิ่งที่เลือกใช้บริการ เลอเลก็องซ์ ข้อมูลพัสดุของคุณได้รับการบันทึกในระบบด้วยความปลอดภัยขั้นสูงสุดแล้ว จดหมายยืนยันความลับถูกส่งเข้าอีเมลของท่านแล้ว และพัสดุจะถูกบรรจุในกล่องดำปกปิดแบบซิกเนเจอร์โดยเร็วที่สุดค่ะ'}
                  </p>

                  <div className="p-4 bg-surface-container-low border border-primary/20 max-w-xs mx-auto text-left text-xs space-y-1 text-on-surface-variant">
                    <p><strong className="text-[#A88C6F]">{lang === 'EN' ? 'Patron Name:' : 'ชื่อผู้รับ:'}</strong> {orderForm.name}</p>
                    <p><strong className="text-[#A88C6F]">{lang === 'EN' ? 'Tracking ID:' : 'รหัสพัสดุลับ:'}</strong> LE-79281-CONF</p>
                    <p><strong className="text-[#A88C6F]">{lang === 'EN' ? 'Express Delivery:' : 'ระบบขนส่ง:'}</strong> {lang === 'EN' ? '1-2 Days Local Priority' : 'ด่วนพิเศษพรีเมียม 1-2 วัน'}</p>
                  </div>

                  <button 
                    onClick={() => {
                      setIsCheckoutOpen(false);
                      setCurrentTab('home');
                    }}
                    className="bg-primary hover:bg-primary-container text-white font-bold text-xs tracking-widest px-10 py-4 transition-colors uppercase"
                  >
                    {lang === 'EN' ? 'RETURN TO BOUTIQUE' : 'กลับสู่หน้าหลักบูติก'}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. Floating Luxury Concierge Assistant Panel */}
      <div className="fixed bottom-6 right-6 z-40">
        <button 
          id="concierge-chat-btn"
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="bg-primary text-white hover:bg-primary-container p-4 rounded-full shadow-2xl flex items-center justify-center border border-primary hover:scale-105 active:scale-95 transition-all cursor-pointer relative group"
        >
          {isChatOpen ? <X size={24} /> : <MessageSquare size={24} />}
          <span className="absolute right-14 bg-surface-container text-[#A88C6F] border border-primary text-[9px] tracking-widest px-3 py-1 uppercase rounded-sm opacity-0 group-hover:opacity-100 transition-opacity hidden sm:inline whitespace-nowrap">
            {lang === 'EN' ? "CONCIERGE LIVE ADVISOR" : "ที่ปรึกษาส่วนตัวส่วนบุคคล"}
          </span>
        </button>

        <AnimatePresence>
          {isChatOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="absolute bottom-16 right-0 w-80 sm:w-96 bg-surface-container border border-primary/50 shadow-2xl flex flex-col h-[460px] rounded-sm text-left"
              id="concierge-panel"
            >
              {/* Advisor Header */}
              <div className="p-4 bg-surface-container-low border-b border-outline-variant flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-surface-container border border-primary flex items-center justify-center">
                      <Sparkles className="text-primary" size={20} />
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-surface-container"></span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-primary tracking-wide uppercase">{lang === 'EN' ? "L'ÉLÉGANCE CONCIERGE" : "ที่ปรึกษา เลอเลก็องซ์"}</h4>
                    <span className="text-[9px] text-[#A88C6F] uppercase">{lang === 'EN' ? "Online - Personal Advisor" : "ออนไลน์ - ที่ปรึกษาส่วนตัว"}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setIsChatOpen(false)}
                  className="text-primary hover:text-[#A88C6F]"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Messages viewport */}
              <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-surface-container-lowest">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div 
                      className={`max-w-[80%] p-3 text-xs leading-relaxed ${
                        msg.sender === 'user' 
                          ? 'bg-primary/10 text-primary border border-primary/30' 
                          : 'bg-surface-container text-on-surface border border-outline-variant/60'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Suggested quick question tags */}
              <div className="p-2 border-t border-outline-variant/40 bg-surface-container-low flex flex-wrap gap-1.5 overflow-x-auto whitespace-nowrap">
                <button 
                  onClick={() => { setChatInput(lang === 'EN' ? "Tell me about Discreet Packaging" : "ความปกปิดส่วนตัวของพัสดุ"); }}
                  className="text-[9px] border border-primary/30 text-primary bg-surface-container hover:bg-primary/10 px-2 py-1 rounded-sm cursor-pointer"
                >
                  {lang === 'EN' ? "🔒 Discretion" : "🔒 การปกปิดพัสดุ"}
                </button>
                <button 
                  onClick={() => { setChatInput(lang === 'EN' ? "How fast is delivery?" : "ใช้เวลาจัดส่งกี่วัน"); }}
                  className="text-[9px] border border-primary/30 text-primary bg-surface-container hover:bg-primary/10 px-2 py-1 rounded-sm cursor-pointer"
                >
                  {lang === 'EN' ? "⚡ Shipping" : "⚡ ระยะเวลาจัดส่ง"}
                </button>
                <button 
                  onClick={() => { setChatInput(lang === 'EN' ? "What is Midnight Silk?" : "รุ่นมิดไนท์ซิลก์คืออะไร"); }}
                  className="text-[9px] border border-primary/30 text-primary bg-surface-container hover:bg-primary/10 px-2 py-1 rounded-sm cursor-pointer"
                >
                  {lang === 'EN' ? "🖤 Midnight Silk" : "🖤 รุ่นมิดไนท์ซิลก์"}
                </button>
              </div>

              {/* Chat Form input */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-outline-variant flex gap-2 bg-surface-container">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={lang === 'EN' ? "Inquire personal concierge..." : "สอบถามที่ปรึกษาปารีเซียง..."}
                  className="flex-grow bg-surface-container-lowest border border-outline-variant text-xs text-primary px-3 py-2 outline-none focus:border-primary"
                />
                <button 
                  type="submit"
                  className="bg-primary hover:bg-primary-container text-white font-bold text-xs px-4 py-2 uppercase cursor-pointer"
                >
                  {lang === 'EN' ? "ASK" : "ถาม"}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 8. Elegant Footer */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-6 md:px-16 max-w-[1200px] mx-auto py-16">
          <div className="flex flex-col gap-6 text-left">
            <div className="font-serif text-2xl text-primary font-bold tracking-widest uppercase">L'ÉLÉGANCE</div>
            <p className="text-xs text-on-surface-variant max-w-xs leading-relaxed">
              {lang === 'EN' 
                ? 'The world\'s most discreet and sophisticated luxury intimacy brand. Designed in Paris, crafted for global excellence.' 
                : 'แบรนด์ผลิตภัณฑ์ความใกล้ชิดระดับหรูหราที่ปกปิดมิดชิดและประณีตที่สุดในโลก ออกแบบในกรุงปารีส รังสรรค์เพื่อความเป็นเลิศระดับสากล'}
            </p>
            <div className="flex gap-4">
              <span className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                <Globe size={16} />
              </span>
              <span className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                <Shield size={16} />
              </span>
              <span className="w-8 h-8 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                <Award size={16} />
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 text-left">
            <h4 className="font-sans text-xs font-bold text-primary tracking-widest uppercase">{lang === 'EN' ? 'QUICK NAVIGATION' : 'เมนูด่วน'}</h4>
            <div className="flex flex-col gap-3 text-xs">
              <button 
                onClick={() => setCurrentTab('home')}
                className="text-on-surface-variant hover:text-primary text-left transition-colors font-medium hover:translate-x-1"
              >
                {lang === 'EN' ? 'HOME SCREEN' : 'หน้าแรกบูติก'}
              </button>
              <button 
                onClick={() => setCurrentTab('collections')}
                className="text-on-surface-variant hover:text-primary text-left transition-colors font-medium hover:translate-x-1"
              >
                {lang === 'EN' ? 'LUXURY COLLECTIONS' : 'คอลเลกชันสินค้าทั้งหมด'}
              </button>
              <button 
                onClick={() => setCurrentTab('about')}
                className="text-on-surface-variant hover:text-primary text-left transition-colors font-medium hover:translate-x-1"
              >
                {lang === 'EN' ? 'OUR PARISIAN STORY' : 'ประวัติความเป็นมาของเรา'}
              </button>
              <button 
                onClick={() => setCurrentTab('shipping')}
                className="text-on-surface-variant hover:text-primary text-left transition-colors font-medium hover:translate-x-1"
              >
                {lang === 'EN' ? 'SHIPPING & GUARANTEES' : 'การจัดส่งด่วนพิเศษ & ความเป็นส่วนตัว'}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 text-left">
            <h4 className="font-sans text-xs font-bold text-primary tracking-widest uppercase">{lang === 'EN' ? 'CUSTOMER CONCIERGE' : 'ฝ่ายดูแลบริการอุปการคุณ'}</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {lang === 'EN' ? 'Available Mon-Fri 09:00 - 18:00 (GMT+7)' : 'เปิดบริการ จันทร์-ศุกร์ 09:00 - 18:00 (GMT+7)'}
            </p>
            <a href="tel:+66021234567" className="text-xs text-primary font-bold hover:underline">
              T: +66 (0) 2 123 4567
            </a>
            <a href="mailto:concierge@lelegance.com" className="text-xs text-primary font-bold hover:underline">
              E: concierge@lelegance.com
            </a>
          </div>
        </div>

        {/* Localized Copyright Footer */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 py-8 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-4 text-on-surface-variant text-[11px] font-medium opacity-80">
          <div>© 2026 L'ÉLÉGANCE. ALL RIGHTS RESERVED.</div>
          <div className="tracking-widest uppercase font-semibold text-primary text-[10px]">
            {lang === 'EN' ? 'Paris Atelier - Refined Discretion' : 'เลอเลก็องซ์ - นิยามใหม่แห่งความหรูหราที่เหนือระดับ'}
          </div>
        </div>
      </footer>
    </div>
  );
}
