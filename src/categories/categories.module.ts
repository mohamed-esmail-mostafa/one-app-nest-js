import { Module } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CategoriesController } from './categories.controller';
import { CategoryQueryService } from './category-query/category-query.service';

@Module({
  providers: [CategoriesService, CategoryQueryService],
  controllers: [CategoriesController]
})
export class CategoriesModule {}
