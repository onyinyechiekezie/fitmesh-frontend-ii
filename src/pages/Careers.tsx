import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Users, Target, Heart, Briefcase } from 'lucide-react';

export default function Careers() {
    const navigate = useNavigate();

    const jobs = [
        {
            title: 'Senior Full Stack Developer',
            department: 'Engineering',
            location: 'Lagos, Nigeria',
            type: 'Full-time',
        },
        {
            title: 'Product Manager',
            department: 'Product',
            location: 'Remote',
            type: 'Full-time',
        },
        {
            title: 'UI/UX Designer',
            department: 'Design',
            location: 'Lagos, Nigeria',
            type: 'Full-time',
        },
        {
            title: 'Marketing Manager',
            department: 'Marketing',
            location: 'Remote',
            type: 'Full-time',
        },
        {
            title: 'Community Manager',
            department: 'Community',
            location: 'Lagos, Nigeria',
            type: 'Full-time',
        },
        {
            title: 'Data Analyst',
            department: 'Analytics',
            location: 'Remote',
            type: 'Full-time',
        },
    ];

    const values = [
        {
            icon: Target,
            title: 'Mission-Driven',
            description: 'We\'re passionate about transforming fitness management for everyone.',
        },
        {
            icon: Users,
            title: 'Collaborative',
            description: 'We work together as a unified team to achieve extraordinary results.',
        },
        {
            icon: Heart,
            title: 'User-Focused',
            description: 'Every decision is guided by what\'s best for our community.',
        },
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
                        Careers at FitMesh
                    </h1>
                    <div className="w-32" />
                </div>
            </div>

            {/* Hero */}
            <section className="py-24 px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 border border-emerald-400/50 mb-6">
                        <Sparkles size={16} className="text-emerald-300" />
                        <span className="text-sm font-bold text-emerald-200">JOIN OUR TEAM</span>
                    </div>
                    <h2 className="text-6xl md:text-7xl font-black mb-6 tracking-tight">
                        <span className="text-white">Build the</span>
                        <br />
                        <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Future of Fitness
            </span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
                        Be part of a team transforming how people achieve their fitness goals.
                    </p>
                </motion.div>

                {/* Values */}
                <div className="max-w-7xl mx-auto mb-24">
                    <div className="grid md:grid-cols-3 gap-8 mb-24">
                        {values.map((value, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-8 hover:border-emerald-400/50 transition-all"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center mb-4">
                                    <value.icon className="w-6 h-6 text-emerald-400" />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-white">{value.title}</h3>
                                <p className="text-gray-400 font-medium">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Open Positions */}
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h3 className="text-4xl font-black text-white mb-4">Open Positions</h3>
                        <p className="text-gray-400 font-medium">We're looking for talented individuals to join our growing team.</p>
                    </div>

                    <div className="space-y-4">
                        {jobs.map((job, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.05 }}
                                className="group bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-2xl p-8 hover:border-emerald-400/50 transition-all cursor-pointer flex justify-between items-center"
                            >
                                <div className="flex-1">
                                    <h4 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition">
                                        {job.title}
                                    </h4>
                                    <div className="flex flex-wrap gap-4 text-sm text-gray-400 font-medium">
                                        <span>{job.department}</span>
                                        <span>•</span>
                                        <span>{job.location}</span>
                                        <span>•</span>
                                        <span className="text-emerald-400">{job.type}</span>
                                    </div>
                                </div>
                                <Briefcase className="w-6 h-6 text-emerald-400 group-hover:translate-x-2 transition-transform" />
                            </motion.div>
                        ))}
                    </div>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-16 text-center bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20 rounded-3xl p-12"
                    >
                        <h3 className="text-2xl font-bold text-white mb-4">Don't see your role?</h3>
                        <p className="text-gray-300 mb-6 font-medium">
                            We're always looking for talented people. Send us your resume and we'll keep you in mind for future opportunities.
                        </p>
                        <motion.a
                            href="mailto:careers@fitmesh.com"
                            whileHover={{ scale: 1.05 }}
                            className="inline-block px-8 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl font-bold text-white hover:shadow-lg hover:shadow-emerald-500/40 transition-all"
                        >
                            Send Your Resume
                        </motion.a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}