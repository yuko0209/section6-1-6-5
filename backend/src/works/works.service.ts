import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWorkDto } from './dto/create-work.dto';
import { UpdateWorkDto } from './dto/update-work.dto';
import { Work } from '@prisma/client';

@Injectable()
export class WorksService {
  constructor(private prisma: PrismaService) {}

  create(createWorkDto: CreateWorkDto): Promise<Work> {
    return this.prisma.work.create({
      data: createWorkDto,
    });
  }

  findAll(): Promise<Work[]> {
    return this.prisma.work.findMany();
  }

  findOne(id: number): Promise<Work | null> {
    return this.prisma.work.findUnique({
      where: { id },
    });
  }

  update(id: number, updateWorkDto: UpdateWorkDto): Promise<Work> {
    return this.prisma.work.update({
      where: { id },
      data: updateWorkDto,
    });
  }

  remove(id: number): Promise<Work> {
    return this.prisma.work.delete({
      where: { id },
    });
  }
}
