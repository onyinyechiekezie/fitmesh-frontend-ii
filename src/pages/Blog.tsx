import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, ArrowRight, Sparkles } from 'lucide-react';

export default function Blog() {
    const navigate = useNavigate();

    const posts = [
        {
            title: 'The Science Behind Progressive Overload',
            excerpt: 'Discover how progressive overload can maximize your fitness gains and accelerate your progress.',
            date: 'June 20, 2026',
            author: 'Dr. Sarah Chen',
            category: 'Training',
            image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop'
        },
        {
            title: 'Nutrition Secrets Elite Athletes Won\'t Tell You',
            excerpt: 'Learn the nutrition strategies that top athletes use to optimize their performance and recovery.',
            date: 'June 18, 2026',
            author: 'Michael Torres',
            category: 'Nutrition',
            image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop'
        },
        {
            title: 'Mental Toughness: Training Your Mind for Success',
            excerpt: 'Explore the psychological aspects of fitness and how mindset impacts your ability to achieve goals.',
            date: 'June 15, 2026',
            author: 'Emma Williams',
            category: 'Mindset',
            image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop'
        },
        {
            title: 'Recovery is Where the Magic Happens',
            excerpt: 'Understand why recovery is just as important as your training sessions for optimal results.',
            date: 'June 12, 2026',
            author: 'James Mitchell',
            category: 'Recovery',
            image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600&h=400&fit=crop'
        },
        {
            title: 'Building Sustainable Fitness Habits',
            excerpt: 'Learn how to build fitness habits that stick and become a permanent part of your lifestyle.',
            date: 'June 10, 2026',
            author: 'Lisa Anderson',
            category: 'Lifestyle',
            image: 'https://images.unsplash.com/photo-1583454110453-c89feed09b37?w=600&h=400&fit=crop'
        },
        {
            title: 'Technology in Fitness: The Future is Now',
            excerpt: 'Explore how AI and technology are revolutionizing the fitness industry and your training experience.',
            date: 'June 8, 2026',
            author: 'David Park',
            category: 'Technology',
            image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=600&h=400&fit=crop'
        }
    ];

    // const itemVariants = {
    //     hidden: { opacity: 0, y: 20 },
    //     visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    // };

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
                        FitMesh Blog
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
                        <span className="text-sm font-bold text-emerald-200">INSIGHTS & INSPIRATION</span>
                    </div>
                    <h2 className="text-6xl md:text-7xl font-black mb-6 tracking-tight">
                        <span className="text-white">Fitness</span>
                        <br />
                        <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Knowledge Hub
            </span>
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
                        Expert insights, science-backed strategies, and inspiration to elevate your fitness journey.
                    </p>
                </motion.div>

                {/* Posts Grid */}
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map((post, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ y: -8 }}
                                className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl overflow-hidden hover:border-emerald-400/50 transition-all cursor-pointer group"
                            >
                                {/* Image */}
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                                    <div className="absolute top-4 left-4">
                    <span className="inline-block px-3 py-1 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white text-xs font-bold rounded-full">
                      {post.category}
                    </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-8">
                                    <h3 className="text-xl font-black text-white mb-3 group-hover:text-emerald-300 transition">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-400 mb-6 font-medium leading-relaxed">
                                        {post.excerpt}
                                    </p>

                                    {/* Meta */}
                                    <div className="space-y-3 text-sm text-gray-500 font-medium">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={16} className="text-emerald-400" />
                                            {post.date}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <User size={16} className="text-emerald-400" />
                                            {post.author}
                                        </div>
                                    </div>

                                    {/* CTA */}
                                    <div className="mt-6 pt-6 border-t border-white/10">
                                        <div className="flex items-center gap-2 text-emerald-400 font-bold group-hover:gap-3 transition-all">
                                            Read More <ArrowRight size={16} />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}