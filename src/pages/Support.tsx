// import { useNavigate } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { ArrowLeft, HelpCircle, Search, MessageSquare, FileText } from 'lucide-react';
// import { useState } from 'react';
//
// export default function Support() {
//     const navigate = useNavigate();
//     const [searchQuery, setSearchQuery] = useState('');
//
//     const faqs = [
//         {
//             question: 'How do I cancel my membership?',
//             answer: 'You can cancel your membership anytime from your dashboard under "Membership Settings". No penalties or hidden fees.',
//         },
//         {
//             question: 'What payment methods do you accept?',
//             answer: 'We accept all major credit cards, debit cards, and bank transfers through our secure payment provider OnePipe.',
//         },
//         {
//             question: 'Can I pause my membership?',
//             answer: 'Yes! You can pause your membership for up to 3 months without losing your progress data.',
//         },
//         {
//             question: 'How do I track my fitness progress?',
//             answer: 'Use our Progress Tracking dashboard to log workouts, track metrics, and view detailed analytics over time.',
//         },
//         {
//             question: 'Is my data secure?',
//             answer: 'Yes, we use industry-standard encryption and security practices to protect your personal and fitness data.',
//         },
//         {
//             question: 'How do I contact support?',
//             answer: 'You can reach us via email, WhatsApp, or phone. Visit our Contact page for all options and response times.',
//         },
//     ];
//
//     const filtered = faqs.filter(faq =>
//         faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
//     );
//
//     return (
//         <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black text-white">
//             {/* Header */}
//             <div className="bg-black/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-40">
//                 <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
//                     <button
//                         onClick={() => navigate('/')}
//                         className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition"
//                     >
//                         <ArrowLeft size={20} />
//                         Back to Home
//                     </button>
//                     <h1 className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
//                         Support Center
//                     </h1>
//                     <div className="w-24" />
//                 </div>
//             </div>
//
//             {/* Main Content */}
//             <div className="max-w-4xl mx-auto px-6 py-16">
//                 <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     className="mb-16"
//                 >
//                     <h2 className="text-5xl font-black mb-6">How Can We Help?</h2>
//                     <p className="text-xl text-gray-300 mb-8">
//                         Find answers to common questions or reach out to our support team.
//                     </p>
//
//                     {/* Search Bar */}
//                     <div className="relative mb-12">
//                         <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
//                         <input
//                             type="text"
//                             placeholder="Search FAQs..."
//                             value={searchQuery}
//                             onChange={(e) => setSearchQuery(e.target.value)}
//                             className="w-full pl-12 pr-4 py-4 bg-slate-800 border border-cyan-400/20 rounded-lg focus:border-cyan-400 focus:outline-none text-white placeholder-gray-400"
//                         />
//                     </div>
//                 </motion.div>
//
//                 {/* Quick Links */}
//                 <div className="grid md:grid-cols-3 gap-6 mb-16">
//                     <motion.a
//                         href="/contact"
//                         whileHover={{ y: -5 }}
//                         className="bg-gradient-to-br from-slate-800 to-slate-900 border border-cyan-400/20 rounded-2xl p-6 hover:border-cyan-400/50 transition"
//                     >
//                         <MessageSquare className="w-8 h-8 text-cyan-400 mb-4" />
//                         <h3 className="text-lg font-bold mb-2">Contact Support</h3>
//                         <p className="text-gray-400 text-sm">Get in touch with our support team</p>
//                     </motion.a>
//
//                     <motion.a
//                         href="#faqs"
//                         whileHover={{ y: -5 }}
//                         className="bg-gradient-to-br from-slate-800 to-slate-900 border border-cyan-400/20 rounded-2xl p-6 hover:border-cyan-400/50 transition"
//                     >
//                         <HelpCircle className="w-8 h-8 text-cyan-400 mb-4" />
//                         <h3 className="text-lg font-bold mb-2">FAQs</h3>
//                         <p className="text-gray-400 text-sm">Browse frequently asked questions</p>
//                     </motion.a>
//
//                     <motion.a
//                         href="#"
//                         whileHover={{ y: -5 }}
//                         className="bg-gradient-to-br from-slate-800 to-slate-900 border border-cyan-400/20 rounded-2xl p-6 hover:border-cyan-400/50 transition"
//                     >
//                         <FileText className="w-8 h-8 text-cyan-400 mb-4" />
//                         <h3 className="text-lg font-bold mb-2">Documentation</h3>
//                         <p className="text-gray-400 text-sm">Read our detailed guides and docs</p>
//                     </motion.a>
//                 </div>
//
//                 {/* FAQs */}
//                 <motion.div
//                     initial={{ opacity: 0 }}
//                     whileInView={{ opacity: 1 }}
//                     viewport={{ once: true }}
//                     id="faqs"
//                 >
//                     <h3 className="text-3xl font-bold mb-8">Frequently Asked Questions</h3>
//
//                     {filtered.length > 0 ? (
//                         <div className="space-y-4">
//                             {filtered.map((faq, idx) => (
//                                 <motion.details
//                                     key={idx}
//                                     initial={{ opacity: 0, y: 10 }}
//                                     whileInView={{ opacity: 1, y: 0 }}
//                                     viewport={{ once: true }}
//                                     className="bg-gradient-to-br from-slate-800 to-slate-900 border border-cyan-400/20 rounded-lg group"
//                                 >
//                                     <summary className="px-6 py-4 cursor-pointer flex items-center justify-between hover:bg-slate-800/50 transition">
//                                         <span className="font-semibold text-lg">{faq.question}</span>
//                                         <span className="text-cyan-400 group-open:rotate-180 transition">▼</span>
//                                     </summary>
//                                     <div className="px-6 pb-4 text-gray-400">
//                                         {faq.answer}
//                                     </div>
//                                 </motion.details>
//                             ))}
//                         </div>
//                     ) : (
//                         <div className="text-center py-8 text-gray-400">
//                             No FAQs found matching "{searchQuery}"
//                         </div>
//                     )}
//                 </motion.div>
//
//                 {/* Still Need Help */}
//                 <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     className="mt-16 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-400/20 rounded-2xl p-8 text-center"
//                 >
//                     <h3 className="text-2xl font-bold mb-4">Still Need Help?</h3>
//                     <p className="text-gray-300 mb-6">
//                         Our support team is available 24/7 to assist you with any questions or issues.
//                     </p>
//                     <motion.a
//                         href="/contact"
//                         whileHover={{ scale: 1.05 }}
//                         className="inline-block px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold hover:shadow-lg transition"
//                     >
//                         Contact Us Now
//                     </motion.a>
//                 </motion.div>
//             </div>
//         </div>
//     );
// }

