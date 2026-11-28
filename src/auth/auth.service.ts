import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'node:crypto';
import { compare } from 'bcrypt';
import { LessThanOrEqual, MoreThan, Repository } from 'typeorm';
import { FarmOwner } from '../farm-owners/farm-owner.entity';
import { AuthSession } from './auth-session.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(FarmOwner) private readonly owners: Repository<FarmOwner>,
    @InjectRepository(AuthSession)
    private readonly sessions: Repository<AuthSession>,
    private readonly jwt: JwtService,
  ) {}

  async login(email: string, password: string) {
    const owner = await this.owners
      .createQueryBuilder('owner')
      .addSelect('owner.passwordHash')
      .where('owner.email = :email', { email: email.trim().toLowerCase() })
      .getOne();
    const matches = await compare(
      password,
      owner?.passwordHash ??
        '$2b$12$LQv3c1yqBWVHxkd0LQ4YCOy2J3KcIqhU89Iw0Iu0PGnYs5BBf6q3S',
    );
    if (!owner?.isActive || !matches)
      throw new UnauthorizedException('Invalid email or password');

    const id = randomUUID();
    const accessToken = await this.jwt.signAsync({
      sub: String(owner.ownerId),
      role: owner.role,
      jti: id,
    });
    await this.sessions.delete({ expiresAt: LessThanOrEqual(new Date()) });
    await this.sessions.insert({
      id,
      ownerId: owner.ownerId,
      expiresAt: new Date(Date.now() + 3_600_000),
    });
    return { accessToken, tokenType: 'Bearer', expiresIn: 3600 };
  }

  async authenticate(token: string) {
    const payload = await this.jwt
      .verifyAsync<{ sub: string; jti: string }>(token)
      .catch(() => {
        throw new UnauthorizedException();
      });
    const ownerId = Number(payload.sub);
    if (
      !Number.isSafeInteger(ownerId) ||
      ownerId < 1 ||
      typeof payload.jti !== 'string'
    ) {
      throw new UnauthorizedException();
    }
    const session = await this.sessions.findOneBy({
      id: payload.jti,
      ownerId,
      expiresAt: MoreThan(new Date()),
    });
    const owner =
      session && (await this.owners.findOneBy({ ownerId, isActive: true }));
    if (!owner) throw new UnauthorizedException();
    return { owner, sessionId: session.id };
  }

  async logout(sessionId: string) {
    await this.sessions.delete(sessionId);
  }
}
