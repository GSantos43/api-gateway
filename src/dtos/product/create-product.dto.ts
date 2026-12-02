import { IsDecimal, IsString, IsUUID, MinLength } from "class-validator";

export class CreateProductDto {
  
  @MinLength(10, { message: 'O nome do produto deve conter no mínimo 10 caracteres'})  
  @IsString()  
  name: string;

  @MinLength(10, { message: 'A descrição do produto deve conter no mínimo 10 caracteres'})  
  @IsString()  
  description: string;

  @IsUUID()
  categoryId: string;

  @IsDecimal()
  price: number;

}
