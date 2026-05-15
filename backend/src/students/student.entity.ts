import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class StudentRequest {
  @PrimaryGeneratedColumn()
  id!: number; // Idagdag ang ! dito

  @Column()
  studentName!: string; // At dito

  @Column()
  studentNumber!: string; // At dito

  @Column()
  requestType!: string; // At dito

  @Column({ default: 'Pending' })
  status!: string; // At dito
}