/*
  Warnings:

  - Added the required column `scope` to the `Token` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Token" ADD COLUMN     "expiry_date" BIGINT,
ADD COLUMN     "id_token" TEXT,
ADD COLUMN     "scope" TEXT NOT NULL,
ADD COLUMN     "token_type" TEXT;
