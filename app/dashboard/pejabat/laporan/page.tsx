'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import {
    FileText,
    Download,
    Calendar,
    CheckCircle2,
    Loader2
} from 'lucide-react';
import { mockUMKMList, mockDemographicData, mockSectorDistribution } from '@/lib/data/mockPejabatData';

export default function LaporanPage() {
    const [isGenerating, setIsGenerating] = useState(false);
    const [reportType, setReportType] = useState<'ekonomi' | 'demografi' | 'komprehensif'>('komprehensif');
    const [period, setPeriod] = useState('2026-02');

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const generatePDFReport = async () => {
        setIsGenerating(true);

        // Simulate report generation
        await new Promise(resolve => setTimeout(resolve, 2000));

        // In real implementation, generate actual PDF
        alert('Fitur generate PDF akan segera hadir!\n\nLaporan akan mencakup:\n- Ringkasan ekonomi kecamatan\n- Statistik UMKM\n- Data demografi\n- Grafik dan visualisasi');

        setIsGenerating(false);
    };

    const exportToExcel = () => {
        alert('Fitur export Excel akan segera hadir!\n\nFile akan berisi:\n- Sheet Data UMKM\n- Sheet Demografi\n- Sheet Ringkasan Statistik');
    };

    // Calculate statistics
    const totalUMKM = mockUMKMList.length;
    const activeUMKM = mockUMKMList.filter(u => u.status === 'active').length;
    const totalRevenue = mockUMKMList.reduce((sum, u) => sum + u.revenue, 0);
    const totalEmployees = mockUMKMList.reduce((sum, u) => sum + u.employees, 0);

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                        Generate Laporan
                    </h1>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Buat dan export laporan komprehensif untuk analisis dan presentasi
                    </p>
                </div>

                {/* Report Configuration */}
                <div className="card p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        Konfigurasi Laporan
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Report Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Jenis Laporan
                            </label>
                            <select
                                value={reportType}
                                onChange={(e) => setReportType(e.target.value as any)}
                                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                            >
                                <option value="komprehensif">Laporan Komprehensif</option>
                                <option value="ekonomi">Laporan Ekonomi UMKM</option>
                                <option value="demografi">Laporan Demografi</option>
                            </select>
                        </div>

                        {/* Period */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Periode Laporan
                            </label>
                            <input
                                type="month"
                                value={period}
                                onChange={(e) => setPeriod(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>

                {/* Report Preview */}
                <div className="card">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                            <FileText size={20} className="text-primary" />
                            Preview Laporan
                        </h2>
                    </div>

                    <div className="p-6 space-y-6">
                        {/* Report Header Info */}
                        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="font-bold text-xl text-gray-900 dark:text-white">
                                        LAPORAN {reportType.toUpperCase()}
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                        Kecamatan Sejahtera
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Periode</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">
                                        Februari 2026
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Statistics Summary */}
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                                Ringkasan Statistik
                            </h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Total UMKM</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalUMKM}</p>
                                    <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                                        {activeUMKM} Aktif
                                    </p>
                                </div>
                                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Total Pendapatan</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {formatCurrency(totalRevenue).split(',')[0]}
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400 mt-1">+12.5%</p>
                                </div>
                                <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Tenaga Kerja</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalEmployees}</p>
                                    <p className="text-xs text-green-600 dark:text-green-400 mt-1">+8 orang</p>
                                </div>
                                <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Populasi</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                        {(mockDemographicData.population / 1000).toFixed(1)}K
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400 mt-1">+2.3%</p>
                                </div>
                            </div>
                        </div>

                        {/* Sector Distribution */}
                        {(reportType === 'ekonomi' || reportType === 'komprehensif') && (
                            <div>
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                                    Distribusi UMKM per Sektor
                                </h4>
                                <div className="space-y-2">
                                    {mockSectorDistribution.map(sector => (
                                        <div key={sector.sector} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded">
                                            <span className="text-gray-700 dark:text-gray-300">{sector.sector}</span>
                                            <div className="flex items-center gap-4">
                                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                                    {sector.count} UMKM
                                                </span>
                                                <span className="font-semibold text-gray-900 dark:text-white">
                                                    {formatCurrency(sector.revenue)}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Demographic Info */}
                        {(reportType === 'demografi' || reportType === 'komprehensif') && (
                            <div>
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                                    Informasi Demografi
                                </h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Tingkat Kerja</p>
                                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                            {mockDemographicData.employmentRate}%
                                        </p>
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded">
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Pendapatan Rata-rata</p>
                                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                            {formatCurrency(mockDemographicData.avgIncome)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Report Includes */}
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                                Laporan Mencakup:
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                                    <CheckCircle2 size={16} className="text-green-500" />
                                    Ringkasan eksekutif
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                                    <CheckCircle2 size={16} className="text-green-500" />
                                    Grafik dan visualisasi
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                                    <CheckCircle2 size={16} className="text-green-500" />
                                    Tabel data lengkap
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                                    <CheckCircle2 size={16} className="text-green-500" />
                                    Analisis tren
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                                    <CheckCircle2 size={16} className="text-green-500" />
                                    Rekomendasi strategis
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                                    <CheckCircle2 size={16} className="text-green-500" />
                                    Perbandingan periode
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="card p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        Export Laporan
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button
                            onClick={generatePDFReport}
                            disabled={isGenerating}
                            className="btn btn-primary flex items-center justify-center gap-2 py-4"
                        >
                            {isGenerating ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    Generating PDF...
                                </>
                            ) : (
                                <>
                                    <Download size={20} />
                                    Download PDF
                                </>
                            )}
                        </button>

                        <button
                            onClick={exportToExcel}
                            className="btn btn-secondary flex items-center justify-center gap-2 py-4"
                        >
                            <Download size={20} />
                            Download Excel
                        </button>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
