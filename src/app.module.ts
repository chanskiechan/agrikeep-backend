import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FarmOwnersModule } from './farm-owners/farm-owners.module';
import { AuthModule } from './auth/auth.module';
import { FarmsModule } from './farms/farms.module';
import { FarmActivitiesModule } from './farm-activities/farm-activities.module';
import { ExpensesModule } from './expenses/expenses.module';
import { HarvestsModule } from './harvests/harvests.module';
import { PlantingSchedulesModule } from './planting-schedules/planting-schedules.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: config.get<string>('DB_TYPE') === 'mariadb' ? 'mariadb' : 'mysql',
        host: config.get<string>('DB_HOST'),
        port: Number(config.get('DB_PORT')),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_DATABASE'),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

    FarmOwnersModule,
    AuthModule,
    FarmsModule,
    FarmActivitiesModule,
    ExpensesModule,
    HarvestsModule,
    PlantingSchedulesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
