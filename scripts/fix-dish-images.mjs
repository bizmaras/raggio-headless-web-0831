#!/usr/bin/env node
/**
 * Dish-image wiring for src/data/mockData.json
 * Generated to attach the full luxury-8k dish catalog (one photo per slug per category).
 *
 *   node scripts/fix-dish-images.mjs           # dry run
 *   node scripts/fix-dish-images.mjs --write   # apply
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const WRITE = process.argv.includes("--write");
const mockPath = path.join(root, 'src/data/mockData.json');
const items = JSON.parse(fs.readFileSync(mockPath, "utf8"));

/** slug → { src } */
const PLAN = {
  'plain-cheese-pizza': { src: '/images/dishes/pizza-plain-cheese-pizza-luxury-8k.png' },
  'white-cheese-pizza': { src: '/images/dishes/pizza-white-cheese-pizza-luxury-8k.png' },
  'pizza-by-the-slice': { src: '/images/dishes/pizza-pizza-by-the-slice-luxury-8k.png' },
  '2-slices-can-drink': { src: '/images/dishes/pizza-2-slices-can-drink-luxury-8k.png' },
  'signature-thin-crust': { src: '/images/dishes/pizza-signature-thin-crust-luxury-8k.png' },
  'the-works-pizza': { src: '/images/dishes/pizza-the-works-pizza-luxury-8k.png' },
  'white-special-pizza': { src: '/images/dishes/pizza-white-special-pizza-luxury-8k.png' },
  'buffalo-chicken-pizza': { src: '/images/dishes/pizza-buffalo-chicken-pizza-luxury-8k.png' },
  'chicken-ranch-pizza': { src: '/images/dishes/pizza-chicken-ranch-pizza-luxury-8k.png' },
  'chicken-parm-pizza': { src: '/images/dishes/pizza-chicken-parm-pizza-luxury-8k.png' },
  'chicken-alfredo-pizza': { src: '/images/dishes/pizza-chicken-alfredo-pizza-luxury-8k.png' },
  'shrimp-alfredo-pizza': { src: '/images/dishes/pizza-shrimp-alfredo-pizza-luxury-8k.png' },
  'greek-pizza': { src: '/images/dishes/pizza-greek-pizza-luxury-8k.png' },
  'house-pizza': { src: '/images/dishes/pizza-house-pizza-luxury-8k.png' },
  'philly-cheesesteak-pizza': { src: '/images/dishes/pizza-philly-cheesesteak-pizza-luxury-8k.png' },
  'veggie-pizza': { src: '/images/dishes/pizza-veggie-pizza-luxury-8k.png' },
  'white-cheese-sicilian': { src: '/images/dishes/sicilian-white-cheese-sicilian-luxury-8k.png' },
  'sicilian-meat-lover': { src: '/images/dishes/sicilian-sicilian-meat-lover-luxury-8k.png' },
  'sicilian-special': { src: '/images/dishes/sicilian-sicilian-special-luxury-8k.png' },
  'shrimp-alfredo-sicilian': { src: '/images/dishes/sicilian-shrimp-alfredo-sicilian-luxury-8k.png' },
  'buffalo-chicken-sicilian': { src: '/images/dishes/sicilian-buffalo-chicken-sicilian-luxury-8k.png' },
  'chicken-ranch-sicilian': { src: '/images/dishes/sicilian-chicken-ranch-sicilian-luxury-8k.png' },
  'ham-american-sicilian': { src: '/images/dishes/sicilian-ham-american-sicilian-luxury-8k.png' },
  'white-special-sicilian': { src: '/images/dishes/sicilian-white-special-sicilian-luxury-8k.png' },
  'philly-steak-sicilian': { src: '/images/dishes/sicilian-philly-steak-sicilian-luxury-8k.png' },
  'plain-wings': { src: '/images/dishes/wings-plain-wings-luxury-8k.png' },
  'bbq-wings': { src: '/images/dishes/wings-bbq-wings-luxury-8k.png' },
  'garlic-parm-wings': { src: '/images/dishes/wings-garlic-parm-wings-luxury-8k.png' },
  'spicy-wings': { src: '/images/dishes/wings-spicy-wings-luxury-8k.png' },
  'honey-habanero-wings': { src: '/images/dishes/wings-honey-habanero-wings-luxury-8k.png' },
  'mango-habanero-wings': { src: '/images/dishes/wings-mango-habanero-wings-luxury-8k.png' },
  'philly-cheesesteak': { src: '/images/dishes/cheesesteak-philly-cheesesteak-luxury-8k.png' },
  'philly-special': { src: '/images/dishes/cheesesteak-philly-special-luxury-8k.png' },
  'cheesesteak-ranchero': { src: '/images/dishes/cheesesteak-cheesesteak-ranchero-luxury-8k.png' },
  'pizza-steak-chicken': { src: '/images/dishes/cheesesteak-pizza-steak-chicken-luxury-8k.png' },
  'bbq-chicken-cheesesteak': { src: '/images/dishes/cheesesteak-bbq-chicken-cheesesteak-luxury-8k.png' },
  'italian-veg-cheesesteak': { src: '/images/dishes/cheesesteak-italian-veg-cheesesteak-luxury-8k.png' },
  'ham-american-cheese': { src: '/images/dishes/cheesesteak-ham-american-cheese-luxury-8k.png' },
  'burger': { src: '/images/dishes/burger-burger-luxury-8k.png' },
  'cheeseburger': { src: '/images/dishes/burger-cheeseburger-luxury-8k.png' },
  'double-cheeseburger': { src: '/images/dishes/burger-double-cheeseburger-luxury-8k.png' },
  'bacon-double-cheeseburger': { src: '/images/dishes/burger-bacon-double-cheeseburger-luxury-8k.png' },
  'texas-cheeseburger': { src: '/images/dishes/burger-texas-cheeseburger-luxury-8k.png' },
  'chicken-ranch-burger': { src: '/images/dishes/burger-chicken-ranch-burger-luxury-8k.png' },
  'chicken-caesar-burger': { src: '/images/dishes/burger-chicken-caesar-burger-luxury-8k.png' },
  'french-fries': { src: '/images/dishes/appetizer-french-fries-luxury-8k.png' },
  'cheese-fries': { src: '/images/dishes/appetizer-cheese-fries-luxury-8k.png' },
  'old-bay-fries': { src: '/images/dishes/appetizer-old-bay-fries-luxury-8k.png' },
  'onion-rings': { src: '/images/dishes/appetizer-onion-rings-luxury-8k.png' },
  'cheesesteak-fries': { src: '/images/dishes/appetizer-cheesesteak-fries-luxury-8k.png' },
  'mega-fries': { src: '/images/dishes/appetizer-mega-fries-luxury-8k.png' },
  'buffalo-chicken-app': { src: '/images/dishes/appetizer-buffalo-chicken-app-luxury-8k.png' },
  'pizza-fries': { src: '/images/dishes/appetizer-pizza-fries-luxury-8k.png' },
  'jalapeno-poppers': { src: '/images/dishes/appetizer-jalapeno-poppers-luxury-8k.png' },
  'mac-cheese-bites': { src: '/images/dishes/appetizer-mac-cheese-bites-luxury-8k.png' },
  'carne-asada': { src: '/images/dishes/appetizer-carne-asada-luxury-8k.png' },
  'nachos': { src: '/images/dishes/appetizer-nachos-luxury-8k.png' },
  'fajitas': { src: '/images/dishes/appetizer-fajitas-luxury-8k.png' },
  'garlic-bread': { src: '/images/dishes/appetizer-garlic-bread-luxury-8k.png' },
  'bread-sticks': { src: '/images/dishes/appetizer-bread-sticks-luxury-8k.png' },
  'garlic-knots': { src: '/images/dishes/appetizer-garlic-knots-luxury-8k.png' },
  'mozzarella-sticks': { src: '/images/dishes/appetizer-mozzarella-sticks-luxury-8k.png' },
  'broccoli-bites': { src: '/images/dishes/appetizer-broccoli-bites-luxury-8k.png' },
  'fried-mushrooms': { src: '/images/dishes/appetizer-fried-mushrooms-luxury-8k.png' },
  'chicken-tenders': { src: '/images/dishes/appetizer-chicken-tenders-luxury-8k.png' },
  'fried-calamari': { src: '/images/dishes/appetizer-fried-calamari-luxury-8k.png' },
  'fried-shrimp': { src: '/images/dishes/appetizer-fried-shrimp-luxury-8k.png' },
  'sampler-platter': { src: '/images/dishes/appetizer-sampler-platter-luxury-8k.png' },
  'octopus-skins': { src: '/images/dishes/appetizer-octopus-skins-luxury-8k.png' },
  'cinnamon-bites': { src: '/images/dishes/appetizer-cinnamon-bites-luxury-8k.png' },
  'small-garden-salad': { src: '/images/dishes/salad-small-garden-salad-luxury-8k.png' },
  'garden-salad': { src: '/images/dishes/salad-garden-salad-luxury-8k.png' },
  'chicken-salad': { src: '/images/dishes/salad-chicken-salad-luxury-8k.png' },
  'avocado-chicken-salad': { src: '/images/dishes/salad-avocado-chicken-salad-luxury-8k.png' },
  'grilled-shrimp-salad': { src: '/images/dishes/salad-grilled-shrimp-salad-luxury-8k.png' },
  'chicken-shrimp-salad': { src: '/images/dishes/salad-chicken-shrimp-salad-luxury-8k.png' },
  'caesar-salad': { src: '/images/dishes/salad-caesar-salad-luxury-8k.png' },
  'chef-salad': { src: '/images/dishes/salad-chef-salad-luxury-8k.png' },
  'chicken-caesar-salad': { src: '/images/dishes/salad-chicken-caesar-salad-luxury-8k.png' },
  'crispy-caesar-salad': { src: '/images/dishes/salad-crispy-caesar-salad-luxury-8k.png' },
  'greek-salad': { src: '/images/dishes/salad-greek-salad-luxury-8k.png' },
  'greek-chicken-salad': { src: '/images/dishes/salad-greek-chicken-salad-luxury-8k.png' },
  'steak-salad': { src: '/images/dishes/salad-steak-salad-luxury-8k.png' },
  'antipasto-salad': { src: '/images/dishes/salad-antipasto-salad-luxury-8k.png' },
  'cobb-salad': { src: '/images/dishes/salad-cobb-salad-luxury-8k.png' },
  'spaghetti-meat-sauce': { src: '/images/dishes/pasta-spaghetti-meat-sauce-luxury-8k.png' },
  'chicken-parmigiana': { src: '/images/dishes/pasta-chicken-parmigiana-luxury-8k.png' },
  'shrimp-parmigiana': { src: '/images/dishes/pasta-shrimp-parmigiana-luxury-8k.png' },
  'seafood-pasta': { src: '/images/dishes/pasta-seafood-pasta-luxury-8k.png' },
  'baked-ravioli': { src: '/images/dishes/pasta-baked-ravioli-luxury-8k.png' },
  'lobster-ravioli': { src: '/images/dishes/pasta-lobster-ravioli-luxury-8k.png' },
  'baked-ziti': { src: '/images/dishes/pasta-baked-ziti-luxury-8k.png' },
  'eggplant-parmigiana': { src: '/images/dishes/pasta-eggplant-parmigiana-luxury-8k.png' },
  'italian-trio': { src: '/images/dishes/pasta-italian-trio-luxury-8k.png' },
  'chicken-finger-platter': { src: '/images/dishes/dinner-chicken-finger-platter-luxury-8k.png' },
  'shrimp-basket': { src: '/images/dishes/dinner-shrimp-basket-luxury-8k.png' },
  'jumbo-shrimp-platter': { src: '/images/dishes/dinner-jumbo-shrimp-platter-luxury-8k.png' },
  'crab-cake-platter': { src: '/images/dishes/dinner-crab-cake-platter-luxury-8k.png' },
  'flounder-platter': { src: '/images/dishes/dinner-flounder-platter-luxury-8k.png' },
  'fried-seafood-combo': { src: '/images/dishes/dinner-fried-seafood-combo-platter-luxury-8k.png' },
  'beef-shish-kebab': { src: '/images/dishes/dinner-beef-shish-kebab-luxury-8k.png' },
  'chicken-shish-kebab': { src: '/images/dishes/dinner-chicken-shish-kebab-luxury-8k.png' },
  'gyro-platter': { src: '/images/dishes/dinner-gyro-platter-luxury-8k.png' },
  'fried-seafood-combo-2': { src: '/images/dishes/dinner-fried-seafood-combo-platter-luxury-8k.png' },
  'fried-flounder': { src: '/images/dishes/seafood-fried-flounder-luxury-8k.png' },
  'crab-cake-dinner': { src: '/images/dishes/seafood-crab-cake-dinner-luxury-8k.png' },
  'chicken-steak-quesadilla': { src: '/images/dishes/quesadilla-chicken-steak-quesadilla-luxury-8k.png' },
  'crab-quesadilla': { src: '/images/dishes/quesadilla-crab-quesadilla-luxury-8k.png' },
  'bbq-chicken-quesadilla': { src: '/images/dishes/quesadilla-bbq-chicken-quesadilla-luxury-8k.png' },
  'texas-chicken-quesadilla': { src: '/images/dishes/quesadilla-texas-chicken-quesadilla-luxury-8k.png' },
  'buffalo-chicken-quesadilla': { src: '/images/dishes/quesadilla-buffalo-chicken-quesadilla-luxury-8k.png' },
  'steak-quesadilla': { src: '/images/dishes/quesadilla-steak-quesadilla-luxury-8k.png' },
  'seafood-quesadilla': { src: '/images/dishes/quesadilla-seafood-quesadilla-luxury-8k.png' },
  'tacos': { src: '/images/dishes/latin-tacos-luxury-8k.png' },
  'burritos': { src: '/images/dishes/latin-burritos-luxury-8k.png' },
  'empanadas': { src: '/images/dishes/latin-empanadas-luxury-8k.png' },
  'pupusas': { src: '/images/dishes/latin-pupusas-luxury-8k.png' },
  'nachos-latin': { src: '/images/dishes/latin-nachos-latin-luxury-8k.png' },
  'carne-asada-latin': { src: '/images/dishes/latin-carne-asada-latin-luxury-8k.png' },
  'shrimp-latin': { src: '/images/dishes/latin-shrimp-latin-luxury-8k.png' },
  'combination-latin': { src: '/images/dishes/latin-combination-latin-luxury-8k.png' },
  'italian-sub': { src: '/images/dishes/sub-italian-sub-luxury-8k.png' },
  'turkey-club': { src: '/images/dishes/sub-turkey-club-luxury-8k.png' },
  'turkey-bacon-club': { src: '/images/dishes/sub-turkey-bacon-club-luxury-8k.png' },
  'grilled-chicken-blt': { src: '/images/dishes/sub-grilled-chicken-blt-luxury-8k.png' },
  'american-cheese-club': { src: '/images/dishes/sub-american-cheese-club-luxury-8k.png' },
  'blt-club': { src: '/images/dishes/sub-blt-club-luxury-8k.png' },
  'tuna-club': { src: '/images/dishes/sub-tuna-club-luxury-8k.png' },
  'fish-taco-pita': { src: '/images/dishes/sub-fish-taco-pita-luxury-8k.png' },
  'ham-american-pita': { src: '/images/dishes/sub-ham-american-pita-luxury-8k.png' },
  'cheese-stromboli': { src: '/images/dishes/stromboli-cheese-stromboli-luxury-8k.png' },
  'chicken-stromboli': { src: '/images/dishes/stromboli-chicken-stromboli-luxury-8k.png' },
  'buffalo-chicken-stromboli': { src: '/images/dishes/stromboli-buffalo-chicken-stromboli-luxury-8k.png' },
  'italian-stromboli': { src: '/images/dishes/stromboli-italian-stromboli-luxury-8k.png' },
  'meat-lovers-stromboli': { src: '/images/dishes/stromboli-meat-lovers-stromboli-luxury-8k.png' },
  'vegetable-stromboli': { src: '/images/dishes/stromboli-vegetable-stromboli-luxury-8k.png' },
  'philly-special-stromboli': { src: '/images/dishes/stromboli-philly-special-stromboli-luxury-8k.png' },
  'philly-chicken-stromboli': { src: '/images/dishes/stromboli-philly-chicken-stromboli-luxury-8k.png' },
  'house-breakfast': { src: '/images/dishes/breakfast-house-breakfast-luxury-8k.png' },
  'ham-steak-breakfast': { src: '/images/dishes/breakfast-ham-steak-breakfast-luxury-8k.png' },
  'seafood-omelette': { src: '/images/dishes/breakfast-seafood-omelette-luxury-8k.png' },
  'crab-meat-breakfast': { src: '/images/dishes/breakfast-crab-meat-breakfast-luxury-8k.png' },
  'steak-eggs': { src: '/images/dishes/breakfast-steak-eggs-luxury-8k.png' },
  'belgian-waffles': { src: '/images/dishes/breakfast-belgian-waffles-luxury-8k.png' },
  'french-toast': { src: '/images/dishes/breakfast-french-toast-luxury-8k.png' },
  'pancakes': { src: '/images/dishes/breakfast-pancakes-luxury-8k.png' },
  'italian-sausage-parm': { src: '/images/dishes/sandwich-italian-sausage-parm-luxury-8k.png' },
  'special-chicken-cutlet': { src: '/images/dishes/sandwich-special-chicken-cutlet-luxury-8k.png' },
  'meatball-parm': { src: '/images/dishes/sandwich-meatball-parm-luxury-8k.png' },
  'cheeseburger-sandwich': { src: '/images/dishes/sandwich-cheeseburger-sandwich-luxury-8k.png' },
  'flounder-sandwich': { src: '/images/dishes/sandwich-flounder-sandwich-luxury-8k.png' },
  'crispy-chicken': { src: '/images/dishes/sandwich-crispy-chicken-luxury-8k.png' },
  'chicken-cheesesteak-sand': { src: '/images/dishes/sandwich-chicken-cheesesteak-sand-luxury-8k.png' },
  'strawberry-cheesecake': { src: '/images/dishes/dessert-strawberry-cheesecake-luxury-8k.png' },
  'carrot-cake': { src: '/images/dishes/dessert-carrot-cake-luxury-8k.png' },
  'chocolate-cake': { src: '/images/dishes/dessert-chocolate-cake-luxury-8k.png' },
  'tiramisu': { src: '/images/dishes/dessert-tiramisu-luxury-8k.png' },
  'rice-bread-pudding': { src: '/images/dishes/dessert-rice-bread-pudding-luxury-8k.png' },
  'zeppoli': { src: '/images/dishes/dessert-zeppoli-luxury-8k.png' },
  'home-soup': { src: '/images/dishes/soup-home-soup-luxury-8k.png' },
  'soup-of-the-day': { src: '/images/dishes/soup-soup-of-the-day-luxury-8k.png' },
  '2-liter-soda': { src: '/images/dishes/drink-2-liter-soda-luxury-8k.png' },
  'can-soda': { src: '/images/dishes/drink-can-soda-luxury-8k.png' },
  '20oz-bottle': { src: '/images/dishes/drink-20oz-bottle-luxury-8k.png' },
  'broccoli': { src: '/images/dishes/side-broccoli-luxury-8k.png' },
  'rice': { src: '/images/dishes/side-rice-luxury-8k.png' },
  'fried-beans': { src: '/images/dishes/side-fried-beans-luxury-8k.png' },
  'sausage': { src: '/images/dishes/side-sausage-luxury-8k.png' },
  'meatball': { src: '/images/dishes/side-meatball-luxury-8k.png' },
  'herrs-chips': { src: '/images/dishes/side-herrs-chips-luxury-8k.png' },
  'cheese-calzone': { src: '/images/dishes/calzone-golden-luxury-8k.png' },
};

