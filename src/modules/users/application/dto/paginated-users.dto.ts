import { PaginatedResponseDto } from '@/common/dto/paginated-response.dto';
import { UserResponseDto } from './user-response.dto';

export class PaginatedUsersDto extends PaginatedResponseDto<UserResponseDto> {
  constructor(
    users: UserResponseDto[],
    total: number,
    page: number,
    limit: number,
  ) {
    super(users, total, page, limit);
  }
}

