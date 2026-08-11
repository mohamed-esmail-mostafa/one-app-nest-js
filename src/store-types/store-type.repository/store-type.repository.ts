import { Injectable } from '@nestjs/common';
import { CloudinaryService } from '../../cloudinary/cloudinary.service';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class StoreTypeRepository {

    constructor(
        private prisma: PrismaService,
        private cloudinary: CloudinaryService
    ) { }

    async getAll() {
        const storeTypes = await this.prisma.storeType.findMany({
            orderBy: {
                name_en: 'asc',
            },
        });

        return storeTypes;
    }


    findById(id: number) {
        return this.prisma.storeType.findUnique({
            where: { id },
        });
    }

    create(data: any) {
        return this.prisma.storeType.create({
            data,
        });
    }


    update(id: number, data: any) {
        return this.prisma.storeType.update({
            where: { id },
            data,
        });
    }


    delete(id: number) {
        return this.prisma.storeType.delete({
            where: { id },
        });
    }

}
