/*
  Warnings:

  - You are about to drop the column `cartItemId` on the `ItemVariation` table. All the data in the column will be lost.
  - You are about to drop the column `orderItemId` on the `ItemVariation` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "ItemVariation" DROP CONSTRAINT "ItemVariation_cartItemId_fkey";

-- DropForeignKey
ALTER TABLE "ItemVariation" DROP CONSTRAINT "ItemVariation_orderItemId_fkey";

-- AlterTable
ALTER TABLE "ItemVariation" DROP COLUMN "cartItemId",
DROP COLUMN "orderItemId";
