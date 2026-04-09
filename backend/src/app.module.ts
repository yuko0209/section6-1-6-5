import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { ProfileModule } from './profile/profile.module';
import { InquiryModule } from './inquiry/inquiry.module';
import { WorksModule } from './works/works.module';

@Module({
  imports: [PrismaModule, ProfileModule, InquiryModule, WorksModule],
})
export class AppModule {}
