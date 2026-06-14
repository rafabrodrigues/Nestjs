import { Injectable, NotFoundException } from '@nestjs/common';
import { UserAbstractRepository } from '../repositories/userAbstract.repository';

@Injectable()
export class FindUserByEmailUseCase {
  constructor(private readonly userRepository: UserAbstractRepository) {}
  async execute(email: string) {
    const user = await this.userRepository.findByEmail(email);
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
