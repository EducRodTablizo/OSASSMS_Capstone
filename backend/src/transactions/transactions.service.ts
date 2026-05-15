import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, ILike } from 'typeorm';
import { Transaction } from './transaction.entity';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private readonly transactionRepository: Repository<Transaction>,
  ) {}

  async create(createTransactionDto: CreateTransactionDto) {
    const duration = this.computeDuration(createTransactionDto.timeIn, createTransactionDto.timeOut);
    const transaction = this.transactionRepository.create({
      ...createTransactionDto,
      transactionId: `OSAS-${Date.now()}`,
      processingDurationMinutes: duration ?? undefined,
      slaStatus: this.computeSLA(createTransactionDto.timeIn, createTransactionDto.timeOut),
    });
    return this.transactionRepository.save(transaction);
  }

  async findAll(query: any) {
    const where: any = {};
    if (query.serviceType) {
      where.serviceType = query.serviceType;
    }
    if (query.transactionStatus) {
      where.transactionStatus = query.transactionStatus;
    }
    if (query.slaStatus) {
      where.slaStatus = query.slaStatus;
    }
    if (query.studentName) {
      where.studentName = ILike(`%${query.studentName}%`);
    }
    if (query.studentNumber) {
      where.studentNumber = ILike(`%${query.studentNumber}%`);
    }
    if (query.transactionId) {
      where.transactionId = ILike(`%${query.transactionId}%`);
    }
    if (query.assignedStaff) {
      where.assignedStaff = ILike(`%${query.assignedStaff}%`);
    }

    const fromDate = query.from ? new Date(query.from) : null;
    const toDate = query.to ? new Date(query.to) : null;
    if ((fromDate && !Number.isNaN(fromDate.getTime())) || (toDate && !Number.isNaN(toDate.getTime()))) {
      const from = fromDate || new Date('2000-01-01');
      const to = toDate || new Date();
      where.createdAt = Between(from, to);
    }

    return this.transactionRepository.find({
      where,
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number) {
    return this.transactionRepository.findOne({ where: { id } });
  }

  async update(id: number, updateTransactionDto: UpdateTransactionDto) {
    const duration = this.computeDuration(updateTransactionDto.timeIn, updateTransactionDto.timeOut);
    await this.transactionRepository.update(id, {
      ...updateTransactionDto,
      processingDurationMinutes: duration ?? undefined,
      slaStatus: this.computeSLA(updateTransactionDto.timeIn, updateTransactionDto.timeOut),
    });
    return this.findOne(id);
  }

  async remove(id: number) {
    return this.transactionRepository.softDelete(id);
  }

  async dashboardSummary() {
    const all = await this.transactionRepository.find();
    const today = new Date();
    const todaysTransactions = all.filter((item) => item.createdAt.toDateString() === today.toDateString());
    return {
      totalTransactionsToday: todaysTransactions.length,
      pendingTransactions: all.filter((item) => item.transactionStatus === 'Pending').length,
      completedTransactions: all.filter((item) => item.transactionStatus === 'Completed').length,
      overdueTransactions: all.filter((item) => item.slaStatus === 'Overdue').length,
      serviceTypeBreakdown: this.groupBy(all, 'serviceType'),
      statusBreakdown: this.groupBy(all, 'transactionStatus'),
    };
  }

  private groupBy(items: Transaction[], key: keyof Transaction) {
    return items.reduce((acc, item) => {
      const label = item[key] || 'Unknown';
      if (typeof label === 'string') {
        acc[label] = (acc[label] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);
  }

  private computeDuration(timeIn?: string, timeOut?: string) {
    if (!timeIn || !timeOut) {
      return null;
    }
    const start = new Date(timeIn).getTime();
    const end = new Date(timeOut).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end < start) {
      return null;
    }
    return Math.round((end - start) / 60000);
  }

  private computeSLA(timeIn?: string, timeOut?: string) {
    const duration = this.computeDuration(timeIn, timeOut);
    if (duration === null) return 'Pending';
    if (duration <= 120) return 'On Track';
    if (duration <= 240) return 'At Risk';
    return 'Overdue';
  }
}
