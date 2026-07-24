import { Connection } from 'mongoose';
export declare class BackupService {
    private readonly connection;
    constructor(connection: Connection);
    private assertPassword;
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
    }): Promise<{
        success: boolean;
        mode: string;
        importedAt: string;
        summary: Record<string, number>;
        total: number;
    }>;
}
