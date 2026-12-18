PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_users_table` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text,
	`content` text,
	`color` text NOT NULL,
	`createdDate` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')) NOT NULL,
	`updatedDate` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')) NOT NULL,
	`reminderDate` text,
	`pinned` integer DEFAULT false NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_users_table`("id", "title", "content", "color", "createdDate", "updatedDate", "reminderDate", "pinned") SELECT "id", "title", "content", "color", "createdDate", "updatedDate", "reminderDate", "pinned" FROM `users_table`;--> statement-breakpoint
DROP TABLE `users_table`;--> statement-breakpoint
ALTER TABLE `__new_users_table` RENAME TO `users_table`;--> statement-breakpoint
PRAGMA foreign_keys=ON;