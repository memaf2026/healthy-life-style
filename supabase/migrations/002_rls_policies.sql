-- Enable Row Level Security on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_days ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE meal_days ENABLE ROW LEVEL SECURITY;
ALTER TABLE meal_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE meal_templates ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
    ON profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON profiles FOR UPDATE
    USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
    ON profiles FOR INSERT
    WITH CHECK (auth.uid() = id);

-- Health profiles policies
CREATE POLICY "Users can view own health profile"
    ON health_profiles FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own health profile"
    ON health_profiles FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own health profile"
    ON health_profiles FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own health profile"
    ON health_profiles FOR DELETE
    USING (auth.uid() = user_id);

-- Goals policies
CREATE POLICY "Users can view own goals"
    ON goals FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own goals"
    ON goals FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own goals"
    ON goals FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own goals"
    ON goals FOR DELETE
    USING (auth.uid() = user_id);

-- Plans policies
CREATE POLICY "Users can view own plans"
    ON plans FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own plans"
    ON plans FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own plans"
    ON plans FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own plans"
    ON plans FOR DELETE
    USING (auth.uid() = user_id);

-- Workout days policies
CREATE POLICY "Users can view own workout days"
    ON workout_days FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM plans
            WHERE plans.id = workout_days.plan_id
            AND plans.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own workout days"
    ON workout_days FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM plans
            WHERE plans.id = workout_days.plan_id
            AND plans.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can update own workout days"
    ON workout_days FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM plans
            WHERE plans.id = workout_days.plan_id
            AND plans.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can delete own workout days"
    ON workout_days FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM plans
            WHERE plans.id = workout_days.plan_id
            AND plans.user_id = auth.uid()
        )
    );

-- Workout items policies
CREATE POLICY "Users can view own workout items"
    ON workout_items FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM workout_days
            JOIN plans ON plans.id = workout_days.plan_id
            WHERE workout_days.id = workout_items.workout_day_id
            AND plans.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own workout items"
    ON workout_items FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM workout_days
            JOIN plans ON plans.id = workout_days.plan_id
            WHERE workout_days.id = workout_items.workout_day_id
            AND plans.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can update own workout items"
    ON workout_items FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM workout_days
            JOIN plans ON plans.id = workout_days.plan_id
            WHERE workout_days.id = workout_items.workout_day_id
            AND plans.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can delete own workout items"
    ON workout_items FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM workout_days
            JOIN plans ON plans.id = workout_days.plan_id
            WHERE workout_days.id = workout_items.workout_day_id
            AND plans.user_id = auth.uid()
        )
    );

-- Meal days policies
CREATE POLICY "Users can view own meal days"
    ON meal_days FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM plans
            WHERE plans.id = meal_days.plan_id
            AND plans.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own meal days"
    ON meal_days FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM plans
            WHERE plans.id = meal_days.plan_id
            AND plans.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can update own meal days"
    ON meal_days FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM plans
            WHERE plans.id = meal_days.plan_id
            AND plans.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can delete own meal days"
    ON meal_days FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM plans
            WHERE plans.id = meal_days.plan_id
            AND plans.user_id = auth.uid()
        )
    );

-- Meal items policies
CREATE POLICY "Users can view own meal items"
    ON meal_items FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM meal_days
            JOIN plans ON plans.id = meal_days.plan_id
            WHERE meal_days.id = meal_items.meal_day_id
            AND plans.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own meal items"
    ON meal_items FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM meal_days
            JOIN plans ON plans.id = meal_days.plan_id
            WHERE meal_days.id = meal_items.meal_day_id
            AND plans.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can update own meal items"
    ON meal_items FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM meal_days
            JOIN plans ON plans.id = meal_days.plan_id
            WHERE meal_days.id = meal_items.meal_day_id
            AND plans.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can delete own meal items"
    ON meal_items FOR DELETE
    USING (
        EXISTS (
            SELECT 1 FROM meal_days
            JOIN plans ON plans.id = meal_days.plan_id
            WHERE meal_days.id = meal_items.meal_day_id
            AND plans.user_id = auth.uid()
        )
    );

-- Checkins policies
CREATE POLICY "Users can view own checkins"
    ON checkins FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own checkins"
    ON checkins FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own checkins"
    ON checkins FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own checkins"
    ON checkins FOR DELETE
    USING (auth.uid() = user_id);

-- Exercise templates (public read)
CREATE POLICY "Anyone can view exercise templates"
    ON exercise_templates FOR SELECT
    TO authenticated
    USING (true);

-- Meal templates (public read)
CREATE POLICY "Anyone can view meal templates"
    ON meal_templates FOR SELECT
    TO authenticated
    USING (true);
