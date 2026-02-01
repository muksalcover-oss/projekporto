'use client';

import { useCallback, useState } from 'react';
import { useDropzone, FileRejection } from 'react-dropzone';
import { Upload, File, X, AlertCircle, CheckCircle2 } from 'lucide-react';
import Button from '@/components/ui/Button';

interface FileUploaderProps {
    onFileSelect: (file: File) => void;
    accept?: Record<string, string[]>;
    maxSize?: number; // in bytes
    isLoading?: boolean;
}

export default function FileUploader({
    onFileSelect,
    accept = {
        'text/csv': ['.csv'],
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
        'application/vnd.ms-excel': ['.xls'],
    },
    maxSize = 5 * 1024 * 1024, // 5MB default
    isLoading = false,
}: FileUploaderProps) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);

    const onDrop = useCallback(
        (acceptedFiles: File[], fileRejections: FileRejection[]) => {
            setError(null);

            if (fileRejections.length > 0) {
                const rejection = fileRejections[0];
                if (rejection.errors[0].code === 'file-too-large') {
                    setError(`Ukuran file terlalu besar. Maksimal ${maxSize / 1024 / 1024}MB.`);
                } else {
                    setError('Format file tidak didukung.');
                }
                return;
            }

            if (acceptedFiles.length > 0) {
                const file = acceptedFiles[0];
                setSelectedFile(file);
                onFileSelect(file);
            }
        },
        [maxSize, onFileSelect]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept,
        maxSize,
        multiple: false,
        disabled: isLoading,
    });

    const removeFile = (e: React.MouseEvent) => {
        e.stopPropagation();
        setSelectedFile(null);
        setError(null);
    };

    return (
        <div className="w-full">
            <div
                {...getRootProps()}
                className={`relative border-2 border-dashed rounded-xl p-8 transition-smooth cursor-pointer text-center ${isDragActive
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                        : 'border-gray-300 dark:border-gray-600 hover:border-purple-400 dark:hover:border-purple-500/50 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                    } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''} ${selectedFile ? 'bg-purple-50/50 dark:bg-purple-900/10 border-purple-200 dark:border-purple-800' : ''
                    }`}
            >
                <input {...getInputProps()} />

                {selectedFile ? (
                    <div className="flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center mb-3 text-purple-600 dark:text-purple-400">
                            <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                            File Siap Diproses
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 font-mono bg-white dark:bg-gray-800 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700">
                            {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                        </p>
                        <div className="flex gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={removeFile}
                                disabled={isLoading}
                                className="z-10"
                            >
                                Ganti File
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center">
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-3 transition-colors ${isDragActive ? 'bg-purple-200 text-purple-700' : 'bg-gray-100 text-gray-400 dark:bg-gray-800'
                            }`}>
                            <Upload className="w-7 h-7" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            {isDragActive ? 'Lepaskan file di sini' : 'Upload CSV atau Excel'}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto mb-4">
                            Drag & drop file Anda di sini, atau klik untuk memilih file dari komputer
                        </p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wide font-medium">
                            CSV, XLSX, XLS (Max 5MB)
                        </p>
                    </div>
                )}
            </div>

            {error && (
                <div className="flex items-center gap-2 mt-3 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-100 dark:border-red-800">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="text-sm font-medium">{error}</p>
                </div>
            )}
        </div>
    );
}
