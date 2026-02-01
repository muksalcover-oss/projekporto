'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import { Building2 } from 'lucide-react';

export default function UMKMOverviewPage() {
    return (
        <DashboardLayout>
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Overview UMKM
                </h2>

                <Card variant="glass">
                    <div className="text-center py-12">
                        <Building2 className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            Fitur Segera Hadir
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Analisis data agregat UMKM akan segera tersedia
                        </p>
                    </div>
                </Card>
            </div>
        </DashboardLayout>
    );
}
