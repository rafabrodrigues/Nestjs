import { Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DrizzleService } from '../../database/drizzle.service';
import * as schema from '../../database/drizzle.schema';
import { UserAbstractRepository } from './userAbstract.repository';
import { User } from '../user.entity';

@Injectable()
export class UserRepository implements UserAbstractRepository {
  constructor(private readonly drizzleService: DrizzleService) {}

  private toDomain(record: typeof schema.users.$inferSelect): User {
    return new User(
      {
        name: record.name,
        email: record.email,
        password: record.password,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
      },
      record.id,
    );
  }

  async findById(id: string): Promise<User | null> {
    const result = await this.drizzleService.db
      .select()
      .from(schema.users)
      .where(eq(schema.users.id, id));

    return result[0] ? this.toDomain(result[0]) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const result = await this.drizzleService.db
      .select()
      .from(schema.users)
      .where(eq(schema.users.email, email));

    return result[0] ? this.toDomain(result[0]) : null;
  }

  async create(user: User): Promise<void> {
    await this.drizzleService.db.insert(schema.users).values({
      id: user.id,
      name: user.name,
      email: user.email,
      password: user.password,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }

  async save(user: User): Promise<void> {
    await this.drizzleService.db
      .update(schema.users)
      .set({
        name: user.name,
        email: user.email,
        password: user.password,
        updatedAt: user.updatedAt,
      })
      .where(eq(schema.users.id, user.id));
  }

  async delete(id: string): Promise<void> {
    await this.drizzleService.db
      .delete(schema.users)
      .where(eq(schema.users.id, id));
  }
}
