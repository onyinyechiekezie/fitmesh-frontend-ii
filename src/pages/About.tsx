import { useNavigate } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { ArrowLeft, Target, Users, Heart, Dumbbell, Sparkles } from 'lucide-react';

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function About() {
    const navigate = useNavigate();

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
                        About FitMesh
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
                        <span className="text-sm font-bold text-emerald-200">OUR STORY</span>
                    </div>
                    <h2 className="text-6xl md:text-7xl font-black mb-6 tracking-tight">
                        <span className="text-white">Transforming</span>
                        <br />
                        <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Fitness Management
            </span>
                    </h2>
                </motion.div>

                {/* Mission Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto mb-24"
                >
                    <motion.div
                        variants={itemVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20 rounded-3xl p-12"
                    >
                        <h3 className="text-4xl font-black text-white mb-6">Our Mission</h3>
                        <p className="text-xl text-gray-300 leading-relaxed font-medium">
                            At FitMesh, we believe fitness should be accessible, manageable, and rewarding for everyone. Our mission is to create a seamless platform that connects fitness enthusiasts with their goals, communities, and the tools they need to succeed.
                        </p>
                    </motion.div>
                </motion.div>

                {/* Core Values */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="max-w-7xl mx-auto mb-24"
                >
                    <h3 className="text-4xl font-black text-white mb-12 text-center">Our Core Values</h3>
                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            {
                                icon: Target,
                                title: 'Goal-Oriented',
                                description: 'We help you set, track, and achieve your fitness goals with precision and support.',
                            },
                            {
                                icon: Users,
                                title: 'Community-First',
                                description: 'Fitness is better together. We foster a supportive community of fitness enthusiasts.',
                            },
                            {
                                icon: Heart,
                                title: 'Wellness',
                                description: 'Your health and wellbeing are at the center of everything we do.',
                            },
                            {
                                icon: Dumbbell,
                                title: 'Excellence',
                                description: 'We constantly innovate to provide the best fitness management experience.',
                            },
                        ].map((value, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-8 hover:border-emerald-400/50 hover:bg-emerald-500/15 transition-all"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center mb-6">
                                    <value.icon className="w-7 h-7 text-emerald-400" />
                                </div>
                                <h4 className="text-2xl font-bold mb-3 text-white">{value.title}</h4>
                                <p className="text-gray-400 font-medium leading-relaxed">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Story */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <h3 className="text-4xl font-black text-white mb-8">Our Journey</h3>
                    <div className="space-y-6 text-gray-300 text-lg font-medium leading-relaxed">
                        <motion.p
                            variants={itemVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-8"
                        >
                            FitMesh was founded with a simple vision: to make fitness management effortless. We saw how gym-goers struggled with managing multiple memberships, tracking progress, and staying motivated across different platforms.
                        </motion.p>
                        <motion.p
                            variants={itemVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-8"
                        >
                            In 2024, our team of passionate fitness enthusiasts and tech innovators came together to create a unified platform that solves these problems. Today, FitMesh is trusted by thousands of fitness enthusiasts across Nigeria and beyond.
                        </motion.p>
                        <motion.p
                            variants={itemVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-8"
                        >
                            We're committed to continuously improving our platform and supporting our community in achieving their fitness goals. Join us in revolutionizing fitness management.
                        </motion.p>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}