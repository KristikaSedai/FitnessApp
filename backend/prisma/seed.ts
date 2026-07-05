import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface RecipeSeed {
  name: string;
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: string[];
  instructions: string;
  tags: string[];
}

const recipes: RecipeSeed[] = [
  {
    name: "Greek Yogurt Parfait",
    description: "Layered Greek yogurt with berries and granola.",
    calories: 280,
    protein: 20,
    carbs: 35,
    fat: 6,
    ingredients: ["1 cup Greek yogurt", "1/2 cup mixed berries", "2 tbsp granola", "1 tsp honey"],
    instructions: "Layer yogurt, berries, and granola in a glass. Drizzle with honey and serve.",
    tags: ["high-protein", "quick", "vegetarian", "breakfast"],
  },
  {
    name: "Veggie Scramble",
    description: "Fluffy scrambled eggs with peppers, onion, and spinach.",
    calories: 250,
    protein: 18,
    carbs: 10,
    fat: 15,
    ingredients: ["3 eggs", "1/2 cup spinach", "1/4 cup bell pepper", "1/4 cup onion", "salt", "pepper"],
    instructions: "Saute vegetables until soft, add whisked eggs, and scramble until set.",
    tags: ["low-calorie", "vegetarian", "quick", "breakfast", "gluten-free"],
  },
  {
    name: "Grilled Chicken Salad",
    description: "Grilled chicken breast over mixed greens with a light vinaigrette.",
    calories: 350,
    protein: 40,
    carbs: 12,
    fat: 14,
    ingredients: ["150g grilled chicken breast", "2 cups mixed greens", "1/4 cup cherry tomatoes", "1 tbsp olive oil vinaigrette"],
    instructions: "Slice grilled chicken and toss with greens, tomatoes, and vinaigrette.",
    tags: ["high-protein", "low-calorie", "gluten-free", "quick"],
  },
  {
    name: "Salmon with Asparagus",
    description: "Pan-seared salmon fillet with roasted asparagus.",
    calories: 480,
    protein: 38,
    carbs: 8,
    fat: 30,
    ingredients: ["180g salmon fillet", "1 bunch asparagus", "1 tbsp olive oil", "lemon", "salt", "pepper"],
    instructions: "Season salmon and sear until crisp. Roast asparagus with olive oil at 200C for 12 minutes. Serve with lemon.",
    tags: ["high-protein", "low-carb", "gluten-free"],
  },
  {
    name: "Quinoa Buddha Bowl",
    description: "Quinoa with roasted vegetables, chickpeas, and tahini dressing.",
    calories: 520,
    protein: 18,
    carbs: 70,
    fat: 16,
    ingredients: ["1 cup cooked quinoa", "1/2 cup chickpeas", "1 cup roasted vegetables", "2 tbsp tahini dressing"],
    instructions: "Combine quinoa, chickpeas, and roasted vegetables in a bowl. Drizzle with tahini dressing.",
    tags: ["vegetarian", "vegan", "high-fiber"],
  },
  {
    name: "Turkey Chili",
    description: "Hearty ground turkey chili with beans and tomatoes.",
    calories: 420,
    protein: 35,
    carbs: 30,
    fat: 12,
    ingredients: ["200g ground turkey", "1 can kidney beans", "1 can diced tomatoes", "1/2 onion", "chili spices"],
    instructions: "Brown turkey with onion, add beans, tomatoes, and spices. Simmer 20 minutes.",
    tags: ["high-protein", "gluten-free"],
  },
  {
    name: "Overnight Oats",
    description: "Oats soaked overnight with milk, chia seeds, and fruit.",
    calories: 320,
    protein: 12,
    carbs: 50,
    fat: 8,
    ingredients: ["1/2 cup rolled oats", "1 cup milk", "1 tbsp chia seeds", "1/2 banana"],
    instructions: "Combine oats, milk, and chia seeds in a jar. Refrigerate overnight. Top with sliced banana.",
    tags: ["vegetarian", "quick", "breakfast", "high-fiber"],
  },
  {
    name: "Protein Smoothie",
    description: "Banana protein smoothie with peanut butter and oat milk.",
    calories: 300,
    protein: 30,
    carbs: 30,
    fat: 6,
    ingredients: ["1 scoop protein powder", "1 banana", "1 tbsp peanut butter", "1 cup oat milk", "ice"],
    instructions: "Blend all ingredients until smooth.",
    tags: ["high-protein", "quick", "vegetarian", "breakfast"],
  },
  {
    name: "Beef Stir Fry",
    description: "Sliced beef stir-fried with broccoli and carrots in savory sauce.",
    calories: 550,
    protein: 35,
    carbs: 45,
    fat: 22,
    ingredients: ["200g beef strips", "1 cup broccoli", "1/2 cup carrots", "2 tbsp stir fry sauce", "1 cup rice"],
    instructions: "Stir-fry beef until browned, add vegetables and sauce, cook until tender. Serve over rice.",
    tags: ["quick"],
  },
  {
    name: "Tofu Veggie Stir Fry",
    description: "Crispy tofu stir-fried with mixed vegetables.",
    calories: 380,
    protein: 20,
    carbs: 35,
    fat: 16,
    ingredients: ["200g firm tofu", "2 cups mixed vegetables", "2 tbsp soy sauce", "1 tsp sesame oil"],
    instructions: "Pan-fry tofu until crisp, add vegetables and sauce, stir-fry until cooked.",
    tags: ["vegan", "vegetarian", "quick"],
  },
  {
    name: "Egg White Omelette",
    description: "Light omelette made with egg whites and vegetables.",
    calories: 220,
    protein: 24,
    carbs: 6,
    fat: 8,
    ingredients: ["6 egg whites", "1/4 cup mushrooms", "1/4 cup spinach", "salt", "pepper"],
    instructions: "Whisk egg whites, pour into a hot pan with sauteed vegetables, fold and cook through.",
    tags: ["low-calorie", "high-protein", "quick", "breakfast", "gluten-free"],
  },
  {
    name: "Peanut Butter Banana Toast",
    description: "Whole grain toast topped with peanut butter and banana slices.",
    calories: 340,
    protein: 10,
    carbs: 45,
    fat: 14,
    ingredients: ["2 slices whole grain bread", "2 tbsp peanut butter", "1 banana"],
    instructions: "Toast bread, spread peanut butter, top with banana slices.",
    tags: ["quick", "vegetarian", "breakfast"],
  },
  {
    name: "Shrimp Tacos",
    description: "Grilled shrimp tacos with cabbage slaw and lime crema.",
    calories: 460,
    protein: 28,
    carbs: 40,
    fat: 18,
    ingredients: ["200g shrimp", "3 corn tortillas", "1 cup cabbage slaw", "2 tbsp lime crema"],
    instructions: "Grill shrimp, warm tortillas, assemble tacos with slaw and crema.",
    tags: ["quick"],
  },
  {
    name: "Lentil Soup",
    description: "Warming lentil soup with carrots, celery, and cumin.",
    calories: 300,
    protein: 18,
    carbs: 45,
    fat: 4,
    ingredients: ["1 cup red lentils", "1 carrot", "1 celery stalk", "1 onion", "vegetable broth", "cumin"],
    instructions: "Saute vegetables, add lentils and broth, simmer 25 minutes until lentils are soft.",
    tags: ["vegan", "vegetarian", "high-fiber", "low-calorie"],
  },
  {
    name: "Chicken Burrito Bowl",
    description: "Rice bowl with grilled chicken, black beans, corn, and salsa.",
    calories: 600,
    protein: 42,
    carbs: 60,
    fat: 18,
    ingredients: ["180g grilled chicken", "1 cup rice", "1/2 cup black beans", "1/4 cup corn", "salsa"],
    instructions: "Combine rice, beans, corn, and sliced chicken in a bowl. Top with salsa.",
    tags: ["high-protein", "gluten-free"],
  },
  {
    name: "Caprese Salad",
    description: "Fresh mozzarella, tomatoes, and basil with balsamic glaze.",
    calories: 250,
    protein: 12,
    carbs: 10,
    fat: 18,
    ingredients: ["100g fresh mozzarella", "2 tomatoes", "fresh basil", "balsamic glaze", "olive oil"],
    instructions: "Slice mozzarella and tomatoes, layer with basil, drizzle with balsamic and olive oil.",
    tags: ["vegetarian", "low-calorie", "quick", "gluten-free"],
  },
  {
    name: "BBQ Pulled Pork Sandwich",
    description: "Slow-cooked pulled pork with BBQ sauce on a bun.",
    calories: 650,
    protein: 35,
    carbs: 55,
    fat: 25,
    ingredients: ["200g pulled pork", "1 burger bun", "2 tbsp BBQ sauce", "coleslaw"],
    instructions: "Toss pulled pork with BBQ sauce, pile onto bun, top with coleslaw.",
    tags: ["high-protein"],
  },
  {
    name: "Vegan Buddha Burger",
    description: "Black bean and quinoa patty with avocado on a whole grain bun.",
    calories: 480,
    protein: 22,
    carbs: 55,
    fat: 16,
    ingredients: ["1 black bean quinoa patty", "1 whole grain bun", "1/4 avocado", "lettuce", "tomato"],
    instructions: "Grill or pan-fry patty, assemble burger with toppings on bun.",
    tags: ["vegan", "vegetarian"],
  },
  {
    name: "Steak and Sweet Potato",
    description: "Grilled sirloin steak with roasted sweet potato wedges.",
    calories: 700,
    protein: 45,
    carbs: 50,
    fat: 30,
    ingredients: ["200g sirloin steak", "1 large sweet potato", "1 tbsp olive oil", "rosemary"],
    instructions: "Grill steak to desired doneness. Roast sweet potato wedges with olive oil and rosemary at 200C for 25 minutes.",
    tags: ["high-protein"],
  },
  {
    name: "Protein Pancakes",
    description: "Fluffy pancakes made with protein powder and oats.",
    calories: 380,
    protein: 25,
    carbs: 40,
    fat: 10,
    ingredients: ["1 cup oat flour", "1 scoop protein powder", "2 eggs", "1/2 cup milk", "1 tsp baking powder"],
    instructions: "Whisk all ingredients into a batter, cook on a griddle until golden on both sides.",
    tags: ["high-protein", "vegetarian", "breakfast"],
  },
  {
    name: "Chocolate Protein Bar Bites",
    description: "No-bake protein bites with oats, cocoa, and peanut butter.",
    calories: 220,
    protein: 20,
    carbs: 20,
    fat: 8,
    ingredients: ["1 scoop chocolate protein powder", "1/2 cup oats", "2 tbsp peanut butter", "1 tbsp cocoa powder"],
    instructions: "Mix all ingredients, roll into balls, refrigerate for 30 minutes.",
    tags: ["high-protein", "quick", "low-calorie", "snack"],
  },
  {
    name: "Avocado Toast",
    description: "Smashed avocado on toasted sourdough with chili flakes.",
    calories: 300,
    protein: 8,
    carbs: 30,
    fat: 18,
    ingredients: ["1 slice sourdough bread", "1/2 avocado", "chili flakes", "salt", "lemon juice"],
    instructions: "Toast bread, mash avocado with lemon juice and salt, spread on toast, top with chili flakes.",
    tags: ["vegetarian", "quick", "breakfast"],
  },
  {
    name: "Grilled Veggie Wrap",
    description: "Grilled zucchini, peppers, and hummus in a whole wheat wrap.",
    calories: 340,
    protein: 12,
    carbs: 45,
    fat: 12,
    ingredients: ["1 whole wheat wrap", "1/2 cup grilled zucchini", "1/2 cup grilled peppers", "2 tbsp hummus"],
    instructions: "Grill vegetables, spread hummus on wrap, add vegetables, and roll up.",
    tags: ["vegetarian", "vegan", "quick"],
  },
  {
    name: "Baked Cod with Broccoli",
    description: "Light baked cod fillet with steamed broccoli.",
    calories: 320,
    protein: 35,
    carbs: 12,
    fat: 10,
    ingredients: ["180g cod fillet", "2 cups broccoli", "1 tbsp olive oil", "lemon", "garlic"],
    instructions: "Bake cod with olive oil, garlic, and lemon at 190C for 15 minutes. Steam broccoli until tender.",
    tags: ["high-protein", "low-calorie", "gluten-free", "low-carb"],
  },
  {
    name: "Chicken Caesar Wrap",
    description: "Grilled chicken Caesar salad wrapped in a tortilla.",
    calories: 500,
    protein: 32,
    carbs: 40,
    fat: 22,
    ingredients: ["150g grilled chicken", "1 tortilla", "romaine lettuce", "parmesan", "caesar dressing"],
    instructions: "Toss chicken and lettuce with dressing and parmesan, wrap in tortilla.",
    tags: ["high-protein", "quick"],
  },
  {
    name: "Dark Chocolate Protein Mug Cake",
    description: "Single-serve microwave mug cake with protein powder and cocoa.",
    calories: 250,
    protein: 15,
    carbs: 25,
    fat: 10,
    ingredients: ["1 scoop chocolate protein powder", "2 tbsp cocoa powder", "1 egg", "1/4 cup milk", "1 tsp baking powder"],
    instructions: "Whisk ingredients in a mug, microwave for 90 seconds until set.",
    tags: ["dessert", "high-protein", "quick", "vegetarian"],
  },
  {
    name: "Fruit and Nut Bowl",
    description: "Mixed seasonal fruit with almonds and walnuts.",
    calories: 300,
    protein: 8,
    carbs: 35,
    fat: 15,
    ingredients: ["1 cup mixed fruit", "2 tbsp almonds", "2 tbsp walnuts"],
    instructions: "Combine fruit and nuts in a bowl and serve.",
    tags: ["vegan", "vegetarian", "quick", "snack"],
  },
  {
    name: "Low-Cal Veggie Soup",
    description: "Light vegetable soup with tomatoes, zucchini, and herbs.",
    calories: 210,
    protein: 6,
    carbs: 30,
    fat: 3,
    ingredients: ["2 cups mixed vegetables", "1 can diced tomatoes", "vegetable broth", "italian herbs"],
    instructions: "Simmer all ingredients together for 25 minutes until vegetables are tender.",
    tags: ["low-calorie", "vegan", "vegetarian", "high-fiber"],
  },
  {
    name: "Baked Sweet Potato with Black Beans",
    description: "Roasted sweet potato topped with seasoned black beans.",
    calories: 400,
    protein: 15,
    carbs: 65,
    fat: 8,
    ingredients: ["1 large sweet potato", "1/2 cup black beans", "cumin", "lime", "cilantro"],
    instructions: "Bake sweet potato at 200C for 45 minutes. Warm black beans with cumin, top potato and garnish with lime and cilantro.",
    tags: ["vegan", "vegetarian", "high-fiber"],
  },
  {
    name: "High Protein Cottage Cheese Bowl",
    description: "Cottage cheese with berries, honey, and flax seeds.",
    calories: 260,
    protein: 28,
    carbs: 20,
    fat: 6,
    ingredients: ["1 cup cottage cheese", "1/2 cup berries", "1 tsp honey", "1 tbsp flax seeds"],
    instructions: "Combine cottage cheese with berries, drizzle honey, and sprinkle flax seeds.",
    tags: ["high-protein", "low-calorie", "quick", "vegetarian", "breakfast"],
  },
];

