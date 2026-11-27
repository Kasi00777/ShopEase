const photo = (id, width = 720) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const categoryData = [
  {
    name: 'Electronics',
    slug: 'electronics',
    icon: 'bi-headphones',
    color: '#eaf2ff',
    photos: [
      'photo-1505740420928-5e560c06d30e', 'photo-1506947411487-a56738267384', 'photo-1608043152269-423dbba4e7e1',
      'photo-1523275335684-37898b6baf30', 'photo-1511707171634-5f897ff02aa9', 'photo-1593359677879-a4bb92f829d1',
      'photo-1590658268037-6bf12165a8df', 'photo-1583394838336-acd977736f90',
    ],
    products: [
      'Aura Pro Wireless Headphones', 'Studio One Noise-Canceling Headphones', 'Pulse Mini Bluetooth Speaker', 'EchoBoom Portable Speaker',
      'Nova X Smartphone 128GB', 'Nova X Pro Smartphone 256GB', 'PixelView 4K Smart TV 55-inch', 'CineMax QLED Smart TV 65-inch',
      'AeroBook 14-inch Laptop', 'CreatorBook Pro 16-inch Laptop', 'SwiftPad 11-inch Tablet', 'NoteTab Air 10-inch Tablet',
      'FitTrack GPS Smartwatch', 'Luma AMOLED Smartwatch', 'Classic Chrono Smartwatch', 'ProCapture Mirrorless Camera',
      'SnapShot Digital Camera', 'ActionTrail 4K Action Camera', 'FlexiCam 360 Camera', 'ZoomPro 70-200mm Camera Lens',
      'Prime 50mm Portrait Lens', 'Vista 24mm Wide Lens', 'GameCore Wireless Controller', 'GameCore Pro Gaming Headset',
      'MechType RGB Mechanical Keyboard', 'QuietType Wireless Keyboard', 'GlidePro Precision Mouse', 'ErgoFlow Vertical Mouse',
      'ViewPoint 27-inch 4K Monitor', 'ClearView 24-inch IPS Monitor', 'DockMate USB-C Hub 8-in-1', 'PowerDock 100W Charging Station',
      'VoltGo 20,000mAh Power Bank', 'PocketCharge MagSafe Battery', 'SoundPod True Wireless Earbuds', 'SoundPod Studio Earbuds',
      'HomeHub Smart Display 10-inch', 'SmartNest Wi-Fi Router', 'MeshLink Whole-Home Wi-Fi System', 'BeamLite 4K Projector',
      'DeskGlow Adjustable LED Lamp', 'KeyLight Video Conference Light', 'StreamCast 4K Media Player', 'VinylWave Bluetooth Turntable',
      'CleanBot Smart Robot Vacuum', 'AirPure Compact Air Purifier', 'BrewSense Smart Coffee Machine', 'DigitalPro Kitchen Scale',
      'TrailBeat Rugged Bluetooth Speaker', 'WatchCharge 3-in-1 Wireless Charger',
    ],
  },
  {
    name: 'Fashion',
    slug: 'fashion',
    icon: 'bi-bag',
    color: '#fff0ed',
    photos: [
      'photo-1529139574466-a303027c1d8b', 'photo-1542291026-7eec264c27ff', 'photo-1523381210434-271e8be1f52b',
      'photo-1548036328-c9fa89d128fa', 'photo-1521572163474-6864f9cf17ab', 'photo-1490481651871-ab68de25d43d',
      'photo-1515886657613-9f3515b0c78f', 'photo-1553062407-98eeb64c6a62',
    ],
    products: [
      'Everyday Cotton Crew T-Shirt', 'Relaxed Linen Button-Down Shirt', 'City Edit Oxford Shirt', 'Weekend Classic Denim Jacket',
      'Modern Tailored Blazer', 'Soft Knit Crewneck Sweater', 'Ribbed Merino Cardigan', 'CloudSoft Pullover Hoodie',
      'Straight-Leg Everyday Jeans', 'Relaxed Tapered Chino Trousers', 'Easy-Wear Linen Trousers', 'Studio Pleated Midi Skirt',
      'Flowing Floral Wrap Dress', 'Sundown Cotton Maxi Dress', 'Classic Breton Stripe Top', 'Everyday Cotton Polo Shirt',
      'Lightweight Puffer Vest', 'All-Weather Trench Coat', 'Ridge Fleece Quarter-Zip', 'SoftTouch Lounge Joggers',
      'MoveWell High-Rise Leggings', 'Essential Activewear Tank', 'Everyday Canvas Sneakers', 'Court Classic Leather Trainers',
      'Trailway Knit Running Shoes', 'CityStride Chelsea Boots', 'Harbor Leather Loafers', 'EasyStep Slide Sandals',
      'Weekend Shopper Tote', 'Sienna Crossbody Bag', 'Metro Vegan Leather Backpack', 'Canvas Market Tote',
      'Luna Compact Shoulder Bag', 'Heritage Leather Belt', 'Woven Everyday Belt', 'SoftWrap Cashmere Scarf',
      'Classic Ribbed Beanie', 'Weekend Baseball Cap', 'Everyday Polarized Sunglasses', 'Round Frame Optical Glasses',
      'Minimal Gold Hoop Earrings', 'Luna Pendant Necklace', 'Everyday Sterling Silver Bracelet', 'Cushion Knit Ankle Socks',
      'Merino Wool Crew Socks', 'Everyday Leather Wallet', 'Compact Zip Card Holder', 'Travel Organizer Pouch Set',
      'Soft Cotton Pajama Set', 'CloudKnit Everyday Robe',
    ],
  },
  {
    name: 'Home & Kitchen',
    slug: 'home-kitchen',
    icon: 'bi-house',
    color: '#f1f5ee',
    photos: [
      'photo-1556911220-e15b29be8c8f', 'photo-1555041469-a586c61ea9bc', 'photo-1494438639946-1ebd1d20bf85',
      'photo-1490312278390-ab64016e0aa9', 'photo-1586023492125-27b2c045efd7', 'photo-1493663284031-b7e3aefcae8e',
      'photo-1507473885765-e6ed057f782c', 'photo-1578500494198-246f612d3b3d',
    ],
    products: [
      'Stoneware Everyday Dinner Set, 16-Piece', 'Hand-Glazed Ceramic Serving Bowl', 'Borough Porcelain Mug Set of 4', 'Double-Wall Glass Coffee Cups',
      'Everyday Stainless Steel Cookware Set', 'Hard-Anodized Nonstick Fry Pan, 28cm', 'Cast Iron Dutch Oven, 5.5L', 'Acacia Wood Cutting Board Set',
      'Chef Series 8-inch Japanese Knife', 'Everyday Knife Block Set, 6-Piece', 'Bamboo Drawer Organizer Set', 'Stackable Glass Food Storage Set',
      'Borosilicate Meal Prep Container Set', 'Insulated Stainless Steel Water Bottle', 'Classic French Press Coffee Maker', 'BrewBright Pour-Over Coffee Kit',
      'Compact Espresso Machine', 'Precision Gooseneck Kettle', 'Four-Slice Digital Toaster', 'PowerBlend Countertop Blender',
      'QuietMix 5-Speed Hand Mixer', 'MultiCook Digital Pressure Cooker', 'CrispAir 5L Air Fryer', 'Compact Convection Toaster Oven',
      'PureSqueeze Citrus Juicer', 'FreshPress Slow Masticating Juicer', 'Digital Kitchen Scale with Bowl', 'SmartTemp Instant-Read Thermometer',
      'SoftWeave Cotton Bath Towel Set', 'Hotel Plush Bathrobe', 'CloudCotton Duvet Cover Set, Queen', 'Breathable Linen Sheet Set, King',
      'Quilted Cotton Throw Blanket', 'Textured Knit Sofa Throw', 'Luna Ceramic Table Lamp', 'Adjustable Brass Desk Lamp',
      'Natural Jute Area Rug, 5×7 ft', 'Minimalist Wall Clock, 30cm', 'Woven Storage Basket Set of 3', 'Clear Glass Flower Vase',
      'Fragrance-Free Soy Candle Trio', 'Amber & Cedar Soy Candle', 'AirPure HEPA Room Purifier', 'Rechargeable Handheld Vacuum',
      'SmartHeat Ceramic Space Heater', 'GentleMist Ultrasonic Humidifier', 'FoamRest Contour Pillow Pair', 'ErgoSupport Memory Foam Pillow',
      'Modular Pantry Storage Canister Set', 'Foldable Laundry Hamper with Lid',
    ],
  },
  {
    name: 'Beauty & Personal Care',
    slug: 'beauty-personal-care',
    icon: 'bi-stars',
    color: '#f7effa',
    photos: [
      'photo-1608248543803-ba4f8c70ae0b', 'photo-1596462502278-27bfdc403348', 'photo-1608571423902-eed4a5ad8108',
      'photo-1556229010-6c3f2c9ca5f8', 'photo-1611930022073-b7a4ba5fcccd', 'photo-1598440947619-2c35fc9aa908',
      'photo-1523293182086-7651a899d37f', 'photo-1612817288484-6f916006741a',
    ],
    products: [
      'Daily Balance Hydrating Cleanser', 'Gentle Oat Milk Face Cleanser', 'Cloud Cream Barrier Moisturizer', 'Vitamin C Brightening Serum',
      'Hyaluronic Acid Dew Serum', 'Calm & Restore Niacinamide Serum', 'Daily Shield SPF 50 Mineral Sunscreen', 'Invisible Finish SPF 40 Face Lotion',
      'Overnight Renewal Retinol Cream', 'Peptide Firming Eye Cream', 'Cooling Caffeine Eye Gel', 'Rosewater Hydrating Face Mist',
      'Clarifying Clay Mask', 'Overnight Recovery Sleeping Mask', 'Pore Polish AHA Exfoliating Toner', 'Gentle Daily Micellar Water',
      'Silk Finish Tinted Moisturizer', 'Soft Focus Foundation, Medium', 'Cream Blush Palette, Rose Edit', 'Everyday Neutral Eyeshadow Palette',
      'LashLift Lengthening Mascara', 'Precision Liquid Eyeliner', 'Velvet Matte Lipstick, Sienna', 'Hydrating Tinted Lip Balm, Berry',
      'Sheer Gloss Lip Oil, Clear', 'NailKind Quick-Dry Polish Set', 'Pure Acetone-Free Nail Remover', 'SoftTouch Makeup Brush Set',
      'Everyday Travel Makeup Bag', 'Reusable Bamboo Makeup Rounds', 'Sculpt & Glow Facial Roller', 'Stainless Steel Gua Sha Tool',
      'SonicClean Rechargeable Face Brush', 'Microcurrent Facial Toning Wand', 'SmoothGlide Hair Dryer 1800W', 'Ceramic Shine Hair Straightener',
      'WaveForm 25mm Curling Wand', 'SoftWave Heatless Curling Set', 'HydraRepair Argan Hair Mask', 'Daily Shine Sulfate-Free Shampoo',
      'Nourish & Smooth Conditioner', 'Scalp Reset Exfoliating Scrub', 'Leave-In Detangling Hair Mist', 'FreshStart Dry Shampoo',
      'Citrus Grove Eau de Parfum 50ml', 'Soft Amber Eau de Toilette 50ml', 'Botanical Hand Cream Trio', 'Gentle Body Wash, Neroli',
      'Nourishing Body Butter, Shea', 'Everyday Essential Manicure Kit',
    ],
  },
  {
    name: 'Sports & Fitness',
    slug: 'sports-fitness',
    icon: 'bi-bicycle',
    color: '#edf4f8',
    photos: [
      'photo-1517836357463-d25dfeac3438', 'photo-1538805060514-97d9cc17730c', 'photo-1518611012118-696072aa579a',
      'photo-1571019613454-1cb2f99b2d8b', 'photo-1546483875-ad9014c88eba', 'photo-1517963879433-6ad2b056d712',
      'photo-1526506118085-60ce8714f8c5', 'photo-1534438327276-14e5300c3a48',
    ],
    products: [
      'MoveFree High-Waist Training Leggings', 'Performance Run Shorts, 7-inch', 'Everyday Training T-Shirt', 'Lightweight Zip-Front Running Jacket',
      'Studio Support Sports Bra, Medium', 'MoveWell Seamless Training Tank', 'TrailFlex Cushioned Running Shoes', 'RoadReady Tempo Running Shoes',
      'CourtLine Indoor Training Shoes', 'All-Terrain Hiking Shoes', 'Summit Day-Hike Backpack 22L', 'TrailLight Hydration Pack 8L',
      'Insulated Sport Water Bottle 750ml', 'SoftGrip Stainless Shaker Bottle', 'Essential Yoga Mat, 5mm', 'Cork Comfort Yoga Mat, 6mm',
      'Alignment Yoga Block Pair', 'Stretch Yoga Strap, 2.4m', 'FlexFit Resistance Band Set', 'PowerLoop Fabric Band Trio',
      'Adjustable Neoprene Dumbbells, 2×5kg', 'Cast Iron Kettlebell, 8kg', 'CoreControl Ab Wheel Trainer', 'Doorway Pull-Up Bar',
      'ProForm Adjustable Jump Rope', 'SpeedFit Agility Ladder, 6m', 'Recovery Foam Roller, 45cm', 'TriggerPoint Massage Ball Set',
      'Pulse Recovery Massage Gun', 'Compression Recovery Socks, Pair', 'SportFlex Training Gloves', 'Wrist Support Wrap Pair',
      'Ankle Stability Support, Pair', 'Knee Comfort Compression Sleeve', 'Digital Interval Training Timer', 'TrackReady GPS Running Watch',
      'HeartRate Chest Strap Monitor', 'SoundMove Sport Wireless Earbuds', 'Reflective Running Belt with Pouch', 'Clip-On LED Safety Light Set',
      'Cycling Comfort Gel Saddle Cover', 'UrbanRide Bike Helmet with Visor', 'All-Weather Cycling Gloves', 'Compact Bike Repair Tool Kit',
      'TrailTrek Trekking Pole Pair', 'QuickDry Microfiber Sports Towel', 'Foldable Gym Duffel Bag 35L', 'Recovery Stretch Strap Kit',
      'Balance & Stability Trainer Disc', 'ProFit Push-Up Bar Pair',
    ],
  },
];

