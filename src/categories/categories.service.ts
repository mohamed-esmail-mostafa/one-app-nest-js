import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { CloudinaryService } from '../cloudinary/cloudinary.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
    constructor(
        private prisma: PrismaService,
        private cloudinary: CloudinaryService,
    ) { }


    async findAll() {
        const categories =
            await this.prisma.category.findMany({
                orderBy: {
                    createdAt: 'desc',
                },
            });

        return {
            success: true,
            data: categories,
        };
    }


    async findOne(id: number) {
        const category =
            await this.prisma.category.findUnique({
                where: { id },
            });

        if (!category) {
            throw new NotFoundException(
                'Category not found',
            );
        }

        return {
            success: true,
            data: category,
        };
    }

    async create(
        dto: CreateCategoryDto,
        file?: Express.Multer.File,
    ) {
        const storeType =
            await this.prisma.storeType.findUnique({
                where: {
                    id: dto.store_type_id,
                },
            });

        if (!storeType) {
            throw new NotFoundException(
                'Store type not found',
            );
        }

        const existingCategory =
            await this.prisma.category.findFirst({
                where: {
                    name: dto.name,
                    store_type_id: dto.store_type_id,
                },
            });

        if (existingCategory) {
            throw new ConflictException(
                'Category already exists for this store type',
            );
        }

        let imageUrl = dto.image;
        let public_image_id = null;

        if (file) {
            const upload: any =
                await this.cloudinary.uploadImage(
                    file,
                );

            imageUrl = upload.secure_url;
            public_image_id = upload.public_id;
        }

        const category =
            await this.prisma.category.create({
                data: {
                    name: dto.name,
                    description: dto.description,
                    store_type_id: dto.store_type_id,
                    image: imageUrl,
                    public_image_id: public_image_id,
                },
            });

        return {
            success: true,
            data: category,
        };
    }

    async update(
        id: number,
        dto: UpdateCategoryDto,
        file?: Express.Multer.File,
    ) {
        const category =
            await this.prisma.category.findUnique({
                where: { id },
            });

        if (!category) {
            throw new NotFoundException(
                'Category not found',
            );
        }

        if (dto.store_type_id) {
            const storeType =
                await this.prisma.storeType.findUnique({
                    where: {
                        id: dto.store_type_id,
                    },
                });

            if (!storeType) {
                throw new NotFoundException(
                    'Store type not found',
                );
            }
        }

        if (dto.name || dto.store_type_id) {
            const existingCategory =
                await this.prisma.category.findFirst({
                    where: {
                        name:
                            dto.name ?? category.name,

                        store_type_id:
                            dto.store_type_id ??
                            category.store_type_id,

                        NOT: {
                            id,
                        },
                    },
                });

            if (existingCategory) {
                throw new ConflictException(
                    'Category already exists for this store type',
                );
            }
        }

        let imageUrl =  dto.image ?? category.image;
        let public_image_id = category.public_image_id;

        if (file) {
            const upload: any =
                await this.cloudinary.uploadImage(
                    file,
                );

            imageUrl = upload.secure_url;
            public_image_id = upload.public_id;

             if ( category.public_image_id ) {
                await this.cloudinary.deleteImage(
                    category.public_image_id,
                );
             }
        }

        const updated =
            await this.prisma.category.update({
                where: { id },

                data: {
                    name:
                        dto.name ?? category.name,

                    description:
                        dto.description ??
                        category.description,

                    store_type_id:
                        dto.store_type_id ??
                        category.store_type_id,

                    image: imageUrl,
                    public_image_id: public_image_id,
                },
            });

        return {
            success: true,
            data: updated,
        };
    }


    async remove(id: number) {
        const category =
            await this.prisma.category.findUnique({
                where: { id },
            });

        if (!category) {
            throw new NotFoundException(
                'Category not found',
            );
        }

        await this.prisma.category.delete({
            where: { id },
        });

        if ( category.public_image_id ) {
            await this.cloudinary.deleteImage(
                category.public_image_id,
            );
        }

        return {
            success: true,
        };
    }

   
   
  
}
