-- Seed file for Healthy Life Planner
-- This file contains sample exercises and meal templates

-- Clear existing data (optional, comment out in production)
-- TRUNCATE exercise_templates, meal_templates RESTART IDENTITY CASCADE;

-- =====================
-- EXERCISE TEMPLATES
-- =====================

-- Push exercises
INSERT INTO exercise_templates (name, category, muscle_groups, equipment_needed, difficulty, instructions, is_home_friendly) VALUES
('Push-ups', 'push', ARRAY['chest', 'triceps', 'shoulders'], ARRAY['none']::equipment_type[], 'beginner', 'Start in plank position with hands shoulder-width apart. Lower your body until chest nearly touches the floor, then push back up.', true),
('Diamond Push-ups', 'push', ARRAY['triceps', 'chest'], ARRAY['none']::equipment_type[], 'intermediate', 'Form a diamond shape with your hands under your chest. Perform push-ups while keeping elbows close to your body.', true),
('Pike Push-ups', 'push', ARRAY['shoulders', 'triceps'], ARRAY['none']::equipment_type[], 'intermediate', 'Start in downward dog position. Bend elbows to lower head toward ground, then push back up.', true),
('Dumbbell Chest Press', 'push', ARRAY['chest', 'triceps', 'shoulders'], ARRAY['dumbbells']::equipment_type[], 'beginner', 'Lie on your back with dumbbells at chest level. Press weights up until arms are extended, then lower slowly.', true),
('Dumbbell Shoulder Press', 'push', ARRAY['shoulders', 'triceps'], ARRAY['dumbbells']::equipment_type[], 'beginner', 'Sit or stand with dumbbells at shoulder height. Press weights overhead until arms are fully extended.', true),
('Bench Press', 'push', ARRAY['chest', 'triceps', 'shoulders'], ARRAY['full_gym']::equipment_type[], 'intermediate', 'Lie on bench, grip bar slightly wider than shoulders. Lower to chest, pause, then press back up.', false),
('Incline Dumbbell Press', 'push', ARRAY['upper chest', 'shoulders'], ARRAY['full_gym']::equipment_type[], 'intermediate', 'Set bench to 30-45 degrees. Press dumbbells from chest to full extension.', false),
('Overhead Press', 'push', ARRAY['shoulders', 'triceps'], ARRAY['full_gym']::equipment_type[], 'intermediate', 'Stand with barbell at shoulder height. Press overhead to full lockout, then lower controlled.', false);

-- Pull exercises
INSERT INTO exercise_templates (name, category, muscle_groups, equipment_needed, difficulty, instructions, is_home_friendly) VALUES
('Inverted Rows', 'pull', ARRAY['back', 'biceps'], ARRAY['none']::equipment_type[], 'beginner', 'Hang beneath a bar or table. Pull chest to bar while keeping body straight, then lower.', true),
('Superman Holds', 'pull', ARRAY['lower back', 'glutes'], ARRAY['none']::equipment_type[], 'beginner', 'Lie face down with arms extended. Lift arms, chest, and legs off ground. Hold for 2-3 seconds.', true),
('Dumbbell Rows', 'pull', ARRAY['back', 'biceps'], ARRAY['dumbbells']::equipment_type[], 'beginner', 'Hinge at hips, pull dumbbell to hip while keeping elbow close to body. Lower with control.', true),
('Dumbbell Deadlifts', 'pull', ARRAY['back', 'hamstrings', 'glutes'], ARRAY['dumbbells']::equipment_type[], 'beginner', 'Hold dumbbells at thighs. Hinge at hips, lowering weights along legs, then drive hips forward to stand.', true),
('Band Rows', 'pull', ARRAY['back', 'biceps'], ARRAY['bands']::equipment_type[], 'beginner', 'Anchor band at chest height. Pull handles to ribcage, squeezing shoulder blades together.', true),
('Lat Pulldowns', 'pull', ARRAY['lats', 'biceps'], ARRAY['full_gym']::equipment_type[], 'beginner', 'Grip bar wider than shoulders. Pull to upper chest while keeping torso upright.', false),
('Barbell Rows', 'pull', ARRAY['back', 'biceps'], ARRAY['full_gym']::equipment_type[], 'intermediate', 'Hinge forward with bar hanging. Pull to lower chest, squeeze, then lower with control.', false),
('Cable Rows', 'pull', ARRAY['back', 'biceps'], ARRAY['full_gym']::equipment_type[], 'beginner', 'Sit at cable machine, pull handle to midsection while keeping back straight.', false);

