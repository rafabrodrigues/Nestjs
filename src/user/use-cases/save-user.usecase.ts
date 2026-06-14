import { Injectable, NotFoundException } from '@nestjs/common';
import { UserAbstractRepository } from '../repositories/userAbstract.repository';
import { UpdateUserDto } from '../dto/update-user.dto';
@Injectable()
export class SaveUserUseCase {
  constructor(private readonly userRepository: UserAbstractRepository) {}

  async execute(id: string, dto: UpdateUserDto): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }
    user.name = dto.name ?? user.name;
    user.email = dto.email ?? user.email;
    await this.userRepository.save(user);
  }
}
