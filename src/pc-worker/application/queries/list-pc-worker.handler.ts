import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { ListPcWorkerQuery } from './list-pc-worker.query';
import { 
  PC_WORKER_REPOSITORY, 
  IPcWorkerRepository 
} from '../../domain/pc-worker.repository.interface';
import { PcWorkerResponseDto } from '../dtos/pc-worker.response.dto';

@QueryHandler(ListPcWorkerQuery)
export class ListPcWorkerHandler implements IQueryHandler<ListPcWorkerQuery> {
  constructor(
    @Inject(PC_WORKER_REPOSITORY)
    private readonly repository: IPcWorkerRepository,
  ) {}

  async execute(query: ListPcWorkerQuery) {
    const page = query.pagination.page ?? 1;
    const limit = query.pagination.limit ?? 20;
    const sort = query.pagination.sort;
    
    // We can add search logic if needed
    const { data, total } = await this.repository.findAll({
      page,
      limit,
      search: sort,
    });

    const responseData: PcWorkerResponseDto[] = data.map(worker => ({
      id: worker.id,
      name: worker.name,
      ip: worker.ip,
      port: worker.port,
      status: worker.status,
      version: worker.version,
      createdAt: (worker as any).createdAt,
      updatedAt: (worker as any).updatedAt,
    }));

    return {
      data: responseData,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
