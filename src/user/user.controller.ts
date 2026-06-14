import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { FindUserByIdUseCase } from './use-cases/find-user-by-id.usecase';
import { FindUserByEmailUseCase } from './use-cases/find-user-by-email.usecase';
import { CreateUserUseCase } from './use-cases/createUser.usecase';
import { SaveUserUseCase } from './use-cases/save-user.usecase';
import { DeleteUserUseCase } from './use-cases/delete-user.usecase';
import { CreateUserDto } from './dto/createUser.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
  constructor(
    private readonly findUserByIdUseCase: FindUserByIdUseCase,
    private readonly findUserByEmailUseCase: FindUserByEmailUseCase,
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly saveUserUseCase: SaveUserUseCase,
    private readonly deleteUserUseCase: DeleteUserUseCase,
  ) {}
  @Get(':id')
  async findUserById(@Param('id') id: string) {
    return this.findUserByIdUseCase.execute(id);
  }
  @Get('email/:email')
  async findUserByEmail(@Param('email') email: string) {
    return this.findUserByEmailUseCase.execute(email);
  }
  @Post()
  async createUser(@Body() userData: CreateUserDto) {
    return this.createUserUseCase.execute(userData);
  }
  @Put(':id')
  async saveUser(@Param('id') id: string, @Body() userData: UpdateUserDto) {
    return this.saveUserUseCase.execute(id, userData);
  }
  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    return this.deleteUserUseCase.execute(id);
  }
}
