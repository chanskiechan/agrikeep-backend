import { Test, TestingModule } from '@nestjs/testing';
import { FarmOwnersController } from './farm-owners.controller';
import { FarmOwnersService } from './farm-owners.service';
import { AuthGuard } from '../auth/auth.guard';

describe('FarmOwnersController', () => {
  let controller: FarmOwnersController;
  const create = jest.fn();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FarmOwnersController],
      providers: [{ provide: FarmOwnersService, useValue: { create } }],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<FarmOwnersController>(FarmOwnersController);
  });

  it('delegates owner creation to the service and returns its response', async () => {
    const dto = {
      fullName: 'Demo Farmer',
      email: 'demo@example.com',
      password: 'demo-password',
    };
    const response = { ownerId: 1, email: dto.email };
    create.mockResolvedValueOnce(response);

    await expect(controller.create(dto)).resolves.toEqual(response);
    expect(create).toHaveBeenCalledWith(dto);
  });
});
