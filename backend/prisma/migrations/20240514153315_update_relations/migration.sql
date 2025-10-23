/*
  Warnings:

  - You are about to drop the column `menuItemId` on the `MenuItemVariation` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "MenuItemVariation" DROP CONSTRAINT "MenuItemVariation_menuItemId_fkey";

-- AlterTable
ALTER TABLE "MenuItemVariation" DROP COLUMN "menuItemId";
