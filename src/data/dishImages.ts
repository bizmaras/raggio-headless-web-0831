/**
 * Dish-image provenance.
 *
 * mockData.json stays the place where an item's photo path lives (that is what
 * lib/menu.ts#applyLocalOverrides reads). This file adds the metadata a card
 * needs to present that photo HONESTLY:
 *
 *   kind 'exact'          photo is this dish (wired from the luxury-8k catalog).
 *   kind 'representative' photo is the same family, not this recipe → the card
 *                         prints a small caption ("Shown: Buffalo style").
 *   (no photo)            the card renders a typographic "menu plate" instead
 *                         of re-using a neighbour's photo.
 *
 * Rule enforced by scripts/fix-dish-images.mjs: one photo may back at most ONE
 * slug per website category.
 */

export type ImageKind = 'exact' | 'representative';

export interface DishImageMeta {
  kind: ImageKind;
  caption?: { en: string; es: string };
  /** CSS object-position for editorial crops (the 8K PNGs are 1200x896 landscape). */
  focal?: string;
}

export const DISH_IMAGE_META: Record<string, DishImageMeta> = {
  'plain-cheese-pizza': { kind: 'exact', focal: '50% 50%' },
  'white-cheese-pizza': { kind: 'exact' },
  'pizza-by-the-slice': { kind: 'exact' },
  '2-slices-can-drink': { kind: 'exact' },
  'signature-thin-crust': { kind: 'exact' },
  'the-works-pizza': { kind: 'exact' },
  'white-special-pizza': { kind: 'exact' },
  'buffalo-chicken-pizza': { kind: 'exact' },
  'chicken-ranch-pizza': { kind: 'exact' },
  'chicken-parm-pizza': { kind: 'exact' },
  'chicken-alfredo-pizza': { kind: 'exact' },
  'shrimp-alfredo-pizza': { kind: 'exact' },
  'greek-pizza': { kind: 'exact' },
  'house-pizza': { kind: 'exact' },
  'philly-cheesesteak-pizza': { kind: 'exact' },
  'veggie-pizza': { kind: 'exact' },
  'white-cheese-sicilian': { kind: 'exact' },
  'sicilian-meat-lover': { kind: 'exact' },
  'sicilian-special': { kind: 'exact' },
  'shrimp-alfredo-sicilian': { kind: 'exact' },
  'buffalo-chicken-sicilian': { kind: 'exact' },
  'chicken-ranch-sicilian': { kind: 'exact' },
  'ham-american-sicilian': { kind: 'exact' },
  'white-special-sicilian': { kind: 'exact' },
  'philly-steak-sicilian': { kind: 'exact' },
  'plain-wings': { kind: 'exact' },
  'bbq-wings': { kind: 'exact' },
  'garlic-parm-wings': { kind: 'exact' },
  'spicy-wings': { kind: 'exact' },
  'honey-habanero-wings': { kind: 'exact' },
  'mango-habanero-wings': { kind: 'exact' },
  'philly-cheesesteak': { kind: 'exact', focal: '50% 60%' },
  'philly-special': { kind: 'exact' },
  'cheesesteak-ranchero': { kind: 'exact' },
  'pizza-steak-chicken': { kind: 'exact' },
  'bbq-chicken-cheesesteak': { kind: 'exact' },
  'italian-veg-cheesesteak': { kind: 'exact' },
  'ham-american-cheese': { kind: 'exact' },
  'burger': { kind: 'exact' },
  'cheeseburger': { kind: 'exact' },
  'double-cheeseburger': { kind: 'exact' },
  'bacon-double-cheeseburger': { kind: 'exact' },
  'texas-cheeseburger': { kind: 'exact' },
  'chicken-ranch-burger': { kind: 'exact' },
  'chicken-caesar-burger': { kind: 'exact' },
  'french-fries': { kind: 'exact' },
  'cheese-fries': { kind: 'exact' },
  'old-bay-fries': { kind: 'exact' },
  'onion-rings': { kind: 'exact' },
  'cheesesteak-fries': { kind: 'exact' },
  'mega-fries': { kind: 'exact' },
  'buffalo-chicken-app': { kind: 'exact' },
  'pizza-fries': { kind: 'exact' },
  'jalapeno-poppers': { kind: 'exact' },
  'mac-cheese-bites': { kind: 'exact' },
  'carne-asada': { kind: 'exact' },
  'nachos': { kind: 'exact' },
  'fajitas': { kind: 'exact' },
  'garlic-bread': { kind: 'exact' },
  'bread-sticks': { kind: 'exact' },
  'garlic-knots': { kind: 'exact' },
  'mozzarella-sticks': { kind: 'exact' },
  'broccoli-bites': { kind: 'exact' },
  'fried-mushrooms': { kind: 'exact' },
  'chicken-tenders': { kind: 'exact' },
  'fried-calamari': { kind: 'exact' },
  'fried-shrimp': { kind: 'exact' },
  'sampler-platter': { kind: 'exact' },
  'octopus-skins': { kind: 'exact' },
  'cinnamon-bites': { kind: 'exact' },
  'small-garden-salad': { kind: 'exact' },
  'garden-salad': { kind: 'exact' },
  'chicken-salad': { kind: 'exact' },
  'avocado-chicken-salad': { kind: 'exact' },
  'grilled-shrimp-salad': { kind: 'exact' },
  'chicken-shrimp-salad': { kind: 'exact' },
  'caesar-salad': { kind: 'exact' },
  'chef-salad': { kind: 'exact' },
  'chicken-caesar-salad': { kind: 'exact' },
  'crispy-caesar-salad': { kind: 'exact' },
  'greek-salad': { kind: 'exact' },
  'greek-chicken-salad': { kind: 'exact' },
  'steak-salad': { kind: 'exact' },
  'antipasto-salad': { kind: 'exact' },
  'cobb-salad': { kind: 'exact' },
  'spaghetti-meat-sauce': { kind: 'exact' },
  'chicken-parmigiana': { kind: 'exact' },
  'shrimp-parmigiana': { kind: 'exact' },
  'seafood-pasta': { kind: 'exact' },
  'baked-ravioli': { kind: 'exact' },
  'lobster-ravioli': { kind: 'exact' },
  'baked-ziti': { kind: 'exact' },
  'eggplant-parmigiana': { kind: 'exact' },
  'italian-trio': { kind: 'exact' },
  'chicken-finger-platter': { kind: 'exact' },
  'shrimp-basket': { kind: 'exact' },
  'jumbo-shrimp-platter': { kind: 'exact' },
  'crab-cake-platter': { kind: 'exact' },
  'flounder-platter': { kind: 'exact' },
  'fried-seafood-combo': { kind: 'exact' },
  'beef-shish-kebab': { kind: 'exact' },
  'chicken-shish-kebab': { kind: 'exact' },
  'gyro-platter': { kind: 'exact' },
  'fried-seafood-combo-2': { kind: 'exact' },
  'fried-flounder': { kind: 'exact' },
  'crab-cake-dinner': { kind: 'exact' },
  'chicken-steak-quesadilla': { kind: 'exact' },
  'crab-quesadilla': { kind: 'exact' },
  'bbq-chicken-quesadilla': { kind: 'exact' },
  'texas-chicken-quesadilla': { kind: 'exact' },
  'buffalo-chicken-quesadilla': { kind: 'exact' },
  'steak-quesadilla': { kind: 'exact' },
  'seafood-quesadilla': { kind: 'exact' },
  'tacos': { kind: 'exact' },
  'burritos': { kind: 'exact' },
  'empanadas': { kind: 'exact' },
  'pupusas': { kind: 'exact' },
  'nachos-latin': { kind: 'exact' },
  'carne-asada-latin': { kind: 'exact' },
  'shrimp-latin': { kind: 'exact' },
  'combination-latin': { kind: 'exact' },
  'italian-sub': { kind: 'exact' },
  'turkey-club': { kind: 'exact' },
  'turkey-bacon-club': { kind: 'exact' },
  'grilled-chicken-blt': { kind: 'exact' },
  'american-cheese-club': { kind: 'exact' },
  'blt-club': { kind: 'exact' },
  'tuna-club': { kind: 'exact' },
  'fish-taco-pita': { kind: 'exact' },
  'ham-american-pita': { kind: 'exact' },
  'cheese-stromboli': { kind: 'exact' },
  'chicken-stromboli': { kind: 'exact' },
  'buffalo-chicken-stromboli': { kind: 'exact' },
  'italian-stromboli': { kind: 'exact' },
  'meat-lovers-stromboli': { kind: 'exact' },
  'vegetable-stromboli': { kind: 'exact' },
  'philly-special-stromboli': { kind: 'exact' },
  'philly-chicken-stromboli': { kind: 'exact' },
  'house-breakfast': { kind: 'exact' },
  'ham-steak-breakfast': { kind: 'exact' },
  'seafood-omelette': { kind: 'exact' },
  'crab-meat-breakfast': { kind: 'exact' },
  'steak-eggs': { kind: 'exact' },
  'belgian-waffles': { kind: 'exact' },
  'french-toast': { kind: 'exact' },
  'pancakes': { kind: 'exact' },
  'italian-sausage-parm': { kind: 'exact' },
  'special-chicken-cutlet': { kind: 'exact' },
  'meatball-parm': { kind: 'exact' },
  'cheeseburger-sandwich': { kind: 'exact' },
  'flounder-sandwich': { kind: 'exact' },
  'crispy-chicken': { kind: 'exact' },
  'chicken-cheesesteak-sand': { kind: 'exact' },
  'strawberry-cheesecake': { kind: 'exact' },
  'carrot-cake': { kind: 'exact' },
  'chocolate-cake': { kind: 'exact' },
  'tiramisu': { kind: 'exact' },
  'rice-bread-pudding': { kind: 'exact' },
  'zeppoli': { kind: 'exact' },
  'home-soup': { kind: 'exact' },
  'soup-of-the-day': { kind: 'exact' },
  '2-liter-soda': { kind: 'exact' },
  'can-soda': { kind: 'exact' },
  '20oz-bottle': { kind: 'exact' },
  'broccoli': { kind: 'exact' },
  'rice': { kind: 'exact' },
  'fried-beans': { kind: 'exact' },
  'sausage': { kind: 'exact' },
  'meatball': { kind: 'exact' },
  'herrs-chips': { kind: 'exact' },
  'cheese-calzone': { kind: 'exact' },
};

