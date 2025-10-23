/*
  Warnings:

  - The `cuisineType` column on the `Restaurant` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Restaurant" DROP COLUMN "cuisineType",
ADD COLUMN     "cuisineType" "FoodCategory"[];

-- DropEnum
DROP TYPE "CuisineType";