const exists = (src) => !!src && fs.existsSync(path.join(root, 'public', src));
const changes = [];
const warnings = [];

for (const it of items) {
  const slug = String(it.Slug || '').toLowerCase();
  if (!(slug in PLAN)) continue;
  const { src, ifMissing } = PLAN[slug];
  let target = src;
  if (target && !exists(target)) {
    warnings.push(`${slug}: ${target} not on disk → ${ifMissing ?? 'typographic plate'}`);
    target = ifMissing === undefined ? null : ifMissing;
    if (target && !exists(target)) target = null;
  }
  const before = it.Image || it.image || null;
  if (before === target) continue;
  changes.push({ slug, before, after: target });
  if (target) {
    it.Image = target;
    it.image = target;
  } else {
    delete it.Image;
    delete it.image;
  }
}

const byCat = new Map();
for (const it of items) {
  const img = it.Image || it.image;
  if (!img) continue;
  const key = `${it.Category}::${img}`;
  byCat.set(key, [...(byCat.get(key) || []), it.Slug]);
}
const dupes = [...byCat.entries()].filter(([, v]) => v.length > 1);

console.log(`\nDish-image plan (${WRITE ? 'WRITE' : 'dry run'})`);
for (const c of changes) console.log(`  ${c.slug.padEnd(28)} ${String(c.before ?? '—').padEnd(56)} → ${c.after ?? '— (plate)'}`);
if (warnings.length) {
  console.log('\nMissing files:');
  warnings.forEach((w) => console.log('  ' + w));
}
if (dupes.length) {
  console.log('\nDUPLICATE photos within a category:');
  dupes.forEach(([k, v]) => console.log(`  ${k} ← ${v.join(', ')}`));
}

if (WRITE && changes.length) {
  fs.writeFileSync(mockPath, JSON.stringify(items, null, 2) + '\n');
  console.log(`\nWrote ${changes.length} change(s) to src/data/mockData.json`);
}
console.log(`Coverage: ${items.filter((i) => i.Image || i.image).length}/${items.length}`);
process.exit(!WRITE && (changes.length || dupes.length) ? 1 : 0);
