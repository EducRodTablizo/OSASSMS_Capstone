import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from './user.entity';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    const existing = await this.usersRepository.count();
    if (!existing) {
      const defaultUsers = [
        {
          username: 'superadmin',
          password: await bcrypt.hash('Admin123!', 10),
          name: 'Super Admin',
          role: 'Super Admin',
        },
        {
          username: 'supervisor',
          password: await bcrypt.hash('Supervisor123!', 10),
          name: 'Office Head',
          role: 'Office Head',
        },
        {
          username: 'staff',
          password: await bcrypt.hash('Staff123!', 10),
          name: 'Office Staff',
          role: 'Office Staff',
        },
      ];
      await this.usersRepository.save(defaultUsers);
    }
  }

  async findByUsername(username: string) {
    return this.usersRepository.findOne({ where: { username } });
  }

  async findAll() {
    return this.usersRepository.find();
  }
}
