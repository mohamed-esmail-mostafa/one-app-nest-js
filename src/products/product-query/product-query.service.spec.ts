import { Test, TestingModule } from '@nestjs/testing';
import { ProductQueryService } from './product-query.service';

describe('ProductQueryService', () => {
  let service: ProductQueryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductQueryService],
    }).compile();

    service = module.get<ProductQueryService>(ProductQueryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
