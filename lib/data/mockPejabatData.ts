// Mock data for Pejabat dashboard demo

export interface UMKMBusiness {
    id: string;
    name: string;
    owner: string;
    sector: 'Makanan' | 'Minuman' | 'Fashion' | 'Kerajinan' | 'Jasa' | 'Teknologi';
    revenue: number;
    employees: number;
    status: 'active' | 'inactive';
    registeredDate: string;
    location: string;
}

export interface DemographicData {
    population: number;
    employmentRate: number;
    avgIncome: number;
    educationStats: {
        sd: number;
        smp: number;
        sma: number;
        diploma: number;
        sarjana: number;
    };
    ageDistribution: {
        '0-14': number;
        '15-24': number;
        '25-54': number;
        '55-64': number;
        '65+': number;
    };
}

export const mockUMKMList: UMKMBusiness[] = [
    {
        id: 'umkm-001',
        name: 'Warung Sedap Malam',
        owner: 'Ibu Siti',
        sector: 'Makanan',
        revenue: 45000000,
        employees: 5,
        status: 'active',
        registeredDate: '2024-01-15',
        location: 'Kelurahan Mawar'
    },
    {
        id: 'umkm-002',
        name: 'Kopi Kenangan Kita',
        owner: 'Bapak Andi',
        sector: 'Minuman',
        revenue: 62000000,
        employees: 8,
        status: 'active',
        registeredDate: '2024-02-20',
        location: 'Kelurahan Melati'
    },
    {
        id: 'umkm-003',
        name: 'Fashion Cantik',
        owner: 'Ibu Rina',
        sector: 'Fashion',
        revenue: 38000000,
        employees: 4,
        status: 'active',
        registeredDate: '2024-03-10',
        location: 'Kelurahan Mawar'
    },
    {
        id: 'umkm-004',
        name: 'Kerajinan Nusantara',
        owner: 'Bapak Budi',
        sector: 'Kerajinan',
        revenue: 28000000,
        employees: 6,
        status: 'active',
        registeredDate: '2024-01-25',
        location: 'Kelurahan Anggrek'
    },
    {
        id: 'umkm-005',
        name: 'Jasa Cuci Motor Bersih',
        owner: 'Bapak Joko',
        sector: 'Jasa',
        revenue: 15000000,
        employees: 3,
        status: 'active',
        registeredDate: '2024-04-05',
        location: 'Kelurahan Melati'
    },
    {
        id: 'umkm-006',
        name: 'Bakso Malang Pak Hasan',
        owner: 'Bapak Hasan',
        sector: 'Makanan',
        revenue: 52000000,
        employees: 7,
        status: 'active',
        registeredDate: '2024-02-15',
        location: 'Kelurahan Mawar'
    },
    {
        id: 'umkm-007',
        name: 'Es Teh Thailand',
        owner: 'Ibu Dewi',
        sector: 'Minuman',
        revenue: 23000000,
        employees: 4,
        status: 'active',
        registeredDate: '2024-03-20',
        location: 'Kelurahan Anggrek'
    },
    {
        id: 'umkm-008',
        name: 'Batik Modern',
        owner: 'Ibu Sri',
        sector: 'Fashion',
        revenue: 41000000,
        employees: 5,
        status: 'active',
        registeredDate: '2024-01-30',
        location: 'Kelurahan Melati'
    },
    {
        id: 'umkm-009',
        name: 'Furniture Jati',
        owner: 'Bapak Sutrisno',
        sector: 'Kerajinan',
        revenue: 75000000,
        employees: 12,
        status: 'active',
        registeredDate: '2023-12-10',
        location: 'Kelurahan Mawar'
    },
    {
        id: 'umkm-010',
        name: 'Laundry Express',
        owner: 'Ibu Maya',
        sector: 'Jasa',
        revenue: 31000000,
        employees: 6,
        status: 'active',
        registeredDate: '2024-02-28',
        location: 'Kelurahan Anggrek'
    },
    {
        id: 'umkm-011',
        name: 'Ayam Geprek Bensu',
        owner: 'Bapak Deni',
        sector: 'Makanan',
        revenue: 58000000,
        employees: 9,
        status: 'active',
        registeredDate: '2024-01-15',
        location: 'Kelurahan Melati'
    },
    {
        id: 'umkm-012',
        name: 'Jus Buah Segar',
        owner: 'Ibu Linda',
        sector: 'Minuman',
        revenue: 19000000,
        employees: 3,
        status: 'active',
        registeredDate: '2024-04-01',
        location: 'Kelurahan Mawar'
    },
    {
        id: 'umkm-013',
        name: 'Digital Print Center',
        owner: 'Bapak Rudi',
        sector: 'Teknologi',
        revenue: 48000000,
        employees: 5,
        status: 'active',
        registeredDate: '2024-02-10',
        location: 'Kelurahan Anggrek'
    },
    {
        id: 'umkm-014',
        name: 'Salon Cantik Jelita',
        owner: 'Ibu Putri',
        sector: 'Jasa',
        revenue: 34000000,
        employees: 7,
        status: 'active',
        registeredDate: '2024-03-05',
        location: 'Kelurahan Melati'
    },
    {
        id: 'umkm-015',
        name: 'Catering Mama',
        owner: 'Ibu Ani',
        sector: 'Makanan',
        revenue: 67000000,
        employees: 10,
        status: 'active',
        registeredDate: '2024-01-20',
        location: 'Kelurahan Mawar'
    },
    {
        id: 'umkm-016',
        name: 'Toko Baju Anak',
        owner: 'Ibu Sari',
        sector: 'Fashion',
        revenue: 12000000,
        employees: 2,
        status: 'inactive',
        registeredDate: '2023-11-15',
        location: 'Kelurahan Anggrek'
    },
    {
        id: 'umkm-017',
        name: 'Web Development Studio',
        owner: 'Bapak Arif',
        sector: 'Teknologi',
        revenue: 89000000,
        employees: 8,
        status: 'active',
        registeredDate: '2024-01-05',
        location: 'Kelurahan Melati'
    },
    {
        id: 'umkm-018',
        name: 'Taman Kue Lezat',
        owner: 'Ibu Diana',
        sector: 'Makanan',
        revenue: 43000000,
        employees: 6,
        status: 'active',
        registeredDate: '2024-03-15',
        location: 'Kelurahan Mawar'
    }
];

