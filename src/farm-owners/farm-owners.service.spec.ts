import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { FarmOwner } from './farm-owner.entity';
import { FarmOwnersService } from './farm-owners.service';

describe('FarmOwnersService', () => {
  let service: FarmOwnersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FarmOwnersService,
        { provide: getRepositoryToken(FarmOwner), useValue: {} },
      ],
    }).compile();

    service = module.get<FarmOwnersService>(FarmOwnersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
