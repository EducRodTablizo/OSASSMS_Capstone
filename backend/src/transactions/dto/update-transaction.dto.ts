import { CreateTransactionDto } from './create-transaction.dto';

export class UpdateTransactionDto {
  studentName?: string;
  studentNumber?: string;
  course?: string;
  yearLevel?: string;
  contactNumber?: string;
  serviceType?: string;
  assignedStaff?: string;
  timeIn?: string;
  timeOut?: string;
  priorityLevel?: string;
  transactionStatus?: string;
  slaStatus?: string;
  submittedDocuments?: string;
  missingDocuments?: string;
  verificationStatus?: string;
  remarks?: string;
  complianceStatus?: string;
  purposeOfRequest?: string;
  claimDate?: string;
  numberOfCopies?: number;
  documents?: string[];
  metaDetails?: string;
}
