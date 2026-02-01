'use client';

import { ReactNode, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/components/auth/AuthProvider';
import {
    LayoutDashboard,
    Upload,
    BarChart3,
    Users,
    MapPin,
    LogOut,
    Menu,
    X,
    Moon,
    Sun,
} from 'lucide-react';
import Button from '@/components/ui/Button';

interface NavItem {
    name: string;
    href: string;
    icon: any;
    roles?: ('umkm' | 'pejabat')[];
}

const navigationItems: NavItem[] = [
    {
        name: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        name: 'Upload Data',
        href: '/dashboard/umkm/upload',
        icon: Upload,
        roles: ['umkm'],
    },
    {
        name: 'Analisis Saya',
        href: '/dashboard/umkm/analysis',
        icon: BarChart3,
        roles: ['umkm'],
    },
    {
        name: 'Data Demografi',
        href: '/dashboard/pejabat/demographics',
        icon: Users,
        roles: ['pejabat'],
    },
    {
        name: 'Overview UMKM',
        href: '/dashboard/pejabat/umkm-overview',
        icon: MapPin,
        roles: ['pejabat'],
    },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
    const { profile, signOut } = useAuth();
    const pathname = usePathname();
    const router = useRouter();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    const handleSignOut = async () => {
        await signOut();
        router.push('/login');
    };

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.documentElement.classList.toggle('dark');
    };

    const filteredNavigation = navigationItems.filter(
        (item) => !item.roles || (profile && item.roles.includes(profile.role))
    );

    return (
        <div className="min-h-screen bg-background">
            {/* Sidebar - Desktop */}
            <aside className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full lg:translate-x-0">
                <div className="h-full px-3 py-4 overflow-y-auto glass-strong">
                    {/* Logo */}
                    <Link href="/dashboard" className="flex items-center mb-5 px-3">
                        <div className="flex items-center">
                            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center text-white font-bold mr-3">
                                UA
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                    UMKM Analytics
                                </h2>
                                <p className="text-xs text-gray-600 dark:text-gray-400">
                                    {profile?.role === 'umkm' ? 'UMKM Dashboard' : 'Pejabat Dashboard'}
                                </p>
                            </div>
                        </div>
                    </Link>

                    {/* Navigation */}
                    <ul className="space-y-2 font-medium">
                        {filteredNavigation.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');

                            return (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className={`flex items-center p-3 rounded-lg transition-smooth group ${isActive
                                            ? 'gradient-primary text-white'
                                            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                                            }`}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span className="ml-3">{item.name}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* User Profile & Logout */}
                    <div className="absolute bottom-4 left-0 right-0 px-3">
                        <div className="glass rounded-lg p-3 mb-3">
                            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                                {profile?.full_name}
                            </p>
                            <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                                {profile?.email}
                            </p>
                        </div>
                        <Button
                            onClick={handleSignOut}
                            variant="outline"
                            size="sm"
                            fullWidth
                            className="flex items-center justify-center"
                        >
                            <LogOut className="w-4 h-4 mr-2" />
                            Logout
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Mobile Sidebar */}
            {sidebarOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    ></div>
                    <aside className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform lg:hidden">
                        <div className="h-full px-3 py-4 overflow-y-auto glass-strong">
                            {/* Mobile sidebar content - same as desktop */}
                            <div className="flex items-center justify-between mb-5 px-3">
                                <Link href="/dashboard" className="flex items-center">
                                    <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center text-white font-bold mr-3">
                                        UA
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                        UMKM Analytics
                                    </h2>
                                </Link>
                                <button onClick={() => setSidebarOpen(false)}>
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <ul className="space-y-2 font-medium">
                                {filteredNavigation.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = pathname === item.href;

                                    return (
                                        <li key={item.name}>
                                            <Link
                                                href={item.href}
                                                onClick={() => setSidebarOpen(false)}
                                                className={`flex items-center p-3 rounded-lg transition-smooth group ${isActive
                                                    ? 'gradient-primary text-white'
                                                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                                                    }`}
                                            >
                                                <Icon className="w-5 h-5" />
                                                <span className="ml-3">{item.name}</span>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>

                            <div className="absolute bottom-4 left-0 right-0 px-3">
                                <div className="glass rounded-lg p-3 mb-3">
                                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                                        {profile?.full_name}
                                    </p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                                        {profile?.email}
                                    </p>
                                </div>
                                <Button
                                    onClick={handleSignOut}
                                    variant="outline"
                                    size="sm"
                                    fullWidth
                                    className="flex items-center justify-center"
                                >
                                    <LogOut className="w-4 h-4 mr-2" />
                                    Logout
                                </Button>
                            </div>
                        </div>
                    </aside>
                </>
            )}

            {/* Main Content */}
            <div className="lg:ml-64">
                {/* Top Bar */}
                <header className="glass-strong border-b border-gray-200 dark:border-gray-700">
                    <div className="px-4 py-4 lg:px-6 flex items-center justify-between">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden text-gray-700 dark:text-gray-300"
                        >
                            <Menu className="w-6 h-6" />
                        </button>

                        <div className="hidden lg:block">
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                {profile?.role === 'umkm' ? 'Dashboard UMKM' : 'Dashboard Pejabat'}
                            </h1>
                        </div>

                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-smooth"
                        >
                            {darkMode ? (
                                <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                            ) : (
                                <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                            )}
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-4 lg:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
