// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { authAPI } from '../api/auth';
// import { useAuthStore } from '../store/authStore';
//
// export default function Login() {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');
//     const [showError, setShowError] = useState(true);
//     const navigate = useNavigate();
//     const setAuth = useAuthStore((state) => state.setAuth);
//
//     const handleLogin = async (e: React.FormEvent) => {
//         e.preventDefault();
//         setLoading(true);
//         setError('');
//
//         try {
//             const result = await authAPI.login(email, password);
//             setAuth(result.userId, result.email, result.token, ['MEMBER']);
//             navigate('/dashboard');
//         // } catch (err: any) {
//         //     const backendError = err.response?.data?.message;
//         //     const errorMessage = backendError || `Login failed: ${err.message}`;
//         //     setError(errorMessage);
//         //     // console.error('Login error:', err.response?.data); // Log for debugging
//         // }
//         } catch (err: any) {
//             let errorMessage = 'Login failed. Please try again.';
//
//             if (err.response?.status === 401) {
//                 errorMessage = 'Invalid email or password. Please check and try again.';
//             } else if (err.response?.status === 404) {
//                 errorMessage = 'No account found. Please register first.';
//             } else if (err.message === 'Network Error') {
//                 errorMessage = 'Connection error. Please check your internet.';
//             } else {
//                 errorMessage = err.response?.data?.message || errorMessage;
//             }
//
//             setError(errorMessage);
//             setShowError(true);
//             console.error('Login error:', err);
//         }finally {
//             setLoading(false);
//         }
//     };
//
//     return (
//         <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
//             <div className="card w-full max-w-md">
//                 <div className="text-center mb-8">
//                     <h1 className="text-4xl font-bold text-gray-900 mb-2">FitMesh</h1>
//                     <p className="text-gray-600">Login to your account</p>
//                 </div>
//
//                 <form onSubmit={handleLogin} className="space-y-4">
//                     {/* Email Field */}
//                     <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             Email Address
//                         </label>
//                         <input
//                             type="email"
//                             className="input-field"
//                             placeholder="you@example.com"
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             required
//                             disabled={loading}
//                         />
//                     </div>
//
//                     {/* Password Field */}
//                     <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             Password
//                         </label>
//                         <input
//                             type="password"
//                             className="input-field"
//                             placeholder="••••••••"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             required
//                             disabled={loading}
//                         />
//                     </div>
//
//                     {/* Error Message */}
//                     {error && showError && (
//                         <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex justify-between items-center">
//                             <span>{error}</span>
//                             <button
//                                 onClick={() => setShowError(false)}
//                                 className="text-red-500 hover:text-red-700 font-bold"
//                                 type="button"
//                             >
//                                 ✕
//                             </button>
//                         </div>
//                     )}
//
//                     {/* Login Button */}
//                     <button
//                         type="submit"
//                         disabled={loading}
//                         className="btn-primary w-full font-semibold"
//                     >
//                         {loading ? 'Logging in...' : 'Login'}
//                     </button>
//                 </form>
//
//                 {/* Register Link */}
//                 <div className="mt-6 text-center">
//                     <p className="text-gray-600">
//                         Don't have an account?{' '}
//                         <a href="/register" className="text-blue-600 font-semibold hover:text-blue-700">
//                             Register here
//                         </a>
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// }

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import { authAPI } from '../api/auth';
import { useAuthStore } from '../store/authStore';
import { Dumbbell, Mail, Lock, ArrowRight, Eye, EyeOff, Sparkles } from 'lucide-react';

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Login() {
    const navigate = useNavigate();
    const setAuth = useAuthStore((state) => state.setAuth);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Login user
            const authResponse = await authAPI.login(formData.email, formData.password);

            // Store auth (without roles for now)
            setAuth(authResponse.userId, authResponse.email, authResponse.token, []);

            // Fetch full profile with roles
            const profileResponse = await authAPI.getProfile();

            // Update store with roles
            setAuth(profileResponse.userId, profileResponse.email, authResponse.token, profileResponse.roles);

            navigate('/dashboard');
        } catch (err: any) {
            const backendError = err.response?.data?.message;
            const errorMessage = backendError || (err instanceof Error ? err.message : 'Login failed');
            setError(errorMessage);
            console.error('Login error:', err.response?.data);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-white flex items-center justify-center px-6 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-3 mb-8"
                    >
                        <div className="bg-gradient-to-br from-emerald-400 to-cyan-500 p-3 rounded-xl shadow-lg shadow-emerald-500/20">
                            <Dumbbell className="w-7 h-7 text-white" strokeWidth={2.5} />
                        </div>
                        <span className="text-3xl font-black tracking-tight text-white">FitMesh</span>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 border border-emerald-400/50 mb-6"
                    >
                        <Sparkles size={16} className="text-emerald-300" />
                        <span className="text-sm font-bold text-emerald-200">WELCOME BACK</span>
                    </motion.div>

                    <motion.h2
                        variants={itemVariants}
                        className="text-4xl font-black mb-3 tracking-tight"
                    >
                        Sign In to Your <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Account</span>
                    </motion.h2>
                    <motion.p
                        variants={itemVariants}
                        className="text-gray-400 font-medium"
                    >
                        Continue your fitness journey
                    </motion.p>
                </div>

                {/* Form */}
                <motion.form
                    variants={itemVariants}
                    onSubmit={handleSubmit}
                    className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-emerald-400/20 rounded-3xl p-10 space-y-6"
                >
                    {/* Error Message */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-red-500/20 border border-red-400 text-red-300 px-4 py-3 rounded-xl text-sm font-bold flex items-center gap-2"
                        >
                            ⚠️ {error}
                        </motion.div>
                    )}

                    {/* Email */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                            <Mail size={14} className="inline mr-1" />
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-400/20 rounded-xl focus:border-emerald-400 focus:outline-none text-white placeholder-gray-500 font-medium transition"
                            placeholder="your@email.com"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                            <Lock size={14} className="inline mr-1" />
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-400/20 rounded-xl focus:border-emerald-400 focus:outline-none text-white placeholder-gray-500 font-medium transition"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-400 transition"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-emerald-500/40 transition-all text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {loading ? 'Signing In...' : (
                            <>
                                Sign In <ArrowRight size={20} />
                            </>
                        )}
                    </motion.button>

                    {/* Register Link */}
                    <div className="text-center pt-4 border-t border-slate-700">
                        <p className="text-gray-400 font-medium">
                            Don't have an account?{' '}
                            <Link
                                to="/register"
                                className="text-emerald-400 hover:text-emerald-300 font-bold transition"
                            >
                                Create One
                            </Link>
                        </p>
                    </div>
                </motion.form>

                {/* Footer */}
                <motion.p
                    variants={itemVariants}
                    className="text-center text-gray-500 text-xs mt-8 font-medium"
                >
                    Secure login with encrypted credentials
                </motion.p>
            </motion.div>
        </div>
    );
}