'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import FileUploader from '@/components/upload/FileUploader';
import DataTable from '@/components/tables/DataTable';
import { parseCSV } from '@/lib/parsers/csvParser';
import { parseExcel } from '@/lib/parsers/excelParser';
import { Save, AlertTriangle, FileText } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { uploadFileToStorage, saveDatasetRecord } from '@/lib/storage/fileUpload';

export default function UploadPage() {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [parsedData, setParsedData] = useState<any[]>([]);
    const [columns, setColumns] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [datasetType, setDatasetType] = useState<'sales' | 'flood_impact'>('sales');

    const handleFileSelect = async (selectedFile: File) => {
        setFile(selectedFile);
        setIsLoading(true);
        setError(null);
        setParsedData([]);

        try {
            let data: any[] = [];

            if (selectedFile.name.endsWith('.csv')) {
                const result = await parseCSV(selectedFile);
                data = result.data;
            } else if (selectedFile.name.match(/\.(xlsx|xls)$/)) {
                const result = await parseExcel(selectedFile);
                data = result.data;
            } else {
                throw new Error('Format file tidak didukung');
            }

            if (data.length === 0) {
                throw new Error('File kosong atau tidak terbaca');
            }

            // Generate columns dynamically from the first row keys
            const firstRow = data[0];
            const cols = Object.keys(firstRow).map((key) => ({
                key,
                label: key.replace(/_/g, ' ').toUpperCase(),
                sortable: true,
            }));

            setColumns(cols);
            setParsedData(data);
        } catch (err: any) {
            setError(err.message || 'Gagal memproses file. Pastikan format benar.');
            setFile(null);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async () => {
        if (!file) return;

        // Check if Supabase is configured
        const isSupabaseConfigured = process.env.NEXT_PUBLIC_SUPABASE_URL &&
            process.env.NEXT_PUBLIC_SUPABASE_URL !== 'your-project-url-here';

        if (!isSupabaseConfigured) {
            // Mock success for portfolio demo mode
            setIsLoading(true);
            setTimeout(() => {
                setIsLoading(false);
                alert('Mode Demo: Data berhasil diproses (simulasi). Silakan konfigurasi Supabase untuk penyimpanan permanen.');
                // Redirect to analysis page with mock ID
                router.push('/dashboard/umkm/analysis/demo-id');
            }, 1500);
            return;
        }

        try {
            setIsLoading(true);

            // 1. Upload file to Storage
            // Ideally getting user ID from context, but for now we'll assume logged in
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error('User tidak ditemukan');

            const { path, error: uploadError } = await uploadFileToStorage(file, user.id);
            if (uploadError) throw new Error('Gagal upload file: ' + uploadError.message);

            // 2. Save metadata to Database
            const metadata = {
                columns: columns.map(c => c.key),
                row_count: parsedData.length,
                file_size: file.size,
                uploaded_at: new Date().toISOString(),
            };

            const { data: dataset, error: dbError } = await saveDatasetRecord(
                user.id,
                file.name,
                datasetType,
                path,
                metadata
            );

            if (dbError) throw new Error('Gagal menyimpan database record: ' + dbError.message);

            // 3. Redirect to analysis
            router.push(`/dashboard/umkm/analysis/${dataset.id}`);

        } catch (err: any) {
            setError(err.message || 'Terjadi kesalahan saat menyimpan data');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-6 max-w-5xl mx-auto">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Upload Data Baru
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            Mendukung format .CSV dan .XLSX
                        </p>
                    </div>
                </div>

                {/* Dataset Type Selection */}
                <Card variant="solid" className="bg-white dark:bg-gray-800">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                        Jenis Data
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div
                            onClick={() => setDatasetType('sales')}
                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${datasetType === 'sales'
                                ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20'
                                : 'border-gray-200 dark:border-gray-700 hover:border-purple-300'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-full ${datasetType === 'sales' ? 'bg-purple-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                    <FileText className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">Data Penjualan</h3>
                                    <p className="text-xs text-gray-500">Transaksi, revenue, produk terjual</p>
                                </div>
                            </div>
                        </div>

                        <div
                            onClick={() => setDatasetType('flood_impact')}
                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${datasetType === 'flood_impact'
                                ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                                : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-full ${datasetType === 'flood_impact' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                    <AlertTriangle className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">Data Dampak Banjir</h3>
                                    <p className="text-xs text-gray-500">Kerugian, durasi, status pemulihan</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Upload Area */}
                <Card variant="glass">
                    <FileUploader
                        onFileSelect={handleFileSelect}
                        isLoading={isLoading}
                    />
                </Card>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-lg border border-red-200 dark:border-red-800">
                        <p className="font-medium flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5" />
                            {error}
                        </p>
                    </div>
                )}

                {/* Data Preview */}
                {parsedData.length > 0 && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                Preview Data ({parsedData.length} baris)
                            </h3>
                            <Button onClick={handleSave} variant="primary">
                                <Save className="w-4 h-4 mr-2" />
                                Simpan Dataset
                            </Button>
                        </div>

                        <DataTable
                            columns={columns}
                            data={parsedData}
                            pageSize={5}
                            className="glass-strong"
                        />
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
