import { UpdatePcWorkerDto } from '../dtos/pc-worker.dto';

export class UpdatePcWorkerCommand {
  constructor(
    public readonly id: string,
    public readonly dto: UpdatePcWorkerDto,
  ) {}
}
