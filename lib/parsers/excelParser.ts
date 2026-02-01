import * as XLSX from 'xlsx';

export interface ExcelParseResult<T = any> {
    data: T[];
    sheetName: string;
}

export const parseExcel = <T = any>(file: File): Promise<ExcelParseResult<T>> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                const data = e.target?.result;
                const workbook = XLSX.read(data, { type: 'binary' });

                // Grab the first sheet
                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];

                // Convert to JSON
                const jsonData = XLSX.utils.sheet_to_json(worksheet, {
                    raw: false, // Parse dates as strings initially to avoid confusion
                    defval: null,
                }) as T[];

                // Normalize keys similar to CSV parser
                const normalizedData = jsonData.map((row: any) => {
                    const newRow: any = {};
                    Object.keys(row).forEach((key) => {
                        const newKey = key.trim().toLowerCase().replace(/\s+/g, '_');
                        // Try to convert numbers strings to actual numbers
                        let value = row[key];
                        if (typeof value === 'string' && !isNaN(Number(value)) && value.trim() !== '') {
                            // Check if it looks like a number but isn't a date string/phone number/etc potentially
                            // For simplicity, let's keep it robust: simplistic conversion or keep raw
                            // Let's try basic conversion for 'amount', 'revenue', 'quantity' fields
                            if (['amount', 'revenue', 'quantity', 'price', 'total'].includes(newKey) || newKey.includes('amount')) {
                                value = Number(value);
                            }
                        }
                        newRow[newKey] = value;
                    });
                    return newRow;
                });

                resolve({
                    data: normalizedData,
                    sheetName,
                });
            } catch (error) {
                reject(error);
            }
        };

        reader.onerror = (error) => reject(error);
        reader.readAsBinaryString(file);
    });
};
