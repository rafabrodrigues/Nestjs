import { Injectable, NotFoundException } from '@nestjs/common';
import { UserAbstractRepository } from '../repositories/userAbstract.repository';

@Injectable()
export class FindUserByIdUseCase {
  constructor(private readonly userRepository: UserAbstractRepository) {}
  async execute(id: string) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
