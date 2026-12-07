
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Stage } from '@prisma/client';

@Injectable()
export class ApplicationsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: any) {
    return this.prisma.application.create({
      data: {
        userId,
        roleTitle: data.roleTitle,
        companyId: data.companyId || undefined,
        location: data.location,
        source: data.source,
        url: data.url,
        salaryNote: data.salaryNote,
        jdText: data.jdText,
        skills: data.skills || [],
        stage: data.stage || Stage.SAVED,
      },
      include: { company: true },
    });
  }

  async findAll(userId: string) {
    return this.prisma.application.findMany({
      where: { userId },
      include: {
        company: true,
        tasks: true,
        notes: true,
      },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async findOne(userId: string, id: string) {
    const application = await this.prisma.application.findFirst({
      where: { id, userId },
      include: {
        company: true,
        tasks: true,
        docs: true,
        notes: true,
      },
    });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    return application;
  }

  async update(userId: string, id: string, data: any) {
    await this.findOne(userId, id);

    return this.prisma.application.update({
      where: { id },
      data,
      include: { company: true },
    });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);

    await this.prisma.application.delete({
      where: { id },
    });

    return { message: 'Application deleted successfully' };
  }
}
