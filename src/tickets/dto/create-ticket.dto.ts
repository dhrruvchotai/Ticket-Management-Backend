import { IsNotEmpty, IsString, IsEnum } from 'class-validator';

export enum Priority {
  LOW,
  MEDIUM,
  HIGH,
}

export class CreateTicketDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsEnum(Priority,{
    message:"Please enter valid priority"
  })
  priority: Priority;
}
