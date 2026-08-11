import { Test, TestingModule } from '@nestjs/testing';
import { CategoryQueryService } from './category-query.service';

describe('CategoryQueryService', () => {
  let service: CategoryQueryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CategoryQueryService],
    }).compile();

    service = module.get<CategoryQueryService>(CategoryQueryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
