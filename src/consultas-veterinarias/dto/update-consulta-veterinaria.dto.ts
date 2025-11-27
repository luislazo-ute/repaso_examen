import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateConsultaVeterinariaDto {
    @IsString()
    nombreMascota: string;

    @IsString()
    especie: string;

    @IsNumber()
    edad: number;

  
    @IsString()
    nombreDueno: string;

    @IsString()
    telefonoContacto: string;


    @IsString()
    fechaConsulta: string;

   
    @IsString()
    motivoConsulta: string;

    
    @IsNumber()
    costoConsulta: number;

    @IsString()
    estado: string;
}

