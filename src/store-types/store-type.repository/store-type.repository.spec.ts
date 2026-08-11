import { Test, TestingModule } from '@nestjs/testing';
import { StoreTypeRepository } from './store-type.repository';

describe('StoreTypeRepository', () => {
  let provider: StoreTypeRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StoreTypeRepository],
    }).compile();

    provider = module.get<StoreTypeRepository>(StoreTypeRepository);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