-- Leg exercises
INSERT INTO exercise_templates (name, category, muscle_groups, equipment_needed, difficulty, instructions, is_home_friendly) VALUES
('Bodyweight Squats', 'legs', ARRAY['quads', 'glutes', 'hamstrings'], ARRAY['none']::equipment_type[], 'beginner', 'Stand with feet shoulder-width apart. Lower until thighs are parallel to ground, then stand.', true),
('Lunges', 'legs', ARRAY['quads', 'glutes', 'hamstrings'], ARRAY['none']::equipment_type[], 'beginner', 'Step forward into lunge, lowering back knee toward ground. Push back to start and repeat.', true),
('Glute Bridges', 'legs', ARRAY['glutes', 'hamstrings'], ARRAY['none']::equipment_type[], 'beginner', 'Lie on back with knees bent. Drive through heels to lift hips until body forms straight line.', true),
('Wall Sits', 'legs', ARRAY['quads'], ARRAY['none']::equipment_type[], 'beginner', 'Lean against wall with thighs parallel to ground. Hold position for time.', true),
('Goblet Squats', 'legs', ARRAY['quads', 'glutes', 'core'], ARRAY['dumbbells']::equipment_type[], 'beginner', 'Hold dumbbell at chest. Squat deep while keeping chest up and core tight.', true),
('Romanian Deadlifts', 'legs', ARRAY['hamstrings', 'glutes', 'lower back'], ARRAY['dumbbells']::equipment_type[], 'intermediate', 'Hold dumbbells at thighs. Hinge at hips with slight knee bend, lower until stretch in hamstrings.', true),
('Barbell Squats', 'legs', ARRAY['quads', 'glutes', 'hamstrings'], ARRAY['full_gym']::equipment_type[], 'intermediate', 'Bar on upper back, squat until thighs parallel. Drive through heels to stand.', false),
('Leg Press', 'legs', ARRAY['quads', 'glutes'], ARRAY['full_gym']::equipment_type[], 'beginner', 'Sit in leg press, feet shoulder-width on platform. Lower weight until knees at 90 degrees, then press.', false);

-- Core exercises
INSERT INTO exercise_templates (name, category, muscle_groups, equipment_needed, difficulty, instructions, is_home_friendly) VALUES
('Plank', 'core', ARRAY['abs', 'obliques', 'lower back'], ARRAY['none']::equipment_type[], 'beginner', 'Hold body in straight line from head to heels, supported on forearms and toes.', true),
('Mountain Climbers', 'core', ARRAY['abs', 'hip flexors'], ARRAY['none']::equipment_type[], 'beginner', 'Start in push-up position. Drive knees to chest alternately in running motion.', true),
('Bicycle Crunches', 'core', ARRAY['abs', 'obliques'], ARRAY['none']::equipment_type[], 'beginner', 'Lie on back, hands behind head. Bring opposite elbow to knee while extending other leg.', true),
('Leg Raises', 'core', ARRAY['lower abs', 'hip flexors'], ARRAY['none']::equipment_type[], 'intermediate', 'Lie on back, hands under hips. Raise straight legs to vertical, then lower without touching ground.', true),
('Russian Twists', 'core', ARRAY['obliques', 'abs'], ARRAY['none']::equipment_type[], 'intermediate', 'Sit with knees bent, lean back slightly. Rotate torso side to side.', true),
('Cable Crunches', 'core', ARRAY['abs'], ARRAY['full_gym']::equipment_type[], 'intermediate', 'Kneel facing cable machine. Crunch down bringing elbows toward knees.', false),
('Hanging Leg Raises', 'core', ARRAY['lower abs', 'hip flexors'], ARRAY['full_gym']::equipment_type[], 'advanced', 'Hang from bar. Raise straight legs to horizontal or higher, then lower with control.', false);

-- Cardio exercises
INSERT INTO exercise_templates (name, category, muscle_groups, equipment_needed, difficulty, instructions, is_home_friendly) VALUES
('Jumping Jacks', 'cardio', ARRAY['full body'], ARRAY['none']::equipment_type[], 'beginner', 'Jump while spreading legs and raising arms overhead. Return to start and repeat.', true),
('High Knees', 'cardio', ARRAY['hip flexors', 'quads'], ARRAY['none']::equipment_type[], 'beginner', 'Run in place, driving knees as high as possible with each step.', true),
('Burpees', 'cardio', ARRAY['full body'], ARRAY['none']::equipment_type[], 'intermediate', 'From standing, drop to push-up, perform push-up, jump feet to hands, then jump up with arms overhead.', true),
('Jump Squats', 'cardio', ARRAY['quads', 'glutes'], ARRAY['none']::equipment_type[], 'intermediate', 'Perform squat, then explode upward into jump. Land softly and repeat.', true),
('Treadmill Intervals', 'cardio', ARRAY['full body'], ARRAY['full_gym']::equipment_type[], 'intermediate', 'Alternate between fast running and walking/jogging recovery periods.', false),
('Rowing Machine', 'cardio', ARRAY['back', 'legs'], ARRAY['full_gym']::equipment_type[], 'beginner', 'Drive with legs, lean back, then pull handle to chest. Return in reverse order.', false);

