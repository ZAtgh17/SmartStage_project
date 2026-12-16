import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StagesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.stage.findMany({ orderBy: { id: 'asc' } });
  }

  async findOne(id: number) {
    const stage = await this.prisma.stage.findUnique({ where: { id } });
    if (!stage) {
      throw new NotFoundException(`Stage ${id} introuvable`);
    }
    return stage;
  }

  findByVille(ville: string) {
    return this.prisma.stage.findMany({ where: { ville }, orderBy: { id: 'asc' } });
  }

  create(data: {
    titre: string;
    entreprise: string;
    ville: string;
    domaine: string;
    duree: string;
    description: string;
  }) {
    return this.prisma.stage.create({ data });
  }

  async update(id: number, data: Partial<{
    titre: string;
    entreprise: string;
    ville: string;
    domaine: string;
    duree: string;
    description: string;
  }>) {
    await this.findOne(id);
    return this.prisma.stage.update({ where: { id }, data });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.stage.delete({ where: { id } });
  }
}