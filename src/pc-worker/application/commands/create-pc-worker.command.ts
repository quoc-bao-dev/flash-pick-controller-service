import { CreatePcWorkerDto } from '../dtos/pc-worker.dto';

export class CreatePcWorkerCommand {
  constructor(public readonly dto: CreatePcWorkerDto) {}
}
