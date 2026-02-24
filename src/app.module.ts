import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { StudentModule } from './student/student.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [DatabaseModule, StudentModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
