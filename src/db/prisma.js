import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient(); // ORM



// Encerrando o DB:
process.on("beforeExit", async ()=>{
    await prisma.$disconnect();
})