import { User } from '../user.entity';
export abstract class UserAbstractRepository {
  abstract findById(id: string): Promise<User | null>;
  abstract findByEmail(email: string): Promise<User | null>;
  abstract create(user: User): Promise<void>;
  abstract save(user: Partial<User>): Promise<void>;
  abstract delete(id: string): Promise<void>;
}
