import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class StoreQueryService {
    constructor(private prisma: PrismaService) { }


    // async getCategories(storeId: number) {
    //     const store = await this.prisma.store.findUnique({
    //         where: {
    //             id: storeId,
    //         },
    //     });

    //     if (!store) {
    //         throw new NotFoundException('Store not found');
    //     }

    //     const storeCategories =
    //         await this.prisma.storeCategory.findMany({
    //             where: {
    //                 store_id: storeId,
    //             },
    //             include: {
    //                 category: {
    //                     // include: {
    //                     //     products: true,
    //                     // },
    //                 },
    //             },
    //             orderBy: {
    //                 createdAt: 'desc',
    //             },
    //         });

    //     const categories = storeCategories.map(
    //         (item) => item.category,
    //     );

    //     return {
    //         success: true,
    //         // count: categories.length,
    //         data: categories,
    //     };
    // }

    async getCategories(storeId: number) {

        const store =
            await this.prisma.store.findUnique({
                where: {
                    id: storeId
                },
                include: {
                    storeCategories: {
                        include: {
                            category: true
                        },
                        orderBy: {
                            createdAt: 'desc'
                        }
                    }

                }

            });
        if (!store) { throw new NotFoundException('Store not found') }



        const categories =
            store.storeCategories.map(
                item => item.category
            );



        return {
            success: true,
            data: categories
        };

    }


    async assignCategories(
        storeId: number,
        categoryIds: number[],
    ) {
        const store = await this.prisma.store.findUnique({
            where: {
                id: storeId,
            },
            include: {
                storeType: true,
            },
        });

        if (!store) {
            throw new NotFoundException(
                'Store not found',
            );
        }

        const categories =
            await this.prisma.category.findMany({
                where: {
                    id: {
                        in: categoryIds,
                    },
                    store_type_id: store.storeType.id,
                },
            });

        if (categories.length !== categoryIds.length) {
            throw new BadRequestException(
                'Some categories do not exist or do not belong to the store type',
            );
        }

        await this.prisma.storeCategory.deleteMany({
            where: {
                store_id: storeId,
            },
        });

        const storeCategories =
            await this.prisma.storeCategory.createMany({
                data: categoryIds.map((categoryId) => ({
                    store_id: storeId,
                    category_id: categoryId,
                })),
            });

        return {
            success: true,
            data: storeCategories,
        };
    }


    async getProducts(storeId: number) {
        const store = await this.prisma.store.findUnique({
            where: {
                id: storeId,
            },
        });

        if (!store) {
            throw new NotFoundException(
                'Store not found',
            );
        }

        const products =
            await this.prisma.product.findMany({
                where: {
                    store_id: storeId,
                },
                include: {
                    category: {
                        select: {
                            id: true,
                            name: true,
                            description: true,
                        },
                    },
                    attributeValues: {
                        include: {
                            attribute: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: 'desc',
                },
            });

        const transformedProducts = products.map(
            (product) => {
                const {
                    attributeValues,
                    ...productData
                } = product;

                const attributesMap = new Map();

                attributeValues.forEach((av) => {
                    if (
                        !attributesMap.has(
                            av.attribute_id,
                        )
                    ) {
                        attributesMap.set(
                            av.attribute_id,
                            {
                                id: av.attribute.id,
                                name: av.attribute.name,
                                createdAt:
                                    av.attribute.createdAt,
                                updatedAt:
                                    av.attribute.updatedAt,
                                values: [],
                            },
                        );
                    }

                    const {
                        attribute,
                        ...valueData
                    } = av;

                    attributesMap
                        .get(av.attribute_id)
                        .values.push(valueData);
                });

                return {
                    ...productData,
                    attributes: Array.from(
                        attributesMap.values(),
                    ),
                };
            },
        );

        return {
            success: true,
            store: {
                id: store.id,
                name: store.name,
            },
            count: transformedProducts.length,
            data: transformedProducts,
        };
    }



    async getByStoreType(storeTypeId: number) {
        const storeType =
            await this.prisma.storeType.findUnique({
                where: {
                    id: storeTypeId,
                },
            });

        if (!storeType) {
            throw new NotFoundException(
                'Store type not found',
            );
        }

        const stores =
            await this.prisma.store.findMany({
                where: {
                    store_type_id: storeTypeId,
                    is_active: true,
                },
                orderBy: [
                    {
                        is_featured: 'desc',
                    },
                    {
                        rating: 'desc',
                    },
                    {
                        createdAt: 'desc',
                    },
                ],
                include: {
                    storeType: true,
                    user: true,
                    reviews: {
                        take: 5,
                    },
                },
            });

        return {
            success: true,
            message:
                'Stores retrieved successfully',
            data: {
                storeType,
                stores,
                total: stores.length,
            },
        };
    }



    async getFeaturedStores(placeId: number) {
        if (!placeId) {
            throw new BadRequestException(
                'place_id is required',
            );
        }

        const stores = await this.prisma.store.findMany({
            where: {
                place_id: placeId,
                is_active: true,
                is_featured: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        const ratings =
            await this.prisma.review.groupBy({
                by: ['store_id'],
                _count: {
                    _all: true,
                },
                _avg: {
                    rating: true,
                },
            });

        const formattedStores = stores.map(
            (store) => {
                const rating = ratings.find(
                    (r) => r.store_id === store.id,
                );

                return {
                    ...store,
                    total_reviews:
                        rating?._count._all ?? 0,
                    avg_rating: rating?._avg.rating
                        ? Number(
                            rating._avg.rating.toFixed(1),
                        )
                        : 0,
                };
            },
        );

        return {
            success: true,
            data: formattedStores,
        };
    }

}
