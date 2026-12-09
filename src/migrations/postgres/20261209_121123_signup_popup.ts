import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "brand" ADD COLUMN "signup_popup_enabled" boolean DEFAULT true;
  ALTER TABLE "brand" ADD COLUMN "signup_popup_image_id" integer;
  ALTER TABLE "brand_locales" ADD COLUMN "signup_popup_title" varchar;
  ALTER TABLE "brand_locales" ADD COLUMN "signup_popup_text" varchar;
  ALTER TABLE "brand" ADD CONSTRAINT "brand_signup_popup_image_id_media_id_fk" FOREIGN KEY ("signup_popup_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "brand_signup_popup_image_idx" ON "brand" USING btree ("signup_popup_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "brand" DROP CONSTRAINT "brand_signup_popup_image_id_media_id_fk";
  
  DROP INDEX "brand_signup_popup_image_idx";
  ALTER TABLE "brand" DROP COLUMN "signup_popup_enabled";
  ALTER TABLE "brand" DROP COLUMN "signup_popup_image_id";
  ALTER TABLE "brand_locales" DROP COLUMN "signup_popup_title";
  ALTER TABLE "brand_locales" DROP COLUMN "signup_popup_text";`)
}
