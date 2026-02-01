'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import Card from '@/components/ui/Card';
import { Users } from 'lucide-react';

export default function DemographicsPage() {
    return (
        <DashboardLayout>
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Data Demografi
                </h2>

                <Card variant="glass">
                    <div className="text-center py-12">
                        <Users className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                            Fitur Segera Hadir
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Upload dan analisis data demografi akan segera tersedia
                        </p>
                    </div>
                </Card>
            </div>
        </DashboardLayout>
    );
}
