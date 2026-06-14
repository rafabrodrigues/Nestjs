import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserAbstractRepository } from './repositories/userAbstract.repository';
import { UserRepository } from './repositories/user.repository';
import { FindUserByIdUseCase } from './use-cases/find-user-by-id.usecase';
import { FindUserByEmailUseCase } from './use-cases/find-user-by-email.usecase';
import { CreateUserUseCase } from './use-cases/createUser.usecase';
import { SaveUserUseCase } from './use-cases/save-user.usecase';
import { DeleteUserUseCase } from './use-cases/delete-user.usecase';
@Module({
  controllers: [UserController],
  providers: [
    {
      provide: UserAbstractRepository,
      useClass: UserRepository,
    },

    FindUserByIdUseCase,
    FindUserByEmailUseCase,
    CreateUserUseCase,
    SaveUserUseCase,
    DeleteUserUseCase,
  ],
})
export class UserModule {}
