/*
# Create THE AID marketplace schema

1. New Tables
- `providers` — public directory of vetted service professionals
  (name, role: babysitter|caregiver|cleaner, age, hourly_rate, gender,
   rating, review_count, bio, image_url, location)
- `caregiver_profiles` — one per signed-in caregiver user, linked to auth.users
  (service_type, bio, hourly_rate, availability, location, years_of_experience, skills)
- `appointments` — bookings made by families (owner-scoped to the signed-in user)
  (provider_id, provider_name, provider_role, date, start_time, duration,
   status: pending|confirmed|cancelled, notes)
2. Security
- RLS enabled on all three tables.
- `providers` is intentionally public catalog data: anyone (anon + authenticated) can read.
  Only service_role can insert (seeding is done server-side).
- `caregiver_profiles` and `appointments` are owner-scoped to authenticated users
  via auth.uid(). user_id defaults to auth.uid() so client inserts omit it.
- Grants: SELECT on providers for anon+authenticated; owner-scoped CRUD on the
  other two for authenticated. service_role granted on all tables.
- Serial sequences granted USAGE where inserts happen.
*/

CREATE TABLE IF NOT EXISTS providers (
  id serial PRIMARY KEY,
  name text NOT NULL,
  role text NOT NULL,
  age integer NOT NULL,
  hourly_rate integer NOT NULL,
  gender text NOT NULL,
  rating real DEFAULT 0,
  review_count integer DEFAULT 0,
  bio text NOT NULL,
  image_url text NOT NULL,
  location text NOT NULL
);

CREATE TABLE IF NOT EXISTS caregiver_profiles (
  id serial PRIMARY KEY,
  user_id uuid NOT NULL UNIQUE DEFAULT auth.uid(),
  service_type text NOT NULL DEFAULT 'caregiver',
  bio text NOT NULL DEFAULT '',
  hourly_rate integer NOT NULL DEFAULT 20,
  availability text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  years_of_experience integer NOT NULL DEFAULT 0,
  skills text NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS appointments (
  id serial PRIMARY KEY,
  user_id uuid NOT NULL DEFAULT auth.uid(),
  provider_id integer NOT NULL,
  provider_name text NOT NULL,
  provider_role text NOT NULL,
  date text NOT NULL,
  start_time text NOT NULL,
  duration integer NOT NULL DEFAULT 2,
  status text NOT NULL DEFAULT 'pending',
  notes text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_appointments_user_id ON appointments(user_id);
CREATE INDEX IF NOT EXISTS idx_providers_role ON providers(role);

ALTER TABLE providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE caregiver_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- providers: public read-only catalog
DROP POLICY IF EXISTS "Public can view providers" ON providers;
CREATE POLICY "Public can view providers"
ON providers FOR SELECT
TO anon, authenticated
USING (true);

-- caregiver_profiles: owner-scoped
DROP POLICY IF EXISTS "Users can view own caregiver profile" ON caregiver_profiles;
CREATE POLICY "Users can view own caregiver profile"
ON caregiver_profiles FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own caregiver profile" ON caregiver_profiles;
CREATE POLICY "Users can insert own caregiver profile"
ON caregiver_profiles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own caregiver profile" ON caregiver_profiles;
CREATE POLICY "Users can update own caregiver profile"
ON caregiver_profiles FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- appointments: owner-scoped
DROP POLICY IF EXISTS "Users can view own appointments" ON appointments;
CREATE POLICY "Users can view own appointments"
ON appointments FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own appointments" ON appointments;
CREATE POLICY "Users can insert own appointments"
ON appointments FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own appointments" ON appointments;
CREATE POLICY "Users can update own appointments"
ON appointments FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own appointments" ON appointments;
CREATE POLICY "Users can delete own appointments"
ON appointments FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- Grants
GRANT SELECT ON providers TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON caregiver_profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON appointments TO authenticated;
GRANT USAGE ON SEQUENCE providers_id_seq, caregiver_profiles_id_seq, appointments_id_seq TO authenticated;
GRANT SELECT, INSERT ON providers TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON caregiver_profiles, appointments TO service_role;
GRANT USAGE ON SEQUENCE providers_id_seq, caregiver_profiles_id_seq, appointments_id_seq TO service_role;
