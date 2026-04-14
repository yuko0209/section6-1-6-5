import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as admin from 'firebase-admin';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
  constructor(private prisma: PrismaService) {}

  async getProfile() {
    return this.prisma.profile.findFirst();
  }

  async updateProfile(dto: UpdateProfileDto) {
    return this.prisma.profile.update({
      where: { id: 1 },
      data: {
        name: dto.name,
        title: dto.title,
        bio: dto.bio,
        imageUrl: dto.imageUrl, // ← 追加！
      },
    });
  }

  async uploadImage(file: Express.Multer.File) {
    const bucket = admin.storage().bucket();

    const fileName = `profile/${Date.now()}-${file.originalname}`;
    const fileUpload = bucket.file(fileName);

    // Firebase Storage に保存
    await fileUpload.save(file.buffer, {
      metadata: { contentType: file.mimetype },
    });

    // 公開URLを取得
    const [url] = await fileUpload.getSignedUrl({
      action: 'read',
      expires: '03-01-2030',
    });

    // DB 更新
    await this.prisma.profile.update({
      where: { id: 1 },
      data: { imageUrl: url },
    });

    return { imageUrl: url };
  }
}