-- =====================
-- MEAL TEMPLATES
-- =====================

-- Breakfast meals
INSERT INTO meal_templates (name, meal_type, calories, protein_g, carbs_g, fat_g, ingredients, instructions, is_halal, dietary_tags) VALUES
('Oatmeal with Berries and Honey', 'breakfast', 350, 12, 55, 8, ARRAY['rolled oats', 'mixed berries', 'honey', 'milk', 'cinnamon'], 'Cook oats in milk, top with berries and drizzle with honey. Add cinnamon to taste.', true, ARRAY['vegetarian']),
('Scrambled Eggs with Toast', 'breakfast', 400, 20, 30, 22, ARRAY['eggs', 'whole wheat bread', 'butter', 'spinach', 'salt', 'pepper'], 'Scramble eggs with spinach, serve on toasted bread.', true, ARRAY['vegetarian']),
('Greek Yogurt Parfait', 'breakfast', 380, 18, 45, 14, ARRAY['greek yogurt', 'granola', 'banana', 'almonds', 'honey'], 'Layer yogurt with granola, sliced banana, and almonds. Top with honey.', true, ARRAY['vegetarian']),
('Protein Smoothie', 'breakfast', 350, 25, 40, 10, ARRAY['protein powder', 'banana', 'almond milk', 'peanut butter', 'ice'], 'Blend all ingredients until smooth.', true, ARRAY['vegetarian', 'quick']),
('Avocado Toast with Eggs', 'breakfast', 420, 18, 35, 25, ARRAY['whole wheat bread', 'avocado', 'eggs', 'tomato', 'olive oil'], 'Toast bread, top with mashed avocado, fried egg, and tomato slices.', true, ARRAY['vegetarian']),
('Shakshuka', 'breakfast', 380, 16, 28, 22, ARRAY['eggs', 'tomatoes', 'bell peppers', 'onion', 'garlic', 'spices'], 'Simmer tomatoes with peppers and onions. Crack eggs into sauce and cook until set.', true, ARRAY['vegetarian', 'halal']),
('Ful Medames', 'breakfast', 400, 18, 50, 12, ARRAY['fava beans', 'olive oil', 'lemon', 'garlic', 'cumin', 'bread'], 'Mash fava beans with olive oil, lemon, and spices. Serve with bread.', true, ARRAY['vegan', 'halal']);

-- Lunch meals
INSERT INTO meal_templates (name, meal_type, calories, protein_g, carbs_g, fat_g, ingredients, instructions, is_halal, dietary_tags) VALUES
('Grilled Chicken Salad', 'lunch', 450, 35, 25, 25, ARRAY['chicken breast', 'mixed greens', 'olive oil', 'cucumber', 'tomatoes', 'feta'], 'Grill chicken, slice and serve over greens with vegetables and olive oil dressing.', true, ARRAY['high-protein', 'low-carb']),
('Turkey Wrap', 'lunch', 480, 30, 45, 18, ARRAY['turkey breast', 'whole wheat wrap', 'hummus', 'lettuce', 'tomato', 'cucumber'], 'Spread hummus on wrap, add turkey and vegetables, roll tightly.', true, ARRAY['high-protein']),
('Quinoa Buddha Bowl', 'lunch', 500, 22, 55, 20, ARRAY['quinoa', 'chickpeas', 'roasted vegetables', 'tahini', 'lemon'], 'Cook quinoa, top with roasted vegetables and chickpeas. Drizzle with tahini dressing.', true, ARRAY['vegan', 'high-fiber']),
('Salmon Rice Bowl', 'lunch', 520, 35, 50, 18, ARRAY['salmon', 'brown rice', 'edamame', 'avocado', 'soy sauce'], 'Grill salmon, serve over rice with edamame and avocado.', true, ARRAY['high-protein', 'omega-3']),
('Lentil Soup with Bread', 'lunch', 450, 20, 60, 12, ARRAY['lentils', 'onion', 'carrot', 'celery', 'cumin', 'bread'], 'Simmer lentils with vegetables and spices until tender. Serve with crusty bread.', true, ARRAY['vegan', 'high-fiber', 'halal']),
('Chicken Shawarma Plate', 'lunch', 550, 35, 45, 25, ARRAY['chicken', 'rice', 'hummus', 'salad', 'pita', 'garlic sauce'], 'Serve spiced grilled chicken with rice, hummus, and salad.', true, ARRAY['halal', 'high-protein']),
('Falafel Wrap', 'lunch', 480, 18, 55, 22, ARRAY['falafel', 'pita', 'tahini', 'lettuce', 'tomato', 'pickles'], 'Fill pita with falafel, vegetables, and tahini sauce.', true, ARRAY['vegan', 'halal']);

