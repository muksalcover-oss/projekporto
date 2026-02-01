import { supabase } from '@/lib/supabase/client';
import { v4 as uuidv4 } from 'uuid';

export interface UploadResult {
    path: string;
    error: Error | null;
}

export const uploadFileToStorage = async (
    file: File,
    userId: string,
    bucketName: string = 'datasets'
): Promise<UploadResult> => {
    try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${userId}/${uuidv4()}.${fileExt}`;
        const filePath = fileName;

        const { error: uploadError } = await supabase.storage
            .from(bucketName)
            .upload(filePath, file);

        if (uploadError) {
            throw uploadError;
        }

        return { path: filePath, error: null };
    } catch (error: any) {
        console.error('Error uploading file:', error);
        return { path: '', error };
    }
};

export const saveDatasetRecord = async (
    userId: string,
    name: string,
    type: 'sales' | 'demographic' | 'flood_impact',
    filePath: string,
    metadata: any
) => {
    try {
        const { data, error } = await supabase
            .from('datasets')
            .insert({
                user_id: userId,
                name,
                type,
                file_path: filePath,
                metadata,
            })
            .select()
            .single();

        if (error) throw error;
        return { data, error: null };
    } catch (error: any) {
        console.error('Error saving dataset record:', error);
        return { data: null, error };
    }
};
