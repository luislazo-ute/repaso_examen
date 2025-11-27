import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConsultaVeterinaria } from './consulta-veterinaria.entity';
import { CreateConsultaVeterinariaDto } from './dto/create-consulta-veterinaria.dto';
import { UpdateConsultaVeterinariaDto } from './dto/update-consulta-veterinaria.dto';

@Injectable()
export class ConsultasVeterinariasService {
  constructor(
    @InjectRepository(ConsultaVeterinaria)
    private readonly consultaVeterinariaRepository: Repository<ConsultaVeterinaria>,
  ) {}

  create(createConsultaVeterinariaDto: CreateConsultaVeterinariaDto) {
    const consultaVeterinaria = this.consultaVeterinariaRepository.create(createConsultaVeterinariaDto);
    return this.consultaVeterinariaRepository.save(consultaVeterinaria);
  }

  findAll() {
    return this.consultaVeterinariaRepository.find();
  }

  findOne(id: string) {
    return this.consultaVeterinariaRepository.findOne({ where: { id } });
  }

  async update(id: string, updateConsultaVeterinariaDto: UpdateConsultaVeterinariaDto) {
    const consultaVeterinaria = await this.consultaVeterinariaRepository.findOne({ where: { id } });
    if (!consultaVeterinaria) return null;
    Object.assign(consultaVeterinaria, updateConsultaVeterinariaDto);
    return this.consultaVeterinariaRepository.save(consultaVeterinaria);
  }

  async remove(id: string) {
    const consultaVeterinaria = await this.consultaVeterinariaRepository.findOne({ where: { id } });
    if (!consultaVeterinaria) return null;
    return this.consultaVeterinariaRepository.remove(consultaVeterinaria);
  }
}
