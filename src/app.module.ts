import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './product/product.module';
import { MarkModule } from './mark/mark.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }), SequelizeModule.forRootAsync({
    inject: [ConfigService],
    useFactory: (config: ConfigService) => ({
        dialect: 'postgres',
        host: config.get('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get('DB_USER'),
        password: config.get('DB_PASS'),
        database: config.get('DB_NAME'),
        autoLoadModels: true,
        synchronize: true, 
    })
  }), ProductModule, MarkModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
