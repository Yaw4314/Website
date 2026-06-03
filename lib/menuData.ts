export interface MenuItem {
  name: string;
  price: string;
  desc: string;
  badge?: string;
}

export interface MenuCategory {
  id: string;
  number: string;
  name: string;
  count: number;
  image: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'starters',
    number: '01',
    name: 'Starters',
    count: 10,
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&q=90&auto=format&fit=crop',
    items: [
      { name: 'Nachos', price: 'Rs. 599', desc: 'Corn tortilla chips with jalapeños, cheese sauce, and salsa' },
      { name: 'Buffalo Wings', price: 'Rs. 599', desc: 'Crispy wings tossed in buffalo sauce with blue cheese dip' },
      { name: 'Dynamite Prawns', price: 'Rs. 1,199', desc: 'Crispy prawns in sriracha mayo sauce — our most-ordered starter', badge: 'BEST SELLER' },
      { name: 'Fried Calamari', price: 'Rs. 899', desc: 'Golden-fried calamari rings with marinara dip' },
      { name: 'Stuffed Chicken Strips', price: 'Rs. 599', desc: 'Cheese-stuffed crispy chicken strips with honey mustard' },
      { name: 'Chilli Garlic Prawns', price: 'Rs. 999', desc: 'Sautéed prawns in chilli garlic butter sauce' },
      { name: 'Finger Fish', price: 'Rs. 749', desc: 'Beer-battered fish fingers with tartar sauce' },
      { name: 'Steak Chilli Fries', price: 'Rs. 599', desc: 'Loaded fries with steak strips and chilli sauce' },
      { name: 'Chicken Bites', price: 'Rs. 799', desc: 'Popcorn-style crispy chicken bites with dipping sauce' },
      { name: 'Garlic Mayo Fries', price: 'Rs. 449', desc: 'Crispy fries with homemade garlic mayo' },
    ]
  },
  {
    id: 'soups',
    number: '02',
    name: 'Soups',
    count: 6,
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=90&auto=format&fit=crop',
    items: [
      { name: 'Seafood Chowder', price: 'Rs. 599', desc: 'Creamy chowder with mixed seafood and potatoes', badge: 'SIGNATURE' },
      { name: 'Cream of Mushroom', price: 'Rs. 499', desc: 'Velvety mushroom soup with truffle cream' },
      { name: 'Special Soup', price: 'Rs. 629', desc: 'Koffee Net house special — recipe changes seasonally' },
      { name: 'Hot & Sour', price: 'Rs. 449', desc: 'Classic Chinese-style hot and sour soup' },
      { name: 'Chicken Corn', price: 'Rs. 449', desc: 'Comforting chicken and sweet corn soup' },
      { name: 'Thai Soup', price: 'Rs. 449', desc: 'Aromatic lemongrass and coconut milk soup' },
    ]
  },
  {
    id: 'salads',
    number: '03',
    name: 'Salads',
    count: 5,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=90&auto=format&fit=crop',
    items: [
      { name: 'Koffee Net Special', price: 'Rs. 949', desc: 'Smoked beef, lettuce, jalapeños, black olives — house dressing', badge: 'SIGNATURE' },
      { name: 'Classic Caesar', price: 'Rs. 849', desc: 'Grilled chicken, romaine, parmesan, croutons, Caesar dressing' },
      { name: 'Greek Salad', price: 'Rs. 849', desc: 'Cucumbers, olives, tomatoes, onions in lemon vinaigrette' },
      { name: 'South West Caesar', price: 'Rs. 849', desc: 'Grilled chicken, southwest spice, tortilla chips' },
      { name: 'Cajun Chicken Salad', price: 'Rs. 899', desc: 'Mixed greens topped with Cajun fried chicken' },
    ]
  },
  {
    id: 'mains',
    number: '04',
    name: 'Mains',
    count: 12,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=90&auto=format&fit=crop',
    items: [
      { name: 'Burgers', price: 'From Rs. 799', desc: 'Classic, BBQ, Mushroom Swiss, Double Smash — all served with fries' },
      { name: 'Paninis', price: 'From Rs. 699', desc: 'Grilled Italian sandwiches: Chicken Pesto, Club, Veggie Melt' },
      { name: 'Wood-fired Pizza', price: 'From Rs. 899', desc: 'Thin crust: Margherita, BBQ Chicken, Pepperoni, Veggie Supreme' },
      { name: 'Pasta', price: 'From Rs. 799', desc: 'Alfredo, Arrabbiata, Pesto, Bolognese — handcrafted sauces' },
      { name: 'Grilled Steaks', price: 'From Rs. 1,499', desc: 'Rib-eye, striploin, chicken steak — all served with mash and sauce' },
      { name: 'Chicken Platter', price: 'Rs. 1,299', desc: 'Mixed grill platter: seekh, tikka, wings — serves two' },
    ]
  },
  {
    id: 'desserts',
    number: '05',
    name: 'Desserts',
    count: 8,
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=90&auto=format&fit=crop',
    items: [
      { name: 'Chocolate Fountain', price: 'See Hi-Tea', desc: 'Our legendary chocolate fountain — available during Hi-Tea buffet', badge: 'LEGENDARY' },
      { name: 'Waffles', price: 'Rs. 599', desc: 'Belgian waffles with Nutella, strawberries, and cream' },
      { name: 'Molten Lava Cake', price: 'Rs. 699', desc: 'Warm chocolate cake, molten center, vanilla ice cream' },
      { name: 'Tiramisu', price: 'Rs. 649', desc: 'Classic Italian — mascarpone, espresso, cocoa' },
      { name: 'Cheesecake', price: 'Rs. 699', desc: 'New York-style baked cheesecake with berry compote' },
      { name: 'Apple Crumble', price: 'Rs. 599', desc: 'Warm spiced apple crumble with vanilla custard' },
      { name: 'Chocolate Mousse', price: 'Rs. 549', desc: 'Dark chocolate mousse with gold leaf garnish' },
      { name: 'Brownie Sundae', price: 'Rs. 649', desc: 'Warm brownie, vanilla ice cream, chocolate sauce' },
    ]
  },
  {
    id: 'beverages',
    number: '06',
    name: 'Beverages',
    count: 15,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=90&auto=format&fit=crop',
    items: [
      { name: 'Espresso', price: 'Rs. 299', desc: 'Double shot, single origin beans' },
      { name: 'Cappuccino', price: 'Rs. 349', desc: 'Velvety microfoam, perfectly balanced' },
      { name: 'Caramel Latte', price: 'Rs. 449', desc: 'Our best-selling coffee — house-made caramel' },
      { name: 'Cold Brew', price: 'Rs. 499', desc: '18-hour cold-steeped, smooth and bold' },
      { name: 'Mint Margarita', price: 'Rs. 349', desc: 'Fresh mint, lime, soda — house signature mocktail' },
      { name: 'Mango Shake', price: 'Rs. 449', desc: 'Fresh mango, whole milk, no ice cream' },
      { name: 'Strawberry Shake', price: 'Rs. 449', desc: 'Fresh strawberries, vanilla cream' },
      { name: 'Hot Chocolate', price: 'Rs. 399', desc: 'Belgian chocolate, steamed milk, whipped cream' },
      { name: 'Peach Iced Tea', price: 'Rs. 299', desc: 'House-brewed tea with fresh peach syrup' },
      { name: 'Fresh Juices', price: 'From Rs. 299', desc: 'Orange, Watermelon, Mixed Fruit — pressed daily' },
    ]
  },
  {
    id: 'shisha',
    number: '07',
    name: 'Shisha',
    count: 8,
    image: 'https://images.unsplash.com/photo-1605918321859-8c96e9a5d7e8?w=800&q=90&auto=format&fit=crop',
    items: [
      { name: 'Double Apple', price: 'Rs. 1,499', desc: 'Classic crowd favourite — smooth and refreshing' },
      { name: 'Mint', price: 'Rs. 1,499', desc: 'Cool and fresh — perfect with cold brew' },
      { name: 'Watermelon', price: 'Rs. 1,499', desc: 'Sweet summer flavour' },
      { name: 'Blueberry', price: 'Rs. 1,499', desc: 'Rich and fruity — goes with desserts' },
      { name: 'Grape', price: 'Rs. 1,499', desc: 'Classic grape — smooth draw' },
      { name: 'Peach', price: 'Rs. 1,499', desc: 'Sweet and delicate' },
      { name: 'Rose', price: 'Rs. 1,599', desc: 'Floral premium blend' },
      { name: 'Lemon Mint', price: 'Rs. 1,499', desc: 'Citrus and mint — most refreshing option' },
    ]
  },
  {
    id: 'hi-tea',
    number: '08',
    name: 'Hi-Tea Buffet',
    count: 1,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=90&auto=format&fit=crop',
    items: [
      { name: 'Hi-Tea Buffet', price: 'Rs. 1,799 + tax', desc: 'Daily 3PM–6PM. Unlimited spread: mains, Chinese, BBQ, 12+ desserts including the famous chocolate fountain. Free birthday decor included.', badge: 'MOST POPULAR' },
    ]
  },
];
