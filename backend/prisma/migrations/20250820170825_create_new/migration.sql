/*
  Warnings:

  - You are about to drop the column `status` on the `Transaction` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Transaction" DROP COLUMN "status";

-- AlterTable
ALTER TABLE "public"."Vendor" ADD COLUMN     "pending_amount" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "status" "public"."Status" NOT NULL DEFAULT 'Paid',
ADD COLUMN     "total_amount" DOUBLE PRECISION NOT NULL DEFAULT 0;
