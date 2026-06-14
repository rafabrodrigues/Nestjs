// src/database/drizzle.service.ts
import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
} from '@nestjs/common';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './drizzle.schema';

@Injectable()
export class DrizzleService implements OnModuleInit, OnModuleDestroy {
  // ✅ CORRETO: Propriedades da classe (fora do construtor)
  public db!: NodePgDatabase<typeof schema>;
  private pool!: Pool;

  // O Logger pode ser criado direto aqui também
  private readonly logger = new Logger(DrizzleService.name);

  // Não precisamos de um constructor() para essa classe!

  async onModuleInit() {
    this.pool = new Pool({
      connectionString:
        process.env.DATABASE_URL ||
        'postgres://user:password@localhost:5432/mydb',
      ssl: true,
    });

    try {
      await this.pool.query('SELECT 1');
      this.logger.log(
        '🚀 Conexão com o banco de dados (Neon) estabelecida com sucesso!',
      );
    } catch (error) {
      this.logger.error('❌ Erro ao conectar com o banco de dados:', error);
      throw error;
    }

    this.db = drizzle(this.pool, { schema });
  }

  async onModuleDestroy() {
    await this.pool.end();
    this.logger.log(
      '🛑 Conexão com o banco de dados encerrada de forma segura.',
    );
  }
}
