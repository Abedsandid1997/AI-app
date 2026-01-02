import { PrismaClient } from '../generated/prisma/client';

const prisma = new PrismaClient();

const productsData = [
   {
      name: 'Wireless Headphones',
      description: 'High-quality wireless headphones with noise cancellation.',
      price: 199.99,
   },
   {
      name: 'Smart Watch',
      description:
         'Track your fitness, notifications and more with this sleek smartwatch.',
      price: 149.99,
   },
   {
      name: 'Gaming Laptop',
      description:
         'Powerful gaming laptop with high refresh rate screen and RTX GPU.',
      price: 1299.99,
   },
   {
      name: 'Electric Toothbrush',
      description:
         'Keep your teeth clean with this rechargeable electric toothbrush.',
      price: 59.99,
   },
   {
      name: 'Coffee Maker',
      description:
         'Brew perfect coffee every morning with this programmable coffee maker.',
      price: 89.99,
   },
];

const reviewsData = [
   'Absolutely love it, highly recommend!',
   'Works as expected, good value for money.',
   'Not bad, but could be better.',
   'Exceeded my expectations, fantastic quality!',
   'Would not buy again, disappointed with the product.',
];

async function seed() {
   // Rensa databasen
   await prisma.review.deleteMany();
   await prisma.summary.deleteMany();
   await prisma.product.deleteMany();

   for (const productInfo of productsData) {
      // Skapa produkt
      const product = await prisma.product.create({
         data: {
            name: productInfo.name,
            description: productInfo.description,
            price: productInfo.price,
         },
      });

      // Skapa 5 reviews för produkten
      for (let j = 0; j < 5; j++) {
         await prisma.review.create({
            data: {
               author: `User${j + 1}`,
               rating: Math.floor(Math.random() * 5) + 1, // 1–5 stjärnor
               content: reviewsData[j]!,
               productId: product.id,
            },
         });
      }
   }

   console.log('✅ Seed complete: 5 products with 5 reviews each created');
}

seed()
   .catch(console.error)
   .finally(async () => {
      await prisma.$disconnect();
   });
