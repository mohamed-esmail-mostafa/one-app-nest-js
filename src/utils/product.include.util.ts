export const PRODUCT_INCLUDE = {
    category: {
        select: {
            id: true,
            name: true,
        },
    },

    store: {
        select: {
            id: true,
            name: true,
            logo: true,
            rating: true,
        },
    },

    attributeValues: {
        include: {
            attribute: true,
        },
    },
};