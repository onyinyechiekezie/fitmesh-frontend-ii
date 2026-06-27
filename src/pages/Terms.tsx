import { useNavigate } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Terms() {
    const navigate = useNavigate();

    const sections = [
        {
            title: '1. Acceptance of Terms',
            content: 'By accessing and using the FitMesh platform, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.'
        },
        {
            title: '2. Use License',
            content: 'Permission is granted to temporarily download one copy of the materials (information or software) on FitMesh\'s platform for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title. Under this license you may not: modify or copy the materials, use the materials for any commercial purpose or for any public display, attempt to decompile or reverse engineer any software, or remove any copyright or other proprietary notations.'
        },
        {
            title: '3. Disclaimer',
            content: 'The materials on FitMesh\'s platform are provided for informational purposes. FitMesh makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.'
        },
        {
            title: '4. Limitations of Liability',
            content: 'In no event shall FitMesh or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on FitMesh\'s platform, even if FitMesh or an authorized representative has been notified orally or in writing of the possibility of such damage.'
        },
        {
            title: '5. Accuracy of Materials',
            content: 'The materials appearing on FitMesh\'s platform could include technical, typographical, or photographic errors. FitMesh does not warrant that any of the materials on its platform are accurate, complete, or current. FitMesh may make changes to the materials contained on its platform at any time without notice.'
        },
        {
            title: '6. Links',
            content: 'FitMesh has not reviewed all of the sites linked to its platform and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by FitMesh of the site. Use of any such linked website is at the user\'s own risk.'
        },
        {
            title: '7. Modifications',
            content: 'FitMesh may revise these terms of service for its platform at any time without notice. By using this platform, you are agreeing to be bound by the then current version of these terms of service.'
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
                        Terms of Service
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
              Terms of Service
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