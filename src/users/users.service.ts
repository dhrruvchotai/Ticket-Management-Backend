import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { DatabaseService } from 'src/database/database.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService : DatabaseService){}

  async create(createUserDto:CreateUserDto) {
    const role_user = await this.databaseService.roles.findFirst({  
      where:{
       name: createUserDto.role as any
      }   
    });
    const hashedPass = await bcrypt.hash(createUserDto.password,10);
    return await this.databaseService.users.create({
      data:{
        name:createUserDto.name,
        email:createUserDto.email,
        password:hashedPass,
        role_id:role_user?.id
      } as any
    });
  }

  async findAll() {
    const res = await this.databaseService.users.findMany({
     select:{
      id:true,
      name:true,
      email:true,
      Roles:true,
      created_at:true
     },
    });
    return [{"id":res[0].id,"name":res[0].name,"email":res[0].email,"role":res[0].Roles,"created_at":res[0].created_at}];
    
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