-- Dinner meals
INSERT INTO meal_templates (name, meal_type, calories, protein_g, carbs_g, fat_g, ingredients, instructions, is_halal, dietary_tags) VALUES
('Baked Salmon with Roasted Vegetables', 'dinner', 500, 40, 25, 28, ARRAY['salmon fillet', 'broccoli', 'sweet potato', 'olive oil', 'lemon'], 'Bake salmon at 400F for 15 min. Roast vegetables alongside.', true, ARRAY['high-protein', 'omega-3']),
('Chicken Stir Fry', 'dinner', 480, 35, 40, 18, ARRAY['chicken breast', 'mixed vegetables', 'brown rice', 'soy sauce', 'ginger', 'garlic'], 'Stir fry chicken with vegetables, serve over rice.', true, ARRAY['high-protein']),
('Beef and Vegetable Kebabs', 'dinner', 550, 38, 30, 32, ARRAY['beef sirloin', 'bell peppers', 'onions', 'zucchini', 'rice'], 'Skewer beef and vegetables, grill until done. Serve with rice.', true, ARRAY['halal', 'high-protein']),
('Grilled Fish with Greek Salad', 'dinner', 420, 35, 20, 22, ARRAY['white fish', 'cucumber', 'tomatoes', 'olives', 'feta', 'olive oil'], 'Grill fish, serve with fresh Greek salad.', true, ARRAY['high-protein', 'low-carb']),
('Lamb Kofta with Rice', 'dinner', 580, 32, 45, 30, ARRAY['ground lamb', 'rice', 'yogurt sauce', 'tomatoes', 'onion', 'spices'], 'Form seasoned lamb into kofta, grill. Serve with rice and yogurt sauce.', true, ARRAY['halal', 'high-protein']),
('Chicken Biryani', 'dinner', 550, 30, 55, 22, ARRAY['chicken', 'basmati rice', 'yogurt', 'onions', 'biryani spices', 'saffron'], 'Layer spiced chicken and rice, cook until done.', true, ARRAY['halal']),
('Vegetable Curry with Naan', 'dinner', 480, 15, 60, 20, ARRAY['mixed vegetables', 'chickpeas', 'coconut milk', 'curry spices', 'naan bread'], 'Simmer vegetables in curry sauce. Serve with warm naan.', true, ARRAY['vegetarian', 'halal']);

-- Snack meals
INSERT INTO meal_templates (name, meal_type, calories, protein_g, carbs_g, fat_g, ingredients, instructions, is_halal, dietary_tags) VALUES
('Apple with Almond Butter', 'snack1', 200, 5, 25, 10, ARRAY['apple', 'almond butter'], 'Slice apple and serve with almond butter for dipping.', true, ARRAY['vegetarian', 'quick']),
('Greek Yogurt with Honey', 'snack1', 150, 15, 12, 5, ARRAY['greek yogurt', 'honey'], 'Top yogurt with a drizzle of honey.', true, ARRAY['vegetarian', 'quick']),
('Mixed Nuts', 'snack1', 180, 6, 8, 15, ARRAY['almonds', 'cashews', 'walnuts'], 'Portion out a handful of mixed nuts.', true, ARRAY['vegan', 'quick']),
('Hummus with Vegetables', 'snack1', 150, 6, 15, 8, ARRAY['hummus', 'carrots', 'cucumber', 'celery'], 'Serve hummus with cut vegetables for dipping.', true, ARRAY['vegan', 'quick']),
('Protein Bar', 'snack2', 200, 20, 20, 8, ARRAY['protein bar'], 'Ready to eat protein bar.', true, ARRAY['quick']),
('Cottage Cheese with Berries', 'snack2', 180, 15, 18, 5, ARRAY['cottage cheese', 'mixed berries'], 'Top cottage cheese with fresh berries.', true, ARRAY['vegetarian']),
('Trail Mix', 'snack2', 200, 6, 20, 12, ARRAY['nuts', 'dried fruit', 'dark chocolate chips'], 'Mix together for an energizing snack.', true, ARRAY['vegetarian', 'quick']),
('Dates with Almonds', 'snack2', 180, 4, 35, 6, ARRAY['dates', 'almonds'], 'Stuff dates with almonds for a sweet snack.', true, ARRAY['vegan', 'halal']);

-- Confirm data was inserted
SELECT 'Exercise templates inserted: ' || COUNT(*) FROM exercise_templates;
SELECT 'Meal templates inserted: ' || COUNT(*) FROM meal_templates;
