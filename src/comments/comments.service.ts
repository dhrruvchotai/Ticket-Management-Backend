import { Injectable } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class CommentsService {
  constructor(private readonly databaseService: DatabaseService) {}

  create(createCommentDto: CreateCommentDto) {
    return 'This action adds a new comment';
  }

  findAll() {
    return `This action returns all comments`;
  }

  findOne(id: number) {
    return `This action returns a #${id} comment`;
  }

  async update(id: number, comment:string) {
    return await this.databaseService.ticketComments.update({
      where: { id },
      data:{comment:comment}
    });
  }

  remove(id: number) {
    return this.databaseService.ticketComments.delete({
      where: { id },
    });
  }
}
