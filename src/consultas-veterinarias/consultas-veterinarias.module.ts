import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConsultasVeterinariasService } from './consultas-veterinarias.service';
import { ConsultasVeterinariasController } from './consultas-veterinarias.controller';
import { ConsultaVeterinaria } from './consulta-veterinaria.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ConsultaVeterinaria])],
  controllers: [ConsultasVeterinariasController],
  providers: [ConsultasVeterinariasService],
})
export class ConsultasVeterinariasModule {}
