import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { PcWorkerController } from './presenter/pc-worker.controller';
import { PC_WORKER_REPOSITORY } from './domain/pc-worker.repository.interface';
import { PrismaPcWorkerRepository } from './infrastructure/persistence/prisma-pc-worker.repository';
import { CreatePcWorkerHandler } from './application/commands/create-pc-worker.handler';
import { UpdatePcWorkerHandler } from './application/commands/update-pc-worker.handler';
import { DeletePcWorkerHandler } from './application/commands/delete-pc-worker.handler';
import { GetPcWorkerHandler } from './application/queries/get-pc-worker.handler';
import { ListPcWorkerHandler } from './application/queries/list-pc-worker.handler';

const CommandHandlers = [
  CreatePcWorkerHandler,
  UpdatePcWorkerHandler,
  DeletePcWorkerHandler,
];

const QueryHandlers = [
  GetPcWorkerHandler,
  ListPcWorkerHandler,
];

@Module({
  imports: [CqrsModule],
  controllers: [PcWorkerController],
  providers: [
    ...CommandHandlers,
    ...QueryHandlers,
    {
      provide: PC_WORKER_REPOSITORY,
      useClass: PrismaPcWorkerRepository,
    },
  ],
})
export class PcWorkerModule {}
