import { AggregateRoot } from '../../shared/base/aggregate-root';
import { WorkerStatus } from './worker-status.enum';

export interface PcWorkerProps {
  name: string;
  ip: string;
  port: number;
  status: WorkerStatus;
  version?: string;
}

export class PcWorker extends AggregateRoot<string> {
  private constructor(
    id: string,
    private props: PcWorkerProps,
  ) {
    super(id);
  }

  static create(id: string, props: PcWorkerProps): PcWorker {
    if (!props.name) throw new Error('Worker Name is required');
    if (!props.ip) throw new Error('Worker IP is required');
    if (!props.port) throw new Error('Worker Port is required');
    return new PcWorker(id, {
      ...props,
      status: props.status || WorkerStatus.OFFLINE,
    });
  }

  get name(): string { return this.props.name; }
  get ip(): string { return this.props.ip; }
  get port(): number { return this.props.port; }
  get status(): WorkerStatus { return this.props.status; }
  get version(): string | undefined { return this.props.version; }

  updateInfo(name: string, ip: string, port: number, version?: string): void {
    this.props.name = name;
    this.props.ip = ip;
    this.props.port = port;
    this.props.version = version;
  }

  updateStatus(status: WorkerStatus): void {
    this.props.status = status;
  }
}
