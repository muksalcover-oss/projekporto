'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthProvider';

export default function DashboardRedirect() {
    const { profile, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!profile) {
                router.push('/login');
            } else if (profile.role === 'umkm') {
                router.push('/dashboard/umkm');
            } else if (profile.role === 'pejabat') {
                router.push('/dashboard/pejabat');
            }
        }
    }, [profile, loading, router]);

    return (
        <div className="min-h-screen flex items-center justify-center animated-gradient">
            <div className="text-white text-center">
                <div className="spinner h-12 w-12 border-4 border-white border-t-transparent rounded-full mx-auto mb-4"></div>
                <p>Loading...</p>
            </div>
        </div>
    );
}
