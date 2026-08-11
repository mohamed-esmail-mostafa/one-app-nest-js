import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { ProductQueryService } from './product-query/product-query.service';

@Module({
  providers: [ProductsService, ProductQueryService],
  controllers: [ProductsController]
})
export class ProductsModule {}
