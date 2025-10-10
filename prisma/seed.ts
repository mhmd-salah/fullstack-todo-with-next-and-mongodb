import { prisma } from "./../lib/prisma";
import { faker } from "@faker-js/faker";

async function main() {
  const data = Array.from({ length: 21 }, () => ({
    title: faker.lorem.sentence(),
    body: faker.lorem.paragraph(),
  }));
  
  console.log(data.length)
  await prisma.todo.createMany({data})

}

main()
  .catch(async (e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
