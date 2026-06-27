import { useNavigate } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Privacy() {
    const navigate = useNavigate();

    const sections = [
        {
            title: '1. Introduction',
            content: 'FitMesh ("we", "us", "our") operates the FitMesh website and application. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.'
        },
        {
            title: '2. Information Collection and Use',
            content: 'We collect several different types of information for various purposes to provide and improve our Service to you. This includes: Account information (name, email, phone number), Payment information (processed securely through our payment provider), Fitness data and progress tracking information, and Usage data (how you interact with our service).'
        },
        {
            title: '3. Security of Data',
            content: 'The security of your data is important to us, but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.'
        },
        {
            title: '4. Changes to This Privacy Policy',
            content: 'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.'
        },
        {
            title: '5. Contact Us',
            content: 'If you have any questions about this Privacy Policy, please contact us at privacy@fitmesh.com'
        }
    ];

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
                        Privacy Policy
                    </h1>
                    <div className="w-32" />
                </div>
            </div>

            {/* Content */}
            <section className="py-24 px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 border border-emerald-400/50 mb-8">
                        <Sparkles size={16} className="text-emerald-300" />
                        <span className="text-sm font-bold text-emerald-200">LEGAL</span>
                    </div>

                    <h2 className="text-6xl md:text-7xl font-black mb-12 tracking-tight">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Privacy Policy
            </span>
                    </h2>

                    <div className="space-y-8">
                        {sections.map((section, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-10 hover:border-emerald-400/50 transition-all"
                            >
                                <h3 className="text-2xl font-bold text-white mb-4">{section.title}</h3>
                                <p className="text-gray-400 font-medium leading-relaxed">{section.content}</p>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        variants={itemVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="mt-16 text-sm text-gray-500 font-medium"
                    >
                        <p>Last Updated: June 21, 2026</p>
                    </motion.div>
                </motion.div>
            </section>
        </div>
    );
}