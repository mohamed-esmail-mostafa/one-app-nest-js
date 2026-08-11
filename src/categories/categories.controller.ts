import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Put,
    UploadedFile,
    UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CategoryQueryService } from './category-query/category-query.service';

@Controller('/api/v1/categories')
export class CategoriesController {
    constructor(
        private readonly categoryService: CategoriesService,
        private readonly queryService: CategoryQueryService,

    ) { }


    /**
     * Get all
     */
    @Get()
    findAll() {
        return this.categoryService.findAll();
    }


    /**
    * Find one
    */
    @Get(':id')
    findOne(
        @Param('id', ParseIntPipe)
        id: number,
    ) {
        return this.categoryService.findOne(id);
    }


    /**
     * Create
     */
    @Post('create')
    @UseInterceptors(
        FileInterceptor('image'),
    )
    create(
        @Body()
        dto: CreateCategoryDto,

        @UploadedFile()
        file?: Express.Multer.File,
    ) {
        return this.categoryService.create(dto, file);
    }


    /**
     * Update
     */
    @Put(':id')
    @UseInterceptors(
        FileInterceptor('image'),
    )
    update(
        @Param('id', ParseIntPipe)
        id: number,

        @Body()
        dto: UpdateCategoryDto,

        @UploadedFile()
        file?: Express.Multer.File,
    ) {
        return this.categoryService.update(
            id,
            dto,
            file,
        );
    }


    /**
     * Delete
     */
    @Delete(':id')
    remove(
        @Param('id', ParseIntPipe)
        id: number,
    ) {
        return this.categoryService.remove(id);
    }


    /**
    * Get by store
    */
    @Get('store/:store_id')
    getByStore(
        @Param('store_id', ParseIntPipe)
        store_id: number,
    ) {
        return this.queryService.getByStore( store_id );
    }


    /**
   * Get by store type
   */
    @Get('store-type/:store_type_id')
    getByStoreType(
        @Param(
            'store_type_id',
            ParseIntPipe,
        )
        store_type_id: number,
    ) {
        return this.queryService.getByStoreType(store_type_id);
    }
}
