import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject, HttpStatus } from '@nestjs/common';
import { GetPcWorkerQuery } from './get-pc-worker.query';
import { 
  PC_WORKER_REPOSITORY, 
  IPcWorkerRepository 
} from '../../domain/pc-worker.repository.interface';
import { PcWorkerResponseDto } from '../dtos/pc-worker.response.dto';
import { AppException } from '../../../shared/exceptions/app.exception';

@QueryHandler(GetPcWorkerQuery)
export class GetPcWorkerHandler implements IQueryHandler<GetPcWorkerQuery> {
  constructor(
    @Inject(PC_WORKER_REPOSITORY)
    private readonly repository: IPcWorkerRepository,
  ) {}

  async execute(query: GetPcWorkerQuery): Promise<PcWorkerResponseDto> {
    const worker = await this.repository.findById(query.id);

    if (!worker) {
      throw new AppException({
        code: 'PC_WORKER_NOT_FOUND',
        message: `Worker with id ${query.id} not found`,
        statusCode: HttpStatus.NOT_FOUND,
      });
    }

    return {
      id: worker.id,
      name: worker.name,
      ip: worker.ip,
      port: worker.port,
      status: worker.status,
      version: worker.version,
      createdAt: (worker as any).createdAt, // We need to handle timestamps in mapping
      updatedAt: (worker as any).updatedAt,
    };
  }
}
