'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatCard from '@/components/ui/StatCard';
import LineChart from '@/components/charts/LineChart';
import BarChart from '@/components/charts/BarChart';
import PieChart from '@/components/charts/PieChart';
import {
    Store,
    TrendingUp,
    Users,
    DollarSign,
    MapPin,
    Briefcase
} from 'lucide-react';
import {
    mockUMKMList,
    mockDemographicData,
    mockRevenueTimeline,
    mockSectorDistribution
} from '@/lib/data/mockPejabatData';

export default function PejabatDashboard() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Calculate statistics
    const totalUMKM = mockUMKMList.length;
    const activeUMKM = mockUMKMList.filter(u => u.status === 'active').length;
    const totalRevenue = mockUMKMList.reduce((sum, u) => sum + u.revenue, 0);
    const totalEmployees = mockUMKMList.reduce((sum, u) => sum + u.employees, 0);

    // Average revenue per UMKM
    const avgRevenue = totalRevenue / totalUMKM;

    // Format currency
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    // Prepare chart data
    const sectorChartData = mockSectorDistribution.map(item => ({
        name: item.sector,
        value: item.count
    }));

    const revenueBySection = mockSectorDistribution.map(item => ({
        name: item.sector,
        value: item.revenue / 1000000 // Convert to millions
    }));

    if (!isMounted) {
        return (
            <DashboardLayout>
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                            Dashboard Kecamatan
                        </h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            Overview data UMKM dan demografi wilayah
                        </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <MapPin size={16} />
                        <span>Kecamatan Sejahtera</span>
                    </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                        title="Total UMKM"
                        value={totalUMKM.toString()}
                        icon={Store}
                        trend={{ value: activeUMKM, label: 'Aktif' }}
                        color="blue"
                    />
                    <StatCard
                        title="Total Pendapatan"
                        value={formatCurrency(totalRevenue)}
                        icon={DollarSign}
                        trend={{ value: 12.5, label: 'vs bulan lalu' }}
                        color="green"
                    />
                    <StatCard
                        title="Total Tenaga Kerja"
                        value={totalEmployees.toString()}
                        icon={Users}
                        trend={{ value: 8, label: 'Pekerja baru' }}
                        color="purple"
                    />
                    <StatCard
                        title="Rata-rata Pendapatan"
                        value={formatCurrency(avgRevenue)}
                        icon={Briefcase}
                        trend={{ value: 5.2, label: 'per UMKM' }}
                        color="orange"
                    />
                </div>

                {/* Demographic Summary */}
                <div className="card">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Data Demografi Kecamatan
                        </h2>
                    </div>
                    <div className="p-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Populasi</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                                    {mockDemographicData.population.toLocaleString('id-ID')}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Tingkat Kerja</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                                    {mockDemographicData.employmentRate}%
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Rata-rata Pendapatan</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                                    {formatCurrency(mockDemographicData.avgIncome)}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">UMKM per 1000 jiwa</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                                    {((totalUMKM / mockDemographicData.population) * 1000).toFixed(1)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts Row 1 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Revenue Timeline */}
                    <div className="card">
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                <TrendingUp size={20} className="text-primary" />
                                Tren Pendapatan Agregat
                            </h2>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                6 bulan terakhir
                            </p>
                        </div>
                        <div className="p-6">
                            <LineChart
                                data={mockRevenueTimeline}
                                dataKey="revenue"
                                xAxisKey="month"
                                color="#10b981"
                                height={300}
                            />
                        </div>
                    </div>

                    {/* Sector Distribution by Count */}
                    <div className="card">
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                <Store size={20} className="text-primary" />
                                Distribusi UMKM per Sektor
                            </h2>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                Berdasarkan jumlah unit usaha
                            </p>
                        </div>
                        <div className="p-6">
                            <PieChart data={sectorChartData} height={300} />
                        </div>
                    </div>
                </div>

                {/* Charts Row 2 */}
                <div className="grid grid-cols-1 gap-6">
                    {/* Revenue by Sector */}
                    <div className="card">
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                <DollarSign size={20} className="text-primary" />
                                Pendapatan per Sektor
                            </h2>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                Dalam jutaan rupiah
                            </p>
                        </div>
                        <div className="p-6">
                            <BarChart
                                data={revenueBySection}
                                dataKey="value"
                                xAxisKey="name"
                                color="#3b82f6"
                                height={300}
                            />
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="card">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Aksi Cepat
                        </h2>
                    </div>
                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <a
                                href="/dashboard/pejabat/umkm-list"
                                className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-primary hover:shadow-lg transition-all group"
                            >
                                <Store className="text-primary mb-2 group-hover:scale-110 transition-transform" size={24} />
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Data UMKM
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Lihat daftar lengkap UMKM terdaftar
                                </p>
                            </a>

                            <a
                                href="/dashboard/pejabat/demografi"
                                className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-primary hover:shadow-lg transition-all group"
                            >
                                <Users className="text-primary mb-2 group-hover:scale-110 transition-transform" size={24} />
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Data Demografi
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Kelola data penduduk dan statistik
                                </p>
                            </a>

                            <a
                                href="/dashboard/pejabat/laporan"
                                className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-primary hover:shadow-lg transition-all group"
                            >
                                <TrendingUp className="text-primary mb-2 group-hover:scale-110 transition-transform" size={24} />
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Generate Laporan
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Buat laporan lengkap untuk analisis
                                </p>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
