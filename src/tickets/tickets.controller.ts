import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  Res,
} from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { Ticket } from './entities/ticket.entity';
import { Prisma } from '@prisma/client';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  create(@Body() createTicketDto: Prisma.TicketsCreateInput, created_by: number) {
    return this.ticketsService.create(createTicketDto);
  }

  @Post(':id/comments')
  addComment(
    @Param('id') id: string,
    @Body() commentDto: { comment: string }){
      return this.ticketsService.addComment(+id, commentDto.comment);
    }

  @Get(":id/comments")
  findAllComments(@Param('id') id: string) {
    return this.ticketsService.findAllComments(+id);
  }

  @Get()
  findAll() {
    return this.ticketsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ticketsService.findOne(+id);
  }

  @Patch(':id/assign')
  updateAssign(
    @Param('id') id: string,
    @Body() updateTicketDto: Prisma.TicketsUpdateInput,
  ) {
    return this.ticketsService.update(+id, updateTicketDto);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() updateTicketDto: Prisma.TicketsUpdateInput,
  ) {
    return this.ticketsService.update(+id, updateTicketDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    console.log("Remove Ticket Id : ========================== ",id);
    return this.ticketsService.remove(+id);
  }
}
