'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import StatCard from '@/components/ui/StatCard';
import Button from '@/components/ui/Button';
import LineChart from '@/components/charts/LineChart';
import BarChart from '@/components/charts/BarChart';
import PieChart from '@/components/charts/PieChart';
import DataTable from '@/components/tables/DataTable';
import { supabase } from '@/lib/supabase/client';
import { generatePDF } from '@/lib/export/pdfExport';
import {
    TrendingUp,
    DollarSign,
    ShoppingCart,
    Download,
    Calendar,
    ArrowLeft
} from 'lucide-react';

export default function AnalysisPage() {
    const params = useParams();
    const router = useRouter();
    const { id } = params;

    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<any>(null);
    const [summary, setSummary] = useState<any>(null);
    const [isExporting, setIsExporting] = useState(false);

    useEffect(() => {
        // Simulate fetching data
        const fetchData = async () => {
            setLoading(true);

            // If demo mode
            if (id === 'demo-id') {
                const mockData = generateMockData();
                setData(mockData);
                calculateSummary(mockData);
                setLoading(false);
                return;
            }

            // Real fetch implementation (placeholder)
            try {
                const { data: dataset, error } = await supabase
                    .from('datasets')
                    .select('*')
                    .eq('id', id)
                    .single();

                if (dataset) {
                    // In real app we would fetch the JSON file content from Storage
                    // For now, let's use mock data to demonstrate visualization
                    const mockData = generateMockData();
                    setData(mockData);
                    calculateSummary(mockData);
                }
            } catch (error) {
                console.error("Error fetching data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const generateMockData = () => {
        // Generate 30 days of sales data
        const days = 30;
        const data = [];
        const products = ['Kopi Susu', 'Roti Bakar', 'Nasi Goreng', 'Es Teh', 'Mie Goreng'];
        const categories = ['Minuman', 'Makanan', 'Makanan', 'Minuman', 'Makanan'];

        for (let i = 0; i < days; i++) {
            const date = new Date();
            date.setDate(date.getDate() - (days - i));
            const dateStr = date.toISOString().split('T')[0];

            // Generate 5-10 transactions per day
            const dailyTx = Math.floor(Math.random() * 5) + 5;

            for (let j = 0; j < dailyTx; j++) {
                const prodIdx = Math.floor(Math.random() * products.length);
                data.push({
                    date: dateStr,
                    product: products[prodIdx],
                    category: categories[prodIdx],
                    amount: Math.floor(Math.random() * 50000) + 10000,
                    quantity: Math.floor(Math.random() * 3) + 1,
                });
            }
        }
        return data;
    };

    const calculateSummary = (rawData: any[]) => {
        // 1. Total Revenue
        const totalRevenue = rawData.reduce((sum, item) => sum + item.amount, 0);

        // 2. Daily Trend
        const dailyTrendMap = new Map();
        rawData.forEach(item => {
            const current = dailyTrendMap.get(item.date) || 0;
            dailyTrendMap.set(item.date, current + item.amount);
        });

        const dailyTrend = Array.from(dailyTrendMap.entries()).map(([date, amount]) => ({
            date: new Date(date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }),
            amount
        })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

        // 3. Product Performance
        const productMap = new Map();
        rawData.forEach(item => {
            const current = productMap.get(item.product) || 0;
            productMap.set(item.product, current + item.amount);
        });
        const productPerformance = Array.from(productMap.entries()).map(([name, value]) => ({
            name, value
        })).sort((a, b) => b.value - a.value);

        // 4. Category Distribution
        const categoryMap = new Map();
        rawData.forEach(item => {
            const current = categoryMap.get(item.category) || 0;
            categoryMap.set(item.category, current + item.amount);
        });
        const categoryDist = Array.from(categoryMap.entries()).map(([name, value]) => ({
            name, value
        }));

        setSummary({
            totalRevenue,
            transactionCount: rawData.length,
            averageTx: totalRevenue / rawData.length,
            dailyTrend,
            productPerformance,
            categoryDist,
        });
    };

    const handleExportPDF = async () => {
        try {
            setIsExporting(true);
            // Wait for re-render if needed
            await new Promise(resolve => setTimeout(resolve, 100));
            await generatePDF('analysis-content', `laporan-umkm-${id}.pdf`);
        } catch (error) {
            alert('Gagal membuat PDF. Silakan coba lagi.');
        } finally {
            setIsExporting(false);
        }
    };

    if (loading) {
        return (
            <DashboardLayout>
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="text-center">
                        <div className="spinner h-12 w-12 border-4 border-purple-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                        <p className="text-gray-500">Menganalisis data...</p>
                    </div>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div id="analysis-content" className="space-y-6 max-w-7xl mx-auto p-4 bg-background">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <Button
                            variant="outline"
                            size="sm"
                            className="mb-2"
                            onClick={() => router.push('/dashboard/umkm')}
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" /> Kembali
                        </Button>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Analisis Penjualan
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            Laporan performa bisnis periode 30 hari terakhir
                        </p>
                    </div>

                    <div className="flex gap-2" data-html2canvas-ignore>
                        <Button variant="outline">
                            <Calendar className="w-4 h-4 mr-2" />
                            Filter Tanggal
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleExportPDF}
                            isLoading={isExporting}
                        >
                            <Download className="w-4 h-4 mr-2" />
                            Export PDF
                        </Button>
                    </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard
                        title="Total Pendapatan"
                        value={new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(summary.totalRevenue)}
                        icon={DollarSign}
                        change={12.5}
                        changeLabel="vs bulan lalu"
                        iconColor="text-green-600"
                    />
                    <StatCard
                        title="Total Transaksi"
                        value={summary.transactionCount}
                        icon={ShoppingCart}
                        change={8.2}
                        iconColor="text-purple-600"
                    />
                    <StatCard
                        title="Rata-rata Transaksi"
                        value={new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(summary.averageTx)}
                        icon={TrendingUp}
                        change={-2.4}
                        iconColor="text-blue-600"
                    />
                </div>

                {/* Main Chart: Revenue Trend */}
                <Card variant="glass" className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                        Tren Pendapatan Harian
                    </h3>
                    <LineChart
                        data={summary.dailyTrend}
                        xAxisKey="date"
                        lines={[
                            { key: 'amount', color: '#667eea', name: 'Pendapatan' }
                        ]}
                        height={350}
                    />
                </Card>

                {/* Secondary Charts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card variant="glass" className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                            Produk Terlaris
                        </h3>
                        <BarChart
                            data={summary.productPerformance}
                            xAxisKey="name"
                            bars={[
                                { key: 'value', color: '#4facfe', name: 'Total Penjualan' }
                            ]}
                            layout="horizontal"
                        />
                    </Card>

                    <Card variant="glass" className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                            Distribusi Kategori
                        </h3>
                        <PieChart
                            data={summary.categoryDist}
                            dataKey="value"
                            nameKey="name"
                        />
                    </Card>
                </div>

                {/* Recent Transactions Table */}
                <Card variant="glass" className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                        Transaksi Terakhir
                    </h3>
                    <DataTable
                        columns={[
                            { key: 'date', label: 'TANGGAL' },
                            { key: 'product', label: 'PRODUK' },
                            { key: 'category', label: 'KATEGORI' },
                            { key: 'amount', label: 'JUMLAH', format: (v) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(v) },
                        ]}
                        data={data.slice(0, 10)}
                        className="glass"
                    />
                </Card>
            </div>
        </DashboardLayout>
    );
}
