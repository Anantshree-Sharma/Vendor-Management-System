-- CreateEnum
CREATE TYPE "public"."Status" AS ENUM ('Paid', 'Pending', 'Partial');

-- CreateTable
CREATE TABLE "public"."Transaction" (
    "transaction_id" SERIAL NOT NULL,
    "bill_amount" DOUBLE PRECISION NOT NULL,
    "transaction_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "bill_file_url" TEXT,
    "status" "public"."Status" NOT NULL DEFAULT 'Pending',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "vendor_id" INTEGER NOT NULL,

    CONSTRAINT "Transaction_pkey" PRIMARY KEY ("transaction_id")
);

-- AddForeignKey
ALTER TABLE "public"."Transaction" ADD CONSTRAINT "Transaction_vendor_id_fkey" FOREIGN KEY ("vendor_id") REFERENCES "public"."Vendor"("vendor_id") ON DELETE CASCADE ON UPDATE CASCADE;
