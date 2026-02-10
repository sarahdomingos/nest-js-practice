import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';
import { User } from './user.entinty';

@Controller('user')
export class UserController {
    constructor(private userService: UserService) {}

    @Get()
    async findAll(): Promise<User[]>  {
        return this.userService.findAllUsers();
    }

    @Post()
    async createUser(@Body() createUserDto: CreateUserDto){
        console.log(createUserDto);
        return this.userService.createUser(createUserDto);
    }

    @Get(':id')
    findById(@Param() params: any) {
        return this.userService.findUserById(params.id);
    }

    @Get(':email')
    findByEmail(@Param() params: any) {
        return this.userService.findUserByEmail(params.email);
    }

}
