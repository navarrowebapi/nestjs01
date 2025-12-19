import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service';
import { ApiResponseDto } from '../common/dto/api-response.dto';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  @ApiOperation({ summary: 'Health check da aplicação' })
  @ApiResponse({
    status: 200,
    description: 'Serviço está funcionando corretamente',
  })
  async check(): Promise<ApiResponseDto<any>> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return ApiResponseDto.success(
        {
          status: 'ok',
          database: 'connected',
          timestamp: new Date().toISOString(),
        },
        'Serviço está funcionando corretamente',
      );
    } catch (error) {
      return ApiResponseDto.error(
        'Database connection failed',
        'Serviço com problemas',
      );
    }
  }
}

