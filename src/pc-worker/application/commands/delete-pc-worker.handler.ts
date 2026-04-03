import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, HttpStatus } from '@nestjs/common';
import { DeletePcWorkerCommand } from './delete-pc-worker.command';
import { 
  PC_WORKER_REPOSITORY, 
  IPcWorkerRepository 
} from '../../domain/pc-worker.repository.interface';
import { AppException } from '../../../shared/exceptions/app.exception';

@CommandHandler(DeletePcWorkerCommand)
export class DeletePcWorkerHandler implements ICommandHandler<DeletePcWorkerCommand> {
  constructor(
    @Inject(PC_WORKER_REPOSITORY)
    private readonly repository: IPcWorkerRepository,
  ) {}

  async execute(command: DeletePcWorkerCommand): Promise<void> {
    const { id } = command;
    const worker = await this.repository.findById(id);

    if (!worker) {
      throw new AppException({
        code: 'PC_WORKER_NOT_FOUND',
        message: `Worker with id ${id} not found`,
        statusCode: HttpStatus.NOT_FOUND,
      });
    }

    await this.repository.delete(id);
  }
}
