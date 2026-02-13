import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {
    constructor(private profileService: ProfileService) {}

    @Get()
    async findAll() {
        return this.profileService.findAllProfiles();
    }

    @Get(':id')
    async findProfileById(@Param('id') id: number) {
        return this.profileService.findProfileById(id);
    }

    @Post()
    async createProfile(@Body() createProfileDto: CreateProfileDto) {
        return this.profileService.createProfileDto(createProfileDto);
    }

    @Put(':id')
    async updateProfile(@Param('id') id: number , @Body() updateProfileDto: UpdateProfileDto) {
        return this.profileService.updateProfile(id, updateProfileDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async removeProfile(@Param('id') id: number) {
        return this.profileService.deleteProfile(id);
    }
}