import { useNavigate } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { ArrowLeft, HelpCircle, Search, MessageSquare, FileText, Sparkles, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Support() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

    const faqs = [
        {
            question: 'How do I cancel my membership?',
            answer: 'You can cancel your membership anytime from your dashboard under "Membership Settings". No penalties or hidden fees. Your data will be preserved for 30 days in case you want to reactivate.',
        },
        {
            question: 'What payment methods do you accept?',
            answer: 'We accept all major credit cards, debit cards, and bank transfers through our secure payment provider OnePipe. All transactions are encrypted and secure.',
        },
        {
            question: 'Can I pause my membership?',
            answer: 'Yes! You can pause your membership for up to 3 months without losing your progress data. Perfect if you need a temporary break.',
        },
        {
            question: 'How do I track my fitness progress?',
            answer: 'Use our Progress Tracking dashboard to log workouts, track metrics like weight, calories, and view detailed analytics over time. You can set custom goals and get insights.',
        },
        {
            question: 'Is my data secure?',
            answer: 'Yes, we use industry-standard encryption (SSL/TLS), secure databases, and comply with international data protection standards. Your personal and fitness data is always protected.',
        },
        {
            question: 'How do I contact support?',
            answer: 'You can reach us via email (support@fitmesh.com), WhatsApp, or phone. Visit our Contact page for all options. We typically respond within 24 hours.',
        },
        {
            question: 'Can I upgrade my plan?',
            answer: 'Yes, you can upgrade anytime. Your billing will be adjusted on a pro-rata basis. Upgrade from your Settings page in seconds.',
        },
        {
            question: 'What if I have technical issues?',
            answer: 'Contact our support team immediately through any of our channels. We have a dedicated team ready to help troubleshoot and resolve issues quickly.',
        },
    ];

    const filtered = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );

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
                        Support Center
                    </h1>
                    <div className="w-32" />
                </div>
            </div>

            {/* Main Content */}
            <section className="py-24 px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl mx-auto mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 border border-emerald-400/50 mb-8">
                        <Sparkles size={16} className="text-emerald-300" />
                        <span className="text-sm font-bold text-emerald-200">HOW CAN WE HELP?</span>
                    </div>
                    <h2 className="text-6xl md:text-7xl font-black mb-6 tracking-tight">
                        <span className="text-white">Support</span>
                        <br />
                        <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Center
            </span>
                    </h2>
                    <p className="text-xl text-gray-300 font-medium">
                        Find answers to common questions or reach out to our support team for assistance.
                    </p>
                </motion.div>

                {/* Search Bar */}
                <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl mx-auto mb-16"
                >
                    <div className="relative">
                        <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-emerald-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search FAQs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-16 pr-6 py-4 bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-2xl focus:border-emerald-400 focus:outline-none text-white placeholder-gray-500 font-medium transition"
                        />
                    </div>
                </motion.div>

                {/* Quick Links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="max-w-7xl mx-auto mb-16"
                >
                    <div className="grid md:grid-cols-3 gap-8">
                        <a
                            href="/contact"
                            className="group bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-10 hover:border-emerald-400/50 hover:bg-emerald-500/15 transition-all"
                        >
                            <MessageSquare className="w-10 h-10 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2 text-white">Contact Support</h3>
                            <p className="text-gray-400 font-medium">Get in touch with our support team</p>
                        </a>

                        <a
                            href="#faqs"
                            className="group bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-10 hover:border-emerald-400/50 hover:bg-emerald-500/15 transition-all"
                        >
                            <HelpCircle className="w-10 h-10 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2 text-white">FAQs</h3>
                            <p className="text-gray-400 font-medium">Browse frequently asked questions</p>
                        </a>

                        <a
                            href="/"
                            className="group bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-10 hover:border-emerald-400/50 hover:bg-emerald-500/15 transition-all"
                        >
                            <FileText className="w-10 h-10 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2 text-white">Documentation</h3>
                            <p className="text-gray-400 font-medium">Read our detailed guides and docs</p>
                        </a>
                    </div>
                </motion.div>

                {/* FAQs */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    id="faqs"
                    className="max-w-4xl mx-auto"
                >
                    <h3 className="text-4xl font-black text-white mb-12">Frequently Asked Questions</h3>

                    {filtered.length > 0 ? (
                        <div className="space-y-4">
                            {filtered.map((faq, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-2xl overflow-hidden hover:border-emerald-400/50 transition-all"
                                >
                                    <button
                                        onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                                        className="w-full px-8 py-6 flex items-center justify-between hover:bg-slate-800/50 transition group"
                                    >
                                        <span className="font-bold text-lg text-white group-hover:text-emerald-300 transition text-left">
                                            {faq.question}
                                        </span>
                                        <motion.div
                                            animate={{ rotate: expandedFaq === idx ? 180 : 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="flex-shrink-0 ml-4"
                                        >
                                            <ChevronDown size={24} className="text-emerald-400" />
                                        </motion.div>
                                    </button>

                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{
                                            opacity: expandedFaq === idx ? 1 : 0,
                                            height: expandedFaq === idx ? 'auto' : 0,
                                        }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-8 pb-6 text-gray-400 font-medium leading-relaxed border-t border-emerald-400/10">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-gradient-to-br from-slate-900/80 to-slate-800/80 rounded-3xl border border-emerald-400/20">
                            <p className="text-gray-400 font-medium text-lg">
                                No FAQs found matching "{searchQuery}"
                            </p>
                        </div>
                    )}
                </motion.div>

                {/* Still Need Help */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 max-w-4xl mx-auto bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20 rounded-3xl p-12 text-center"
                >
                    <h3 className="text-3xl font-black mb-4 text-white">Still Need Help?</h3>
                    <p className="text-gray-300 mb-8 font-medium">
                        Our support team is available 24/7 to assist you with any questions or issues.
                    </p>
                    <motion.a
                        href="/contact"
                        whileHover={{ scale: 1.05 }}
                        className="inline-block px-10 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-emerald-500/40 transition-all text-white"
                    >
                        Contact Us Now
                    </motion.a>
                </motion.div>
            </section>
        </div>
    );
}