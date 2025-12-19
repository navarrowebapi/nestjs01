import { Module } from '@nestjs/common';
import { UserService } from './application/services/user.service';
import { UsersController } from './infrastructure/controllers/users.controller';
import { PrismaUserRepository } from './infrastructure/repositories/prisma-user.repository';
import { PrismaModule } from '@/prisma/prisma.module';
import { IUserRepository } from './domain/repositories/user.repository.interface';

const userRepositoryProvider = {
  provide: 'IUserRepository',
  useClass: PrismaUserRepository,
};

@Module({
  imports: [PrismaModule],
  controllers: [UsersController],
  providers: [UserService, userRepositoryProvider],
  exports: [UserService],
})
export class UsersModule {}
