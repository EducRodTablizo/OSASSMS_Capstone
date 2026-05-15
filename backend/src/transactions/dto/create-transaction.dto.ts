import { Type } from 'class-transformer';
import { IsString, IsOptional, IsNotEmpty, IsEnum, IsDateString, IsInt, IsArray } from 'class-validator';

const statusOptions = ['Pending', 'Ongoing', 'Completed', 'Rejected', 'Cancelled', 'For Review'];

export class CreateTransactionDto {
  @IsString()
  @IsNotEmpty()
  studentName!: string;

  @IsString()
  @IsNotEmpty()
  studentNumber!: string;

  @IsString()
  @IsOptional()
  course?: string;

  @IsString()
  @IsOptional()
  yearLevel?: string;

  @IsString()
  @IsOptional()
  contactNumber?: string;

  @IsString()
  @IsNotEmpty()
  serviceType!: string;

  @IsString()
  @IsOptional()
  assignedStaff?: string;

  @IsOptional()
  @IsDateString()
  timeIn?: string;

  @IsOptional()
  @IsDateString()
  timeOut?: string;

  @IsString()
  @IsOptional()
  priorityLevel?: string;

  @IsEnum(statusOptions)
  @IsOptional()
  transactionStatus?: string;

  @IsString()
  @IsOptional()
  slaStatus?: string;

  @IsString()
  @IsOptional()
  submittedDocuments?: string;

  @IsString()
  @IsOptional()
  missingDocuments?: string;

  @IsString()
  @IsOptional()
  verificationStatus?: string;

  @IsString()
  @IsOptional()
  remarks?: string;

  @IsString()
  @IsOptional()
  complianceStatus?: string;

  @IsString()
  @IsOptional()
  metaDetails?: string;
}