interface ExerciseSeed {
  name: string;
  muscleGroup: string;
  equipment: string;
  difficulty: string;
  estimatedCaloriesPerMinute: number;
  instructions: string;
}

const exercises: ExerciseSeed[] = [
  // Chest
  { name: "Push-Up", muscleGroup: "Chest", equipment: "BODYWEIGHT", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 6, instructions: "Keep body straight, lower chest to floor, push back up." },
  { name: "Incline Push-Up", muscleGroup: "Chest", equipment: "BODYWEIGHT", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 5, instructions: "Hands on elevated surface, lower chest, push back up." },
  { name: "Dumbbell Bench Press", muscleGroup: "Chest", equipment: "DUMBBELLS", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 7, instructions: "Lying on bench, press dumbbells up from chest level." },
  { name: "Barbell Bench Press", muscleGroup: "Chest", equipment: "BARBELL", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 8, instructions: "Lower barbell to chest, press back up to full extension." },
  { name: "Dumbbell Chest Fly", muscleGroup: "Chest", equipment: "DUMBBELLS", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 6, instructions: "Arms slightly bent, lower dumbbells out to sides, bring back together." },
  { name: "Cable Chest Press", muscleGroup: "Chest", equipment: "GYM_MACHINE", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 7, instructions: "Press cable handles forward from chest height." },

  // Back
  { name: "Pull-Up", muscleGroup: "Back", equipment: "BODYWEIGHT", difficulty: "ADVANCED", estimatedCaloriesPerMinute: 8, instructions: "Hang from bar, pull chin above the bar, lower with control." },
  { name: "Bent-Over Barbell Row", muscleGroup: "Back", equipment: "BARBELL", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 7, instructions: "Hinge at hips, row barbell to lower ribs, lower with control." },
  { name: "Dumbbell Row", muscleGroup: "Back", equipment: "DUMBBELLS", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 6, instructions: "Support on bench, row dumbbell to hip, lower with control." },
  { name: "Lat Pulldown", muscleGroup: "Back", equipment: "GYM_MACHINE", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 6, instructions: "Pull bar down to upper chest, control the return." },
  { name: "Resistance Band Row", muscleGroup: "Back", equipment: "RESISTANCE_BAND", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 5, instructions: "Anchor band, pull handles toward torso, squeeze shoulder blades." },
  { name: "Seated Cable Row", muscleGroup: "Back", equipment: "GYM_MACHINE", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 6, instructions: "Pull handle to torso keeping back straight, return with control." },

  // Legs
  { name: "Bodyweight Squat", muscleGroup: "Legs", equipment: "BODYWEIGHT", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 6, instructions: "Feet shoulder width, lower hips back and down, stand back up." },
  { name: "Barbell Back Squat", muscleGroup: "Legs", equipment: "BARBELL", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 9, instructions: "Bar on upper back, squat down keeping chest up, drive back up." },
  { name: "Goblet Squat", muscleGroup: "Legs", equipment: "DUMBBELLS", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 7, instructions: "Hold dumbbell at chest, squat down between knees, stand back up." },
  { name: "Walking Lunge", muscleGroup: "Legs", equipment: "BODYWEIGHT", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 7, instructions: "Step forward into a lunge, alternate legs while walking." },
  { name: "Leg Press", muscleGroup: "Legs", equipment: "GYM_MACHINE", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 7, instructions: "Push platform away with feet, control the return." },
  { name: "Romanian Deadlift", muscleGroup: "Legs", equipment: "BARBELL", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 8, instructions: "Hinge at hips lowering bar along legs, return to standing." },
  { name: "Kettlebell Swing", muscleGroup: "Legs", equipment: "KETTLEBELL", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 10, instructions: "Hinge and swing kettlebell to shoulder height using hip drive." },
  { name: "Bulgarian Split Squat", muscleGroup: "Legs", equipment: "DUMBBELLS", difficulty: "ADVANCED", estimatedCaloriesPerMinute: 8, instructions: "Rear foot elevated, lower back knee toward floor, push back up." },

  // Shoulders
  { name: "Dumbbell Shoulder Press", muscleGroup: "Shoulders", equipment: "DUMBBELLS", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 6, instructions: "Press dumbbells overhead from shoulder height, lower with control." },
  { name: "Barbell Overhead Press", muscleGroup: "Shoulders", equipment: "BARBELL", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 7, instructions: "Press bar overhead from shoulders to full arm extension." },
  { name: "Lateral Raise", muscleGroup: "Shoulders", equipment: "DUMBBELLS", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 5, instructions: "Raise dumbbells out to sides to shoulder height, lower slowly." },
  { name: "Resistance Band Face Pull", muscleGroup: "Shoulders", equipment: "RESISTANCE_BAND", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 4, instructions: "Pull band toward face, elbows high, squeeze rear delts." },
  { name: "Machine Shoulder Press", muscleGroup: "Shoulders", equipment: "GYM_MACHINE", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 6, instructions: "Press handles overhead, control the descent." },

  // Arms
  { name: "Dumbbell Bicep Curl", muscleGroup: "Arms", equipment: "DUMBBELLS", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 5, instructions: "Curl dumbbells toward shoulders, lower with control." },
  { name: "Barbell Curl", muscleGroup: "Arms", equipment: "BARBELL", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 5, instructions: "Curl barbell toward chest keeping elbows fixed." },
  { name: "Tricep Dip", muscleGroup: "Arms", equipment: "BODYWEIGHT", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 6, instructions: "Lower body by bending elbows, push back up using triceps." },
  { name: "Resistance Band Tricep Pushdown", muscleGroup: "Arms", equipment: "RESISTANCE_BAND", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 4, instructions: "Anchor band overhead, push handles down until arms extend." },
  { name: "Hammer Curl", muscleGroup: "Arms", equipment: "DUMBBELLS", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 5, instructions: "Curl dumbbells with neutral grip toward shoulders." },

  // Core
  { name: "Plank", muscleGroup: "Core", equipment: "BODYWEIGHT", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 4, instructions: "Hold straight body line on forearms and toes." },
  { name: "Bicycle Crunch", muscleGroup: "Core", equipment: "BODYWEIGHT", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 5, instructions: "Alternate bringing elbow to opposite knee in a cycling motion." },
  { name: "Russian Twist", muscleGroup: "Core", equipment: "DUMBBELLS", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 5, instructions: "Seated, lean back slightly and rotate torso side to side holding weight." },
  { name: "Hanging Leg Raise", muscleGroup: "Core", equipment: "BODYWEIGHT", difficulty: "ADVANCED", estimatedCaloriesPerMinute: 6, instructions: "Hang from bar, raise legs to hip height with control." },
  { name: "Cable Woodchopper", muscleGroup: "Core", equipment: "GYM_MACHINE", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 6, instructions: "Pull cable diagonally across body rotating through the torso." },

  // Glutes
  { name: "Barbell Hip Thrust", muscleGroup: "Glutes", equipment: "BARBELL", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 7, instructions: "Shoulders on bench, drive hips up with bar across pelvis." },
  { name: "Glute Bridge", muscleGroup: "Glutes", equipment: "BODYWEIGHT", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 5, instructions: "Lying on back, drive hips upward squeezing glutes at top." },
  { name: "Kettlebell Deadlift", muscleGroup: "Glutes", equipment: "KETTLEBELL", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 8, instructions: "Hinge at hips to lift kettlebell from floor, stand tall at top." },

  // Full Body
  { name: "Burpee", muscleGroup: "Full Body", equipment: "BODYWEIGHT", difficulty: "ADVANCED", estimatedCaloriesPerMinute: 12, instructions: "Squat, kick back to plank, push-up, jump feet in, jump up." },
  { name: "Kettlebell Clean and Press", muscleGroup: "Full Body", equipment: "KETTLEBELL", difficulty: "ADVANCED", estimatedCaloriesPerMinute: 11, instructions: "Clean kettlebell to rack position, press overhead in one motion." },
  { name: "Barbell Thruster", muscleGroup: "Full Body", equipment: "BARBELL", difficulty: "ADVANCED", estimatedCaloriesPerMinute: 10, instructions: "Front squat into an overhead press in one fluid motion." },

  // Cardio
  { name: "Treadmill Running", muscleGroup: "Cardio", equipment: "GYM_MACHINE", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 11, instructions: "Run at a steady pace, maintaining upright posture." },
  { name: "Jump Rope", muscleGroup: "Cardio", equipment: "BODYWEIGHT", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 12, instructions: "Jump rhythmically over rope, keeping a light bounce." },
  { name: "Stationary Cycling", muscleGroup: "Cardio", equipment: "GYM_MACHINE", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 9, instructions: "Pedal at a steady cadence, adjusting resistance as needed." },
  { name: "Rowing Machine", muscleGroup: "Cardio", equipment: "GYM_MACHINE", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 10, instructions: "Drive with legs, lean back slightly, pull handle to chest." },
  { name: "Mountain Climbers", muscleGroup: "Cardio", equipment: "BODYWEIGHT", difficulty: "INTERMEDIATE", estimatedCaloriesPerMinute: 9, instructions: "In plank position, drive knees alternately toward chest quickly." },

  // Mobility
  { name: "Cat-Cow Stretch", muscleGroup: "Mobility", equipment: "BODYWEIGHT", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 2, instructions: "On hands and knees, alternate arching and rounding the spine." },
  { name: "World's Greatest Stretch", muscleGroup: "Mobility", equipment: "BODYWEIGHT", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 3, instructions: "Lunge forward, rotate torso open toward front leg, reach upward." },
  { name: "Hip Flexor Stretch", muscleGroup: "Mobility", equipment: "BODYWEIGHT", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 2, instructions: "Kneeling lunge position, push hips forward to stretch front of hip." },
  { name: "Foam Rolling", muscleGroup: "Mobility", equipment: "NONE", difficulty: "BEGINNER", estimatedCaloriesPerMinute: 2, instructions: "Roll target muscle group slowly over foam roller to release tension." },
];

