import { Injectable, ConflictException } from '@nestjs/common';
import { UserAbstractRepository } from '../repositories/userAbstract.repository';
import { User } from '../user.entity';
import { CreateUserDto } from '../dto/createUser.dto';
import * as bcrypt from 'bcrypt';
@Injectable()
export class CreateUserUseCase {
  constructor(private readonly userRepository: UserAbstractRepository) {}
  async execute(createUserDto: CreateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(
      createUserDto.email,
    );
    if (existingUser) {
      throw new ConflictException('Email já está em uso.');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const user = new User({
      name: createUserDto.name,
      email: createUserDto.email,
      password: hashedPassword,
    });
    await this.userRepository.create(user);
    return user;
  }
}
