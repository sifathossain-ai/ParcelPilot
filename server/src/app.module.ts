import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { OrdersModule } from './orders/orders.module';
import { AiModule } from './ai/ai.module';
import { CourierModule } from './courier/courier.module';
import { User } from './users/entities/user.entity';
import { Order } from './orders/entities/order.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', 'server/.env'],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const databaseUrl = config.get<string>('DATABASE_URL')?.trim();
        const useSsl =
          config.get<string>('DB_SSL') === 'true' ||
          Boolean(databaseUrl && databaseUrl.includes('sslmode=require'));

        return {
          type: 'postgres',
          ...(databaseUrl
            ? { url: databaseUrl }
            : {
                host: config.get<string>('DB_HOST', 'localhost'),
                port: Number(config.get('DB_PORT', 5432)),
                username: config.get<string>('DB_USERNAME', 'postgres'),
                password: config.get<string>('DB_PASSWORD', 'postgres'),
                database:
                  config.get<string>('DB_DATABASE') ||
                  config.get<string>('DB_NAME', 'parcelpilot'),
              }),
          ssl: useSsl ? { rejectUnauthorized: false } : false,
          entities: [User, Order],
          synchronize: true, // Auto schema sync for development
        };
      },
    }),
    AuthModule,
    OrdersModule,
    AiModule,
    CourierModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
