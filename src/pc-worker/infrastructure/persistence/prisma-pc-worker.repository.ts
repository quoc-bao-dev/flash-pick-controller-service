import { Injectable } from '@nestjs/common';
import { 
  InjectPrisma 
} from '../../../infrastructure/database/inject-prisma.decorator';
import { PrismaService } from '../../../infrastructure/database/prisma.service';
import { 
  IPcWorkerRepository 
} from '../../domain/pc-worker.repository.interface';
import { PcWorker } from '../../domain/pc-worker.entity';
import { WorkerStatus } from '../../domain/worker-status.enum';

@Injectable()
export class PrismaPcWorkerRepository implements IPcWorkerRepository {
  constructor(@InjectPrisma() private readonly prisma: PrismaService) {}

  private mapToDomain(record: any): PcWorker {
    return PcWorker.create(record.id, {
      name: record.name,
      ip: record.ip,
      port: record.port,
      status: record.status as WorkerStatus,
      version: record.version || undefined,
    });
  }

  async findById(id: string): Promise<PcWorker | null> {
    const record = await this.prisma.pcWorker.findUnique({ where: { id } });
    if (!record) return null;
    return this.mapToDomain(record);
  }

  async findByName(name: string): Promise<PcWorker | null> {
    const record = await this.prisma.pcWorker.findUnique({ where: { name } });
    if (!record) return null;
    return this.mapToDomain(record);
  }

  async findAll(query?: { page?: number; limit?: number; search?: string }): Promise<{ data: PcWorker[]; total: number }> {
    const { page = 1, limit = 20, search } = query || {};
    const skip = (page - 1) * limit;

    const where = search 
      ? { name: { contains: search, mode: 'insensitive' as any } }
      : {};

    const [records, total] = await Promise.all([
      this.prisma.pcWorker.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.pcWorker.count({ where }),
    ]);

    return {
      data: records.map(r => this.mapToDomain(r)),
      total,
    };
  }

  async save(worker: PcWorker): Promise<void> {
    // When creating a new worker, we don't have an ID (Prisma will generate it)
    if (!worker.id) {
       const record = await this.prisma.pcWorker.create({
         data: {
           name: worker.name,
           ip: worker.ip,
           port: worker.port,
           status: worker.status,
           version: worker.version,
         }
       });
       // Update the worker ID after save if needed
       // (worker as any)._id = record.id; 
    } else {
       await this.update(worker);
    }
  }

  async update(worker: PcWorker): Promise<void> {
    await this.prisma.pcWorker.update({
      where: { id: worker.id },
      data: {
        name: worker.name,
        ip: worker.ip,
        port: worker.port,
        status: worker.status,
        version: worker.version,
      }
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.pcWorker.delete({ where: { id } });
  }
}
