/*
  Warnings:

  - You are about to drop the `Tokens` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "public"."Provider" AS ENUM ('GMAIL', 'MICROSOFT');

-- CreateEnum
CREATE TYPE "public"."Connection" AS ENUM ('CONNECTED', 'DISCONNECTED');

-- DropForeignKey
ALTER TABLE "public"."Tokens" DROP CONSTRAINT "Tokens_integrationId_fkey";

-- AlterTable
ALTER TABLE "public"."Integration" ADD COLUMN     "connection" "public"."Connection" NOT NULL DEFAULT 'DISCONNECTED',
ADD COLUMN     "provider" "public"."Provider" NOT NULL DEFAULT 'GMAIL';

-- DropTable
DROP TABLE "public"."Tokens";
