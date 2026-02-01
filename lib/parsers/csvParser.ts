import Papa from 'papaparse';

export interface ParseResult<T = any> {
    data: T[];
    errors: Papa.ParseError[];
    meta: Papa.ParseMeta;
}

export const parseCSV = <T = any>(file: File): Promise<ParseResult<T>> => {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            dynamicTyping: true, // Automatically convert numbers and booleans
            transformHeader: (header) => {
                // Normalize headers to snake_case or specific format if needed
                return header.trim().toLowerCase().replace(/\s+/g, '_');
            },
            complete: (results: Papa.ParseResult<T>) => {
                resolve({
                    data: results.data,
                    errors: results.errors,
                    meta: results.meta,
                });
            },
            error: (error: Error) => {
                reject(error);
            },
        });
    });
};

export const validateSalesData = (data: any[]): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];
    const requiredColumns = ['date', 'amount']; // Minimal constraints

    if (data.length === 0) {
        return { valid: false, errors: ['File kosong atau tidak ada data.'] };
    }

    const sample = data[0];
    const missingColumns = requiredColumns.filter((col) => !Object.keys(sample).includes(col));

    if (missingColumns.length > 0) {
        errors.push(`Kolom wajib tidak ditemukan: ${missingColumns.join(', ')}`);
    }

    // Basic type validation for first few rows
    data.slice(0, 5).forEach((row, index) => {
        if (row.amount && typeof row.amount !== 'number') {
            errors.push(`Baris ${index + 1}: Kolom 'amount' harus berupa angka.`);
        }
        // Date validation could be added here
    });

    return {
        valid: errors.length === 0,
        errors,
    };
};
