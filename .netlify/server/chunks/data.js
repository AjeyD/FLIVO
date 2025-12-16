const products = [
  {
    id: "high-protein-ketchup",
    name: "High Protein Ketchup",
    slug: "ketchup",
    description: "Revolutionize your meals with our High Protein Ketchup. Packed with 20g of protein per serving, zero added sugar, and made with clean label ingredients. Perfect for fitness enthusiasts who refuse to compromise on taste. Our ketchup is crafted with premium tomatoes and enhanced with plant-based protein, delivering the classic ketchup flavor you love with the nutrition your body needs.",
    shortDescription: "20g protein, zero sugar, pure taste",
    price: 499,
    originalPrice: 599,
    images: [
      "/images/products/ketchup-1.png",
      "/images/products/ketchup-2.png",
      "/images/products/ketchup-3.png"
    ],
    category: "Condiments",
    protein: 20,
    sugar: 0,
    calories: 45,
    servingSize: "30g",
    ingredients: [
      "Tomato Concentrate",
      "Plant-Based Protein Blend",
      "Apple Cider Vinegar",
      "Natural Spices",
      "Stevia Leaf Extract",
      "Sea Salt",
      "Onion Powder",
      "Garlic Powder"
    ],
    benefits: [
      "20g of high-quality protein per serving",
      "Zero added sugar - sweetened naturally",
      "Clean label with no artificial preservatives",
      "Keto and diabetic friendly",
      "Perfect for post-workout meals"
    ],
    inStock: true,
    isNew: true,
    rating: 4.8,
    reviewCount: 247
  },
  {
    id: "high-protein-chocolate-spread",
    name: "High Protein Chocolate Spread",
    slug: "chocolate-spread",
    description: "Indulge guilt-free with our High Protein Chocolate Spread. A fitness-friendly alternative to traditional spreads that delivers rich, creamy chocolate flavor with added protein. Perfect for spreading on toast, adding to smoothie bowls, or using in your favorite baking recipes.",
    shortDescription: "Rich chocolate, high protein, guilt-free",
    price: 549,
    images: [
      "/images/products/chocolate-spread-1.png",
      "/images/products/chocolate-spread-2.png"
    ],
    category: "Spreads",
    protein: 15,
    sugar: 2,
    calories: 80,
    servingSize: "30g",
    ingredients: [
      "Cocoa Powder",
      "Whey Protein Isolate",
      "Hazelnut Butter",
      "Coconut Oil",
      "Stevia Leaf Extract",
      "Natural Vanilla Flavor"
    ],
    benefits: [
      "15g protein per serving",
      "Low sugar - only 2g",
      "Rich and creamy texture",
      "Versatile for many recipes",
      "No palm oil"
    ],
    inStock: false,
    isComingSoon: true,
    rating: 0,
    reviewCount: 0
  },
  {
    id: "high-protein-alfredo-sauce",
    name: "High Protein Alfredo Pasta Sauce",
    slug: "alfredo-sauce",
    description: "Restaurant-quality Alfredo sauce with a protein boost. Creamy, indulgent, and perfect for guilt-free pasta nights. Our High Protein Alfredo Sauce transforms your regular pasta into a muscle-building meal without sacrificing the classic taste you crave.",
    shortDescription: "Creamy Alfredo with protein power",
    price: 449,
    images: [
      "/images/products/alfredo-sauce-1.png",
      "/images/products/alfredo-sauce-2.png"
    ],
    category: "Sauces",
    protein: 18,
    sugar: 1,
    calories: 95,
    servingSize: "50g",
    ingredients: [
      "Cream Cheese",
      "Protein Blend",
      "Parmesan Cheese",
      "Garlic",
      "Italian Herbs",
      "Black Pepper"
    ],
    benefits: [
      "18g protein per serving",
      "Restaurant-quality taste",
      "Ready to use",
      "Low carb friendly",
      "Perfect for meal prep"
    ],
    inStock: false,
    isComingSoon: true,
    rating: 0,
    reviewCount: 0
  }
];
const testimonials = [
  {
    id: "1",
    name: "Rahul Sharma",
    role: "Fitness Coach",
    content: "Finally, a ketchup that fits my macros! I use Flivo on everything - burgers, eggs, chicken. The protein boost is real and the taste is incredible.",
    rating: 5,
    productUsed: "High Protein Ketchup"
  },
  {
    id: "2",
    name: "Priya Patel",
    role: "Marathon Runner",
    content: "As an athlete, I watch everything I eat. Flivo gives me the flavor I crave without the sugar crash. It's become a staple in my kitchen.",
    rating: 5,
    productUsed: "High Protein Ketchup"
  },
  {
    id: "3",
    name: "Arjun Mehta",
    role: "Gym Owner",
    content: "I recommend Flivo to all my clients. It's the perfect addition to any meal prep routine. Great taste, clean ingredients, and extra protein.",
    rating: 5,
    productUsed: "High Protein Ketchup"
  },
  {
    id: "4",
    name: "Sneha Kapoor",
    role: "Nutritionist",
    content: "I love that I can recommend Flivo to my diabetic clients. Zero sugar and high protein - it's exactly what healthy eating should look like.",
    rating: 5,
    productUsed: "High Protein Ketchup"
  },
  {
    id: "5",
    name: "Vikram Singh",
    role: "Bodybuilder",
    content: "During prep, every gram of protein counts. Flivo helps me hit my daily protein goals while still enjoying delicious food. Game changer!",
    rating: 5,
    productUsed: "High Protein Ketchup"
  }
];
const faqs = [
  {
    question: "How does Flivo ketchup have so much protein?",
    answer: "Our proprietary formula combines premium tomato concentrate with a high-quality plant-based protein blend. This allows us to deliver 20g of protein per serving while maintaining the classic ketchup taste you love.",
    category: "products"
  },
  {
    question: "Is Flivo ketchup really zero sugar?",
    answer: "Yes! Flivo ketchup contains zero added sugars. We use natural sweeteners like stevia leaf extract to achieve the perfect balance of sweet and tangy flavor without any sugar.",
    category: "products"
  },
  {
    question: "Is Flivo suitable for diabetics?",
    answer: "Absolutely! With zero added sugar and low glycemic ingredients, Flivo is an excellent choice for diabetics. However, we always recommend consulting with your healthcare provider for personalized dietary advice.",
    category: "products"
  },
  {
    question: "Is Flivo keto-friendly?",
    answer: "Yes! Flivo ketchup is keto-friendly with minimal net carbs per serving. It's perfect for those following a low-carb or ketogenic diet.",
    category: "products"
  },
  {
    question: "What is the shelf life of Flivo products?",
    answer: "Unopened Flivo products have a shelf life of 12 months from the manufacturing date. Once opened, we recommend refrigerating and consuming within 30 days for best quality.",
    category: "products"
  },
  {
    question: "Do you ship all over India?",
    answer: "Yes! We ship to all major cities and towns across India. Delivery typically takes 3-7 business days depending on your location. Free shipping on orders above ₹1000.",
    category: "shipping"
  },
  {
    question: "How long does delivery take?",
    answer: "Standard delivery takes 3-5 business days for metro cities and 5-7 days for other locations. Express delivery is available for select pin codes.",
    category: "shipping"
  },
  {
    question: "Can I track my order?",
    answer: "Yes! Once your order is shipped, you will receive a tracking number via email and SMS. You can track your order status on our website or the courier partner's site.",
    category: "shipping"
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for unopened products. If you receive a damaged or defective product, please contact us within 48 hours of delivery for a full refund or replacement.",
    category: "returns"
  },
  {
    question: "How do I return a product?",
    answer: "To initiate a return, contact our customer support team at hello@flivo.in. We will arrange for a pickup and process your refund within 5-7 business days.",
    category: "returns"
  },
  {
    question: "Can I use Flivo ketchup for cooking?",
    answer: "Definitely! Flivo ketchup is versatile and can be used in cooking, marinades, dressings, and as a dipping sauce. The protein content remains stable even when heated.",
    category: "products"
  },
  {
    question: "Is Flivo vegan-friendly?",
    answer: "Our High Protein Ketchup uses plant-based proteins and is 100% vegan. Check individual product pages for specific dietary information on our other products.",
    category: "products"
  }
];
const nutritionComparison = [
  {
    metric: "Protein",
    flivo: "20g",
    traditional: "0g",
    advantage: true
  },
  {
    metric: "Sugar",
    flivo: "0g",
    traditional: "4g",
    advantage: true
  },
  {
    metric: "Calories",
    flivo: "45 kcal",
    traditional: "20 kcal",
    advantage: false
  },
  {
    metric: "Sodium",
    flivo: "150mg",
    traditional: "160mg",
    advantage: true
  },
  {
    metric: "Artificial Preservatives",
    flivo: "None",
    traditional: "Yes",
    advantage: true
  },
  {
    metric: "Clean Label",
    flivo: "✓",
    traditional: "✗",
    advantage: true
  }
];
const recipes = [
  {
    id: "1",
    slug: "protein-loaded-burger",
    title: "Protein-Loaded Chicken Burger",
    description: "A delicious, macro-friendly burger topped with Flivo High Protein Ketchup. Perfect for post-workout meals.",
    image: "/images/recipes/burger.jpg",
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    difficulty: "Easy",
    ingredients: [
      "300g ground chicken breast",
      "2 whole wheat burger buns",
      "Lettuce, tomato, onion",
      "2 tbsp Flivo High Protein Ketchup",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Season ground chicken with salt and pepper",
      "Form into patties and grill for 5-6 minutes per side",
      "Toast the buns lightly",
      "Assemble burger with lettuce, patty, tomato, onion",
      "Top with Flivo High Protein Ketchup and serve"
    ],
    products: ["high-protein-ketchup"],
    calories: 420,
    protein: 48,
    carbs: 32,
    time: "35 min",
    emoji: "🍔",
    category: "lunch"
  },
  {
    id: "2",
    slug: "sweet-potato-fries",
    title: "Baked Sweet Potato Fries",
    description: "Crispy baked sweet potato fries paired perfectly with Flivo ketchup for a healthy snack.",
    image: "/images/recipes/fries.jpg",
    prepTime: 10,
    cookTime: 25,
    servings: 4,
    difficulty: "Easy",
    ingredients: [
      "2 large sweet potatoes",
      "2 tbsp olive oil",
      "1 tsp paprika",
      "Salt to taste",
      "4 tbsp Flivo High Protein Ketchup for dipping"
    ],
    instructions: [
      "Preheat oven to 200°C",
      "Cut sweet potatoes into fry shapes",
      "Toss with olive oil, paprika, and salt",
      "Spread on baking sheet and bake for 25 minutes",
      "Serve with Flivo High Protein Ketchup"
    ],
    products: ["high-protein-ketchup"],
    calories: 280,
    protein: 24,
    carbs: 38,
    time: "35 min",
    emoji: "🍟",
    category: "snacks"
  },
  {
    id: "3",
    slug: "protein-omelette",
    title: "High Protein Breakfast Omelette",
    description: "Start your day with this protein-packed omelette topped with Flivo ketchup.",
    image: "/images/recipes/omelette.jpg",
    prepTime: 5,
    cookTime: 10,
    servings: 1,
    difficulty: "Easy",
    ingredients: [
      "3 whole eggs",
      "50g paneer, cubed",
      "1/4 cup diced vegetables",
      "Salt, pepper, herbs",
      "2 tbsp Flivo High Protein Ketchup"
    ],
    instructions: [
      "Beat eggs with salt and pepper",
      "Heat pan with butter, pour eggs",
      "Add paneer and vegetables",
      "Fold omelette and cook until set",
      "Serve with Flivo ketchup on top"
    ],
    products: ["high-protein-ketchup"],
    calories: 350,
    protein: 35,
    carbs: 8,
    time: "15 min",
    emoji: "🍳",
    category: "breakfast"
  },
  {
    id: "4",
    slug: "grilled-chicken-bowl",
    title: "Grilled Chicken Power Bowl",
    description: "A balanced meal bowl with grilled chicken, quinoa, and vegetables drizzled with Flivo ketchup.",
    image: "/images/recipes/bowl.jpg",
    prepTime: 15,
    cookTime: 25,
    servings: 2,
    difficulty: "Medium",
    ingredients: [
      "300g chicken breast",
      "1 cup quinoa",
      "Mixed greens",
      "Cherry tomatoes, cucumber",
      "3 tbsp Flivo High Protein Ketchup"
    ],
    instructions: [
      "Cook quinoa according to package",
      "Season and grill chicken until cooked",
      "Slice chicken and arrange over quinoa",
      "Add fresh vegetables",
      "Drizzle with Flivo ketchup and serve"
    ],
    products: ["high-protein-ketchup"],
    calories: 520,
    protein: 52,
    carbs: 42,
    time: "40 min",
    emoji: "🥗",
    category: "dinner"
  },
  {
    id: "5",
    slug: "protein-toast",
    title: "Avocado Egg Protein Toast",
    description: "Quick and nutritious breakfast toast with eggs, avocado, and a Flivo ketchup drizzle.",
    image: "/images/recipes/toast.jpg",
    prepTime: 5,
    cookTime: 8,
    servings: 1,
    difficulty: "Easy",
    ingredients: [
      "2 slices whole grain bread",
      "2 eggs",
      "1/2 ripe avocado",
      "Salt, pepper, chili flakes",
      "2 tbsp Flivo High Protein Ketchup"
    ],
    instructions: [
      "Toast the bread until golden",
      "Fry or poach eggs to your liking",
      "Mash avocado and spread on toast",
      "Top with eggs and seasonings",
      "Add Flivo ketchup and enjoy"
    ],
    products: ["high-protein-ketchup"],
    calories: 380,
    protein: 28,
    carbs: 30,
    time: "13 min",
    emoji: "🥑",
    category: "breakfast"
  },
  {
    id: "6",
    slug: "protein-wrap",
    title: "Spicy Chicken Protein Wrap",
    description: "A portable, protein-rich wrap perfect for meal prep or on-the-go lunches.",
    image: "/images/recipes/wrap.jpg",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    difficulty: "Easy",
    ingredients: [
      "2 whole wheat tortillas",
      "250g grilled chicken strips",
      "Mixed salad greens",
      "Greek yogurt sauce",
      "3 tbsp Flivo High Protein Ketchup"
    ],
    instructions: [
      "Warm tortillas slightly",
      "Layer greens on tortillas",
      "Add grilled chicken strips",
      "Drizzle with yogurt sauce and Flivo ketchup",
      "Roll tightly and serve"
    ],
    products: ["high-protein-ketchup"],
    calories: 410,
    protein: 42,
    carbs: 35,
    time: "25 min",
    emoji: "🌯",
    category: "lunch"
  }
];
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/shop", label: "Shop" },
  { href: "/recipes", label: "Recipes" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];
const footerLinks = {
  products: [
    { href: "/products/ketchup", label: "High Protein Ketchup" },
    { href: "/products/chocolate-spread", label: "Chocolate Spread" },
    { href: "/products/alfredo-sauce", label: "Alfredo Sauce" },
    { href: "/shop", label: "All Products" }
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/blog", label: "Blog" },
    { href: "/recipes", label: "Recipes" },
    { href: "/contact", label: "Contact" }
  ],
  support: [
    { href: "/faq", label: "FAQ" },
    { href: "/shipping-policy", label: "Shipping" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/privacy", label: "Privacy Policy" }
  ]
};
const socialLinks = [
  { platform: "Instagram", href: "https://instagram.com/flivo", icon: "instagram" },
  { platform: "Twitter", href: "https://twitter.com/flivo", icon: "twitter" },
  { platform: "Facebook", href: "https://facebook.com/flivo", icon: "facebook" },
  { platform: "YouTube", href: "https://youtube.com/flivo", icon: "youtube" }
];
export {
  nutritionComparison as a,
  faqs as b,
  footerLinks as f,
  navLinks as n,
  products as p,
  recipes as r,
  socialLinks as s,
  testimonials as t
};
