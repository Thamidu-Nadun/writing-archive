CREATE TABLE `content` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`type` text NOT NULL,
	`content` text NOT NULL,
	`notes` text,
	`created_at` integer NOT NULL,
	`likes` integer DEFAULT 0,
	`views` integer DEFAULT 0,
	`visibility` text DEFAULT 'public' NOT NULL,
	`is_featured` integer DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE `songs` (
	`content_id` integer PRIMARY KEY,
	`album_cover` text NOT NULL,
	`audio_url` text NOT NULL,
	CONSTRAINT `fk_songs_content_id_content_id_fk` FOREIGN KEY (`content_id`) REFERENCES `content`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `poems` (
	`content_id` integer PRIMARY KEY,
	CONSTRAINT `fk_poems_content_id_content_id_fk` FOREIGN KEY (`content_id`) REFERENCES `content`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `writing` (
	`content_id` integer PRIMARY KEY,
	CONSTRAINT `fk_writing_content_id_content_id_fk` FOREIGN KEY (`content_id`) REFERENCES `content`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`username` text NOT NULL,
	`password_hash` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `comments` (
	`comment_id` integer PRIMARY KEY AUTOINCREMENT,
	`username` text NOT NULL,
	`message` text NOT NULL,
	`created_at` integer NOT NULL,
	`content_id` integer NOT NULL,
	CONSTRAINT `fk_comments_content_id_content_id_fk` FOREIGN KEY (`content_id`) REFERENCES `content`(`id`) ON DELETE CASCADE
);
