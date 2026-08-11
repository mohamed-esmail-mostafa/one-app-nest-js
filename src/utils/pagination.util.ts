export class PaginationUtil {

    static build(
        page: number,
        limit: number,
        total: number,
    ) {

        return {

            currentPage: page,

            totalPages: Math.ceil(total / limit),

            totalItems: total,

            itemsPerPage: limit,

            hasNextPage: page * limit < total,

            hasPrevPage: page > 1,

        };

    }

}