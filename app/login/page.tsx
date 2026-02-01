'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthProvider';
import {
    BarChart3,
    Lock,
    Mail,
    ArrowRight,
    TrendingUp,
    Database,
    LineChart,
    PieChart,
    Activity,
    AlertCircle
} from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const { signIn, user } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setIsMounted(true);
        if (user) {
            router.push('/dashboard');
        }
    }, [user, router]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            await signIn(email, password);
        } catch (err: any) {
            setError(err.message || 'Gagal login. Periksa email dan password.');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col lg:flex-row font-sans text-slate-200 overflow-x-hidden selection:bg-emerald-500/30 relative">

            {/* Background Ornaments - Global */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/10 blur-[120px] rounded-full animate-pulse-glow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 blur-[120px] rounded-full animate-pulse-glow" style={{ animationDelay: '4s' }} />
            </div>

            {/* Left Section: Branding & Data Viz */}
            <div className="relative w-full lg:w-3/5 flex flex-col justify-center p-8 lg:p-20 z-10 overflow-hidden">
                {/* Animated Grid Background */}
                <div className="absolute inset-0 opacity-[0.05]"
                    style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
                </div>

                <div className={`relative z-20 ${isMounted ? 'opacity-100' : 'opacity-0 transition-opacity duration-500'}`}>
                    <div className="flex items-center gap-3 mb-6 animate-fade-left">
                        <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 p-2.5 rounded-xl shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                            <BarChart3 className="text-slate-950" size={32} />
                        </div>
                        <h1 className="text-3xl font-black tracking-tighter text-white">
                            Ardi <span className="text-emerald-500">Analis</span>
                        </h1>
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6 max-w-2xl animate-fade-left delay-1">
                        Ubah Data Menjadi <br />
                        <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent italic">Insight Strategis.</span>
                    </h2>

                    <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-lg mb-12 animate-fade-left delay-2">
                        Portfolio pengolahan data finansial dan visualisasi interaktif tingkat lanjut untuk pengambilan keputusan berbasis bukti.
                    </p>

                    {/* Dynamic Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md animate-fade-up delay-3">
                        <div className="bg-slate-900/40 backdrop-blur-xl p-5 rounded-2xl border border-white/10 flex items-center gap-4 hover:border-emerald-500/50 transition-all group animate-float">
                            <div className="bg-emerald-500/10 p-3 rounded-lg text-emerald-400 group-hover:scale-110 transition-transform">
                                <TrendingUp size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">ROI Analysis</p>
                                <p className="text-xl font-bold text-white">+18.2%</p>
                            </div>
                        </div>
                        <div className="bg-slate-900/40 backdrop-blur-xl p-5 rounded-2xl border border-white/10 flex items-center gap-4 hover:border-blue-500/50 transition-all group animate-float" style={{ animationDelay: '1.5s' }}>
                            <div className="bg-blue-500/10 p-3 rounded-lg text-blue-400 group-hover:scale-110 transition-transform">
                                <Database size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Data Processed</p>
                                <p className="text-xl font-bold text-white">4.8 TB</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Section: Login Form */}
            <div className={`w-full lg:w-2/5 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12 bg-slate-950/40 backdrop-blur-3xl lg:border-l border-white/10 z-20 ${isMounted ? 'animate-fade-up' : 'opacity-0'}`}>
                <div className="w-full max-w-md mx-auto">

                    <div className="mb-10 text-center lg:text-left">
                        <h3 className="text-3xl font-bold text-white mb-2">Login Portal</h3>
                        <p className="text-slate-500 text-sm">Silakan masuk untuk menjelajahi dashboard simulasi.</p>
                    </div>

                    {error && (
                        <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm flex items-center gap-2 animate-pulse">
                            <AlertCircle size={16} />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-[10px] font-bold text-slate-500 tracking-[3px] uppercase ml-1">
                                Identity / Email
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-600 group-focus-within:text-emerald-500 transition-colors">
                                    <Mail size={18} />
                                </div>
                                <input
                                    type="email"
                                    required
                                    placeholder="admin@ardianalis.id"
                                    className="w-full bg-slate-900/60 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-end mb-1 px-1">
                                <label className="block text-[10px] font-bold text-slate-500 tracking-[3px] uppercase">
                                    Security Token
                                </label>
                                <a href="#" onClick={(e) => { e.preventDefault(); alert("Use Demo Account:\nEmail: demo@umkm.com\nPass: demo123") }} className="text-xs text-emerald-500 hover:text-emerald-400 transition-colors font-medium">Bantuan Login?</a>
                            </div>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-600 group-focus-within:text-emerald-500 transition-colors">
                                    <Lock size={18} />
                                </div>
                                <input
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className="w-full bg-slate-900/60 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-300"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full group bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-black py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-[0_10px_30px_rgba(16,185,129,0.2)] active:scale-[0.97] disabled:opacity-70 cursor-pointer"
                        >
                            {isLoading ? (
                                <div className="w-6 h-6 border-3 border-slate-950/30 border-t-slate-950 rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <span className="tracking-widest uppercase text-sm">Otorisasi Sistem</span>
                                    <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Social Proof & Footer */}
                    <div className="mt-12 text-center">
                        <div className="flex items-center justify-center gap-4 text-slate-600 mb-8 opacity-50">
                            <Activity size={20} className="hover:text-emerald-500 cursor-help transition-colors" />
                            <div className="h-px w-12 bg-slate-800" />
                            <LineChart size={20} className="hover:text-emerald-500 cursor-help transition-colors" />
                            <div className="h-px w-12 bg-slate-800" />
                            <PieChart size={20} className="hover:text-emerald-500 cursor-help transition-colors" />
                        </div>

                        <p className="text-slate-500 text-xs mb-10">
                            Butuh akses kustom? <a href="#" className="text-emerald-500 font-bold hover:underline decoration-2 underline-offset-4">Konsultasi dengan Ardi</a>
                        </p>

                        <footer className="pt-8 border-t border-white/5">
                            <p className="text-[10px] uppercase tracking-[4px] text-slate-700 font-black">
                                &copy; 2026 Ardi Analis Portfolio
                            </p>
                        </footer>
                    </div>
                </div>
            </div>
        </div>
    );
}
