import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject, HttpStatus } from '@nestjs/common';
import { UpdatePcWorkerCommand } from './update-pc-worker.command';
import { 
  PC_WORKER_REPOSITORY, 
  IPcWorkerRepository 
} from '../../domain/pc-worker.repository.interface';
import { AppException } from '../../../shared/exceptions/app.exception';

@CommandHandler(UpdatePcWorkerCommand)
export class UpdatePcWorkerHandler implements ICommandHandler<UpdatePcWorkerCommand> {
  constructor(
    @Inject(PC_WORKER_REPOSITORY)
    private readonly repository: IPcWorkerRepository,
  ) {}

  async execute(command: UpdatePcWorkerCommand): Promise<void> {
    const { id, dto } = command;
    const worker = await this.repository.findById(id);

    if (!worker) {
      throw new AppException({
        code: 'PC_WORKER_NOT_FOUND',
        message: `Worker with id ${id} not found`,
        statusCode: HttpStatus.NOT_FOUND,
      });
    }

    worker.updateInfo(
      dto.name ?? worker.name,
      dto.ip ?? worker.ip,
      dto.port ?? worker.port,
      dto.version ?? worker.version,
    );

    await this.repository.update(worker);
  }
}
