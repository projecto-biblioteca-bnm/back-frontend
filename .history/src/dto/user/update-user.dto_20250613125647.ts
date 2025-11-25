export class UpdateUserDto {
  first_name?: string;
  last_name?: string;
  email?: string;
  password?: string;
  phone?: string;
  birth_date?: Date;
  user_type?: 'Reader' | 'Librarian' | 'TechnicalStaff';
}
