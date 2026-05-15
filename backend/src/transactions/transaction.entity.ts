import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from 'typeorm';

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn('increment')
  id!: number;

  @Column({ unique: true })
  transactionId!: string;

  @Column()
  studentName!: string;

  @Column()
  studentNumber!: string;

  @Column({ nullable: true })
  course?: string;

  @Column({ nullable: true })
  yearLevel?: string;

  @Column({ nullable: true })
  contactNumber?: string;

  @Column()
  serviceType!: string;

  @Column({ nullable: true })
  assignedStaff?: string;

  @Column({ nullable: true, type: 'timestamp with time zone' })
  timeIn?: Date;

  @Column({ nullable: true, type: 'timestamp with time zone' })
  timeOut?: Date;

  @Column({ default: 'Normal' })
  priorityLevel!: string;

  @Column({ default: 'Pending' })
  transactionStatus!: string;

  @Column({ default: 'On Track' })
  slaStatus!: string;

  @Column({ nullable: true, type: 'text' })
  submittedDocuments?: string;

  @Column({ nullable: true, type: 'text' })
  missingDocuments?: string;

  @Column({ nullable: true })
  verificationStatus?: string;

  @Column({ nullable: true, type: 'text' })
  remarks?: string;

  @Column({ nullable: true, type: 'text' })
  purposeOfRequest?: string;

  @Column({ nullable: true, type: 'date' })
  claimDate?: Date;

  @Column({ nullable: true, type: 'int' })
  numberOfCopies?: number;

  @Column({ type: 'simple-array', nullable: true })
  documents?: string[];

  @Column({ nullable: true, type: 'int' })
  processingDurationMinutes?: number;

  @Column({ nullable: true })
  complianceStatus?: string;

  @Column({ nullable: true, type: 'text' })
  metaDetails?: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @DeleteDateColumn({ nullable: true })
  deletedAt?: Date;
}
