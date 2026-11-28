import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { FarmOwner } from '../farm-owners/farm-owner.entity';

@Entity('auth_sessions')
export class AuthSession {
  @PrimaryColumn({ length: 36 })
  id: string;

  @Column()
  ownerId: number;

  @ManyToOne(() => FarmOwner, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'ownerId' })
  owner: FarmOwner;

  @Column({ type: 'datetime' })
  expiresAt: Date;
}
