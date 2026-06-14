import { Injectable, NotFoundException } from '@nestjs/common';
import { UserAbstractRepository } from '../repositories/userAbstract.repository';
@Injectable()
export class DeleteUserUseCase {
  constructor(private readonly userRepository: UserAbstractRepository) {}
  async execute(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }
    await this.userRepository.delete(user.id);
  }
}
