import { Injectable } from '@nestjs/common';
import { User } from './user.entinty';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) {}

    async createUser(userDto: CreateUserDto) {
        const salt = 10;
        const password_hash = await bcrypt.hash(userDto.password, salt);
        const user = this.userRepository.create({
                name: userDto.name,
                age: userDto.age,
                email: userDto.email,
                password_hash: password_hash
            });
        return this.userRepository.save(user);
    }

    findAllUsers() {
        return this.userRepository.find();
    }

    findUserById(id: number) {
        return this.userRepository.findOneBy({id});
    }

    findUserByEmail(email: string) {
        return this.userRepository.findOneBy({email});
    }


}