export const IMAGE_BLOCKLIST: Record<string, string[]> = {
  // Local uncommitted edit on the owner PC (C:\Users\maras\Desktop\raggio-headless-web) mapped a
  // breakfast plate to a pizza.
  'veggie-pizza': ['breakfast-classic-platter'],
  // Same local edit: a pasta dinner photo on a pizza, and a BBQ pie on a ranch/bacon pie.
  'chicken-parm-pizza': ['dinner-chicken-parm'],
  'chicken-ranch-pizza': ['pizza-bbq-chicken'],
  'chicken-ranch-sicilian': ['pizza-bbq-chicken'],
  // Round pie photo on a square Sicilian.
  'buffalo-chicken-sicilian': ['pizza-buffalo-chicken', 'product-buffalo-chicken'],
  // PR #19 state: a green-pepper PIZZA photo on the Philly cheesesteak SANDWICH.
  'philly-cheesesteak': ['product-green-pepper-sausage'],
  // A calzone (folded half-moon) is not a stromboli (rolled log).
  'cheese-stromboli': ['calzone-golden'],
  'chicken-stromboli': ['calzone-golden'],
  'buffalo-chicken-stromboli': ['calzone-golden'],
  'meat-lovers-stromboli': ['calzone-golden'],
  'vegetable-stromboli': ['calzone-golden'],
  'philly-special-stromboli': ['calzone-golden'],
  'philly-chicken-stromboli': ['calzone-golden'],
  'italian-stromboli': ['calzone-golden'],
  // Seafood/crab/steak quesadillas shown as chicken.
  'crab-quesadilla': ['quesadilla-chicken'],
  'seafood-quesadilla': ['quesadilla-chicken'],
  'steak-quesadilla': ['quesadilla-chicken'],
  // A hot-sandwich row showing a burger.
  'cheeseburger-sandwich': ['burger-smash'],
};

export function isBlocked(slug: string, src?: string | null): boolean {
  if (!src) return false;
  const rules = IMAGE_BLOCKLIST[(slug || '').toLowerCase()];
  return !!rules?.some((needle) => src.includes(needle));
}

export function imageMeta(slug: string): DishImageMeta | undefined {
  return DISH_IMAGE_META[(slug || '').toLowerCase()];
}
