import { IsString, IsEmail, MinLength, IsEnum } from 'class-validator';
import { User_user_type } from '@prisma/client';

export class CreateUserDto {
  @IsString()
  username: string;

  @IsString()
  first_name: string;

  @IsString()
  last_name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  phone?: string;
  birth_date?: Date;

  @IsEnum(User_user_type)
  user_type: User_user_type;
}
