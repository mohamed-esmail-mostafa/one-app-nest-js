import { Module } from '@nestjs/common';
import { StoreTypesService } from './store-types.service';
import { StoreTypesController } from './store-types.controller';

import { StoreTypeRepository } from './store-type.repository/store-type.repository';

@Module({
  providers: [StoreTypesService, StoreTypeRepository],
  controllers: [StoreTypesController]
})
export class StoreTypesModule {}
