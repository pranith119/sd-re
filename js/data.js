// TravelNest Destination Database
window.destinationsData = [
  {
    id: 1,
    name: "Bali",
    country: "Indonesia",
    continent: "Asia",
    type: "relaxation",
    budgetLevel: "medium", // low, medium, high
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80",
    description: "Bali is a tropical paradise renowned for its forested volcanic mountains, iconic rice paddies, beaches, and coral reefs. It is home to religious sites such as cliffside Uluwatu Temple, and offers a unique blend of spiritual relaxation and vibrant nightlife.",
    attractions: [
      "Ubud Monkey Forest & Rice Terraces",
      "Tanah Lot Temple & Sunset Coast",
      "Mount Batur Sunrise Trekking"
    ],
    costs: {
      currency: "USD",
      dailyAverage: { low: 30, medium: 75, luxury: 250 },
      table: [
        { item: "Accommodation (per night)", low: "$12 (Hostel)", medium: "$45 (Boutique)", luxury: "$180 (Private Villa)" },
        { item: "Meals (daily)", low: "$6 (Street Food)", medium: "$18 (Cafes & Warungs)", luxury: "$50 (Fine Dining)" },
        { item: "Transportation", low: "$2 (Scooter share)", medium: "$8 (Local Taxis)", luxury: "$40 (Private Driver)" },
        { item: "Activities", low: "$10 (Temple entries)", medium: "$25 (Surf lessons)", luxury: "$120 (Scuba / Spa)" }
      ]
    }
  },
  {
    id: 2,
    name: "Tokyo",
    country: "Japan",
    continent: "Asia",
    type: "cultural",
    budgetLevel: "high",
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
    description: "Tokyo, Japan's bustling capital, mixes ultra-modern neon-lit skyscrapers with historic temples. The city is famous for its unmatched public transit network, world-class culinary scene, subcultures, and beautiful gardens like the Shinjuku Gyoen.",
    attractions: [
      "Sensō-ji Temple in Asakusa",
      "Shibuya Crossing & Meiji Shrine",
      "Akihabara Electric Town"
    ],
    costs: {
      currency: "USD",
      dailyAverage: { low: 70, medium: 160, luxury: 450 },
      table: [
        { item: "Accommodation (per night)", low: "$35 (Capsule/Hostel)", medium: "$95 (Business Hotel)", luxury: "$320 (Luxury Hotel)" },
        { item: "Meals (daily)", low: "$15 (Ramen/Convenience)", medium: "$40 (Sushi & Izakaya)", luxury: "$120 (Michelin Omakase)" },
        { item: "Transportation", low: "$8 (Metro pass)", medium: "$15 (Occasional Taxi)", luxury: "$80 (Bullet Train/Private)" },
        { item: "Activities", low: "$12 (Shrine gardens)", medium: "$30 (Museums/Skytree)", luxury: "$150 (Tea Ceremony & Shows)" }
      ]
    }
  },
  {
    id: 3,
    name: "Rome",
    country: "Italy",
    continent: "Europe",
    type: "cultural",
    budgetLevel: "medium",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80",
    description: "Rome, Italy’s capital, is a sprawling, cosmopolitan city with nearly 3,000 years of globally influential art, architecture, and culture on display. Ancient ruins such as the Forum and the Colosseum evoke the power of the former Roman Empire.",
    attractions: [
      "The Colosseum & Roman Forum",
      "Vatican Museums & St. Peter's",
      "Trevi Fountain & Spanish Steps"
    ],
    costs: {
      currency: "USD",
      dailyAverage: { low: 55, medium: 120, luxury: 350 },
      table: [
        { item: "Accommodation (per night)", low: "$25 (Hostel)", medium: "$75 (Guesthouse)", luxury: "$240 (5-Star Hotel)" },
        { item: "Meals (daily)", low: "$15 (Pizza slice/Panini)", medium: "$35 (Local Trattorias)", luxury: "$90 (Gourmet Dining)" },
        { item: "Transportation", low: "$3 (Metro tickets)", medium: "$12 (Bus & Taxi)", luxury: "$60 (Private Transfer)" },
        { item: "Activities", low: "$12 (Walking/Free sites)", medium: "$38 (Colosseum skip-line)", luxury: "$140 (Private Vatican Tour)" }
      ]
    }
  },
  {
    id: 4,
    name: "Swiss Alps",
    country: "Switzerland",
    continent: "Europe",
    type: "adventure",
    budgetLevel: "high",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    description: "The Swiss Alps are the highest and most extensive mountain range system that lies entirely in Europe. The region offers stunning snow-capped peaks, crystal glaciers, and pristine alpine lakes, acting as a hub for skiing, snowboarding, and summer hiking.",
    attractions: [
      "The Matterhorn (Zermatt)",
      "Jungfraujoch - Top of Europe",
      "Interlaken Adventure Hub"
    ],
    costs: {
      currency: "USD",
      dailyAverage: { low: 90, medium: 210, luxury: 600 },
      table: [
        { item: "Accommodation (per night)", low: "$45 (Alpine Hostel)", medium: "$120 (Mountain Chalet)", luxury: "$450 (Resort & Spa)" },
        { item: "Meals (daily)", low: "$20 (Grocery/Bakery)", medium: "$50 (Fondue & Cafes)", luxury: "$120 (Fine Dining)" },
        { item: "Transportation", low: "$25 (Swiss Pass / Train)", medium: "$50 (Cable cars)", luxury: "$150 (Private Express)" },
        { item: "Activities", low: "$0 (Hiking)", medium: "$60 (Paragliding/Ski rent)", luxury: "$250 (Helicopter tour)" }
      ]
    }
  },
  {
    id: 5,
    name: "Costa Rica Rainforest",
    country: "Costa Rica",
    continent: "South America",
    type: "nature",
    budgetLevel: "medium",
    image: "https://images.unsplash.com/photo-1530731141654-5993c3016c77?auto=format&fit=crop&w=600&q=80",
    description: "Costa Rica is a rugged, rainforested Central American country with coastlines on the Caribbean and Pacific. Famed for its beaches, volcanoes, and immense biodiversity, roughly a quarter of its land area is protected jungle, teeming with wildlife.",
    attractions: [
      "Arenal Volcano National Park",
      "Monteverde Cloud Forest Reserve",
      "Manuel Antonio Beaches"
    ],
    costs: {
      currency: "USD",
      dailyAverage: { low: 40, medium: 85, luxury: 280 },
      table: [
        { item: "Accommodation (per night)", low: "$15 (Eco-Hostel)", medium: "$60 (Jungle Lodge)", luxury: "$200 (Luxury Resort)" },
        { item: "Meals (daily)", low: "$10 (Local Sodas/Rice)", medium: "$25 (Tourist Bistros)", luxury: "$60 (Organic Fusion)" },
        { item: "Transportation", low: "$5 (Local bus)", medium: "$18 (Shared shuttle)", luxury: "$70 (Car Rental)" },
        { item: "Activities", low: "$15 (National parks)", medium: "$45 (Ziplining)", luxury: "$130 (Guided wildlife night walk)" }
      ]
    }
  },
  {
    id: 6,
    name: "Queenstown",
    country: "New Zealand",
    continent: "Oceania",
    type: "adventure",
    budgetLevel: "high",
    image: "https://images.unsplash.com/photo-1507699622108-4be3aac695ad?auto=format&fit=crop&w=600&q=80",
    description: "Queenstown, New Zealand, is situated on the shores of the South Island’s Lake Wakatipu, set against the dramatic Southern Alps. Renowned as the adventure capital of the world, it is popular for skiing, jet boating, and bungee jumping.",
    attractions: [
      "Milford Sound Day Cruise",
      "Nevis Bungee Jump & Swing",
      "Skyline Gondola & Luge"
    ],
    costs: {
      currency: "USD",
      dailyAverage: { low: 75, medium: 170, luxury: 400 },
      table: [
        { item: "Accommodation (per night)", low: "$30 (Backpacker lodge)", medium: "$90 (Lakeview Studio)", luxury: "$300 (Alpine Villa)" },
        { item: "Meals (daily)", low: "$15 (Fergburger & Pubs)", medium: "$35 (Modern Cafes)", luxury: "$100 (Fine Lakeside Dinners)" },
        { item: "Transportation", low: "$10 (Public buses)", medium: "$20 (Water taxi / Ride)", luxury: "$90 (Car Rental/SUV)" },
        { item: "Activities", low: "$20 (Hiking/Luge)", medium: "$75 (Jet Boating)", luxury: "$280 (Milford Sound Heli-cruise)" }
      ]
    }
  },
  {
    id: 7,
    name: "Cairo",
    country: "Egypt",
    continent: "Africa",
    type: "cultural",
    budgetLevel: "low",
    image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=600&q=80",
    description: "Cairo, Egypt’s sprawling capital, is set on the Nile River. At its heart is Tahrir Square and the vast Egyptian Museum, housing a trove of antiquities including royal mummies and gilded King Tutankhamun artifacts. Nearby Giza is the site of the iconic Pyramids.",
    attractions: [
      "Pyramids of Giza & Sphinx",
      "The Grand Egyptian Museum",
      "Khan el-Khalili Bazaar"
    ],
    costs: {
      currency: "USD",
      dailyAverage: { low: 20, medium: 45, luxury: 150 },
      table: [
        { item: "Accommodation (per night)", low: "$8 (Local Hostel)", medium: "$28 (Mid-range Hotel)", luxury: "$110 (Nile-view Resort)" },
        { item: "Meals (daily)", low: "$4 (Koshary & Falafel)", medium: "$10 (Traditional Grill)", luxury: "$30 (Luxury Cruises)" },
        { item: "Transportation", low: "$2 (Metro/Bus)", medium: "$5 (Uber/Taxi)", luxury: "$25 (Private Driver)" },
        { item: "Activities", low: "$8 (Museum access)", medium: "$15 (Camel Pyramid ride)", luxury: "$50 (Private Archaeologist tour)" }
      ]
    }
  },
  {
    id: 8,
    name: "Grand Canyon",
    country: "United States",
    continent: "North America",
    type: "nature",
    budgetLevel: "medium",
    image: "https://images.unsplash.com/photo-1615551043360-33de8b5f410c?auto=format&fit=crop&w=600&q=80",
    description: "The Grand Canyon in Arizona is a natural formation distinguished by layered bands of red rock, revealing millions of years of geological history. Lipan Point, with wide views of the canyon and the Colorado River, is popular, especially at sunrise and sunset.",
    attractions: [
      "South Rim Trail Scenic Views",
      "Bright Angel Trail Hike",
      "Grand Canyon Skywalk"
    ],
    costs: {
      currency: "USD",
      dailyAverage: { low: 45, medium: 95, luxury: 300 },
      table: [
        { item: "Accommodation (per night)", low: "$20 (Park Campground)", medium: "$80 (Rim Lodge)", luxury: "$240 (Luxury Glamping)" },
        { item: "Meals (daily)", low: "$12 (Fast Casual / Pack)", medium: "$25 (National Park Diners)", luxury: "$70 (Steakhouse & Lodge)" },
        { item: "Transportation", low: "$5 (Park shuttle / Fuel)", medium: "$15 (Rental car share)", luxury: "$60 (Private Tour Bus)" },
        { item: "Activities", low: "$10 (Park entry pass)", medium: "$30 (Skywalk ticket)", luxury: "$220 (Helicopter Flight)" }
      ]
    }
  },
  {
    id: 9,
    name: "Reykjavik",
    country: "Iceland",
    continent: "Europe",
    type: "nature",
    budgetLevel: "high",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80",
    description: "Reykjavik, on the coast of Iceland, is the country's capital and largest city. It is home to the National and Saga museums, tracing Iceland’s Viking history. The striking concrete Hallgrímskirkja church and rotating Perlan glass dome offer sweeping views.",
    attractions: [
      "The Blue Lagoon Geothermal Spa",
      "Golden Circle Waterfall Tour",
      "Northern Lights Cruise"
    ],
    costs: {
      currency: "USD",
      dailyAverage: { low: 80, medium: 180, luxury: 450 },
      table: [
        { item: "Accommodation (per night)", low: "$38 (Hostel Dorm)", medium: "$110 (Modern AirBnB)", luxury: "$350 (Luxury Design Hotel)" },
        { item: "Meals (daily)", low: "$18 (Hot dogs / Groceries)", medium: "$45 (Local seafood cafe)", luxury: "$110 (Gourmet Tasting)" },
        { item: "Transportation", low: "$6 (Public Bus)", medium: "$35 (Golden Circle bus)", luxury: "$120 (4x4 Car Rental)" },
        { item: "Activities", low: "$15 (Museum entries)", medium: "$75 (Blue Lagoon ticket)", luxury: "$190 (Private Glacier Hike)" }
      ]
    }
  },
  {
    id: 10,
    name: "Hanoi",
    country: "Vietnam",
    continent: "Asia",
    type: "cultural",
    budgetLevel: "low",
    image: "https://images.unsplash.com/photo-1509060464153-44667396260f?auto=format&fit=crop&w=600&q=80",
    description: "Hanoi, the capital of Vietnam, is known for its centuries-old architecture and a rich culture with Southeast Asian, Chinese, and French influences. At its heart is the chaotic Old Quarter, where narrow streets are arranged by trade.",
    attractions: [
      "Hoan Kiem Lake & Ngoc Son Temple",
      "Hanoi Old Quarter Walk & Train Street",
      "Ho Chi Minh Mausoleum"
    ],
    costs: {
      currency: "USD",
      dailyAverage: { low: 18, medium: 38, luxury: 140 },
      table: [
        { item: "Accommodation (per night)", low: "$6 (Hostel Bed)", medium: "$22 (Boutique Hotel)", luxury: "$95 (5-Star French Quarter)" },
        { item: "Meals (daily)", low: "$5 (Pho & Banh Mi)", medium: "$10 (Vietnamese Cafes)", luxury: "$25 (Upscale Fusion)" },
        { item: "Transportation", low: "$2 (Ride-share motor)", medium: "$5 (Grab taxi)", luxury: "$20 (Day Private Car)" },
        { item: "Activities", low: "$5 (Temple entries)", medium: "$12 (Water Puppet Show)", luxury: "$50 (Halong Bay Day Trip)" }
      ]
    }
  },
  {
    id: 11,
    name: "Marrakech",
    country: "Morocco",
    continent: "Africa",
    type: "cultural",
    budgetLevel: "low",
    image: "https://images.unsplash.com/photo-1597212618440-806262de474b?auto=format&fit=crop&w=600&q=80",
    description: "Marrakech, a former imperial city in western Morocco, is a major economic center and home to mosques, palaces, and gardens. The medina is a densely packed, walled medieval city dating to the Berber Empire, with maze-like alleys and thriving souks.",
    attractions: [
      "Jemaa el-Fnaa Square & Souks",
      "Majorelle Garden & YSL Museum",
      "Bahia Palace Historic Ruins"
    ],
    costs: {
      currency: "USD",
      dailyAverage: { low: 25, medium: 55, luxury: 190 },
      table: [
        { item: "Accommodation (per night)", low: "$10 (Riad Hostel)", medium: "$35 (Private Riad Room)", luxury: "$150 (Luxury Resort)" },
        { item: "Meals (daily)", low: "$6 (Tagine & Couscous)", medium: "$15 (Rooftop Cafes)", luxury: "$45 (Fine Moroccan feast)" },
        { item: "Transportation", low: "$2 (Walking / Local Bus)", medium: "$8 (Petit Taxis)", luxury: "$35 (Private Excursion Car)" },
        { item: "Activities", low: "$7 (Palace entry fees)", medium: "$20 (Hammam experience)", luxury: "$75 (Hot Air Balloon Ride)" }
      ]
    }
  },
  {
    id: 12,
    name: "Sydney",
    country: "Australia",
    continent: "Oceania",
    type: "relaxation",
    budgetLevel: "high",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=600&q=80",
    description: "Sydney, capital of New South Wales and one of Australia's largest cities, is best known for its Sydney Opera House, with a distinctive sail-like design. Massive Darling Harbour and the smaller Circular Quay port are hubs of waterside life.",
    attractions: [
      "Sydney Opera House & Harbour Bridge",
      "Bondi to Coogee Coastal Walk",
      "Taronga Zoo & Harbour Ferry"
    ],
    costs: {
      currency: "USD",
      dailyAverage: { low: 68, medium: 145, luxury: 380 },
      table: [
        { item: "Accommodation (per night)", low: "$28 (Hostel Dorm)", medium: "$85 (Serviced Apartment)", luxury: "$280 (Harbour View Suite)" },
        { item: "Meals (daily)", low: "$15 (Pub meals / Cafe breakfast)", medium: "$35 (Beachside bistros)", luxury: "$90 (Fine dining at the Rocks)" },
        { item: "Transportation", low: "$7 (Opal Card transit)", medium: "$15 (Uber rides)", luxury: "$70 (Private Water Limousines)" },
        { item: "Activities", low: "$18 (Zoo entry)", medium: "$45 (Harbour Ferry & Museums)", luxury: "$180 (BridgeClimb experience)" }
      ]
    }
  }
];
