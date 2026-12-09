import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`brand\` ADD \`signup_popup_enabled\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`brand\` ADD \`signup_popup_image_id\` integer REFERENCES media(id);`)
  await db.run(sql`CREATE INDEX \`brand_signup_popup_image_idx\` ON \`brand\` (\`signup_popup_image_id\`);`)
  await db.run(sql`ALTER TABLE \`brand_locales\` ADD \`signup_popup_title\` text;`)
  await db.run(sql`ALTER TABLE \`brand_locales\` ADD \`signup_popup_text\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_brand\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`background_audio_id\` integer,
  	\`home_button_url\` text DEFAULT '/pages/about-us',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`background_audio_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_brand\`("id", "background_audio_id", "home_button_url", "updated_at", "created_at") SELECT "id", "background_audio_id", "home_button_url", "updated_at", "created_at" FROM \`brand\`;`)
  await db.run(sql`DROP TABLE \`brand\`;`)
  await db.run(sql`ALTER TABLE \`__new_brand\` RENAME TO \`brand\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`brand_background_audio_idx\` ON \`brand\` (\`background_audio_id\`);`)
  await db.run(sql`ALTER TABLE \`brand_locales\` DROP COLUMN \`signup_popup_title\`;`)
  await db.run(sql`ALTER TABLE \`brand_locales\` DROP COLUMN \`signup_popup_text\`;`)
}
