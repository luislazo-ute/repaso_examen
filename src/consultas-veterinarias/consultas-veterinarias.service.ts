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

  calculoPromedio(costos:number[], limite:number){
    let lista: number[] = [];
    let suma = 0;

    costos.forEach(costo=>{
        if(costo<=limite){
            lista.push(costo);
            suma += costo;
        }
    });

    const promedio = lista.length? suma/lista.length : 0;

    return{
        lista : lista,
        total : suma,
        promedio : promedio   
    }
  }

  contarEspecie(consultas:any[], filtro:string){
    let total = 0;
    consultas.forEach(c=>{
        if(c.especie === filtro){
            total ++;
        }
    });
    return{
        especie: filtro,
        total: total
    }

  }
}
