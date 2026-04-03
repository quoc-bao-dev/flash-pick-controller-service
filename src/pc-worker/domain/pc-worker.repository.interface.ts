import { PcWorker } from './pc-worker.entity';

export const PC_WORKER_REPOSITORY = Symbol('IPcWorkerRepository');

export interface IPcWorkerRepository {
  findById(id: string): Promise<PcWorker | null>;
  findByName(name: string): Promise<PcWorker | null>;
  findAll(query?: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<{ data: PcWorker[]; total: number }>;
  save(worker: PcWorker): Promise<void>;
  update(worker: PcWorker): Promise<void>;
  delete(id: string): Promise<void>;
}
