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
    Users,
    MapPin,
    Building2,
    Upload,
    BarChart3,
} from 'lucide-react';

export default function PejabatDashboard() {
    const { profile, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && profile?.role !== 'pejabat') {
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
                <Card variant="glass" className="gradient-blue text-white">
                    <h2 className="text-3xl font-bold mb-2">
                        Selamat Datang, {profile?.full_name}!
                    </h2>
                    <p className="text-white/90">
                        Dashboard analisis data demografi dan UMKM wilayah
                    </p>
                </Card>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard
                        title="Total Populasi"
                        value="0"
                        icon={Users}
                        iconColor="text-blue-600"
                    />
                    <StatCard
                        title="Total UMKM"
                        value="0"
                        icon={Building2}
                        iconColor="text-purple-600"
                    />
                    <StatCard
                        title="Wilayah"
                        value="0"
                        icon={MapPin}
                        iconColor="text-green-600"
                    />
                </div>

                {/* Quick Actions */}
                <Card variant="glass">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                        Mulai Analisis
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link href="/dashboard/pejabat/demographics">
                            <div className="glass hover-glow transition-smooth rounded-lg p-6 cursor-pointer border-2 border-transparent hover:border-blue-500">
                                <Users className="w-12 h-12 text-blue-600 mb-3" />
                                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    Data Demografi
                                </h4>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    Upload dan analisis data demografi wilayah
                                </p>
                            </div>
                        </Link>

                        <Link href="/dashboard/pejabat/umkm-overview">
                            <div className="glass hover-glow transition-smooth rounded-lg p-6 cursor-pointer border-2 border-transparent hover:border-purple-500">
                                <BarChart3 className="w-12 h-12 text-purple-600 mb-3" />
                                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    Overview UMKM
                                </h4>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                    Lihat data agregat UMKM di wilayah
                                </p>
                            </div>
                        </Link>
                    </div>
                </Card>
            </div>
        </DashboardLayout>
    );
}
