import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('consultas-veterinarias')
export class ConsultaVeterinaria {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombreMascota: string;

  @Column()
  especie: string;

  @Column()
  edad: number;

  @Column()
  nombreDueno: string;

  @Column()
  telefonoContacto: string;

  @Column()
  fechaConsulta: string;

  @Column()
  motivoConsulta: string;

  @Column()
  costoConsulta: number;

  @Column()
  estado: string;
}
