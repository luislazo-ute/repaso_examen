import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ConsultasVeterinariasService } from './consultas-veterinarias.service';
import { CreateConsultaVeterinariaDto } from './dto/create-consulta-veterinaria.dto';
import { UpdateConsultaVeterinariaDto } from './dto/update-consulta-veterinaria.dto';

@Controller('consultas-veterinarias')
export class ConsultasVeterinariasController {
  constructor(private readonly consultasVeterinariasService: ConsultasVeterinariasService) {}

  @Post()
  create(@Body() createConsultaVeterinariaDto: CreateConsultaVeterinariaDto) {
    return this.consultasVeterinariasService.create(createConsultaVeterinariaDto);
  }

  @Get()
  findAll() {
    return this.consultasVeterinariasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.consultasVeterinariasService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateConsultaVeterinariaDto: UpdateConsultaVeterinariaDto) {
    return this.consultasVeterinariasService.update(id, updateConsultaVeterinariaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.consultasVeterinariasService.remove(id);
  }

  @Post('calculo-promedio-costo')
  calculoPromedio(@Body() body: any) {
    return this.consultasVeterinariasService.calculoPromedio(body.costos, body.limite);
  }

  @Post('contar-por-especie')
  contarEspecie(@Body() body: any) {
    return this.consultasVeterinariasService.contarEspecie(body.consultas, body.filtro);
  }
}
