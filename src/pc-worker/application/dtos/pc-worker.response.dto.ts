import { ApiProperty } from '@nestjs/swagger';
import { WorkerStatus } from '../../domain/worker-status.enum';

export class PcWorkerResponseDto {
  @ApiProperty({ example: '67c82a47291a1347661b1784' })
  id: string;

  @ApiProperty({ example: 'PC-01' })
  name: string;

  @ApiProperty({ example: '192.168.1.100' })
  ip: string;

  @ApiProperty({ example: 3000 })
  port: number;

  @ApiProperty({ enum: WorkerStatus, example: WorkerStatus.ONLINE })
  status: WorkerStatus;

  @ApiProperty({ example: 'v1.0.0' })
  version?: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
