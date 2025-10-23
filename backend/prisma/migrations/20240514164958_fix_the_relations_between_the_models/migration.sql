/*
  Warnings:

  - The values [Refurbished] on the enum `VehicleCondition` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the `_MenuItemToOrder` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[customerId]` on the table `Cart` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[orderId]` on the table `Delivery` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[cartId]` on the table `Order` will be added. If there are existing duplicate values, this will fail.
  - Made the column `cartId` on table `Order` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "VehicleCondition_new" AS ENUM ('NEW', 'USED', 'REFURBISHED');
ALTER TABLE "Vehicle" ALTER COLUMN "condition" TYPE "VehicleCondition_new" USING ("condition"::text::"VehicleCondition_new");
ALTER TYPE "VehicleCondition" RENAME TO "VehicleCondition_old";
ALTER TYPE "VehicleCondition_new" RENAME TO "VehicleCondition";
DROP TYPE "VehicleCondition_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "Order" DROP CONSTRAINT "Order_cartId_fkey";

-- DropForeignKey
ALTER TABLE "_MenuItemToOrder" DROP CONSTRAINT "_MenuItemToOrder_A_fkey";

-- DropForeignKey
ALTER TABLE "_MenuItemToOrder" DROP CONSTRAINT "_MenuItemToOrder_B_fkey";

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "isDelivery" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "isPickup" BOOLEAN NOT NULL DEFAULT false,
ALTER COLUMN "cartId" SET NOT NULL;

-- DropTable
DROP TABLE "_MenuItemToOrder";

-- CreateIndex
CREATE UNIQUE INDEX "Cart_customerId_key" ON "Cart"("customerId");

-- CreateIndex
CREATE UNIQUE INDEX "Delivery_orderId_key" ON "Delivery"("orderId");

-- CreateIndex
CREATE UNIQUE INDEX "Order_cartId_key" ON "Order"("cartId");

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_cartId_fkey" FOREIGN KEY ("cartId") REFERENCES "Cart"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
