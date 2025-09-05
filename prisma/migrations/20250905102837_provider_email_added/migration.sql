/*
  Warnings:

  - A unique constraint covering the columns `[providerEmail]` on the table `Integration` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `providerEmail` to the `Integration` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "public"."Integration_userId_provider_key";

-- AlterTable
ALTER TABLE "public"."Integration" ADD COLUMN     "providerEmail" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Integration_providerEmail_key" ON "public"."Integration"("providerEmail");
