// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuthStore } from '../store/authStore';
// import { authAPI } from '../api/auth';
// import type { UserProfileResult } from '../types';
// import { LogOut, Dumbbell, CreditCard, Target } from 'lucide-react';
//
// export default function Dashboard() {
//     const [user, setUser] = useState<UserProfileResult | null>(null);
//     const [loading, setLoading] = useState(true);
//     const navigate = useNavigate();
//     const { isAuthenticated, logout } = useAuthStore();
//
//     useEffect(() => {
//         if (!isAuthenticated) {
//             navigate('/login');
//             return;
//         }
//
//         const fetchProfile = async () => {
//             try {
//                 const profile = await authAPI.getProfile();
//                 setUser(profile);
//             } catch (error) {
//                 console.error('Failed to fetch profile:', error);
//                 logout();
//                 navigate('/login');
//             } finally {
//                 setLoading(false);
//             }
//         };
//
//         fetchProfile();
//     }, [isAuthenticated, navigate, logout]);
//
//     const handleLogout = () => {
//         logout();
//         navigate('/login');
//     };
//
//     if (loading) {
//         return (
//             <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
//                 <div className="text-center">
//                     <div className="animate-spin rounded-full h-16 w-16 border-4 border-amber-500 border-t-amber-900 mx-auto mb-4"></div>
//                     <p className="text-slate-300 text-lg font-semibold">Loading your fitness journey...</p>
//                 </div>
//             </div>
//         );
//     }
//
//     return (
//         <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
//             {/* Navigation Header */}
//             <header className="bg-slate-900 border-b border-amber-500/20 shadow-lg">
//                 <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
//                     <div className="flex items-center gap-3">
//                         <Dumbbell className="w-8 h-8 text-amber-500" />
//                         <div>
//                             <h1 className="text-3xl font-black text-white tracking-tight">FitMesh</h1>
//                             <p className="text-amber-500 text-sm font-semibold">Your Fitness Companion</p>
//                         </div>
//                     </div>
//                     <button
//                         onClick={handleLogout}
//                         className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors"
//                     >
//                         <LogOut className="w-5 h-5" />
//                         Logout
//                     </button>
//                 </div>
//             </header>
//
//             {/* Main Content */}
//             <main className="max-w-7xl mx-auto px-6 py-12">
//                 {/* Welcome Section */}
//                 <div className="mb-12">
//                     <h2 className="text-5xl font-black text-white mb-2">
//                         Welcome back, <span className="text-amber-500">{user?.firstname}</span>!
//                     </h2>
//                     <p className="text-slate-400 text-lg">Track your fitness goals and manage your membership</p>
//                 </div>
//
//                 {/* Profile Card */}
//                 <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl p-8 mb-12 border border-amber-500/20 shadow-xl">
//                     <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
//                         <Target className="w-6 h-6 text-amber-500" />
//                         Your Profile
//                     </h3>
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                         <div className="bg-slate-900/50 rounded-lg p-6 border border-amber-500/10">
//                             <p className="text-slate-400 text-sm font-semibold uppercase tracking-wide">First Name</p>
//                             <p className="text-white text-2xl font-bold mt-2">{user?.firstname}</p>
//                         </div>
//                         <div className="bg-slate-900/50 rounded-lg p-6 border border-amber-500/10">
//                             <p className="text-slate-400 text-sm font-semibold uppercase tracking-wide">Last Name</p>
//                             <p className="text-white text-2xl font-bold mt-2">{user?.lastname}</p>
//                         </div>
//                         <div className="bg-slate-900/50 rounded-lg p-6 border border-amber-500/10">
//                             <p className="text-slate-400 text-sm font-semibold uppercase tracking-wide">Status</p>
//                             <p className="text-amber-400 text-2xl font-bold mt-2">{user?.status}</p>
//                         </div>
//                         <div className="bg-slate-900/50 rounded-lg p-6 border border-amber-500/10">
//                             <p className="text-slate-400 text-sm font-semibold uppercase tracking-wide">Email</p>
//                             <p className="text-white text-lg font-semibold mt-2 break-all">{user?.email}</p>
//                         </div>
//                         <div className="bg-slate-900/50 rounded-lg p-6 border border-amber-500/10">
//                             <p className="text-slate-400 text-sm font-semibold uppercase tracking-wide">Phone</p>
//                             <p className="text-white text-lg font-semibold mt-2">{user?.phoneNumber}</p>
//                         </div>
//                         <div className="bg-slate-900/50 rounded-lg p-6 border border-amber-500/10">
//                             <p className="text-slate-400 text-sm font-semibold uppercase tracking-wide">Member Since</p>
//                             <p className="text-white text-lg font-semibold mt-2">
//                                 {new Date(user?.registeredAt || '').toLocaleDateString('en-US', {
//                                     year: 'numeric',
//                                     month: 'long',
//                                     day: 'numeric',
//                                 })}
//                             </p>
//                         </div>
//                     </div>
//                 </div>
//
//                 {/* Quick Actions */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                     <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 border border-blue-400/20 shadow-xl hover:shadow-2xl transition-shadow cursor-pointer">
//                         <Dumbbell className="w-12 h-12 text-blue-200 mb-4" />
//                         <h3 className="text-2xl font-bold text-white mb-2">Memberships</h3>
//                         <p className="text-blue-100 text-sm">View and manage your active memberships</p>
//                         <button className="mt-6 w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-colors">
//                             View Plans →
//                         </button>
//                     </div>
//
//                     <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-8 border border-green-400/20 shadow-xl hover:shadow-2xl transition-shadow cursor-pointer">
//                         <CreditCard className="w-12 h-12 text-green-200 mb-4" />
//                         <h3 className="text-2xl font-bold text-white mb-2">Payments</h3>
//                         <p className="text-green-100 text-sm">Track your payment history and invoices</p>
//                         <button className="mt-6 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors">
//                             View History →
//                         </button>
//                     </div>
//
//                     <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-8 border border-purple-400/20 shadow-xl hover:shadow-2xl transition-shadow cursor-pointer">
//                         <Target className="w-12 h-12 text-purple-200 mb-4" />
//                         <h3 className="text-2xl font-bold text-white mb-2">Goals</h3>
//                         <p className="text-purple-100 text-sm">Set and track your fitness goals</p>
//                         <button className="mt-6 w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 rounded-lg transition-colors">
//                             Get Started →
//                         </button>
//                     </div>
//                 </div>
//             </main>
//         </div>
//     );
// }

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { authAPI } from '../api/auth';
import type { UserProfileResult } from '../types';
import { LogOut, Dumbbell, CreditCard, Target, Calendar, TrendingUp, Award, Activity, Sparkles, Home } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Dashboard() {
    const [user, setUser] = useState<UserProfileResult | null>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { isAuthenticated, logout } = useAuthStore();

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        const fetchProfile = async () => {
            try {
                const profile = await authAPI.getProfile();
                setUser(profile);
            } catch (error) {
                console.error('Failed to fetch profile:', error);
                logout();
                navigate('/login');
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [isAuthenticated, navigate, logout]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-slate-950 to-black">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="flex flex-col items-center gap-4"
                >
                    <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full" />
                    <p className="text-gray-300 font-semibold">Loading your dashboard...</p>
                </motion.div>
            </div>
        );
    }

    // Mock membership stats
    const membershipStats = {
        daysActive: 45,
        membershipExpiry: new Date(new Date().getTime() + 45 * 24 * 60 * 60 * 1000),
        workoutsThisMonth: 12,
        streak: 7,
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-white">
            {/* Navigation Header */}
            <header className="bg-black/40 backdrop-blur-2xl border-b border-white/5 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
                    <motion.button
                        onClick={() => navigate('/')}
                        className="flex items-center gap-3 hover:opacity-80 transition"
                    >
                        <div className="bg-gradient-to-br from-emerald-400 to-cyan-500 p-2.5 rounded-xl shadow-lg shadow-emerald-500/20">
                            <Dumbbell className="w-6 h-6 text-white" strokeWidth={2.5} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black tracking-tight text-white">FitMesh</h1>
                            <p className="text-xs font-semibold text-emerald-400 tracking-widest">DASHBOARD</p>
                        </div>
                    </motion.button>

                    <div className="flex items-center gap-6">
                        <motion.a
                            href="/"
                            whileHover={{ scale: 1.05 }}
                            className="flex items-center gap-2 px-6 py-2.5 border border-white/20 text-white rounded-lg hover:border-emerald-400 hover:text-emerald-400 transition font-semibold text-sm"
                        >
                            <Home size={18} />
                            Home
                        </motion.a>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-lg font-semibold text-sm transition-all shadow-lg shadow-red-600/20"
                        >
                            <LogOut size={18} />
                            Logout
                        </motion.button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-16">
                {/* Welcome Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 border border-emerald-400/50 mb-6">
                        <Sparkles size={16} className="text-emerald-300" />
                        <span className="text-sm font-bold text-emerald-200">WELCOME BACK</span>
                    </div>
                    <h2 className="text-7xl font-black mb-4 tracking-tight">
                        <span className="text-white">Hello,</span>
                        <br />
                        <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                            {user?.firstname}
                        </span>
                    </h2>
                    <p className="text-xl text-gray-300 font-medium">Let's crush your fitness goals today</p>
                </motion.div>

                {/* Stats Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
                >
                    {/* Workouts This Month */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -8 }}
                        className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20 rounded-3xl p-8 hover:border-emerald-400/50 transition-all group"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Activity className="w-7 h-7 text-emerald-400" />
                            </div>
                            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full">THIS MONTH</span>
                        </div>
                        <p className="text-gray-400 text-sm font-semibold mb-2">Workouts</p>
                        <p className="text-5xl font-black text-white mb-2">{membershipStats.workoutsThisMonth}</p>
                        <p className="text-emerald-300 text-xs font-bold">Keep pushing forward! 💪</p>
                    </motion.div>

                    {/* Day Streak */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -8 }}
                        className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20 rounded-3xl p-8 hover:border-emerald-400/50 transition-all group"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Award className="w-7 h-7 text-emerald-400" />
                            </div>
                            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full">CURRENT</span>
                        </div>
                        <p className="text-gray-400 text-sm font-semibold mb-2">Day Streak</p>
                        <p className="text-5xl font-black text-white mb-2">{membershipStats.streak}</p>
                        <p className="text-emerald-300 text-xs font-bold">You're unstoppable! 🔥</p>
                    </motion.div>

                    {/* Days Active */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -8 }}
                        className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20 rounded-3xl p-8 hover:border-emerald-400/50 transition-all group"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Calendar className="w-7 h-7 text-emerald-400" />
                            </div>
                            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full">MEMBER</span>
                        </div>
                        <p className="text-gray-400 text-sm font-semibold mb-2">Days Active</p>
                        <p className="text-5xl font-black text-white mb-2">{membershipStats.daysActive}</p>
                        <p className="text-emerald-300 text-xs font-bold">Amazing dedication! ⭐</p>
                    </motion.div>

                    {/* Membership Status */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -8 }}
                        className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20 rounded-3xl p-8 hover:border-emerald-400/50 transition-all group"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <TrendingUp className="w-7 h-7 text-emerald-400" />
                            </div>
                            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full">ACTIVE</span>
                        </div>
                        <p className="text-gray-400 text-sm font-semibold mb-2">Membership</p>
                        <p className="text-5xl font-black text-white mb-2">Premium</p>
                        <p className="text-emerald-300 text-xs font-bold">Expires in 45 days</p>
                    </motion.div>
                </motion.div>

                {/* Profile Card */}
                <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-12 mb-16 hover:border-emerald-400/50 transition-all"
                >
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center">
                            <Target className="w-8 h-8 text-emerald-400" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-black text-white">Your Profile</h3>
                            <p className="text-gray-400 text-sm font-medium">Complete your fitness profile</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { label: 'First Name', value: user?.firstname, icon: '👤' },
                            { label: 'Last Name', value: user?.lastname, icon: '👤' },
                            { label: 'Email', value: user?.email, icon: '📧' },
                            { label: 'Phone', value: user?.phoneNumber, icon: '📱' },
                            { label: 'Status', value: user?.status, icon: '✅', highlight: true },
                            { label: 'Member Since', value: new Date(user?.registeredAt || '').toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }), icon: '📅' },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -4 }}
                                className={`rounded-2xl p-6 border transition-all ${
                                    item.highlight
                                        ? 'bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border-emerald-400/30'
                                        : 'bg-slate-800/50 border-slate-700 hover:border-emerald-400/30'
                                }`}
                            >
                                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                                    {item.icon} {item.label}
                                </p>
                                <p className="text-lg font-bold text-white break-all">
                                    {item.value}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
                >
                    {/* Browse Plans */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -12 }}
                        className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20 rounded-3xl p-10 hover:border-emerald-400/50 transition-all group cursor-pointer"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Dumbbell className="w-7 h-7 text-emerald-400" />
                            </div>
                            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full">EXPLORE</span>
                        </div>
                        <h3 className="text-2xl font-black text-white mb-3">Browse Plans</h3>
                        <p className="text-gray-300 text-sm mb-6 font-medium leading-relaxed">
                            Explore and upgrade your membership with our premium plans tailored for you
                        </p>
                        <motion.button
                            whileHover={{ x: 4 }}
                            className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold py-3 px-6 rounded-xl hover:shadow-lg hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-2"
                        >
                            View Plans <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </motion.button>
                    </motion.div>

                    {/* Payment History */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -12 }}
                        className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20 rounded-3xl p-10 hover:border-emerald-400/50 transition-all group cursor-pointer"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <CreditCard className="w-7 h-7 text-emerald-400" />
                            </div>
                            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full">SECURE</span>
                        </div>
                        <h3 className="text-2xl font-black text-white mb-3">Payment History</h3>
                        <p className="text-gray-300 text-sm mb-6 font-medium leading-relaxed">
                            View all your transactions and download invoices with one click
                        </p>
                        <motion.button
                            whileHover={{ x: 4 }}
                            className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold py-3 px-6 rounded-xl hover:shadow-lg hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-2"
                        >
                            View History <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </motion.button>
                    </motion.div>

                    {/* Your Goals */}
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -12 }}
                        className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-400/20 rounded-3xl p-10 hover:border-emerald-400/50 transition-all group cursor-pointer"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Target className="w-7 h-7 text-emerald-400" />
                            </div>
                            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full">TRACK</span>
                        </div>
                        <h3 className="text-2xl font-black text-white mb-3">Your Goals</h3>
                        <p className="text-gray-300 text-sm mb-6 font-medium leading-relaxed">
                            Set, track, and achieve your fitness milestones with our advanced tracking
                        </p>
                        <motion.button
                            whileHover={{ x: 4 }}
                            className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold py-3 px-6 rounded-xl hover:shadow-lg hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-2"
                        >
                            Get Started <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </motion.button>
                    </motion.div>
                </motion.div>

                {/* Recent Activity */}
                <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-12 hover:border-emerald-400/50 transition-all"
                >
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 flex items-center justify-center">
                            <Activity className="w-8 h-8 text-emerald-400" />
                        </div>
                        <div>
                            <h3 className="text-3xl font-black text-white">Recent Activity</h3>
                            <p className="text-gray-400 text-sm font-medium">Your fitness milestones</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {[
                            { title: 'Account Created', date: new Date(user?.registeredAt || '').toLocaleDateString(), icon: '🎉' },
                            { title: 'Membership Activated', date: 'June 21, 2026', icon: '⚡' },
                            { title: 'First Workout', date: 'Today', icon: '💪' },
                        ].map((activity, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ x: 6 }}
                                className="flex items-center justify-between p-6 bg-slate-800/50 rounded-2xl border border-slate-700 hover:border-emerald-400/30 transition-all group"
                            >
                                <div className="flex items-center gap-4">
                                    <span className="text-3xl">{activity.icon}</span>
                                    <div>
                                        <p className="text-white font-bold text-lg">{activity.title}</p>
                                        <p className="text-gray-400 text-sm font-medium">{activity.date}</p>
                                    </div>
                                </div>
                                <span className="text-emerald-400 font-bold group-hover:translate-x-1 transition-transform">→</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </main>
        </div>
    );
}