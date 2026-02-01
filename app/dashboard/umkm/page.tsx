'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/components/auth/AuthProvider';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import {
    TrendingUp,
    DollarSign,
    ShoppingCart,
    Upload,
    FileText,
} from 'lucide-react';

export default function UMKMDashboard() {
    const { profile, loading } = useAuth();
    const router = useRouter();
    const [datasets, setDatasets] = useState([]);

    useEffect(() => {
        if (!loading && profile?.role !== 'umkm') {
            router.push('/dashboard');
        }
    }, [profile, loading, router]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="spinner h-12 w-12 border-4 border-purple-600 border-t-transparent rounded-full"></div>
            </div>
        );
    }

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Welcome Banner */}
                <Card variant="glass" className="gradient-primary text-white">
                    <h2 className="text-3xl font-bold mb-2">
                        Selamat Datang, {profile?.full_name}!
                    </h2>
                    <p className="text-white/90">
                        Kelola dan analisis data bisnis UMKM Anda dengan mudah
                    </p>
                </Card>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard
                        title="Total Pendapatan"
                        value="Rp 0"
                        icon={DollarSign}
                        change={0}
                        iconColor="text-green-600"
                    />
                    <StatCard
                        title="Pertumbuhan"
                        value="0%"
                        icon={TrendingUp}
                        change={0}
                        iconColor="text-blue-600"
                    />
                    <StatCard
                        title="Total Transaksi"
                        value="0"
                        icon={ShoppingCart}
                        change={0}
                        iconColor="text-purple-600"
                    />
                </div>

                {/* Quick Actions */}
                <Card variant="glass">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                        Mulai Analisis
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link href="/dashboard/umkm/upload">
                            <div className="glass hover-glow transition-smooth rounded-lg p-6 cursor-pointer border-2 border-transparent hover:border-purple-500">
                                <Upload className="w-12 h-12 text-purple-600 mb-3" />
                                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    Upload Data Baru
                                </h4>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    Upload file CSV/Excel data penjualan atau dampak banjir
                                </p>
                            </div>
                        </Link>

                        <div className="glass rounded-lg p-6 opacity-50">
                            <FileText className="w-12 h-12 text-gray-400 mb-3" />
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                Lihat Analisis
                            </h4>
                            <p className="text-gray-600 dark:text-gray-400 text-sm">
                                Upload data terlebih dahulu untuk melihat analisis
                            </p>
                        </div>
                    </div>
                </Card>

                {/* Recent Datasets */}
                <Card variant="glass">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                        Dataset Terbaru
                    </h3>
                    {datasets.length === 0 ? (
                        <div className="text-center py-12">
                            <FileText className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Belum ada dataset yang diupload
                            </p>
                            <Link href="/dashboard/umkm/upload">
                                <Button variant="primary">
                                    <Upload className="w-4 h-4 mr-2" />
                                    Upload Data Pertama
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {/* Dataset list will be populated here */}
                        </div>
                    )}
                </Card>
            </div>
        </DashboardLayout>
    );
}
