import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TransactionsModule } from './transactions/transactions.module';
import { User } from './users/user.entity';
import { Transaction } from './transactions/transaction.entity';
import { StudentRequest } from './students/student.entity'; // Idinagdag natin ito

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 5432),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres', // <--- Siguraduhin mong 'postgres' din ang password mo o palitan mo ng tama
      database: process.env.DB_NAME || 'postgres', // <--- Pinalitan natin mula 'osasms' to 'postgres' para sa quick fix
      entities: [User, Transaction, StudentRequest], // Lahat ng tables mo rito
      synchronize: true, // Kusa nitong gagawin ang tables sa loob ng 'postgres' database
    }),
    AuthModule,
    UsersModule,
    TransactionsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}