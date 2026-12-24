CREATE TABLE `releases` (
	`id` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`title` text NOT NULL,
	`revision` text NOT NULL,
	`mode` text NOT NULL,
	`created` integer NOT NULL,
	`opens` integer NOT NULL,
	`closes` integer NOT NULL,
	`repeat` integer NOT NULL,
	`active` integer NOT NULL,
	`payload` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `responses` (
	`release` text NOT NULL,
	`sid` text NOT NULL,
	`received` integer NOT NULL,
	`payload` text NOT NULL,
	PRIMARY KEY(`release`, `sid`),
	FOREIGN KEY (`release`) REFERENCES `releases`(`id`) ON UPDATE no action ON DELETE no action
);
ALTER TABLE responses ADD COLUMN expires integer;
ALTER TABLE responses ADD COLUMN until_ms integer;
ALTER TABLE responses ADD COLUMN receipt text;
CREATE INDEX response_expiry ON responses(expires);
CREATE UNIQUE INDEX response_receipt ON responses(release, receipt);
