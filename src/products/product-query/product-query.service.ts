import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ProductMapper } from '../mappers/product.mapper';
import { PaginationUtil } from '../../utils/pagination.util';
import { PRODUCT_INCLUDE } from '../../utils/product.include.util';
@Injectable()
export class ProductQueryService {

    constructor(
        private prisma: PrismaService,

    ) { }


    async getByCategoryAndPlace(
        category_id: number,
        place_id?: number,
        page = 1,
        limit = 10,
    ) {

        const skip = (page - 1) * limit;
        const where: any = {
            category_id,
            is_active: true,
            is_available: true,
        };


        if (place_id) {
            where.store = {
                place_id
            };
        }



        const [ products, total ] = await Promise.all([
            this.prisma.product.findMany({
                where,
                skip,
                take: limit,
                include: PRODUCT_INCLUDE,
                orderBy: {
                    createdAt: 'desc'
                }

            }),



            this.prisma.product.count({
                where
            })


        ]);


        const formattedProducts = ProductMapper.formatMany(products);

        return {
            success: true,
            data: formattedProducts,
            pagination: PaginationUtil.build(
                page,
                limit,
                total,
            ),

        };

    }

}
