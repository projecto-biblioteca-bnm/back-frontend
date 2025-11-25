import { IsString, IsEmail, MinLength } from 'class-validator';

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
  user_type: 'Reader' | 'Librarian' | 'TechnicalStaff';
}
