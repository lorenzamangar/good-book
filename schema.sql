-- Create a custom type for variable categories
CREATE TYPE variable_category AS ENUM ('product', 'environment', 'food', 'activity');

-- Create the profiles table
-- This table stores public profile data of your users.
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL PRIMARY KEY,
  display_name TEXT,
  skin_type TEXT,
  diagnosis_note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Set up Row Level Security (RLS)
-- See https://supabase.com/docs/guides/auth/row-level-security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone." ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile." ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile." ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Create the log_entries table
CREATE TABLE log_entries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  log_date DATE NOT NULL,
  overall_rating INT NOT NULL CHECK (overall_rating BETWEEN 1 AND 5),
  itch_level INT NOT NULL CHECK (itch_level BETWEEN 1 AND 10),
  redness_level INT NOT NULL CHECK (redness_level BETWEEN 1 AND 10),
  dryness_level INT NOT NULL CHECK (dryness_level BETWEEN 1 AND 10),
  notes TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, log_date)
);

ALTER TABLE log_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own log entries." ON log_entries
  FOR ALL USING (auth.uid() = user_id);

-- Create the log_variables table
CREATE TABLE log_variables (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  log_entry_id UUID REFERENCES log_entries ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  category variable_category NOT NULL,
  variable_name TEXT NOT NULL,
  value TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE log_variables ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own log variables." ON log_variables
  FOR ALL USING (auth.uid() = user_id);

-- Create the custom_variables table
CREATE TABLE custom_variables (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  category variable_category NOT NULL,
  variable_name TEXT NOT NULL,
  is_favorite BOOLEAN DEFAULT false,
  UNIQUE(user_id, category, variable_name)
);

ALTER TABLE custom_variables ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own custom variables." ON custom_variables
  FOR ALL USING (auth.uid() = user_id);

-- Set up Storage for photos
-- The bucket is private, and policies will grant access to authenticated users for their own folder.
INSERT INTO storage.buckets (id, name, public)
VALUES ('user_photos', 'user_photos', false);

CREATE POLICY "Users can view their own photos."
ON storage.objects FOR SELECT
USING ( auth.uid()::text = (storage.foldername(name))[1] );

CREATE POLICY "Users can upload photos to their own folder."
ON storage.objects FOR INSERT
WITH CHECK ( auth.uid()::text = (storage.foldername(name))[1] );

CREATE POLICY "Users can update their own photos."
ON storage.objects FOR UPDATE
USING ( auth.uid()::text = (storage.foldername(name))[1] );

CREATE POLICY "Users can delete their own photos."
ON storage.objects FOR DELETE
USING ( auth.uid()::text = (storage.foldername(name))[1] );

-- Function to automatically update `updated_at` timestamps
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_log_entries_update
  BEFORE UPDATE ON log_entries
  FOR EACH ROW
  EXECUTE PROCEDURE handle_updated_at();