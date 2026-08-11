import { Module } from '@nestjs/common';
import { StoresService } from './stores.service';
import { StoresController } from './stores.controller';
import { StoreQueryService } from './store-query/store-query.service';

@Module({
  providers: [StoresService, StoreQueryService],
  controllers: [StoresController]
})
export class StoresModule {}
