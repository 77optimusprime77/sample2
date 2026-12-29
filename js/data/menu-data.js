const CATS = ['All', 'Coffee & Tea', 'Cold Drinks', 'Pastries', 'Sandwiches', 'Desserts'];
const ADD = {
  c: [
    ['Oat milk', 40],
    ['Almond milk', 45],
    ['Extra espresso shot', 50],
    ['Caramel syrup', 30],
    ['Whipped cream', 25],
  ],
  s: [
    ['Extra cheese', 35],
    ['Avocado', 60],
    ['Toasted garlic bread', 40],
  ],
  d: [
    ['Vanilla ice cream scoop', 50],
    ['Chocolate drizzle', 25],
    ['Fresh berries', 40],
  ],
};
// [emoji, name, description, price, category index, add-on group]
const MENU = [
  ['☕', 'Cappuccino', 'Double shot under a thick cap of foam', 160, 1, 'c'],
  ['🥛', 'Café latte', 'Smooth espresso with steamed milk', 170, 1, 'c'],
  ['☕', 'Filter coffee', 'South Indian decoction, frothed hot', 90, 1, 'c'],
  ['🍵', 'Masala chai', 'Ginger and cardamom, slow simmered', 70, 1],
  ['🧊', 'Cold brew', 'Steeped 16 hours, poured over ice', 180, 2, 'c'],
  ['🍹', 'Peach iced tea', 'Black tea with ripe peach', 140, 2],
  ['🥭', 'Mango smoothie', 'Mango and yoghurt, blended thick', 190, 2],
  ['🥐', 'Butter croissant', 'Flaky layers, baked each morning', 120, 3],
  ['🧁', 'Blueberry muffin', 'Soft crumb, bursting berries', 110, 3],
  ['🍥', 'Cinnamon roll', 'Warm spiral with vanilla glaze', 150, 3, 'd'],
  ['🥪', 'Grilled cheese', 'Cheddar and mozzarella on sourdough', 180, 4, 's'],
  ['🥪', 'Paneer tikka sandwich', 'Smoky paneer with mint chutney', 220, 4, 's'],
  ['🥖', 'Chicken pesto panini', 'Basil pesto, pressed till crisp', 260, 4, 's'],
  ['🍫', 'Fudge brownie', 'Dense, dark and gooey', 140, 5, 'd'],
  ['🍰', 'Baked cheesecake', 'Creamy slice on a biscuit base', 240, 5, 'd'],
  ['🧇', 'Belgian waffle', 'Crisp outside, fluffy inside', 200, 5, 'd'],
];
