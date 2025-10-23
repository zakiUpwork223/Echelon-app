/*
  Warnings:

  - You are about to drop the column `locationId` on the `Restaurant` table. All the data in the column will be lost.
  - The `cuisineType` column on the `Restaurant` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[restaurantId]` on the table `Location` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `restaurantId` to the `Location` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "FoodCategory" ADD VALUE 'PARATHA_ROLLS';
ALTER TYPE "FoodCategory" ADD VALUE 'HALEEM';
ALTER TYPE "FoodCategory" ADD VALUE 'BROAST';
ALTER TYPE "FoodCategory" ADD VALUE 'HALWA_PURI';
ALTER TYPE "FoodCategory" ADD VALUE 'KARAHI';
ALTER TYPE "FoodCategory" ADD VALUE 'HANDI';
ALTER TYPE "FoodCategory" ADD VALUE 'PULAO';
ALTER TYPE "FoodCategory" ADD VALUE 'SAMOSA';
ALTER TYPE "FoodCategory" ADD VALUE 'SHAKES';
ALTER TYPE "FoodCategory" ADD VALUE 'STEAK';
ALTER TYPE "FoodCategory" ADD VALUE 'VEGETARIAN';
ALTER TYPE "FoodCategory" ADD VALUE 'WESTERN';
ALTER TYPE "FoodCategory" ADD VALUE 'SAVOURIES';
ALTER TYPE "FoodCategory" ADD VALUE 'QEEMA';
ALTER TYPE "FoodCategory" ADD VALUE 'NIHARI';
ALTER TYPE "FoodCategory" ADD VALUE 'STEAM';
ALTER TYPE "FoodCategory" ADD VALUE 'AMERICAN';
ALTER TYPE "FoodCategory" ADD VALUE 'ARABIAN';

-- DropForeignKey
ALTER TABLE "Restaurant" DROP CONSTRAINT "Restaurant_locationId_fkey";

-- AlterTable
ALTER TABLE "Location" ADD COLUMN     "restaurantId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Restaurant" DROP COLUMN "locationId",
DROP COLUMN "cuisineType",
ADD COLUMN     "cuisineType" "FoodCategory"[];

-- CreateIndex
CREATE UNIQUE INDEX "Location_restaurantId_key" ON "Location"("restaurantId");

-- AddForeignKey
ALTER TABLE "Location" ADD CONSTRAINT "Location_restaurantId_fkey" FOREIGN KEY ("restaurantId") REFERENCES "Restaurant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
