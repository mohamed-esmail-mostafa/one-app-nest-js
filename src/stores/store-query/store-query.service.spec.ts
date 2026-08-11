import { Test, TestingModule } from '@nestjs/testing';
import { StoreQueryService } from './store-query.service';

describe('StoreQueryService', () => {
  let service: StoreQueryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StoreQueryService],
    }).compile();

    service = module.get<StoreQueryService>(StoreQueryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
