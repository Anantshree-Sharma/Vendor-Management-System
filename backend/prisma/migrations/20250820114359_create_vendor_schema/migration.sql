-- CreateTable
CREATE TABLE "public"."Vendor" (
    "vendor_id" SERIAL NOT NULL,
    "vendor_name" TEXT NOT NULL,
    "vendor_contact_number" TEXT NOT NULL,
    "vendor_address" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Vendor_pkey" PRIMARY KEY ("vendor_id")
);
