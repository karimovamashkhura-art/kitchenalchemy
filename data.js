// --- Recipe DATA -------------------------------------------------------
const recipes = [
  {
    id: 'r1',
    title: 'Grilled Lemon-Herb Chicken',
    time: 25, calories: 360,
    image: 'https://images.unsplash.com/photo-1553163147-622ab57be1c7?q=80&w=1200&auto=format&fit=crop',
    diets: { lowCarb:true, glutenFree:true, dairyFree:true, keto:false, vegan:false, vegetarian:false, paleo:true },
    tags: ['high-protein','meal-prep'],
    ingredients: ['2 chicken breasts','1 lemon (zest & juice)','1 tbsp olive oil','1 tsp oregano','1 garlic clove, minced','salt & pepper'],
    steps: ['Whisk lemon, oil, oregano, garlic, salt & pepper.','Marinate chicken 10 min.','Grill 5–6 min/side until 165°F.','Rest 3 min and slice.']
  },
  {
    id: 'r2', title: 'Quinoa Veggie Power Bowl', time: 30, calories: 420,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop',
    diets: { vegan:true, vegetarian:true, glutenFree:true, dairyFree:true, lowCarb:false, paleo:false, keto:false },
    tags: ['fiber','meal-bowl'],
    ingredients: ['1 cup quinoa','1 cup broccoli','1/2 cup chickpeas','1/2 avocado','tahini, lemon, garlic'],
    steps: ['Cook quinoa. Steam broccoli.','Shake tahini + lemon + garlic + water for sauce.','Assemble bowl with chickpeas & avocado.']
  },
  {
    id: 'r3', title: 'Greek Cucumber–Tomato Salad', time: 12, calories: 220,
    image: 'https://images.unsplash.com/photo-1569058242567-94b8f17c7ca8?q=80&w=1200&auto=format&fit=crop',
    diets: { vegetarian:true, glutenFree:true, dairyFree:false, vegan:false, lowCarb:true, paleo:true, keto:true },
    tags: ['no-cook','summer'],
    ingredients: ['2 cucumbers','2 tomatoes','1/4 red onion','olives','feta','olive oil, red wine vinegar, oregano'],
    steps: ['Chop produce.','Whisk dressing.','Toss and top with feta.']
  },
  {
    id: 'r4', title: 'Baked Garlic Salmon', time: 18, calories: 410,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop',
    diets: { lowCarb:true, glutenFree:true, dairyFree:true, keto:true, paleo:true, vegan:false, vegetarian:false },
    tags: ['omega-3','sheet-pan'],
    ingredients: ['2 salmon fillets','2 tsp olive oil','2 cloves garlic','lemon slices','salt & pepper'],
    steps: ['Season salmon with oil, garlic, salt, pepper.','Bake at 400°F for 10–12 min.','Finish with lemon.']
  },
  {
    id: 'r5', title: 'Hearty Lentil Soup', time: 35, calories: 360,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1200&auto=format&fit=crop',
    diets: { vegan:true, vegetarian:true, glutenFree:true, dairyFree:true, lowCarb:false, paleo:false, keto:false },
    tags: ['one-pot','budget'],
    ingredients: ['1 cup lentils','1 carrot','1 celery','1 onion','veg broth','bay leaf'],
    steps: ['Sauté aromatics.','Add lentils & broth; simmer 25 min.','Season to taste.']
  },
  {
    id: 'r6', title: 'Cauliflower “Fried Rice”', time: 20, calories: 300,
    image: 'https://images.unsplash.com/photo-1478147427282-58a87a120781?q=80&w=1200&auto=format&fit=crop',
    diets: { lowCarb:true, glutenFree:true, dairyFree:true, keto:true, paleo:true, vegan:false, vegetarian:true },
    tags: ['stir-fry','quick'],
    ingredients: ['3 cups riced cauliflower','2 eggs (omit for vegan)','1 cup mixed veg','2 tbsp tamari','1 tsp sesame oil'],
    steps: ['Scramble eggs; set aside.','Stir-fry cauli rice & veg; add tamari & oil.','Fold in eggs (or tofu).']
  },
  {
    id: 'r7', title: 'Zucchini Noodles + Basil Pesto', time: 15, calories: 320,
    image: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1200&auto=format&fit=crop',
    diets: { lowCarb:true, glutenFree:true, dairyFree:true, keto:true, paleo:true, vegan:true, vegetarian:true },
    tags: ['no-cook','fresh'],
    ingredients: ['2 zucchini, spiralized','basil','olive oil','garlic','nuts or seeds','lemon'],
    steps: ['Blend pesto.','Toss with zoodles.','Salt, lemon to finish.']
  },
  {
    id: 'r8', title: 'Overnight Oats (Berry)', time: 5, calories: 380,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1200&auto=format&fit=crop',
    diets: { vegetarian:true, vegan:false, glutenFree:true, dairyFree:true, lowCarb:false, paleo:false, keto:false },
    tags: ['breakfast','prep-ahead'],
    ingredients: ['1/2 cup oats (GF)','1/2 cup almond milk','chia','maple','berries'],
    steps: ['Stir all in jar.','Chill overnight.']
  },
  {
    id: 'r9', title: 'Chickpea Crunch Salad', time: 15, calories: 340,
    image: 'https://images.unsplash.com/photo-1566843972141-d0f9d1a8f4ad?q=80&w=1200&auto=format&fit=crop',
    diets: { vegan:true, vegetarian:true, glutenFree:true, dairyFree:true, lowCarb:false, paleo:false, keto:false },
    tags: ['lunch','5-ingredient'],
    ingredients: ['1 can chickpeas','celery','red onion','dill','lemon & olive oil'],
    steps: ['Mash half chickpeas.','Fold in veg & dressing.']
  },
  {
    id: 'r10', title: 'Turkey Lettuce Wraps', time: 18, calories: 330,
    image: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?q=80&w=1200&auto=format&fit=crop',
    diets: { lowCarb:true, glutenFree:true, dairyFree:true, keto:true, paleo:true, vegan:false, vegetarian:false },
    tags: ['handheld','high-protein'],
    ingredients: ['1 lb ground turkey','lettuce cups','ginger & garlic','tamari','green onion'],
    steps: ['Brown turkey with aromatics.','Splash tamari.','Spoon into lettuce cups.']
  },
  {
    id: 'r11', title: 'Tofu Veggie Stir-Fry', time: 22, calories: 380,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop',
    diets: { vegan:true, vegetarian:true, glutenFree:true, dairyFree:true, lowCarb:false, paleo:false, keto:false },
    tags: ['weeknight','one-pan'],
    ingredients: ['14 oz firm tofu','bell peppers','broccoli','tamari','cornstarch'],
    steps: ['Crisp tofu cubes.','Stir-fry veg.','Toss with sauce.']
  },
  {
    id: 'r12', title: 'Black Bean Street Tacos', time: 16, calories: 410,
    image: 'https://images.unsplash.com/photo-1526318472351-bc6c9f95822a?q=80&w=1200&auto=format&fit=crop',
    diets: { vegan:true, vegetarian:true, glutenFree:true, dairyFree:true, lowCarb:false, paleo:false, keto:false },
    tags: ['tacos','budget'],
    ingredients: ['corn tortillas','black beans','cabbage','lime','avocado'],
    steps: ['Warm beans & tortillas.','Top with cabbage, avocado, lime.']
  },
  {
    id: 'r13', title: 'Green Smoothie (Spinach + Mango)', time: 5, calories: 260,
    image: 'https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?q=80&w=1200&auto=format&fit=crop',
    diets: { vegan:true, vegetarian:true, glutenFree:true, dairyFree:true, lowCarb:false, paleo:true, keto:false },
    tags: ['drink','vitamin-C'],
    ingredients: ['spinach','frozen mango','banana','water or milk alt'],
    steps: ['Blend until smooth.']
  },
  {
    id: 'r14', title: 'Sweet Potato & Kale Hash', time: 25, calories: 390,
    image: 'https://images.unsplash.com/photo-1512058564366-50834b0999c5?q=80&w=1200&auto=format&fit=crop',
    diets: { vegetarian:true, glutenFree:true, dairyFree:true, vegan:false, lowCarb:false, paleo:true, keto:false },
    tags: ['brunch','iron-rich'],
    ingredients: ['2 sweet potatoes','kale','onion','paprika','eggs optional'],
    steps: ['Sauté cubes until tender.','Wilt kale.','Top with optional eggs.']
  },
  {
    id: 'r15', title: 'Egg Muffins (Spinach + Pepper)', time: 20, calories: 210,
    image: 'https://images.unsplash.com/photo-1465014925804-7e53ea7fb88b?q=80&w=1200&auto=format&fit=crop',
    diets: { lowCarb:true, glutenFree:true, dairyFree:true, keto:true, paleo:false, vegan:false, vegetarian:true },
    tags: ['grab-n-go','breakfast'],
    ingredients: ['6 eggs','spinach','red pepper','salt & pepper'],
    steps: ['Beat eggs & veg.','Bake in muffin tin 12–14 min at 375°F.']
  },
  {
    id: 'r16', title: 'Shrimp & Avocado Salad', time: 14, calories: 350,
    image: 'https://images.unsplash.com/photo-1551183053-8f24ec4f7b30?q=80&w=1200&auto=format&fit=crop',
    diets: { lowCarb:true, glutenFree:true, dairyFree:true, keto:true, paleo:true, vegan:false, vegetarian:false },
    tags: ['no-cook','refreshing'],
    ingredients: ['cooked shrimp','avocado','cucumber','lime','cilantro'],
    steps: ['Chop & toss with lime + salt.']
  },
  {
    id: 'r17', title: 'Roasted Veggie Buddha Bowl', time: 35, calories: 430,
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=1200&auto=format&fit=crop',
    diets: { vegan:true, vegetarian:true, glutenFree:true, dairyFree:true, lowCarb:false, paleo:false, keto:false },
    tags: ['sheet-pan','colorful'],
    ingredients: ['mixed veg','quinoa or rice','tahini sauce'],
    steps: ['Roast veg 425°F ~20 min.','Assemble with grain & sauce.']
  },
  {
    id: 'r18', title: 'Thai-Inspired Coconut Soup', time: 22, calories: 370,
    image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1200&auto=format&fit=crop',
    diets: { dairyFree:true, glutenFree:true, vegan:true, vegetarian:true, lowCarb:false, paleo:true, keto:false },
    tags: ['soup','comfort'],
    ingredients: ['coconut milk','veg broth','mushrooms','ginger','lime'],
    steps: ['Simmer broth + aromatics.','Add coconut milk & veg.','Finish with lime.']
  },
  {
    id: 'r19', title: 'Baked Oatmeal Cups', time: 28, calories: 290,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6cf7?q=80&w=1200&auto=format&fit=crop',
    diets: { vegetarian:true, glutenFree:true, dairyFree:true, vegan:false, lowCarb:false, paleo:false, keto:false },
    tags: ['snack','prep-ahead'],
    ingredients: ['2 cups oats (GF)','1 cup milk alt','1 egg or flax egg','cinnamon','berries'],
    steps: ['Mix batter.','Portion into tin.','Bake 20–22 min at 350°F.']
  },
  {
    id: 'r20', title: 'Balsamic Roast Chicken & Veg', time: 30, calories: 400,
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=1200&auto=format&fit=crop',
    diets: { lowCarb:true, glutenFree:true, dairyFree:true, keto:false, paleo:true, vegan:false, vegetarian:false },
    tags: ['sheet-pan','family'],
    ingredients: ['chicken thighs','broccoli & carrots','balsamic','olive oil','garlic'],
    steps: ['Toss all with balsamic & oil.','Roast 425°F for ~25 min.']
  }
];