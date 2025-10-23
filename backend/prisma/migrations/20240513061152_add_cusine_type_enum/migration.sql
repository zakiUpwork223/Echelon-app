/*
  Warnings:

  - The `cuisineType` column on the `Restaurant` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "CuisineType" AS ENUM ('PAKISTANI', 'FAST_FOOD', 'CHINESE', 'PIZZA', 'BURGERS', 'SHAWARMA', 'PARATHA', 'PARATHA_ROLLS', 'WRAPS', 'PASTA', 'BBQ', 'HALEEM', 'BIRYANI', 'SEAFOOD', 'DESSERTS', 'BROAST', 'HALWA_PURI', 'KARAHI', 'HANDI', 'TEA_COFFEE', 'PULAO', 'SAMOSA', 'CAKES', 'SHAKES', 'STEAK', 'VEGETARIAN', 'WESTERN', 'SAVOURIES', 'QEEMA', 'NIHARI', 'STEAM', 'AMERICAN', 'ARABIAN', 'ICE_CREAM', 'BEVERAGES', 'HEALTHY_FOOD', 'SANDWICHES', 'INDIAN', 'AFGHAN', 'MIDDLE_EASTERN', 'ITALIAN', 'THAI', 'MEXICAN', 'JAPANESE', 'CONTINENTAL', 'FRENCH');

-- AlterTable
ALTER TABLE "Restaurant" DROP COLUMN "cuisineType",
ADD COLUMN     "cuisineType" "CuisineType"[];
