import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  HttpStatus
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam
} from '@nestjs/swagger';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import {
  CreatePcWorkerDto,
  UpdatePcWorkerDto
} from '../application/dtos/pc-worker.dto';
import { CreatePcWorkerCommand } from '../application/commands/create-pc-worker.command';
import { UpdatePcWorkerCommand } from '../application/commands/update-pc-worker.command';
import { DeletePcWorkerCommand } from '../application/commands/delete-pc-worker.command';
import { GetPcWorkerQuery } from '../application/queries/get-pc-worker.query';
import { PaginationDto } from '../../shared';
import { PcWorkerResponseDto } from '../application/dtos/pc-worker.response.dto';
import { ListPcWorkerQuery } from '../application/queries/list-pc-worker.query';

@ApiTags('pc-workers')
@Controller('pc-workers')
export class PcWorkerController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) { }

  @Post()
  @ApiOperation({ summary: 'Create a new PC Worker' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Worker created successfully',
    type: String
  })
  create(@Body() dto: CreatePcWorkerDto) {
    return this.commandBus.execute(new CreatePcWorkerCommand(dto));
  }

  @Get()
  @ApiOperation({ summary: 'List all PC Workers' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of workers',
    type: [PcWorkerResponseDto]
  })
  findAll(@Query() pagination: PaginationDto) {
    // We need to implement ListPcWorkerQuery and its handler
    return this.queryBus.execute(new ListPcWorkerQuery(pagination));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a PC Worker by ID' })
  @ApiParam({ name: 'id', description: 'Worker GUID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Worker found',
    type: PcWorkerResponseDto
  })
  findOne(@Param('id') id: string) {
    return this.queryBus.execute(new GetPcWorkerQuery(id));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a PC Worker' })
  @ApiParam({ name: 'id', description: 'Worker GUID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Worker updated successfully'
  })
  update(@Param('id') id: string, @Body() dto: UpdatePcWorkerDto) {
    return this.commandBus.execute(new UpdatePcWorkerCommand(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a PC Worker' })
  @ApiParam({ name: 'id', description: 'Worker GUID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Worker deleted successfully'
  })
  delete(@Param('id') id: string) {
    return this.commandBus.execute(new DeletePcWorkerCommand(id));
  }
}