interface QuoteSeed {
  text: string;
  author: string;
}

const quotes: QuoteSeed[] = [
  { text: "The only bad workout is the one that didn't happen.", author: "Unknown" },
  { text: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
  { text: "The pain you feel today will be the strength you feel tomorrow.", author: "Unknown" },
  { text: "Success starts with self-discipline.", author: "Unknown" },
  { text: "Strength does not come from the body. It comes from the will.", author: "Mahatma Gandhi" },
  { text: "It's going to be a journey. It's not a sprint to get in shape.", author: "Kerri Walsh Jennings" },
  { text: "The difference between try and triumph is a little umph.", author: "Marvin Phillips" },
  { text: "Don't limit your challenges, challenge your limits.", author: "Unknown" },
  { text: "A one-hour workout is 4% of your day. No excuses.", author: "Unknown" },
  { text: "The body achieves what the mind believes.", author: "Unknown" },
  { text: "Fitness is not about being better than someone else. It's about being better than you used to be.", author: "Khloe Kardashian" },
  { text: "Sweat is just fat crying.", author: "Unknown" },
  { text: "You don't have to be extreme, just consistent.", author: "Unknown" },
  { text: "Your health is an investment, not an expense.", author: "Unknown" },
  { text: "The only way to define your limits is by going beyond them.", author: "Arthur C. Clarke" },
  { text: "What seems impossible today will one day become your warm-up.", author: "Unknown" },
  { text: "Motivation is what gets you started. Habit is what keeps you going.", author: "Jim Ryun" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { text: "Every workout counts, no matter how small.", author: "Unknown" },
  { text: "You are your only limit.", author: "Unknown" },
  { text: "Small steps every day lead to big results.", author: "Unknown" },
  { text: "The hardest lift is lifting your butt off the couch.", author: "Unknown" },
  { text: "Push yourself because no one else is going to do it for you.", author: "Unknown" },
  { text: "Progress, not perfection.", author: "Unknown" },
  { text: "Wake up. Work out. Kick ass. Repeat.", author: "Unknown" },
  { text: "Train insane or remain the same.", author: "Unknown" },
  { text: "Your body can stand almost anything. It's your mind you have to convince.", author: "Unknown" },
  { text: "If it doesn't challenge you, it doesn't change you.", author: "Fred DeVito" },
  { text: "Exercise is a celebration of what your body can do, not a punishment for what you ate.", author: "Unknown" },
  { text: "The best project you'll ever work on is you.", author: "Unknown" },
  { text: "A year from now, you'll wish you had started today.", author: "Karen Lamb" },
  { text: "Once you see results, it becomes an addiction.", author: "Unknown" },
  { text: "You don't find willpower, you create it.", author: "Unknown" },
  { text: "Champions keep playing until they get it right.", author: "Billie Jean King" },
  { text: "The clock is ticking. Are you becoming the person you want to be?", author: "Greg Plitt" },
  { text: "Nothing tastes as good as being fit and healthy feels.", author: "Unknown" },
  { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
  { text: "Consistency is what transforms average into excellence.", author: "Unknown" },
  { text: "Strive for progress, not perfection.", author: "Unknown" },
  { text: "You are stronger than you think.", author: "Unknown" },
];

async function main(): Promise<void> {
  console.log("Seeding database...");

  await prisma.recipe.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.quote.deleteMany();

  await prisma.recipe.createMany({
    data: recipes.map((r) => ({
      name: r.name,
      description: r.description,
      calories: r.calories,
      protein: r.protein,
      carbs: r.carbs,
      fat: r.fat,
      ingredients: JSON.stringify(r.ingredients),
      instructions: r.instructions,
      tags: JSON.stringify(r.tags),
    })),
  });
  console.log(`Seeded ${recipes.length} recipes.`);

  await prisma.exercise.createMany({ data: exercises });
  console.log(`Seeded ${exercises.length} exercises.`);

  await prisma.quote.createMany({ data: quotes });
  console.log(`Seeded ${quotes.length} quotes.`);

  console.log("Seeding complete.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
