// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { authAPI } from '../api/auth';
// import { useAuthStore } from '../store/authStore';
//
// export default function Register() {
//     const [formData, setFormData] = useState({
//         firstname: '',
//         lastname: '',
//         email: '',
//         phoneNumber: '',
//         password: '',
//         confirmPassword: '',
//     });
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');
//     const navigate = useNavigate();
//     const setAuth = useAuthStore((state) => state.setAuth);
//
//     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         const { name, value } = e.target;
//         setFormData((prev) => ({ ...prev, [name]: value }));
//     };
//
//     const handleRegister = async (e: React.FormEvent) => {
//         e.preventDefault();
//         setLoading(true);
//         setError('');
//
//         // Validate password match
//         if (formData.password !== formData.confirmPassword) {
//             setError('Passwords do not match');
//             setLoading(false);
//             return;
//         }
//
//         // Validate password length
//         if (formData.password.length < 6) {
//             setError('Password must be at least 6 characters');
//             setLoading(false);
//             return;
//         }
//
//         try {
//             const result = await authAPI.register(
//                 formData.email,
//                 formData.phoneNumber,
//                 formData.password,
//                 formData.firstname,
//                 formData.lastname
//             );
//             setAuth(result.userId, result.email, result.token, ['MEMBER']);
//             navigate('/dashboard');
//         } catch (err: any) {
//             const backendError = err.response?.data?.message;
//             const errorMessage = backendError || `Registration failed: ${err.message}`;
//             setError(errorMessage);
//             console.error('Registration error:', err.response?.data); // Log for debugging
//         } finally {
//             setLoading(false);
//         }
//     };
//
//     return (
//         <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
//             <div className="card w-full max-w-md">
//                 <div className="text-center mb-8">
//                     <h1 className="text-4xl font-bold text-gray-900 mb-2">FitMesh</h1>
//                     <p className="text-gray-600">Create your account</p>
//                 </div>
//
//                 <form onSubmit={handleRegister} className="space-y-4">
//                     {/* First Name */}
//                     <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             First Name
//                         </label>
//                         <input
//                             type="text"
//                             name="firstname"
//                             className="input-field"
//                             placeholder="John"
//                             value={formData.firstname}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                     </div>
//
//                     {/* Last Name */}
//                     <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             Last Name
//                         </label>
//                         <input
//                             type="text"
//                             name="lastname"
//                             className="input-field"
//                             placeholder="Doe"
//                             value={formData.lastname}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                     </div>
//
//                     {/* Email */}
//                     <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             Email Address
//                         </label>
//                         <input
//                             type="email"
//                             name="email"
//                             className="input-field"
//                             placeholder="you@example.com"
//                             value={formData.email}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                     </div>
//
//                     {/* Phone Number */}
//                     <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             Phone Number
//                         </label>
//                         <input
//                             type="tel"
//                             name="phoneNumber"
//                             className="input-field"
//                             placeholder="234XXXXXXXXXX"
//                             value={formData.phoneNumber}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                         <p className="text-xs text-gray-500 mt-1">Nigerian format: 234XXXXXXXXXX</p>
//                     </div>
//
//                     {/* Password */}
//                     <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             Password
//                         </label>
//                         <input
//                             type="password"
//                             name="password"
//                             className="input-field"
//                             placeholder="••••••••"
//                             value={formData.password}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                     </div>
//
//                     {/* Confirm Password */}
//                     <div>
//                         <label className="block text-sm font-semibold text-gray-700 mb-2">
//                             Confirm Password
//                         </label>
//                         <input
//                             type="password"
//                             name="confirmPassword"
//                             className="input-field"
//                             placeholder="••••••••"
//                             value={formData.confirmPassword}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                     </div>
//
//                     {/* Error Message */}
//                     {error && (
//                         <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
//                             {error}
//                         </div>
//                     )}
//
//                     {/* Register Button */}
//                     <button
//                         type="submit"
//                         disabled={loading}
//                         className="btn-primary w-full font-semibold"
//                     >
//                         {loading ? 'Creating account...' : 'Create Account'}
//                     </button>
//                 </form>
//
//                 {/* Login Link */}
//                 <div className="mt-6 text-center">
//                     <p className="text-gray-600">
//                         Already have an account?{' '}
//                         <a href="/login" className="text-blue-600 font-semibold hover:text-blue-700">
//                             Login here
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
import { Dumbbell, Mail, Lock, User, Phone, ArrowRight, Eye, EyeOff, Sparkles } from 'lucide-react';

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Register() {
    const navigate = useNavigate();
    const setAuth = useAuthStore((state) => state.setAuth);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        email: '',
        phoneNumber: '',
        password: '',
        confirmPassword: '',
    });

    // Password validation function
    const validatePassword = (password: string): { valid: boolean; errors: string[] } => {
        const errors: string[] = [];

        if (password.length < 8) {
            errors.push('At least 8 characters');
        }
        if (!/[A-Z]/.test(password)) {
            errors.push('One uppercase letter');
        }
        if (!/[a-z]/.test(password)) {
            errors.push('One lowercase letter');
        }
        if (!/[0-9]/.test(password)) {
            errors.push('One number');
        }
        if (!/[!@#$%^&*]/.test(password)) {
            errors.push('One special character (!@#$%^&*)');
        }

        return {
            valid: errors.length === 0,
            errors,
        };
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Validate passwords match
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Validate password strength (frontend UX)
        const passwordValidation = validatePassword(formData.password);
        if (!passwordValidation.valid) {
            setError(`Password must contain: ${passwordValidation.errors.join(', ')}`);
            return;
        }

        setLoading(true);

        try {
            // Register user
            const authResponse = await authAPI.register(
                formData.email,
                formData.phoneNumber,
                formData.password,
                formData.firstname,
                formData.lastname
            );

            // Store auth (without roles for now)
            setAuth(authResponse.userId, authResponse.email, authResponse.token, []);

            // Fetch full profile with roles
            const profileResponse = await authAPI.getProfile();

            // Update store with roles
            setAuth(profileResponse.userId, profileResponse.email, authResponse.token, profileResponse.roles);

            navigate('/dashboard');
        } catch (err: any) {
            const backendError = err.response?.data?.message;
            const errorMessage = backendError || `Registration failed: ${err.message}`;
            setError(errorMessage);
            console.error('Registration error:', err.response?.data);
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
                        <span className="text-sm font-bold text-emerald-200">JOIN THE COMMUNITY</span>
                    </motion.div>

                    <motion.h2
                        variants={itemVariants}
                        className="text-4xl font-black mb-3 tracking-tight"
                    >
                        Create Your <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Account</span>
                    </motion.h2>
                    <motion.p
                        variants={itemVariants}
                        className="text-gray-400 font-medium"
                    >
                        Start your fitness transformation today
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

                    {/* First Name & Last Name */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                                <User size={14} className="inline mr-1" />
                                First Name
                            </label>
                            <input
                                type="text"
                                name="firstname"
                                value={formData.firstname}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-400/20 rounded-xl focus:border-emerald-400 focus:outline-none text-white placeholder-gray-500 font-medium transition"
                                placeholder="John"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                                Last Name
                            </label>
                            <input
                                type="text"
                                name="lastname"
                                value={formData.lastname}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-400/20 rounded-xl focus:border-emerald-400 focus:outline-none text-white placeholder-gray-500 font-medium transition"
                                placeholder="Doe"
                            />
                        </div>
                    </div>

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

                    {/* Phone */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                            <Phone size={14} className="inline mr-1" />
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-400/20 rounded-xl focus:border-emerald-400 focus:outline-none text-white placeholder-gray-500 font-medium transition"
                            placeholder="+234..."
                        />
                        <p className="text-xs text-gray-500 mt-1">Nigerian format: 234XXXXXXXXXX</p>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                            <Lock size={14} className="inline mr-1" />
                            Password
                        </label>
                        <div className="relative mb-3">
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

                        {/* Password Strength Indicator */}
                        {formData.password && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-xs space-y-1 p-3 bg-slate-800/50 rounded-lg border border-slate-700 mb-3"
                            >
                                <p className="text-gray-300 font-semibold mb-2">Password requirements:</p>
                                {[
                                    { label: '8+ characters', test: formData.password.length >= 8 },
                                    { label: 'Uppercase letter (A-Z)', test: /[A-Z]/.test(formData.password) },
                                    { label: 'Lowercase letter (a-z)', test: /[a-z]/.test(formData.password) },
                                    { label: 'Number (0-9)', test: /[0-9]/.test(formData.password) },
                                    { label: 'Special character (!@#$%^&*)', test: /[!@#$%^&*]/.test(formData.password) },
                                ].map((req, idx) => (
                                    <div key={idx} className="flex items-center gap-2">
                    <span className={req.test ? 'text-emerald-400' : 'text-gray-500'}>
                        {req.test ? '✓' : '○'}
                    </span>
                                        <span className={req.test ? 'text-emerald-300 font-medium' : 'text-gray-400'}>
                        {req.label}
                    </span>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                            Confirm Password
                        </label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-slate-800/50 border border-emerald-400/20 rounded-xl focus:border-emerald-400 focus:outline-none text-white placeholder-gray-500 font-medium transition"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-400 transition"
                            >
                                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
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
                        {loading ? 'Creating Account...' : (
                            <>
                                Create Account <ArrowRight size={20} />
                            </>
                        )}
                    </motion.button>

                    {/* Login Link */}
                    <div className="text-center pt-4 border-t border-slate-700">
                        <p className="text-gray-400 font-medium">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="text-emerald-400 hover:text-emerald-300 font-bold transition"
                            >
                                Sign In
                            </Link>
                        </p>
                    </div>
                </motion.form>

                {/* Footer */}
                <motion.p
                    variants={itemVariants}
                    className="text-center text-gray-500 text-xs mt-8 font-medium"
                >
                    By signing up, you agree to our Terms & Privacy Policy
                </motion.p>
            </motion.div>
        </div>
    );
}