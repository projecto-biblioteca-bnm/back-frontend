import { IsString } from 'class-validator';

export class LoginUserDto {
  @IsString()
  email: string; // or username, depending on your login field

  @IsString()
  password: string;
}
