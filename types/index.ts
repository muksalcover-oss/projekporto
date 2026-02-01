export type UserRole = 'umkm' | 'pejabat';

export interface Profile {
    id: string;
    email: string;
    full_name: string;
    role: UserRole;
    created_at: string;
    updated_at: string;
}

export type DatasetType = 'sales' | 'demographic' | 'flood_impact';

export interface Dataset {
    id: string;
    user_id: string;
    name: string;
    type: DatasetType;
    file_path: string;
    metadata: {
        columns: string[];
        row_count: number;
        file_size: number;
        uploaded_at: string;
    };
    created_at: string;
    updated_at: string;
}

export interface AnalysisResult {
    id: string;
    dataset_id: string;
    user_id: string;
    analysis_type: string;
    results: any;
    created_at: string;
}

export interface SalesData {
    date: string;
    amount: number;
    product?: string;
    category?: string;
    quantity?: number;
    [key: string]: any;
}

export interface DemographicData {
    region?: string;
    population?: number;
    age_group?: string;
    economic_indicator?: number;
    [key: string]: any;
}

export interface FloodImpactData {
    business_name?: string;
    impact_level?: string;
    revenue_before?: number;
    revenue_after?: number;
    recovery_status?: string;
    [key: string]: any;
}

export interface ChartDataPoint {
    name: string;
    value: number;
    [key: string]: any;
}

export interface AnalysisMetrics {
    total_revenue?: number;
    average_transaction?: number;
    growth_rate?: number;
    transaction_count?: number;
    total_population?: number;
    economic_growth?: number;
    [key: string]: any;
}
