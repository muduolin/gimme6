CREATE TABLE `mailing_list` (
	`email` text PRIMARY KEY NOT NULL,
	`consented_at` text NOT NULL,
	`source` text DEFAULT 'website' NOT NULL
);
