import { RemindersService } from './reminders.service';
export declare class RemindersController {
    private readonly remindersService;
    constructor(remindersService: RemindersService);
    dashboard(days?: string): Promise<{
        daysAhead: number;
        overdueCount: number;
        todayCount: number;
        total: number;
        items: {
            id: string;
            source: string;
            title: string;
            body: string;
            remindAt: Date | string;
            overdue: boolean;
            href: string;
            phone?: string;
            canMarkPaid?: boolean;
        }[];
    }>;
    list(includeDone?: string): Promise<(import("mongoose").Document<unknown, {}, import("./reminder.schema").ReminderDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./reminder.schema").Reminder & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    create(body: {
        title: string;
        body?: string;
        remindAt: string;
        customerId?: string;
        customerName?: string;
        customerPhone?: string;
        kind?: string;
    }): Promise<import("mongoose").Document<unknown, {}, import("./reminder.schema").ReminderDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./reminder.schema").Reminder & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, body: Partial<{
        title: string;
        body: string;
        remindAt: string;
        done: boolean;
        kind: string;
    }>): Promise<import("mongoose").Document<unknown, {}, import("./reminder.schema").ReminderDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./reminder.schema").Reminder & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<{
        success: boolean;
    }>;
}
