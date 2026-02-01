'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/components/auth/AuthProvider';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [role, setRole] = useState<'umkm' | 'pejabat'>('umkm');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signUp } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await signUp(email, password, fullName, role);
            router.push('/login');
        } catch (err: any) {
            setError(err.message || 'Failed to create account');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen animated-gradient flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Logo/Title */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">
                        UMKM Analytics
                    </h1>
                    <p className="text-white/80">Daftar Akun Baru</p>
                </div>

                {/* Register Card */}
                <Card variant="glass" className="backdrop-blur-xl">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                        Buat Akun Baru
                    </h2>

                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label
                                htmlFor="fullName"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            >
                                Nama Lengkap
                            </label>
                            <input
                                id="fullName"
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-smooth"
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            >
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-smooth"
                                placeholder="nama@email.com"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            >
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-smooth"
                                placeholder="Minimal 6 karakter"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                                Role / Peran
                            </label>
                            <div className="space-y-2">
                                <label className="flex items-center p-3 border-2 rounded-lg cursor-pointer transition-smooth hover:bg-purple-50 dark:hover:bg-purple-900/20 border-gray-300 dark:border-gray-600 has-[:checked]:border-purple-600 has-[:checked]:bg-purple-50 dark:has-[:checked]:bg-purple-900/20">
                                    <input
                                        type="radio"
                                        name="role"
                                        value="umkm"
                                        checked={role === 'umkm'}
                                        onChange={(e) => setRole(e.target.value as 'umkm' | 'pejabat')}
                                        className="mr-3 h-4 w-4 text-purple-600 focus:ring-purple-500"
                                    />
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            Pemilik UMKM
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Analisis data penjualan dan bisnis
                                        </p>
                                    </div>
                                </label>

                                <label className="flex items-center p-3 border-2 rounded-lg cursor-pointer transition-smooth hover:bg-purple-50 dark:hover:bg-purple-900/20 border-gray-300 dark:border-gray-600 has-[:checked]:border-purple-600 has-[:checked]:bg-purple-50 dark:has-[:checked]:bg-purple-900/20">
                                    <input
                                        type="radio"
                                        name="role"
                                        value="pejabat"
                                        checked={role === 'pejabat'}
                                        onChange={(e) => setRole(e.target.value as 'umkm' | 'pejabat')}
                                        className="mr-3 h-4 w-4 text-purple-600 focus:ring-purple-500"
                                    />
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            Pejabat Kecamatan
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Analisis data demografi dan regional
                                        </p>
                                    </div>
                                </label>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            fullWidth
                            isLoading={loading}
                        >
                            Daftar
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-gray-600 dark:text-gray-400">
                            Sudah punya akun?{' '}
                            <Link
                                href="/login"
                                className="text-purple-600 hover:text-purple-700 font-semibold hover:underline"
                            >
                                Masuk di sini
                            </Link>
                        </p>
                    </div>
                </Card>

                {/* Footer */}
                <p className="text-center text-white/60 mt-8 text-sm">
                    © 2026 UMKM Analytics. Platform untuk UMKM dan Pejabat Kecamatan.
                </p>
            </div>
        </div>
    );
}
