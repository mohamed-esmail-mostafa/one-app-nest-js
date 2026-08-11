export class ProductMapper {
  static format(product: any) {
    const attributesMap = new Map<number, any>();

    product.attributeValues.forEach((value: any) => {
      const attributeId = value.attribute.id;

      if (!attributesMap.has(attributeId)) {
        attributesMap.set(attributeId, {
          ...value.attribute,
          values: [],
        });
      }

      attributesMap.get(attributeId).values.push({
        id: value.id,
        value: value.value,
        price: value.price,
        attribute_id: value.attribute_id,
        product_id: value.product_id,
        createdAt: value.createdAt,
        updatedAt: value.updatedAt,
      });
    });

    return {
      ...product,
      attributes: [...attributesMap.values()],
      attributeValues: undefined,
    };
  }

  static formatMany(products: any[]) {
    return products.map(this.format);
  }
}