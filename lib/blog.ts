export interface Post {
  slug: string
  title: string
  date: string
  excerpt: string
  category: string
  readTime: string
  body: string
}

export const posts: Post[] = [
  {
    slug: 'introducing-commis-chef',
    title: 'Introducing Commis Chef',
    date: '22 May 2026',
    excerpt: 'We built the recipe app we always wanted — one that starts with what\'s in your kitchen, not what\'s on a magazine cover.',
    category: 'Product',
    readTime: '4 min read',
    body: `We've all done it. Opened the fridge, stared at it for thirty seconds, and closed it again. Then ordered a takeaway.

The problem isn't that your fridge is empty. It's that nobody has ever helped you connect what you have to what you can make.

Most recipe apps start with the dish. You search for "spaghetti carbonara", you open the recipe, and then — only then — you discover you're missing guanciale, Pecorino Romano, and your pasta is actually spaghetti and not rigatoni. Close. Open Deliveroo.

**We built Commis Chef to start with your pantry.**

Tell us what you have — by typing, scanning a barcode, photographing your fridge, or saying it aloud — and we'll show you what you can cook tonight, ranked by how well your pantry matches each recipe. Not by what's trending.

It sounds simple because it is. That's the point.

## What we've built

**Pantry management** that works the way you work. If you're unpacking a delivery, scan the barcodes. If you're staring at your fridge wondering what's in it, take a photo. If you're cooking and realise you have a head of garlic and some eggs, just say "garlic, eggs." We'll work it out.

**Recipe suggestions** ranked by pantry coverage. You see exactly how many ingredients you already have and exactly what you'd need to buy. One tap adds missing ingredients to your shopping list.

**Cook mode** for when you're actually at the hob. Step-by-step instructions with inline timers, and optional voice guidance so your phone can stay in your pocket while your hands are floury.

**A cookbook** that saves recipes from anywhere — any website URL, a photo of a book, or from scratch. Your notes, your photos, your folders.

## What's next

We're just getting started. Grocery integration (send your shopping list directly to your Sainsbury's or Tesco basket) is already in testing. Wine pairing, nutritional information, meal planning, and a lot more are on the roadmap.

For now — tell us what's in your kitchen. We'll tell you what to cook.`,
  },
  {
    slug: 'how-pantry-matching-works',
    title: 'How pantry matching works',
    date: '20 May 2026',
    excerpt: 'A look at the ingredient resolution system that connects your pantry to millions of recipes — and why we built it ourselves.',
    category: 'Engineering',
    readTime: '6 min read',
    body: `The hardest part of building a pantry-first recipe app isn't the recipes. It's the ingredients.

The problem: you say "spring onions", a recipe says "scallions", Spoonacular says "green onions", and Open Food Facts says "salad onions." They're all the same thing. If you match on strings alone, you miss them all.

## The dataset

We maintain a canonical dataset of 932 ingredients across 27 categories — every common item a home cook might have, normalised to a single name, with aliases for every regional variation, American English vs British English, and common colloquialisms.

When you add "courgette" to your pantry, we resolve it to ingredient ID 42. When a recipe uses "zucchini", we resolve that to ID 42. Your pantry matches the recipe even though the words are different.

## The search pipeline

When you type an ingredient name, we run it through four layers:

1. **Exact match** — is there a dataset entry with this exact name or alias? If yes, done.
2. **Prefix match** — does any entry start with what you typed? Useful for autocomplete.
3. **Substring match** — is your query contained within any entry?
4. **Fuzzy match** — difflib sequence matching with a cutoff of 0.72, so "parsely" finds "parsley" but "pasta" doesn't find "parsley".

The autocomplete threshold is slightly lower (0.6) to be more forgiving during typing.

## Why not use Spoonacular's ingredient search?

We tried. The problem is that Spoonacular's ingredient IDs are unstable — they change between API versions, are sometimes duplicated, and their canonical names don't always match what UK home cooks say. More importantly, every autocomplete request would be an API call, which adds latency and cost.

The local dataset loads once at startup and lives in memory. Every autocomplete response is under 5ms.

## The matching function

When we check whether a pantry ingredient matches a recipe ingredient, we use a simple rule: if both sides have a resolved dataset ID, compare IDs. If either side is unresolved (added without a match, which happens for unusual items), fall back to word-overlap comparison.

This means that even if you added "parmesan" and the recipe says "Parmigiano Reggiano", we'll match them if both resolved to the same dataset entry — ID 187, if you're curious.

The debug mode in the app (Settings → Developer) shows you the dataset ID on every pantry ingredient and every recipe ingredient, so you can see exactly what's matching and what isn't — useful when something that should match isn't.`,
  },
  {
    slug: 'five-recipes-five-ingredients',
    title: 'Five excellent dinners from five store-cupboard ingredients',
    date: '15 May 2026',
    excerpt: 'Pasta, eggs, olive oil, canned tomatoes, garlic. Here\'s what you can make — and why having a well-stocked store cupboard is the real kitchen superpower.',
    category: 'Cooking',
    readTime: '5 min read',
    body: `There's a short list of ingredients that, if you always have them, you're never more than twenty minutes from a good dinner.

Here's ours: pasta (any shape), eggs, olive oil, canned whole tomatoes, garlic. Five things. Let's see what they can do.

## 1. Aglio e olio

The purist's pasta. Two cloves of garlic, sliced thin, cooked slowly in generous olive oil until golden but not brown. Toss with cooked spaghetti, a ladleful of pasta water, and a handful of parsley if you have it. Salt, black pepper, done.

Time: 15 minutes. Ingredients used: pasta, garlic, olive oil.

## 2. Spaghetti al pomodoro

The sauce that makes Italian grandmothers weep with joy. Crush a tin of whole tomatoes by hand. Cook in olive oil with two cloves of garlic for twenty minutes until it collapses into something sweet and rich. Basil if you have it, but it doesn't need it. Toss with pasta.

Time: 25 minutes. Ingredients used: pasta, canned tomatoes, garlic, olive oil.

## 3. Uova in purgatorio (eggs in purgatory)

Make the same tomato sauce as above, but less — one tin for two eggs. When the sauce is thick and glossy, make two wells and crack an egg into each. Cover and cook until the whites are set but the yolks still wobble. Eat from the pan with bread, or just a spoon.

Time: 20 minutes. Ingredients used: eggs, canned tomatoes, garlic, olive oil.

## 4. Carbonara (the real one)

This requires eggs only — no cream, no shortcuts. Two egg yolks per person, plus one whole egg for two people, beaten with pepper and a handful of whatever hard cheese you have. Cook pasta, reserve the water, toss off the heat with the egg mixture, loosening with pasta water until you have a silky emulsion. No shortcuts. The residual heat does the cooking.

Time: 20 minutes. Ingredients used: pasta, eggs.

## 5. Pasta frittata

The day-after dish. Cook pasta as you would normally — any sauce, or just olive oil and garlic. Beat four eggs together and pour over the pasta in an ovenproof frying pan. Cook on medium until the bottom is set, then finish under a hot grill until the top is golden. Slice like a pizza. It's better cold the next day.

Time: 25 minutes. Ingredients used: pasta, eggs, olive oil, garlic.

---

Five ingredients. Five dinners. None of them require a recipe — they require understanding. But Commis Chef has all of them indexed, in case you'd like the step-by-step.`,
  },
]

export function getPost(slug: string): Post | undefined {
  return posts.find(p => p.slug === slug)
}
