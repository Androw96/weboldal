CREATE TABLE `accommodation_requests` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`accommodation_needed` text NOT NULL,
	`guests` integer NOT NULL,
	`notes` text,
	`created_at` text NOT NULL
);
