import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { PrismaService } from './prisma.service.js';
import { CreateShipmentDto, UpdateShipmentDto } from './shipment.dto.js';

@Injectable()
export class ShipmentsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateShipmentDto) {
    // Temporary: use the logged-in user after adding login
    const admin = await this.prisma.user.findUniqueOrThrow({
      where: { email: 'admin@example.com' },
    });

    return this.prisma.shipment.create({
      data: {
        ...dto,
        tracking_number: `SHP-${randomUUID().slice(0, 8).toUpperCase()}`,
        created_by: admin.id,
        histories: {
          create: { status: 'BOOKED', location: dto.origin, updated_by: admin.id },
        },
      },
    });
  }

  findAll() {
    return this.prisma.shipment.findMany({ orderBy: { created_at: 'desc' } });
  }

  async findOne(id: number) {
    const shipment = await this.prisma.shipment.findUnique({
      where: { id },
      include: { histories: { orderBy: { created_at: 'asc' } } },
    });
    if (!shipment) throw new NotFoundException('Shipment not found');
    return shipment;
  }

  async update(id: number, dto: UpdateShipmentDto) {
    await this.findOne(id);
    return this.prisma.shipment.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.shipment.delete({ where: { id } });
  }
}