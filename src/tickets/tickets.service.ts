import { Injectable } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class TicketsService {
  constructor(private readonly databaseService: DatabaseService) {}
  async create(createTicketDto: Prisma.TicketsCreateInput) {
    return await this.databaseService.tickets.create({
      data: {
        ...createTicketDto
      } as any,
    });
  }

  async addComment(id: number, comment: string) {
    return await this.databaseService.ticketComments.create({
      data: {
        comment: comment,
        ticket_id: id,
      },
    });
  }

  async findAll() {
    return await this.databaseService.tickets.findMany({});
  }

  async findAllComments(id: number) {
    return await this.databaseService.ticketComments.findMany({
      where: {
        ticket_id: id,
      },
    });
  }

  async findOne(id: number) {
    return await this.databaseService.tickets.findUnique({
      where: {
        id: id,
      },
    });
  }

  async update(id: number, updateTicketDto: Prisma.TicketsUpdateInput) {
    return await this.databaseService.tickets.update({
      where: {
        id: id,
      },
      data: updateTicketDto,
    });
  }

  async remove(id: number) {
    return await this.databaseService.tickets.delete({
      where: {
        id: id,
      },
    });
  }
}
