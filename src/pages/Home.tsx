import { useNavigate } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { Dumbbell, Users, TrendingUp, Zap, CheckCircle, Star, ArrowRight, Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-white overflow-hidden">
            {/* Navigation */}
            <motion.nav
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="fixed top-0 w-full bg-black/40 backdrop-blur-2xl border-b border-white/5 z-50"
            >
                <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-3 cursor-pointer"
                    >
                        <div className="bg-gradient-to-br from-emerald-400 to-cyan-500 p-2.5 rounded-xl shadow-lg shadow-emerald-500/20">
                            <Dumbbell className="w-6 h-6 text-white" strokeWidth={2.5} />
                        </div>
                        <div>
                            <div className="text-2xl font-black tracking-tight text-white">FitMesh</div>
                            <div className="text-xs font-semibold text-emerald-400 tracking-widest">PREMIUM FITNESS</div>
                        </div>
                    </motion.div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-10">
                        <a href="#features" className="text-sm font-semibold text-gray-300 hover:text-white transition relative group">
                            Features
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-500 group-hover:w-full transition-all duration-300" />
                        </a>
                        <a href="#how-it-works" className="text-sm font-semibold text-gray-300 hover:text-white transition relative group">
                            How it Works
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-500 group-hover:w-full transition-all duration-300" />
                        </a>
                        <a href="#pricing" className="text-sm font-semibold text-gray-300 hover:text-white transition relative group">
                            Pricing
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-500 group-hover:w-full transition-all duration-300" />
                        </a>
                        <a href="#testimonials" className="text-sm font-semibold text-gray-300 hover:text-white transition relative group">
                            Testimonials
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-500 group-hover:w-full transition-all duration-300" />
                        </a>
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden md:flex gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/login')}
                            className="px-6 py-2.5 border border-white/20 text-white rounded-lg hover:border-emerald-400 hover:text-emerald-400 transition font-semibold text-sm"
                        >
                            Sign In
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/register')}
                            className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg font-semibold text-sm text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition"
                        >
                            Get Started
                        </motion.button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden text-emerald-400"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="md:hidden bg-black/60 backdrop-blur-xl border-t border-white/5 p-6 space-y-4"
                    >
                        <a href="#features" className="block text-sm font-semibold text-gray-300 hover:text-emerald-400 transition">Features</a>
                        <a href="#how-it-works" className="block text-sm font-semibold text-gray-300 hover:text-emerald-400 transition">How it Works</a>
                        <a href="#pricing" className="block text-sm font-semibold text-gray-300 hover:text-emerald-400 transition">Pricing</a>
                        <a href="#testimonials" className="block text-sm font-semibold text-gray-300 hover:text-emerald-400 transition">Testimonials</a>
                        <div className="flex gap-3 pt-4 border-t border-white/10">
                            <button
                                onClick={() => navigate('/login')}
                                className="flex-1 px-4 py-2 border border-white/20 text-white rounded-lg font-semibold text-sm"
                            >
                                Sign In
                            </button>
                            <button
                                onClick={() => navigate('/register')}
                                className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg font-semibold text-sm text-white"
                            >
                                Get Started
                            </button>
                        </div>
                    </motion.div>
                )}
            </motion.nav>

            {/* Hero Section */}
            <section
                className="pt-40 pb-24 px-6 relative overflow-hidden min-h-screen flex items-center"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400&h=900&fit=crop')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed'
                }}
            >
                {/* Premium Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/70 to-black/80 -z-10" />

                {/* Animated Gradient Orbs */}
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-6xl mx-auto text-center w-full relative z-10"
                >
                    {/* Badge */}
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 border border-emerald-400/50 mb-8 backdrop-blur-sm"
                    >
                        <Sparkles size={16} className="text-emerald-300 font-bold" />
                        <span className="text-sm font-bold text-emerald-200">Welcome to the Future of Fitness</span>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="text-7xl md:text-8xl font-black mb-8 leading-tight tracking-tight"
                    >
            <span className="bg-gradient-to-r from-white via-emerald-200 to-cyan-300 bg-clip-text text-transparent">
              Transform
            </span>
                        <br />
                        <span className="text-white">Your Fitness</span>
                        <br />
                        <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Completely
            </span>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-xl md:text-2xl text-gray-100 mb-10 max-w-3xl mx-auto leading-relaxed font-semibold drop-shadow-lg"
                    >
                        Experience the next generation of fitness management. Seamless memberships, powerful tracking, and your complete wellness journey—unified.
                    </motion.p>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row gap-6 justify-center mb-12"
                    >
                        <motion.button
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/register')}
                            className="px-10 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-emerald-500/40 transition-all text-white group"
                        >
                            Start Your Journey <ArrowRight className="group-hover:translate-x-1 transition" size={20} />
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/login')}
                            className="px-10 py-4 border-2 border-white/30 rounded-xl font-bold text-lg hover:border-emerald-400 hover:bg-white/5 transition text-white"
                        >
                            Sign In
                        </motion.button>
                    </motion.div>

                    {/* Trust Indicators */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row gap-8 justify-center text-gray-200"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 flex items-center justify-center">
                                <CheckCircle size={16} className="text-black" />
                            </div>
                            <span className="text-sm font-bold">No credit card required</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 flex items-center justify-center">
                                <CheckCircle size={16} className="text-black" />
                            </div>
                            <span className="text-sm font-bold">7-day free trial</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 flex items-center justify-center">
                                <CheckCircle size={16} className="text-black" />
                            </div>
                            <span className="text-sm font-bold">24/7 Support</span>
                        </div>
                    </motion.div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-32 px-6 relative bg-black">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="max-w-7xl mx-auto"
                >
                    {/* Section Header */}
                    <div className="text-center mb-20">
                        <motion.div
                            variants={itemVariants}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-400/30 mb-6"
                        >
                            <Sparkles size={16} className="text-emerald-400" />
                            <span className="text-sm font-semibold text-emerald-400">POWERFUL FEATURES</span>
                        </motion.div>
                        <motion.h2
                            variants={itemVariants}
                            className="text-6xl md:text-7xl font-black mb-6 tracking-tight"
                        >
                            <span className="text-white">Everything You Need to</span>
                            <br />
                            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Achieve Your Goals
              </span>
                        </motion.h2>
                        <motion.p
                            variants={itemVariants}
                            className="text-xl text-gray-400 max-w-2xl mx-auto"
                        >
                            Comprehensive tools designed to keep you motivated, informed, and connected.
                        </motion.p>
                    </div>

                    {/* Features Grid */}
                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            {
                                icon: Dumbbell,
                                title: 'Smart Membership Management',
                                description: 'Choose from flexible plans, pause anytime, and manage all your memberships seamlessly in one unified dashboard.',
                                gradient: 'from-emerald-500/20 to-teal-600/20',
                                borderColor: 'border-emerald-500/20'
                            },
                            {
                                icon: TrendingUp,
                                title: 'Advanced Progress Tracking',
                                description: 'Monitor your fitness journey with detailed analytics, comprehensive reports, and actionable insights.',
                                gradient: 'from-cyan-500/20 to-blue-600/20',
                                borderColor: 'border-cyan-500/20'
                            },
                            {
                                icon: Users,
                                title: 'Thriving Community',
                                description: 'Connect with thousands of fitness enthusiasts, share achievements, and get motivated together.',
                                gradient: 'from-violet-500/20 to-purple-600/20',
                                borderColor: 'border-violet-500/20'
                            },
                            {
                                icon: Zap,
                                title: 'Secure Payments',
                                description: 'Fast, secure, and convenient payment options with industry-leading encryption and support.',
                                gradient: 'from-amber-500/20 to-orange-600/20',
                                borderColor: 'border-amber-500/20'
                            },
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                whileHover={{ y: -8, boxShadow: '0 24px 48px rgba(16, 185, 129, 0.15)' }}
                                className={`group relative bg-gradient-to-br ${feature.gradient} ${feature.borderColor} border rounded-3xl p-10 overflow-hidden transition-all duration-300`}
                            >
                                {/* Background Glow */}
                                <div className="absolute top-0 right-0 w-40 h-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-full blur-3xl -z-0" />

                                <div className="relative z-10">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <feature.icon className="w-8 h-8 text-emerald-400" strokeWidth={2} />
                                    </div>
                                    <h3 className="text-2xl font-black mb-4 text-white group-hover:text-emerald-300 transition">{feature.title}</h3>
                                    <p className="text-gray-400 leading-relaxed font-medium">{feature.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="py-32 px-6 bg-gradient-to-b from-black to-slate-950 relative">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="max-w-7xl mx-auto"
                >
                    <div className="text-center mb-20">
                        <motion.div
                            variants={itemVariants}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-400/30 mb-6"
                        >
                            <Sparkles size={16} className="text-emerald-400" />
                            <span className="text-sm font-semibold text-emerald-400">SIMPLE PROCESS</span>
                        </motion.div>
                        <motion.h2
                            variants={itemVariants}
                            className="text-6xl md:text-7xl font-black mb-6 tracking-tight"
                        >
                            <span className="text-white">Get Started in</span>
                            <br />
                            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Four Simple Steps
              </span>
                        </motion.h2>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6 relative">
                        {/* Connection Lines */}
                        <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500/20 via-emerald-500/50 to-cyan-500/20 -z-10" />

                        {[
                            { step: '01', title: 'Create Account', desc: 'Sign up in seconds', icon: '👤' },
                            { step: '02', title: 'Choose Plan', desc: 'Pick your perfect fit', icon: '🎯' },
                            { step: '03', title: 'Start Training', desc: 'Begin your journey', icon: '💪' },
                            { step: '04', title: 'Track Progress', desc: 'Monitor your growth', icon: '📈' },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                className="relative"
                            >
                                <div className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 rounded-3xl p-8 text-center hover:border-emerald-400/50 hover:bg-emerald-500/15 transition-all group">
                                    <div className="text-5xl font-black text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text mb-6 group-hover:scale-110 transition-transform">{item.step}</div>
                                    <div className="text-3xl mb-3">{item.icon}</div>
                                    <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                                    <p className="text-gray-400 font-medium">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-32 px-6 bg-black relative">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="max-w-7xl mx-auto"
                >
                    <div className="text-center mb-20">
                        <motion.div
                            variants={itemVariants}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-400/30 mb-6"
                        >
                            <Sparkles size={16} className="text-emerald-400" />
                            <span className="text-sm font-semibold text-emerald-400">TRANSPARENT PRICING</span>
                        </motion.div>
                        <motion.h2
                            variants={itemVariants}
                            className="text-6xl md:text-7xl font-black mb-6 tracking-tight"
                        >
                            <span className="text-white">Investment Plans for</span>
                            <br />
                            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Every Goal
              </span>
                        </motion.h2>
                        <motion.p
                            variants={itemVariants}
                            className="text-xl text-gray-400 max-w-2xl mx-auto"
                        >
                            Choose the perfect plan. Upgrade or downgrade anytime with zero penalty.
                        </motion.p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: 'Starter',
                                price: '₦9,999',
                                period: '/month',
                                features: ['Single gym access', 'Basic progress tracking', 'Email support', 'Access to community'],
                                cta: 'Get Started'
                            },
                            {
                                name: 'Professional',
                                price: '₦24,999',
                                period: '/month',
                                popular: true,
                                features: [
                                    'Unlimited gym access',
                                    'Advanced analytics',
                                    'Priority support',
                                    'Group classes',
                                    'Nutrition guide',
                                    'Exclusive events'
                                ],
                                cta: 'Start Now'
                            },
                            {
                                name: 'Elite',
                                price: '₦49,999',
                                period: '/month',
                                features: [
                                    'All Professional features',
                                    'Personal trainer sessions',
                                    '1-on-1 coaching',
                                    'Custom meal plans',
                                    'VIP support 24/7',
                                    'Private events access'
                                ],
                                cta: 'Get Started'
                            },
                        ].map((plan, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                whileHover={{ y: plan.popular ? -15 : -8 }}
                                className={`rounded-3xl p-10 border transition-all duration-300 ${
                                    plan.popular
                                        ? 'bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border-emerald-400 shadow-2xl shadow-emerald-500/30 md:scale-105'
                                        : 'bg-gradient-to-br from-slate-900/50 to-slate-800/50 border-white/10 hover:border-emerald-400/30'
                                }`}
                            >
                                {plan.popular && (
                                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-400/30 mb-6">
                                        <Star size={16} className="text-emerald-400 fill-emerald-400" />
                                        <span className="text-sm font-bold text-emerald-400">Most Popular</span>
                                    </div>
                                )}
                                <h3 className="text-3xl font-black mb-3 text-white">{plan.name}</h3>
                                <div className="mb-8">
                                    <span className="text-5xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">{plan.price}</span>
                                    <span className="text-gray-400 font-semibold">{plan.period}</span>
                                </div>
                                <ul className="space-y-4 mb-10">
                                    {plan.features.map((feature, fidx) => (
                                        <li key={fidx} className="flex items-center gap-3 text-gray-300 font-medium">
                                            <div className="w-5 h-5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 flex items-center justify-center flex-shrink-0">
                                                <CheckCircle size={14} className="text-black" />
                                            </div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => navigate('/register')}
                                    className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                                        plan.popular
                                            ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:shadow-2xl hover:shadow-emerald-500/50'
                                            : 'border-2 border-white/20 text-white hover:border-emerald-400 hover:text-emerald-400'
                                    }`}
                                >
                                    {plan.cta}
                                </motion.button>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* Testimonials */}
            <section id="testimonials" className="py-32 px-6 bg-gradient-to-b from-slate-950 to-black relative">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="max-w-7xl mx-auto"
                >
                    <div className="text-center mb-20">
                        <motion.div
                            variants={itemVariants}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-400/30 mb-6"
                        >
                            <Sparkles size={16} className="text-emerald-400" />
                            <span className="text-sm font-semibold text-emerald-400">SUCCESS STORIES</span>
                        </motion.div>
                        <motion.h2
                            variants={itemVariants}
                            className="text-6xl md:text-7xl font-black mb-6 tracking-tight"
                        >
                            <span className="text-white">Trusted by</span>
                            <br />
                            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Thousands of Members
              </span>
                        </motion.h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: 'Sarah Johnson',
                                role: 'Fitness Enthusiast',
                                text: 'FitMesh transformed how I manage my fitness routine. The platform is seamless, intuitive, and genuinely motivating.',
                                rating: 5
                            },
                            {
                                name: 'Michael Chen',
                                role: 'Personal Trainer',
                                text: 'My clients absolutely love it. The tracking features are exceptional and help them stay accountable.',
                                rating: 5
                            },
                            {
                                name: 'Amara Williams',
                                role: 'Marathon Runner',
                                text: 'The progress analytics are incredibly detailed. It helped me break my personal records.',
                                rating: 5
                            },
                        ].map((testimonial, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                whileHover={{ y: -8 }}
                                className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-10 hover:border-emerald-400/50 transition-all"
                            >
                                <div className="flex gap-1 mb-6">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} size={18} className="fill-emerald-400 text-emerald-400" />
                                    ))}
                                </div>
                                <p className="text-gray-300 mb-8 italic font-medium text-lg">"{testimonial.text}"</p>
                                <div>
                                    <p className="font-bold text-white text-lg">{testimonial.name}</p>
                                    <p className="text-emerald-400 text-sm font-semibold">{testimonial.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* Final CTA */}
            <section className="py-32 px-6 relative bg-black">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center relative"
                >
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-transparent to-cyan-500/20 rounded-3xl blur-3xl -z-10" />

                    <h2 className="text-6xl md:text-7xl font-black mb-8 tracking-tight">
                        <span className="text-white">Ready to Transform?</span>
                    </h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-medium">
                        Join thousands of members achieving their fitness goals with FitMesh. Start your free trial today—no credit card required.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/register')}
                        className="px-12 py-5 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-emerald-500/40 transition-all text-white inline-flex items-center gap-2"
                    >
                        Begin Your Journey <ArrowRight size={20} />
                    </motion.button>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="bg-black border-t border-white/5 py-16 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-12 mb-12">
                        <div>
                            <h3 className="font-black text-xl mb-4 text-white">FitMesh</h3>
                            <p className="text-gray-500 font-medium">Transform your fitness journey with us.</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Product</h4>
                            <ul className="space-y-3 text-gray-500 font-medium text-sm">
                                <li><a href="#features" className="hover:text-emerald-400 transition">Features</a></li>
                                <li><a href="#pricing" className="hover:text-emerald-400 transition">Pricing</a></li>
                                <li><a href="/blog" className="hover:text-emerald-400 transition">Blog</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Company</h4>
                            <ul className="space-y-3 text-gray-500 font-medium text-sm">
                                <li><a href="/about" className="hover:text-emerald-400 transition">About</a></li>
                                <li><a href="/contact" className="hover:text-emerald-400 transition">Contact</a></li>
                                <li><a href="/careers" className="hover:text-emerald-400 transition">Careers</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Legal</h4>
                            <ul className="space-y-3 text-gray-500 font-medium text-sm">
                                <li><a href="/privacy" className="hover:text-emerald-400 transition">Privacy</a></li>
                                <li><a href="/terms" className="hover:text-emerald-400 transition">Terms</a></li>
                                <li><a href="/support" className="hover:text-emerald-400 transition">Support</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-white/5 pt-8 text-center text-gray-600 text-sm font-medium">
                        <p>&copy; 2026 FitMesh. All rights reserved. | Built for fitness enthusiasts worldwide</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}