ALTER TABLE notes ADD COLUMN user_id CHAR(36) NULL;
ALTER TABLE notes ADD INDEX idx_notes_user_id (user_id);
