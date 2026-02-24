import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { UsersModule } from './users/users.module';
import { TicketsModule } from './tickets/tickets.module';
import { CommentsModule } from './comments/comments.module';

@Module({
  imports: [DatabaseModule,UsersModule, TicketsModule, CommentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
