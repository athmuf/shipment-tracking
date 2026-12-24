import { Module } from '@nestjs/common';
import { ShipmentsController } from './shipments.controller.js';
import { ShipmentsService } from './shipments.service.js';
import { PrismaService } from './prisma.service.js';

@Module({
  controllers: [ShipmentsController],
  providers: [ShipmentsService, PrismaService]
})
export class ShipmentsModule {}
