import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreatePcWorkerDto {
  @ApiProperty({ example: 'PC-01' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '192.168.1.100' })
  @IsString()
  @IsNotEmpty()
  ip: string;

  @ApiProperty({ example: 3000 })
  @IsNumber()
  @IsNotEmpty()
  port: number;

  @ApiProperty({ example: 'v1.0.0', required: false })
  @IsString()
  @IsOptional()
  version?: string;
}

export class UpdatePcWorkerDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  ip?: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  port?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  version?: string;
}
