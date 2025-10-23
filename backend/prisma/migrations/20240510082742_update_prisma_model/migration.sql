/*
  Warnings:

  - You are about to drop the column `photo` on the `MenuItem` table. All the data in the column will be lost.
  - You are about to drop the column `coverPhoto` on the `Restaurant` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "MenuItem" DROP COLUMN "photo",
ADD COLUMN     "image" TEXT;

-- AlterTable
ALTER TABLE "Restaurant" DROP COLUMN "coverPhoto",
ADD COLUMN     "image" TEXT;

-- AlterTable
ALTER TABLE "Vehicle" ALTER COLUMN "type" DROP NOT NULL;

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "image" TEXT,
ALTER COLUMN "age" DROP NOT NULL,
ALTER COLUMN "gender" DROP NOT NULL;
