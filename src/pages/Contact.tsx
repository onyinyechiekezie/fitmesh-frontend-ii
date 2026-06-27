import { useNavigate } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { ArrowLeft, Mail, MessageCircle, Phone, MapPin, Sparkles } from 'lucide-react';
import { useState } from 'react';

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Contact() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', message: '' });
        }, 3000);
    };

    const handleWhatsApp = () => {
        const message = 'Hello FitMesh, I need support!';
        window.open(`https://wa.me/2348012345678?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-white">
            {/* Header */}
            <div className="bg-black/40 backdrop-blur-2xl border-b border-white/5 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition font-semibold"
                    >
                        <ArrowLeft size={20} />
                        Back to Home
                    </button>
                    <h1 className="text-2xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        Contact Us
                    </h1>
                    <div className="w-32" />
                </div>
            </div>

            {/* Main Content */}
            <section className="py-24 px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 border border-emerald-400/50 mb-6">
                        <Sparkles size={16} className="text-emerald-300" />
                        <span className="text-sm font-bold text-emerald-200">GET IN TOUCH</span>
                    </div>
                    <h2 className="text-6xl md:text-7xl font-black mb-6 tracking-tight">
                        <span className="text-white">We'd Love to</span>
                        <br />
                        <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Hear From You
            </span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
                        Have questions? Choose your preferred way to get in touch. We're here to help.
                    </p>
                </motion.div>

                {/* Contact Methods */}
                <div className="max-w-7xl mx-auto mb-24">
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Email */}
                        <motion.div
                            variants={itemVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            whileHover={{ y: -8 }}
                            className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-8 text-center hover:border-emerald-400/50 transition-all"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center mx-auto mb-6">
                                <Mail className="w-7 h-7 text-emerald-400" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-white">Email</h3>
                            <p className="text-gray-400 mb-6 font-medium">Send us an email and we'll respond within 24 hours</p>
                        <a
                            href="mailto:support@fitmesh.com"
                            className="text-emerald-400 hover:text-emerald-300 font-bold transition text-lg"
                            >
                            support@fitmesh.com
                        </a>
                    </motion.div>

                    {/* WhatsApp */}
                    <motion.div
                        variants={itemVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        whileHover={{ y: -8 }}
                        onClick={handleWhatsApp}
                        className="bg-gradient-to-br from-green-900/80 to-green-800/80 border border-green-400/20 rounded-3xl p-8 text-center cursor-pointer hover:border-green-400/50 transition-all"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-green-500/30 to-green-600/30 flex items-center justify-center mx-auto mb-6">
                            <MessageCircle className="w-7 h-7 text-green-400" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-white">WhatsApp</h3>
                        <p className="text-gray-400 mb-6 font-medium">Chat instantly for quick support</p>
                        <button className="text-green-400 hover:text-green-300 font-bold transition text-lg">
                            +234 (0) 801-234-5678
                        </button>
                    </motion.div>

                    {/* Phone */}
                    <motion.div
                        variants={itemVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        whileHover={{ y: -8 }}
                        className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-8 text-center hover:border-emerald-400/50 transition-all"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center mx-auto mb-6">
                            <Phone className="w-7 h-7 text-emerald-400" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-white">Phone</h3>
                        <p className="text-gray-400 mb-6 font-medium">Call us Mon-Fri, 9AM-6PM</p>
                    <a
                        href="tel:+2348012345678"
                        className="text-emerald-400 hover:text-emerald-300 font-bold transition text-lg"
                        >
                        +234 (0) 801-234-5678
                    </a>
                </motion.div>
        </div>
</div>

    {/* Contact Form */}
    <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-2xl mx-auto bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-12"
    >
        <h3 className="text-3xl font-black mb-8 text-white">Send us a Message</h3>

        {submitted && (
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-400 text-emerald-300 px-6 py-4 rounded-xl mb-6 font-bold flex items-center gap-2"
            >
                ✓ Thank you! We'll get back to you soon.
            </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label className="block text-sm font-bold text-gray-300 mb-3 uppercase tracking-wider">Name</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-3 bg-slate-800/50 border border-emerald-400/20 rounded-xl focus:border-emerald-400 focus:outline-none text-white placeholder-gray-500 font-medium transition"
                    placeholder="Your name"
                />
            </div>
            <div>
                <label className="block text-sm font-bold text-gray-300 mb-3 uppercase tracking-wider">Email</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-3 bg-slate-800/50 border border-emerald-400/20 rounded-xl focus:border-emerald-400 focus:outline-none text-white placeholder-gray-500 font-medium transition"
                    placeholder="your@email.com"
                />
            </div>
            <div>
                <label className="block text-sm font-bold text-gray-300 mb-3 uppercase tracking-wider">Message</label>
                <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-6 py-3 bg-slate-800/50 border border-emerald-400/20 rounded-xl focus:border-emerald-400 focus:outline-none text-white placeholder-gray-500 font-medium transition resize-none"
                    placeholder="Your message..."
                />
            </div>
            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-emerald-500/40 transition-all text-white"
            >
                Send Message
            </motion.button>
        </form>
    </motion.div>

    {/* Office Info */}
    <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-2xl mx-auto mt-16 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20 rounded-3xl p-12 text-center"
    >
        <MapPin className="w-10 h-10 text-emerald-400 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-3 text-white">Visit Us</h3>
        <p className="text-gray-300 mb-2 font-semibold">FitMesh Headquarters</p>
        <p className="text-gray-400 font-medium">Lagos, Nigeria</p>
        <div className="mt-6 space-y-2 text-sm text-gray-400 font-medium">
            <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
            <p>Sat - Sun: Closed</p>
        </div>
    </motion.div>
</section>
</div>
);
}