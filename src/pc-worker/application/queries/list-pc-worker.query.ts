import { PaginationDto } from '../../../shared/dto/pagination.dto';

export class ListPcWorkerQuery {
  constructor(public readonly pagination: PaginationDto) {}
}
