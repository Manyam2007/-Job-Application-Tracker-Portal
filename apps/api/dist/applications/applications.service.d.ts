import { PrismaService } from '../prisma/prisma.service';
export declare class ApplicationsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, data: any): Promise<{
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
    findAll(userId: string): Promise<({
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
    findOne(userId: string, id: string): Promise<{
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
    update(userId: string, id: string, data: any): Promise<{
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
    remove(userId: string, id: string): Promise<{
        message: string;
    }>;
}
