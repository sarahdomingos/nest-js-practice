import { Body, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Profile } from './profile.entity';
import { Repository } from 'typeorm';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
    constructor(
        @InjectRepository(Profile)
        private profileRepository: Repository<Profile>
    ) {}

    async createProfileDto(createProfileDto: CreateProfileDto) {
        const profile = await this.profileRepository.create({
            name: createProfileDto.name,
            description: createProfileDto.description
        });

        return this.profileRepository.save(profile);
    }

    async findAllProfiles() {
        return this.profileRepository.find();
    }

    async findProfileById(id: number) {
        return this.profileRepository.findOneBy({id});
    }

    async updateProfile(id: number, updateProfileDto: UpdateProfileDto) {
        return this.profileRepository.update(id, updateProfileDto);

    }

    async deleteProfile(id: number) {
        return this.profileRepository.delete(id);
    }
}  
