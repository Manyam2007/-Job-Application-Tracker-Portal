import { ApplicationsService } from './applications.service';
export declare class ApplicationsController {
    private readonly applicationsService;
    constructor(applicationsService: ApplicationsService);
    create(req: any, body: any): Promise<{
        company: {
            id: string;
            location: string | null;
            notes: string | null;
            name: string;
            website: string | null;
        } | null;
    } & {
        id: string;
        roleTitle: string;
        location: string | null;
        source: string | null;
        url: string | null;
        salaryNote: string | null;
        stage: import("@prisma/client").$Enums.Stage;
        statusNote: string | null;
        jdText: string | null;
        skills: string[];
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        companyId: string | null;
    }>;
    findAll(req: any): Promise<({
        company: {
            id: string;
            location: string | null;
            notes: string | null;
            name: string;
            website: string | null;
        } | null;
        tasks: {
            id: string;
            createdAt: Date;
            applicationId: string;
            title: string;
            dueAt: Date;
            done: boolean;
        }[];
        notes: {
            id: string;
            createdAt: Date;
            applicationId: string;
            content: string;
        }[];
    } & {
        id: string;
        roleTitle: string;
        location: string | null;
        source: string | null;
        url: string | null;
        salaryNote: string | null;
        stage: import("@prisma/client").$Enums.Stage;
        statusNote: string | null;
        jdText: string | null;
        skills: string[];
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        companyId: string | null;
    })[]>;
    findOne(req: any, id: string): Promise<{
        company: {
            id: string;
            location: string | null;
            notes: string | null;
            name: string;
            website: string | null;
        } | null;
        tasks: {
            id: string;
            createdAt: Date;
            applicationId: string;
            title: string;
            dueAt: Date;
            done: boolean;
        }[];
        docs: {
            id: string;
            url: string;
            applicationId: string;
            kind: string;
            filename: string;
        }[];
        notes: {
            id: string;
            createdAt: Date;
            applicationId: string;
            content: string;
        }[];
    } & {
        id: string;
        roleTitle: string;
        location: string | null;
        source: string | null;
        url: string | null;
        salaryNote: string | null;
        stage: import("@prisma/client").$Enums.Stage;
        statusNote: string | null;
        jdText: string | null;
        skills: string[];
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        companyId: string | null;
    }>;
    update(req: any, id: string, body: any): Promise<{
        company: {
            id: string;
            location: string | null;
            notes: string | null;
            name: string;
            website: string | null;
        } | null;
    } & {
        id: string;
        roleTitle: string;
        location: string | null;
        source: string | null;
        url: string | null;
        salaryNote: string | null;
        stage: import("@prisma/client").$Enums.Stage;
        statusNote: string | null;
        jdText: string | null;
        skills: string[];
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        companyId: string | null;
    }>;
    remove(req: any, id: string): Promise<{
        message: string;
    }>;
}
