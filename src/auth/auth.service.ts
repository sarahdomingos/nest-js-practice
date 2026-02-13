import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';

type AuthInput = {email: string, password: string}
type SignInData = {userID: number, userName: string, userAge: number}
type AuthResult = {accessToken: string, userID: number, userName: string, userAge: number}

@Injectable()
export class AuthService {

    constructor(
        private userService: UserService,
        private jwtService: JwtService
    ) {}

    async authenticate(input: AuthInput): Promise<AuthResult> {
        const user = await this.validateUser(input)

        if (!user) {
            throw new UnauthorizedException("Credenciais inválidas");
        }
        return this.signIn(user);
    }

    async validateUser(input: AuthInput): Promise<SignInData | null>{
        const user = await this.userService.findUserByEmail(input.email);
        if (user) {
            const isMatch = await bcrypt.compare(input.password, user.password_hash);
            if (isMatch) {
                return {
                    userID: user.id,
                    userName: user.name,
                    userAge: user.age
                };
            }
        }
        return null;
    }

    async signIn (user: SignInData): Promise<AuthResult> {
        const tokenPayload = {
            sub: user.userID,
            userName: user.userName,
            userAge: user.userAge
        };
        const accessToken = await this.jwtService.signAsync(tokenPayload);
        return {
            accessToken: accessToken,
            userID: user.userID,
            userName: user.userName,
            userAge: user.userAge
        };
    }
}
