import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateInquiryDto } from './dto/create-inquiry.dto';

@Injectable()
export class InquiryService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateInquiryDto) {
    return this.prisma.inquiry.create({
      data: {
        name: data.name,
        email: data.email,
        message: data.message,
      },
    });
  }
}
