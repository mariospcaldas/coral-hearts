// Coral Island Bachelors Companion — Verified v1.3 Dataset
// Covers all 14 datable male characters (Starlet Town + Merfolk Kingdom) + optional Raj (they/them) toggle

const CORAL_DATA = {
  version: "v1.3 (Ocean & Kisses)",
  seasons: ["Spring", "Summer", "Fall", "Winter"],

  // Official v1.3 heart point rules
  giftPoints: {
    love: 140,
    like: 70,
    neutral: 35,
    dislike: -35,
    hate: -70
  },

  qualityMultipliers: [
    { id: "normal", label: "Normal", mult: 1.0, badge: "Base" },
    { id: "bronze", label: "Bronze", mult: 1.15, badge: "1.15×" },
    { id: "silver", label: "Silver", mult: 1.3, badge: "1.3×" },
    { id: "gold", label: "Gold", mult: 1.5, badge: "1.5×" },
    { id: "osmium", label: "Osmium", mult: 2.0, badge: "2×" }
  ],

  heartThresholds: [
    { heart: 1, delta: 300, total: 300 },
    { heart: 2, delta: 350, total: 650 },
    { heart: 3, delta: 400, total: 1050 },
    { heart: 4, delta: 450, total: 1500 },
    { heart: 5, delta: 500, total: 2000 },
    { heart: 6, delta: 550, total: 2550 },
    { heart: 7, delta: 600, total: 3150 },
    { heart: 8, delta: 650, total: 3800 },
    { heart: 9, delta: 700, total: 4500 },
    { heart: 10, delta: 750, total: 5250 },
    { heart: 11, delta: 800, total: 6050 },
    { heart: 12, delta: 850, total: 6900 },
    { heart: 13, delta: 900, total: 7800 },
    { heart: 14, delta: 950, total: 8750 },
    { heart: 15, delta: 1000, total: 9750 }
  ],

  universalGifts: {
    love: ["Pink Diamond"],
    zeroExceptionLikes: ["Candied Tree Seed", "Bug Jerky", "Vegetable Jerky"],
    generalLikes: [
      "All Flowers (except Violet; Charles hates all flowers; Scott hates Tulip & Violet; Theo hates Peony; Merfolk treat land flowers as Neutral)",
      "All Fruits & Vegetables (Pablo treats both as Neutral; Scott dislikes most veggies; Merfolk treat land produce as Neutral)",
      "All Gems (Agung loves all gems! Pablo treats gems as Neutral)",
      "All Cooked Dishes (watch dietary dislikes: Ben & Kenny avoid dairy/eggs/seafood; Luke hates Fried Rice & Hash Browns; Rafael hates Fresh Salad)",
      "All Artisan Products except dehydrated items (watch milk/alcohol/honey exceptions per bachelor!)",
      "All Milk & Eggs (Ben, Charles, Kenny, Rafael, Surya, Theo hate/dislike milk or eggs)"
    ],
    avoidUniversal: [
      "Trash, Scrap, Glass, Stone, Wood, Fiber, Fodder",
      "Seeds, Fertilizers, Farming Equipment, Sprinklers",
      "Failed Dishes, Bombs & Explosives, Insects, Bait & Tackle",
      "Fish (universally disliked on land except Theo [neutral/loves rare], Agung [likes], Mark [likes Sardine], Wakuu [loves Salmon], Surya [loves Pufferfish], Scott [loves 3 legendaries])"
    ]
  },

  festivals: [
    { season: "Spring", day: 10, name: "Cherry Blossom Potluck" },
    { season: "Spring", day: 21, name: "Tree Planting Festival" },
    { season: "Summer", day: 12, name: "Animal Festival" },
    { season: "Summer", day: 27, name: "Beach Clean Up" },
    { season: "Fall", day: 15, name: "Harvest Festival" },
    { season: "Fall", day: 28, name: "Spooky Festival" },
    { season: "Winter", day: 17, name: "Winter Fair (Days 17–21)" },
    { season: "Winter", day: 28, name: "New Year's Eve Feast" }
  ],

  // Complete acquisition dictionary for every Loved, Liked, and Universal Gift
  items: {
    "pink-diamond": {
      name: "Pink Diamond",
      category: "mining",
      difficulty: "hard",
      seasons: ["Any"],
      howToGet: "Rare gem cracked from Fire Geodes, Wind Geodes, or Mystery Geodes at Sanchez Brothers Blacksmith (20g each), or found inside Treasure Coffers in the Cavern / Cave of Memories.",
      recipe: null,
      tip: "Universally LOVED by all 14 bachelors! Save Osmium/normal Pink Diamonds for birthdays (5× bonus = +700 pts)."
    },
    "candied-tree-seed": {
      name: "Candied Tree Seed",
      category: "forage",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Craft directly from your Crafting menu (unlocks at Foraging Level 1) using tree seeds you shake or chop from island trees.",
      recipe: "Crafting Menu: 1× Oak Seed + 1× Maple Seed + 1× Pine Cone",
      tip: "Zero personal exceptions across ALL bachelors — the cheapest pocket gift for daily gifting."
    },
    "bug-jerky": {
      name: "Bug Jerky",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Cook in your farmhouse kitchen (House Stage 2) on a Grill purchased from Socket & Pan. Recipe unlocks at Catching Mastery Level 2, or cook manually.",
      recipe: "Grill: Any 1× Insect (makes 2×)",
      tip: "Zero personal exceptions! Great way to turn common butterflies or beetles into universal Liked gifts."
    },
    "vegetable-jerky": {
      name: "Vegetable Jerky",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Cook in your kitchen using an Oven from Socket & Pan. Can be cooked manually anytime once you own an Oven.",
      recipe: "Oven: Any 1× Vegetable (makes 2×)",
      tip: "Zero personal exceptions across all bachelors — even those who dislike raw vegetables!"
    },
    "seashells": {
      name: "Any Seashell",
      category: "forage",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Forage directly off the Beach sand (south of Starlet Town) every morning, or collect shells while diving on the ocean floor (10m–50m).",
      recipe: null,
      tip: "Agung LOVES every single seashell! Pick up high-quality shells on the beach for effortless Osmium gifts."
    },
    "gems": {
      name: "Any Gem",
      category: "mining",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Mine Geodes (Earth, Water, Wind, Fire, Mystery) in the Cavern mines and break them open at Sanchez Brothers Blacksmith for 20g each, or mine gem nodes directly.",
      recipe: null,
      tip: "Agung LOVES all gems; most townie bachelors LIKE all gems (except Pablo who treats them as Neutral)."
    },
    "black-pearl": {
      name: "Black Pearl",
      category: "ocean",
      difficulty: "hard",
      seasons: ["Any"],
      howToGet: "Produced every 6 days by a Shelluck kept in your Underwater Barn (unlocks after Town Rank A & underwater farm quests; Shelluck costs 30,000g at Underwater Ranch).",
      recipe: null,
      tip: "Loved by both Merfolk bachelors (Agung & Semeru)."
    },
    "mermoo-milk": {
      name: "Mermoo Milk / Large Mermoo Milk",
      category: "ocean",
      difficulty: "hard",
      seasons: ["Any"],
      howToGet: "Harvested from Mermoos raised in your Underwater Barn (unlocks after Town Rank A & 'Resupply Merfolk Kingdom' quest). Use a Milk Pail underwater.",
      recipe: null,
      tip: "Also used to blend Frozen Seagrass for Semeru!"
    },
    "summer-burger": {
      name: "Summer Burger",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Summer"],
      howToGet: "Cook in your farmhouse kitchen using a Grill (buy at Socket & Pan). Needs Summer crops (Pineapple & Shallot).",
      recipe: "Grill: Bread + Pineapple + Shallot + Any Cheese",
      tip: "Bread is made in an Oven with any flour; Shallots are foraged in Summer."
    },
    "solar-core": {
      name: "Solar Core",
      category: "ocean",
      difficulty: "medium",
      seasons: ["Any"],
      howToGet: "Buy directly from Cho Oyu's Oracle Chamber shop in the Merfolk Kingdom, or rarely drop by clearing ocean trash & pickaxing ocean-floor sandrocks.",
      recipe: null,
      tip: "Liked by both Agung & Semeru — super convenient if you buy extras from Cho Oyu."
    },
    "kue-lapis": {
      name: "Kue Lapis",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Fall"],
      howToGet: "Cook in your kitchen using a Cooking Pot (Socket & Pan). Taro Root is grown in Fall (Town Rank C seeds at Sam's).",
      recipe: "Cooking Pot: Sugar + Taro Root + Any Coconut",
      tip: "Sugar can be bought at Sam's General Store or milled from Sugarcane."
    },
    "mushrooms": {
      name: "Any Mushroom (Morel, Shiitake, etc.)",
      category: "forage",
      difficulty: "easy",
      seasons: ["Spring", "Summer", "Fall", "Winter"],
      howToGet: "Forage in the Forest, Woodland, and near the Cavern entrance! Morels appear in Spring; Shiitake in Spring & Fall; Black Trumpets in Fall; Matsutake in Fall; Sea Mushrooms while diving.",
      recipe: null,
      tip: "Ben LOVES every mushroom! Mark LOVES Shiitake and LIKES Morels. Kenny LIKES all mushrooms."
    },
    "shiitake": {
      name: "Shiitake",
      category: "forage",
      difficulty: "easy",
      seasons: ["Spring", "Fall"],
      howToGet: "Foraged on the ground in the Forest, Hillside, and Woodlands during Spring and Fall (also occasionally sold in Ben's Caravan).",
      recipe: null,
      tip: "The easiest Year 1 Loved gift for both Mark and Ben!"
    },
    "morel": {
      name: "Morel",
      category: "forage",
      difficulty: "easy",
      seasons: ["Spring"],
      howToGet: "Foraged abundantly throughout the Forest and Woodland areas during Spring.",
      recipe: null,
      tip: "Ben LOVES Morels, and Mark & Kenny both LIKE them."
    },
    "banana": {
      name: "Banana",
      category: "crop",
      difficulty: "medium",
      seasons: ["Spring", "Summer"],
      howToGet: "Harvest from a Banana Sapling (buy at Sam's General Store once Town Rank E is reached; takes 10 days to grow and produces daily during Spring & Summer).",
      recipe: null,
      tip: "Great repeatable Loved gift for Ben throughout Spring & Summer."
    },
    "green-tea": {
      name: "Green Tea",
      category: "artisan",
      difficulty: "easy",
      seasons: ["Spring", "Summer", "Fall"],
      howToGet: "Place 1× Tea Leaf (grown from Tea Leaf seeds in Spring, Summer, or Fall at Sam's) inside a Keg (unlocks at Farming Level 6). Also occasionally sold at Fishensips / festivals.",
      recipe: "Keg: 1× Tea Leaf",
      tip: "Loved by BOTH Ben and Kenny (plus Raj!) — brew a batch in Kegs to cover multiple bachelors at once."
    },
    "vegan-taco": {
      name: "Vegan Taco",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Any"],
      howToGet: "Cook on a Skillet in your kitchen, or buy from the Taco Truck / festivals when available.",
      recipe: "Skillet: Tortilla + Kiracha Sauce (Hot Pepper in Mason Jar) + Any Vegetable",
      tip: "Loved by Kenny and Wakuu; Liked by Ben! Make Tortillas first on a Skillet using any flour."
    },
    "strawberry": {
      name: "Strawberry",
      category: "crop",
      difficulty: "easy",
      seasons: ["Spring"],
      howToGet: "Grow from Strawberry Seeds purchased at Sam's General Store in Spring (Town Rank E, 150g). Regrows every 4 days after initial 9-day growth!",
      recipe: null,
      tip: "Charles's easiest Loved gift — stockpile Osmium Strawberries in Spring for his Winter 4 birthday!"
    },
    "blueberry": {
      name: "Blueberry",
      category: "crop",
      difficulty: "easy",
      seasons: ["Summer"],
      howToGet: "Grow from Blueberry Seeds purchased at Sam's General Store in Summer (50g). Produces multiple berries per harvest and regrows every 4 days!",
      recipe: null,
      tip: "Super cheap, high-yield Loved gift for Charles."
    },
    "burrito": {
      name: "Burrito",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Any"],
      howToGet: "Prepare in your kitchen with a Seasoning Set (Socket & Pan). Recipe is mailed by Charles at 3 Hearts, or cook manually anytime.",
      recipe: "Seasoning Set: Tortilla + Soybean + Any Cheese + Any Vegetable",
      tip: "Make Tortilla on a Skillet (any flour) and grow Soybeans in Spring."
    },
    "falafel": {
      name: "Falafel",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Spring", "Summer"],
      howToGet: "Cook in your kitchen using a Frying Pan (Socket & Pan).",
      recipe: "Frying Pan: Peas (Spring crop) + Cucumber (Spring/Summer crop) + Any Oil",
      tip: "Loved by BOTH Charles and Scott! Very easy Spring/Summer ingredients."
    },
    "cookies": {
      name: "Cookies",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Fall"],
      howToGet: "Bake in your kitchen using an Oven (Socket & Pan), or buy occasionally at Sam's / Bakery events.",
      recipe: "Oven: Cocoa Bean (Fall tree sapling) + Any Flour + Any Butter",
      tip: "Charles LOVES Cookies; Wakuu LIKES Cookies."
    },
    "diamond": {
      name: "Diamond",
      category: "mining",
      difficulty: "hard",
      seasons: ["Any"],
      howToGet: "Crack open Wind Geodes, Fire Geodes, or Mystery Geodes at Sanchez Brothers Blacksmith, or mine deeper floors of the Fire & Wind Caverns.",
      recipe: null,
      tip: "Charles & Agung LOVE Diamonds; almost every other townie Likes them."
    },
    "soybean": {
      name: "Soybean",
      category: "crop",
      difficulty: "easy",
      seasons: ["Spring"],
      howToGet: "Grow from Soybean Seeds bought at Sam's General Store in Spring (20g; ready in 6 days). Can also be grown in the Greenhouse year-round.",
      recipe: null,
      tip: "Kenny's cheapest, easiest Year 1 Loved gift — plant a patch right away for his Spring 9 birthday!"
    },
    "kombucha": {
      name: "Kombucha",
      category: "artisan",
      difficulty: "medium",
      seasons: ["Spring", "Summer", "Fall"],
      howToGet: "Place Green Tea inside an Aging Barrel (unlocks at Farming Level 10), or purchase occasionally from Ben's Caravan / festivals.",
      recipe: "Aging Barrel: 1× Green Tea (Keg: Tea Leaf)",
      tip: "Kenny LOVES Kombucha, but watch out: Pablo HATES Kombucha!"
    },
    "hash-browns": {
      name: "Hash Browns",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Spring"],
      howToGet: "Cook on a Skillet in your kitchen using Spring Potatoes, any egg, and any flour.",
      recipe: "Skillet: Potato + Any Egg + Any Flour",
      tip: "Loved by Kenny — but HATED by Luke!"
    },
    "lychee": {
      name: "Lychee",
      category: "crop",
      difficulty: "medium",
      seasons: ["Fall"],
      howToGet: "Forage rarely in Fall or harvest from a Lychee Sapling (Sam's General Store, Town Rank D; fruits in Fall).",
      recipe: null,
      tip: "Kenny loves Lychee — great Fall alternative to Soybeans."
    },
    "roasted-almonds": {
      name: "Roasted Almonds",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Spring", "Winter"],
      howToGet: "Cook in a Frying Pan (Socket & Pan) with just 1 ingredient: an Almond (from an Almond Tree sapling, fruits in Spring & Winter).",
      recipe: "Frying Pan: 1× Almond",
      tip: "Super simple 1-ingredient dish for Kenny once your Almond tree matures."
    },
    "tomato-soup": {
      name: "Tomato Soup",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Summer"],
      howToGet: "Cook in a Cooking Pot (Socket & Pan) with just a single Tomato! Tomatoes grow in Summer (Sam's General Store, regrow every 4 days).",
      recipe: "Cooking Pot: 1× Tomato (makes 2×)",
      tip: "The #1 easiest Loved gift for BOTH Luke and Mark — 1 Tomato yields 2 bowls!"
    },
    "butter-croissant": {
      name: "Butter Croissant",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Any"],
      howToGet: "Bake in an Oven (Socket & Pan). Luke mails you the recipe at 2 Hearts, or cook manually anytime.",
      recipe: "Oven: Any Flour + Any Milk + Any Butter",
      tip: "Make Butter by placing Milk in a Mason Jar, or buy Flour at Sam's."
    },
    "stew": {
      name: "Stew",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Cook in a Cooking Pot (Socket & Pan) using a Spring Potato and any foraged Mushroom.",
      recipe: "Cooking Pot: Potato + Any Mushroom",
      tip: "Super cheap Year 1 Loved gift for Luke!"
    },
    "ratatouille": {
      name: "Ratatouille",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Summer", "Fall"],
      howToGet: "Bake in an Oven (Socket & Pan) using Summer/Fall produce.",
      recipe: "Oven: Bell Pepper + Olive + Tomato + Eggplant",
      tip: "Requires an Olive Fruit Tree (Fall) plus Bell Pepper (Summer), Tomato (Summer), Eggplant (Fall)."
    },
    "eggplant-lasagna": {
      name: "Eggplant Lasagna",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Summer", "Fall"],
      howToGet: "Bake in an Oven (Socket & Pan). Nina mails the recipe at 6 Hearts, or cook manually anytime.",
      recipe: "Oven: Eggplant (Fall) + Tomato (Summer) + Any Cheese",
      tip: "Luke LOVES it, but keep it away from Ben (Dislikes) and Kenny (Hates)!"
    },
    "wine": {
      name: "Any Land Wine",
      category: "artisan",
      difficulty: "medium",
      seasons: ["Any"],
      howToGet: "First put any land Fruit into a Keg to make Fruit Juice, then put that Fruit Juice into an Aging Barrel (Farming Level 10) to turn it into Wine!",
      recipe: "Aging Barrel: Any Fruit Juice (Keg: Any Fruit)",
      tip: "Luke LOVES all wines (fits his vineyard family!). Watch out: Theo HATES all wine, and Semeru specifically loves OCEAN wine!"
    },
    "hot-cocoa": {
      name: "Hot Cocoa",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Fall"],
      howToGet: "Brew in a Cooking Pot (Socket & Pan), or buy at the Winter Fair / Tavern when available.",
      recipe: "Cooking Pot: Cocoa Bean (Fall fruit tree) + Cow Milk (must be Cow Milk)",
      tip: "Mark LOVES Hot Cocoa (unlike Coffee, which he HATES!)."
    },
    "egg-custard": {
      name: "Egg Custard",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Prepare in a Ceramic Bowl (Socket & Pan) using farm basics available all year.",
      recipe: "Ceramic Bowl: Sugar + Any Milk + Any Egg",
      tip: "Loved by BOTH Mark and Scott! One of the easiest year-round cooked loves."
    },
    "donut": {
      name: "Donut",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Spring", "Fall"],
      howToGet: "Cook in a Frying Pan (Socket & Pan). Make Canola Oil using an Oil Press with Canola (Spring/Fall).",
      recipe: "Frying Pan: Potato + Sugar + Canola Oil (specific oil required)",
      tip: "Liked by Mark (and Loved by Raj!)."
    },
    "smoked-salmon": {
      name: "Smoked Salmon",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Spring", "Fall", "Winter"],
      howToGet: "Cook on a Grill (Socket & Pan) with Salmon (caught in River/Lake in Fall/Winter or Savannah) and 1× Wood.",
      recipe: "Grill: Salmon (or Sockeye Salmon) + Wood",
      tip: "Liked by Mark — note that Wakuu prefers raw Salmon (Loved!)."
    },
    "sardine": {
      name: "Sardine",
      category: "fish",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Catch with a Fishing Pole at the Ocean (Beach / Dock / Lookout) in any season and any weather.",
      recipe: null,
      tip: "One of the rare fish that Mark personally LIKES."
    },
    "sweet-potato": {
      name: "Sweet Potato",
      category: "crop",
      difficulty: "easy",
      seasons: ["Fall"],
      howToGet: "Grow from Sweet Potato Seeds bought at Sam's General Store in Fall (40g; matures in 5 days).",
      recipe: null,
      tip: "Liked by Mark and used to cook Sweet Potato Poutine for Pablo."
    },
    "beer": {
      name: "Beer / Barley Beer",
      category: "artisan",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Place Wheat (Summer/Fall) or Barley (Fall) into a Keg (Farming Level 6). Can also be bought at Fishensips Tavern!",
      recipe: "Keg: 1× Wheat (Beer) or 1× Barley (Barley Beer)",
      tip: "Semeru's #1 EASIEST Loved gift (he loves ALL Beer!), and Mark LIKES Beer. Keep away from Theo (Hates)!"
    },
    "honey": {
      name: "Any Honey",
      category: "artisan",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Place any Flower inside a Bee House (unlocks at Catching Level 3).",
      recipe: "Bee House: Any 1× Flower",
      tip: "Liked by Mark (and most townies), but Ben DISLIKES all honey."
    },
    "sunny-side-up-egg": {
      name: "Sunny-Side-Up Egg",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Cook on a Skillet (Socket & Pan) with literally just 1 Egg from your Coop!",
      recipe: "Skillet: Any 1× Egg (makes 2×)",
      tip: "Noah's easiest Loved gift — 1 egg makes 2 servings! Keep away from Ben & Kenny."
    },
    "clam-chowder": {
      name: "Clam Chowder",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Cook in a Cooking Pot (Socket & Pan). Noah mails you the recipe at 2 Hearts, or cook manually anytime.",
      recipe: "Cooking Pot: Any Clam (foraged on beach or ocean floor) + Any Milk",
      tip: "Super easy year-round Loved gift for Noah once you have a cow or goat."
    },
    "sushi": {
      name: "Sushi",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Fall"],
      howToGet: "Prepare with a Chef Knife (Socket & Pan) using Rice (Fall crop, or bought at Sam's) and any fish.",
      recipe: "Chef Knife: Rice + Any Fish",
      tip: "Loved by Noah — easy once you harvest Fall Rice."
    },
    "gnocchi": {
      name: "Gnocchi",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Spring"],
      howToGet: "Cook in a Cooking Pot (Socket & Pan). Chaem mails the recipe at 3 Hearts, or cook manually.",
      recipe: "Cooking Pot: Potato + Any Flour + Any Cheese + Any Butter",
      tip: "Hearty Loved gift for Noah."
    },
    "roasted-mushroom": {
      name: "Roasted Mushroom",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Spring", "Summer", "Fall"],
      howToGet: "Cook in a Frying Pan (Socket & Pan). Olive Oil is made in an Oil Press from Olives (Fall) or bought occasionally.",
      recipe: "Frying Pan: Basil (Spring/Summer forage) + Olive Oil + Any Mushroom",
      tip: "Funny quirk: Noah DISLIKES raw mushrooms, yet LOVES Roasted Mushroom!"
    },
    "durian": {
      name: "Durian",
      category: "crop",
      difficulty: "medium",
      seasons: ["Fall"],
      howToGet: "Harvest from a Durian Tree Sapling (buy at Sam's General Store; fruits in Fall) or occasionally find via foraging/events.",
      recipe: null,
      tip: "Noah LOVES Durian — but Pablo HATES Durian!"
    },
    "milk": {
      name: "Any Milk",
      category: "animal",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Use a Milk Pail on Cows or Goats in your Barn (buy animals & Milk Pail at Jack's Ranch).",
      recipe: null,
      tip: "Noah LIKES all milk. Never give milk to Charles, Kenny, Surya, Theo (Hate), or Ben (Dislike)!"
    },
    "pickled-items": {
      name: "Any Pickled Vegetable",
      category: "artisan",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Place almost any Vegetable inside a Mason Jar (unlocks at Farming Level 3) to create Pickles.",
      recipe: "Mason Jar: Any 1× Vegetable",
      tip: "Pablo's #1 EASIEST Loved gift! Cheap radishes, turnips, or cucumbers turn into Loved gifts all year."
    },
    "pizza": {
      name: "Pizza",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Summer"],
      howToGet: "Bake in an Oven (Socket & Pan), or buy at Fishensips Tavern / festivals when stocked.",
      recipe: "Oven: Tomato + Any Flour + Any Cheese + Any Mushroom",
      tip: "Loved by Pablo (and Chaem/Macy!)."
    },
    "fried-rice": {
      name: "Fried Rice",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Summer", "Fall"],
      howToGet: "Cook in a Frying Pan (Socket & Pan). Joko mails the recipe at 3 Hearts, or cook manually.",
      recipe: "Frying Pan: Rice + Shallot (Summer forage) + Any Vegetable + Any Egg",
      tip: "Loved by Pablo — but HATED by Luke!"
    },
    "pumpkin-pie": {
      name: "Pumpkin Pie",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Fall"],
      howToGet: "Bake in an Oven (Socket & Pan) using Fall Pumpkins (Sam's General Store).",
      recipe: "Oven: Pumpkin + Sugar + Any Flour + Any Egg",
      tip: "Great Fall Loved gift for Pablo."
    },
    "sweet-potato-poutine": {
      name: "Sweet Potato Poutine",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Fall"],
      howToGet: "Cook in a Frying Pan (Socket & Pan) using Fall Sweet Potatoes.",
      recipe: "Frying Pan: Sweet Potato + Any Cheese + Any Oil",
      tip: "Loved by Pablo — easy once you have an Oil Press and Cheese Press."
    },
    "cauliflower-casserole": {
      name: "Cauliflower Casserole",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Spring"],
      howToGet: "Cook on a Skillet (Socket & Pan) using Spring Cauliflower and Potatoes.",
      recipe: "Skillet: Cauliflower + Potato + Any Flour",
      tip: "Easy Spring Loved gift for Pablo — perfect for his Spring 27 birthday!"
    },
    "fruit-juice": {
      name: "Fruit Juice (Any Juice)",
      category: "artisan",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Place any Fruit inside a Keg (unlocks at Farming Level 6) to brew Fruit Juice! Vegetable juice also counts for Theo ('All juice').",
      recipe: "Keg: Any 1× Fruit (e.g., Strawberry, Blueberry, Melon, Coconut)",
      tip: "Loved by BOTH Rafael and Theo! Easiest year-round high-quality gift for Rafael."
    },
    "sashimi": {
      name: "Sashimi",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Spring"],
      howToGet: "Prepare with a Chef Knife (Socket & Pan) using Spring-foraged Wasabi and any cheap fish.",
      recipe: "Chef Knife: Wasabi (Spring forage in Forest/Hillside) + Any Fish",
      tip: "Stockpile Wasabi in Spring to make tons of Sashimi for Rafael all year!"
    },
    "onyx": {
      name: "Onyx",
      category: "mining",
      difficulty: "medium",
      seasons: ["Any"],
      howToGet: "Crack Earth Geodes or Mystery Geodes at Sanchez Brothers Blacksmith (20g each), or mine in the Earth Cavern.",
      recipe: null,
      tip: "Rafael LOVES Onyx — ironic since he's the one cracking your geodes open!"
    },
    "pink-crystal": {
      name: "Pink Crystal",
      category: "mining",
      difficulty: "medium",
      seasons: ["Any"],
      howToGet: "Obtained by cracking Water Geodes or Mystery Geodes at Sanchez Brothers Blacksmith.",
      recipe: null,
      tip: "Specifically listed as a personal Like for Rafael (all other gems are universal Likes too)."
    },
    "mayonnaise": {
      name: "Mayonnaise / Large Mayonnaise",
      category: "artisan",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Place any Chicken Egg into a Mayonnaise Machine (unlocks at Ranching Level 2).",
      recipe: "Mayonnaise Machine: 1× Chicken Egg (or Large Egg)",
      tip: "Scott's #1 EASIEST daily Loved gift! Keep a stash in your pocket whenever visiting the Museum."
    },
    "geodes": {
      name: "Any Geode",
      category: "mining",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Drop frequently from breaking rocks inside the Earth, Water, Wind, and Fire Caverns (Cavern unlocks Spring Day 5+).",
      recipe: null,
      tip: "Scott LOVES raw uncracked Geodes — super easy Year 1 gift right from your first mine trip!"
    },
    "dinosaur-bones": {
      name: "Any Dinosaur Fossil / Bone",
      category: "mining",
      difficulty: "medium",
      seasons: ["Any"],
      howToGet: "Crack Fossil Nodes (found while diving in the ocean, mining, or tilling clovers) at Ling's Laboratory (20g each) to get Dinosaur Bones/Fossils.",
      recipe: null,
      tip: "Donate your first copy to the Museum, then gift duplicate dinosaur bones to Scott!"
    },
    "tea-leaf": {
      name: "Tea Leaf",
      category: "crop",
      difficulty: "easy",
      seasons: ["Spring", "Summer", "Fall"],
      howToGet: "Grow from Tea Leaf Seeds sold at Sam's General Store in Spring, Summer, or Fall (Town Rank E).",
      recipe: null,
      tip: "Scott LIKES raw Tea Leaves (and Raj LOVES them!). Put them in a Keg for Green Tea for Ben & Kenny."
    },
    "amaranth": {
      name: "Amaranth",
      category: "crop",
      difficulty: "easy",
      seasons: ["Fall"],
      howToGet: "Grow from Amaranth Seeds at Sam's General Store in Fall.",
      recipe: null,
      tip: "One of the few crops Scott personally LIKES (he dislikes most other vegetables!)."
    },
    "okra": {
      name: "Okra",
      category: "crop",
      difficulty: "easy",
      seasons: ["Summer"],
      howToGet: "Grow from Okra Seeds at Sam's General Store in Summer.",
      recipe: null,
      tip: "Liked by Scott (avoid giving to Noah, who dislikes it)."
    },
    "turnip": {
      name: "Turnip",
      category: "crop",
      difficulty: "easy",
      seasons: ["Spring"],
      howToGet: "Grow from Turnip Seeds at Sam's General Store in Spring (15g; matures in 4 days).",
      recipe: null,
      tip: "Liked by Scott — one of the very few vegetables he enjoys!"
    },
    "giant-stingray": {
      name: "Giant Stingray",
      category: "fish",
      difficulty: "hard",
      seasons: ["Spring", "Summer", "Fall", "Winter"],
      howToGet: "Legendary fish! Catch with an upgraded Fishing Pole (Gold/Osmium recommended) in the Deep Forest / River (Forest) — Afternoon/Evening during Sunny/Windy weather (Spring/Summer) or Deep Forest year-round.",
      recipe: null,
      tip: "Loved by BOTH Scott and Theo — donate your first catch to the Museum/Lake Temple before gifting duplicates!"
    },
    "red-king-arowana": {
      name: "Red King Arowana",
      category: "fish",
      difficulty: "hard",
      seasons: ["Fall", "Any"],
      howToGet: "Legendary fish! Catch in the Water/Wind/Fire Mines during Fall Days 22–28 (Afternoon/Evening), or in the Savannah any season.",
      recipe: null,
      tip: "Loved by BOTH Scott and Theo. Use Large Fish Bait for better odds."
    },
    "yellow-moray-eel": {
      name: "Yellow Moray Eel",
      category: "fish",
      difficulty: "hard",
      seasons: ["Spring", "Summer"],
      howToGet: "Legendary fish! Catch at the Ocean (Beach) at Night during Spring & Summer (Days 1–14 / specific windows, any weather).",
      recipe: null,
      tip: "Loved by BOTH Scott and Theo."
    },
    "green-sawfish": {
      name: "Green Sawfish",
      category: "fish",
      difficulty: "hard",
      seasons: ["Winter"],
      howToGet: "Legendary fish! Catch in Winter only at the Estuary or Deep Forest (Afternoon/Evening/Night).",
      recipe: null,
      tip: "Loved by Theo — use an Osmium Fishing Pole and Large Bait."
    },
    "monkfish": {
      name: "Monkfish",
      category: "fish",
      difficulty: "hard",
      seasons: ["Spring"],
      howToGet: "Legendary fish! Catch in Spring (Days 1–14) at the Ocean near the Forest during Evening/Night in Sunny or Windy weather.",
      recipe: null,
      tip: "Loved by Theo."
    },
    "octopus": {
      name: "Octopus",
      category: "fish",
      difficulty: "medium",
      seasons: ["Spring", "Summer", "Fall"],
      howToGet: "Catch with a Fishing Pole at the Ocean (Dock / Beach) at Night during Spring, Summer, or Fall (any weather).",
      recipe: null,
      tip: "Much easier to catch than the legendary fish Theo loves!"
    },
    "whole-coconut-drink": {
      name: "Whole Coconut Drink",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Prepare with a Chef Knife (Socket & Pan) using literally 1× Coconut! Shake palm trees on the Beach & Starlet Town to gather free Coconuts year-round.",
      recipe: "Chef Knife: Any 1× Coconut (makes 2×)",
      tip: "Theo's #1 EASIEST Year 1 Loved gift — free beach coconuts become 2 Loved drinks!"
    },
    "fish-taco": {
      name: "Fish Taco",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Cook on a Skillet (Socket & Pan). Emma mails the recipe at 2 Hearts, or cook manually anytime.",
      recipe: "Skillet: Tortilla + Any Fish + Any Mayonnaise",
      tip: "Loved by Theo — easy if you already make Mayo for Scott!"
    },
    "ocean-wine": {
      name: "Ocean Wine (Goldglow / Soka / Sea Spud / Sproutfruit Wine)",
      category: "ocean",
      difficulty: "hard",
      seasons: ["Any"],
      howToGet: "Grow underwater crops (Goldglow, Soka, Sea Spud, or Sproutfruit — unlocked via Town Rank A underwater farm), press into Ocean Juice in a Keg, then age in an Aging Barrel!",
      recipe: "Aging Barrel: Ocean Fruit Juice (Keg: Goldglow / Soka / Sea Spud / Sproutfruit)",
      tip: "Semeru LOVES all Ocean Wines (note: regular land wine is only Neutral for Semeru!)."
    },
    "reef-burger": {
      name: "Reef Burger",
      category: "ocean",
      difficulty: "hard",
      seasons: ["Any"],
      howToGet: "Cook on a Grill (Socket & Pan) using underwater crops (unlocked at Town Rank A). Recipe book found in the Merfolk Cooking Staff House bedroom, or cook manually.",
      recipe: "Grill: Spring Sealeaf + Sproutfruit + Any Flour + Any Scallop (makes 2×)",
      tip: "Signature Merfolk Loved dish for Semeru!"
    },
    "frozen-seagrass": {
      name: "Frozen Seagrass",
      category: "ocean",
      difficulty: "hard",
      seasons: ["Any"],
      howToGet: "Blend in a Blender (Socket & Pan). Recipe found at the Underwater Ranch, or cook manually once you have Mermoo Milk.",
      recipe: "Blender: Seaweed + Mermoo Milk (makes 2×)",
      tip: "Loved by Semeru — only 2 ingredients once your Underwater Barn is running!"
    },
    "deep-sea-elixir": {
      name: "Deep Sea Elixir",
      category: "ocean",
      difficulty: "hard",
      seasons: ["Any"],
      howToGet: "Blend in a Blender (Socket & Pan). Recipe found in the Merfolk Barracks! Water Essence drops from Water Slimes/Skullies in the Water Cavern or Cave of Memories.",
      recipe: "Blender: Spring Sealeaf + Red Reefbud + Water Essence (makes 2×)",
      tip: "Loved by Semeru — gives +10% diving proficiency if you drink extras!"
    },
    "blue-lobster": {
      name: "Blue Lobster",
      category: "ocean",
      difficulty: "medium",
      seasons: ["Fall", "Winter"],
      howToGet: "Catch with a Bug Net while diving in the 10m–20m Natural Area or Herding Area at Night during Fall & Winter (rare ocean critter).",
      recipe: null,
      tip: "Loved by Semeru! Use Crawling Critter Scent or traps in 10m zones to snag extras."
    },
    "gesha-coffee": {
      name: "Gesha Coffee (All Variants)",
      category: "artisan",
      difficulty: "hard",
      seasons: ["Any"],
      howToGet: "Raise a Luwak in your Barn (unlocks at Town Rank B) to get Gesha Coffee Beans, then brew them in a Keg! Aging in an Aging Barrel makes Aged Gesha Coffee.",
      recipe: "Keg: Gesha Coffee Bean (or Large Gesha Coffee Bean)",
      tip: "Semeru LOVES all Gesha Coffee variants (and Raj does too!). Semeru also LIKES regular Coffee."
    },
    "coffee": {
      name: "Coffee",
      category: "artisan",
      difficulty: "easy",
      seasons: ["Spring", "Summer"],
      howToGet: "Buy directly from Raj's Coffee Corner (100g) or Fishensips, OR grow Coffee Beans in Spring/Summer (Sam's General Store) and place them in a Keg!",
      recipe: "Keg: 1× Coffee Bean (or buy at Raj's Coffee Corner)",
      tip: "Semeru LIKES regular Coffee (great easy backup!), and Raj LOVES it. NEVER give Coffee to Mark (he HATES it)!"
    },
    "ocean-critters": {
      name: "All Ocean Critters",
      category: "ocean",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Catch with your Bug Net while diving in any ocean zone (10m–50m), or set Underwater Critter Traps.",
      recipe: null,
      tip: "Semeru LIKES all ocean critters — effortless gift whenever you swim past the Barracks!"
    },
    "ocean-fruit-flowers": {
      name: "Ocean Fruit, Flowers & Underwater Artisan Goods",
      category: "ocean",
      difficulty: "medium",
      seasons: ["Any"],
      howToGet: "Grow underwater seeds mixed at the Carnivorous Plant (Town Rank A underwater farm) and process in Kegs/Mason Jars/Bee Houses.",
      recipe: null,
      tip: "Liked by both Semeru and Agung (note: Agung dislikes ocean flowers, so stick to ocean fruit & underwater artisan goods for Agung!)."
    },
    "melon": {
      name: "Melon",
      category: "crop",
      difficulty: "easy",
      seasons: ["Summer"],
      howToGet: "Grow from Melon Seeds at Sam's General Store in Summer (130g; takes 12 days). Can also be grown in the Greenhouse year-round.",
      recipe: null,
      tip: "Surya's #1 EASIEST Loved gift! Save Osmium Melons from Summer for his Fall 25 birthday."
    },
    "pufferfish": {
      name: "Pufferfish",
      category: "fish",
      difficulty: "medium",
      seasons: ["Winter", "Any"],
      howToGet: "Catch at the Ocean (Dock) during Winter mornings/days, or inside the Mine water pools during Spring, Summer, and Fall.",
      recipe: null,
      tip: "Surya LOVES Pufferfish (marine biologist perks!)."
    },
    "herbed-tempeh": {
      name: "Herbed Tempeh",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Spring", "Summer"],
      howToGet: "Cook on a Grill (Socket & Pan). Kenny mails the recipe at 5 Hearts, or cook manually anytime.",
      recipe: "Grill: Tempeh (Soybean in Mason Jar) + Gourmet Salt (Sea Salt in Mill) + Basil (Spring/Summer forage)",
      tip: "Loved by Surya — also grants Debuff Immunity if eaten!"
    },
    "wild-mushroom-polenta": {
      name: "Wild Mushroom Polenta",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Summer", "Fall"],
      howToGet: "Cook in a Cooking Pot (Socket & Pan) using Summer/Fall Corn and any foraged Mushroom.",
      recipe: "Cooking Pot: Corn + Any Mushroom",
      tip: "Super easy 2-ingredient Loved dish for Surya in Summer & Fall!"
    },
    "lodeh": {
      name: "Lodeh",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Fall"],
      howToGet: "Cook in a Cooking Pot (Socket & Pan) using Fall Eggplant, Tempeh, any vegetable, and a beach Coconut.",
      recipe: "Cooking Pot: Eggplant + Tempeh (Soybean in Mason Jar) + Any Vegetable + Any Coconut",
      tip: "Traditional Indonesian dish loved by Surya!"
    },
    "kelp-essence": {
      name: "Any Kelp Essence (Bronze / Silver / Gold / Osmium)",
      category: "artisan",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Harvest Kelp with your Scythe while diving, then process 10× Kelp + 1× Glass in an Extractor (unlocks at Diving Level 2).",
      recipe: "Extractor: 10× Kelp + 1× Glass",
      tip: "Surya personally LIKES all Kelp Essences — great if you're diving regularly (note: most other islanders dislike kelp essence!)."
    },
    "mango": {
      name: "Mango",
      category: "crop",
      difficulty: "medium",
      seasons: ["Summer"],
      howToGet: "Harvest from a Mango Fruit Tree Sapling bought at Sam's General Store (Town Rank D; fruits in Summer). Save extras in a chest for Winter!",
      recipe: null,
      tip: "Wakuu's easiest Loved gift — stockpile Osmium Mangoes in Summer for his Winter 8 birthday!"
    },
    "salmon": {
      name: "Salmon",
      category: "fish",
      difficulty: "easy",
      seasons: ["Spring", "Fall", "Winter"],
      howToGet: "Catch with a Fishing Pole in the River (Farm / Town / Forest) or Lake during Fall, Winter, or Spring (any weather).",
      recipe: null,
      tip: "Wakuu LOVES raw Salmon — super reliable Year 1 Winter gift right around his Winter 8 birthday!"
    },
    "cenil": {
      name: "Cenil",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Fall"],
      howToGet: "Prepare in a Ceramic Bowl (Socket & Pan) using Fall Taro Root, Sugar, and any Coconut.",
      recipe: "Ceramic Bowl: Taro Root + Sugar + Any Coconut",
      tip: "Loved by Wakuu (and Liked by Raj!)."
    },
    "chocolate-chip-muffins": {
      name: "Chocolate Chip Muffins",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Fall"],
      howToGet: "Bake in an Oven (Socket & Pan) using Cocoa Beans (Fall tree sapling), flour, and an egg.",
      recipe: "Oven: Cocoa Bean + Any Flour + Any Egg",
      tip: "Wakuu's signature favorite treat!"
    },
    "corn-on-the-cob": {
      name: "Corn on the Cob",
      category: "cooking",
      difficulty: "easy",
      seasons: ["Summer", "Fall"],
      howToGet: "Cook on a Grill (Socket & Pan). Frank mails the recipe at 2 Hearts, or cook manually anytime.",
      recipe: "Grill: Corn (Summer/Fall crop) + Any Butter",
      tip: "Personally LIKED by Wakuu."
    },
    "fish-all": {
      name: "Any Fish",
      category: "fish",
      difficulty: "easy",
      seasons: ["Any"],
      howToGet: "Catch using your Fishing Pole in any River, Pond, Lake, Estuary, Mine water, or Ocean spot.",
      recipe: null,
      tip: "Agung personally LIKES all fish! (On land, fish are universally Disliked except for specific characters' overrides.)"
    },
    "coffee-bean": {
      name: "Coffee Bean / Gesha Coffee Bean",
      category: "crop",
      difficulty: "easy",
      seasons: ["Spring", "Summer"],
      howToGet: "Grow from Coffee Seeds bought at Sam's General Store in Spring & Summer (regrows every 2 days!). Gesha Beans come from Luwaks.",
      recipe: null,
      tip: "Raj LOVES all raw Coffee Beans and Gesha Coffee Beans!"
    },
    "apple-pie": {
      name: "Apple Pie",
      category: "cooking",
      difficulty: "medium",
      seasons: ["Fall"],
      howToGet: "Bake in an Oven (Socket & Pan) using Apples (Fall fruit tree), Wheat Flour, Butter, and Honey.",
      recipe: "Oven: Apple + Wheat Flour + Butter + Any Honey (makes 2×)",
      tip: "Loved by Raj — must specifically use Wheat Flour and regular Honey (not Black Honey)."
    }
  },

  bachelors: [
    {
      id: "agung",
      name: "Agung",
      pronouns: "he/him",
      realm: "Merfolk Kingdom",
      isMerfolk: true,
      isNonBinary: false,
      isNewV13: true,
      birthday: { season: "Summer", day: 8 },
      occupation: "Royal Gatekeeper",
      residence: "Merfolk Kingdom (Palace Gate / Barracks)",
      family: "Named after his famed great-great-uncle",
      palette: { bg: "#0E7490", soft: "#E0F4F8", accent: "#0891B2", text: "#0C4A6E" },
      emblem: "trident",
      tagline: "Witty, fiercely loyal merfolk gatekeeper with a soft spot beneath the banter.",
      bio: "Patrolling the Merfolk Kingdom waters alongside Denali, Agung starts out suspicious of land-dwellers due to human pollution. Earn his trust and his sharp wit melts into playful, heartfelt warmth and curiosity.",
      unlockNote: "Requires completing 'Roots Above', 'One of Us', and 'Merfolk Chaperone Part 4' (added as romanceable in Update 1.3 'Ocean & Kisses').",
      easiestLove: "Any Seashell or Gem",
      scheduleSummary: [
        "Patrols the Merfolk Kingdom Gate and Palace plaza during daytime.",
        "Visits the Underwater General Store & Barracks in the afternoon/evening.",
        "Visits Starlet Town on land after completing the Merfolk Chaperone quests!"
      ],
      lovedItems: ["seashells", "gems", "black-pearl", "mermoo-milk", "summer-burger", "pink-diamond"],
      likedItems: ["fish-all", "ocean-fruit-flowers", "solar-core", "kue-lapis"],
      universalLikesNote: "Cooked dishes & consumables work as Universal Likes. Note: Land flowers, land fruits, land vegetables, and land artisan goods are only Neutral for Agung.",
      disliked: ["All Eggs", "All Ocean Flowers", "All Fishing & Bug Baits"],
      hated: ["All Clothing", "Flower Bouquet", "Giant Isopod"]
    },
    {
      id: "ben",
      name: "Ben",
      pronouns: "he/him",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: false,
      birthday: { season: "Spring", day: 22 },
      occupation: "Traveling Merchant",
      residence: "Ben's Caravan (West Forest)",
      family: "Funbucket (pet duck)",
      palette: { bg: "#B45309", soft: "#FEF3C7", accent: "#D97706", text: "#78350F" },
      emblem: "leaf",
      tagline: "Free-spirited vegan nomad who runs a cozy caravan shop with his duck Funbucket.",
      bio: "Easygoing, philosophical, and deeply devoted to nature and animals, Ben sells rare curios from his woodland caravan. He is strictly plant-based—never bring him dairy, eggs, honey, or fish!",
      unlockNote: null,
      easiestLove: "Any Mushroom, Banana, or Green Tea",
      scheduleSummary: [
        "Runs Ben's Caravan in the West Forest on weekends & select weekdays.",
        "Strolls near the Lake, Woodlands, and Beach for meditation and foraging.",
        "Travels out of town occasionally during parts of Fall/Winter (check the island map!)."
      ],
      lovedItems: ["mushrooms", "shiitake", "morel", "banana", "green-tea", "pink-diamond"],
      likedItems: ["vegan-taco", "candied-tree-seed", "vegetable-jerky"],
      universalLikesNote: "All land Flowers (except Violet), Fruits, Vegetables, Gems, and vegan Cooked/Artisan items are Universal Likes.",
      disliked: ["All Milk & Cheese", "All Eggs & Mayonnaise", "All Honey & Yogurt", "Eggplant Lasagna, Omurice, Sunny-Side-Up Egg", "Fish Taco, Sushi, Sashimi, Clam Chowder, Seafood Ramen"],
      hated: ["All Metal Ores"]
    },
    {
      id: "charles",
      name: "Charles",
      pronouns: "he/him",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: false,
      birthday: { season: "Winter", day: 4 },
      occupation: "Town Doctor",
      residence: "Starlet Town Clinic",
      family: "None on island",
      palette: { bg: "#1D4ED8", soft: "#DBEAFE", accent: "#2563EB", text: "#1E3A8A" },
      emblem: "medical",
      tagline: "Caring, slightly neurotic town doctor who's allergic to pollen and lactose-intolerant.",
      bio: "Dedicated to keeping Starlet Town healthy, Charles works alongside Yuri at the Clinic and loves chatting with locals at Fishensips. Keep flowers and milk far away from him—they trigger his allergies and stomach!",
      unlockNote: null,
      easiestLove: "Strawberry or Blueberry",
      scheduleSummary: [
        "Works inside the Starlet Town Clinic most weekdays (09:00–17:00).",
        "Unwinds at Fishensips Tavern in the evenings and visits the town square.",
        "Takes quiet walks near the park and Beach on days off."
      ],
      lovedItems: ["strawberry", "blueberry", "burrito", "falafel", "cookies", "diamond", "pink-diamond"],
      likedItems: ["candied-tree-seed", "bug-jerky", "vegetable-jerky"],
      universalLikesNote: "All Fruits, Vegetables, Gems, Eggs, non-milk Artisan Goods, and Cooked Dishes are Universal Likes — NEVER gift Flowers or Milk!",
      disliked: ["Universal dislikes (Fish, Trash, Metal, Geodes)"],
      hated: ["All Flowers & Flower Bouquet (Pollen Allergy!)", "All Milk (Lactose-Intolerant!)"]
    },
    {
      id: "kenny",
      name: "Kenny",
      pronouns: "he/him",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: false,
      birthday: { season: "Spring", day: 9 },
      occupation: "Rancher",
      residence: "Jack's Ranch (Hillside)",
      family: "Jack (father), Kira (mother)",
      palette: { bg: "#15803D", soft: "#DCFCE7", accent: "#16A34A", text: "#14532D" },
      emblem: "flute",
      tagline: "Gentle, nature-loving rancher who plays his flute by the lake and adores animals.",
      bio: "Born and raised on Coral Island, Kenny helps run his family's ranch while bringing warmth and friendliness everywhere he goes. Like Ben, he loves plant-based treats and avoids animal-product dishes.",
      unlockNote: null,
      easiestLove: "Soybean or Green Tea",
      scheduleSummary: [
        "Tends animals at Jack's Ranch in the Hillside most mornings.",
        "Plays his flute by the Lake or visits the Sanchez Brothers Blacksmith.",
        "Hangs out at Fishensips Tavern on weekend evenings."
      ],
      lovedItems: ["soybean", "green-tea", "kombucha", "vegan-taco", "hash-browns", "lychee", "roasted-almonds", "pink-diamond"],
      likedItems: ["mushrooms", "candied-tree-seed", "vegetable-jerky"],
      universalLikesNote: "All Flowers (except Violet), Fruits, Vegetables, Gems, and plant-based Cooked/Artisan items are Universal Likes.",
      disliked: ["Clam Chowder", "Fish Taco", "Seafood Ramen", "Sushi", "Sashimi"],
      hated: ["All Eggs & All Milk", "All Cheese", "Eggplant Lasagna", "Omurice", "Sunny-Side-Up Egg"]
    },
    {
      id: "luke",
      name: "Luke",
      pronouns: "he/him",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: false,
      birthday: { season: "Fall", day: 16 },
      occupation: "Owner of Socket & Pan / Vineyard",
      residence: "Hillside Manor (Vineyard)",
      family: "Walter (father), Bree (mother), Taco (dog)",
      palette: { bg: "#7C2D12", soft: "#FFEDD5", accent: "#C2410C", text: "#7C2D12" },
      emblem: "wine",
      tagline: "Driven boutique tech shop owner carving his own path beyond his wealthy family's shadow.",
      bio: "Luke runs Socket & Pan Electronics while helping out at his parents' vineyard alongside his beloved dog, Taco. He has refined culinary tastes—give him cozy European dishes, wine, or simple Tomato Soup.",
      unlockNote: null,
      easiestLove: "Tomato Soup or Any Wine",
      scheduleSummary: [
        "Runs Socket & Pan Electronics in Starlet Town during shop hours (09:00–17:00).",
        "Hangs out at Hillside Vineyard on Sundays (often with Surya!) and walks Taco.",
        "Visits Fishensips Tavern or Sam's General Store in the evenings."
      ],
      lovedItems: ["tomato-soup", "butter-croissant", "stew", "ratatouille", "eggplant-lasagna", "wine", "pink-diamond"],
      likedItems: ["candied-tree-seed", "bug-jerky", "vegetable-jerky"],
      universalLikesNote: "All Flowers (except Violet), Fruits, Vegetables, Gems, Eggs, Milk, Artisan Goods, and Cooked Dishes (except Fried Rice & Hash Browns) are Universal Likes.",
      disliked: ["Universal dislikes (Fish, Trash, Metal)"],
      hated: ["All Minerals", "All Beach Forageables", "Fried Rice", "Hash Browns"]
    },
    {
      id: "mark",
      name: "Mark",
      pronouns: "he/him",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: false,
      birthday: { season: "Spring", day: 18 },
      occupation: "Band of Smiles Adventurer",
      residence: "Garden Lane (with Anne, Paul & Zoe) / B.O.S. HQ",
      family: "Anne (sister), Paul (brother-in-law), Zoe (niece)",
      palette: { bg: "#991B1B", soft: "#FEE2E2", accent: "#DC2626", text: "#7F1D1D" },
      emblem: "shield",
      tagline: "Gruff, towering adventurer with a marshmallow heart—especially for stray animals.",
      bio: "A dedicated member of the Band of Smiles who calls you 'Garden Rake', Mark seems intimidating at first glance. Beneath the tough exterior is a fiercely protective softie who loves cozy food, Shiitake mushrooms, and rescuing animals.",
      unlockNote: null,
      easiestLove: "Shiitake or Tomato Soup",
      scheduleSummary: [
        "Spends mornings near the Forest Cabin, Cavern entrance, or Band of Smiles HQ.",
        "Visits the Animal Shelter / Community Center and town pathways.",
        "Relaxes at Fishensips Tavern in the evenings."
      ],
      lovedItems: ["shiitake", "tomato-soup", "hot-cocoa", "egg-custard", "pink-diamond"],
      likedItems: ["morel", "donut", "smoked-salmon", "sardine", "beer", "sweet-potato", "honey"],
      universalLikesNote: "All Flowers (except Violet), Fruits, Vegetables (except Hot Pepper), Gems, Eggs, Milk, and non-coffee Cooked/Artisan items are Universal Likes.",
      disliked: ["Universal dislikes"],
      hated: ["All Coffee (Coffee, Aged, Gesha!)", "Hot Pepper", "Goat Cheese"]
    },
    {
      id: "noah",
      name: "Noah",
      pronouns: "he/him",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: false,
      birthday: { season: "Winter", day: 10 },
      occupation: "Fishensips Tavern Staff",
      residence: "Betty's House (Town)",
      family: "Betty (mother), Frank (older brother), Aaliyah (sister), Erika (sister-in-law)",
      palette: { bg: "#0F766E", soft: "#CCFBF1", accent: "#0D9488", text: "#115E59" },
      emblem: "moon",
      tagline: "Warm-hearted island native, devoted son, and secret sci-fi & paranormal enthusiast.",
      bio: "After university, Noah happily returned home to help run Fishensips Tavern and look after his mom, Betty. He loves long island walks, bingeing 'Game of Cones', and swapping conspiracy theories with Alice.",
      unlockNote: null,
      easiestLove: "Sunny-Side-Up Egg",
      scheduleSummary: [
        "Starts mornings at Betty's House or jogging/walking through Starlet Town.",
        "Works shifts at Fishensips Tavern in the afternoons and evenings.",
        "Spends free time at the Beach, Library, or chatting with Alice at Coral Inn."
      ],
      lovedItems: ["sunny-side-up-egg", "clam-chowder", "sushi", "gnocchi", "roasted-mushroom", "durian", "pink-diamond"],
      likedItems: ["milk", "candied-tree-seed", "bug-jerky"],
      universalLikesNote: "All Flowers (except Violet & Black Rose), Fruits, Vegetables (except Okra), Gems, Eggs, Milk, and Cooked Dishes (except Yogurt) are Universal Likes.",
      disliked: ["All Raw Mushrooms (yet loves Roasted Mushroom!)", "Okra"],
      hated: ["Yogurt", "All Metal Bars (Bronze, Silver, Gold, Osmium)", "Black Rose"]
    },
    {
      id: "pablo",
      name: "Pablo",
      pronouns: "he/him",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: false,
      birthday: { season: "Spring", day: 27 },
      occupation: "Blacksmith",
      residence: "Sanchez Brothers Blacksmith",
      family: "Rafael (younger brother), Antonio (cousin)",
      palette: { bg: "#BE123C", soft: "#FFE4E6", accent: "#E11D48", text: "#881337" },
      emblem: "anvil",
      tagline: "Charismatic, perpetually smiling blacksmith who's the life of every Starlet Town party.",
      bio: "Outgoing, flirty, and deeply proud of his family's craft, Pablo co-runs the Blacksmith shop with his quieter younger brother Rafael. He's obsessed with hearty comfort food and anything pickled in a Mason Jar.",
      unlockNote: null,
      easiestLove: "Any Pickled Vegetable",
      scheduleSummary: [
        "Works at Sanchez Brothers Blacksmith most weekdays (09:00–17:00).",
        "Lifts weights / hangs out at the Community Center & town square.",
        "Regularly socializes at Fishensips Tavern at night (especially Fridays & weekends)."
      ],
      lovedItems: ["pickled-items", "pizza", "fried-rice", "pumpkin-pie", "sweet-potato-poutine", "cauliflower-casserole", "pink-diamond"],
      likedItems: ["candied-tree-seed", "bug-jerky", "vegetable-jerky"],
      universalLikesNote: "All Flowers (except Violet), Cooked Dishes, Eggs, Milk, and Artisan Goods (except Kombucha) are Universal Likes. Note: Raw Fruits, Vegetables, and Gems are only Neutral for Pablo!",
      disliked: ["All Mushrooms", "All Coconuts", "Apple, Lemon, Olive, Turnip"],
      hated: ["Durian", "Kombucha"]
    },
    {
      id: "rafael",
      name: "Rafael",
      pronouns: "he/him",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: false,
      birthday: { season: "Fall", day: 4 },
      occupation: "Blacksmith",
      residence: "Sanchez Brothers Blacksmith",
      family: "Pablo (older brother), Antonio (cousin)",
      palette: { bg: "#334155", soft: "#E2E8F0", accent: "#475569", text: "#1E293B" },
      emblem: "hammer",
      tagline: "Shy, gentle-giant blacksmith who loves quiet nights, scary movies, and sweet fruit juice.",
      bio: "The softer-spoken younger half of the Sanchez Brothers, Rafael pours his soul into metalwork behind the forge. Though reserved in crowds, he's deeply loyal, romantic, and adores spending cozy one-on-one time with you.",
      unlockNote: null,
      easiestLove: "Fruit Juice (any fruit in a Keg) or Sashimi",
      scheduleSummary: [
        "Works inside Sanchez Brothers Blacksmith during daytime hours.",
        "Takes peaceful evening walks near the Beach, Cemetery, or Lake.",
        "Occasionally joins Pablo at Fishensips Tavern or reads quietly at home."
      ],
      lovedItems: ["fruit-juice", "sashimi", "onyx", "pink-diamond"],
      likedItems: ["pink-crystal", "gems", "candied-tree-seed", "bug-jerky"],
      universalLikesNote: "All Flowers (except Violet), Fruits, Vegetables, Gems, Milk, Artisan Goods, and Cooked Dishes (except Fresh Salad) are Universal Likes.",
      disliked: ["All Mushrooms"],
      hated: ["All Eggs", "Fresh Salad"]
    },
    {
      id: "scott",
      name: "Scott",
      pronouns: "he/him",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: false,
      birthday: { season: "Spring", day: 12 },
      occupation: "Archaeologist & Museum Curator",
      residence: "Lake Cabin (north of Town)",
      family: "None on island (best friends with Charles & Luke)",
      palette: { bg: "#92400E", soft: "#FEF3C7", accent: "#D97706", text: "#78350F" },
      emblem: "fossil",
      tagline: "Enthusiastic, slightly scatterbrained museum curator on a quest to restore Starlet's history.",
      bio: "Always brimming with golden-retriever energy, Scott leads the restoration of the Coral Island Museum. Bring him raw Geodes, duplicate Dinosaur Fossils, or plain Mayonnaise and you'll win his heart in record time.",
      unlockNote: null,
      easiestLove: "Mayonnaise or Any Geode",
      scheduleSummary: [
        "Works at the Coral Island Museum almost every weekday (09:00–17:00).",
        "Grabs coffee at Raj's Coffee Corner or hangs out at Fishensips Tavern.",
        "Explores near the Lake Cabin and Beach on weekends."
      ],
      lovedItems: ["mayonnaise", "geodes", "dinosaur-bones", "egg-custard", "falafel", "giant-stingray", "red-king-arowana", "yellow-moray-eel", "pink-diamond"],
      likedItems: ["tea-leaf", "amaranth", "okra", "turnip"],
      universalLikesNote: "All Gems, Milk, Artisan Goods, Cooked Dishes, and Flowers (EXCEPT Tulip & Violet!) are Universal Likes. Note: All Fruits are Neutral and most Vegetables are Disliked!",
      disliked: ["All Vegetables (except Amaranth, Okra, Turnip, Tea Leaf)"],
      hated: ["Tulip", "Violet"]
    },
    {
      id: "semeru",
      name: "Semeru",
      pronouns: "he/him",
      realm: "Merfolk Kingdom",
      isMerfolk: true,
      isNonBinary: false,
      birthday: { season: "Spring", day: 5 },
      occupation: "Merfolk Guard Captain",
      residence: "Merfolk Kingdom Barracks",
      family: "Sworn protector of the Merfolk Royal Family",
      palette: { bg: "#1E3A8A", soft: "#DBEAFE", accent: "#2563EB", text: "#172554" },
      emblem: "shark",
      tagline: "Stoic, silver-haired captain of the Merfolk Guard with a fierce sense of duty—and a love for cold beer.",
      bio: "Initially wary of humans after years of ocean pollution, Semeru respects strength, dedication, and honesty. Once you heal the ocean and win his trust, he reveals a deeply devoted, protective romantic side.",
      unlockNote: "Requires completing 'Roots Above' and 'One of Us' (ocean healing storyline) to unlock full Merfolk gifting & romance.",
      easiestLove: "Any Beer (Wheat/Barley in Keg or buy at Tavern)",
      scheduleSummary: [
        "Stands guard outside the Naga Palace or trains at the Merfolk Barracks.",
        "Visits Starlet Town on land (especially Fishensips Tavern!) during his land-expedition weeks after 'One of Us'.",
        "Checks in at the Ocean Caves & Kingdom Square in the evenings."
      ],
      lovedItems: ["beer", "ocean-wine", "reef-burger", "frozen-seagrass", "deep-sea-elixir", "black-pearl", "blue-lobster", "gesha-coffee", "pink-diamond"],
      likedItems: ["coffee", "solar-core", "ocean-critters", "ocean-fruit-flowers"],
      universalLikesNote: "Cooked Dishes & Gems work as Likes. Note: Land Fruits, Land Vegetables, Land Flowers, Land Artisan Goods, and Land Wine are only Neutral for Semeru!",
      disliked: ["Great White Shark", "Smoked Fish", "All Baits"],
      hated: ["Universal hates only (Trash, Failed Dish, Bombs, Seeds)"]
    },
    {
      id: "surya",
      name: "Surya",
      pronouns: "he/him",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: false,
      birthday: { season: "Fall", day: 25 },
      occupation: "Marine Biologist (Laboratory)",
      residence: "Carpenter's House (Hillside)",
      family: "Joko (uncle), Dinda (aunt), Archie (cousin)",
      palette: { bg: "#0369A1", soft: "#E0F2FE", accent: "#0284C7", text: "#0C4A6E" },
      emblem: "wave",
      tagline: "Kind, idealistic marine biologist who moved to the island to help Ling restore the coral reefs.",
      bio: "Just like the farmer, Surya is a newcomer starting fresh on Coral Island. He lives with his uncle Joko and aunt Dinda, researches ocean restoration at the Lab, plays beach volleyball on Saturdays, and hangs with Luke at the vineyard.",
      unlockNote: null,
      easiestLove: "Melon (Summer crop) or Wild Mushroom Polenta",
      scheduleSummary: [
        "Mon–Fri: Works at Ling's Laboratory (10:00–18:25); grabs tea at the Tavern Friday afternoons.",
        "Saturday: Plays volleyball at the Beach with Anne, Paul, and Zoe (08:00–17:00).",
        "Sunday: Hangs out with Luke at the Hillside Vineyard (08:00–15:50)."
      ],
      lovedItems: ["melon", "pufferfish", "herbed-tempeh", "wild-mushroom-polenta", "lodeh", "pink-diamond"],
      likedItems: ["kelp-essence", "candied-tree-seed", "vegetable-jerky"],
      universalLikesNote: "All Flowers (except Violet), Fruits, Vegetables, Gems, Eggs, non-milk Artisan Goods, and Cooked Dishes are Universal Likes — plus he loves/likes Kelp Essence!",
      disliked: ["Universal dislikes"],
      hated: ["All Milk"]
    },
    {
      id: "theo",
      name: "Theo",
      pronouns: "he/him",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: false,
      birthday: { season: "Fall", day: 11 },
      occupation: "Fisherman & Live Musician",
      residence: "2 Main Avenue (Town)",
      family: "Jim (father), Lily (sister)",
      palette: { bg: "#047857", soft: "#D1FAE5", accent: "#059669", text: "#064E3B" },
      emblem: "guitar",
      tagline: "Laid-back island fisherman who strums guitar at the tavern and treasures his family.",
      bio: "Sun-kissed, musical, and easy to talk to, Theo spends his days casting lines off the Lighthouse pier and his weekends playing acoustic sets at Fishensips. Skip the alcohol and milk—bring him fresh Juice or a Whole Coconut Drink!",
      unlockNote: null,
      easiestLove: "Whole Coconut Drink or Any Juice",
      scheduleSummary: [
        "Fishes at the Beach Docks, Lighthouse Pier, or Forest River most mornings & afternoons.",
        "Performs live guitar sets at Fishensips Tavern on weekend evenings.",
        "Hangs out at home (2 Main Ave) with Jim and Lily or near the Beach Shack."
      ],
      lovedItems: ["whole-coconut-drink", "fruit-juice", "fish-taco", "octopus", "monkfish", "giant-stingray", "red-king-arowana", "yellow-moray-eel", "green-sawfish", "pink-diamond"],
      likedItems: ["candied-tree-seed", "bug-jerky", "vegetable-jerky"],
      universalLikesNote: "All Flowers (EXCEPT Peony & Violet), Fruits, Vegetables, Gems, Eggs, Cooked Dishes, and non-alcohol Artisan Goods are Universal Likes. (Regular Fish are Neutral, not Disliked.)",
      disliked: ["Goat Cheese"],
      hated: ["All Wine, Beer & Sake", "All Milk", "Peony", "Almond", "Black Truffle & White Truffle"]
    },
    {
      id: "wakuu",
      name: "Wakuu",
      pronouns: "he/him",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: false,
      birthday: { season: "Winter", day: 8 },
      occupation: "Astrophysicist",
      residence: "Observatory (near Lighthouse)",
      family: "Wataru (father)",
      palette: { bg: "#3730A3", soft: "#E0E7FF", accent: "#4F46E5", text: "#312E81" },
      emblem: "star",
      tagline: "Brilliant, trend-setting astrophysicist whose hair changes color every single season.",
      bio: "Living at the Observatory perched above the ocean, Wakuu studies the cosmos while navigating a complicated bond with his traditionalist father, Wataru. He loves sweet treats, Mangoes, Vegan Tacos, and raw Salmon!",
      unlockNote: null,
      easiestLove: "Mango, Salmon, or Vegan Taco",
      scheduleSummary: [
        "Works at the Observatory near the Lighthouse on most days & nights.",
        "Visits the Beach pier, Library, or Fishensips Tavern during afternoons/evenings.",
        "Look out for his fresh hair color on Day 1 of every new season!"
      ],
      lovedItems: ["mango", "salmon", "vegan-taco", "cenil", "chocolate-chip-muffins", "pink-diamond"],
      likedItems: ["corn-on-the-cob", "cookies", "candied-tree-seed"],
      universalLikesNote: "All Flowers (except Violet), Fruits (except Starfruit), Vegetables, Gems, Eggs, Milk, Artisan Goods, and Cooked Dishes (except Green Smoothie & Slimy Okra) are Universal Likes.",
      disliked: ["Universal dislikes"],
      hated: ["Starfruit", "Green Smoothie", "Slimy Okra"]
    },
    {
      id: "raj",
      name: "Raj",
      pronouns: "they/them",
      realm: "Starlet Town",
      isMerfolk: false,
      isNonBinary: true,
      birthday: { season: "Winter", day: 2 },
      occupation: "Owner & Barista at Raj's Coffee Corner",
      residence: "Raj's Coffee Corner (Town)",
      family: "None on island",
      palette: { bg: "#6D28D9", soft: "#EDE9FE", accent: "#7C3AED", text: "#4C1D95" },
      emblem: "coffee",
      tagline: "Passionate artisan barista (non-binary, they/them) who turned Starlet Town onto specialty coffee.",
      bio: "Included as an optional toggle since many guides list Raj alongside the bachelors: Raj owns and brews at Raj's Coffee Corner. Give them literally any coffee, coffee bean, or tea leaf to make their day!",
      unlockNote: "Non-binary romance candidate (they/them) — toggled on via 'Include Raj (they/them)'.",
      easiestLove: "Coffee, Coffee Bean, or Tea Leaf",
      scheduleSummary: [
        "Runs Raj's Coffee Corner in central Starlet Town most mornings & afternoons.",
        "Visits the Beach, Tavern, and Hillside paths on evenings and days off."
      ],
      lovedItems: ["coffee", "coffee-bean", "gesha-coffee", "tea-leaf", "green-tea", "apple-pie", "donut", "pink-diamond"],
      likedItems: ["cenil", "candied-tree-seed"],
      universalLikesNote: "All Flowers (except Violet), Fruits, Gems, Eggs, Milk, Artisan Goods, and Cooked Dishes (except Jamu) are Universal Likes.",
      disliked: ["All Vegetables"],
      hated: ["Jamu"]
    }
  ]
};
