import { prisma } from '../lib/prisma';

export const productRepository = {
   getProductById(productId: string) {
      return prisma.product.findUnique({ where: { id: productId } });
   },
};