function priceRange(categoryIndex, productIndex) {
  if (categoryIndex === 0) {
    if (productIndex >= 4 && productIndex <= 11) return [14999, 99999];
    if (productIndex >= 12 && productIndex <= 21) return [1999, 79999];
    if (productIndex >= 22 && productIndex <= 42) return [699, 24999];
    if (productIndex >= 43) return [1999, 49999];
    return [1499, 14999];
  }
  return [[0, 0], [399, 12999], [199, 34999], [199, 8999], [299, 29999]][categoryIndex];
}

export const categories = categoryData.map(({ products, photos, ...category }) => category);

export const products = categoryData.flatMap((category, categoryIndex) =>
  category.products.map((name, index) => {
    const [minimumPrice, maximumPrice] = priceRange(categoryIndex, index);
    const price = Math.round((minimumPrice + ((index * 173 + categoryIndex * 241) % (maximumPrice - minimumPrice))) / 10) * 10;
    const discount = [10, 15, 20, 25, 30, 35, 40][(index + categoryIndex) % 7];
    return {
      id: `${category.slug}-${String(index + 1).padStart(2, '0')}`,
      name,
      category: category.name,
      categorySlug: category.slug,
      description: `${name} brings thoughtful design and dependable everyday performance together. Made with carefully selected materials and backed by ShopEase quality standards.`,
      price,
      originalPrice: Math.round(price / (1 - discount / 100) / 10) * 10,
      discount,
      rating: Number((4.1 + ((index * 7 + categoryIndex * 3) % 9) / 10).toFixed(1)),
      reviewCount: 34 + ((index * 47 + categoryIndex * 29) % 1800),
      stock: 3 + ((index * 11 + categoryIndex * 13) % 42),
      image: photo(category.photos[index % category.photos.length]),
      isNew: index >= 42,
      isBestSeller: index % 4 === 1,
      reviews: [
        { name: ['Aarav M.', 'Priya S.', 'Neha R.'][index % 3], rating: 5, text: 'Thoughtfully made and exactly as described. Delivery was quick, too.' },
        { name: ['Maya K.', 'Rohan D.', 'Sam T.'][index % 3], rating: 4, text: 'Great quality for the price. It has quickly become part of my everyday routine.' },
      ],
    };
  }),
);

export const formatPrice = (price) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(price);

export const findProduct = (id) => products.find((product) => product.id === id);