export const mockDemographicData: DemographicData = {
    population: 45320,
    employmentRate: 68.5,
    avgIncome: 4500000,
    educationStats: {
        sd: 18,
        smp: 25,
        sma: 32,
        diploma: 12,
        sarjana: 13
    },
    ageDistribution: {
        '0-14': 22,
        '15-24': 18,
        '25-54': 42,
        '55-64': 12,
        '65+': 6
    }
};

// Revenue trend over 6 months (aggregate)
export const mockRevenueTimeline = [
    { month: 'Sep 2025', revenue: 580000000 },
    { month: 'Okt 2025', revenue: 625000000 },
    { month: 'Nov 2025', revenue: 598000000 },
    { month: 'Des 2025', revenue: 710000000 },
    { month: 'Jan 2026', revenue: 682000000 },
    { month: 'Feb 2026', revenue: 745000000 }
];

// Sector distribution
export const mockSectorDistribution = [
    { sector: 'Makanan', count: 6, revenue: 308000000 },
    { sector: 'Minuman', count: 4, revenue: 166000000 },
    { sector: 'Fashion', count: 3, revenue: 91000000 },
    { sector: 'Kerajinan', count: 2, revenue: 103000000 },
    { sector: 'Jasa', count: 4, revenue: 114000000 },
    { sector: 'Teknologi', count: 2, revenue: 137000000 }
];
