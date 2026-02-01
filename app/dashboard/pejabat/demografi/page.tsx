'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import BarChart from '@/components/charts/BarChart';
import PieChart from '@/components/charts/PieChart';
import { mockDemographicData } from '@/lib/data/mockPejabatData';
import { Users, GraduationCap, Briefcase, TrendingUp, Upload } from 'lucide-react';
import StatCard from '@/components/ui/StatCard';

export default function DemografiPage() {
    const [showUpload, setShowUpload] = useState(false);

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    // Prepare education chart data
    const educationData = [
        { name: 'SD', value: mockDemographicData.educationStats.sd },
        { name: 'SMP', value: mockDemographicData.educationStats.smp },
        { name: 'SMA', value: mockDemographicData.educationStats.sma },
        { name: 'Diploma', value: mockDemographicData.educationStats.diploma },
        { name: 'Sarjana', value: mockDemographicData.educationStats.sarjana }
    ];

    // Prepare age distribution data
    const ageData = [
        { name: '0-14 thn', value: mockDemographicData.ageDistribution['0-14'] },
        { name: '15-24 thn', value: mockDemographicData.ageDistribution['15-24'] },
        { name: '25-54 thn', value: mockDemographicData.ageDistribution['25-54'] },
        { name: '55-64 thn', value: mockDemographicData.ageDistribution['55-64'] },
        { name: '65+ thn', value: mockDemographicData.ageDistribution['65+'] }
    ];

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                            Data Demografi Kecamatan
                        </h1>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            Statistik penduduk dan informasi demografis wilayah
                        </p>
                    </div>
                    <button
                        onClick={() => setShowUpload(!showUpload)}
                        className="btn btn-primary flex items-center gap-2"
                    >
                        <Upload size={18} />
                        Upload Data Baru
                    </button>
                </div>

                {/* Upload Section (conditional) */}
                {showUpload && (
                    <div className="card p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Upload Data Demografi
                        </h3>
                        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                            <Upload className="mx-auto text-gray-400 mb-4" size={48} />
                            <p className="text-gray-600 dark:text-gray-400 mb-2">
                                Drag & drop file CSV atau Excel di sini
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
                                Format: populasi, tingkat kerja, pendapatan rata-rata, distribusi pendidikan
                            </p>
                            <button className="btn btn-secondary">
                                Pilih File
                            </button>
                        </div>
                    </div>
                )}

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                        title="Total Populasi"
                        value={mockDemographicData.population.toLocaleString('id-ID')}
                        icon={Users}
                        trend={{ value: 2.3, label: 'vs tahun lalu' }}
                        color="blue"
                    />
                    <StatCard
                        title="Tingkat Kerja"
                        value={`${mockDemographicData.employmentRate}%`}
                        icon={Briefcase}
                        trend={{ value: 1.8, label: 'peningkatan' }}
                        color="green"
                    />
                    <StatCard
                        title="Pendapatan Rata-rata"
                        value={formatCurrency(mockDemographicData.avgIncome)}
                        icon={TrendingUp}
                        trend={{ value: 5.2, label: 'vs tahun lalu' }}
                        color="purple"
                    />
                    <StatCard
                        title="Lulusan Sarjana"
                        value={`${mockDemographicData.educationStats.sarjana}%`}
                        icon={GraduationCap}
                        trend={{ value: 3.1, label: 'peningkatan' }}
                        color="orange"
                    />
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Age Distribution */}
                    <div className="card">
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                <Users size={20} className="text-primary" />
                                Distribusi Usia Penduduk
                            </h2>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                Persentase populasi per kelompok usia
                            </p>
                        </div>
                        <div className="p-6">
                            <PieChart data={ageData} height={300} />
                        </div>
                    </div>

                    {/* Education Level */}
                    <div className="card">
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                <GraduationCap size={20} className="text-primary" />
                                Tingkat Pendidikan
                            </h2>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                Distribusi pendidikan terakhir penduduk
                            </p>
                        </div>
                        <div className="p-6">
                            <BarChart
                                data={educationData}
                                dataKey="value"
                                xAxisKey="name"
                                color="#8b5cf6"
                                height={300}
                            />
                        </div>
                    </div>
                </div>

                {/* Detailed Statistics Table */}
                <div className="card">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Statistik Detail
                        </h2>
                    </div>
                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Column 1 */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-gray-900 dark:text-white text-sm uppercase tracking-wide border-b border-gray-200 dark:border-gray-700 pb-2">
                                    Informasi Umum
                                </h3>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">Total Penduduk</span>
                                    <span className="font-semibold text-gray-900 dark:text-white">
                                        {mockDemographicData.population.toLocaleString('id-ID')} jiwa
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">Tingkat Pekerjaan</span>
                                    <span className="font-semibold text-gray-900 dark:text-white">
                                        {mockDemographicData.employmentRate}%
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">Pendapatan Rata-rata</span>
                                    <span className="font-semibold text-gray-900 dark:text-white">
                                        {formatCurrency(mockDemographicData.avgIncome)}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">Kepadatan (orang/km²)</span>
                                    <span className="font-semibold text-gray-900 dark:text-white">
                                        {Math.round(mockDemographicData.population / 45.2)} jiwa
                                    </span>
                                </div>
                            </div>

                            {/* Column 2 */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-gray-900 dark:text-white text-sm uppercase tracking-wide border-b border-gray-200 dark:border-gray-700 pb-2">
                                    Distribusi Pendidikan
                                </h3>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">SD</span>
                                    <span className="font-semibold text-gray-900 dark:text-white">
                                        {mockDemographicData.educationStats.sd}%
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">SMP</span>
                                    <span className="font-semibold text-gray-900 dark:text-white">
                                        {mockDemographicData.educationStats.smp}%
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">SMA</span>
                                    <span className="font-semibold text-gray-900 dark:text-white">
                                        {mockDemographicData.educationStats.sma}%
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">Diploma</span>
                                    <span className="font-semibold text-gray-900 dark:text-white">
                                        {mockDemographicData.educationStats.diploma}%
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 dark:text-gray-400">Sarjana</span>
                                    <span className="font-semibold text-gray-900 dark:text-white">
                                        {mockDemographicData.educationStats.sarjana}%
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Insights */}
                <div className="card p-6 bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/20">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <TrendingUp size={20} className="text-primary" />
                        Insight Demografi
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            <span>
                                Populasi produktif (25-54 tahun) mendominasi dengan <strong>42%</strong>,
                                menunjukkan potensi ekonomi yang kuat.
                            </span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            <span>
                                Tingkat pendidikan SMA dan Sarjana mencapai <strong>45%</strong>,
                                meningkatkan kualitas SDM wilayah.
                            </span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            <span>
                                Tingkat pekerjaan <strong>{mockDemographicData.employmentRate}%</strong> menandakan
                                ekonomi yang sehat dan lapangan kerja yang memadai.
                            </span>
                        </li>
                    </ul>
                </div>
            </div>
        </DashboardLayout>
    );
}
