
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('farm_owners')
export class FarmOwner {
  @PrimaryGeneratedColumn()
  ownerId: number;

  @Column({ length: 100 })
  fullName: string;

  @Column({ length: 100, unique: true })
  email: string;

  @Column({ length: 255, select: false })
  passwordHash: string;

  @Column({ length: 20, default: 'farm-owner' })
  role: string;

  @Column({ default: true })
  isActive: boolean;
}
