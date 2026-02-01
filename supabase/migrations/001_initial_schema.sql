-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types
CREATE TYPE goal_type AS ENUM ('lose_weight', 'gain_muscle', 'maintain', 'general_fitness');
CREATE TYPE fitness_level AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE training_location AS ENUM ('home', 'gym');
CREATE TYPE equipment_type AS ENUM ('none', 'dumbbells', 'bands', 'full_gym');
CREATE TYPE sex_type AS ENUM ('male', 'female', 'other');
CREATE TYPE meal_type AS ENUM ('breakfast', 'snack1', 'lunch', 'snack2', 'dinner');

-- Profiles table
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    name TEXT,
    avatar_url TEXT,
    onboarding_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Health profiles table
CREATE TABLE health_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    age INTEGER NOT NULL CHECK (age >= 13 AND age <= 120),
    sex sex_type,
    height_cm NUMERIC NOT NULL CHECK (height_cm >= 100 AND height_cm <= 250),
    weight_kg NUMERIC NOT NULL CHECK (weight_kg >= 30 AND weight_kg <= 300),
    bmi NUMERIC,
    bmr NUMERIC,
    tdee NUMERIC,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id)
);

-- Goals table
CREATE TABLE goals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    goal_type goal_type NOT NULL,
    target_weeks INTEGER NOT NULL CHECK (target_weeks >= 4 AND target_weeks <= 12),
    workout_days_per_week INTEGER NOT NULL CHECK (workout_days_per_week >= 2 AND workout_days_per_week <= 6),
    session_minutes INTEGER NOT NULL CHECK (session_minutes >= 20 AND session_minutes <= 90),
    fitness_level fitness_level NOT NULL,
    training_location training_location NOT NULL,
    equipment equipment_type NOT NULL,
    dietary_preferences TEXT[] DEFAULT ARRAY['halal'],
    allergies TEXT[] DEFAULT ARRAY[]::TEXT[],
    excluded_foods TEXT[] DEFAULT ARRAY[]::TEXT[],
    injuries_or_conditions TEXT,
    calorie_target INTEGER,
    protein_g INTEGER,
    carbs_g INTEGER,
    fat_g INTEGER,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Plans table
CREATE TABLE plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    goal_id UUID NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
    week_number INTEGER NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Workout days table
CREATE TABLE workout_days (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    plan_id UUID NOT NULL REFERENCES plans(id) ON DELETE CASCADE,
    day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
    workout_type TEXT NOT NULL,
    focus_area TEXT NOT NULL,
    duration_minutes INTEGER NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Workout items table
CREATE TABLE workout_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workout_day_id UUID NOT NULL REFERENCES workout_days(id) ON DELETE CASCADE,
    exercise_name TEXT NOT NULL,
    sets INTEGER NOT NULL,
    reps TEXT NOT NULL,
    rest_seconds INTEGER NOT NULL,
    notes TEXT,
    order_index INTEGER NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Meal days table
CREATE TABLE meal_days (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    plan_id UUID NOT NULL REFERENCES plans(id) ON DELETE CASCADE,
    day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
    total_calories INTEGER DEFAULT 0,
    total_protein INTEGER DEFAULT 0,
    total_carbs INTEGER DEFAULT 0,
    total_fat INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Meal items table
CREATE TABLE meal_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    meal_day_id UUID NOT NULL REFERENCES meal_days(id) ON DELETE CASCADE,
    meal_type meal_type NOT NULL,
    meal_name TEXT NOT NULL,
    description TEXT,
    calories INTEGER NOT NULL,
    protein_g INTEGER NOT NULL,
    carbs_g INTEGER NOT NULL,
    fat_g INTEGER NOT NULL,
    ingredients TEXT[] DEFAULT ARRAY[]::TEXT[],
    alternatives TEXT[] DEFAULT ARRAY[]::TEXT[],
    is_halal BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Check-ins table
CREATE TABLE checkins (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    plan_id UUID NOT NULL REFERENCES plans(id) ON DELETE CASCADE,
    week_number INTEGER NOT NULL,
    weight_kg NUMERIC NOT NULL CHECK (weight_kg >= 30 AND weight_kg <= 300),
    workout_adherence_percent INTEGER NOT NULL CHECK (workout_adherence_percent >= 0 AND workout_adherence_percent <= 100),
    nutrition_adherence_percent INTEGER NOT NULL CHECK (nutrition_adherence_percent >= 0 AND nutrition_adherence_percent <= 100),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Exercise templates table (for seed data)
CREATE TABLE exercise_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    muscle_groups TEXT[] NOT NULL,
    equipment_needed equipment_type[] NOT NULL,
    difficulty fitness_level NOT NULL,
    instructions TEXT NOT NULL,
    is_home_friendly BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Meal templates table (for seed data)
CREATE TABLE meal_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    meal_type meal_type NOT NULL,
    calories INTEGER NOT NULL,
    protein_g INTEGER NOT NULL,
    carbs_g INTEGER NOT NULL,
    fat_g INTEGER NOT NULL,
    ingredients TEXT[] NOT NULL,
    instructions TEXT NOT NULL,
    is_halal BOOLEAN DEFAULT TRUE,
    dietary_tags TEXT[] DEFAULT ARRAY[]::TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_health_profiles_user ON health_profiles(user_id);
CREATE INDEX idx_goals_user ON goals(user_id);
CREATE INDEX idx_goals_active ON goals(user_id, is_active);
CREATE INDEX idx_plans_user ON plans(user_id);
CREATE INDEX idx_plans_active ON plans(user_id, is_active);
CREATE INDEX idx_workout_days_plan ON workout_days(plan_id);
CREATE INDEX idx_workout_items_day ON workout_items(workout_day_id);
CREATE INDEX idx_meal_days_plan ON meal_days(plan_id);
CREATE INDEX idx_meal_items_day ON meal_items(meal_day_id);
CREATE INDEX idx_checkins_user ON checkins(user_id);

-- Function to auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email)
    VALUES (NEW.id, NEW.email);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add updated_at triggers
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_health_profiles_updated_at
    BEFORE UPDATE ON health_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_goals_updated_at
    BEFORE UPDATE ON goals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_plans_updated_at
    BEFORE UPDATE ON plans
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
