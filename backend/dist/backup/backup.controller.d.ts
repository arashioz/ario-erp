import { BackupService } from './backup.service';
export declare class BackupController {
    private readonly backupService;
    constructor(backupService: BackupService);
    exportAll(): Promise<{
        version: number;
        app: string;
        exportedAt: string;
        totalDocs: number;
        collections: Record<string, unknown[]>;
    }>;
    importAll(body: {
        password?: string;
        mode?: 'replace' | 'merge';
        version?: number;
        collections?: Record<string, unknown[]>;
        exportedAt?: string;
        app?: string;
    }): Promise<{
        success: boolean;
        mode: string;
        importedAt: string;
        summary: Record<string, number>;
        total: number;
    }>;
}
