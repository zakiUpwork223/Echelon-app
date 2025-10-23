/*
  Warnings:

  - You are about to drop the `MenuItemVariation` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "MenuItemVariation" DROP CONSTRAINT "MenuItemVariation_cartItemId_fkey";

-- DropForeignKey
ALTER TABLE "MenuItemVariation" DROP CONSTRAINT "MenuItemVariation_orderItemId_fkey";

-- DropTable
DROP TABLE "MenuItemVariation";

-- CreateTable
CREATE TABLE "CartItemVariation" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "type" "VariationType" NOT NULL,
    "cartItemId" TEXT,
    "orderItemId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CartItemVariation_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "CartItemVariation" ADD CONSTRAINT "CartItemVariation_cartItemId_fkey" FOREIGN KEY ("cartItemId") REFERENCES "CartItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CartItemVariation" ADD CONSTRAINT "CartItemVariation_orderItemId_fkey" FOREIGN KEY ("orderItemId") REFERENCES "OrderItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;
