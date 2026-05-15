import { Type } from 'class-transformer';
import { IsString, IsNotEmpty, Matches, IsOptional, IsEnum, IsDateString, IsInt, IsArray } from 'class-validator';

const statusOptions = ['Pending', 'Ongoing', 'Completed', 'Rejected', 'Cancelled', 'For Review'];

export class CreateGoodMoralDto {
  @IsString()
  @IsNotEmpty()
  studentName!: string;

  @Matches(/^\d{4}-\d{5}$/)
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
  @IsOptional()
  assignedStaff?: string;

  @IsDateString()
  @IsOptional()
  timeIn?: string;

  @IsEnum(statusOptions)
  @IsOptional()
  priorityLevel?: string;

  @IsEnum(statusOptions)
  @IsOptional()
  transactionStatus?: string;

  @IsString()
  @IsNotEmpty()
  purposeOfRequest!: string;

  @IsDateString()
  @IsOptional()
  claimDate?: string;

  @IsInt()
  @Type(() => Number)
  @IsOptional()
  numberOfCopies?: number;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  documents?: string[];

  @IsString()
  @IsOptional()
  remarks?: string;
}
