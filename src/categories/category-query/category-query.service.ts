import { PrismaService } from '../../prisma/prisma.service';
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';


@Injectable()
export class CategoryQueryService {

    constructor(
        private prisma: PrismaService,
    ) { }


    async getByStoreType(
        store_type_id: number,
    ) {

        const storeType =
            await this.prisma.storeType.findUnique({
                where: {
                    id: store_type_id,
                },
            });

        if (!storeType) {
            throw new NotFoundException(
                'Store type not found',
            );
        }

        const categories =
            await this.prisma.category.findMany({
                where: {
                    store_type_id,
                },
                orderBy: {
                    createdAt: 'desc',
                },
            });

        return {
            success: true,
            storeType: {
                id: storeType.id,
                name: storeType.name_en,
            },

            count: categories.length,

            data: categories,
        };
    }



    async getByStore(store_id: number) {
        const store =
            await this.prisma.store.findUnique({
                where: { id: store_id },

                include: {
                    storeCategories: {
                        include: {
                            category: true,
                        },
                    },

                    storeType: true,
                },
            });

        if (!store) {
            throw new NotFoundException(
                'Store not found',
            );
        }

        let categories: any[] = [];

        if (
            store.storeCategories &&
            store.storeCategories.length > 0
        ) {
            categories =
                store.storeCategories.map(
                    (sc) => sc.category,
                );
        } else {
            categories =
                await this.prisma.category.findMany({
                    where: {
                        store_type_id:
                            store.storeType.id,
                    },

                    orderBy: {
                        createdAt: 'desc',
                    },
                });
        }

        return {
            success: true,
            data: categories,
        };
    }
}
