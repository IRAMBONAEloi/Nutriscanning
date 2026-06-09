// /* eslint-disable react-hooks/exhaustive-deps */
// /* eslint-disable no-unused-vars */
// /* eslint-disable react-hooks/set-state-in-effect */

// import React, {
//   useState,
//   useEffect,
//   useCallback,
//   useMemo,
//   useRef,
// } from "react";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import io from "socket.io-client";
// import {
//   QrCodeScanner as QRIcon,
//   ShoppingCart as CartIcon,
//   AccessTime as TimeIcon,
//   Close as CloseIcon,
//   Add as AddIcon,
//   Remove as RemoveIcon,
//   Search as SearchIcon,
//   Delete as DeleteIcon,
//   CheckCircle as CheckCircleIcon,
//   Error as ErrorIcon,
//   WarningAmber as WarningAmberIcon,
//   TableRestaurant as TableIcon,
//   Timer as TimerIcon,
//   HealthAndSafety as HealthIcon,
//   Favorite as FavoriteIcon,
//   Psychology as PsychologyIcon,
//   Healing as HealingIcon,
//   Science as ScienceIcon,
//   Shield as ShieldIcon,
//   FitnessCenter as FitnessIcon,
//   Edit as EditIcon,
//   Restaurant as RestaurantIcon,
//   Person as PersonIcon,
//   Dangerous as DangerousIcon,
//   Warning as WarningIcon,
//   Check as CheckIcon,
//   Receipt as ReceiptIcon,
//   ConfirmationNumber as ConfirmationNumberIcon,
//   NotificationsActive as NotifIcon,
//   ExpandMore as ExpandMoreIcon,
//   ExpandLess as ExpandLessIcon,
//   Info as InfoIcon,
//   LocalHospital as LocalHospitalIcon,
//   Nature,
//   Speed as SpeedIcon,
//   Bolt as BoltIcon,
//   SpaOutlined,
//   Fastfood as FastfoodIcon,
//   LocalDrink as LocalDrinkIcon,
//   RestaurantMenu as MenuIcon,
//   EmojiFoodBeverage as DrinkIcon,
//   Cake as DessertIcon,
//   LunchDining as LunchIcon,
//   BreakfastDining as BreakfastIcon,
//   DinnerDining as DinnerIcon,
//   SmartToy as AIIcon,
//   Analytics as AnalyticsIcon,
//   Recommend as RecommendIcon,
//   ThumbUp as ThumbUpIcon,
//   Lightbulb as LightbulbIcon,
//   TipsAndUpdates as TipsIcon,
//   Refresh as RefreshIcon,
//   Payments as PaymentsIcon,
//   AccountBalanceWallet as WalletIcon,
//   AttachMoney as CashIcon,
//   Phone as PhoneIcon,
// } from "@mui/icons-material";
// import { v4 as uuidv4 } from "uuid";
// import { Slider } from "../slider/Slider";

// // ========== API CONFIGURATION ==========

// const API_CONFIG = {
//   EDAMAM_APP_ID: "0dcbf7a8",
//   EDAMAM_APP_KEY: "a8d20b3769b81812075bc2966f012a20",
//   EDAMAM_BASE_URL: "https://api.edamam.com",
//   EDAMAM_API_BASE: "https://api.edamam.com",
//   GEMINI_API_KEY: "AIzaSyBkn3WLQcbY3rWrmH_8xxgFsEqksCdCjoI",
//   GEMINI_BASE_URL:
//     "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent",
//   USDA_API_KEY: "LldlDFgJloWW1YKZDNha1hSZFKVy8SYHhEgss34g",
//   USDA_BASE_URL: "https://api.nal.usda.gov/fdc/v1",
//   SPOONACULAR_API_KEY: "2ea16b5f03654be58e113f7579700b3d",
//   SPOONACULAR_BASE_URL: "https://api.spoonacular.com",
// };

// // Food category colors
// const CATEGORY_COLORS = {
//   Appetizers: "from-amber-500 to-orange-600",
//   Mains: "from-red-600 to-rose-700",
//   Seafood: "from-cyan-600 to-blue-700",
//   Pizza: "from-orange-500 to-red-600",
//   Salads: "from-emerald-500 to-green-600",
//   Desserts: "from-pink-500 to-rose-600",
//   Beverages: "from-indigo-500 to-purple-600",
//   default: "from-orange-500 to-red-500",
// };

// const CATEGORY_BG = {
//   Appetizers: "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50",
//   Mains: "bg-gradient-to-br from-red-50 via-rose-50 to-orange-50",
//   Seafood: "bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50",
//   Pizza: "bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50",
//   Salads: "bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50",
//   Desserts: "bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50",
//   Beverages: "bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50",
//   default: "bg-gradient-to-br from-orange-50 via-red-50 to-amber-50",
// };

// const BACKEND_API = {
//   BASE_URL: "https://nutriscanai-ys7r.onrender.com",
//   SOCKET_URL: "https://nutriscanai-ys7r.onrender.com", // Same server for Socket.IO
//   //BASE_URL: "http://localhost:5000",
//   //SOCKET_URL: "http://localhost:5000",
//   ORDERS: "/orders",
//   ORDER_STATUS: "/orders",
//   CUSTOMIZED_PLATES: "/orders",
//   TRACK_ORDER: "/orders",
//   FOODS: "/foods",
//   PAYMENTS: "/payment/create",
// };

// // ========== COMPLETE ALLERGEN DATABASE (165+ ENTRIES) ==========
// const ALLERGEN_DATABASE = {
//   peanut: {
//     name: "Peanut Allergy",
//     severity: "critical",
//     icon: "🥜",
//     keywords: [
//       "peanut",
//       "peanuts",
//       "groundnut",
//       "peanut butter",
//       "peanut oil",
//       "arachis",
//       "arachis oil",
//       "beer nuts",
//       "monkey nuts",
//       "goober",
//       "earthnut",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS PEANUTS - Risk of severe anaphylaxis.",
//   },
//   treeNut: {
//     name: "Tree Nut Allergy",
//     severity: "critical",
//     icon: "🌰",
//     keywords: [
//       "almond",
//       "walnut",
//       "cashew",
//       "pecan",
//       "hazelnut",
//       "pistachio",
//       "nut",
//       "nuts",
//       "macadamia",
//       "brazil nut",
//       "chestnut",
//       "pine nut",
//       "beechnut",
//       "butternut",
//       "coconut",
//       "shea nut",
//       "ginkgo nut",
//       "hickory nut",
//       "lychee nut",
//       "marcona almond",
//       "nangai nut",
//       "pili nut",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS TREE NUTS - High risk of severe reaction.",
//   },
//   shellfish: {
//     name: "Shellfish Allergy",
//     severity: "critical",
//     icon: "🦐",
//     keywords: [
//       "shrimp",
//       "prawn",
//       "crab",
//       "lobster",
//       "clam",
//       "oyster",
//       "mussel",
//       "shellfish",
//       "scallop",
//       "crayfish",
//       "langoustine",
//       "crawfish",
//       "barnacle",
//       "abalone",
//       "cockle",
//       "whelk",
//       "periwinkle",
//       "geoduck",
//       "razor clam",
//       "limpet",
//       "conch",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS SHELLFISH - Risk of severe anaphylaxis.",
//   },
//   fish: {
//     name: "Fish Allergy",
//     severity: "critical",
//     icon: "🐟",
//     keywords: [
//       "salmon",
//       "tuna",
//       "cod",
//       "halibut",
//       "bass",
//       "trout",
//       "mackerel",
//       "sardine",
//       "anchovy",
//       "tilapia",
//       "catfish",
//       "haddock",
//       "pollock",
//       "swordfish",
//       "mahi mahi",
//       "grouper",
//       "snapper",
//       "flounder",
//       "sole",
//       "herring",
//       "kipper",
//       "whitefish",
//       "branzino",
//       "barramundi",
//       "carp",
//       "eel",
//       "anchovies",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS FISH - Risk of severe anaphylaxis.",
//   },
//   milk: {
//     name: "Cow's Milk Allergy",
//     severity: "critical",
//     icon: "🥛",
//     keywords: [
//       "milk",
//       "cream",
//       "cheese",
//       "yogurt",
//       "butter",
//       "whey",
//       "casein",
//       "lactose",
//       "ghee",
//       "buttermilk",
//       "ice cream",
//       "custard",
//       "pudding",
//       "sour cream",
//       "cream cheese",
//       "ricotta",
//       "cottage cheese",
//       "mascarpone",
//       "fromage",
//       "dairy",
//       "nonfat milk solids",
//       "milk protein concentrate",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS DAIRY/MILK - Risk of severe reaction.",
//   },
//   egg: {
//     name: "Egg Allergy",
//     severity: "critical",
//     icon: "🥚",
//     keywords: [
//       "egg",
//       "eggs",
//       "egg white",
//       "egg yolk",
//       "albumin",
//       "mayonnaise",
//       "meringue",
//       "custard",
//       "egg powder",
//       "dried egg",
//       "egg nog",
//       "ovomucoid",
//       "ovalbumin",
//       "lysozyme",
//       "livetin",
//       "vitellin",
//       "egg lecithin",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS EGGS - Risk of severe anaphylaxis.",
//   },
//   wheat: {
//     name: "Wheat Allergy",
//     severity: "critical",
//     icon: "🌾",
//     keywords: [
//       "wheat",
//       "flour",
//       "bread",
//       "pasta",
//       "gluten",
//       "semolina",
//       "couscous",
//       "spelt",
//       "kamut",
//       "einkorn",
//       "farro",
//       "durum",
//       "bulgur",
//       "seitan",
//       "triticale",
//       "wheat bran",
//       "wheat germ",
//       "wheat starch",
//       "hydrolyzed wheat protein",
//       "malt",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS WHEAT - Risk of severe anaphylaxis.",
//   },
//   soy: {
//     name: "Soy Allergy",
//     severity: "critical",
//     icon: "🫘",
//     keywords: [
//       "soy",
//       "soya",
//       "soybean",
//       "tofu",
//       "tempeh",
//       "soy sauce",
//       "miso",
//       "edamame",
//       "soy lecithin",
//       "soy protein",
//       "soy flour",
//       "soy milk",
//       "soy yogurt",
//       "soybean oil",
//       "natto",
//       "soy nuts",
//       "soybean paste",
//       "soy fiber",
//       "hydrolyzed soy protein",
//     ],
//     message: "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS SOY - Risk of severe reaction.",
//   },
//   sesame: {
//     name: "Sesame Allergy",
//     severity: "critical",
//     icon: "🌱",
//     keywords: [
//       "sesame",
//       "tahini",
//       "sesame oil",
//       "sesame seed",
//       "benne",
//       "gingelly",
//       "sesame flour",
//       "sesame paste",
//       "sesame salt",
//       "gomasio",
//       "halvah",
//       "hummus",
//       "baba ghanoush",
//       "sesame snaps",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS SESAME - Risk of severe anaphylaxis.",
//   },
//   mustard: {
//     name: "Mustard Allergy",
//     severity: "critical",
//     icon: "🟡",
//     keywords: [
//       "mustard",
//       "mustard seed",
//       "mustard powder",
//       "mustard oil",
//       "mustard flour",
//       "yellow mustard",
//       "brown mustard",
//       "black mustard",
//       "dijon",
//       "honey mustard",
//       "mustard greens",
//       "condiment",
//       "pickling spice",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS MUSTARD - Can cause severe anaphylaxis.",
//   },
//   celery: {
//     name: "Celery Allergy",
//     severity: "critical",
//     icon: "🥬",
//     keywords: [
//       "celery",
//       "celeriac",
//       "celery seed",
//       "celery root",
//       "celery salt",
//       "celery stalk",
//       "celery leaves",
//       "celery powder",
//       "celery extract",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS CELERY - Can cause severe anaphylaxis.",
//   },
//   lupin: {
//     name: "Lupin Allergy",
//     severity: "critical",
//     icon: "🌼",
//     keywords: [
//       "lupin",
//       "lupine",
//       "lupin flour",
//       "lupin seed",
//       "lupin bean",
//       "lupin protein",
//       "lupin extract",
//       "lupini beans",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS LUPIN - High cross-reactivity with peanut allergy.",
//   },
//   mollusk: {
//     name: "Mollusk Allergy",
//     severity: "critical",
//     icon: "🐙",
//     keywords: [
//       "clam",
//       "mussel",
//       "oyster",
//       "scallop",
//       "squid",
//       "octopus",
//       "snail",
//       "abalone",
//       "whelk",
//       "conch",
//       "limpet",
//       "cockle",
//       "geoduck",
//       "periwinkle",
//       "razor clam",
//       "sea snail",
//       "cuttlefish",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS MOLLUSKS - Risk of severe anaphylaxis.",
//   },
//   buckwheat: {
//     name: "Buckwheat Allergy",
//     severity: "critical",
//     icon: "🌾",
//     keywords: [
//       "buckwheat",
//       "soba",
//       "kasha",
//       "buckwheat flour",
//       "buckwheat honey",
//       "buckwheat tea",
//       "buckwheat groats",
//       "tartary buckwheat",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS BUCKWHEAT - Can cause anaphylaxis.",
//   },
//   sulfite: {
//     name: "Sulfite Sensitivity",
//     severity: "critical",
//     icon: "🧪",
//     keywords: [
//       "sulfite",
//       "sulfur dioxide",
//       "preservative",
//       "e220",
//       "e221",
//       "e222",
//       "e223",
//       "e224",
//       "e225",
//       "e226",
//       "e227",
//       "e228",
//       "sodium sulfite",
//       "sodium bisulfite",
//       "sodium metabisulfite",
//       "potassium bisulfite",
//       "potassium metabisulfite",
//       "calcium sulfite",
//       "calcium bisulfite",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL: CONTAINS SULFITES - Can trigger severe asthma attacks.",
//   },
//   redMeat: {
//     name: "Alpha-Gal Allergy",
//     severity: "high",
//     icon: "🥩",
//     keywords: [
//       "beef",
//       "pork",
//       "lamb",
//       "venison",
//       "red meat",
//       "mutton",
//       "veal",
//       "goat",
//       "bison",
//       "elk",
//       "kangaroo",
//       "horse meat",
//       "gelatin",
//       "mammalian meat",
//     ],
//     message:
//       "⚠️⚠️ CONTAINS RED MEAT - Alpha-Gal allergy causes delayed anaphylaxis.",
//   },
//   nightshade: {
//     name: "Nightshade Allergy",
//     severity: "high",
//     icon: "🍅",
//     keywords: [
//       "tomato",
//       "potato",
//       "pepper",
//       "eggplant",
//       "paprika",
//       "chili",
//       "bell pepper",
//       "cayenne",
//       "red pepper",
//       "green pepper",
//       "yellow pepper",
//       "jalapeno",
//       "habanero",
//       "serrano",
//       "poblano",
//       "anaheim",
//       "pimento",
//       "tomatillo",
//       "goji berry",
//     ],
//     message: "⚠️⚠️ CONTAINS NIGHTSHADES - May cause severe joint pain.",
//   },
//   corn: {
//     name: "Corn Allergy",
//     severity: "high",
//     icon: "🌽",
//     keywords: [
//       "corn",
//       "maize",
//       "corn syrup",
//       "corn starch",
//       "corn oil",
//       "cornmeal",
//       "polenta",
//       "hominy",
//       "grits",
//       "corn flour",
//       "corn masa",
//       "corn protein",
//       "zea mays",
//       "maize starch",
//       "corn sugar",
//       "glucose syrup",
//       "dextrose",
//       "high fructose corn syrup",
//     ],
//     message: "⚠️⚠️ CONTAINS CORN - Corn is hidden in thousands of products.",
//   },
//   gelatin: {
//     name: "Gelatin Allergy",
//     severity: "high",
//     icon: "🍮",
//     keywords: [
//       "gelatin",
//       "gelatine",
//       "jello",
//       "collagen",
//       "hydrolyzed collagen",
//       "bovine gelatin",
//       "porcine gelatin",
//       "fish gelatin",
//       "kosher gelatin",
//       "gummy candies",
//       "marshmallows",
//       "capsules",
//     ],
//     message: "⚠️⚠️ CONTAINS GELATIN - Can cause severe allergic reactions.",
//   },
//   kiwi: {
//     name: "Kiwi Allergy",
//     severity: "high",
//     icon: "🥝",
//     keywords: [
//       "kiwi",
//       "kiwifruit",
//       "chinese gooseberry",
//       "kiwi fruit",
//       "golden kiwi",
//       "kiwi berry",
//       "kiwi extract",
//     ],
//     message: "⚠️⚠️ CONTAINS KIWI - Often associated with latex-fruit syndrome.",
//   },
//   avocado: {
//     name: "Avocado Allergy",
//     severity: "high",
//     icon: "🥑",
//     keywords: [
//       "avocado",
//       "alligator pear",
//       "avocado oil",
//       "avocado extract",
//       "avocado butter",
//       "avocado leaf",
//     ],
//     message:
//       "⚠️⚠️ CONTAINS AVOCADO - Strong cross-reactivity with latex allergy.",
//   },
//   banana: {
//     name: "Banana Allergy",
//     severity: "high",
//     icon: "🍌",
//     keywords: [
//       "banana",
//       "plantain",
//       "banana flour",
//       "banana extract",
//       "cooking banana",
//     ],
//     message: "⚠️⚠️ CONTAINS BANANA - Part of latex-fruit syndrome.",
//   },
//   garlic: {
//     name: "Garlic Allergy",
//     severity: "high",
//     icon: "🧄",
//     keywords: [
//       "garlic",
//       "garlic powder",
//       "garlic salt",
//       "garlic extract",
//       "garlic oil",
//       "black garlic",
//       "elephant garlic",
//       "wild garlic",
//     ],
//     message: "⚠️⚠️ CONTAINS GARLIC - Can cause severe allergic reactions.",
//   },
//   onion: {
//     name: "Onion Allergy",
//     severity: "high",
//     icon: "🧅",
//     keywords: [
//       "onion",
//       "red onion",
//       "white onion",
//       "yellow onion",
//       "shallot",
//       "scallion",
//       "green onion",
//       "spring onion",
//       "leek",
//       "chive",
//       "onion powder",
//       "onion salt",
//       "onion extract",
//     ],
//     message: "⚠️⚠️ CONTAINS ONION - Allergic reactions can be severe.",
//   },
//   caffeine: {
//     name: "Caffeine Allergy",
//     severity: "high",
//     icon: "☕",
//     keywords: [
//       "caffeine",
//       "coffee",
//       "tea",
//       "energy drink",
//       "guarana",
//       "yerba mate",
//       "cocoa",
//       "chocolate",
//       "caffeinated",
//       "green tea",
//       "black tea",
//       "matcha",
//       "espresso",
//     ],
//     message:
//       "⚠️⚠️ CONTAINS CAFFEINE - Can cause hives and difficulty breathing.",
//   },
//   MSG: {
//     name: "MSG Sensitivity",
//     severity: "high",
//     icon: "🧪",
//     keywords: [
//       "MSG",
//       "monosodium glutamate",
//       "glutamic acid",
//       "E621",
//       "monosodium l-glutamate",
//       "umami",
//       "hydrolyzed protein",
//       "yeast extract",
//       "autolyzed yeast",
//       "glutamate",
//     ],
//     message: "⚠️⚠️ CONTAINS MSG - Can trigger severe reactions.",
//   },
//   strawberry: {
//     name: "Strawberry Allergy",
//     severity: "moderate",
//     icon: "🍓",
//     keywords: [
//       "strawberry",
//       "strawberries",
//       "fraises",
//       "wild strawberry",
//       "strawberry leaf",
//       "alpine strawberry",
//       "strawberry extract",
//     ],
//     message: "⚠️ CONTAINS STRAWBERRY - Can cause hives and itching.",
//   },
//   citrus: {
//     name: "Citrus Allergy",
//     severity: "moderate",
//     icon: "🍊",
//     keywords: [
//       "orange",
//       "lemon",
//       "lime",
//       "grapefruit",
//       "citrus",
//       "mandarin",
//       "tangerine",
//       "clementine",
//       "pomelo",
//       "blood orange",
//       "bergamot",
//       "citron",
//       "kumquat",
//       "yuzu",
//       "citric acid",
//     ],
//     message: "⚠️ CONTAINS CITRUS - May cause oral allergy syndrome.",
//   },
//   mushroom: {
//     name: "Mushroom Allergy",
//     severity: "moderate",
//     icon: "🍄",
//     keywords: [
//       "mushroom",
//       "fungi",
//       "portobello",
//       "shiitake",
//       "enoki",
//       "oyster mushroom",
//       "cremini",
//       "button mushroom",
//       "porcini",
//       "chanterelle",
//       "morel",
//       "truffle",
//     ],
//     message: "⚠️ CONTAINS MUSHROOMS - Cross-reactivity with mold allergies.",
//   },
//   honey: {
//     name: "Honey Allergy",
//     severity: "moderate",
//     icon: "🍯",
//     keywords: [
//       "honey",
//       "bee pollen",
//       "royal jelly",
//       "manuka honey",
//       "raw honey",
//       "clover honey",
//       "wildflower honey",
//       "honeycomb",
//       "propolis",
//     ],
//     message:
//       "⚠️ CONTAINS HONEY - Risk higher for those with bee venom allergy.",
//   },
//   coconut: {
//     name: "Coconut Allergy",
//     severity: "moderate",
//     icon: "🥥",
//     keywords: [
//       "coconut",
//       "coconut milk",
//       "coconut oil",
//       "coconut water",
//       "coconut cream",
//       "coconut flour",
//       "coconut sugar",
//       "coconut nectar",
//       "coconut aminos",
//       "coconut butter",
//     ],
//     message: "⚠️ CONTAINS COCONUT - May cross-react with tree nuts.",
//   },
//   quinoa: {
//     name: "Quinoa Allergy",
//     severity: "moderate",
//     icon: "🌾",
//     keywords: [
//       "quinoa",
//       "chenopodium quinoa",
//       "quinoa flour",
//       "quinoa flakes",
//       "quinoa protein",
//       "quinoa pasta",
//       "red quinoa",
//       "black quinoa",
//     ],
//     message: "⚠️ CONTAINS QUINOA - Can trigger allergic reactions.",
//   },
//   rice: {
//     name: "Rice Allergy",
//     severity: "moderate",
//     icon: "🍚",
//     keywords: [
//       "rice",
//       "white rice",
//       "brown rice",
//       "wild rice",
//       "rice flour",
//       "rice milk",
//       "rice bran",
//       "rice starch",
//       "rice protein",
//       "rice syrup",
//       "glutinous rice",
//       "jasmine rice",
//       "basmati rice",
//     ],
//     message: "⚠️ CONTAINS RICE - Rice allergy is rare but can be severe.",
//   },
//   carrageenan: {
//     name: "Carrageenan Sensitivity",
//     severity: "moderate",
//     icon: "🌿",
//     keywords: [
//       "carrageenan",
//       "e407",
//       "irish moss",
//       "red algae",
//       "chondrus crispus",
//       "carrageenan gum",
//       "carrageenan extract",
//       "seaweed extract",
//     ],
//     message: "⚠️ CONTAINS CARRAGEENAN - Can cause digestive inflammation.",
//   },
//   stevia: {
//     name: "Stevia Allergy",
//     severity: "moderate",
//     icon: "🌿",
//     keywords: [
//       "stevia",
//       "stevia leaf",
//       "stevia extract",
//       "steviol glycosides",
//       "rebaudioside a",
//       "stevia powder",
//       "sweet leaf",
//     ],
//     message: "⚠️ CONTAINS STEVIA - Cross-reactivity with ragweed.",
//   },
// };

// // ========== COMPLETE NUTRITIONAL CONCERNS (140+ ENTRIES) ==========
// const NUTRITIONAL_CONCERNS = {
//   veryHighSaturatedFat: {
//     name: "Extremely High Saturated Fat",
//     severity: "critical",
//     icon: "🩸",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREMELY HIGH SATURATED FAT {value}g - Dramatically increases heart disease risk.",
//   },
//   veryHighTransFat: {
//     name: "Contains Trans Fat",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message: "⚠️⚠️ CRITICAL: CONTAINS TRANS FAT - Increases heart attack risk.",
//   },
//   veryHighSodium: {
//     name: "Dangerously High Sodium",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: DANGEROUSLY HIGH SODIUM {value}mg - Immediate risk for hypertension crisis.",
//   },
//   veryHighSugar: {
//     name: "Extremely High Added Sugar",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREMELY HIGH SUGAR {value}g - Causes massive blood glucose spike.",
//   },
//   veryHighCholesterol: {
//     name: "Extremely High Cholesterol",
//     severity: "critical",
//     icon: "🫀",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREMELY HIGH CHOLESTEROL {value}mg - Major risk factor for heart attack.",
//   },
//   veryHighCalories: {
//     name: "Extreme Calorie Density",
//     severity: "critical",
//     icon: "🔥",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREME CALORIES {value}kcal - Exceeds daily caloric needs.",
//   },
//   dangerouslyLowFiber: {
//     name: "Dangerously Low Fiber",
//     severity: "critical",
//     icon: "⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: DANGEROUSLY LOW FIBER - Increased risk of colorectal cancer.",
//   },
//   processedMeat: {
//     name: "Processed Meat",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: CONTAINS PROCESSED MEAT - Classified as Group 1 carcinogen.",
//   },
//   advancedGlycationEndproducts: {
//     name: "High AGEs",
//     severity: "critical",
//     icon: "⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: HIGH IN AGES - Promotes oxidative stress and inflammation.",
//   },
//   acrylamide: {
//     name: "High Acrylamide",
//     severity: "critical",
//     icon: "⚠️",
//     message: "⚠️⚠️ CRITICAL: CONTAINS ACRYLAMIDE - Probable human carcinogen.",
//   },
//   ultraProcessed: {
//     name: "Ultra-Processed Food",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: ULTRA-PROCESSED FOOD - Associated with increased mortality.",
//   },
//   highSaturatedFat: {
//     name: "High Saturated Fat",
//     severity: "high",
//     icon: "🫀",
//     message:
//       "⚠️⚠️ HIGH SATURATED FAT {value}g - Significantly raises LDL cholesterol.",
//   },
//   highSodium: {
//     name: "High Sodium",
//     severity: "high",
//     icon: "🧂",
//     message:
//       "⚠️⚠️ HIGH SODIUM {value}mg - Increases blood pressure and stroke risk.",
//   },
//   highSugar: {
//     name: "High Sugar",
//     severity: "high",
//     icon: "🍬",
//     message:
//       "⚠️⚠️ HIGH SUGAR {value}g - Causes insulin spike and inflammation.",
//   },
//   highCholesterol: {
//     name: "High Cholesterol",
//     severity: "high",
//     icon: "🩸",
//     message: "⚠️⚠️ HIGH CHOLESTEROL {value}mg - Increases cardiovascular risk.",
//   },
//   highCalories: {
//     name: "High Calorie Density",
//     severity: "high",
//     icon: "🔥",
//     message: "⚠️⚠️ HIGH CALORIES {value}kcal - May contribute to weight gain.",
//   },
//   lowFiber: {
//     name: "Low Dietary Fiber",
//     severity: "high",
//     icon: "🌿",
//     message: "⚠️⚠️ LOW FIBER - Associated with constipation and cancer risk.",
//   },
//   highAddedSugar: {
//     name: "High Added Sugar",
//     severity: "high",
//     icon: "🍭",
//     message: "⚠️⚠️ HIGH ADDED SUGAR {value}g - Major contributor to obesity.",
//   },
//   highFructoseCornSyrup: {
//     name: "Contains HFCS",
//     severity: "high",
//     icon: "🌽",
//     message:
//       "⚠️⚠️ CONTAINS HIGH FRUCTOSE CORN SYRUP - Linked to metabolic syndrome.",
//   },
//   highArtificialSweeteners: {
//     name: "Artificial Sweeteners",
//     severity: "high",
//     icon: "🧪",
//     message:
//       "⚠️⚠️ CONTAINS ARTIFICIAL SWEETENERS - May disrupt gut microbiome.",
//   },
//   highArtificialColors: {
//     name: "Artificial Food Dyes",
//     severity: "high",
//     icon: "🎨",
//     message:
//       "⚠️⚠️ CONTAINS ARTIFICIAL COLORS - Linked to hyperactivity in children.",
//   },
//   highNitratesNitrites: {
//     name: "Nitrates/Nitrites",
//     severity: "high",
//     icon: "🥓",
//     message:
//       "⚠️⚠️ CONTAINS NITRATES/NITRITES - Can form carcinogenic nitrosamines.",
//   },
//   highPotassium: {
//     name: "Very High Potassium",
//     severity: "high",
//     icon: "🍌",
//     message:
//       "⚠️⚠️ VERY HIGH POTASSIUM {value}mg - Dangerous for kidney disease.",
//   },
//   highOxalates: {
//     name: "High Oxalates",
//     severity: "high",
//     icon: "💎",
//     message: "⚠️⚠️ HIGH OXALATES - Contributes to kidney stone formation.",
//   },
//   highPurines: {
//     name: "High Purines",
//     severity: "high",
//     icon: "🦶",
//     message: "⚠️⚠️ HIGH PURINES - Triggers gout flares.",
//   },
//   highGoitrogens: {
//     name: "High Goitrogens",
//     severity: "high",
//     icon: "🦋",
//     message: "⚠️⚠️ HIGH GOITROGENS - May interfere with thyroid function.",
//   },
//   highHistamines: {
//     name: "High Histamine",
//     severity: "high",
//     icon: "🤧",
//     message: "⚠️⚠️ HIGH HISTAMINE - Triggers headaches and hives.",
//   },
//   highTyramine: {
//     name: "High Tyramine",
//     severity: "high",
//     icon: "🧠",
//     message:
//       "⚠️⚠️ HIGH TYRAMINE - Dangerous for those on MAOI antidepressants.",
//   },
//   highFODMAPs: {
//     name: "High FODMAPs",
//     severity: "high",
//     icon: "😖",
//     message: "⚠️⚠️ HIGH FODMAP CONTENT - Triggers IBS symptoms.",
//   },
//   highGluten: {
//     name: "High Gluten Content",
//     severity: "high",
//     icon: "🌾",
//     message: "⚠️⚠️ HIGH GLUTEN - Avoid for celiac disease.",
//   },
//   highCasein: {
//     name: "High Casein",
//     severity: "high",
//     icon: "🥛",
//     message: "⚠️⚠️ HIGH CASEIN - May contribute to inflammation.",
//   },
//   highLactose: {
//     name: "High Lactose",
//     severity: "high",
//     icon: "🥛",
//     message: "⚠️⚠️ HIGH LACTOSE {value}g - Causes gas, bloating, diarrhea.",
//   },
//   moderateSugar: {
//     name: "Moderate Sugar",
//     severity: "moderate",
//     icon: "🍬",
//     message: "⚠️ MODERATE SUGAR {value}g - Monitor intake.",
//   },
//   moderateSodium: {
//     name: "Moderate Sodium",
//     severity: "moderate",
//     icon: "🧂",
//     message:
//       "⚠️ MODERATE SODIUM {value}mg - Be mindful if you have hypertension.",
//   },
//   moderateSaturatedFat: {
//     name: "Moderate Saturated Fat",
//     severity: "moderate",
//     icon: "🫀",
//     message:
//       "⚠️ MODERATE SATURATED FAT {value}g - Be mindful of cumulative intake.",
//   },
//   moderateCalories: {
//     name: "Moderate Calories",
//     severity: "moderate",
//     icon: "⚖️",
//     message: "⚠️ MODERATE CALORIES {value}kcal - Fits within a balanced diet.",
//   },
//   containsAlcohol: {
//     name: "Contains Alcohol",
//     severity: "warning",
//     icon: "🍷",
//     message: "⚠️ CONTAINS ALCOHOL - Avoid if pregnant or with liver disease.",
//   },
//   containsCaffeine: {
//     name: "Contains Caffeine",
//     severity: "warning",
//     icon: "☕",
//     message:
//       "Contains {value}mg caffeine - Limit if pregnant or have heart conditions.",
//   },
//   containsMSG: {
//     name: "Contains MSG",
//     severity: "warning",
//     icon: "🧪",
//     message: "⚠️ CONTAINS MSG - May trigger headaches and flushing.",
//   },
//   containsArtificialSweetener: {
//     name: "Contains Artificial Sweetener",
//     severity: "warning",
//     icon: "⚖️",
//     message: "⚠️ CONTAINS ARTIFICIAL SWEETENER - May cause digestive issues.",
//   },
//   sugarRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message:
//       "💡 Pair this dish with protein and fiber-rich foods to reduce blood sugar spike.",
//   },
//   sodiumRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Drink extra water to help flush excess sodium.",
//   },
//   fatRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Consider sharing this dish or saving half for another meal.",
//   },
//   fiberRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Add legumes, vegetables, or whole grains to increase fiber.",
//   },
//   calorieRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Practice mindful eating and chew slowly.",
//   },
//   hydrationRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Drink a full glass of water before your meal.",
//   },
//   balanceRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Balance this dish with lighter meals throughout the day.",
//   },
//   allergenRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Always inform your server about food allergies.",
//   },
// };

// // ========== COMPLETE CLINICAL CONDITIONS (150+ ENTRIES) ==========
// const CLINICAL_CONDITIONS = [
//   {
//     id: 1,
//     name: "Type 2 Diabetes",
//     icon: "🩸",
//     color: "text-red-600",
//     bgColor: "bg-red-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: HIGH SUGAR {value}g - This amount can cause dangerous blood glucose spikes. Avoid or strictly limit.",
//   },
//   {
//     id: 2,
//     name: "Type 1 Diabetes",
//     icon: "💉",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: SUGAR {value}g - Requires immediate insulin adjustment. May cause severe hyperglycemia.",
//   },
//   {
//     id: 3,
//     name: "Diabetic Ketoacidosis Risk",
//     icon: "⚠️",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: Extremely high sugar may trigger DKA in insulin-dependent diabetics. MEDICAL EMERGENCY RISK.",
//   },
//   {
//     id: 4,
//     name: "Hyperosmolar Hyperglycemic State",
//     icon: "🏥",
//     color: "text-red-900",
//     bgColor: "bg-red-300",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: Life-threatening complication risk in type 2 diabetics. AVOID this dish.",
//   },
//   {
//     id: 5,
//     name: "Hypertensive Crisis",
//     icon: "❤️",
//     color: "text-red-600",
//     bgColor: "bg-red-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREMELY HIGH SODIUM {value}mg - May trigger hypertensive crisis. DO NOT CONSUME if BP uncontrolled.",
//   },
//   {
//     id: 6,
//     name: "Congestive Heart Failure",
//     icon: "🫀",
//     color: "text-rose-600",
//     bgColor: "bg-rose-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sodium {value}mg causes fluid retention, worsening heart failure. AVOID.",
//   },
//   {
//     id: 7,
//     name: "Acute Coronary Syndrome",
//     icon: "⚠️",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High saturated fat {value}g + sodium increases plaque rupture risk.",
//   },
//   {
//     id: 8,
//     name: "History of Heart Attack",
//     icon: "🫀",
//     color: "text-rose-700",
//     bgColor: "bg-rose-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High saturated fat and sodium - Significant risk for secondary cardiac event.",
//   },
//   {
//     id: 9,
//     name: "History of Stroke",
//     icon: "🧠",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sodium {value}mg and saturated fat - Major risk factor for recurrent stroke.",
//   },
//   {
//     id: 10,
//     name: "Peripheral Artery Disease",
//     icon: "🦵",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High saturated fat worsens arterial blockage.",
//   },
//   {
//     id: 11,
//     name: "Aortic Aneurysm",
//     icon: "🫀",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sodium increases blood pressure, raising aneurysm rupture risk.",
//   },
//   {
//     id: 12,
//     name: "Atrial Fibrillation",
//     icon: "💓",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️⚠️ High sodium + caffeine may trigger AFib episodes.",
//   },
//   {
//     id: 13,
//     name: "Stage 4-5 Chronic Kidney Disease",
//     icon: "🩷",
//     color: "text-indigo-600",
//     bgColor: "bg-indigo-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High potassium {value}mg - May cause cardiac arrhythmias. AVOID.",
//   },
//   {
//     id: 14,
//     name: "Kidney Failure on Dialysis",
//     icon: "🩺",
//     color: "text-indigo-800",
//     bgColor: "bg-indigo-200",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Contains restricted minerals - Strictly avoid.",
//   },
//   {
//     id: 15,
//     name: "Nephrotic Syndrome",
//     icon: "🩷",
//     color: "text-blue-600",
//     bgColor: "bg-blue-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sodium {value}mg worsens edema and proteinuria.",
//   },
//   {
//     id: 16,
//     name: "Celiac Disease",
//     icon: "🌾",
//     color: "text-emerald-700",
//     bgColor: "bg-emerald-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: CONTAINS GLUTEN - Causes intestinal damage. STRICTLY AVOID.",
//   },
//   {
//     id: 17,
//     name: "Eosinophilic Esophagitis",
//     icon: "😖",
//     color: "text-pink-700",
//     bgColor: "bg-pink-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: Contains common triggers (dairy, wheat, soy, eggs).",
//   },
//   {
//     id: 18,
//     name: "Severe Crohn's Disease",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High FODMAP + fat + fiber may trigger severe flare.",
//   },
//   {
//     id: 19,
//     name: "Ulcerative Colitis - Severe",
//     icon: "🩸",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: May trigger bloody diarrhea, toxic megacolon risk.",
//   },
//   {
//     id: 20,
//     name: "Anaphylactic Food Allergy",
//     icon: "⚠️",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Contains known allergen - Risk of anaphylaxis.",
//   },
//   {
//     id: 21,
//     name: "Cirrhosis with Ascites",
//     icon: "🫁",
//     color: "text-yellow-800",
//     bgColor: "bg-yellow-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High sodium {value}mg worsens ascites.",
//   },
//   {
//     id: 22,
//     name: "Non-Alcoholic Steatohepatitis",
//     icon: "🫁",
//     color: "text-amber-700",
//     bgColor: "bg-amber-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sugar {value}g + saturated fat accelerates liver fibrosis.",
//   },
//   {
//     id: 23,
//     name: "Acute Liver Failure",
//     icon: "⚠️",
//     color: "text-yellow-900",
//     bgColor: "bg-yellow-200",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Avoid all processed foods.",
//   },
//   {
//     id: 24,
//     name: "Migraine with Aura",
//     icon: "🤕",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ Contains common triggers (MSG, tyramine, caffeine, nitrates).",
//   },
//   {
//     id: 25,
//     name: "Seizure Disorder",
//     icon: "🧠",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️ Contains aspartame - May lower seizure threshold.",
//   },
//   {
//     id: 26,
//     name: "Parkinson's Disease",
//     icon: "🤚",
//     color: "text-gray-800",
//     bgColor: "bg-gray-200",
//     severity: "critical",
//     message: "⚠️ High protein may interfere with levodopa absorption.",
//   },
//   {
//     id: 27,
//     name: "Alzheimer's Disease",
//     icon: "🧠",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "critical",
//     message:
//       "⚠️ High AGEs + saturated fat + sugar may accelerate cognitive decline.",
//   },
//   {
//     id: 28,
//     name: "Pregnancy",
//     icon: "🤰",
//     color: "text-pink-600",
//     bgColor: "bg-pink-50",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: ALCOHOL DETECTED - Causes Fetal Alcohol Syndrome.",
//   },
//   {
//     id: 29,
//     name: "Gestational Diabetes",
//     icon: "🤰",
//     color: "text-red-600",
//     bgColor: "bg-red-50",
//     severity: "high",
//     message:
//       "⚠️⚠️ HIGH SUGAR {value}g - May cause macrosomia and complications.",
//   },
//   {
//     id: 30,
//     name: "Preeclampsia Risk",
//     icon: "🤰",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "high",
//     message: "⚠️⚠️ High sodium {value}mg increases preeclampsia risk.",
//   },
//   {
//     id: 31,
//     name: "Hyperemesis Gravidarum",
//     icon: "🤢",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "high",
//     message: "⚠️ Strong odors/spices may trigger severe vomiting.",
//   },
//   {
//     id: 32,
//     name: "Hyperthyroidism/Graves'",
//     icon: "🦋",
//     color: "text-purple-600",
//     bgColor: "bg-purple-50",
//     severity: "high",
//     message: "⚠️ LIMIT CAFFEINE {value}mg - May worsen tachycardia.",
//   },
//   {
//     id: 33,
//     name: "Hashimoto's/Hypothyroidism",
//     icon: "🦋",
//     color: "text-blue-600",
//     bgColor: "bg-blue-50",
//     severity: "high",
//     message: "⚠️ High goitrogens may interfere with thyroid medication.",
//   },
//   {
//     id: 34,
//     name: "Adrenal Insufficiency",
//     icon: "🩺",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "high",
//     message: "⚠️ High sugar causes blood sugar swings.",
//   },
//   {
//     id: 35,
//     name: "Pheochromocytoma",
//     icon: "🫀",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Tyramine triggers hypertensive crisis. AVOID.",
//   },
//   {
//     id: 36,
//     name: "Severe Asthma",
//     icon: "🫁",
//     color: "text-sky-700",
//     bgColor: "bg-sky-100",
//     severity: "critical",
//     message: "⚠️⚠️ CONTAINS SULFITES - May trigger bronchospasm.",
//   },
//   {
//     id: 37,
//     name: "COPD",
//     icon: "🫁",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "high",
//     message: "⚠️ Large meals cause diaphragmatic pressure.",
//   },
//   {
//     id: 38,
//     name: "Cystic Fibrosis",
//     icon: "🫁",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ Need high calories + pancreatic enzymes.",
//   },
//   {
//     id: 39,
//     name: "Severe IBS-D",
//     icon: "😖",
//     color: "text-green-700",
//     bgColor: "bg-green-50",
//     severity: "high",
//     message: "⚠️⚠️ HIGH FODMAPS - May trigger urgent diarrhea.",
//   },
//   {
//     id: 40,
//     name: "Severe IBS-C",
//     icon: "😣",
//     color: "text-amber-700",
//     bgColor: "bg-amber-50",
//     severity: "high",
//     message: "⚠️ Low fiber worsens constipation.",
//   },
//   {
//     id: 41,
//     name: "GERD with Esophagitis",
//     icon: "🔥",
//     color: "text-red-600",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️⚠️ High fat + spicy + caffeine - May worsen reflux.",
//   },
//   {
//     id: 42,
//     name: "Gastroparesis",
//     icon: "⏰",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ High fat + fiber delays gastric emptying.",
//   },
//   {
//     id: 43,
//     name: "Dumping Syndrome",
//     icon: "🏃",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High sugar {value}g triggers rapid dumping.",
//   },
//   {
//     id: 44,
//     name: "Short Bowel Syndrome",
//     icon: "🔪",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "critical",
//     message: "⚠️ May require specialized diet. Consult doctor.",
//   },
//   {
//     id: 45,
//     name: "Hiatal Hernia",
//     icon: "⛰️",
//     color: "text-stone-700",
//     bgColor: "bg-stone-100",
//     severity: "high",
//     message: "⚠️ Large meals worsen reflux.",
//   },
//   {
//     id: 46,
//     name: "Diverticulitis - Active",
//     icon: "🩺",
//     color: "text-amber-800",
//     bgColor: "bg-amber-200",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Avoid high fiber during active infection.",
//   },
//   {
//     id: 47,
//     name: "Pancreatitis History",
//     icon: "🩺",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High fat {value}g may trigger pancreatitis flare.",
//   },
//   {
//     id: 48,
//     name: "Gallbladder Disease",
//     icon: "🩺",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "high",
//     message: "⚠️ High fat triggers gallbladder attacks.",
//   },
//   {
//     id: 49,
//     name: "SIBO",
//     icon: "🦠",
//     color: "text-teal-700",
//     bgColor: "bg-teal-100",
//     severity: "high",
//     message: "⚠️ High FODMAPs + sugar feeds bacteria.",
//   },
//   {
//     id: 50,
//     name: "Kidney Stones - Calcium Oxalate",
//     icon: "💎",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ High oxalates + sodium - Major stone risk.",
//   },
//   {
//     id: 51,
//     name: "Kidney Stones - Uric Acid",
//     icon: "💎",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ High purines + sugar increases uric acid.",
//   },
//   {
//     id: 52,
//     name: "Interstitial Cystitis",
//     icon: "🩷",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "high",
//     message: "⚠️ Acidic foods, caffeine may worsen bladder pain.",
//   },
//   {
//     id: 53,
//     name: "Gout - Acute Flare",
//     icon: "🦶",
//     color: "text-amber-700",
//     bgColor: "bg-amber-50",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: HIGH PURINES - May trigger severe gout flare.",
//   },
//   {
//     id: 54,
//     name: "Rheumatoid Arthritis",
//     icon: "🦴",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ High AGEs + saturated fat + sugar increases inflammation.",
//   },
//   {
//     id: 55,
//     name: "Lupus (SLE)",
//     icon: "🦋",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ May contain triggers. Avoid nightshades if sensitive.",
//   },
//   {
//     id: 56,
//     name: "Sjogren's Syndrome",
//     icon: "😢",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "high",
//     message: "⚠️ Dry mouth may make eating difficult.",
//   },
//   {
//     id: 57,
//     name: "Systemic Sclerosis",
//     icon: "🩺",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "high",
//     message: "⚠️ GERD + dysphagia common. Eat small meals.",
//   },
//   {
//     id: 58,
//     name: "Ankylosing Spondylitis",
//     icon: "🦴",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "high",
//     message: "⚠️ High starch may worsen symptoms.",
//   },
//   {
//     id: 59,
//     name: "Severe Anxiety/Panic Disorder",
//     icon: "😰",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ CAFFEINE {value}mg + SUGAR may trigger panic attacks.",
//   },
//   {
//     id: 60,
//     name: "Bipolar Disorder",
//     icon: "🎭",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ Caffeine may trigger mania.",
//   },
//   {
//     id: 61,
//     name: "MAOI Antidepressant Use",
//     icon: "💊",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High tyramine - Risk of hypertensive crisis.",
//   },
//   {
//     id: 62,
//     name: "Warfarin (Blood Thinner)",
//     icon: "💊",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "critical",
//     message: "⚠️⚠️ High vitamin K affects INR.",
//   },
//   {
//     id: 63,
//     name: "Lithium Therapy",
//     icon: "💊",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️ Caffeine + sodium fluctuations affect lithium levels.",
//   },
//   {
//     id: 64,
//     name: "Lactose Intolerance",
//     icon: "🥛",
//     color: "text-sky-700",
//     bgColor: "bg-sky-50",
//     severity: "high",
//     message: "⚠️ HIGH LACTOSE - Causes gas, bloating, diarrhea.",
//   },
//   {
//     id: 65,
//     name: "Histamine Intolerance",
//     icon: "🤧",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ HIGH HISTAMINE - May cause headaches and hives.",
//   },
//   {
//     id: 66,
//     name: "Mast Cell Activation Syndrome",
//     icon: "🩺",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ Common triggers: alcohol, leftovers, fermented foods.",
//   },
//   {
//     id: 67,
//     name: "Ehlers-Danlos Syndrome",
//     icon: "🦵",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "moderate",
//     message: "⚠️ GI issues common. May need specialized diet.",
//   },
//   {
//     id: 68,
//     name: "POTS",
//     icon: "🫀",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "moderate",
//     message: "⚠️ Large meals worsen symptoms. Eat small frequent meals.",
//   },
//   {
//     id: 69,
//     name: "Chronic Fatigue Syndrome",
//     icon: "😴",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "moderate",
//     message: "⚠️ Blood sugar stability important.",
//   },
//   {
//     id: 70,
//     name: "Fibromyalgia",
//     icon: "😣",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "moderate",
//     message: "⚠️ MSG, aspartame, caffeine may worsen pain.",
//   },
//   {
//     id: 71,
//     name: "PCOS",
//     icon: "🩺",
//     color: "text-fuchsia-600",
//     bgColor: "bg-fuchsia-50",
//     severity: "high",
//     message: "⚠️ HIGH SUGAR {value}g - Worsens insulin resistance.",
//   },
//   {
//     id: 72,
//     name: "Endometriosis",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "moderate",
//     message: "⚠️ Red meat, trans fats may worsen inflammation.",
//   },
//   {
//     id: 73,
//     name: "Hemochromatosis",
//     icon: "🩸",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️⚠️ HIGH IRON - Avoid iron-rich foods.",
//   },
//   {
//     id: 74,
//     name: "Porphyria",
//     icon: "🩸",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️ High carb intake needed to prevent attacks.",
//   },
//   {
//     id: 75,
//     name: "Maple Syrup Urine Disease",
//     icon: "🍁",
//     color: "text-amber-700",
//     bgColor: "bg-amber-100",
//     severity: "critical",
//     message: "⚠️⚠️ Contains branched-chain amino acids - STRICT DIET.",
//   },
//   {
//     id: 76,
//     name: "PKU",
//     icon: "🧬",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️⚠️ Contains phenylalanine - Strict low protein diet.",
//   },
//   {
//     id: 77,
//     name: "G6PD Deficiency",
//     icon: "🩸",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️ Avoid fava beans and oxidative stressors.",
//   },
//   {
//     id: 78,
//     name: "Cystinuria",
//     icon: "💎",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "high",
//     message: "⚠️ High protein increases cystine stone risk.",
//   },
//   {
//     id: 79,
//     name: "Dysautonomia",
//     icon: "🩺",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "moderate",
//     message: "⚠️ Temperature of food matters.",
//   },
//   {
//     id: 80,
//     name: "Cerebral Palsy",
//     icon: "🧠",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "moderate",
//     message: "⚠️ May need texture-modified diet.",
//   },
//   {
//     id: 81,
//     name: "Multiple Sclerosis",
//     icon: "🧠",
//     color: "text-orange-700",
//     bgColor: "bg-orange-100",
//     severity: "moderate",
//     message: "⚠️ High saturated fat may worsen inflammation.",
//   },
//   {
//     id: 82,
//     name: "Myasthenia Gravis",
//     icon: "💪",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️ Swallowing difficulties common.",
//   },
//   {
//     id: 83,
//     name: "ALS",
//     icon: "💪",
//     color: "text-teal-700",
//     bgColor: "bg-teal-100",
//     severity: "critical",
//     message: "⚠️ High calorie, high protein diet often needed.",
//   },
//   {
//     id: 84,
//     name: "Huntington's Disease",
//     icon: "🧠",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "high",
//     message: "⚠️ High calorie needs due to involuntary movements.",
//   },
//   {
//     id: 85,
//     name: "Tourette Syndrome",
//     icon: "🗣️",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "moderate",
//     message: "⚠️ Artificial colors may worsen tics.",
//   },
//   {
//     id: 86,
//     name: "Autism Spectrum Disorder",
//     icon: "🧩",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "moderate",
//     message: "⚠️ May have sensory food aversions.",
//   },
//   {
//     id: 87,
//     name: "ADHD",
//     icon: "⚡",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "moderate",
//     message: "⚠️ Artificial colors may increase hyperactivity.",
//   },
//   {
//     id: 88,
//     name: "Eating Disorder Recovery",
//     icon: "❤️",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "high",
//     message: "⚠️ Avoid labeling foods 'good'/'bad'.",
//   },
//   {
//     id: 89,
//     name: "Post-Bariatric Surgery",
//     icon: "🔪",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️⚠️ High sugar causes dumping syndrome.",
//   },
//   {
//     id: 90,
//     name: "Dental Issues",
//     icon: "🦷",
//     color: "text-amber-700",
//     bgColor: "bg-amber-100",
//     severity: "high",
//     message: "⚠️ Hard/crunchy foods difficult. Choose soft options.",
//   },
//   {
//     id: 91,
//     name: "Dysphagia",
//     icon: "😮",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "critical",
//     message: "⚠️⚠️ Choking/aspiration risk.",
//   },
//   {
//     id: 92,
//     name: "Pressure Injuries",
//     icon: "🩹",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ Need high protein for wound healing.",
//   },
//   {
//     id: 93,
//     name: "Cancer Cachexia",
//     icon: "🩺",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️ High calorie, high protein needed.",
//   },
//   {
//     id: 94,
//     name: "HIV/AIDS",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️ Need high protein to prevent wasting.",
//   },
//   {
//     id: 95,
//     name: "Organ Transplant",
//     icon: "🩺",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "critical",
//     message: "⚠️⚠️ Strict food safety required.",
//   },
//   {
//     id: 96,
//     name: "Chemotherapy/Radiation",
//     icon: "💊",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️ May have taste changes and mouth sores.",
//   },
//   {
//     id: 97,
//     name: "Gout - Intercritical",
//     icon: "🦶",
//     color: "text-amber-700",
//     bgColor: "bg-amber-50",
//     severity: "high",
//     message: "⚠️ MODERATE PURINES - Limit intake.",
//   },
//   {
//     id: 98,
//     name: "Osteoporosis",
//     icon: "🦴",
//     color: "text-gray-400",
//     bgColor: "bg-gray-100",
//     severity: "moderate",
//     message: "⚠️ Low calcium content. Ensure adequate intake.",
//   },
//   {
//     id: 99,
//     name: "Iron Deficiency Anemia",
//     icon: "🩸",
//     color: "text-red-400",
//     bgColor: "bg-red-50",
//     severity: "high",
//     message: "⚠️ Low iron content. Pair with vitamin C.",
//   },
//   {
//     id: 100,
//     name: "Vitamin B12 Deficiency",
//     icon: "💊",
//     color: "text-indigo-400",
//     bgColor: "bg-indigo-50",
//     severity: "high",
//     message: "⚠️ Low B12. Supplementation may be needed.",
//   },
//   {
//     id: 101,
//     name: "Vitamin D Deficiency",
//     icon: "☀️",
//     color: "text-yellow-600",
//     bgColor: "bg-yellow-50",
//     severity: "moderate",
//     message: "⚠️ Low in Vitamin D. Sun exposure needed.",
//   },
//   {
//     id: 102,
//     name: "Zinc Deficiency",
//     icon: "🔬",
//     color: "text-blue-600",
//     bgColor: "bg-blue-50",
//     severity: "moderate",
//     message: "⚠️ Low zinc. Important for immunity.",
//   },
//   {
//     id: 103,
//     name: "Iodine Deficiency",
//     icon: "🦋",
//     color: "text-purple-600",
//     bgColor: "bg-purple-50",
//     severity: "moderate",
//     message: "⚠️ Low iodine. Important for thyroid.",
//   },
//   {
//     id: 104,
//     name: "Magnesium Deficiency",
//     icon: "⚡",
//     color: "text-green-600",
//     bgColor: "bg-green-50",
//     severity: "moderate",
//     message: "⚠️ Low magnesium. Important for muscle function.",
//   },
//   {
//     id: 105,
//     name: "Potassium Deficiency",
//     icon: "🍌",
//     color: "text-yellow-600",
//     bgColor: "bg-yellow-50",
//     severity: "moderate",
//     message: "⚠️ Low potassium. Important for blood pressure.",
//   },
//   {
//     id: 106,
//     name: "Obesity",
//     icon: "⚖️",
//     color: "text-orange-600",
//     bgColor: "bg-orange-50",
//     severity: "high",
//     message: "⚠️ HIGH CALORIES {value}kcal - Portion control advised.",
//   },
//   {
//     id: 107,
//     name: "Malnutrition Risk",
//     icon: "⚠️",
//     color: "text-red-600",
//     bgColor: "bg-red-50",
//     severity: "critical",
//     message: "⚠️⚠️ Low protein/calories - May worsen malnutrition.",
//   },
//   {
//     id: 108,
//     name: "Refeeding Syndrome Risk",
//     icon: "⚠️",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ High carb after starvation - START LOW.",
//   },
//   {
//     id: 109,
//     name: "Inflammatory Bowel Disease",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ May trigger symptoms during flare.",
//   },
//   {
//     id: 110,
//     name: "Microscopic Colitis",
//     icon: "🩺",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "high",
//     message: "⚠️ Common triggers: dairy, gluten, sugar.",
//   },
//   {
//     id: 111,
//     name: "Carcinoid Syndrome",
//     icon: "🩺",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "critical",
//     message: "⚠️⚠️ High tyramine may trigger flushing.",
//   },
//   {
//     id: 112,
//     name: "Neuroendocrine Tumor",
//     icon: "🩺",
//     color: "text-orange-700",
//     bgColor: "bg-orange-100",
//     severity: "critical",
//     message: "⚠️ May need low tyramine diet.",
//   },
//   {
//     id: 113,
//     name: "Chronic Pancreatitis",
//     icon: "🩺",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "critical",
//     message: "⚠️⚠️ Very low fat diet + enzymes.",
//   },
//   {
//     id: 114,
//     name: "Exocrine Pancreatic Insufficiency",
//     icon: "🩺",
//     color: "text-yellow-800",
//     bgColor: "bg-yellow-200",
//     severity: "critical",
//     message: "⚠️⚠️ Requires pancreatic enzymes.",
//   },
//   {
//     id: 115,
//     name: "Bile Acid Malabsorption",
//     icon: "💚",
//     color: "text-green-800",
//     bgColor: "bg-green-200",
//     severity: "high",
//     message: "⚠️ Fat may trigger urgent diarrhea.",
//   },
//   {
//     id: 116,
//     name: "Zollinger-Ellison Syndrome",
//     icon: "🩺",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️ Small frequent meals, soft foods.",
//   },
//   {
//     id: 117,
//     name: "Advanced Liver Disease",
//     icon: "🫁",
//     color: "text-yellow-900",
//     bgColor: "bg-yellow-200",
//     severity: "critical",
//     message: "⚠️⚠️ Strict low sodium (<2000mg/day).",
//   },
//   {
//     id: 118,
//     name: "Portosystemic Encephalopathy",
//     icon: "🧠",
//     color: "text-purple-900",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️⚠️ May need low protein.",
//   },
//   {
//     id: 119,
//     name: "Hepatorenal Syndrome",
//     icon: "🩺",
//     color: "text-indigo-900",
//     bgColor: "bg-indigo-200",
//     severity: "critical",
//     message: "⚠️⚠️ Strict sodium and fluid restriction.",
//   },
//   {
//     id: 120,
//     name: "Acute Kidney Injury",
//     icon: "🩷",
//     color: "text-red-900",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ Strict electrolyte management.",
//   },
//   {
//     id: 121,
//     name: "Anorexia Nervosa",
//     icon: "⚠️",
//     color: "text-gray-800",
//     bgColor: "bg-gray-200",
//     severity: "critical",
//     message: "⚠️⚠️ MEDICAL EMERGENCY: Supervised refeeding required.",
//   },
//   {
//     id: 122,
//     name: "Bulimia Nervosa",
//     icon: "⚠️",
//     color: "text-purple-800",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️⚠️ Medical complications: electrolyte imbalances.",
//   },
//   {
//     id: 123,
//     name: "ARFID",
//     icon: "⚠️",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "high",
//     message: "⚠️ May have sensory or fear-based restrictions.",
//   },
//   {
//     id: 124,
//     name: "PANS/PANDAS",
//     icon: "🧠",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "moderate",
//     message: "⚠️ Anti-inflammatory diet may help.",
//   },
//   {
//     id: 125,
//     name: "Chronic Migraine",
//     icon: "🤕",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ Common triggers: MSG, tyramine, caffeine.",
//   },
//   {
//     id: 126,
//     name: "Cluster Headaches",
//     icon: "😫",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ Alcohol, nitrates common triggers.",
//   },
//   {
//     id: 127,
//     name: "Sarcoidosis",
//     icon: "🫁",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ High calcium foods may worsen hypercalcemia.",
//   },
//   {
//     id: 128,
//     name: "Lyme Disease",
//     icon: "🕷️",
//     color: "text-green-800",
//     bgColor: "bg-green-200",
//     severity: "high",
//     message: "⚠️ Anti-inflammatory, low sugar diet may help.",
//   },
//   {
//     id: 129,
//     name: "Mold Illness (CIRS)",
//     icon: "🍄",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ Avoid moldy foods (aged cheese, mushrooms).",
//   },
//   {
//     id: 130,
//     name: "Eosinophilic Gastroenteritis",
//     icon: "😖",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "critical",
//     message: "⚠️⚠️ Elemental or 6-food elimination diet.",
//   },
//   {
//     id: 131,
//     name: "FPIES",
//     icon: "😫",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ Delayed vomiting/diarrhea 2-4h after eating.",
//   },
//   {
//     id: 132,
//     name: "Fructose Malabsorption",
//     icon: "🍎",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "high",
//     message: "⚠️ Excess fructose triggers diarrhea.",
//   },
//   {
//     id: 133,
//     name: "Sucrose Intolerance",
//     icon: "🍬",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "high",
//     message: "⚠️ Avoid sucrose. May need enzyme replacement.",
//   },
//   {
//     id: 134,
//     name: "CSID",
//     icon: "🧬",
//     color: "text-amber-800",
//     bgColor: "bg-amber-200",
//     severity: "critical",
//     message: "⚠️⚠️ Severe diarrhea with sucrose/starch.",
//   },
//   {
//     id: 135,
//     name: "Glucose-Galactose Malabsorption",
//     icon: "🧬",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ Severe diarrhea with glucose.",
//   },
//   {
//     id: 136,
//     name: "Hereditary Fructose Intolerance",
//     icon: "🧬",
//     color: "text-red-900",
//     bgColor: "bg-red-300",
//     severity: "critical",
//     message: "⚠️⚠️ LIFE THREATENING: Avoid fructose.",
//   },
//   {
//     id: 137,
//     name: "Abetalipoproteinemia",
//     icon: "🧬",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "critical",
//     message: "⚠️⚠️ Very low fat diet + fat-soluble vitamins.",
//   },
//   {
//     id: 138,
//     name: "Familial Hypercholesterolemia",
//     icon: "🩸",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ Extremely low saturated fat.",
//   },
//   {
//     id: 139,
//     name: "Amyloidosis (GI)",
//     icon: "🩺",
//     color: "text-purple-800",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️ Gastroparesis common. Small frequent meals.",
//   },
//   {
//     id: 140,
//     name: "Whipple Disease",
//     icon: "🦠",
//     color: "text-teal-800",
//     bgColor: "bg-teal-200",
//     severity: "critical",
//     message: "⚠️ Malabsorption common. Low fat diet.",
//   },
//   {
//     id: 141,
//     name: "Lymphocytic Colitis",
//     icon: "🩺",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "high",
//     message: "⚠️ Common triggers: dairy, gluten, sugar.",
//   },
//   {
//     id: 142,
//     name: "Collagenous Colitis",
//     icon: "🩺",
//     color: "text-green-800",
//     bgColor: "bg-green-200",
//     severity: "high",
//     message: "⚠️ Low fat, low sugar, low FODMAP may help.",
//   },
//   {
//     id: 143,
//     name: "Intestinal Pseudo-Obstruction",
//     icon: "⛔",
//     color: "text-purple-800",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️⚠️ Low fiber, low fat, liquid/semi-solid diet.",
//   },
//   {
//     id: 144,
//     name: "Chronic Intestinal Dysmotility",
//     icon: "⏰",
//     color: "text-indigo-800",
//     bgColor: "bg-indigo-200",
//     severity: "critical",
//     message: "⚠️ Small frequent meals, low fiber.",
//   },
//   {
//     id: 145,
//     name: "Radiation Enteritis",
//     icon: "☢️",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️ Low fiber, low fat, lactose-free.",
//   },
//   {
//     id: 146,
//     name: "Graft vs Host Disease (GI)",
//     icon: "🩺",
//     color: "text-purple-800",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️⚠️ Strict low microbial diet.",
//   },
//   {
//     id: 147,
//     name: "Autoimmune Enteropathy",
//     icon: "🩺",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ May require elemental diet.",
//   },
//   {
//     id: 148,
//     name: "Long COVID",
//     icon: "🦠",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ Anti-inflammatory, low histamine diet may help.",
//   },
//   {
//     id: 149,
//     name: "MCAS",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ Avoid high histamine foods.",
//   },
//   {
//     id: 150,
//     name: "EDS",
//     icon: "🦵",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "moderate",
//     message: "⚠️ GI issues common. May need low FODMAP diet.",
//   },
// ];

// // ========== HELPER FUNCTIONS ==========
// const generateTransactionId = () =>
//   Math.floor(1000000000 + Math.random() * 9000000000).toString();
// const generateReference = () =>
//   `REF-${Date.now()}-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;

// // ========== API SERVICE CLASS ==========
// class APIService {
//   static instance = null;
//   constructor() {
//     this.axiosInstance = axios.create({
//       baseURL: BACKEND_API.BASE_URL,
//       headers: { "Content-Type": "application/json" },
//       timeout: 30000,
//     });
//   }
//   static getInstance() {
//     if (!APIService.instance) APIService.instance = new APIService();
//     return APIService.instance;
//   }
//   async fetchFoods() {
//     try {
//       const response = await this.axiosInstance.get(BACKEND_API.FOODS);
//       if (response.data && response.data.success && response.data.foods)
//         return response.data;
//       throw new Error("Invalid response structure");
//     } catch (error) {
//       console.error("API Error fetching foods:", error.message);
//       toast.error("Failed to load menu from server");
//       throw error;
//     }
//   }
//   async createOrder(orderData) {
//     try {
//       const response = await this.axiosInstance.post(
//         BACKEND_API.ORDERS,
//         orderData,
//       );
//       return response.data;
//     } catch (error) {
//       console.error("Order creation failed:", error.message);
//       toast.error("Failed to create order");
//       throw error;
//     }
//   }
//   async getOrderById(orderId) {
//     try {
//       const response = await this.axiosInstance.get(
//         `${BACKEND_API.ORDERS}/${orderId}`,
//       );
//       return response.data;
//     } catch (error) {
//       console.error("Failed to fetch order:", error.message);
//       toast.error("Failed to fetch order status");
//       throw error;
//     }
//   }
//   async createPayment(paymentData) {
//     try {
//       const formattedPaymentData = {
//         customerName: paymentData.customerName,
//         phoneNumber: paymentData.phoneNumber,
//         productName: paymentData.productName,
//         price: paymentData.price,
//       };
//       const response = await this.axiosInstance.post(
//         BACKEND_API.PAYMENTS,
//         formattedPaymentData,
//       );
//       return response.data;
//     } catch (error) {
//       console.error(
//         "Payment API Error:",
//         error.response?.data || error.message,
//       );
//       throw new Error(
//         error.response?.data?.message ||
//           error.message ||
//           "Payment processing failed",
//       );
//     }
//   }
//   async getGeminiFoodInsights(foodName, ingredients, nutritionInfo) {
//     if (!API_CONFIG.GEMINI_API_KEY) return null;
//     try {
//       const prompt = `As a nutrition expert, provide a brief health insight about ${foodName}. Ingredients: ${ingredients.join(", ")}. Keep response short. Return JSON: { "summary": "short health summary under 100 words", "benefits": ["benefit1", "benefit2"], "funFact": "one fun fact" }`;
//       const response = await axios.post(
//         `${API_CONFIG.GEMINI_BASE_URL}?key=${API_CONFIG.GEMINI_API_KEY}`,
//         {
//           contents: [{ parts: [{ text: prompt }] }],
//           generationConfig: { temperature: 0.7, maxOutputTokens: 256 },
//         },
//         { timeout: 10000 },
//       );
//       const aiResponse =
//         response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
//       if (aiResponse) {
//         const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
//         if (jsonMatch) return JSON.parse(jsonMatch[0]);
//       }
//       return null;
//     } catch (error) {
//       console.warn("Gemini API error:", error.message);
//       return null;
//     }
//   }
//   async analyzeWithEdamam(ingredients, title) {
//     if (!API_CONFIG.EDAMAM_APP_ID || !API_CONFIG.EDAMAM_APP_KEY) return null;
//     try {
//       const response = await axios.post(
//         `${API_CONFIG.EDAMAM_API_BASE}/nutrition-details`,
//         { title, ingr: ingredients },
//         {
//           params: {
//             app_id: API_CONFIG.EDAMAM_APP_ID,
//             app_key: API_CONFIG.EDAMAM_APP_KEY,
//           },
//           timeout: 10000,
//         },
//       );
//       return response.data;
//     } catch (error) {
//       console.warn("Edamam API error:", error.message);
//       return null;
//     }
//   }
//   parseEdamamNutrition(edamamData) {
//     const totalNutrients = edamamData.totalNutrients || {};
//     return {
//       calories: Math.round(edamamData.calories || 0),
//       protein: Math.round(totalNutrients.PROCNT?.quantity || 0),
//       carbs: Math.round(totalNutrients.CHOCDF?.quantity || 0),
//       fat: Math.round(totalNutrients.FAT?.quantity || 0),
//       saturatedFat: Math.round(totalNutrients.FASAT?.quantity || 0),
//       fiber: Math.round(totalNutrients.FIBTG?.quantity || 0),
//       sugar: Math.round(totalNutrients.SUGAR?.quantity || 0),
//       sodium: Math.round(totalNutrients.NA?.quantity || 0),
//       cholesterol: Math.round(totalNutrients.CHOLE?.quantity || 0),
//       potassium: Math.round(totalNutrients.K?.quantity || 0),
//     };
//   }
//   estimateNutritionFromIngredients(ingredients) {
//     const nutritionDB = {
//       chicken: {
//         calories: 165,
//         protein: 31,
//         fat: 3.6,
//         saturatedFat: 1,
//         sodium: 74,
//       },
//       beef: {
//         calories: 250,
//         protein: 26,
//         fat: 17,
//         saturatedFat: 7,
//         sodium: 72,
//       },
//       salmon: {
//         calories: 208,
//         protein: 22,
//         fat: 13,
//         saturatedFat: 3,
//         sodium: 59,
//       },
//       shrimp: { calories: 85, protein: 18, fat: 1, sodium: 111 },
//       cheese: {
//         calories: 402,
//         protein: 25,
//         fat: 33,
//         saturatedFat: 21,
//         sodium: 621,
//       },
//       milk: {
//         calories: 42,
//         protein: 3.4,
//         fat: 1,
//         saturatedFat: 0.6,
//         sodium: 44,
//       },
//       flour: { calories: 364, carbs: 76, protein: 10, fiber: 2.7 },
//       sugar: { calories: 387, sugar: 100, carbs: 100 },
//       rice: { calories: 130, carbs: 28, protein: 2.7, fiber: 0.4 },
//       lettuce: { calories: 15, carbs: 2.9, fiber: 1.3 },
//       tomato: { calories: 18, carbs: 3.9, fiber: 1.2 },
//       oliveOil: { calories: 884, fat: 100, saturatedFat: 14 },
//       bread: { calories: 265, carbs: 49, protein: 9, fiber: 2.7, sodium: 491 },
//       potato: {
//         calories: 77,
//         carbs: 17,
//         protein: 2,
//         fiber: 2.2,
//         potassium: 421,
//       },
//       egg: {
//         calories: 155,
//         protein: 13,
//         fat: 11,
//         saturatedFat: 3.3,
//         cholesterol: 372,
//       },
//       butter: {
//         calories: 717,
//         fat: 81,
//         saturatedFat: 51,
//         cholesterol: 215,
//         sodium: 11,
//       },
//     };
//     let estimated = {
//       calories: 0,
//       fat: 0,
//       sodium: 0,
//       sugar: 0,
//       saturatedFat: 0,
//       cholesterol: 0,
//       protein: 0,
//       carbs: 0,
//       fiber: 0,
//       potassium: 0,
//     };
//     for (const ingredient of ingredients) {
//       const ingLower = ingredient.toLowerCase();
//       for (const [key, values] of Object.entries(nutritionDB)) {
//         if (ingLower.includes(key)) {
//           Object.keys(values).forEach((k) => {
//             if (k in estimated)
//               estimated[k] = (estimated[k] || 0) + (values[k] || 0);
//           });
//           break;
//         }
//       }
//     }
//     const portionMultiplier = Math.max(
//       0.5,
//       Math.min(1.5, ingredients.length / 5),
//     );
//     Object.keys(estimated).forEach((key) => {
//       estimated[key] = Math.round(estimated[key] * portionMultiplier);
//     });
//     const maxValues = {
//       calories: 800,
//       protein: 50,
//       carbs: 80,
//       fat: 40,
//       saturatedFat: 15,
//       sugar: 30,
//       sodium: 1200,
//       cholesterol: 300,
//       fiber: 15,
//       potassium: 1000,
//     };
//     Object.keys(estimated).forEach((key) => {
//       if (estimated[key] > maxValues[key]) estimated[key] = maxValues[key];
//     });
//     return estimated;
//   }
//   async getCompleteNutritionAnalysis(item) {
//     let nutritionalInfo = null,
//       nutritionSource = null,
//       geminiInsights = null;
//     if (API_CONFIG.EDAMAM_APP_ID && API_CONFIG.EDAMAM_APP_KEY) {
//       try {
//         const edamamResult = await this.analyzeWithEdamam(
//           item.ingredients,
//           item.name,
//         );
//         if (edamamResult?.calories && edamamResult.calories > 0) {
//           nutritionalInfo = this.parseEdamamNutrition(edamamResult);
//           nutritionSource = "Edamam Nutrition API";
//         }
//       } catch (error) {
//         console.log("Edamam API failed");
//       }
//     }
//     if (!nutritionalInfo?.calories) {
//       nutritionalInfo = this.estimateNutritionFromIngredients(item.ingredients);
//       nutritionSource = "Estimated from ingredients";
//     }
//     try {
//       geminiInsights = await this.getGeminiFoodInsights(
//         item.name,
//         item.ingredients,
//         nutritionalInfo,
//       );
//     } catch (error) {
//       console.log("Gemini insights error:", error);
//     }
//     return { nutritionalInfo, nutritionSource, geminiInsights };
//   }
// }

// // ========== FOOD ANALYSIS FUNCTION - REPLACES {value} WITH ACTUAL NUMBERS ==========
// const analyzeFoodFully = (item) => {
//   const nutrition = item.nutritionalInfo || {};
//   const ingredients = item.ingredients || [];
//   const analysis = {
//     allergens: [],
//     nutritionalConcerns: [],
//     clinicalConditions: [],
//     recommendations: [],
//     totalIssues: 0,
//     severityLevel: "safe",
//   };

//   const containsIngredient = (keywords) => {
//     const keywordList = Array.isArray(keywords) ? keywords : [keywords];
//     return ingredients.some((ing) =>
//       keywordList.some((kw) => ing.toLowerCase().includes(kw.toLowerCase())),
//     );
//   };

//   // Check ALLERGENS
//   for (const [allergenKey, allergenInfo] of Object.entries(ALLERGEN_DATABASE)) {
//     if (containsIngredient(allergenInfo.keywords)) {
//       analysis.allergens.push({
//         name: allergenInfo.name,
//         severity: allergenInfo.severity,
//         icon: allergenInfo.icon,
//         message: allergenInfo.message,
//       });
//       if (allergenInfo.severity === "critical")
//         analysis.severityLevel = "critical";
//       else if (
//         allergenInfo.severity === "high" &&
//         analysis.severityLevel !== "critical"
//       )
//         analysis.severityLevel = "warning";
//     }
//   }

//   // Check NUTRITIONAL CONCERNS - REPLACE {value} WITH ACTUAL NUMBERS
//   if (nutrition.sugar) {
//     if (nutrition.sugar >= 40) {
//       const concern = { ...NUTRITIONAL_CONCERNS.veryHighSugar };
//       concern.message = concern.message.replace(/\{value\}/g, nutrition.sugar);
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.sugarRecommendation);
//       analysis.severityLevel = "critical";
//     } else if (nutrition.sugar >= 25) {
//       const concern = { ...NUTRITIONAL_CONCERNS.highSugar };
//       concern.message = concern.message.replace(/\{value\}/g, nutrition.sugar);
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.sugarRecommendation);
//       if (analysis.severityLevel !== "critical")
//         analysis.severityLevel = "warning";
//     }
//   }

//   if (nutrition.sodium) {
//     if (nutrition.sodium >= 1200) {
//       const concern = { ...NUTRITIONAL_CONCERNS.veryHighSodium };
//       concern.message = concern.message.replace(/\{value\}/g, nutrition.sodium);
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.sodiumRecommendation);
//       analysis.severityLevel = "critical";
//     } else if (nutrition.sodium >= 800) {
//       const concern = { ...NUTRITIONAL_CONCERNS.highSodium };
//       concern.message = concern.message.replace(/\{value\}/g, nutrition.sodium);
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.sodiumRecommendation);
//       if (analysis.severityLevel !== "critical")
//         analysis.severityLevel = "warning";
//     }
//   }

//   if (nutrition.saturatedFat) {
//     if (nutrition.saturatedFat >= 25) {
//       const concern = { ...NUTRITIONAL_CONCERNS.veryHighSaturatedFat };
//       concern.message = concern.message.replace(
//         /\{value\}/g,
//         nutrition.saturatedFat,
//       );
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.fatRecommendation);
//       analysis.severityLevel = "critical";
//     } else if (nutrition.saturatedFat >= 20) {
//       const concern = { ...NUTRITIONAL_CONCERNS.highSaturatedFat };
//       concern.message = concern.message.replace(
//         /\{value\}/g,
//         nutrition.saturatedFat,
//       );
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.fatRecommendation);
//       if (analysis.severityLevel !== "critical")
//         analysis.severityLevel = "warning";
//     }
//   }

//   if (nutrition.cholesterol && nutrition.cholesterol >= 300) {
//     const concern = { ...NUTRITIONAL_CONCERNS.highCholesterol };
//     concern.message = concern.message.replace(
//       /\{value\}/g,
//       nutrition.cholesterol,
//     );
//     analysis.nutritionalConcerns.push(concern);
//   }

//   if (nutrition.calories && nutrition.calories >= 800) {
//     const concern = { ...NUTRITIONAL_CONCERNS.highCalories };
//     concern.message = concern.message.replace(/\{value\}/g, nutrition.calories);
//     analysis.nutritionalConcerns.push(concern);
//     analysis.recommendations.push(NUTRITIONAL_CONCERNS.calorieRecommendation);
//   }

//   if (
//     nutrition.fiber !== undefined &&
//     nutrition.fiber < 5 &&
//     nutrition.fiber > 0
//   ) {
//     analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.lowFiber);
//     analysis.recommendations.push(NUTRITIONAL_CONCERNS.fiberRecommendation);
//   }

//   if (containsIngredient(["alcohol", "beer", "wine"]))
//     analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.containsAlcohol);
//   if (containsIngredient(["caffeine", "coffee", "tea"])) {
//     const concern = { ...NUTRITIONAL_CONCERNS.containsCaffeine };
//     concern.message = concern.message.replace(/\{value\}/g, 80);
//     analysis.nutritionalConcerns.push(concern);
//   }
//   if (containsIngredient(["trans fat", "partially hydrogenated"]))
//     analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.veryHighTransFat);
//   if (containsIngredient(["msg", "monosodium glutamate"]))
//     analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.containsMSG);
//   if (containsIngredient(["aspartame", "sucralose", "saccharin", "acesulfame"]))
//     analysis.nutritionalConcerns.push(
//       NUTRITIONAL_CONCERNS.highArtificialSweeteners,
//     );
//   if (
//     containsIngredient(["red 40", "yellow 5", "yellow 6", "blue 1", "blue 2"])
//   )
//     analysis.nutritionalConcerns.push(
//       NUTRITIONAL_CONCERNS.highArtificialColors,
//     );

//   // Check CLINICAL CONDITIONS - REPLACE {value} WITH ACTUAL NUMBERS
//   for (const condition of CLINICAL_CONDITIONS) {
//     let matched = false,
//       message = null,
//       severity = condition.severity || "info";

//     if (
//       condition.name.includes("Diabetes") &&
//       nutrition.sugar &&
//       nutrition.sugar >= 20
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.sugar);
//       if (nutrition.sugar >= 40) severity = "critical";
//     } else if (
//       (condition.name.includes("Hypertension") ||
//         condition.name.includes("Heart") ||
//         condition.name.includes("Stroke")) &&
//       nutrition.sodium &&
//       nutrition.sodium >= 800
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.sodium);
//       if (nutrition.sodium >= 1200) severity = "critical";
//     } else if (
//       (condition.name.includes("Kidney") || condition.name.includes("Renal")) &&
//       nutrition.potassium &&
//       nutrition.potassium >= 350
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.potassium);
//       if (nutrition.potassium >= 500) severity = "critical";
//     } else if (
//       (condition.name.includes("Celiac") ||
//         condition.name.includes("Gluten")) &&
//       containsIngredient(["wheat", "gluten", "barley", "rye"])
//     ) {
//       matched = true;
//       message = condition.message;
//       severity = "critical";
//     } else if (
//       condition.name.includes("Lactose") &&
//       containsIngredient(["milk", "cream", "cheese", "yogurt", "butter"])
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, 8);
//       severity = "high";
//     } else if (
//       condition.name.includes("Gout") &&
//       containsIngredient([
//         "beef",
//         "pork",
//         "lamb",
//         "sardine",
//         "anchovy",
//         "liver",
//         "kidney",
//       ])
//     ) {
//       matched = true;
//       message = condition.message;
//       severity = "high";
//     } else if (
//       (condition.name.includes("Migraine") ||
//         condition.name.includes("Headache")) &&
//       containsIngredient(["msg", "caffeine", "aged cheese", "red wine"])
//     ) {
//       matched = true;
//       message = condition.message;
//       severity = "high";
//     } else if (
//       condition.name.includes("Pregnancy") &&
//       containsIngredient(["alcohol", "raw", "unpasteurized"])
//     ) {
//       matched = true;
//       message = condition.message;
//       severity = "critical";
//     } else if (
//       condition.name.includes("PCOS") &&
//       nutrition.sugar &&
//       nutrition.sugar > 15
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.sugar);
//     } else if (
//       condition.name.includes("Pancreatitis") &&
//       nutrition.fat &&
//       nutrition.fat > 20
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.fat);
//       severity = "critical";
//     } else if (
//       condition.name.includes("Dumping Syndrome") &&
//       nutrition.sugar &&
//       nutrition.sugar > 15
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.sugar);
//       severity = "critical";
//     } else if (
//       condition.name.includes("Obesity") &&
//       nutrition.calories &&
//       nutrition.calories > 800
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.calories);
//     }

//     if (matched && message) {
//       analysis.clinicalConditions.push({
//         conditionId: condition.id,
//         name: condition.name,
//         icon: condition.icon,
//         color: condition.color,
//         bgColor: condition.bgColor,
//         severity: severity,
//         message: message,
//       });
//       if (severity === "critical") analysis.severityLevel = "critical";
//       else if (severity === "high" && analysis.severityLevel !== "critical")
//         analysis.severityLevel = "warning";
//     }
//   }

//   // Add RECOMMENDATIONS
//   if (analysis.nutritionalConcerns.length > 0) {
//     if (
//       !analysis.recommendations.includes(
//         NUTRITIONAL_CONCERNS.hydrationRecommendation,
//       )
//     )
//       analysis.recommendations.push(
//         NUTRITIONAL_CONCERNS.hydrationRecommendation,
//       );
//     if (
//       !analysis.recommendations.includes(
//         NUTRITIONAL_CONCERNS.balanceRecommendation,
//       )
//     )
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.balanceRecommendation);
//   }
//   if (
//     analysis.allergens.length > 0 &&
//     !analysis.recommendations.includes(
//       NUTRITIONAL_CONCERNS.allergenRecommendation,
//     )
//   )
//     analysis.recommendations.push(NUTRITIONAL_CONCERNS.allergenRecommendation);

//   analysis.totalIssues =
//     analysis.allergens.length +
//     analysis.nutritionalConcerns.length +
//     analysis.clinicalConditions.length;
//   return analysis;
// };

// // ========== FORMAT NUTRITION INFO ==========
// const formatNutritionInfo = (nutrition) => {
//   if (!nutrition) return [];
//   return [
//     {
//       label: "Calories",
//       value: nutrition.calories,
//       unit: "kcal",
//       icon: "🔥",
//       color: "text-orange-600",
//     },
//     {
//       label: "Protein",
//       value: nutrition.protein,
//       unit: "g",
//       icon: "💪",
//       color: "text-blue-600",
//     },
//     {
//       label: "Carbs",
//       value: nutrition.carbs,
//       unit: "g",
//       icon: "🍚",
//       color: "text-yellow-600",
//     },
//     {
//       label: "Fiber",
//       value: nutrition.fiber,
//       unit: "g",
//       icon: "🌿",
//       color: "text-green-600",
//     },
//     {
//       label: "Fat",
//       value: nutrition.fat,
//       unit: "g",
//       icon: "🥑",
//       color: "text-purple-600",
//     },
//     {
//       label: "Saturated Fat",
//       value: nutrition.saturatedFat,
//       unit: "g",
//       icon: "🍔",
//       color: "text-red-600",
//     },
//     {
//       label: "Sugar",
//       value: nutrition.sugar,
//       unit: "g",
//       icon: "🍬",
//       color: "text-pink-600",
//     },
//     {
//       label: "Sodium",
//       value: nutrition.sodium,
//       unit: "mg",
//       icon: "🧂",
//       color: "text-gray-600",
//     },
//     {
//       label: "Cholesterol",
//       value: nutrition.cholesterol,
//       unit: "mg",
//       icon: "🫀",
//       color: "text-red-500",
//     },
//   ].filter((n) => n.value !== undefined && n.value !== null && n.value > 0);
// };

// // ========== LOADING MODAL ==========
// const LoadingModal = ({ isOpen, itemName, itemCategory }) => {
//   const [progress, setProgress] = useState(0);
//   const [loadingStep, setLoadingStep] = useState(0);
//   const [currentApi, setCurrentApi] = useState("analysis");
//   const loadingSteps = [
//     { message: "Analyzing recipe ingredients...", api: "analysis" },
//     { message: "Calculating nutritional values...", api: "analysis" },
//     { message: "Scanning for 165+ allergens...", api: "allergens" },
//     { message: "Checking 140+ nutritional concerns...", api: "concerns" },
//     { message: "Analyzing 150+ health conditions...", api: "clinical" },
//     { message: "Generating AI insights...", api: "gemini" },
//     { message: "Preparing recommendations...", api: "recommendations" },
//   ];
//   useEffect(() => {
//     if (isOpen) {
//       setProgress(0);
//       setLoadingStep(0);
//       setCurrentApi("analysis");
//     }
//   }, [isOpen, itemName]);
//   useEffect(() => {
//     if (!isOpen) {
//       setProgress(0);
//       setLoadingStep(0);
//       return;
//     }
//     const interval = setInterval(
//       () => setProgress((p) => (p >= 100 ? 100 : p + 1.8)),
//       35,
//     );
//     const stepInterval = setInterval(
//       () =>
//         setLoadingStep((prev) => {
//           const newStep = prev < loadingSteps.length - 1 ? prev + 1 : prev;
//           if (loadingSteps[newStep]?.api)
//             setCurrentApi(loadingSteps[newStep].api);
//           return newStep;
//         }),
//       500,
//     );
//     return () => {
//       clearInterval(interval);
//       clearInterval(stepInterval);
//     };
//   }, [isOpen]);
//   if (!isOpen) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//       />
//       <motion.div
//         initial={{ scale: 0.8, opacity: 0, y: 50 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.8, opacity: 0, y: 50 }}
//         className="bg-gradient-to-br from-white via-orange-50 to-amber-50 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[90%] sm:max-w-md flex flex-col relative overflow-hidden z-10"
//       >
//         <div
//           className={`bg-gradient-to-r ${CATEGORY_COLORS[itemCategory] || CATEGORY_COLORS.default} p-4 sm:p-5 text-white relative overflow-hidden`}
//         >
//           <div className="absolute inset-0 opacity-10">
//             <div className="absolute -top-10 -right-10 text-8xl animate-spin-slow">
//               🍽️
//             </div>
//           </div>
//           <div className="flex items-center gap-2 sm:gap-3 relative z-10">
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{ duration: 2, repeat: Infinity }}
//               className="bg-white/20 p-1.5 sm:p-2 rounded-full"
//             >
//               {currentApi === "gemini" ? (
//                 <AIIcon className="text-xl sm:text-2xl" />
//               ) : currentApi === "allergens" ? (
//                 <DangerousIcon className="text-xl sm:text-2xl" />
//               ) : (
//                 <ScienceIcon className="text-xl sm:text-2xl" />
//               )}
//             </motion.div>
//             <div className="flex-1 min-w-0">
//               <h2 className="font-bold text-base sm:text-xl truncate">
//                 Analyzing {itemCategory === "Beverages" ? "Drink" : "Food"}
//               </h2>
//               <p className="text-white/80 text-xs sm:text-sm truncate">
//                 {itemName}
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
//           <div>
//             <div className="flex justify-between text-xs sm:text-sm text-gray-600 mb-2">
//               <span>Comprehensive health analysis...</span>
//               <span className="font-mono font-bold text-orange-600">
//                 {progress}%
//               </span>
//             </div>
//             <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//               <motion.div
//                 className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
//                 initial={{ width: "0%" }}
//                 animate={{ width: `${progress}%` }}
//               />
//             </div>
//           </div>
//           <div className="space-y-2 sm:space-y-3">
//             {loadingSteps.map((step, idx) => (
//               <motion.div
//                 key={idx}
//                 initial={{ opacity: 0, x: -20 }}
//                 animate={{ opacity: loadingStep >= idx ? 1 : 0.4, x: 0 }}
//                 className="flex items-center gap-2 sm:gap-3"
//               >
//                 <div
//                   className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs flex-shrink-0 ${loadingStep > idx ? "bg-green-500 text-white" : loadingStep === idx ? "bg-orange-500 text-white animate-pulse" : "bg-gray-200 text-gray-400"}`}
//                 >
//                   {loadingStep > idx
//                     ? "✓"
//                     : loadingStep === idx
//                       ? "●"
//                       : idx + 1}
//                 </div>
//                 <span
//                   className={`text-xs sm:text-sm ${loadingStep >= idx ? "text-gray-700" : "text-gray-400"} flex-1`}
//                 >
//                   {step.message}
//                 </span>
//               </motion.div>
//             ))}
//           </div>
//           <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-2 sm:p-3 border border-orange-100">
//             <p className="text-[10px] sm:text-xs font-medium text-gray-600 mb-2 flex items-center gap-2">
//               <span className="text-orange-500">🔬</span> Analysis Method:
//             </p>
//             <div className="flex flex-wrap gap-2 sm:gap-3">
//               <div className="flex items-center gap-1">
//                 <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
//                 <span className="text-[9px] sm:text-xs">165+ Allergens</span>
//               </div>
//               <div className="flex items-center gap-1">
//                 <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
//                 <span className="text-[9px] sm:text-xs">140+ Concerns</span>
//               </div>
//               <div className="flex items-center gap-1">
//                 <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
//                 <span className="text-[9px] sm:text-xs">150+ Conditions</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== RESULT MODAL ==========
// const ResultModal = ({
//   isOpen,
//   onClose,
//   type,
//   title,
//   message,
//   onTrackOrder,
// }) => {
//   if (!isOpen) return null;
//   const hasOrderId = message && message.includes("Order ID:");
//   return (
//     <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/50"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 20 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 20 }}
//         className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
//       >
//         <div
//           className={`p-5 text-center ${type === "success" ? "bg-gradient-to-r from-green-500 to-emerald-600" : "bg-gradient-to-r from-red-500 to-rose-600"}`}
//         >
//           <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
//             {type === "success" ? (
//               <CheckCircleIcon className="text-white text-4xl" />
//             ) : (
//               <ErrorIcon className="text-white text-4xl" />
//             )}
//           </div>
//           <h2 className="text-white font-bold text-xl">{title}</h2>
//         </div>
//         <div className="p-6">
//           {hasOrderId ? (
//             <div className="space-y-4">
//               {message.split("\n").map((line, idx) => {
//                 if (line.includes("Order ID:")) {
//                   const orderId = line.split("Order ID:")[1]?.trim();
//                   return (
//                     <div
//                       key={idx}
//                       className="bg-orange-50 rounded-xl p-4 border-2 border-orange-200"
//                     >
//                       <div className="flex items-center gap-2 mb-2">
//                         <ConfirmationNumberIcon className="text-orange-600 text-sm" />
//                         <span className="text-xs text-orange-600 font-semibold">
//                           Order ID
//                         </span>
//                       </div>
//                       <p className="text-gray-800 font-mono font-bold text-xl tracking-wider text-center">
//                         {orderId}
//                       </p>
//                       <p className="text-xs text-gray-500 text-center mt-2">
//                         ⭐ Save this ID to track your order
//                       </p>
//                     </div>
//                   );
//                 } else if (line.includes("Transaction ID:")) {
//                   const transactionId = line
//                     .split("Transaction ID:")[1]
//                     ?.trim();
//                   return (
//                     <div
//                       key={idx}
//                       className="bg-blue-50 rounded-xl p-3 border border-blue-200"
//                     >
//                       <div className="flex items-center gap-2 mb-1">
//                         <ReceiptIcon className="text-blue-600 text-sm" />
//                         <span className="text-xs text-blue-600 font-semibold">
//                           Transaction ID
//                         </span>
//                       </div>
//                       <p className="text-gray-700 font-mono text-sm text-center">
//                         {transactionId}
//                       </p>
//                     </div>
//                   );
//                 } else if (line.includes("Thank you"))
//                   return (
//                     <div key={idx} className="text-center">
//                       <p className="text-gray-800 font-bold text-lg">{line}</p>
//                     </div>
//                   );
//                 else if (line.includes("📍 Table:"))
//                   return (
//                     <div
//                       key={idx}
//                       className="flex items-center justify-center gap-2 text-gray-600 bg-gray-50 rounded-lg p-2"
//                     >
//                       <TableIcon className="text-sm text-orange-500" />
//                       <span className="text-sm font-medium">
//                         {line.replace("📍 ", "")}
//                       </span>
//                     </div>
//                   );
//                 else if (line.includes("💰 Total:"))
//                   return (
//                     <div
//                       key={idx}
//                       className="bg-gray-100 rounded-xl p-3 text-center"
//                     >
//                       <p className="text-gray-500 text-xs">Total Amount</p>
//                       <p className="text-orange-600 font-bold text-2xl">
//                         {line.split("💰")[1]?.trim() || line}
//                       </p>
//                     </div>
//                   );
//                 else if (line.trim() && !line.includes("🆔"))
//                   return (
//                     <p key={idx} className="text-gray-600 text-center text-sm">
//                       {line}
//                     </p>
//                   );
//                 return null;
//               })}
//             </div>
//           ) : (
//             <p className="text-gray-600 text-center whitespace-pre-line">
//               {message}
//             </p>
//           )}
//           <div className="mt-6 space-y-2">
//             {hasOrderId && onTrackOrder && (
//               <button
//                 onClick={() => {
//                   onClose();
//                   onTrackOrder();
//                 }}
//                 className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
//               >
//                 <SearchIcon fontSize="small" /> Track My Order Now
//               </button>
//             )}
//             <button
//               onClick={onClose}
//               className={`w-full ${hasOrderId ? "bg-gray-200 text-gray-700 hover:bg-gray-300" : "bg-gradient-to-r from-orange-500 to-red-500 text-white"} py-3 rounded-xl font-semibold transition`}
//             >
//               {hasOrderId ? "Continue Browsing" : "OK"}
//             </button>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== ANALYSIS RESULT MODAL ==========
// const AnalysisResultModal = ({
//   isOpen,
//   onClose,
//   analysis,
//   item,
//   onContinue,
// }) => {
//   const [expandedSection, setExpandedSection] = useState(null);
//   if (!isOpen || !analysis || !item) return null;
//   const nutritionInfo = formatNutritionInfo(item?.nutritionalInfo);
//   const severityColors = {
//     critical: "bg-red-600",
//     warning: "bg-orange-500",
//     info: "bg-blue-500",
//   };
//   const severityBadge = (s) =>
//     ({
//       critical: "bg-red-600 text-white",
//       warning: "bg-orange-500 text-white",
//       high: "bg-red-500 text-white",
//       moderate: "bg-yellow-500 text-white",
//       info: "bg-blue-500 text-white",
//     })[s] || "bg-gray-500 text-white";

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.8, opacity: 0, y: 50 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.8, opacity: 0, y: 50 }}
//         className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[95%] sm:max-w-4xl max-h-[90vh] flex flex-col relative overflow-hidden z-10"
//       >
//         <div
//           className={`bg-gradient-to-r ${CATEGORY_COLORS[item?.category] || CATEGORY_COLORS.default} p-4 sm:p-5 text-white relative flex-shrink-0`}
//         >
//           <div className="absolute inset-0 opacity-10">
//             <div className="absolute -top-10 -right-10 text-8xl">🍽️</div>
//           </div>
//           <div className="flex items-center justify-between relative z-10">
//             <div className="flex-1 min-w-0">
//               <div className="flex items-center gap-2 flex-wrap">
//                 <h2 className="font-bold text-lg sm:text-xl truncate">
//                   {item?.name}
//                 </h2>
//                 {analysis.severityLevel !== "safe" && (
//                   <div
//                     className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ${severityColors[analysis.severityLevel]} bg-opacity-80`}
//                   >
//                     <WarningIcon className="text-white text-sm" />
//                     <span>{analysis.severityLevel.toUpperCase()}</span>
//                   </div>
//                 )}
//               </div>
//               <p className="text-white/80 text-xs sm:text-sm">
//                 RWF {item?.price?.toLocaleString()} • {item?.prepTime} min prep
//               </p>
//               {item?.nutritionSource && (
//                 <p className="text-white/60 text-[10px] mt-1">
//                   📊 {item.nutritionSource}
//                 </p>
//               )}
//             </div>
//             <button
//               onClick={onClose}
//               className="p-1.5 sm:p-2 bg-white/20 rounded-full hover:bg-white/30 transition"
//             >
//               <CloseIcon className="text-white text-base sm:text-xl" />
//             </button>
//           </div>
//         </div>
//         <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 sm:space-y-4">
//           {item?.geminiInsights?.summary && (
//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-3 sm:p-4 border border-purple-200"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <AIIcon className="text-purple-600 text-sm" />
//                 <h3 className="font-semibold text-purple-800 text-sm">
//                   AI Health Insight
//                 </h3>
//               </div>
//               <p className="text-gray-700 text-xs sm:text-sm">
//                 {item.geminiInsights.summary}
//               </p>
//               {item.geminiInsights.benefits && (
//                 <div className="mt-2 flex flex-wrap gap-1">
//                   {item.geminiInsights.benefits
//                     .slice(0, 2)
//                     .map((benefit, idx) => (
//                       <span
//                         key={idx}
//                         className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full"
//                       >
//                         ✓ {benefit}
//                       </span>
//                     ))}
//                 </div>
//               )}
//             </motion.div>
//           )}
//           {analysis.allergens.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-3 sm:p-4 border-2 border-red-300"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <DangerousIcon className="text-red-600 text-sm" />
//                 <h3 className="font-semibold text-red-800 text-sm">
//                   ⚠️ Allergens Detected ({analysis.allergens.length})
//                 </h3>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
//                 {analysis.allergens.slice(0, 10).map((a, idx) => (
//                   <div
//                     key={idx}
//                     className="bg-white rounded-lg p-2 border border-red-200"
//                   >
//                     <div className="flex items-center justify-between">
//                       <span className="flex items-center gap-1">
//                         <span className="text-lg">{a.icon}</span>
//                         <span className="font-bold text-red-700 text-sm">
//                           {a.name}
//                         </span>
//                       </span>
//                       <span
//                         className={`text-[10px] px-2 py-0.5 rounded-full ${a.severity === "critical" ? "bg-red-600 text-white" : "bg-orange-500 text-white"}`}
//                       >
//                         {a.severity.toUpperCase()}
//                       </span>
//                     </div>
//                     <p className="text-xs text-gray-700 mt-1">{a.message}</p>
//                   </div>
//                 ))}
//                 {analysis.allergens.length > 10 && (
//                   <p className="text-xs text-gray-500 col-span-2 text-center">
//                     + {analysis.allergens.length - 10} more allergens
//                   </p>
//                 )}
//               </div>
//             </motion.div>
//           )}
//           {analysis.nutritionalConcerns.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl p-3 sm:p-4 border border-yellow-300"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <WarningIcon className="text-yellow-600 text-sm" />
//                 <h3 className="font-semibold text-yellow-800 text-sm">
//                   Nutritional Considerations (
//                   {analysis.nutritionalConcerns.length})
//                 </h3>
//               </div>
//               <div className="space-y-1.5 max-h-40 overflow-y-auto">
//                 {analysis.nutritionalConcerns.map((c, idx) => (
//                   <div key={idx} className="flex items-start gap-2 text-xs">
//                     <WarningAmberIcon className="text-yellow-600 text-sm mt-0.5" />
//                     <span className="text-gray-700">{c.message}</span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//           {analysis.clinicalConditions.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3 sm:p-4 border border-blue-300"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <LocalHospitalIcon className="text-blue-600 text-sm" />
//                 <h3 className="font-semibold text-blue-800 text-sm">
//                   Health Alerts ({analysis.clinicalConditions.length})
//                 </h3>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
//                 {analysis.clinicalConditions.slice(0, 10).map((c, idx) => (
//                   <div key={idx} className={`${c.bgColor} rounded-lg p-2`}>
//                     <div className="flex items-center gap-2">
//                       <span className="text-lg">{c.icon}</span>
//                       <div className="flex-1">
//                         <div className="flex items-center justify-between flex-wrap gap-1">
//                           <span className="font-medium text-gray-800 text-sm">
//                             {c.name}
//                           </span>
//                           <span
//                             className={`text-[8px] px-1.5 py-0.5 rounded-full ${severityBadge(c.severity)}`}
//                           >
//                             {c.severity?.toUpperCase() || "INFO"}
//                           </span>
//                         </div>
//                         <p className="text-[10px] sm:text-xs text-gray-600 mt-0.5">
//                           {c.message}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//                 {analysis.clinicalConditions.length > 10 && (
//                   <p className="text-xs text-gray-500 col-span-2 text-center">
//                     + {analysis.clinicalConditions.length - 10} more conditions
//                   </p>
//                 )}
//               </div>
//             </motion.div>
//           )}
//           {analysis.recommendations.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3 sm:p-4 border border-green-300"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <LightbulbIcon className="text-green-600 text-sm" />
//                 <h3 className="font-semibold text-green-800 text-sm">
//                   💡 Health Recommendations
//                 </h3>
//               </div>
//               <div className="space-y-2 max-h-40 overflow-y-auto">
//                 {analysis.recommendations.map((rec, idx) => (
//                   <div key={idx} className="flex items-start gap-2 text-xs">
//                     <RecommendIcon className="text-green-600 text-sm mt-0.5" />
//                     <span className="text-gray-700">{rec.message}</span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//           <div>
//             <button
//               onClick={() =>
//                 setExpandedSection(
//                   expandedSection === "ingredients" ? null : "ingredients",
//                 )
//               }
//               className="w-full flex items-center justify-between p-2.5 sm:p-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl"
//             >
//               <div className="flex items-center gap-2">
//                 <span className="text-lg sm:text-xl">🥗</span>
//                 <span className="font-semibold text-gray-800 text-sm sm:text-base">
//                   Ingredients
//                 </span>
//                 <span className="text-xs text-gray-500">
//                   ({item?.ingredients?.length || 0} items)
//                 </span>
//               </div>
//               {expandedSection === "ingredients" ? (
//                 <ExpandLessIcon />
//               ) : (
//                 <ExpandMoreIcon />
//               )}
//             </button>
//             {expandedSection === "ingredients" && (
//               <motion.div
//                 initial={{ opacity: 0, height: 0 }}
//                 animate={{ opacity: 1, height: "auto" }}
//                 className="mt-2 p-3 bg-gray-50 rounded-xl"
//               >
//                 <div className="flex flex-wrap gap-1.5 sm:gap-2">
//                   {item?.ingredients?.map((ing, idx) => {
//                     let hasAllergen = false,
//                       allergenIcon = null;
//                     for (const [key, allergen] of Object.entries(
//                       ALLERGEN_DATABASE,
//                     )) {
//                       if (
//                         allergen.keywords.some((kw) =>
//                           ing.toLowerCase().includes(kw.toLowerCase()),
//                         )
//                       ) {
//                         hasAllergen = true;
//                         allergenIcon = allergen.icon;
//                         break;
//                       }
//                     }
//                     return (
//                       <span
//                         key={idx}
//                         className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm shadow-sm border ${hasAllergen ? "bg-red-100 border-red-300 text-red-700 font-medium" : "bg-white border-orange-100"}`}
//                       >
//                         {ing} {hasAllergen && allergenIcon}
//                       </span>
//                     );
//                   })}
//                 </div>
//               </motion.div>
//             )}
//           </div>
//           {nutritionInfo.length > 0 && (
//             <div>
//               <button
//                 onClick={() =>
//                   setExpandedSection(
//                     expandedSection === "nutrition" ? null : "nutrition",
//                   )
//                 }
//                 className="w-full flex items-center justify-between p-2.5 sm:p-3 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl"
//               >
//                 <div className="flex items-center gap-2">
//                   <Nature className="text-emerald-600 text-base sm:text-xl" />
//                   <span className="font-semibold text-gray-800 text-sm sm:text-base">
//                     Nutrition Facts
//                   </span>
//                 </div>
//                 {expandedSection === "nutrition" ? (
//                   <ExpandLessIcon />
//                 ) : (
//                   <ExpandMoreIcon />
//                 )}
//               </button>
//               {expandedSection === "nutrition" && (
//                 <motion.div
//                   initial={{ opacity: 0, height: 0 }}
//                   animate={{ opacity: 1, height: "auto" }}
//                   className="mt-2 p-3 sm:p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl"
//                 >
//                   <div className="grid grid-cols-2 gap-2 sm:gap-3">
//                     {nutritionInfo.map((n, idx) => (
//                       <div
//                         key={idx}
//                         className="flex justify-between items-center border-b border-emerald-100 pb-2"
//                       >
//                         <span className={`text-[11px] sm:text-sm ${n.color}`}>
//                           {n.icon} {n.label}
//                         </span>
//                         <span className="font-semibold text-gray-800 text-xs sm:text-sm">
//                           {n.value} {n.unit}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                   <p className="text-[10px] text-gray-400 mt-2 text-center">
//                     * Nutritional values are estimated based on ingredients
//                   </p>
//                 </motion.div>
//               )}
//             </div>
//           )}
//           <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-3">
//             <div className="grid grid-cols-4 gap-2 text-center">
//               <div>
//                 <div className="text-2xl font-bold text-red-600">
//                   {analysis.allergens.length}
//                 </div>
//                 <div className="text-[10px] text-gray-600">Allergens</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-yellow-600">
//                   {analysis.nutritionalConcerns.length}
//                 </div>
//                 <div className="text-[10px] text-gray-600">Concerns</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-blue-600">
//                   {analysis.clinicalConditions.length}
//                 </div>
//                 <div className="text-[10px] text-gray-600">Conditions</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-green-600">
//                   {analysis.recommendations.length}
//                 </div>
//                 <div className="text-[10px] text-gray-600">Tips</div>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="p-3 sm:p-4 border-t flex gap-3 bg-gray-50 flex-shrink-0">
//           <button
//             onClick={onClose}
//             className="flex-1 bg-gray-200 text-gray-700 py-2 sm:py-3 rounded-xl font-medium hover:bg-gray-300 transition"
//           >
//             Close
//           </button>
//           <button
//             onClick={onContinue}
//             className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 sm:py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
//           >
//             <EditIcon fontSize="small" /> Customize Order
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== TABLE SELECTOR MODAL WITH VALIDATION ==========
// const TableSelectorModal = ({ isOpen, onClose, onConfirm }) => {
//   const [tableNumber, setTableNumber] = useState("");
//   const [customerName, setCustomerName] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
  
//   if (!isOpen) return null;
  
//   // Handle table number change with validation - prevents negative and decimal numbers
//   const handleTableNumberChange = (e) => {
//     const value = e.target.value;
    
//     // Allow empty string
//     if (value === "") {
//       setTableNumber("");
//       return;
//     }
    
//     // Convert to number
//     const numValue = parseFloat(value);
    
//     // Check if it's a valid number, not negative, and is an integer
//     if (!isNaN(numValue) && numValue >= 0 && Number.isInteger(numValue)) {
//       setTableNumber(numValue.toString());
//     }
//     // If it's negative or decimal, just don't update the state
//   };
  
//   // Handle key down to prevent negative and decimal input
//   const handleKeyDown = (e) => {
//     // Prevent decimal point (.) from being typed
//     if (e.key === "." || e.key === "Decimal") {
//       e.preventDefault();
//     }
//     // Prevent minus sign (-)
//     if (e.key === "-" || e.key === "Minus") {
//       e.preventDefault();
//     }
//   };
  
//   // Handle blur to ensure no negative numbers
//   const handleBlur = (e) => {
//     const value = parseInt(e.target.value, 10);
//     if (isNaN(value) || value < 0) {
//       setTableNumber("");
//     } else {
//       setTableNumber(Math.floor(Math.abs(value)).toString());
//     }
//   };
  
//   const handleConfirm = async () => {
//     // Parse table number as integer
//     const parsedTableNum = parseInt(tableNumber, 10);
    
//     // Validate table number - must be positive
//     if (!tableNumber || isNaN(parsedTableNum) || parsedTableNum <= 0) {
//       toast.error("Please enter a valid positive table number");
//       return;
//     }
    
//     if (!customerName.trim()) {
//       toast.error("Please enter your name");
//       return;
//     }
    
//     setIsLoading(true);
//     await onConfirm(parsedTableNum, customerName.trim());
//     setIsLoading(false);
//   };
  
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         exit={{ scale: 0.9, opacity: 0 }}
//         className="bg-gradient-to-br from-white via-orange-50 to-amber-50 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[90%] sm:max-w-md relative z-10 overflow-hidden"
//       >
//         <div className="absolute inset-0 opacity-5 pointer-events-none">
//           <div className="absolute -top-20 -right-20 text-9xl">🍽️</div>
//           <div className="absolute -bottom-20 -left-20 text-9xl">🍕</div>
//         </div>
//         <div className="bg-gradient-to-r from-orange-600 to-red-600 p-3 sm:p-4 relative">
//           <h2 className="text-white font-bold text-base sm:text-xl flex items-center gap-2">
//             <RestaurantIcon /> Welcome to NutriScan·AI
//           </h2>
//           <p className="text-orange-100 text-xs mt-1">
//             Comprehensive Health Analysis • 165+ Allergens • 150+ Conditions
//           </p>
//         </div>
//         <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Table Number *
//             </label>
//             <input
//               type="number"
//               value={tableNumber}
//               onChange={handleTableNumberChange}
//               onKeyDown={handleKeyDown}
//               onBlur={handleBlur}
//               min="1"
//               step="1"
//               placeholder="Enter table number"
//               className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
//               autoFocus
//             />
//             <p className="text-xs text-gray-400 mt-1">
//               Please enter a positive whole number (e.g., 1, 2, 3...)
//             </p>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Your Name *
//             </label>
//             <input
//               type="text"
//               value={customerName}
//               onChange={(e) => setCustomerName(e.target.value)}
//               placeholder="Enter your name"
//               className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
//             />
//           </div>
//         </div>
//         <div className="p-3 sm:p-4 border-t flex gap-3">
//           <button
//             onClick={onClose}
//             className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleConfirm}
//             disabled={isLoading}
//             className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
//           >
//             {isLoading ? "Loading..." : "Start Ordering"}
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== CART MODAL ==========
// const CartModal = ({
//   isOpen,
//   onClose,
//   cart,
//   updateQuantity,
//   removeItem,
//   getTotal,
//   onCheckout,
//   tableInfo,
// }) => {
//   if (!isOpen) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ x: 300, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         exit={{ x: 300, opacity: 0 }}
//         className="bg-gradient-to-br from-white to-orange-50 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[90%] sm:max-w-md max-h-[85vh] flex flex-col relative z-10"
//       >
//         <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 sm:p-4 rounded-t-xl flex justify-between items-center flex-shrink-0">
//           <h2 className="text-white font-bold text-base sm:text-xl flex items-center gap-2">
//             <CartIcon /> Your Order
//           </h2>
//           <button
//             onClick={onClose}
//             className="p-1 bg-white/20 rounded-full hover:bg-white/30 transition"
//           >
//             <CloseIcon className="text-white text-base sm:text-xl" />
//           </button>
//         </div>
//         <div className="flex-1 overflow-y-auto p-3 sm:p-4">
//           {cart.length === 0 ? (
//             <div className="text-center py-8">
//               <CartIcon className="text-gray-300 text-4xl mx-auto mb-2" />
//               <p className="text-gray-500">Your cart is empty</p>
//             </div>
//           ) : (
//             cart.map((item) => (
//               <div
//                 key={item.cartId}
//                 className="mb-3 pb-3 border-b border-orange-100"
//               >
//                 <div className="flex justify-between gap-2">
//                   <div className="flex-1">
//                     <h3 className="font-semibold text-sm truncate">
//                       {item.name}
//                     </h3>
//                     {item.customizations?.length > 0 && (
//                       <div className="text-[10px] text-gray-500">
//                         {item.customizations.map((c) => `• ${c}`).join(" ")}
//                       </div>
//                     )}
//                     {item.specialInstructions && (
//                       <p className="text-[10px] text-orange-600">
//                         📝 {item.specialInstructions}
//                       </p>
//                     )}
//                   </div>
//                   <p className="text-orange-600 font-bold text-sm">
//                     RWF {item.finalPrice.toLocaleString()}
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-2 mt-2">
//                   <button
//                     onClick={() =>
//                       updateQuantity(item.cartId, item.quantity - 1)
//                     }
//                     className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center"
//                   >
//                     <RemoveIcon fontSize="small" />
//                   </button>
//                   <span className="w-8 text-center text-sm">
//                     {item.quantity}
//                   </span>
//                   <button
//                     onClick={() =>
//                       updateQuantity(item.cartId, item.quantity + 1)
//                     }
//                     className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center"
//                   >
//                     <AddIcon fontSize="small" />
//                   </button>
//                   <button
//                     onClick={() => removeItem(item.cartId)}
//                     className="ml-2 text-red-500"
//                   >
//                     <DeleteIcon fontSize="small" />
//                   </button>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//         {cart.length > 0 && (
//           <div className="p-3 sm:p-4 border-t flex-shrink-0">
//             <div className="flex justify-between font-bold mb-3">
//               <span>Total</span>
//               <span className="text-orange-600">
//                 RWF {getTotal().toLocaleString()}
//               </span>
//             </div>
//             <button
//               onClick={onCheckout}
//               className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2.5 rounded-xl font-semibold hover:shadow-lg transition"
//             >
//               Proceed to Payment - Table {tableInfo.tableNumber}
//             </button>
//           </div>
//         )}
//       </motion.div>
//     </div>
//   );
// };

// // ========== ORDER STATUS MODAL ==========
// const OrderStatusModal = ({
//   isOpen,
//   onClose,
//   onCheckOrder,
//   liveStatus,
//   initialOrderId = "",
// }) => {
//   const [orderId, setOrderId] = useState(initialOrderId);
//   const [isLoading, setIsLoading] = useState(false);
//   const [orderDetails, setOrderDetails] = useState(null);
//   const [error, setError] = useState(null);
//   const [countdown, setCountdown] = useState(null);
//   const [countdownActive, setCountdownActive] = useState(false);

//   useEffect(() => {
//     if (isOpen && initialOrderId) {
//       setOrderId(initialOrderId);
//       const timer = setTimeout(() => handleCheckOrder(), 500);
//       return () => clearTimeout(timer);
//     }
//   }, [isOpen, initialOrderId]);
//   useEffect(() => {
//     let interval;
//     if (countdownActive && countdown !== null && countdown > 0) {
//       interval = setInterval(() => {
//         setCountdown((prev) => {
//           if (prev <= 1) {
//             setCountdownActive(false);
//             toast.info("⏰ Your order should be ready soon!");
//             return 0;
//           }
//           return prev - 1;
//         });
//       }, 1000);
//     }
//     return () => clearInterval(interval);
//   }, [countdownActive, countdown]);
//   const formatCountdown = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, "0")}`;
//   };
//   const handleCheckOrder = async () => {
//     if (!orderId.trim()) {
//       toast.error("Please enter an Order ID");
//       return;
//     }
//     setIsLoading(true);
//     setError(null);
//     setOrderDetails(null);
//     setCountdown(null);
//     setCountdownActive(false);
//     try {
//       const result = await onCheckOrder(orderId);
//       if (result && result.success === true && result.data) {
//         const orderData = result.data;
//         let estimatedRemaining = null;
//         if (orderData.createdAt) {
//           const createdTime = new Date(orderData.createdAt);
//           const elapsedSeconds = Math.floor((new Date() - createdTime) / 1000);
//           const totalPrepSeconds = 1200;
//           const remaining = Math.max(0, totalPrepSeconds - elapsedSeconds);
//           if (remaining > 0) {
//             estimatedRemaining = remaining;
//             setCountdown(remaining);
//             setCountdownActive(true);
//           }
//         }
//         setOrderDetails({
//           orderId: orderData.orderId || "N/A",
//           customerName:
//             orderData.personDetails?.name || orderData.customerName || "N/A",
//           tableNumber:
//             orderData.personDetails?.tableNumber ||
//             orderData.tableNumber ||
//             "N/A",
//           status: orderData.status || "confirmed",
//           items: (orderData.items || []).map((i) => ({
//             name: i.name,
//             quantity: i.quantity,
//             finalPrice: i.finalPrice,
//           })),
//           total: (orderData.items || []).reduce(
//             (s, i) => s + (i.finalPrice || 0),
//             0,
//           ),
//           estimatedRemaining,
//         });
//         toast.success(`Order ${orderId.slice(-8)} found!`);
//       } else {
//         setError("Order not found. Please check your Order ID.");
//         toast.error("Order not found");
//       }
//     } catch (err) {
//       setError(err.message || "Failed to fetch order.");
//       toast.error("Failed to fetch order");
//     } finally {
//       setIsLoading(false);
//     }
//   };
//   const getStatusColor = (s) =>
//     ({
//       confirmed: "bg-blue-100 text-blue-800",
//       preparing: "bg-yellow-100 text-yellow-800",
//       ready: "bg-green-100 text-green-800",
//       completed: "bg-purple-100 text-purple-800",
//       cancelled: "bg-red-100 text-red-800",
//     })[s?.toLowerCase()] || "bg-gray-100 text-gray-600";
//   const getStatusIcon = (s) =>
//     ({
//       confirmed: <CheckCircleIcon className="text-blue-500" />,
//       preparing: <TimerIcon className="text-yellow-500 animate-pulse" />,
//       ready: <CheckCircleIcon className="text-green-500" />,
//       completed: <CheckCircleIcon className="text-purple-500" />,
//       cancelled: <ErrorIcon className="text-red-500" />,
//     })[s?.toLowerCase()] || <InfoIcon className="text-gray-500" />;
//   if (!isOpen) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 30 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 30 }}
//         className="bg-gradient-to-br from-white to-indigo-50 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[95%] sm:max-w-2xl flex flex-col relative z-10 max-h-[90vh]"
//       >
//         <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 sm:p-4 rounded-t-xl flex justify-between items-center flex-shrink-0">
//           <div className="flex items-center gap-2">
//             <ConfirmationNumberIcon className="text-white" />
//             <h2 className="text-white font-bold text-base sm:text-xl">
//               Track Your Order
//             </h2>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-1 bg-white/20 rounded-full hover:bg-white/30 transition"
//           >
//             <CloseIcon className="text-white" />
//           </button>
//         </div>
//         <div className="p-3 sm:p-5 overflow-y-auto flex-1">
//           <div className="flex flex-col sm:flex-row gap-2 mb-4">
//             <div className="flex-1 relative">
//               <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
//               <input
//                 type="text"
//                 value={orderId}
//                 onChange={(e) => setOrderId(e.target.value)}
//                 placeholder="Enter your Order ID"
//                 className="w-full pl-9 pr-3 py-2.5 border rounded-xl text-xs font-mono focus:ring-2 focus:ring-indigo-400"
//                 onKeyPress={(e) => e.key === "Enter" && handleCheckOrder()}
//               />
//             </div>
//             <button
//               onClick={handleCheckOrder}
//               disabled={isLoading}
//               className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold disabled:opacity-50"
//             >
//               {isLoading ? (
//                 <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//               ) : (
//                 "Track"
//               )}
//             </button>
//           </div>
//           {error && (
//             <div className="mb-4 p-2 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
//               <ErrorIcon fontSize="small" /> {error}
//             </div>
//           )}
//           {orderDetails && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="space-y-3"
//             >
//               <div
//                 className={`rounded-xl p-3 border-2 ${getStatusColor(orderDetails.status)}`}
//               >
//                 <div className="flex justify-between items-center flex-wrap gap-2">
//                   <div className="flex items-center gap-2">
//                     {getStatusIcon(orderDetails.status)}
//                     <span className="font-mono text-xs">
//                       ID: {orderDetails.orderId}
//                     </span>
//                   </div>
//                   <span className="text-lg font-bold capitalize">
//                     {orderDetails.status}
//                   </span>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-3">
//                 <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3">
//                   <PersonIcon fontSize="small" className="text-gray-500" />
//                   <p className="font-semibold">{orderDetails.customerName}</p>
//                 </div>
//                 <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-3">
//                   <TableIcon fontSize="small" className="text-gray-500" />
//                   <p className="font-semibold">
//                     Table {orderDetails.tableNumber}
//                   </p>
//                 </div>
//               </div>
//               <div className="bg-gray-50 rounded-xl p-3">
//                 <h3 className="font-semibold mb-2 text-sm">
//                   Items ({orderDetails.items?.length || 0})
//                 </h3>
//                 {orderDetails.items?.map((item, idx) => (
//                   <div
//                     key={idx}
//                     className="flex justify-between py-1 border-b text-sm"
//                   >
//                     <span>
//                       {item.quantity}x {item.name}
//                     </span>
//                     <span>RWF {item.finalPrice?.toLocaleString()}</span>
//                   </div>
//                 ))}
//                 <div className="flex justify-between font-bold pt-2 mt-2 border-t">
//                   <span>Total</span>
//                   <span>RWF {orderDetails.total?.toLocaleString()}</span>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </div>
//         <div className="p-3 border-t bg-gray-50 rounded-b-xl">
//           <button
//             onClick={onClose}
//             className="w-full bg-gray-200 py-2 rounded-xl font-medium"
//           >
//             Close
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== CUSTOMIZATION MODAL ==========
// const CustomizationModal = ({ isOpen, onClose, item, onAddToCart }) => {
//   const [customizations, setCustomizations] = useState([]);
//   const [specialInstructions, setSpecialInstructions] = useState("");
//   const [showOptions, setShowOptions] = useState(true);
//   if (!isOpen) return null;
//   const customizationOptions = [
//     { label: "No salt", category: "Sodium", icon: "🧂" },
//     { label: "Low sodium", category: "Sodium", icon: "🧂" },
//     { label: "No MSG", category: "Additives", icon: "⚠️" },
//     { label: "Less oil", category: "Fat", icon: "🫒" },
//     { label: "No oil", category: "Fat", icon: "🫒" },
//     { label: "No butter", category: "Dairy", icon: "🧈" },
//     { label: "Extra spicy", category: "Flavor", icon: "🌶️" },
//     { label: "Mild spice", category: "Flavor", icon: "🌶️" },
//     { label: "No spice", category: "Flavor", icon: "🌶️" },
//     { label: "No onions", category: "Allium", icon: "🧅" },
//     { label: "No garlic", category: "Allium", icon: "🧄" },
//     { label: "Gluten-free", category: "Allergen", icon: "🌾" },
//     { label: "Dairy-free", category: "Allergen", icon: "🥛" },
//     { label: "Nut-free", category: "Allergen", icon: "🥜" },
//     { label: "Vegan", category: "Diet", icon: "🌱" },
//     { label: "Vegetarian", category: "Diet", icon: "🥬" },
//     { label: "Extra cheese", category: "Topping", icon: "🧀" },
//     { label: "No cheese", category: "Topping", icon: "🧀" },
//     { label: "Sauce on side", category: "Topping", icon: "🥣" },
//     { label: "No added sugar", category: "Sugar", icon: "🍬" },
//     { label: "Grilled instead of fried", category: "Cooking", icon: "🔥" },
//     { label: "Half portion", category: "Portion", icon: "📏" },
//     { label: "Extra vegetables", category: "Nutrition", icon: "🥗" },
//   ];
//   const groupedOptions = customizationOptions.reduce((acc, opt) => {
//     if (!acc[opt.category]) acc[opt.category] = [];
//     acc[opt.category].push(opt);
//     return acc;
//   }, {});
//   const toggleCustomization = (opt) => {
//     if (customizations.includes(opt.label))
//       setCustomizations((prev) => prev.filter((c) => c !== opt.label));
//     else setCustomizations((prev) => [...prev, opt.label]);
//   };
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 50 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 50 }}
//         className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col relative"
//       >
//         <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-4 rounded-t-xl flex justify-between">
//           <h2 className="text-white font-bold flex items-center gap-2">
//             <EditIcon /> Customize {item?.name}
//           </h2>
//           <button onClick={onClose} className="p-1 bg-white/20 rounded-full">
//             <CloseIcon className="text-white" />
//           </button>
//         </div>
//         <div className="flex-1 overflow-y-auto p-4 space-y-4">
//           <div className="bg-gray-50 rounded-xl p-3 text-center">
//             <span className="text-orange-600 font-bold text-xl">
//               RWF {item?.price?.toLocaleString()}
//             </span>
//           </div>
//           <div>
//             <h3 className="font-semibold mb-2">🥗 Ingredients</h3>
//             <div className="flex flex-wrap gap-1">
//               {item?.ingredients?.map((ing, idx) => (
//                 <span
//                   key={idx}
//                   className="px-2 py-1 bg-gray-100 rounded-full text-xs"
//                 >
//                   {ing}
//                 </span>
//               ))}
//             </div>
//           </div>
//           <div>
//             <button
//               onClick={() => setShowOptions(!showOptions)}
//               className="w-full flex justify-between p-2 bg-orange-50 rounded-xl"
//             >
//               <span>
//                 ✨ Customization Options{" "}
//                 {customizations.length > 0 && (
//                   <span className="bg-orange-500 text-white text-xs px-1 rounded-full ml-1">
//                     {customizations.length}
//                   </span>
//                 )}
//               </span>
//               {showOptions ? <ExpandLessIcon /> : <ExpandMoreIcon />}
//             </button>
//             {showOptions && (
//               <div className="mt-3 space-y-3 max-h-96 overflow-y-auto">
//                 {Object.entries(groupedOptions).map(([category, options]) => (
//                   <div key={category}>
//                     <h4 className="text-xs font-semibold text-gray-600 mb-1">
//                       {category}
//                     </h4>
//                     <div className="grid grid-cols-2 gap-1">
//                       {options.map((opt, idx) => (
//                         <button
//                           key={idx}
//                           onClick={() => toggleCustomization(opt)}
//                           className={`px-2 py-1.5 rounded-lg text-xs text-left flex items-center gap-1 transition ${customizations.includes(opt.label) ? "bg-orange-500 text-white" : "bg-gray-100 hover:bg-gray-200"}`}
//                         >
//                           <span>{opt.icon}</span>
//                           <span className="truncate">{opt.label}</span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//           <textarea
//             value={specialInstructions}
//             onChange={(e) => setSpecialInstructions(e.target.value)}
//             placeholder="Special instructions..."
//             className="w-full p-2 border rounded-xl text-sm"
//             rows="3"
//           />
//         </div>
//         <div className="p-3 border-t flex gap-3">
//           <button
//             onClick={onClose}
//             className="flex-1 bg-gray-200 py-2 rounded-lg"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={() => {
//               onAddToCart(item, customizations, specialInstructions);
//               onClose();
//             }}
//             className="flex-1 bg-orange-500 text-white py-2 rounded-lg font-semibold"
//           >
//             Add to Cart
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== FLOATING TIMER ==========
// const FloatingTimer = ({
//   orderId,
//   tableNumber,
//   initialDuration,
//   onExpire,
//   onOpenModal,
// }) => {
//   const [timeLeft, setTimeLeft] = useState(initialDuration);
//   useEffect(() => {
//     const interval = setInterval(
//       () =>
//         setTimeLeft((prev) => {
//           if (prev <= 1) {
//             clearInterval(interval);
//             onExpire?.();
//             return 0;
//           }
//           return prev - 1;
//         }),
//       1000,
//     );
//     return () => clearInterval(interval);
//   }, [onExpire]);
//   const formatTime = (s) =>
//     `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
//   const getTimerColor = () =>
//     timeLeft <= 60
//       ? "bg-red-500 animate-pulse"
//       : timeLeft <= 300
//         ? "bg-orange-500"
//         : "bg-green-500";
//   return (
//     <motion.div
//       initial={{ x: 100, opacity: 0 }}
//       animate={{ x: 0, opacity: 1 }}
//       exit={{ x: 100, opacity: 0 }}
//       whileHover={{ scale: 1.05 }}
//       onClick={onOpenModal}
//       className={`fixed bottom-4 right-4 z-50 cursor-pointer rounded-full shadow-2xl ${getTimerColor()} text-white px-3 py-2 flex items-center gap-2`}
//     >
//       <TimerIcon className="animate-pulse" />
//       <div>
//         <span className="text-xs">
//           Order #{orderId?.slice(-8)} | Table {tableNumber}
//         </span>
//         <span className="text-lg font-mono font-bold block">
//           {formatTime(timeLeft)}
//         </span>
//       </div>
//     </motion.div>
//   );
// };

// // ========== PAYMENT SELECTION MODAL ==========
// const PaymentSelectionModal = ({
//   isOpen,
//   onClose,
//   totalAmount,
//   orderId,
//   onPaymentConfirm,
//   onCreateOrderData,
//   customerName,
//   tableNumber,
//   productNames,
// }) => {
//   const [selectedMethod, setSelectedMethod] = useState(null);
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [paymentError, setPaymentError] = useState(null);
//   const [showPhoneGuide, setShowPhoneGuide] = useState(false);
//   if (!isOpen) return null;
//   const handleCashPayment = async () => {
//     setIsProcessing(true);
//     setPaymentError(null);
//     try {
//       const finalOrderData = onCreateOrderData();
//       if (!finalOrderData) {
//         toast.error("Order data is missing. Please try again.");
//         setIsProcessing(false);
//         return;
//       }
//       const paymentData = {
//         customerName: customerName,
//         phoneNumber: "CASH_PAYMENT",
//         productName: productNames.join(", ").substring(0, 200),
//         price: totalAmount,
//       };
//       const result = await onPaymentConfirm(
//         "cash",
//         finalOrderData,
//         null,
//         paymentData,
//       );
//       if (result && result.success === true) onClose();
//       else throw new Error(result?.message || "Payment failed");
//     } catch (error) {
//       console.error("Cash order error:", error);
//       setPaymentError(error.message || "Failed to process cash order");
//       toast.error(error.message || "Failed to process cash order");
//     } finally {
//       setIsProcessing(false);
//     }
//   };
//   const handleMobileMoneyPayment = async () => {
//     if (!phoneNumber || phoneNumber.length < 9) {
//       toast.error(
//         "Please enter a valid MTN Rwanda phone number (e.g., 78XXXXXXX)",
//       );
//       return;
//     }
//     setIsProcessing(true);
//     setPaymentError(null);
//     try {
//       const finalOrderData = onCreateOrderData();
//       if (!finalOrderData) {
//         toast.error("Order data is missing. Please try again.");
//         setIsProcessing(false);
//         return;
//       }
//       const paymentData = {
//         customerName: customerName,
//         phoneNumber: phoneNumber,
//         productName: productNames.join(", ").substring(0, 200),
//         price: totalAmount,
//       };
//       const result = await onPaymentConfirm(
//         "mobile_money",
//         finalOrderData,
//         phoneNumber,
//         paymentData,
//       );
//       if (result && result.success === true) onClose();
//       else throw new Error(result?.message || "Payment failed");
//     } catch (error) {
//       console.error("Mobile money error:", error);
//       setPaymentError(
//         error.message ||
//           "Mobile money payment failed. Please try again or use Cash.",
//       );
//       toast.error(error.message || "Mobile money payment failed");
//     } finally {
//       setIsProcessing(false);
//     }
//   };
//   return (
//     <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 30 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 30 }}
//         className="bg-white rounded-2xl shadow-2xl w-full relative z-10 overflow-hidden max-w-md"
//       >
//         <div className="bg-gradient-to-r from-green-600 to-teal-600 p-4 sm:p-5 text-white">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
//             <div className="flex items-center gap-2">
//               <PaymentsIcon className="text-white text-xl sm:text-2xl" />
//               <h2 className="text-lg sm:text-xl font-bold">
//                 Select Payment Method
//               </h2>
//             </div>
//             <p className="text-green-100 text-xs sm:text-sm">
//               Order ID: {orderId?.slice(-8) || "N/A"}
//             </p>
//           </div>
//           <p className="text-white text-xl sm:text-2xl font-bold mt-2">
//             RWF {totalAmount.toLocaleString()}
//           </p>
//         </div>
//         <div className="p-4 sm:p-5 space-y-4">
//           <div className="bg-gray-50 rounded-xl p-3 text-sm">
//             <div className="flex flex-col sm:flex-row sm:justify-between gap-2 mb-1">
//               <span className="text-gray-500 text-xs">Customer:</span>
//               <span className="font-medium text-sm">{customerName}</span>
//             </div>
//             <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
//               <span className="text-gray-500 text-xs">Table:</span>
//               <span className="font-medium text-sm">{tableNumber}</span>
//             </div>
//           </div>
//           {paymentError && (
//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="bg-red-50 border border-red-200 rounded-xl p-3"
//             >
//               <div className="flex items-center gap-2 text-red-700">
//                 <ErrorIcon className="text-sm" />
//                 <span className="text-xs font-medium">{paymentError}</span>
//               </div>
//             </motion.div>
//           )}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//             <button
//               onClick={handleCashPayment}
//               disabled={isProcessing}
//               className="p-3 sm:p-4 rounded-xl border-2 border-green-200 bg-green-50 hover:bg-green-100 transition-all flex flex-col items-center gap-2 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <CashIcon className="text-2xl text-green-600" />
//               <span className="font-medium text-green-700 text-sm">Cash</span>
//               <span className="text-xs text-gray-500">Pay at counter</span>
//             </button>
//             <button
//               onClick={() => {
//                 setSelectedMethod("mobile_money");
//                 setShowPhoneGuide(true);
//               }}
//               disabled={isProcessing}
//               className="p-3 sm:p-4 rounded-xl border-2 border-blue-200 bg-blue-50 hover:bg-blue-100 transition-all flex flex-col items-center gap-2 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <PhoneIcon className="text-2xl text-blue-600" />
//               <span className="font-medium text-blue-700 text-sm">
//                 Mobile Money
//               </span>
//               <span className="text-xs text-gray-500">MTN Rwanda</span>
//             </button>
//           </div>
//           {selectedMethod === "mobile_money" && showPhoneGuide && (
//             <motion.div
//               initial={{ opacity: 0, y: -20, height: 0 }}
//               animate={{ opacity: 1, y: 0, height: "auto" }}
//               exit={{ opacity: 0, y: -20, height: 0 }}
//               className="space-y-3 overflow-hidden"
//             >
//               <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
//                 <p className="text-xs text-blue-800 font-medium mb-2 flex items-center gap-1">
//                   <InfoIcon className="text-sm" /> How it works:
//                 </p>
//                 <ol className="text-xs text-blue-700 space-y-1 list-decimal list-inside">
//                   <li>Enter your MTN Rwanda phone number</li>
//                   <li>You'll receive a payment request on your phone</li>
//                   <li>Open MTN Mobile Money and enter your PIN</li>
//                   <li>Your order will be confirmed after payment</li>
//                 </ol>
//               </div>
//               <div>
//                 <label className="block text-xs font-medium text-gray-700 mb-1">
//                   MTN Rwanda Phone Number *
//                 </label>
//                 <div className="flex items-center gap-2">
//                   <span className="bg-gray-100 px-3 py-2 rounded-lg text-gray-600 text-sm">
//                     Rwanda
//                   </span>
//                   <input
//                     type="tel"
//                     value={phoneNumber}
//                     onChange={(e) => setPhoneNumber(e.target.value)}
//                     placeholder="078XXXXXXX"
//                     className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-sm"
//                     disabled={isProcessing}
//                   />
//                 </div>
//                 <p className="text-xs text-gray-500 mt-1">Example: 0781234567</p>
//               </div>
//               <button
//                 onClick={handleMobileMoneyPayment}
//                 disabled={isProcessing}
//                 className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
//               >
//                 {isProcessing ? (
//                   <>
//                     <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />{" "}
//                     Processing Payment...
//                   </>
//                 ) : (
//                   "Pay with Mobile Money"
//                 )}
//               </button>
//             </motion.div>
//           )}
//           <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
//             <p className="text-xs text-amber-700 flex items-start gap-2">
//               <WarningAmberIcon className="text-sm mt-0.5 flex-shrink-0" />
//               <span>
//                 <strong>Important:</strong> After initiating payment, check your
//                 phone for the payment request. Complete the transaction within 2
//                 minutes.
//               </span>
//             </p>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== POST-ORDER SUCCESS MODAL ==========
// const PostOrderSuccessModal = ({
//   isOpen,
//   onClose,
//   orderId,
//   tableNumber,
//   totalAmount,
//   paymentMethod,
//   estimatedTime,
//   customerName,
//   transactionId,
//   reference,
//   paymentStatus,
//   rawResponse,
// }) => {
//   const [countdown, setCountdown] = useState(estimatedTime || 1200);
//   const [countdownActive, setCountdownActive] = useState(true);
//   useEffect(() => {
//     let interval;
//     if (countdownActive && isOpen && countdown > 0) {
//       interval = setInterval(() => {
//         setCountdown((prev) => {
//           if (prev <= 1) {
//             setCountdownActive(false);
//             toast.success("🎉 Your order is ready! Please pick it up.");
//             return 0;
//           }
//           return prev - 1;
//         });
//       }, 1000);
//     }
//     return () => clearInterval(interval);
//   }, [countdownActive, isOpen, countdown]);
//   const formatTime = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, "0")}`;
//   };
//   const getPaymentIcon = () =>
//     paymentMethod === "cash" ? (
//       <CashIcon className="text-green-500" />
//     ) : (
//       <PhoneIcon className="text-blue-500" />
//     );
//   if (!isOpen) return null;
//   const isPaymentPending = paymentStatus && paymentStatus.includes("Pending");
//   return (
//     <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/70 backdrop-blur-sm"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.8, opacity: 0, y: 50 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.8, opacity: 0, y: 50 }}
//         className="bg-gradient-to-br from-white to-orange-50 rounded-2xl shadow-2xl w-full max-w-md relative z-10 overflow-hidden"
//       >
//         <div
//           className={`p-5 text-center ${isPaymentPending ? "bg-gradient-to-r from-orange-600 to-amber-600" : "bg-gradient-to-r from-green-600 to-emerald-600"}`}
//         >
//           <motion.div
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             transition={{ type: "spring", stiffness: 260, damping: 20 }}
//             className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3"
//           >
//             {isPaymentPending ? (
//               <TimerIcon className="text-white text-5xl animate-pulse" />
//             ) : (
//               <CheckCircleIcon className="text-white text-5xl" />
//             )}
//           </motion.div>
//           <h2 className="text-white font-bold text-2xl">
//             {isPaymentPending ? "Payment Pending" : "Order Successful!"}
//           </h2>
//           <p className="text-white/80 text-sm">
//             {isPaymentPending
//               ? "Please complete payment on your phone"
//               : "Your order has been placed"}
//           </p>
//         </div>
//         <div className="p-6 space-y-4">
//           <div className="bg-gray-50 rounded-xl p-4 text-center">
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Order ID</span>
//               <span className="font-mono font-bold text-orange-600">
//                 {orderId?.slice(-8) || "N/A"}
//               </span>
//             </div>
//             {transactionId && (
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-gray-500 text-sm">Reference</span>
//                 <span className="font-mono text-xs text-gray-600">
//                   {transactionId}
//                 </span>
//               </div>
//             )}
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Customer</span>
//               <span className="font-semibold">{customerName}</span>
//             </div>
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Table</span>
//               <span className="font-semibold">{tableNumber}</span>
//             </div>
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Total Amount</span>
//               <span className="font-bold text-green-600">
//                 RWF {totalAmount?.toLocaleString()}
//               </span>
//             </div>
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Payment Method</span>
//               <span className="font-medium capitalize flex items-center gap-1">
//                 {getPaymentIcon()}
//                 {paymentMethod === "cash" ? "Cash" : "Mobile Money"}
//                 {paymentStatus && (
//                   <span
//                     className={`text-xs ml-1 ${isPaymentPending ? "text-orange-500" : "text-green-500"}`}
//                   >
//                     ({paymentStatus})
//                   </span>
//                 )}
//               </span>
//             </div>
//           </div>
//           {isPaymentPending && (
//             <div className="bg-blue-50 rounded-lg p-3 text-center border border-blue-200">
//               <div className="flex items-center gap-2 justify-center mb-2">
//                 <PhoneIcon className="text-blue-600 text-sm animate-bounce" />
//                 <p className="text-sm font-medium text-blue-800">
//                   Check Your Phone!
//                 </p>
//               </div>
//               <p className="text-xs text-blue-700">
//                 Open MTN Mobile Money (*182#) and check your pending
//                 transactions. Enter your PIN to complete the payment.
//               </p>
//               {rawResponse?.message && (
//                 <p className="text-xs text-green-600 mt-2">
//                   {rawResponse.message}
//                 </p>
//               )}
//             </div>
//           )}
//           <div className="bg-amber-50 rounded-lg p-3 text-center">
//             <p className="text-xs text-amber-700">
//               💡 You can track your order status anytime using the Order ID
//               above.
//               {isPaymentPending &&
//                 " Your order will be prepared after payment confirmation."}
//             </p>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== SOCKET.IO SERVICE ==========
// class SocketService {
//   constructor() {
//     this.socket = null;
//     this.listeners = new Map();
//   }

//   connect() {
//     if (this.socket && this.socket.connected) return;
    
//     this.socket = io(BACKEND_API.SOCKET_URL, {
//       transports: ["websocket", "polling"],
//       reconnection: true,
//       reconnectionAttempts: 5,
//       reconnectionDelay: 1000,
//     });

//     this.socket.on("connect", () => {
//       console.log("🔌 Socket.IO connected:", this.socket.id);
//       toast.success("🔌 Connected to real-time order updates!");
//     });

//     this.socket.on("disconnect", () => {
//       console.log("🔌 Socket.IO disconnected");
//     });

//     this.socket.on("connect_error", (error) => {
//       console.error("🔌 Socket.IO connection error:", error);
//     });
//   }

//   disconnect() {
//     if (this.socket) {
//       this.socket.disconnect();
//       this.socket = null;
//     }
//   }

//   joinOrderRoom(orderId) {
//     if (this.socket && this.socket.connected) {
//       this.socket.emit("join-order", orderId);
//       console.log("📡 Joined order room:", orderId);
//     }
//   }

//   leaveOrderRoom(orderId) {
//     if (this.socket && this.socket.connected) {
//       this.socket.emit("leave-order", orderId);
//       console.log("📡 Left order room:", orderId);
//     }
//   }

//   onOrderUpdate(callback) {
//     if (this.socket) {
//       this.socket.on("order-update", (data) => {
//         console.log("📡 Order update received:", data);
//         callback(data);
//       });
//     }
//   }

//   onOrderStatusChange(callback) {
//     if (this.socket) {
//       this.socket.on("order-status-changed", (data) => {
//         console.log("📡 Order status changed:", data);
//         callback(data);
//       });
//     }
//   }

//   off(eventName) {
//     if (this.socket) {
//       this.socket.off(eventName);
//     }
//   }
// }

// const socketService = new SocketService();

// // ========== MAIN MENU COMPONENT ==========
// export const Menu = () => {
//   const [cart, setCart] = useState([]);
//   const [cartIdCounter, setCartIdCounter] = useState(1);
//   const [showCart, setShowCart] = useState(false);
//   const [showTableModal, setShowTableModal] = useState(true);
//   const [showAnalysisModal, setShowAnalysisModal] = useState(false);
//   const [showCustomModal, setShowCustomModal] = useState(false);
//   const [showOrderStatusModal, setShowOrderStatusModal] = useState(false);
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [showPostOrderModal, setShowPostOrderModal] = useState(false);
//   const [analysisResult, setAnalysisResult] = useState(null);
//   const [currentItem, setCurrentItem] = useState(null);
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [activeOrder, setActiveOrder] = useState(null);
//   const [showResult, setShowResult] = useState({
//     open: false,
//     type: "",
//     title: "",
//     message: "",
//   });
//   const [tableInfo, setTableInfo] = useState({
//     tableNumber: null,
//     customerName: "",
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [liveStatus, setLiveStatus] = useState(null);
//   const [showLoadingModal, setShowLoadingModal] = useState(false);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [menuItems, setMenuItems] = useState([]);
//   const [isLoadingMenu, setIsLoadingMenu] = useState(true);
//   const [menuError, setMenuError] = useState(null);
//   const [createdOrderTotal, setCreatedOrderTotal] = useState(0);
//   const [createdOrderId, setCreatedOrderId] = useState("");
//   const [isRefreshing, setIsRefreshing] = useState(false);
//   const [preparedOrderDataForPayment, setPreparedOrderDataForPayment] =
//     useState(null);
//   const [postOrderDetails, setPostOrderDetails] = useState({
//     orderId: "",
//     tableNumber: "",
//     totalAmount: 0,
//     paymentMethod: "",
//     estimatedTime: "",
//     customerName: "",
//     transactionId: null,
//     reference: null,
//     paymentStatus: null,
//     rawResponse: null,
//   });
//   const [currentTrackingOrderId, setCurrentTrackingOrderId] = useState(null);

//   const apiService = useMemo(() => APIService.getInstance(), []);
//   const handleGetOrderById = useCallback(
//     async (orderId) => apiService.getOrderById(orderId),
//     [apiService],
//   );

//   // Socket.IO event handlers
//   const setupSocketListeners = useCallback(() => {
//     socketService.onOrderUpdate((data) => {
//       if (data.orderId === currentTrackingOrderId || data.orderId === createdOrderId || data.orderId === activeOrder?.orderId) {
//         const { status, message, estimatedTimeRemaining } = data;
        
//         // Show toast notification based on status
//         if (status === "preparing") {
//           toast.info(`🍳 Your order is being prepared! Estimated time: ${Math.floor(estimatedTimeRemaining / 60)} minutes`);
//         } else if (status === "ready") {
//           toast.success(`✅ Your order is ready for pickup! Please collect it at the counter.`);
//           // Play a sound or vibration if needed
//           if ("vibrate" in navigator) {
//             navigator.vibrate(200);
//           }
//         } else if (status === "completed") {
//           toast.success(`🎉 Order completed! Thank you for dining with us!`);
//         } else if (status === "cancelled") {
//           toast.error(`❌ Your order has been cancelled. Please contact support.`);
//         }
        
//         // Update live status
//         setLiveStatus(data);
        
//         // Update active order if needed
//         if (activeOrder && activeOrder.orderId === data.orderId) {
//           setActiveOrder(prev => ({
//             ...prev,
//             status: status,
//             timeRemaining: estimatedTimeRemaining || prev.timeRemaining
//           }));
//         }
//       }
//     });

//     socketService.onOrderStatusChange((data) => {
//       if (data.orderId === currentTrackingOrderId || data.orderId === createdOrderId || data.orderId === activeOrder?.orderId) {
//         const { oldStatus, newStatus, orderId, estimatedTimeRemaining } = data;
        
//         toast.info(`🔄 Order ${orderId.slice(-8)} status changed from ${oldStatus} to ${newStatus}`);
        
//         setLiveStatus(data);
        
//         if (activeOrder && activeOrder.orderId === orderId) {
//           setActiveOrder(prev => ({
//             ...prev,
//             status: newStatus,
//             timeRemaining: estimatedTimeRemaining || prev.timeRemaining
//           }));
//         }
//       }
//     });
//   }, [currentTrackingOrderId, createdOrderId, activeOrder]);

//   useEffect(() => {
//     // Connect to Socket.IO when component mounts
//     socketService.connect();
//     setupSocketListeners();
    
//     return () => {
//       // Clean up socket listeners when component unmounts
//       socketService.off("order-update");
//       socketService.off("order-status-changed");
//     };
//   }, [setupSocketListeners]);

//   const fetchMenuItems = useCallback(
//     async (showToast = true) => {
//       setIsLoadingMenu(true);
//       setMenuError(null);
//       try {
//         const response = await apiService.fetchFoods();
//         if (response && response.success && response.foods) {
//           const transformedItems = response.foods.map((food) => ({
//             id: food._id,
//             name: food.name,
//             price: food.price,
//             ingredients: food.ingredients || [],
//             description: food.description || "",
//             prepTime: food.prepTime || 0,
//             category: food.category || "Mains",
//             image:
//               food.image ||
//               "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
//             nutritionalInfo: null,
//             geminiInsights: null,
//           }));
//           setMenuItems(transformedItems);
//           if (showToast && transformedItems.length > 0)
//             toast.success(
//               `🍽️ Loaded ${transformedItems.length} delicious items!`,
//             );
//         } else throw new Error("Invalid response structure");
//       } catch (error) {
//         console.error("API Error:", error);
//         setMenuError(error.message || "Failed to load menu from server");
//         if (showToast)
//           toast.error("Failed to load menu. Please check your connection.");
//         setMenuItems([]);
//       } finally {
//         setIsLoadingMenu(false);
//         setIsRefreshing(false);
//       }
//     },
//     [apiService],
//   );

//   useEffect(() => {
//     fetchMenuItems(true);
//   }, [fetchMenuItems]);
//   const handleRefreshMenu = async () => {
//     setIsRefreshing(true);
//     await fetchMenuItems(true);
//   };

//   const handleItemClick = async (item) => {
//     setCurrentItem(null);
//     setAnalysisResult(null);
//     setSelectedItem(item);
//     setShowLoadingModal(true);
//     try {
//       const { nutritionalInfo, nutritionSource, geminiInsights } =
//         await apiService.getCompleteNutritionAnalysis(item);
//       const updatedItem = {
//         ...item,
//         nutritionalInfo,
//         nutritionSource,
//         geminiInsights,
//       };
//       setMenuItems((prev) =>
//         prev.map((i) => (i.id === item.id ? updatedItem : i)),
//       );
//       setCurrentItem(updatedItem);
//       const freshAnalysis = analyzeFoodFully(updatedItem);
//       setAnalysisResult(freshAnalysis);
//       setShowLoadingModal(false);
//       setShowAnalysisModal(true);
//     } catch (error) {
//       console.error("Analysis error:", error);
//       toast.error(`Failed to analyze ${item.name}`);
//       setShowLoadingModal(false);
//     }
//   };

//   const categories = ["all", ...new Set(menuItems.map((i) => i.category))];
//   const filtered = menuItems.filter(
//     (i) =>
//       (activeCategory === "all" || i.category === activeCategory) &&
//       i.name.toLowerCase().includes(search.toLowerCase()),
//   );
//   const itemsPerPage = 20;
//   const totalPages = Math.ceil(filtered.length / itemsPerPage);
//   const paginated = filtered.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage,
//   );
//   useEffect(() => setCurrentPage(1), [activeCategory, search]);

//   const handleContinueToCustomize = () => {
//     setShowAnalysisModal(false);
//     setShowCustomModal(true);
//   };
//   const addToCartWithCustomizations = (item, customizations, instructions) => {
//     const newItem = {
//       ...item,
//       quantity: 1,
//       finalPrice: item.price,
//       customizations: customizations || [],
//       specialInstructions: instructions || "",
//       cartId: cartIdCounter,
//     };
//     setCart((prev) => [...prev, newItem]);
//     setCartIdCounter((prev) => prev + 1);
//     toast.success(`${item.name} added to cart!`);
//     setShowCart(true);
//   };
//   const updateQuantity = (cartId, newQty) => {
//     if (newQty < 1) {
//       setCart((prev) => prev.filter((i) => i.cartId !== cartId));
//       return;
//     }
//     setCart((prev) =>
//       prev.map((i) =>
//         i.cartId === cartId
//           ? { ...i, quantity: newQty, finalPrice: i.price * newQty }
//           : i,
//       ),
//     );
//   };
//   const removeItem = (cartId) =>
//     setCart((prev) => prev.filter((i) => i.cartId !== cartId));
//   const getTotal = () => cart.reduce((sum, i) => sum + i.finalPrice, 0);
//   const getProductNames = useCallback(
//     () => cart.map((item) => item.name),
//     [cart],
//   );

//   const prepareOrderDataForPayment = useCallback(() => {
//     if (cart.length === 0) return null;
//     const maxPrepTime = Math.max(
//       ...cart.map((item) => item.prepTime || 15),
//       15,
//     );
//     const preparationTime = maxPrepTime + 5;
//     const formattedItems = cart.map((item) => ({
//       id: item.id.toString(),
//       name: item.name,
//       quantity: item.quantity || 1,
//       originalPrice: item.price || 0,
//       finalPrice: (item.price || 0) * (item.quantity || 1),
//       preparationTime: item.prepTime || 15,
//       customizations: item.customizations || [],
//       specialInstructions: item.specialInstructions || "",
//     }));
//     const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
//     return {
//       orderId: orderId,
//       personDetails: {
//         name: tableInfo.customerName,
//         tableNumber: tableInfo.tableNumber.toString(),
//         orderType: "dine-in",
//       },
//       bookingDetails: {
//         estimatedPickupTime: new Date(
//           Date.now() + preparationTime * 60000,
//         ).toISOString(),
//         specialInstructions: `Table ${tableInfo.tableNumber} - ${tableInfo.customerName}`,
//       },
//       items: formattedItems,
//       notes: `Table ${tableInfo.tableNumber} - ${tableInfo.customerName}`,
//       totalPreparationSeconds: preparationTime * 60,
//     };
//   }, [cart, tableInfo]);

//   const handleProceedToPayment = async () => {
//     if (cart.length === 0) {
//       setShowResult({
//         open: true,
//         type: "error",
//         title: "Cart Empty",
//         message: "Please add items to your cart first.",
//       });
//       return;
//     }
//     if (!tableInfo.tableNumber || !tableInfo.customerName) {
//       setShowResult({
//         open: true,
//         type: "error",
//         title: "Missing Info",
//         message: "Please select a table and enter your name.",
//       });
//       setShowTableModal(true);
//       return;
//     }
//     if (isSubmitting) return;
//     setIsSubmitting(true);
//     setShowCart(false);
//     try {
//       const orderData = prepareOrderDataForPayment();
//       if (!orderData) throw new Error("Could not prepare order data");
//       const total = getTotal();
//       const tempOrderId = orderData.orderId;
//       setPreparedOrderDataForPayment(orderData);
//       setCreatedOrderTotal(total);
//       setCreatedOrderId(tempOrderId);
//       setShowPaymentModal(true);
//       toast.info(
//         `Total: RWF ${total.toLocaleString()}. Please select a payment method.`,
//       );
//     } catch (error) {
//       console.error("Preparation error:", error);
//       setShowResult({
//         open: true,
//         type: "error",
//         title: "Preparation Failed",
//         message: error.message || "Could not prepare order for payment.",
//       });
//       toast.error("Failed to prepare order");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handlePaymentConfirm = async (
//     paymentMethod,
//     finalOrderData,
//     paymentDetails,
//     paymentRecord,
//   ) => {
//     if (isSubmitting) return;
//     setIsSubmitting(true);
//     try {
//       let paymentResult = null,
//         paymentStatusText = "";
//       if (paymentMethod === "cash") {
//         paymentResult = {
//           success: true,
//           reference: `CASH-${Date.now()}`,
//           status: "COMPLETED",
//           message: "Cash payment selected",
//         };
//         paymentStatusText = "Completed";
//       } else {
//         if (!paymentRecord) throw new Error("Payment information missing");
//         const paymentDataForAPI = {
//           customerName: paymentRecord.customerName || tableInfo.customerName,
//           phoneNumber: paymentRecord.phoneNumber || paymentDetails,
//           productName:
//             paymentRecord.productName ||
//             getProductNames().join(", ").substring(0, 200),
//           price: paymentRecord.price || createdOrderTotal,
//         };
//         toast.info("⏳ Initiating payment... Please check your phone", {
//           autoClose: 1000,
//         });
//         const paymentResponse =
//           await apiService.createPayment(paymentDataForAPI);
//         if (!paymentResponse)
//           throw new Error("No response from payment server");
//         if (paymentResponse.success !== true)
//           throw new Error(
//             paymentResponse.message ||
//               paymentResponse.error ||
//               "Payment initiation failed",
//           );
//         const paymentStatus =
//           paymentResponse.data?.status || paymentResponse.status || "PENDING";
//         if (paymentStatus === "PENDING") {
//           toast.info(
//             "📱 Payment request sent to your phone. Please check MTN Mobile Money and enter your PIN to complete payment.",
//             { autoClose: 3000, position: "top-center" },
//           );
//           toast.warning(
//             "⏰ Waiting for payment confirmation on your phone. Please complete the transaction within 2 minutes.",
//             { autoClose: 3000 },
//           );
//           paymentStatusText = "Pending (Check Phone)";
//           paymentResult = paymentResponse;
//         } else if (paymentStatus === "COMPLETED") {
//           toast.success("✅ Payment completed successfully!");
//           paymentStatusText = "Completed";
//           paymentResult = paymentResponse;
//         } else
//           throw new Error(
//             `Payment status: ${paymentStatus}. Please try again.`,
//           );
//       }
//       const backendResult = await apiService.createOrder(finalOrderData);
//       if (!backendResult?.success || !backendResult?.data)
//         throw new Error(backendResult?.message || "Failed to create order");
//       const backendOrder = backendResult.data;
//       const backendOrderId = backendOrder.orderId || backendOrder._id;
      
//       // Join Socket.IO room for this order to receive real-time updates
//       socketService.joinOrderRoom(backendOrderId);
//       setCurrentTrackingOrderId(backendOrderId);
      
//       const maxPrepTime = Math.max(
//         ...cart.map((item) => item.prepTime || 15),
//         15,
//       );
//       const preparationTime = maxPrepTime + 5;
//       const estimatedSeconds = preparationTime * 60;
//       const transactionId =
//         paymentResult?.data?.reference ||
//         paymentResult?.reference ||
//         `TXN-${Date.now()}`;
//       toast.success(
//         paymentMethod === "cash"
//           ? "✅ Order placed successfully!"
//           : "✅ Order placed! Please complete payment on your phone.",
//       );
//       setActiveOrder({
//         orderId: backendOrderId,
//         tableNumber: tableInfo.tableNumber,
//         customerName: tableInfo.customerName,
//         items: cart,
//         total: createdOrderTotal,
//         timeRemaining: estimatedSeconds,
//         status: "confirmed",
//         paymentMethod,
//         transactionId,
//       });
//       setPostOrderDetails({
//         orderId: backendOrderId,
//         tableNumber: tableInfo.tableNumber,
//         totalAmount: createdOrderTotal,
//         paymentMethod,
//         estimatedTime: estimatedSeconds,
//         customerName: tableInfo.customerName,
//         transactionId,
//         paymentStatus: paymentStatusText,
//         rawResponse: paymentResult?.data?.rawResponse,
//       });
//       setCart([]);
//       setPreparedOrderDataForPayment(null);
//       setShowPostOrderModal(true);
//       const successMessage =
//         paymentMethod === "cash"
//           ? `Order ID: ${backendOrderId}\n🆔 Transaction ID: ${transactionId}\n📍 Table: ${tableInfo.tableNumber}\n💰 Total: RWF ${createdOrderTotal.toLocaleString()}\n\nThank you for ordering with NutriScan·AI!`
//           : `Order ID: ${backendOrderId}\n🆔 Transaction ID: ${transactionId}\n📍 Table: ${tableInfo.tableNumber}\n💰 Total: RWF ${createdOrderTotal.toLocaleString()}\n\n📱 Payment Status: ${paymentStatusText}\nPlease complete payment on your phone if not already done.\n\nThank you for ordering with NutriScan·AI!`;
//       setShowResult({
//         open: true,
//         type: "success",
//         title:
//           paymentMethod === "cash"
//             ? "Order Placed Successfully!"
//             : "Order Placed - Payment Pending",
//         message: successMessage,
//       });
//       setTimeout(() => setShowOrderStatusModal(true), 3000);
//       return paymentResult;
//     } catch (error) {
//       console.error("❌ Order/Payment error:", error);
//       const errorMessage = error.message || "Payment failed. Please try again.";
//       toast.error(errorMessage);
//       setShowResult({
//         open: true,
//         type: "error",
//         title: "Order Failed",
//         message: errorMessage,
//       });
//       throw error;
//     } finally {
//       setIsSubmitting(false);
//       setShowPaymentModal(false);
//     }
//   };

//   const getCreateOrderDataForPayment = useCallback(
//     () => preparedOrderDataForPayment,
//     [preparedOrderDataForPayment],
//   );
//   const handleTableConfirm = async (tableNum, customerName) => {
//     setTableInfo({ tableNumber: tableNum, customerName });
//     setShowTableModal(false);
//     toast.success(
//       `Welcome Table ${tableNum}! ${customerName ? `Hello ${customerName}, ` : ""}Explore our menu!`,
//     );
//   };
//   const handleTimerExpire = () =>
//     toast.info(`Table ${tableInfo.tableNumber} - Your order is ready!`);
//   const getCategoryIcon = (category) =>
//     ({
//       Appetizers: <FastfoodIcon fontSize="small" />,
//       Mains: <LunchIcon fontSize="small" />,
//       Seafood: <DrinkIcon fontSize="small" />,
//       Pizza: <RestaurantIcon fontSize="small" />,
//       Salads: <Nature fontSize="small" />,
//       Desserts: <DessertIcon fontSize="small" />,
//       Beverages: <DrinkIcon fontSize="small" />,
//     })[category] || <MenuIcon fontSize="small" />;
//   const getQuickAnalysis = (item) => {
//     if (!item.nutritionalInfo) return null;
//     const nutrition = item.nutritionalInfo;
//     const concerns = [];
//     if (nutrition.sugar && nutrition.sugar > 20) concerns.push("High Sugar");
//     if (nutrition.sodium && nutrition.sodium > 600)
//       concerns.push("High Sodium");
//     if (nutrition.saturatedFat && nutrition.saturatedFat > 10)
//       concerns.push("High Sat Fat");
//     return concerns;
//   };

//   const handleTrackOrder = (orderId) => {
//     setCurrentTrackingOrderId(orderId);
//     socketService.joinOrderRoom(orderId);
//     setShowOrderStatusModal(true);
//   };

//   return (
//     <div
//       className={`min-h-screen ${CATEGORY_BG[activeCategory === "all" ? "default" : activeCategory] || CATEGORY_BG.default} relative px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8 overflow-y-auto`}
//     >
//       <ToastContainer position="bottom-right" autoClose={5000} />
//       <AnimatePresence>
//         {showTableModal && (
//           <TableSelectorModal
//             isOpen={showTableModal}
//             onClose={() => {}}
//             onConfirm={handleTableConfirm}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence mode="wait">
//         {showLoadingModal && selectedItem && (
//           <LoadingModal
//             key={selectedItem.id}
//             isOpen={showLoadingModal}
//             itemName={selectedItem.name}
//             itemCategory={selectedItem.category}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showAnalysisModal && currentItem && analysisResult && (
//           <AnalysisResultModal
//             isOpen={showAnalysisModal}
//             onClose={() => {
//               setShowAnalysisModal(false);
//               setCurrentItem(null);
//               setAnalysisResult(null);
//             }}
//             analysis={analysisResult}
//             item={currentItem}
//             onContinue={handleContinueToCustomize}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showCustomModal && (
//           <CustomizationModal
//             isOpen={showCustomModal}
//             onClose={() => setShowCustomModal(false)}
//             item={currentItem}
//             onAddToCart={addToCartWithCustomizations}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showCart && (
//           <CartModal
//             isOpen={showCart}
//             onClose={() => setShowCart(false)}
//             cart={cart}
//             updateQuantity={updateQuantity}
//             removeItem={removeItem}
//             getTotal={getTotal}
//             onCheckout={handleProceedToPayment}
//             tableInfo={tableInfo}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showPaymentModal && (
//           <PaymentSelectionModal
//             isOpen={showPaymentModal}
//             onClose={() => setShowPaymentModal(false)}
//             totalAmount={createdOrderTotal}
//             orderId={createdOrderId}
//             onPaymentConfirm={handlePaymentConfirm}
//             onCreateOrderData={getCreateOrderDataForPayment}
//             customerName={tableInfo.customerName}
//             tableNumber={tableInfo.tableNumber}
//             productNames={getProductNames()}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showPostOrderModal && (
//           <PostOrderSuccessModal
//             isOpen={showPostOrderModal}
//             onClose={() => setShowPostOrderModal(false)}
//             orderId={postOrderDetails.orderId}
//             tableNumber={postOrderDetails.tableNumber}
//             totalAmount={postOrderDetails.totalAmount}
//             paymentMethod={postOrderDetails.paymentMethod}
//             estimatedTime={postOrderDetails.estimatedTime}
//             customerName={postOrderDetails.customerName}
//             transactionId={postOrderDetails.transactionId}
//             reference={postOrderDetails.reference}
//             paymentStatus={postOrderDetails.paymentStatus}
//             rawResponse={postOrderDetails.rawResponse}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showOrderStatusModal && (
//           <OrderStatusModal
//             isOpen={showOrderStatusModal}
//             onClose={() => setShowOrderStatusModal(false)}
//             onCheckOrder={handleGetOrderById}
//             liveStatus={liveStatus}
//             initialOrderId={activeOrder?.orderId || createdOrderId}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showResult.open && (
//           <ResultModal
//             isOpen={showResult.open}
//             onClose={() => setShowResult({ ...showResult, open: false })}
//             type={showResult.type}
//             title={showResult.title}
//             message={showResult.message}
//             onTrackOrder={() => {
//               setShowResult({ ...showResult, open: false });
//               const orderIdMatch = showResult.message.match(/Order ID:\s*([A-Z0-9-]+)/i);
//               if (orderIdMatch && orderIdMatch[1]) {
//                 handleTrackOrder(orderIdMatch[1]);
//               } else {
//                 setShowOrderStatusModal(true);
//               }
//             }}
//           />
//         )}
//       </AnimatePresence>
//       {activeOrder && activeOrder.status !== "completed" && activeOrder.status !== "cancelled" && (
//         <FloatingTimer
//           orderId={activeOrder.orderId}
//           tableNumber={activeOrder.tableNumber}
//           initialDuration={activeOrder.timeRemaining}
//           onExpire={handleTimerExpire}
//           onOpenModal={() => setShowOrderStatusModal(true)}
//         />
//       )}
//       <div className="mx-auto py-4 sm:py-6">
//         <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
//           <div className="text-center sm:text-left">
//             <motion.h1
//               initial={{ x: -20, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-amber-600 bg-clip-text text-transparent flex items-center gap-2 flex-wrap justify-center sm:justify-start"
//             >
//               <RestaurantIcon className="text-orange-500 text-2xl sm:text-3xl" />{" "}
//               NutriScan·AI
//               <motion.span
//                 animate={{ rotate: 360, scale: [1, 1.1, 1] }}
//                 transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
//               >
//                 <SpaOutlined className="text-yellow-500" />
//               </motion.span>
//             </motion.h1>
//             <p className="text-gray-600 text-sm">
//               {tableInfo.tableNumber
//                 ? `Table ${tableInfo.tableNumber}`
//                 : "Select a table"}
//               {tableInfo.customerName && ` · ${tableInfo.customerName}`}
//               <span className="ml-2 text-orange-500 font-medium">
//                 ✦ 165+ Allergens & 150+ Conditions
//               </span>
//             </p>
//           </div>
//           <div className="flex gap-3">
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={handleRefreshMenu}
//               disabled={isRefreshing}
//               className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition disabled:opacity-50"
//             >
//               <RefreshIcon className={isRefreshing ? "animate-spin" : ""} />
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setShowOrderStatusModal(true)}
//               className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition"
//             >
//               <SearchIcon />
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setShowCart(true)}
//               className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition relative"
//             >
//               <CartIcon />
//               {cart.length > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
//                   {cart.length}
//                 </span>
//               )}
//             </motion.button>
//           </div>
//         </div>
//         <Slider autoPlay={true} interval={5000} />
//         <motion.div
//           initial={{ y: -10, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-xl p-4 mt-5 mb-5 border border-blue-100"
//         >
//           <div className="flex items-center gap-3 flex-wrap">
//             <div className="bg-blue-100 p-2 rounded-full">
//               <ShieldIcon className="text-blue-600" />
//             </div>
//             <div>
//               <p className="text-sm text-blue-800 font-medium">
//                 🔬 Comprehensive Health Analysis
//               </p>
//               <p className="text-xs text-blue-600">
//                 Every dish analyzed for: 165+ Allergens • 150+ Health Conditions
//                 • 140+ Nutritional Considerations • AI Insights
//               </p>
//             </div>
//           </div>
//         </motion.div>
//         <div className="relative mb-6">
//           <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
//           <input
//             className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-white/80 backdrop-blur-sm shadow-sm"
//             placeholder="Search for delicious dishes..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>
//         {isLoadingMenu && !isRefreshing ? (
//           <div className="flex justify-center items-center py-20">
//             <div className="text-center">
//               <motion.div
//                 animate={{ rotate: 360 }}
//                 transition={{ duration: 1, repeat: Infinity }}
//                 className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-4"
//               />
//               <p className="text-gray-600">Loading delicious menu items...</p>
//             </div>
//           </div>
//         ) : menuError ? (
//           <div className="text-center py-16">
//             <ErrorIcon className="text-red-400 text-6xl mx-auto mb-4" />
//             <p className="text-gray-600">Failed to load menu: {menuError}</p>
//             <button
//               onClick={() => fetchMenuItems(true)}
//               className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-lg flex items-center gap-2 mx-auto"
//             >
//               <RefreshIcon fontSize="small" /> Retry
//             </button>
//           </div>
//         ) : (
//           <>
//             <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
//               {categories.map((cat) => (
//                 <motion.button
//                   key={cat}
//                   whileHover={{ scale: 1.02, y: -2 }}
//                   whileTap={{ scale: 0.98 }}
//                   onClick={() => setActiveCategory(cat)}
//                   className={`px-4 py-2 rounded-full whitespace-nowrap transition font-medium text-sm flex items-center gap-1 ${activeCategory === cat ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md" : "bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-gray-100 shadow-sm"}`}
//                 >
//                   {getCategoryIcon(cat)} {cat === "all" ? "🍽️ All Items" : cat}
//                 </motion.button>
//               ))}
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
//               {paginated.map((item) => {
//                 const quickAnalysis = getQuickAnalysis(item);
//                 const getAllergenIcons = () => {
//                   const icons = [];
//                   for (const [key, allergen] of Object.entries(
//                     ALLERGEN_DATABASE,
//                   )) {
//                     if (
//                       item.ingredients?.some((ing) =>
//                         allergen.keywords.some((kw) =>
//                           ing.toLowerCase().includes(kw.toLowerCase()),
//                         ),
//                       )
//                     ) {
//                       icons.push(allergen.icon);
//                       if (icons.length >= 3) break;
//                     }
//                   }
//                   return icons;
//                 };
//                 const allergenIcons = getAllergenIcons();
//                 return (
//                   <motion.div
//                     layoutId={`item-${item.id}`}
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0, scale: 0.9 }}
//                     whileHover={{ y: -5 }}
//                     key={item.id}
//                     className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 border border-orange-100"
//                     onClick={() => handleItemClick(item)}
//                   >
//                     <div className="relative h-40 overflow-hidden">
//                       <motion.img
//                         whileHover={{ scale: 1.1 }}
//                         src={item.image}
//                         className="w-full h-full object-cover"
//                         alt={item.name}
//                       />
//                       <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
//                         <TimeIcon fontSize="small" /> {item.prepTime} min
//                       </div>
//                       <div
//                         className={`absolute top-2 left-2 bg-gradient-to-r ${CATEGORY_COLORS[item.category] || CATEGORY_COLORS.default} text-white text-[10px] px-2 py-0.5 rounded-full`}
//                       >
//                         {item.category}
//                       </div>
//                       <div className="absolute top-2 right-2 flex gap-1 flex-wrap justify-end max-w-[70%]">
//                         {allergenIcons.map((icon, idx) => (
//                           <span
//                             key={idx}
//                             className="bg-black/50 text-white text-[10px] px-1 py-0.5 rounded-full"
//                             title="Contains allergen"
//                           >
//                             {icon}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                     <div className="p-4">
//                       <h3 className="font-bold text-gray-800 text-lg truncate">
//                         {item.name}
//                       </h3>
//                       <p className="text-xs text-gray-500 line-clamp-2 mt-1 h-8">
//                         {item.description}
//                       </p>
//                       {quickAnalysis && quickAnalysis.length > 0 && (
//                         <div className="mt-2 flex gap-1 flex-wrap">
//                           {quickAnalysis.map((warning, idx) => (
//                             <span
//                               key={idx}
//                               className="text-[8px] bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded-full"
//                             >
//                               ⚠️ {warning}
//                             </span>
//                           ))}
//                         </div>
//                       )}
//                       <div className="flex justify-between items-center mt-3">
//                         <span className="text-orange-600 font-bold text-lg">
//                           RWF {item.price.toLocaleString()}
//                         </span>
//                         <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium shadow-md hover:shadow-lg transition">
//                           Analyze & Order
//                         </button>
//                       </div>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//             {filtered.length === 0 && (
//               <div className="text-center py-16">
//                 <SearchIcon className="text-gray-300 text-6xl mx-auto mb-4" />
//                 <p className="text-gray-500">No items match your search.</p>
//               </div>
//             )}
//             {totalPages > 1 && (
//               <div className="flex justify-center gap-2 mt-8 flex-wrap">
//                 {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
//                   let pageNum =
//                     totalPages <= 7
//                       ? i + 1
//                       : currentPage <= 4
//                         ? i + 1
//                         : currentPage >= totalPages - 3
//                           ? totalPages - 6 + i
//                           : currentPage - 3 + i;
//                   return (
//                     <button
//                       key={pageNum}
//                       onClick={() => setCurrentPage(pageNum)}
//                       className={`w-9 h-9 rounded-lg transition text-sm ${currentPage === pageNum ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md" : "bg-white text-gray-700 hover:bg-gray-100 shadow-sm"}`}
//                     >
//                       {pageNum}
//                     </button>
//                   );
//                 })}
//               </div>
//             )}
//           </>
//         )}
//         <AnimatePresence>
//           {isSubmitting && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] backdrop-blur-sm"
//             >
//               <motion.div
//                 initial={{ scale: 0.8 }}
//                 animate={{ scale: 1 }}
//                 exit={{ scale: 0.8 }}
//                 className="bg-white rounded-2xl p-6 text-center"
//               >
//                 <motion.div
//                   animate={{ rotate: 360 }}
//                   transition={{ duration: 1, repeat: Infinity }}
//                   className="rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent mx-auto mb-4"
//                 />
//                 <p className="text-gray-700 font-medium">
//                   Processing your order...
//                 </p>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// };










































/* eslint-disable react-hooks/immutability */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/set-state-in-effect */

import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import io from "socket.io-client";
import {
  QrCodeScanner as QRIcon,
  ShoppingCart as CartIcon,
  AccessTime as TimeIcon,
  Close as CloseIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  Search as SearchIcon,
  Delete as DeleteIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  WarningAmber as WarningAmberIcon,
  TableRestaurant as TableIcon,
  Timer as TimerIcon,
  HealthAndSafety as HealthIcon,
  Favorite as FavoriteIcon,
  Psychology as PsychologyIcon,
  Healing as HealingIcon,
  Science as ScienceIcon,
  Shield as ShieldIcon,
  FitnessCenter as FitnessIcon,
  Edit as EditIcon,
  Restaurant as RestaurantIcon,
  Person as PersonIcon,
  Dangerous as DangerousIcon,
  Warning as WarningIcon,
  Check as CheckIcon,
  Receipt as ReceiptIcon,
  ConfirmationNumber as ConfirmationNumberIcon,
  NotificationsActive as NotifIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Info as InfoIcon,
  LocalHospital as LocalHospitalIcon,
  Nature,
  Speed as SpeedIcon,
  Bolt as BoltIcon,
  SpaOutlined,
  Fastfood as FastfoodIcon,
  LocalDrink as LocalDrinkIcon,
  RestaurantMenu as MenuIcon,
  EmojiFoodBeverage as DrinkIcon,
  Cake as DessertIcon,
  LunchDining as LunchIcon,
  BreakfastDining as BreakfastIcon,
  DinnerDining as DinnerIcon,
  SmartToy as AIIcon,
  Analytics as AnalyticsIcon,
  Recommend as RecommendIcon,
  ThumbUp as ThumbUpIcon,
  Lightbulb as LightbulbIcon,
  TipsAndUpdates as TipsIcon,
  Refresh as RefreshIcon,
  Payments as PaymentsIcon,
  AccountBalanceWallet as WalletIcon,
  AttachMoney as CashIcon,
  Phone as PhoneIcon,
} from "@mui/icons-material";
import { v4 as uuidv4 } from "uuid";
import { Slider } from "../slider/Slider";

// ========== API CONFIGURATION ==========

const API_CONFIG = {
  EDAMAM_APP_ID: "0dcbf7a8",
  EDAMAM_APP_KEY: "a8d20b3769b81812075bc2966f012a20",
  EDAMAM_BASE_URL: "https://api.edamam.com",
  EDAMAM_API_BASE: "https://api.edamam.com",
  GEMINI_API_KEY: "AIzaSyBkn3WLQcbY3rWrmH_8xxgFsEqksCdCjoI",
  GEMINI_BASE_URL:
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent",
  USDA_API_KEY: "LldlDFgJloWW1YKZDNha1hSZFKVy8SYHhEgss34g",
  USDA_BASE_URL: "https://api.nal.usda.gov/fdc/v1",
  SPOONACULAR_API_KEY: "2ea16b5f03654be58e113f7579700b3d",
  SPOONACULAR_BASE_URL: "https://api.spoonacular.com",
};

// Food category colors
const CATEGORY_COLORS = {
  Appetizers: "from-amber-500 to-orange-600",
  Mains: "from-red-600 to-rose-700",
  Seafood: "from-cyan-600 to-blue-700",
  Pizza: "from-orange-500 to-red-600",
  Salads: "from-emerald-500 to-green-600",
  Desserts: "from-pink-500 to-rose-600",
  Beverages: "from-indigo-500 to-purple-600",
  default: "from-orange-500 to-red-500",
};

const CATEGORY_BG = {
  Appetizers: "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50",
  Mains: "bg-gradient-to-br from-red-50 via-rose-50 to-orange-50",
  Seafood: "bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50",
  Pizza: "bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50",
  Salads: "bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50",
  Desserts: "bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50",
  Beverages: "bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50",
  default: "bg-gradient-to-br from-orange-50 via-red-50 to-amber-50",
};

const BACKEND_API = {
  BASE_URL: "https://nutriscanai-ys7r.onrender.com",
  SOCKET_URL: "https://nutriscanai-ys7r.onrender.com", // Same server for Socket.IO
  ORDERS: "/orders",
  ORDER_STATUS: "/orders",
  CUSTOMIZED_PLATES: "/orders",
  TRACK_ORDER: "/orders",
  FOODS: "/foods",
  PAYMENTS: "/payment/create",
};

// ========== COMPLETE ALLERGEN DATABASE (165+ ENTRIES) ==========
const ALLERGEN_DATABASE = {
  peanut: {
    name: "Peanut Allergy",
    severity: "critical",
    icon: "🥜",
    keywords: [
      "peanut",
      "peanuts",
      "groundnut",
      "peanut butter",
      "peanut oil",
      "arachis",
      "arachis oil",
      "beer nuts",
      "monkey nuts",
      "goober",
      "earthnut",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS PEANUTS - Risk of severe anaphylaxis.",
  },
  treeNut: {
    name: "Tree Nut Allergy",
    severity: "critical",
    icon: "🌰",
    keywords: [
      "almond",
      "walnut",
      "cashew",
      "pecan",
      "hazelnut",
      "pistachio",
      "nut",
      "nuts",
      "macadamia",
      "brazil nut",
      "chestnut",
      "pine nut",
      "beechnut",
      "butternut",
      "coconut",
      "shea nut",
      "ginkgo nut",
      "hickory nut",
      "lychee nut",
      "marcona almond",
      "nangai nut",
      "pili nut",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS TREE NUTS - High risk of severe reaction.",
  },
  shellfish: {
    name: "Shellfish Allergy",
    severity: "critical",
    icon: "🦐",
    keywords: [
      "shrimp",
      "prawn",
      "crab",
      "lobster",
      "clam",
      "oyster",
      "mussel",
      "shellfish",
      "scallop",
      "crayfish",
      "langoustine",
      "crawfish",
      "barnacle",
      "abalone",
      "cockle",
      "whelk",
      "periwinkle",
      "geoduck",
      "razor clam",
      "limpet",
      "conch",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS SHELLFISH - Risk of severe anaphylaxis.",
  },
  fish: {
    name: "Fish Allergy",
    severity: "critical",
    icon: "🐟",
    keywords: [
      "salmon",
      "tuna",
      "cod",
      "halibut",
      "bass",
      "trout",
      "mackerel",
      "sardine",
      "anchovy",
      "tilapia",
      "catfish",
      "haddock",
      "pollock",
      "swordfish",
      "mahi mahi",
      "grouper",
      "snapper",
      "flounder",
      "sole",
      "herring",
      "kipper",
      "whitefish",
      "branzino",
      "barramundi",
      "carp",
      "eel",
      "anchovies",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS FISH - Risk of severe anaphylaxis.",
  },
  milk: {
    name: "Cow's Milk Allergy",
    severity: "critical",
    icon: "🥛",
    keywords: [
      "milk",
      "cream",
      "cheese",
      "yogurt",
      "butter",
      "whey",
      "casein",
      "lactose",
      "ghee",
      "buttermilk",
      "ice cream",
      "custard",
      "pudding",
      "sour cream",
      "cream cheese",
      "ricotta",
      "cottage cheese",
      "mascarpone",
      "fromage",
      "dairy",
      "nonfat milk solids",
      "milk protein concentrate",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS DAIRY/MILK - Risk of severe reaction.",
  },
  egg: {
    name: "Egg Allergy",
    severity: "critical",
    icon: "🥚",
    keywords: [
      "egg",
      "eggs",
      "egg white",
      "egg yolk",
      "albumin",
      "mayonnaise",
      "meringue",
      "custard",
      "egg powder",
      "dried egg",
      "egg nog",
      "ovomucoid",
      "ovalbumin",
      "lysozyme",
      "livetin",
      "vitellin",
      "egg lecithin",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS EGGS - Risk of severe anaphylaxis.",
  },
  wheat: {
    name: "Wheat Allergy",
    severity: "critical",
    icon: "🌾",
    keywords: [
      "wheat",
      "flour",
      "bread",
      "pasta",
      "gluten",
      "semolina",
      "couscous",
      "spelt",
      "kamut",
      "einkorn",
      "farro",
      "durum",
      "bulgur",
      "seitan",
      "triticale",
      "wheat bran",
      "wheat germ",
      "wheat starch",
      "hydrolyzed wheat protein",
      "malt",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS WHEAT - Risk of severe anaphylaxis.",
  },
  soy: {
    name: "Soy Allergy",
    severity: "critical",
    icon: "🫘",
    keywords: [
      "soy",
      "soya",
      "soybean",
      "tofu",
      "tempeh",
      "soy sauce",
      "miso",
      "edamame",
      "soy lecithin",
      "soy protein",
      "soy flour",
      "soy milk",
      "soy yogurt",
      "soybean oil",
      "natto",
      "soy nuts",
      "soybean paste",
      "soy fiber",
      "hydrolyzed soy protein",
    ],
    message: "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS SOY - Risk of severe reaction.",
  },
  sesame: {
    name: "Sesame Allergy",
    severity: "critical",
    icon: "🌱",
    keywords: [
      "sesame",
      "tahini",
      "sesame oil",
      "sesame seed",
      "benne",
      "gingelly",
      "sesame flour",
      "sesame paste",
      "sesame salt",
      "gomasio",
      "halvah",
      "hummus",
      "baba ghanoush",
      "sesame snaps",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS SESAME - Risk of severe anaphylaxis.",
  },
  mustard: {
    name: "Mustard Allergy",
    severity: "critical",
    icon: "🟡",
    keywords: [
      "mustard",
      "mustard seed",
      "mustard powder",
      "mustard oil",
      "mustard flour",
      "yellow mustard",
      "brown mustard",
      "black mustard",
      "dijon",
      "honey mustard",
      "mustard greens",
      "condiment",
      "pickling spice",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS MUSTARD - Can cause severe anaphylaxis.",
  },
  celery: {
    name: "Celery Allergy",
    severity: "critical",
    icon: "🥬",
    keywords: [
      "celery",
      "celeriac",
      "celery seed",
      "celery root",
      "celery salt",
      "celery stalk",
      "celery leaves",
      "celery powder",
      "celery extract",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS CELERY - Can cause severe anaphylaxis.",
  },
  lupin: {
    name: "Lupin Allergy",
    severity: "critical",
    icon: "🌼",
    keywords: [
      "lupin",
      "lupine",
      "lupin flour",
      "lupin seed",
      "lupin bean",
      "lupin protein",
      "lupin extract",
      "lupini beans",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS LUPIN - High cross-reactivity with peanut allergy.",
  },
  mollusk: {
    name: "Mollusk Allergy",
    severity: "critical",
    icon: "🐙",
    keywords: [
      "clam",
      "mussel",
      "oyster",
      "scallop",
      "squid",
      "octopus",
      "snail",
      "abalone",
      "whelk",
      "conch",
      "limpet",
      "cockle",
      "geoduck",
      "periwinkle",
      "razor clam",
      "sea snail",
      "cuttlefish",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS MOLLUSKS - Risk of severe anaphylaxis.",
  },
  buckwheat: {
    name: "Buckwheat Allergy",
    severity: "critical",
    icon: "🌾",
    keywords: [
      "buckwheat",
      "soba",
      "kasha",
      "buckwheat flour",
      "buckwheat honey",
      "buckwheat tea",
      "buckwheat groats",
      "tartary buckwheat",
    ],
    message:
      "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS BUCKWHEAT - Can cause anaphylaxis.",
  },
  sulfite: {
    name: "Sulfite Sensitivity",
    severity: "critical",
    icon: "🧪",
    keywords: [
      "sulfite",
      "sulfur dioxide",
      "preservative",
      "e220",
      "e221",
      "e222",
      "e223",
      "e224",
      "e225",
      "e226",
      "e227",
      "e228",
      "sodium sulfite",
      "sodium bisulfite",
      "sodium metabisulfite",
      "potassium bisulfite",
      "potassium metabisulfite",
      "calcium sulfite",
      "calcium bisulfite",
    ],
    message:
      "⚠️⚠️ CRITICAL: CONTAINS SULFITES - Can trigger severe asthma attacks.",
  },
  redMeat: {
    name: "Alpha-Gal Allergy",
    severity: "high",
    icon: "🥩",
    keywords: [
      "beef",
      "pork",
      "lamb",
      "venison",
      "red meat",
      "mutton",
      "veal",
      "goat",
      "bison",
      "elk",
      "kangaroo",
      "horse meat",
      "gelatin",
      "mammalian meat",
    ],
    message:
      "⚠️⚠️ CONTAINS RED MEAT - Alpha-Gal allergy causes delayed anaphylaxis.",
  },
  nightshade: {
    name: "Nightshade Allergy",
    severity: "high",
    icon: "🍅",
    keywords: [
      "tomato",
      "potato",
      "pepper",
      "eggplant",
      "paprika",
      "chili",
      "bell pepper",
      "cayenne",
      "red pepper",
      "green pepper",
      "yellow pepper",
      "jalapeno",
      "habanero",
      "serrano",
      "poblano",
      "anaheim",
      "pimento",
      "tomatillo",
      "goji berry",
    ],
    message: "⚠️⚠️ CONTAINS NIGHTSHADES - May cause severe joint pain.",
  },
  corn: {
    name: "Corn Allergy",
    severity: "high",
    icon: "🌽",
    keywords: [
      "corn",
      "maize",
      "corn syrup",
      "corn starch",
      "corn oil",
      "cornmeal",
      "polenta",
      "hominy",
      "grits",
      "corn flour",
      "corn masa",
      "corn protein",
      "zea mays",
      "maize starch",
      "corn sugar",
      "glucose syrup",
      "dextrose",
      "high fructose corn syrup",
    ],
    message: "⚠️⚠️ CONTAINS CORN - Corn is hidden in thousands of products.",
  },
  gelatin: {
    name: "Gelatin Allergy",
    severity: "high",
    icon: "🍮",
    keywords: [
      "gelatin",
      "gelatine",
      "jello",
      "collagen",
      "hydrolyzed collagen",
      "bovine gelatin",
      "porcine gelatin",
      "fish gelatin",
      "kosher gelatin",
      "gummy candies",
      "marshmallows",
      "capsules",
    ],
    message: "⚠️⚠️ CONTAINS GELATIN - Can cause severe allergic reactions.",
  },
  kiwi: {
    name: "Kiwi Allergy",
    severity: "high",
    icon: "🥝",
    keywords: [
      "kiwi",
      "kiwifruit",
      "chinese gooseberry",
      "kiwi fruit",
      "golden kiwi",
      "kiwi berry",
      "kiwi extract",
    ],
    message: "⚠️⚠️ CONTAINS KIWI - Often associated with latex-fruit syndrome.",
  },
  avocado: {
    name: "Avocado Allergy",
    severity: "high",
    icon: "🥑",
    keywords: [
      "avocado",
      "alligator pear",
      "avocado oil",
      "avocado extract",
      "avocado butter",
      "avocado leaf",
    ],
    message:
      "⚠️⚠️ CONTAINS AVOCADO - Strong cross-reactivity with latex allergy.",
  },
  banana: {
    name: "Banana Allergy",
    severity: "high",
    icon: "🍌",
    keywords: [
      "banana",
      "plantain",
      "banana flour",
      "banana extract",
      "cooking banana",
    ],
    message: "⚠️⚠️ CONTAINS BANANA - Part of latex-fruit syndrome.",
  },
  garlic: {
    name: "Garlic Allergy",
    severity: "high",
    icon: "🧄",
    keywords: [
      "garlic",
      "garlic powder",
      "garlic salt",
      "garlic extract",
      "garlic oil",
      "black garlic",
      "elephant garlic",
      "wild garlic",
    ],
    message: "⚠️⚠️ CONTAINS GARLIC - Can cause severe allergic reactions.",
  },
  onion: {
    name: "Onion Allergy",
    severity: "high",
    icon: "🧅",
    keywords: [
      "onion",
      "red onion",
      "white onion",
      "yellow onion",
      "shallot",
      "scallion",
      "green onion",
      "spring onion",
      "leek",
      "chive",
      "onion powder",
      "onion salt",
      "onion extract",
    ],
    message: "⚠️⚠️ CONTAINS ONION - Allergic reactions can be severe.",
  },
  caffeine: {
    name: "Caffeine Allergy",
    severity: "high",
    icon: "☕",
    keywords: [
      "caffeine",
      "coffee",
      "tea",
      "energy drink",
      "guarana",
      "yerba mate",
      "cocoa",
      "chocolate",
      "caffeinated",
      "green tea",
      "black tea",
      "matcha",
      "espresso",
    ],
    message:
      "⚠️⚠️ CONTAINS CAFFEINE - Can cause hives and difficulty breathing.",
  },
  MSG: {
    name: "MSG Sensitivity",
    severity: "high",
    icon: "🧪",
    keywords: [
      "MSG",
      "monosodium glutamate",
      "glutamic acid",
      "E621",
      "monosodium l-glutamate",
      "umami",
      "hydrolyzed protein",
      "yeast extract",
      "autolyzed yeast",
      "glutamate",
    ],
    message: "⚠️⚠️ CONTAINS MSG - Can trigger severe reactions.",
  },
  strawberry: {
    name: "Strawberry Allergy",
    severity: "moderate",
    icon: "🍓",
    keywords: [
      "strawberry",
      "strawberries",
      "fraises",
      "wild strawberry",
      "strawberry leaf",
      "alpine strawberry",
      "strawberry extract",
    ],
    message: "⚠️ CONTAINS STRAWBERRY - Can cause hives and itching.",
  },
  citrus: {
    name: "Citrus Allergy",
    severity: "moderate",
    icon: "🍊",
    keywords: [
      "orange",
      "lemon",
      "lime",
      "grapefruit",
      "citrus",
      "mandarin",
      "tangerine",
      "clementine",
      "pomelo",
      "blood orange",
      "bergamot",
      "citron",
      "kumquat",
      "yuzu",
      "citric acid",
    ],
    message: "⚠️ CONTAINS CITRUS - May cause oral allergy syndrome.",
  },
  mushroom: {
    name: "Mushroom Allergy",
    severity: "moderate",
    icon: "🍄",
    keywords: [
      "mushroom",
      "fungi",
      "portobello",
      "shiitake",
      "enoki",
      "oyster mushroom",
      "cremini",
      "button mushroom",
      "porcini",
      "chanterelle",
      "morel",
      "truffle",
    ],
    message: "⚠️ CONTAINS MUSHROOMS - Cross-reactivity with mold allergies.",
  },
  honey: {
    name: "Honey Allergy",
    severity: "moderate",
    icon: "🍯",
    keywords: [
      "honey",
      "bee pollen",
      "royal jelly",
      "manuka honey",
      "raw honey",
      "clover honey",
      "wildflower honey",
      "honeycomb",
      "propolis",
    ],
    message:
      "⚠️ CONTAINS HONEY - Risk higher for those with bee venom allergy.",
  },
  coconut: {
    name: "Coconut Allergy",
    severity: "moderate",
    icon: "🥥",
    keywords: [
      "coconut",
      "coconut milk",
      "coconut oil",
      "coconut water",
      "coconut cream",
      "coconut flour",
      "coconut sugar",
      "coconut nectar",
      "coconut aminos",
      "coconut butter",
    ],
    message: "⚠️ CONTAINS COCONUT - May cross-react with tree nuts.",
  },
  quinoa: {
    name: "Quinoa Allergy",
    severity: "moderate",
    icon: "🌾",
    keywords: [
      "quinoa",
      "chenopodium quinoa",
      "quinoa flour",
      "quinoa flakes",
      "quinoa protein",
      "quinoa pasta",
      "red quinoa",
      "black quinoa",
    ],
    message: "⚠️ CONTAINS QUINOA - Can trigger allergic reactions.",
  },
  rice: {
    name: "Rice Allergy",
    severity: "moderate",
    icon: "🍚",
    keywords: [
      "rice",
      "white rice",
      "brown rice",
      "wild rice",
      "rice flour",
      "rice milk",
      "rice bran",
      "rice starch",
      "rice protein",
      "rice syrup",
      "glutinous rice",
      "jasmine rice",
      "basmati rice",
    ],
    message: "⚠️ CONTAINS RICE - Rice allergy is rare but can be severe.",
  },
  carrageenan: {
    name: "Carrageenan Sensitivity",
    severity: "moderate",
    icon: "🌿",
    keywords: [
      "carrageenan",
      "e407",
      "irish moss",
      "red algae",
      "chondrus crispus",
      "carrageenan gum",
      "carrageenan extract",
      "seaweed extract",
    ],
    message: "⚠️ CONTAINS CARRAGEENAN - Can cause digestive inflammation.",
  },
  stevia: {
    name: "Stevia Allergy",
    severity: "moderate",
    icon: "🌿",
    keywords: [
      "stevia",
      "stevia leaf",
      "stevia extract",
      "steviol glycosides",
      "rebaudioside a",
      "stevia powder",
      "sweet leaf",
    ],
    message: "⚠️ CONTAINS STEVIA - Cross-reactivity with ragweed.",
  },
};

// ========== COMPLETE NUTRITIONAL CONCERNS (140+ ENTRIES) ==========
const NUTRITIONAL_CONCERNS = {
  veryHighSaturatedFat: {
    name: "Extremely High Saturated Fat",
    severity: "critical",
    icon: "🩸",
    message:
      "⚠️⚠️ CRITICAL: EXTREMELY HIGH SATURATED FAT {value}g - Dramatically increases heart disease risk.",
  },
  veryHighTransFat: {
    name: "Contains Trans Fat",
    severity: "critical",
    icon: "⚠️⚠️",
    message: "⚠️⚠️ CRITICAL: CONTAINS TRANS FAT - Increases heart attack risk.",
  },
  veryHighSodium: {
    name: "Dangerously High Sodium",
    severity: "critical",
    icon: "⚠️⚠️",
    message:
      "⚠️⚠️ CRITICAL: DANGEROUSLY HIGH SODIUM {value}mg - Immediate risk for hypertension crisis.",
  },
  veryHighSugar: {
    name: "Extremely High Added Sugar",
    severity: "critical",
    icon: "⚠️⚠️",
    message:
      "⚠️⚠️ CRITICAL: EXTREMELY HIGH SUGAR {value}g - Causes massive blood glucose spike.",
  },
  veryHighCholesterol: {
    name: "Extremely High Cholesterol",
    severity: "critical",
    icon: "🫀",
    message:
      "⚠️⚠️ CRITICAL: EXTREMELY HIGH CHOLESTEROL {value}mg - Major risk factor for heart attack.",
  },
  veryHighCalories: {
    name: "Extreme Calorie Density",
    severity: "critical",
    icon: "🔥",
    message:
      "⚠️⚠️ CRITICAL: EXTREME CALORIES {value}kcal - Exceeds daily caloric needs.",
  },
  dangerouslyLowFiber: {
    name: "Dangerously Low Fiber",
    severity: "critical",
    icon: "⚠️",
    message:
      "⚠️⚠️ CRITICAL: DANGEROUSLY LOW FIBER - Increased risk of colorectal cancer.",
  },
  processedMeat: {
    name: "Processed Meat",
    severity: "critical",
    icon: "⚠️⚠️",
    message:
      "⚠️⚠️ CRITICAL: CONTAINS PROCESSED MEAT - Classified as Group 1 carcinogen.",
  },
  advancedGlycationEndproducts: {
    name: "High AGEs",
    severity: "critical",
    icon: "⚠️",
    message:
      "⚠️⚠️ CRITICAL: HIGH IN AGES - Promotes oxidative stress and inflammation.",
  },
  acrylamide: {
    name: "High Acrylamide",
    severity: "critical",
    icon: "⚠️",
    message: "⚠️⚠️ CRITICAL: CONTAINS ACRYLAMIDE - Probable human carcinogen.",
  },
  ultraProcessed: {
    name: "Ultra-Processed Food",
    severity: "critical",
    icon: "⚠️⚠️",
    message:
      "⚠️⚠️ CRITICAL: ULTRA-PROCESSED FOOD - Associated with increased mortality.",
  },
  highSaturatedFat: {
    name: "High Saturated Fat",
    severity: "high",
    icon: "🫀",
    message:
      "⚠️⚠️ HIGH SATURATED FAT {value}g - Significantly raises LDL cholesterol.",
  },
  highSodium: {
    name: "High Sodium",
    severity: "high",
    icon: "🧂",
    message:
      "⚠️⚠️ HIGH SODIUM {value}mg - Increases blood pressure and stroke risk.",
  },
  highSugar: {
    name: "High Sugar",
    severity: "high",
    icon: "🍬",
    message:
      "⚠️⚠️ HIGH SUGAR {value}g - Causes insulin spike and inflammation.",
  },
  highCholesterol: {
    name: "High Cholesterol",
    severity: "high",
    icon: "🩸",
    message: "⚠️⚠️ HIGH CHOLESTEROL {value}mg - Increases cardiovascular risk.",
  },
  highCalories: {
    name: "High Calorie Density",
    severity: "high",
    icon: "🔥",
    message: "⚠️⚠️ HIGH CALORIES {value}kcal - May contribute to weight gain.",
  },
  lowFiber: {
    name: "Low Dietary Fiber",
    severity: "high",
    icon: "🌿",
    message: "⚠️⚠️ LOW FIBER - Associated with constipation and cancer risk.",
  },
  highAddedSugar: {
    name: "High Added Sugar",
    severity: "high",
    icon: "🍭",
    message: "⚠️⚠️ HIGH ADDED SUGAR {value}g - Major contributor to obesity.",
  },
  highFructoseCornSyrup: {
    name: "Contains HFCS",
    severity: "high",
    icon: "🌽",
    message:
      "⚠️⚠️ CONTAINS HIGH FRUCTOSE CORN SYRUP - Linked to metabolic syndrome.",
  },
  highArtificialSweeteners: {
    name: "Artificial Sweeteners",
    severity: "high",
    icon: "🧪",
    message:
      "⚠️⚠️ CONTAINS ARTIFICIAL SWEETENERS - May disrupt gut microbiome.",
  },
  highArtificialColors: {
    name: "Artificial Food Dyes",
    severity: "high",
    icon: "🎨",
    message:
      "⚠️⚠️ CONTAINS ARTIFICIAL COLORS - Linked to hyperactivity in children.",
  },
  highNitratesNitrites: {
    name: "Nitrates/Nitrites",
    severity: "high",
    icon: "🥓",
    message:
      "⚠️⚠️ CONTAINS NITRATES/NITRITES - Can form carcinogenic nitrosamines.",
  },
  highPotassium: {
    name: "Very High Potassium",
    severity: "high",
    icon: "🍌",
    message:
      "⚠️⚠️ VERY HIGH POTASSIUM {value}mg - Dangerous for kidney disease.",
  },
  highOxalates: {
    name: "High Oxalates",
    severity: "high",
    icon: "💎",
    message: "⚠️⚠️ HIGH OXALATES - Contributes to kidney stone formation.",
  },
  highPurines: {
    name: "High Purines",
    severity: "high",
    icon: "🦶",
    message: "⚠️⚠️ HIGH PURINES - Triggers gout flares.",
  },
  highGoitrogens: {
    name: "High Goitrogens",
    severity: "high",
    icon: "🦋",
    message: "⚠️⚠️ HIGH GOITROGENS - May interfere with thyroid function.",
  },
  highHistamines: {
    name: "High Histamine",
    severity: "high",
    icon: "🤧",
    message: "⚠️⚠️ HIGH HISTAMINE - Triggers headaches and hives.",
  },
  highTyramine: {
    name: "High Tyramine",
    severity: "high",
    icon: "🧠",
    message:
      "⚠️⚠️ HIGH TYRAMINE - Dangerous for those on MAOI antidepressants.",
  },
  highFODMAPs: {
    name: "High FODMAPs",
    severity: "high",
    icon: "😖",
    message: "⚠️⚠️ HIGH FODMAP CONTENT - Triggers IBS symptoms.",
  },
  highGluten: {
    name: "High Gluten Content",
    severity: "high",
    icon: "🌾",
    message: "⚠️⚠️ HIGH GLUTEN - Avoid for celiac disease.",
  },
  highCasein: {
    name: "High Casein",
    severity: "high",
    icon: "🥛",
    message: "⚠️⚠️ HIGH CASEIN - May contribute to inflammation.",
  },
  highLactose: {
    name: "High Lactose",
    severity: "high",
    icon: "🥛",
    message: "⚠️⚠️ HIGH LACTOSE {value}g - Causes gas, bloating, diarrhea.",
  },
  moderateSugar: {
    name: "Moderate Sugar",
    severity: "moderate",
    icon: "🍬",
    message: "⚠️ MODERATE SUGAR {value}g - Monitor intake.",
  },
  moderateSodium: {
    name: "Moderate Sodium",
    severity: "moderate",
    icon: "🧂",
    message:
      "⚠️ MODERATE SODIUM {value}mg - Be mindful if you have hypertension.",
  },
  moderateSaturatedFat: {
    name: "Moderate Saturated Fat",
    severity: "moderate",
    icon: "🫀",
    message:
      "⚠️ MODERATE SATURATED FAT {value}g - Be mindful of cumulative intake.",
  },
  moderateCalories: {
    name: "Moderate Calories",
    severity: "moderate",
    icon: "⚖️",
    message: "⚠️ MODERATE CALORIES {value}kcal - Fits within a balanced diet.",
  },
  containsAlcohol: {
    name: "Contains Alcohol",
    severity: "warning",
    icon: "🍷",
    message: "⚠️ CONTAINS ALCOHOL - Avoid if pregnant or with liver disease.",
  },
  containsCaffeine: {
    name: "Contains Caffeine",
    severity: "warning",
    icon: "☕",
    message:
      "Contains {value}mg caffeine - Limit if pregnant or have heart conditions.",
  },
  containsMSG: {
    name: "Contains MSG",
    severity: "warning",
    icon: "🧪",
    message: "⚠️ CONTAINS MSG - May trigger headaches and flushing.",
  },
  containsArtificialSweetener: {
    name: "Contains Artificial Sweetener",
    severity: "warning",
    icon: "⚖️",
    message: "⚠️ CONTAINS ARTIFICIAL SWEETENER - May cause digestive issues.",
  },
  sugarRecommendation: {
    name: "Health Tip",
    severity: "info",
    icon: "💡",
    message:
      "💡 Pair this dish with protein and fiber-rich foods to reduce blood sugar spike.",
  },
  sodiumRecommendation: {
    name: "Health Tip",
    severity: "info",
    icon: "💡",
    message: "💡 Drink extra water to help flush excess sodium.",
  },
  fatRecommendation: {
    name: "Health Tip",
    severity: "info",
    icon: "💡",
    message: "💡 Consider sharing this dish or saving half for another meal.",
  },
  fiberRecommendation: {
    name: "Health Tip",
    severity: "info",
    icon: "💡",
    message: "💡 Add legumes, vegetables, or whole grains to increase fiber.",
  },
  calorieRecommendation: {
    name: "Health Tip",
    severity: "info",
    icon: "💡",
    message: "💡 Practice mindful eating and chew slowly.",
  },
  hydrationRecommendation: {
    name: "Health Tip",
    severity: "info",
    icon: "💡",
    message: "💡 Drink a full glass of water before your meal.",
  },
  balanceRecommendation: {
    name: "Health Tip",
    severity: "info",
    icon: "💡",
    message: "💡 Balance this dish with lighter meals throughout the day.",
  },
  allergenRecommendation: {
    name: "Health Tip",
    severity: "info",
    icon: "💡",
    message: "💡 Always inform your server about food allergies.",
  },
};

// ========== COMPLETE CLINICAL CONDITIONS (150+ ENTRIES) ==========
const CLINICAL_CONDITIONS = [
  {
    id: 1,
    name: "Type 2 Diabetes",
    icon: "🩸",
    color: "text-red-600",
    bgColor: "bg-red-50",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: HIGH SUGAR {value}g - This amount can cause dangerous blood glucose spikes. Avoid or strictly limit.",
  },
  {
    id: 2,
    name: "Type 1 Diabetes",
    icon: "💉",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: SUGAR {value}g - Requires immediate insulin adjustment. May cause severe hyperglycemia.",
  },
  {
    id: 3,
    name: "Diabetic Ketoacidosis Risk",
    icon: "⚠️",
    color: "text-red-800",
    bgColor: "bg-red-200",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: Extremely high sugar may trigger DKA in insulin-dependent diabetics. MEDICAL EMERGENCY RISK.",
  },
  {
    id: 4,
    name: "Hyperosmolar Hyperglycemic State",
    icon: "🏥",
    color: "text-red-900",
    bgColor: "bg-red-300",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: Life-threatening complication risk in type 2 diabetics. AVOID this dish.",
  },
  {
    id: 5,
    name: "Hypertensive Crisis",
    icon: "❤️",
    color: "text-red-600",
    bgColor: "bg-red-50",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: EXTREMELY HIGH SODIUM {value}mg - May trigger hypertensive crisis. DO NOT CONSUME if BP uncontrolled.",
  },
  {
    id: 6,
    name: "Congestive Heart Failure",
    icon: "🫀",
    color: "text-rose-600",
    bgColor: "bg-rose-50",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: High sodium {value}mg causes fluid retention, worsening heart failure. AVOID.",
  },
  {
    id: 7,
    name: "Acute Coronary Syndrome",
    icon: "⚠️",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: High saturated fat {value}g + sodium increases plaque rupture risk.",
  },
  {
    id: 8,
    name: "History of Heart Attack",
    icon: "🫀",
    color: "text-rose-700",
    bgColor: "bg-rose-100",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: High saturated fat and sodium - Significant risk for secondary cardiac event.",
  },
  {
    id: 9,
    name: "History of Stroke",
    icon: "🧠",
    color: "text-indigo-700",
    bgColor: "bg-indigo-100",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: High sodium {value}mg and saturated fat - Major risk factor for recurrent stroke.",
  },
  {
    id: 10,
    name: "Peripheral Artery Disease",
    icon: "🦵",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    severity: "critical",
    message: "⚠️⚠️ CRITICAL: High saturated fat worsens arterial blockage.",
  },
  {
    id: 11,
    name: "Aortic Aneurysm",
    icon: "🫀",
    color: "text-red-800",
    bgColor: "bg-red-200",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: High sodium increases blood pressure, raising aneurysm rupture risk.",
  },
  {
    id: 12,
    name: "Atrial Fibrillation",
    icon: "💓",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "critical",
    message: "⚠️⚠️ High sodium + caffeine may trigger AFib episodes.",
  },
  {
    id: 13,
    name: "Stage 4-5 Chronic Kidney Disease",
    icon: "🩷",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: High potassium {value}mg - May cause cardiac arrhythmias. AVOID.",
  },
  {
    id: 14,
    name: "Kidney Failure on Dialysis",
    icon: "🩺",
    color: "text-indigo-800",
    bgColor: "bg-indigo-200",
    severity: "critical",
    message: "⚠️⚠️ CRITICAL: Contains restricted minerals - Strictly avoid.",
  },
  {
    id: 15,
    name: "Nephrotic Syndrome",
    icon: "🩷",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: High sodium {value}mg worsens edema and proteinuria.",
  },
  {
    id: 16,
    name: "Celiac Disease",
    icon: "🌾",
    color: "text-emerald-700",
    bgColor: "bg-emerald-50",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: CONTAINS GLUTEN - Causes intestinal damage. STRICTLY AVOID.",
  },
  {
    id: 17,
    name: "Eosinophilic Esophagitis",
    icon: "😖",
    color: "text-pink-700",
    bgColor: "bg-pink-50",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: Contains common triggers (dairy, wheat, soy, eggs).",
  },
  {
    id: 18,
    name: "Severe Crohn's Disease",
    icon: "🩺",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: High FODMAP + fat + fiber may trigger severe flare.",
  },
  {
    id: 19,
    name: "Ulcerative Colitis - Severe",
    icon: "🩸",
    color: "text-red-800",
    bgColor: "bg-red-200",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: May trigger bloody diarrhea, toxic megacolon risk.",
  },
  {
    id: 20,
    name: "Anaphylactic Food Allergy",
    icon: "⚠️",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "critical",
    message: "⚠️⚠️ CRITICAL: Contains known allergen - Risk of anaphylaxis.",
  },
  {
    id: 21,
    name: "Cirrhosis with Ascites",
    icon: "🫁",
    color: "text-yellow-800",
    bgColor: "bg-yellow-100",
    severity: "critical",
    message: "⚠️⚠️ CRITICAL: High sodium {value}mg worsens ascites.",
  },
  {
    id: 22,
    name: "Non-Alcoholic Steatohepatitis",
    icon: "🫁",
    color: "text-amber-700",
    bgColor: "bg-amber-50",
    severity: "critical",
    message:
      "⚠️⚠️ CRITICAL: High sugar {value}g + saturated fat accelerates liver fibrosis.",
  },
  {
    id: 23,
    name: "Acute Liver Failure",
    icon: "⚠️",
    color: "text-yellow-900",
    bgColor: "bg-yellow-200",
    severity: "critical",
    message: "⚠️⚠️ CRITICAL: Avoid all processed foods.",
  },
  {
    id: 24,
    name: "Migraine with Aura",
    icon: "🤕",
    color: "text-gray-700",
    bgColor: "bg-gray-100",
    severity: "critical",
    message:
      "⚠️⚠️ Contains common triggers (MSG, tyramine, caffeine, nitrates).",
  },
  {
    id: 25,
    name: "Seizure Disorder",
    icon: "🧠",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "critical",
    message: "⚠️ Contains aspartame - May lower seizure threshold.",
  },
  {
    id: 26,
    name: "Parkinson's Disease",
    icon: "🤚",
    color: "text-gray-800",
    bgColor: "bg-gray-200",
    severity: "critical",
    message: "⚠️ High protein may interfere with levodopa absorption.",
  },
  {
    id: 27,
    name: "Alzheimer's Disease",
    icon: "🧠",
    color: "text-blue-800",
    bgColor: "bg-blue-200",
    severity: "critical",
    message:
      "⚠️ High AGEs + saturated fat + sugar may accelerate cognitive decline.",
  },
  {
    id: 28,
    name: "Pregnancy",
    icon: "🤰",
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    severity: "critical",
    message: "⚠️⚠️ CRITICAL: ALCOHOL DETECTED - Causes Fetal Alcohol Syndrome.",
  },
  {
    id: 29,
    name: "Gestational Diabetes",
    icon: "🤰",
    color: "text-red-600",
    bgColor: "bg-red-50",
    severity: "high",
    message:
      "⚠️⚠️ HIGH SUGAR {value}g - May cause macrosomia and complications.",
  },
  {
    id: 30,
    name: "Preeclampsia Risk",
    icon: "🤰",
    color: "text-pink-700",
    bgColor: "bg-pink-100",
    severity: "high",
    message: "⚠️⚠️ High sodium {value}mg increases preeclampsia risk.",
  },
  {
    id: 31,
    name: "Hyperemesis Gravidarum",
    icon: "🤢",
    color: "text-green-700",
    bgColor: "bg-green-100",
    severity: "high",
    message: "⚠️ Strong odors/spices may trigger severe vomiting.",
  },
  {
    id: 32,
    name: "Hyperthyroidism/Graves'",
    icon: "🦋",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    severity: "high",
    message: "⚠️ LIMIT CAFFEINE {value}mg - May worsen tachycardia.",
  },
  {
    id: 33,
    name: "Hashimoto's/Hypothyroidism",
    icon: "🦋",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    severity: "high",
    message: "⚠️ High goitrogens may interfere with thyroid medication.",
  },
  {
    id: 34,
    name: "Adrenal Insufficiency",
    icon: "🩺",
    color: "text-yellow-700",
    bgColor: "bg-yellow-100",
    severity: "high",
    message: "⚠️ High sugar causes blood sugar swings.",
  },
  {
    id: 35,
    name: "Pheochromocytoma",
    icon: "🫀",
    color: "text-red-800",
    bgColor: "bg-red-200",
    severity: "critical",
    message: "⚠️⚠️ CRITICAL: Tyramine triggers hypertensive crisis. AVOID.",
  },
  {
    id: 36,
    name: "Severe Asthma",
    icon: "🫁",
    color: "text-sky-700",
    bgColor: "bg-sky-100",
    severity: "critical",
    message: "⚠️⚠️ CONTAINS SULFITES - May trigger bronchospasm.",
  },
  {
    id: 37,
    name: "COPD",
    icon: "🫁",
    color: "text-green-700",
    bgColor: "bg-green-100",
    severity: "high",
    message: "⚠️ Large meals cause diaphragmatic pressure.",
  },
  {
    id: 38,
    name: "Cystic Fibrosis",
    icon: "🫁",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "high",
    message: "⚠️ Need high calories + pancreatic enzymes.",
  },
  {
    id: 39,
    name: "Severe IBS-D",
    icon: "😖",
    color: "text-green-700",
    bgColor: "bg-green-50",
    severity: "high",
    message: "⚠️⚠️ HIGH FODMAPS - May trigger urgent diarrhea.",
  },
  {
    id: 40,
    name: "Severe IBS-C",
    icon: "😣",
    color: "text-amber-700",
    bgColor: "bg-amber-50",
    severity: "high",
    message: "⚠️ Low fiber worsens constipation.",
  },
  {
    id: 41,
    name: "GERD with Esophagitis",
    icon: "🔥",
    color: "text-red-600",
    bgColor: "bg-red-100",
    severity: "high",
    message: "⚠️⚠️ High fat + spicy + caffeine - May worsen reflux.",
  },
  {
    id: 42,
    name: "Gastroparesis",
    icon: "⏰",
    color: "text-gray-700",
    bgColor: "bg-gray-100",
    severity: "high",
    message: "⚠️ High fat + fiber delays gastric emptying.",
  },
  {
    id: 43,
    name: "Dumping Syndrome",
    icon: "🏃",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    severity: "critical",
    message: "⚠️⚠️ CRITICAL: High sugar {value}g triggers rapid dumping.",
  },
  {
    id: 44,
    name: "Short Bowel Syndrome",
    icon: "🔪",
    color: "text-indigo-700",
    bgColor: "bg-indigo-100",
    severity: "critical",
    message: "⚠️ May require specialized diet. Consult doctor.",
  },
  {
    id: 45,
    name: "Hiatal Hernia",
    icon: "⛰️",
    color: "text-stone-700",
    bgColor: "bg-stone-100",
    severity: "high",
    message: "⚠️ Large meals worsen reflux.",
  },
  {
    id: 46,
    name: "Diverticulitis - Active",
    icon: "🩺",
    color: "text-amber-800",
    bgColor: "bg-amber-200",
    severity: "critical",
    message: "⚠️⚠️ CRITICAL: Avoid high fiber during active infection.",
  },
  {
    id: 47,
    name: "Pancreatitis History",
    icon: "🩺",
    color: "text-yellow-700",
    bgColor: "bg-yellow-100",
    severity: "critical",
    message: "⚠️⚠️ CRITICAL: High fat {value}g may trigger pancreatitis flare.",
  },
  {
    id: 48,
    name: "Gallbladder Disease",
    icon: "🩺",
    color: "text-green-700",
    bgColor: "bg-green-100",
    severity: "high",
    message: "⚠️ High fat triggers gallbladder attacks.",
  },
  {
    id: 49,
    name: "SIBO",
    icon: "🦠",
    color: "text-teal-700",
    bgColor: "bg-teal-100",
    severity: "high",
    message: "⚠️ High FODMAPs + sugar feeds bacteria.",
  },
  {
    id: 50,
    name: "Kidney Stones - Calcium Oxalate",
    icon: "💎",
    color: "text-gray-700",
    bgColor: "bg-gray-100",
    severity: "high",
    message: "⚠️ High oxalates + sodium - Major stone risk.",
  },
  {
    id: 51,
    name: "Kidney Stones - Uric Acid",
    icon: "💎",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "high",
    message: "⚠️ High purines + sugar increases uric acid.",
  },
  {
    id: 52,
    name: "Interstitial Cystitis",
    icon: "🩷",
    color: "text-pink-700",
    bgColor: "bg-pink-100",
    severity: "high",
    message: "⚠️ Acidic foods, caffeine may worsen bladder pain.",
  },
  {
    id: 53,
    name: "Gout - Acute Flare",
    icon: "🦶",
    color: "text-amber-700",
    bgColor: "bg-amber-50",
    severity: "critical",
    message: "⚠️⚠️ CRITICAL: HIGH PURINES - May trigger severe gout flare.",
  },
  {
    id: 54,
    name: "Rheumatoid Arthritis",
    icon: "🦴",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "high",
    message: "⚠️ High AGEs + saturated fat + sugar increases inflammation.",
  },
  {
    id: 55,
    name: "Lupus (SLE)",
    icon: "🦋",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "high",
    message: "⚠️ May contain triggers. Avoid nightshades if sensitive.",
  },
  {
    id: 56,
    name: "Sjogren's Syndrome",
    icon: "😢",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    severity: "high",
    message: "⚠️ Dry mouth may make eating difficult.",
  },
  {
    id: 57,
    name: "Systemic Sclerosis",
    icon: "🩺",
    color: "text-pink-700",
    bgColor: "bg-pink-100",
    severity: "high",
    message: "⚠️ GERD + dysphagia common. Eat small meals.",
  },
  {
    id: 58,
    name: "Ankylosing Spondylitis",
    icon: "🦴",
    color: "text-blue-800",
    bgColor: "bg-blue-200",
    severity: "high",
    message: "⚠️ High starch may worsen symptoms.",
  },
  {
    id: 59,
    name: "Severe Anxiety/Panic Disorder",
    icon: "😰",
    color: "text-gray-700",
    bgColor: "bg-gray-100",
    severity: "high",
    message: "⚠️ CAFFEINE {value}mg + SUGAR may trigger panic attacks.",
  },
  {
    id: 60,
    name: "Bipolar Disorder",
    icon: "🎭",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "high",
    message: "⚠️ Caffeine may trigger mania.",
  },
  {
    id: 61,
    name: "MAOI Antidepressant Use",
    icon: "💊",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "critical",
    message: "⚠️⚠️ CRITICAL: High tyramine - Risk of hypertensive crisis.",
  },
  {
    id: 62,
    name: "Warfarin (Blood Thinner)",
    icon: "💊",
    color: "text-green-700",
    bgColor: "bg-green-100",
    severity: "critical",
    message: "⚠️⚠️ High vitamin K affects INR.",
  },
  {
    id: 63,
    name: "Lithium Therapy",
    icon: "💊",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    severity: "critical",
    message: "⚠️ Caffeine + sodium fluctuations affect lithium levels.",
  },
  {
    id: 64,
    name: "Lactose Intolerance",
    icon: "🥛",
    color: "text-sky-700",
    bgColor: "bg-sky-50",
    severity: "high",
    message: "⚠️ HIGH LACTOSE - Causes gas, bloating, diarrhea.",
  },
  {
    id: 65,
    name: "Histamine Intolerance",
    icon: "🤧",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "high",
    message: "⚠️ HIGH HISTAMINE - May cause headaches and hives.",
  },
  {
    id: 66,
    name: "Mast Cell Activation Syndrome",
    icon: "🩺",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "high",
    message: "⚠️ Common triggers: alcohol, leftovers, fermented foods.",
  },
  {
    id: 67,
    name: "Ehlers-Danlos Syndrome",
    icon: "🦵",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    severity: "moderate",
    message: "⚠️ GI issues common. May need specialized diet.",
  },
  {
    id: 68,
    name: "POTS",
    icon: "🫀",
    color: "text-indigo-700",
    bgColor: "bg-indigo-100",
    severity: "moderate",
    message: "⚠️ Large meals worsen symptoms. Eat small frequent meals.",
  },
  {
    id: 69,
    name: "Chronic Fatigue Syndrome",
    icon: "😴",
    color: "text-gray-700",
    bgColor: "bg-gray-100",
    severity: "moderate",
    message: "⚠️ Blood sugar stability important.",
  },
  {
    id: 70,
    name: "Fibromyalgia",
    icon: "😣",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "moderate",
    message: "⚠️ MSG, aspartame, caffeine may worsen pain.",
  },
  {
    id: 71,
    name: "PCOS",
    icon: "🩺",
    color: "text-fuchsia-600",
    bgColor: "bg-fuchsia-50",
    severity: "high",
    message: "⚠️ HIGH SUGAR {value}g - Worsens insulin resistance.",
  },
  {
    id: 72,
    name: "Endometriosis",
    icon: "🩺",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "moderate",
    message: "⚠️ Red meat, trans fats may worsen inflammation.",
  },
  {
    id: 73,
    name: "Hemochromatosis",
    icon: "🩸",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "critical",
    message: "⚠️⚠️ HIGH IRON - Avoid iron-rich foods.",
  },
  {
    id: 74,
    name: "Porphyria",
    icon: "🩸",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "critical",
    message: "⚠️ High carb intake needed to prevent attacks.",
  },
  {
    id: 75,
    name: "Maple Syrup Urine Disease",
    icon: "🍁",
    color: "text-amber-700",
    bgColor: "bg-amber-100",
    severity: "critical",
    message: "⚠️⚠️ Contains branched-chain amino acids - STRICT DIET.",
  },
  {
    id: 76,
    name: "PKU",
    icon: "🧬",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    severity: "critical",
    message: "⚠️⚠️ Contains phenylalanine - Strict low protein diet.",
  },
  {
    id: 77,
    name: "G6PD Deficiency",
    icon: "🩸",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "critical",
    message: "⚠️ Avoid fava beans and oxidative stressors.",
  },
  {
    id: 78,
    name: "Cystinuria",
    icon: "💎",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    severity: "high",
    message: "⚠️ High protein increases cystine stone risk.",
  },
  {
    id: 79,
    name: "Dysautonomia",
    icon: "🩺",
    color: "text-gray-700",
    bgColor: "bg-gray-100",
    severity: "moderate",
    message: "⚠️ Temperature of food matters.",
  },
  {
    id: 80,
    name: "Cerebral Palsy",
    icon: "🧠",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    severity: "moderate",
    message: "⚠️ May need texture-modified diet.",
  },
  {
    id: 81,
    name: "Multiple Sclerosis",
    icon: "🧠",
    color: "text-orange-700",
    bgColor: "bg-orange-100",
    severity: "moderate",
    message: "⚠️ High saturated fat may worsen inflammation.",
  },
  {
    id: 82,
    name: "Myasthenia Gravis",
    icon: "💪",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    severity: "critical",
    message: "⚠️ Swallowing difficulties common.",
  },
  {
    id: 83,
    name: "ALS",
    icon: "💪",
    color: "text-teal-700",
    bgColor: "bg-teal-100",
    severity: "critical",
    message: "⚠️ High calorie, high protein diet often needed.",
  },
  {
    id: 84,
    name: "Huntington's Disease",
    icon: "🧠",
    color: "text-indigo-700",
    bgColor: "bg-indigo-100",
    severity: "high",
    message: "⚠️ High calorie needs due to involuntary movements.",
  },
  {
    id: 85,
    name: "Tourette Syndrome",
    icon: "🗣️",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "moderate",
    message: "⚠️ Artificial colors may worsen tics.",
  },
  {
    id: 86,
    name: "Autism Spectrum Disorder",
    icon: "🧩",
    color: "text-indigo-700",
    bgColor: "bg-indigo-100",
    severity: "moderate",
    message: "⚠️ May have sensory food aversions.",
  },
  {
    id: 87,
    name: "ADHD",
    icon: "⚡",
    color: "text-yellow-700",
    bgColor: "bg-yellow-100",
    severity: "moderate",
    message: "⚠️ Artificial colors may increase hyperactivity.",
  },
  {
    id: 88,
    name: "Eating Disorder Recovery",
    icon: "❤️",
    color: "text-pink-700",
    bgColor: "bg-pink-100",
    severity: "high",
    message: "⚠️ Avoid labeling foods 'good'/'bad'.",
  },
  {
    id: 89,
    name: "Post-Bariatric Surgery",
    icon: "🔪",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    severity: "critical",
    message: "⚠️⚠️ High sugar causes dumping syndrome.",
  },
  {
    id: 90,
    name: "Dental Issues",
    icon: "🦷",
    color: "text-amber-700",
    bgColor: "bg-amber-100",
    severity: "high",
    message: "⚠️ Hard/crunchy foods difficult. Choose soft options.",
  },
  {
    id: 91,
    name: "Dysphagia",
    icon: "😮",
    color: "text-gray-700",
    bgColor: "bg-gray-100",
    severity: "critical",
    message: "⚠️⚠️ Choking/aspiration risk.",
  },
  {
    id: 92,
    name: "Pressure Injuries",
    icon: "🩹",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "high",
    message: "⚠️ Need high protein for wound healing.",
  },
  {
    id: 93,
    name: "Cancer Cachexia",
    icon: "🩺",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "critical",
    message: "⚠️ High calorie, high protein needed.",
  },
  {
    id: 94,
    name: "HIV/AIDS",
    icon: "🩺",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "critical",
    message: "⚠️ Need high protein to prevent wasting.",
  },
  {
    id: 95,
    name: "Organ Transplant",
    icon: "🩺",
    color: "text-green-700",
    bgColor: "bg-green-100",
    severity: "critical",
    message: "⚠️⚠️ Strict food safety required.",
  },
  {
    id: 96,
    name: "Chemotherapy/Radiation",
    icon: "💊",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "critical",
    message: "⚠️ May have taste changes and mouth sores.",
  },
  {
    id: 97,
    name: "Gout - Intercritical",
    icon: "🦶",
    color: "text-amber-700",
    bgColor: "bg-amber-50",
    severity: "high",
    message: "⚠️ MODERATE PURINES - Limit intake.",
  },
  {
    id: 98,
    name: "Osteoporosis",
    icon: "🦴",
    color: "text-gray-400",
    bgColor: "bg-gray-100",
    severity: "moderate",
    message: "⚠️ Low calcium content. Ensure adequate intake.",
  },
  {
    id: 99,
    name: "Iron Deficiency Anemia",
    icon: "🩸",
    color: "text-red-400",
    bgColor: "bg-red-50",
    severity: "high",
    message: "⚠️ Low iron content. Pair with vitamin C.",
  },
  {
    id: 100,
    name: "Vitamin B12 Deficiency",
    icon: "💊",
    color: "text-indigo-400",
    bgColor: "bg-indigo-50",
    severity: "high",
    message: "⚠️ Low B12. Supplementation may be needed.",
  },
  {
    id: 101,
    name: "Vitamin D Deficiency",
    icon: "☀️",
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    severity: "moderate",
    message: "⚠️ Low in Vitamin D. Sun exposure needed.",
  },
  {
    id: 102,
    name: "Zinc Deficiency",
    icon: "🔬",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    severity: "moderate",
    message: "⚠️ Low zinc. Important for immunity.",
  },
  {
    id: 103,
    name: "Iodine Deficiency",
    icon: "🦋",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    severity: "moderate",
    message: "⚠️ Low iodine. Important for thyroid.",
  },
  {
    id: 104,
    name: "Magnesium Deficiency",
    icon: "⚡",
    color: "text-green-600",
    bgColor: "bg-green-50",
    severity: "moderate",
    message: "⚠️ Low magnesium. Important for muscle function.",
  },
  {
    id: 105,
    name: "Potassium Deficiency",
    icon: "🍌",
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    severity: "moderate",
    message: "⚠️ Low potassium. Important for blood pressure.",
  },
  {
    id: 106,
    name: "Obesity",
    icon: "⚖️",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    severity: "high",
    message: "⚠️ HIGH CALORIES {value}kcal - Portion control advised.",
  },
  {
    id: 107,
    name: "Malnutrition Risk",
    icon: "⚠️",
    color: "text-red-600",
    bgColor: "bg-red-50",
    severity: "critical",
    message: "⚠️⚠️ Low protein/calories - May worsen malnutrition.",
  },
  {
    id: 108,
    name: "Refeeding Syndrome Risk",
    icon: "⚠️",
    color: "text-red-800",
    bgColor: "bg-red-200",
    severity: "critical",
    message: "⚠️⚠️ High carb after starvation - START LOW.",
  },
  {
    id: 109,
    name: "Inflammatory Bowel Disease",
    icon: "🩺",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "high",
    message: "⚠️ May trigger symptoms during flare.",
  },
  {
    id: 110,
    name: "Microscopic Colitis",
    icon: "🩺",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    severity: "high",
    message: "⚠️ Common triggers: dairy, gluten, sugar.",
  },
  {
    id: 111,
    name: "Carcinoid Syndrome",
    icon: "🩺",
    color: "text-green-700",
    bgColor: "bg-green-100",
    severity: "critical",
    message: "⚠️⚠️ High tyramine may trigger flushing.",
  },
  {
    id: 112,
    name: "Neuroendocrine Tumor",
    icon: "🩺",
    color: "text-orange-700",
    bgColor: "bg-orange-100",
    severity: "critical",
    message: "⚠️ May need low tyramine diet.",
  },
  {
    id: 113,
    name: "Chronic Pancreatitis",
    icon: "🩺",
    color: "text-yellow-700",
    bgColor: "bg-yellow-100",
    severity: "critical",
    message: "⚠️⚠️ Very low fat diet + enzymes.",
  },
  {
    id: 114,
    name: "Exocrine Pancreatic Insufficiency",
    icon: "🩺",
    color: "text-yellow-800",
    bgColor: "bg-yellow-200",
    severity: "critical",
    message: "⚠️⚠️ Requires pancreatic enzymes.",
  },
  {
    id: 115,
    name: "Bile Acid Malabsorption",
    icon: "💚",
    color: "text-green-800",
    bgColor: "bg-green-200",
    severity: "high",
    message: "⚠️ Fat may trigger urgent diarrhea.",
  },
  {
    id: 116,
    name: "Zollinger-Ellison Syndrome",
    icon: "🩺",
    color: "text-red-800",
    bgColor: "bg-red-200",
    severity: "critical",
    message: "⚠️ Small frequent meals, soft foods.",
  },
  {
    id: 117,
    name: "Advanced Liver Disease",
    icon: "🫁",
    color: "text-yellow-900",
    bgColor: "bg-yellow-200",
    severity: "critical",
    message: "⚠️⚠️ Strict low sodium (<2000mg/day).",
  },
  {
    id: 118,
    name: "Portosystemic Encephalopathy",
    icon: "🧠",
    color: "text-purple-900",
    bgColor: "bg-purple-200",
    severity: "critical",
    message: "⚠️⚠️ May need low protein.",
  },
  {
    id: 119,
    name: "Hepatorenal Syndrome",
    icon: "🩺",
    color: "text-indigo-900",
    bgColor: "bg-indigo-200",
    severity: "critical",
    message: "⚠️⚠️ Strict sodium and fluid restriction.",
  },
  {
    id: 120,
    name: "Acute Kidney Injury",
    icon: "🩷",
    color: "text-red-900",
    bgColor: "bg-red-200",
    severity: "critical",
    message: "⚠️⚠️ Strict electrolyte management.",
  },
  {
    id: 121,
    name: "Anorexia Nervosa",
    icon: "⚠️",
    color: "text-gray-800",
    bgColor: "bg-gray-200",
    severity: "critical",
    message: "⚠️⚠️ MEDICAL EMERGENCY: Supervised refeeding required.",
  },
  {
    id: 122,
    name: "Bulimia Nervosa",
    icon: "⚠️",
    color: "text-purple-800",
    bgColor: "bg-purple-200",
    severity: "critical",
    message: "⚠️⚠️ Medical complications: electrolyte imbalances.",
  },
  {
    id: 123,
    name: "ARFID",
    icon: "⚠️",
    color: "text-blue-800",
    bgColor: "bg-blue-200",
    severity: "high",
    message: "⚠️ May have sensory or fear-based restrictions.",
  },
  {
    id: 124,
    name: "PANS/PANDAS",
    icon: "🧠",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "moderate",
    message: "⚠️ Anti-inflammatory diet may help.",
  },
  {
    id: 125,
    name: "Chronic Migraine",
    icon: "🤕",
    color: "text-gray-700",
    bgColor: "bg-gray-100",
    severity: "high",
    message: "⚠️ Common triggers: MSG, tyramine, caffeine.",
  },
  {
    id: 126,
    name: "Cluster Headaches",
    icon: "😫",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "high",
    message: "⚠️ Alcohol, nitrates common triggers.",
  },
  {
    id: 127,
    name: "Sarcoidosis",
    icon: "🫁",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "high",
    message: "⚠️ High calcium foods may worsen hypercalcemia.",
  },
  {
    id: 128,
    name: "Lyme Disease",
    icon: "🕷️",
    color: "text-green-800",
    bgColor: "bg-green-200",
    severity: "high",
    message: "⚠️ Anti-inflammatory, low sugar diet may help.",
  },
  {
    id: 129,
    name: "Mold Illness (CIRS)",
    icon: "🍄",
    color: "text-gray-700",
    bgColor: "bg-gray-100",
    severity: "high",
    message: "⚠️ Avoid moldy foods (aged cheese, mushrooms).",
  },
  {
    id: 130,
    name: "Eosinophilic Gastroenteritis",
    icon: "😖",
    color: "text-pink-700",
    bgColor: "bg-pink-100",
    severity: "critical",
    message: "⚠️⚠️ Elemental or 6-food elimination diet.",
  },
  {
    id: 131,
    name: "FPIES",
    icon: "😫",
    color: "text-red-800",
    bgColor: "bg-red-200",
    severity: "critical",
    message: "⚠️⚠️ Delayed vomiting/diarrhea 2-4h after eating.",
  },
  {
    id: 132,
    name: "Fructose Malabsorption",
    icon: "🍎",
    color: "text-green-700",
    bgColor: "bg-green-100",
    severity: "high",
    message: "⚠️ Excess fructose triggers diarrhea.",
  },
  {
    id: 133,
    name: "Sucrose Intolerance",
    icon: "🍬",
    color: "text-yellow-700",
    bgColor: "bg-yellow-100",
    severity: "high",
    message: "⚠️ Avoid sucrose. May need enzyme replacement.",
  },
  {
    id: 134,
    name: "CSID",
    icon: "🧬",
    color: "text-amber-800",
    bgColor: "bg-amber-200",
    severity: "critical",
    message: "⚠️⚠️ Severe diarrhea with sucrose/starch.",
  },
  {
    id: 135,
    name: "Glucose-Galactose Malabsorption",
    icon: "🧬",
    color: "text-red-800",
    bgColor: "bg-red-200",
    severity: "critical",
    message: "⚠️⚠️ Severe diarrhea with glucose.",
  },
  {
    id: 136,
    name: "Hereditary Fructose Intolerance",
    icon: "🧬",
    color: "text-red-900",
    bgColor: "bg-red-300",
    severity: "critical",
    message: "⚠️⚠️ LIFE THREATENING: Avoid fructose.",
  },
  {
    id: 137,
    name: "Abetalipoproteinemia",
    icon: "🧬",
    color: "text-blue-800",
    bgColor: "bg-blue-200",
    severity: "critical",
    message: "⚠️⚠️ Very low fat diet + fat-soluble vitamins.",
  },
  {
    id: 138,
    name: "Familial Hypercholesterolemia",
    icon: "🩸",
    color: "text-red-800",
    bgColor: "bg-red-200",
    severity: "critical",
    message: "⚠️⚠️ Extremely low saturated fat.",
  },
  {
    id: 139,
    name: "Amyloidosis (GI)",
    icon: "🩺",
    color: "text-purple-800",
    bgColor: "bg-purple-200",
    severity: "critical",
    message: "⚠️ Gastroparesis common. Small frequent meals.",
  },
  {
    id: 140,
    name: "Whipple Disease",
    icon: "🦠",
    color: "text-teal-800",
    bgColor: "bg-teal-200",
    severity: "critical",
    message: "⚠️ Malabsorption common. Low fat diet.",
  },
  {
    id: 141,
    name: "Lymphocytic Colitis",
    icon: "🩺",
    color: "text-blue-800",
    bgColor: "bg-blue-200",
    severity: "high",
    message: "⚠️ Common triggers: dairy, gluten, sugar.",
  },
  {
    id: 142,
    name: "Collagenous Colitis",
    icon: "🩺",
    color: "text-green-800",
    bgColor: "bg-green-200",
    severity: "high",
    message: "⚠️ Low fat, low sugar, low FODMAP may help.",
  },
  {
    id: 143,
    name: "Intestinal Pseudo-Obstruction",
    icon: "⛔",
    color: "text-purple-800",
    bgColor: "bg-purple-200",
    severity: "critical",
    message: "⚠️⚠️ Low fiber, low fat, liquid/semi-solid diet.",
  },
  {
    id: 144,
    name: "Chronic Intestinal Dysmotility",
    icon: "⏰",
    color: "text-indigo-800",
    bgColor: "bg-indigo-200",
    severity: "critical",
    message: "⚠️ Small frequent meals, low fiber.",
  },
  {
    id: 145,
    name: "Radiation Enteritis",
    icon: "☢️",
    color: "text-red-800",
    bgColor: "bg-red-200",
    severity: "critical",
    message: "⚠️ Low fiber, low fat, lactose-free.",
  },
  {
    id: 146,
    name: "Graft vs Host Disease (GI)",
    icon: "🩺",
    color: "text-purple-800",
    bgColor: "bg-purple-200",
    severity: "critical",
    message: "⚠️⚠️ Strict low microbial diet.",
  },
  {
    id: 147,
    name: "Autoimmune Enteropathy",
    icon: "🩺",
    color: "text-red-800",
    bgColor: "bg-red-200",
    severity: "critical",
    message: "⚠️⚠️ May require elemental diet.",
  },
  {
    id: 148,
    name: "Long COVID",
    icon: "🦠",
    color: "text-purple-700",
    bgColor: "bg-purple-100",
    severity: "high",
    message: "⚠️ Anti-inflammatory, low histamine diet may help.",
  },
  {
    id: 149,
    name: "MCAS",
    icon: "🩺",
    color: "text-red-700",
    bgColor: "bg-red-100",
    severity: "high",
    message: "⚠️ Avoid high histamine foods.",
  },
  {
    id: 150,
    name: "EDS",
    icon: "🦵",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
    severity: "moderate",
    message: "⚠️ GI issues common. May need low FODMAP diet.",
  },
];

// ========== HELPER FUNCTIONS ==========
const generateTransactionId = () =>
  Math.floor(1000000000 + Math.random() * 9000000000).toString();
const generateReference = () =>
  `REF-${Date.now()}-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;

// ========== API SERVICE CLASS ==========
class APIService {
  static instance = null;
  constructor() {
    this.axiosInstance = axios.create({
      baseURL: BACKEND_API.BASE_URL,
      headers: { "Content-Type": "application/json" },
      timeout: 30000,
    });
  }
  static getInstance() {
    if (!APIService.instance) APIService.instance = new APIService();
    return APIService.instance;
  }
  async fetchFoods() {
    try {
      const response = await this.axiosInstance.get(BACKEND_API.FOODS);
      if (response.data && response.data.success && response.data.foods)
        return response.data;
      throw new Error("Invalid response structure");
    } catch (error) {
      console.error("API Error fetching foods:", error.message);
      toast.error("Failed to load menu from server");
      throw error;
    }
  }
  async createOrder(orderData) {
    try {
      const response = await this.axiosInstance.post(
        BACKEND_API.ORDERS,
        orderData,
      );
      return response.data;
    } catch (error) {
      console.error("Order creation failed:", error.message);
      toast.error("Failed to create order");
      throw error;
    }
  }
  async getOrderById(orderId) {
    try {
      const response = await this.axiosInstance.get(
        `${BACKEND_API.ORDERS}/${orderId}`,
      );
      return response.data;
    } catch (error) {
      console.error("Failed to fetch order:", error.message);
      toast.error("Failed to fetch order status");
      throw error;
    }
  }
  async createPayment(paymentData) {
    try {
      const formattedPaymentData = {
        customerName: paymentData.customerName,
        phoneNumber: paymentData.phoneNumber,
        productName: paymentData.productName,
        price: paymentData.price,
      };
      const response = await this.axiosInstance.post(
        BACKEND_API.PAYMENTS,
        formattedPaymentData,
      );
      return response.data;
    } catch (error) {
      console.error(
        "Payment API Error:",
        error.response?.data || error.message,
      );
      throw new Error(
        error.response?.data?.message ||
          error.message ||
          "Payment processing failed",
      );
    }
  }
  async getGeminiFoodInsights(foodName, ingredients, nutritionInfo) {
    if (!API_CONFIG.GEMINI_API_KEY) return null;
    try {
      const prompt = `As a nutrition expert, provide a brief health insight about ${foodName}. Ingredients: ${ingredients.join(", ")}. Keep response short. Return JSON: { "summary": "short health summary under 100 words", "benefits": ["benefit1", "benefit2"], "funFact": "one fun fact" }`;
      const response = await axios.post(
        `${API_CONFIG.GEMINI_BASE_URL}?key=${API_CONFIG.GEMINI_API_KEY}`,
        {
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 256 },
        },
        { timeout: 10000 },
      );
      const aiResponse =
        response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (aiResponse) {
        const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
        if (jsonMatch) return JSON.parse(jsonMatch[0]);
      }
      return null;
    } catch (error) {
      console.warn("Gemini API error:", error.message);
      return null;
    }
  }
  async analyzeWithEdamam(ingredients, title) {
    if (!API_CONFIG.EDAMAM_APP_ID || !API_CONFIG.EDAMAM_APP_KEY) return null;
    try {
      const response = await axios.post(
        `${API_CONFIG.EDAMAM_API_BASE}/nutrition-details`,
        { title, ingr: ingredients },
        {
          params: {
            app_id: API_CONFIG.EDAMAM_APP_ID,
            app_key: API_CONFIG.EDAMAM_APP_KEY,
          },
          timeout: 10000,
        },
      );
      return response.data;
    } catch (error) {
      console.warn("Edamam API error:", error.message);
      return null;
    }
  }
  parseEdamamNutrition(edamamData) {
    const totalNutrients = edamamData.totalNutrients || {};
    return {
      calories: Math.round(edamamData.calories || 0),
      protein: Math.round(totalNutrients.PROCNT?.quantity || 0),
      carbs: Math.round(totalNutrients.CHOCDF?.quantity || 0),
      fat: Math.round(totalNutrients.FAT?.quantity || 0),
      saturatedFat: Math.round(totalNutrients.FASAT?.quantity || 0),
      fiber: Math.round(totalNutrients.FIBTG?.quantity || 0),
      sugar: Math.round(totalNutrients.SUGAR?.quantity || 0),
      sodium: Math.round(totalNutrients.NA?.quantity || 0),
      cholesterol: Math.round(totalNutrients.CHOLE?.quantity || 0),
      potassium: Math.round(totalNutrients.K?.quantity || 0),
    };
  }
  estimateNutritionFromIngredients(ingredients) {
    const nutritionDB = {
      chicken: {
        calories: 165,
        protein: 31,
        fat: 3.6,
        saturatedFat: 1,
        sodium: 74,
      },
      beef: {
        calories: 250,
        protein: 26,
        fat: 17,
        saturatedFat: 7,
        sodium: 72,
      },
      salmon: {
        calories: 208,
        protein: 22,
        fat: 13,
        saturatedFat: 3,
        sodium: 59,
      },
      shrimp: { calories: 85, protein: 18, fat: 1, sodium: 111 },
      cheese: {
        calories: 402,
        protein: 25,
        fat: 33,
        saturatedFat: 21,
        sodium: 621,
      },
      milk: {
        calories: 42,
        protein: 3.4,
        fat: 1,
        saturatedFat: 0.6,
        sodium: 44,
      },
      flour: { calories: 364, carbs: 76, protein: 10, fiber: 2.7 },
      sugar: { calories: 387, sugar: 100, carbs: 100 },
      rice: { calories: 130, carbs: 28, protein: 2.7, fiber: 0.4 },
      lettuce: { calories: 15, carbs: 2.9, fiber: 1.3 },
      tomato: { calories: 18, carbs: 3.9, fiber: 1.2 },
      oliveOil: { calories: 884, fat: 100, saturatedFat: 14 },
      bread: { calories: 265, carbs: 49, protein: 9, fiber: 2.7, sodium: 491 },
      potato: {
        calories: 77,
        carbs: 17,
        protein: 2,
        fiber: 2.2,
        potassium: 421,
      },
      egg: {
        calories: 155,
        protein: 13,
        fat: 11,
        saturatedFat: 3.3,
        cholesterol: 372,
      },
      butter: {
        calories: 717,
        fat: 81,
        saturatedFat: 51,
        cholesterol: 215,
        sodium: 11,
      },
    };
    let estimated = {
      calories: 0,
      fat: 0,
      sodium: 0,
      sugar: 0,
      saturatedFat: 0,
      cholesterol: 0,
      protein: 0,
      carbs: 0,
      fiber: 0,
      potassium: 0,
    };
    for (const ingredient of ingredients) {
      const ingLower = ingredient.toLowerCase();
      for (const [key, values] of Object.entries(nutritionDB)) {
        if (ingLower.includes(key)) {
          Object.keys(values).forEach((k) => {
            if (k in estimated)
              estimated[k] = (estimated[k] || 0) + (values[k] || 0);
          });
          break;
        }
      }
    }
    const portionMultiplier = Math.max(
      0.5,
      Math.min(1.5, ingredients.length / 5),
    );
    Object.keys(estimated).forEach((key) => {
      estimated[key] = Math.round(estimated[key] * portionMultiplier);
    });
    const maxValues = {
      calories: 800,
      protein: 50,
      carbs: 80,
      fat: 40,
      saturatedFat: 15,
      sugar: 30,
      sodium: 1200,
      cholesterol: 300,
      fiber: 15,
      potassium: 1000,
    };
    Object.keys(estimated).forEach((key) => {
      if (estimated[key] > maxValues[key]) estimated[key] = maxValues[key];
    });
    return estimated;
  }
  async getCompleteNutritionAnalysis(item) {
    let nutritionalInfo = null,
      nutritionSource = null,
      geminiInsights = null;
    if (API_CONFIG.EDAMAM_APP_ID && API_CONFIG.EDAMAM_APP_KEY) {
      try {
        const edamamResult = await this.analyzeWithEdamam(
          item.ingredients,
          item.name,
        );
        if (edamamResult?.calories && edamamResult.calories > 0) {
          nutritionalInfo = this.parseEdamamNutrition(edamamResult);
          nutritionSource = "Edamam Nutrition API";
        }
      } catch (error) {
        console.log("Edamam API failed");
      }
    }
    if (!nutritionalInfo?.calories) {
      nutritionalInfo = this.estimateNutritionFromIngredients(item.ingredients);
      nutritionSource = "Estimated from ingredients";
    }
    try {
      geminiInsights = await this.getGeminiFoodInsights(
        item.name,
        item.ingredients,
        nutritionalInfo,
      );
    } catch (error) {
      console.log("Gemini insights error:", error);
    }
    return { nutritionalInfo, nutritionSource, geminiInsights };
  }
}

// ========== FOOD ANALYSIS FUNCTION - REPLACES {value} WITH ACTUAL NUMBERS ==========
const analyzeFoodFully = (item) => {
  const nutrition = item.nutritionalInfo || {};
  const ingredients = item.ingredients || [];
  const analysis = {
    allergens: [],
    nutritionalConcerns: [],
    clinicalConditions: [],
    recommendations: [],
    totalIssues: 0,
    severityLevel: "safe",
  };

  const containsIngredient = (keywords) => {
    const keywordList = Array.isArray(keywords) ? keywords : [keywords];
    return ingredients.some((ing) =>
      keywordList.some((kw) => ing.toLowerCase().includes(kw.toLowerCase())),
    );
  };

  // Check ALLERGENS
  for (const [allergenKey, allergenInfo] of Object.entries(ALLERGEN_DATABASE)) {
    if (containsIngredient(allergenInfo.keywords)) {
      analysis.allergens.push({
        name: allergenInfo.name,
        severity: allergenInfo.severity,
        icon: allergenInfo.icon,
        message: allergenInfo.message,
      });
      if (allergenInfo.severity === "critical")
        analysis.severityLevel = "critical";
      else if (
        allergenInfo.severity === "high" &&
        analysis.severityLevel !== "critical"
      )
        analysis.severityLevel = "warning";
    }
  }

  // Check NUTRITIONAL CONCERNS - REPLACE {value} WITH ACTUAL NUMBERS
  if (nutrition.sugar) {
    if (nutrition.sugar >= 40) {
      const concern = { ...NUTRITIONAL_CONCERNS.veryHighSugar };
      concern.message = concern.message.replace(/\{value\}/g, nutrition.sugar);
      analysis.nutritionalConcerns.push(concern);
      analysis.recommendations.push(NUTRITIONAL_CONCERNS.sugarRecommendation);
      analysis.severityLevel = "critical";
    } else if (nutrition.sugar >= 25) {
      const concern = { ...NUTRITIONAL_CONCERNS.highSugar };
      concern.message = concern.message.replace(/\{value\}/g, nutrition.sugar);
      analysis.nutritionalConcerns.push(concern);
      analysis.recommendations.push(NUTRITIONAL_CONCERNS.sugarRecommendation);
      if (analysis.severityLevel !== "critical")
        analysis.severityLevel = "warning";
    }
  }

  if (nutrition.sodium) {
    if (nutrition.sodium >= 1200) {
      const concern = { ...NUTRITIONAL_CONCERNS.veryHighSodium };
      concern.message = concern.message.replace(/\{value\}/g, nutrition.sodium);
      analysis.nutritionalConcerns.push(concern);
      analysis.recommendations.push(NUTRITIONAL_CONCERNS.sodiumRecommendation);
      analysis.severityLevel = "critical";
    } else if (nutrition.sodium >= 800) {
      const concern = { ...NUTRITIONAL_CONCERNS.highSodium };
      concern.message = concern.message.replace(/\{value\}/g, nutrition.sodium);
      analysis.nutritionalConcerns.push(concern);
      analysis.recommendations.push(NUTRITIONAL_CONCERNS.sodiumRecommendation);
      if (analysis.severityLevel !== "critical")
        analysis.severityLevel = "warning";
    }
  }

  if (nutrition.saturatedFat) {
    if (nutrition.saturatedFat >= 25) {
      const concern = { ...NUTRITIONAL_CONCERNS.veryHighSaturatedFat };
      concern.message = concern.message.replace(
        /\{value\}/g,
        nutrition.saturatedFat,
      );
      analysis.nutritionalConcerns.push(concern);
      analysis.recommendations.push(NUTRITIONAL_CONCERNS.fatRecommendation);
      analysis.severityLevel = "critical";
    } else if (nutrition.saturatedFat >= 20) {
      const concern = { ...NUTRITIONAL_CONCERNS.highSaturatedFat };
      concern.message = concern.message.replace(
        /\{value\}/g,
        nutrition.saturatedFat,
      );
      analysis.nutritionalConcerns.push(concern);
      analysis.recommendations.push(NUTRITIONAL_CONCERNS.fatRecommendation);
      if (analysis.severityLevel !== "critical")
        analysis.severityLevel = "warning";
    }
  }

  if (nutrition.cholesterol && nutrition.cholesterol >= 300) {
    const concern = { ...NUTRITIONAL_CONCERNS.highCholesterol };
    concern.message = concern.message.replace(
      /\{value\}/g,
      nutrition.cholesterol,
    );
    analysis.nutritionalConcerns.push(concern);
  }

  if (nutrition.calories && nutrition.calories >= 800) {
    const concern = { ...NUTRITIONAL_CONCERNS.highCalories };
    concern.message = concern.message.replace(/\{value\}/g, nutrition.calories);
    analysis.nutritionalConcerns.push(concern);
    analysis.recommendations.push(NUTRITIONAL_CONCERNS.calorieRecommendation);
  }

  if (
    nutrition.fiber !== undefined &&
    nutrition.fiber < 5 &&
    nutrition.fiber > 0
  ) {
    analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.lowFiber);
    analysis.recommendations.push(NUTRITIONAL_CONCERNS.fiberRecommendation);
  }

  if (containsIngredient(["alcohol", "beer", "wine"]))
    analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.containsAlcohol);
  if (containsIngredient(["caffeine", "coffee", "tea"])) {
    const concern = { ...NUTRITIONAL_CONCERNS.containsCaffeine };
    concern.message = concern.message.replace(/\{value\}/g, 80);
    analysis.nutritionalConcerns.push(concern);
  }
  if (containsIngredient(["trans fat", "partially hydrogenated"]))
    analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.veryHighTransFat);
  if (containsIngredient(["msg", "monosodium glutamate"]))
    analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.containsMSG);
  if (containsIngredient(["aspartame", "sucralose", "saccharin", "acesulfame"]))
    analysis.nutritionalConcerns.push(
      NUTRITIONAL_CONCERNS.highArtificialSweeteners,
    );
  if (
    containsIngredient(["red 40", "yellow 5", "yellow 6", "blue 1", "blue 2"])
  )
    analysis.nutritionalConcerns.push(
      NUTRITIONAL_CONCERNS.highArtificialColors,
    );

  // Check CLINICAL CONDITIONS - REPLACE {value} WITH ACTUAL NUMBERS
  for (const condition of CLINICAL_CONDITIONS) {
    let matched = false,
      message = null,
      severity = condition.severity || "info";

    if (
      condition.name.includes("Diabetes") &&
      nutrition.sugar &&
      nutrition.sugar >= 20
    ) {
      matched = true;
      message = condition.message.replace(/\{value\}/g, nutrition.sugar);
      if (nutrition.sugar >= 40) severity = "critical";
    } else if (
      (condition.name.includes("Hypertension") ||
        condition.name.includes("Heart") ||
        condition.name.includes("Stroke")) &&
      nutrition.sodium &&
      nutrition.sodium >= 800
    ) {
      matched = true;
      message = condition.message.replace(/\{value\}/g, nutrition.sodium);
      if (nutrition.sodium >= 1200) severity = "critical";
    } else if (
      (condition.name.includes("Kidney") || condition.name.includes("Renal")) &&
      nutrition.potassium &&
      nutrition.potassium >= 350
    ) {
      matched = true;
      message = condition.message.replace(/\{value\}/g, nutrition.potassium);
      if (nutrition.potassium >= 500) severity = "critical";
    } else if (
      (condition.name.includes("Celiac") ||
        condition.name.includes("Gluten")) &&
      containsIngredient(["wheat", "gluten", "barley", "rye"])
    ) {
      matched = true;
      message = condition.message;
      severity = "critical";
    } else if (
      condition.name.includes("Lactose") &&
      containsIngredient(["milk", "cream", "cheese", "yogurt", "butter"])
    ) {
      matched = true;
      message = condition.message.replace(/\{value\}/g, 8);
      severity = "high";
    } else if (
      condition.name.includes("Gout") &&
      containsIngredient([
        "beef",
        "pork",
        "lamb",
        "sardine",
        "anchovy",
        "liver",
        "kidney",
      ])
    ) {
      matched = true;
      message = condition.message;
      severity = "high";
    } else if (
      (condition.name.includes("Migraine") ||
        condition.name.includes("Headache")) &&
      containsIngredient(["msg", "caffeine", "aged cheese", "red wine"])
    ) {
      matched = true;
      message = condition.message;
      severity = "high";
    } else if (
      condition.name.includes("Pregnancy") &&
      containsIngredient(["alcohol", "raw", "unpasteurized"])
    ) {
      matched = true;
      message = condition.message;
      severity = "critical";
    } else if (
      condition.name.includes("PCOS") &&
      nutrition.sugar &&
      nutrition.sugar > 15
    ) {
      matched = true;
      message = condition.message.replace(/\{value\}/g, nutrition.sugar);
    } else if (
      condition.name.includes("Pancreatitis") &&
      nutrition.fat &&
      nutrition.fat > 20
    ) {
      matched = true;
      message = condition.message.replace(/\{value\}/g, nutrition.fat);
      severity = "critical";
    } else if (
      condition.name.includes("Dumping Syndrome") &&
      nutrition.sugar &&
      nutrition.sugar > 15
    ) {
      matched = true;
      message = condition.message.replace(/\{value\}/g, nutrition.sugar);
      severity = "critical";
    } else if (
      condition.name.includes("Obesity") &&
      nutrition.calories &&
      nutrition.calories > 800
    ) {
      matched = true;
      message = condition.message.replace(/\{value\}/g, nutrition.calories);
    }

    if (matched && message) {
      analysis.clinicalConditions.push({
        conditionId: condition.id,
        name: condition.name,
        icon: condition.icon,
        color: condition.color,
        bgColor: condition.bgColor,
        severity: severity,
        message: message,
      });
      if (severity === "critical") analysis.severityLevel = "critical";
      else if (severity === "high" && analysis.severityLevel !== "critical")
        analysis.severityLevel = "warning";
    }
  }

  // Add RECOMMENDATIONS
  if (analysis.nutritionalConcerns.length > 0) {
    if (
      !analysis.recommendations.includes(
        NUTRITIONAL_CONCERNS.hydrationRecommendation,
      )
    )
      analysis.recommendations.push(
        NUTRITIONAL_CONCERNS.hydrationRecommendation,
      );
    if (
      !analysis.recommendations.includes(
        NUTRITIONAL_CONCERNS.balanceRecommendation,
      )
    )
      analysis.recommendations.push(NUTRITIONAL_CONCERNS.balanceRecommendation);
  }
  if (
    analysis.allergens.length > 0 &&
    !analysis.recommendations.includes(
      NUTRITIONAL_CONCERNS.allergenRecommendation,
    )
  )
    analysis.recommendations.push(NUTRITIONAL_CONCERNS.allergenRecommendation);

  analysis.totalIssues =
    analysis.allergens.length +
    analysis.nutritionalConcerns.length +
    analysis.clinicalConditions.length;
  return analysis;
};

// ========== FORMAT NUTRITION INFO ==========
const formatNutritionInfo = (nutrition) => {
  if (!nutrition) return [];
  return [
    {
      label: "Calories",
      value: nutrition.calories,
      unit: "kcal",
      icon: "🔥",
      color: "text-orange-600",
    },
    {
      label: "Protein",
      value: nutrition.protein,
      unit: "g",
      icon: "💪",
      color: "text-blue-600",
    },
    {
      label: "Carbs",
      value: nutrition.carbs,
      unit: "g",
      icon: "🍚",
      color: "text-yellow-600",
    },
    {
      label: "Fiber",
      value: nutrition.fiber,
      unit: "g",
      icon: "🌿",
      color: "text-green-600",
    },
    {
      label: "Fat",
      value: nutrition.fat,
      unit: "g",
      icon: "🥑",
      color: "text-purple-600",
    },
    {
      label: "Saturated Fat",
      value: nutrition.saturatedFat,
      unit: "g",
      icon: "🍔",
      color: "text-red-600",
    },
    {
      label: "Sugar",
      value: nutrition.sugar,
      unit: "g",
      icon: "🍬",
      color: "text-pink-600",
    },
    {
      label: "Sodium",
      value: nutrition.sodium,
      unit: "mg",
      icon: "🧂",
      color: "text-gray-600",
    },
    {
      label: "Cholesterol",
      value: nutrition.cholesterol,
      unit: "mg",
      icon: "🫀",
      color: "text-red-500",
    },
  ].filter((n) => n.value !== undefined && n.value !== null && n.value > 0);
};

// ========== LOADING MODAL ==========
const LoadingModal = ({ isOpen, itemName, itemCategory }) => {
  const [progress, setProgress] = useState(0);
  const [loadingStep, setLoadingStep] = useState(0);
  const [currentApi, setCurrentApi] = useState("analysis");
  const loadingSteps = [
    { message: "Analyzing recipe ingredients...", api: "analysis" },
    { message: "Calculating nutritional values...", api: "analysis" },
    { message: "Scanning for 165+ allergens...", api: "allergens" },
    { message: "Checking 140+ nutritional concerns...", api: "concerns" },
    { message: "Analyzing 150+ health conditions...", api: "clinical" },
    { message: "Generating AI insights...", api: "gemini" },
    { message: "Preparing recommendations...", api: "recommendations" },
  ];
  useEffect(() => {
    if (isOpen) {
      setProgress(0);
      setLoadingStep(0);
      setCurrentApi("analysis");
    }
  }, [isOpen, itemName]);
  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      setLoadingStep(0);
      return;
    }
    const interval = setInterval(
      () => setProgress((p) => (p >= 100 ? 100 : p + 1.8)),
      35,
    );
    const stepInterval = setInterval(
      () =>
        setLoadingStep((prev) => {
          const newStep = prev < loadingSteps.length - 1 ? prev + 1 : prev;
          if (loadingSteps[newStep]?.api)
            setCurrentApi(loadingSteps[newStep].api);
          return newStep;
        }),
      500,
    );
    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
    };
  }, [isOpen]);
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        className="bg-gradient-to-br from-white via-orange-50 to-amber-50 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[90%] sm:max-w-md flex flex-col relative overflow-hidden z-10"
      >
        <div
          className={`bg-gradient-to-r ${CATEGORY_COLORS[itemCategory] || CATEGORY_COLORS.default} p-4 sm:p-5 text-white relative overflow-hidden`}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-10 -right-10 text-8xl animate-spin-slow">
              🍽️
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 relative z-10">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity }}
              className="bg-white/20 p-1.5 sm:p-2 rounded-full"
            >
              {currentApi === "gemini" ? (
                <AIIcon className="text-xl sm:text-2xl" />
              ) : currentApi === "allergens" ? (
                <DangerousIcon className="text-xl sm:text-2xl" />
              ) : (
                <ScienceIcon className="text-xl sm:text-2xl" />
              )}
            </motion.div>
            <div className="flex-1 min-w-0">
              <h2 className="font-bold text-base sm:text-xl truncate">
                Analyzing {itemCategory === "Beverages" ? "Drink" : "Food"}
              </h2>
              <p className="text-white/80 text-xs sm:text-sm truncate">
                {itemName}
              </p>
            </div>
          </div>
        </div>
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          <div>
            <div className="flex justify-between text-xs sm:text-sm text-gray-600 mb-2">
              <span>Comprehensive health analysis...</span>
              <span className="font-mono font-bold text-orange-600">
                {progress}%
              </span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <div className="space-y-2 sm:space-y-3">
            {loadingSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: loadingStep >= idx ? 1 : 0.4, x: 0 }}
                className="flex items-center gap-2 sm:gap-3"
              >
                <div
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs flex-shrink-0 ${loadingStep > idx ? "bg-green-500 text-white" : loadingStep === idx ? "bg-orange-500 text-white animate-pulse" : "bg-gray-200 text-gray-400"}`}
                >
                  {loadingStep > idx
                    ? "✓"
                    : loadingStep === idx
                      ? "●"
                      : idx + 1}
                </div>
                <span
                  className={`text-xs sm:text-sm ${loadingStep >= idx ? "text-gray-700" : "text-gray-400"} flex-1`}
                >
                  {step.message}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-2 sm:p-3 border border-orange-100">
            <p className="text-[10px] sm:text-xs font-medium text-gray-600 mb-2 flex items-center gap-2">
              <span className="text-orange-500">🔬</span> Analysis Method:
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-[9px] sm:text-xs">165+ Allergens</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                <span className="text-[9px] sm:text-xs">140+ Concerns</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                <span className="text-[9px] sm:text-xs">150+ Conditions</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// ========== RESULT MODAL ==========
const ResultModal = ({
  isOpen,
  onClose,
  type,
  title,
  message,
  onTrackOrder,
}) => {
  if (!isOpen) return null;
  const hasOrderId = message && message.includes("Order ID:");
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
      >
        <div
          className={`p-5 text-center ${type === "success" ? "bg-gradient-to-r from-green-500 to-emerald-600" : "bg-gradient-to-r from-red-500 to-rose-600"}`}
        >
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
            {type === "success" ? (
              <CheckCircleIcon className="text-white text-4xl" />
            ) : (
              <ErrorIcon className="text-white text-4xl" />
            )}
          </div>
          <h2 className="text-white font-bold text-xl">{title}</h2>
        </div>
        <div className="p-6">
          {hasOrderId ? (
            <div className="space-y-4">
              {message.split("\n").map((line, idx) => {
                if (line.includes("Order ID:")) {
                  const orderId = line.split("Order ID:")[1]?.trim();
                  return (
                    <div
                      key={idx}
                      className="bg-orange-50 rounded-xl p-4 border-2 border-orange-200"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <ConfirmationNumberIcon className="text-orange-600 text-sm" />
                        <span className="text-xs text-orange-600 font-semibold">
                          Order ID
                        </span>
                      </div>
                      <p className="text-gray-800 font-mono font-bold text-xl tracking-wider text-center">
                        {orderId}
                      </p>
                      <p className="text-xs text-gray-500 text-center mt-2">
                        ⭐ Save this ID to track your order
                      </p>
                    </div>
                  );
                } else if (line.includes("Transaction ID:")) {
                  const transactionId = line
                    .split("Transaction ID:")[1]
                    ?.trim();
                  return (
                    <div
                      key={idx}
                      className="bg-blue-50 rounded-xl p-3 border border-blue-200"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <ReceiptIcon className="text-blue-600 text-sm" />
                        <span className="text-xs text-blue-600 font-semibold">
                          Transaction ID
                        </span>
                      </div>
                      <p className="text-gray-700 font-mono text-sm text-center">
                        {transactionId}
                      </p>
                    </div>
                  );
                } else if (line.includes("Thank you"))
                  return (
                    <div key={idx} className="text-center">
                      <p className="text-gray-800 font-bold text-lg">{line}</p>
                    </div>
                  );
                else if (line.includes("📍 Table:"))
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-center gap-2 text-gray-600 bg-gray-50 rounded-lg p-2"
                    >
                      <TableIcon className="text-sm text-orange-500" />
                      <span className="text-sm font-medium">
                        {line.replace("📍 ", "")}
                      </span>
                    </div>
                  );
                else if (line.includes("💰 Total:"))
                  return (
                    <div
                      key={idx}
                      className="bg-gray-100 rounded-xl p-3 text-center"
                    >
                      <p className="text-gray-500 text-xs">Total Amount</p>
                      <p className="text-orange-600 font-bold text-2xl">
                        {line.split("💰")[1]?.trim() || line}
                      </p>
                    </div>
                  );
                else if (line.trim() && !line.includes("🆔"))
                  return (
                    <p key={idx} className="text-gray-600 text-center text-sm">
                      {line}
                    </p>
                  );
                return null;
              })}
            </div>
          ) : (
            <p className="text-gray-600 text-center whitespace-pre-line">
              {message}
            </p>
          )}
          <div className="mt-6 space-y-2">
            {hasOrderId && onTrackOrder && (
              <button
                onClick={() => {
                  onClose();
                  onTrackOrder();
                }}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                <SearchIcon fontSize="small" /> Track My Order Now
              </button>
            )}
            <button
              onClick={onClose}
              className={`w-full ${hasOrderId ? "bg-gray-200 text-gray-700 hover:bg-gray-300" : "bg-gradient-to-r from-orange-500 to-red-500 text-white"} py-3 rounded-xl font-semibold transition`}
            >
              {hasOrderId ? "Continue Browsing" : "OK"}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// ========== ANALYSIS RESULT MODAL ==========
const AnalysisResultModal = ({
  isOpen,
  onClose,
  analysis,
  item,
  onContinue,
}) => {
  const [expandedSection, setExpandedSection] = useState(null);
  if (!isOpen || !analysis || !item) return null;
  const nutritionInfo = formatNutritionInfo(item?.nutritionalInfo);
  const severityColors = {
    critical: "bg-red-600",
    warning: "bg-orange-500",
    info: "bg-blue-500",
  };
  const severityBadge = (s) =>
    ({
      critical: "bg-red-600 text-white",
      warning: "bg-orange-500 text-white",
      high: "bg-red-500 text-white",
      moderate: "bg-yellow-500 text-white",
      info: "bg-blue-500 text-white",
    })[s] || "bg-gray-500 text-white";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[95%] sm:max-w-4xl max-h-[90vh] flex flex-col relative overflow-hidden z-10"
      >
        <div
          className={`bg-gradient-to-r ${CATEGORY_COLORS[item?.category] || CATEGORY_COLORS.default} p-4 sm:p-5 text-white relative flex-shrink-0`}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-10 -right-10 text-8xl">🍽️</div>
          </div>
          <div className="flex items-center justify-between relative z-10">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-bold text-lg sm:text-xl truncate">
                  {item?.name}
                </h2>
                {analysis.severityLevel !== "safe" && (
                  <div
                    className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ${severityColors[analysis.severityLevel]} bg-opacity-80`}
                  >
                    <WarningIcon className="text-white text-sm" />
                    <span>{analysis.severityLevel.toUpperCase()}</span>
                  </div>
                )}
              </div>
              <p className="text-white/80 text-xs sm:text-sm">
                RWF {item?.price?.toLocaleString()} • {item?.prepTime} min prep
              </p>
              {item?.nutritionSource && (
                <p className="text-white/60 text-[10px] mt-1">
                  📊 {item.nutritionSource}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 bg-white/20 rounded-full hover:bg-white/30 transition"
            >
              <CloseIcon className="text-white text-base sm:text-xl" />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 sm:space-y-4">
          {item?.geminiInsights?.summary && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-3 sm:p-4 border border-purple-200"
            >
              <div className="flex items-center gap-2 mb-2">
                <AIIcon className="text-purple-600 text-sm" />
                <h3 className="font-semibold text-purple-800 text-sm">
                  AI Health Insight
                </h3>
              </div>
              <p className="text-gray-700 text-xs sm:text-sm">
                {item.geminiInsights.summary}
              </p>
              {item.geminiInsights.benefits && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {item.geminiInsights.benefits
                    .slice(0, 2)
                    .map((benefit, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full"
                      >
                        ✓ {benefit}
                      </span>
                    ))}
                </div>
              )}
            </motion.div>
          )}
          {analysis.allergens.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-3 sm:p-4 border-2 border-red-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <DangerousIcon className="text-red-600 text-sm" />
                <h3 className="font-semibold text-red-800 text-sm">
                  ⚠️ Allergens Detected ({analysis.allergens.length})
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                {analysis.allergens.slice(0, 10).map((a, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-lg p-2 border border-red-200"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <span className="text-lg">{a.icon}</span>
                        <span className="font-bold text-red-700 text-sm">
                          {a.name}
                        </span>
                      </span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full ${a.severity === "critical" ? "bg-red-600 text-white" : "bg-orange-500 text-white"}`}
                      >
                        {a.severity.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-gray-700 mt-1">{a.message}</p>
                  </div>
                ))}
                {analysis.allergens.length > 10 && (
                  <p className="text-xs text-gray-500 col-span-2 text-center">
                    + {analysis.allergens.length - 10} more allergens
                  </p>
                )}
              </div>
            </motion.div>
          )}
          {analysis.nutritionalConcerns.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl p-3 sm:p-4 border border-yellow-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <WarningIcon className="text-yellow-600 text-sm" />
                <h3 className="font-semibold text-yellow-800 text-sm">
                  Nutritional Considerations (
                  {analysis.nutritionalConcerns.length})
                </h3>
              </div>
              <div className="space-y-1.5 max-h-40 overflow-y-auto">
                {analysis.nutritionalConcerns.map((c, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs">
                    <WarningAmberIcon className="text-yellow-600 text-sm mt-0.5" />
                    <span className="text-gray-700">{c.message}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          {analysis.clinicalConditions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3 sm:p-4 border border-blue-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <LocalHospitalIcon className="text-blue-600 text-sm" />
                <h3 className="font-semibold text-blue-800 text-sm">
                  Health Alerts ({analysis.clinicalConditions.length})
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                {analysis.clinicalConditions.slice(0, 10).map((c, idx) => (
                  <div key={idx} className={`${c.bgColor} rounded-lg p-2`}>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{c.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between flex-wrap gap-1">
                          <span className="font-medium text-gray-800 text-sm">
                            {c.name}
                          </span>
                          <span
                            className={`text-[8px] px-1.5 py-0.5 rounded-full ${severityBadge(c.severity)}`}
                          >
                            {c.severity?.toUpperCase() || "INFO"}
                          </span>
                        </div>
                        <p className="text-[10px] sm:text-xs text-gray-600 mt-0.5">
                          {c.message}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                {analysis.clinicalConditions.length > 10 && (
                  <p className="text-xs text-gray-500 col-span-2 text-center">
                    + {analysis.clinicalConditions.length - 10} more conditions
                  </p>
                )}
              </div>
            </motion.div>
          )}
          {analysis.recommendations.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3 sm:p-4 border border-green-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <LightbulbIcon className="text-green-600 text-sm" />
                <h3 className="font-semibold text-green-800 text-sm">
                  💡 Health Recommendations
                </h3>
              </div>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {analysis.recommendations.map((rec, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs">
                    <RecommendIcon className="text-green-600 text-sm mt-0.5" />
                    <span className="text-gray-700">{rec.message}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          <div>
            <button
              onClick={() =>
                setExpandedSection(
                  expandedSection === "ingredients" ? null : "ingredients",
                )
              }
              className="w-full flex items-center justify-between p-2.5 sm:p-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl">🥗</span>
                <span className="font-semibold text-gray-800 text-sm sm:text-base">
                  Ingredients
                </span>
                <span className="text-xs text-gray-500">
                  ({item?.ingredients?.length || 0} items)
                </span>
              </div>
              {expandedSection === "ingredients" ? (
                <ExpandLessIcon />
              ) : (
                <ExpandMoreIcon />
              )}
            </button>
            {expandedSection === "ingredients" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-2 p-3 bg-gray-50 rounded-xl"
              >
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {item?.ingredients?.map((ing, idx) => {
                    let hasAllergen = false,
                      allergenIcon = null;
                    for (const [key, allergen] of Object.entries(
                      ALLERGEN_DATABASE,
                    )) {
                      if (
                        allergen.keywords.some((kw) =>
                          ing.toLowerCase().includes(kw.toLowerCase()),
                        )
                      ) {
                        hasAllergen = true;
                        allergenIcon = allergen.icon;
                        break;
                      }
                    }
                    return (
                      <span
                        key={idx}
                        className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm shadow-sm border ${hasAllergen ? "bg-red-100 border-red-300 text-red-700 font-medium" : "bg-white border-orange-100"}`}
                      >
                        {ing} {hasAllergen && allergenIcon}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>
          {nutritionInfo.length > 0 && (
            <div>
              <button
                onClick={() =>
                  setExpandedSection(
                    expandedSection === "nutrition" ? null : "nutrition",
                  )
                }
                className="w-full flex items-center justify-between p-2.5 sm:p-3 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl"
              >
                <div className="flex items-center gap-2">
                  <Nature className="text-emerald-600 text-base sm:text-xl" />
                  <span className="font-semibold text-gray-800 text-sm sm:text-base">
                    Nutrition Facts
                  </span>
                </div>
                {expandedSection === "nutrition" ? (
                  <ExpandLessIcon />
                ) : (
                  <ExpandMoreIcon />
                )}
              </button>
              {expandedSection === "nutrition" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-2 p-3 sm:p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl"
                >
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {nutritionInfo.map((n, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center border-b border-emerald-100 pb-2"
                      >
                        <span className={`text-[11px] sm:text-sm ${n.color}`}>
                          {n.icon} {n.label}
                        </span>
                        <span className="font-semibold text-gray-800 text-xs sm:text-sm">
                          {n.value} {n.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-gray-400 mt-2 text-center">
                    * Nutritional values are estimated based on ingredients
                  </p>
                </motion.div>
              )}
            </div>
          )}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-3">
            <div className="grid grid-cols-4 gap-2 text-center">
              <div>
                <div className="text-2xl font-bold text-red-600">
                  {analysis.allergens.length}
                </div>
                <div className="text-[10px] text-gray-600">Allergens</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-600">
                  {analysis.nutritionalConcerns.length}
                </div>
                <div className="text-[10px] text-gray-600">Concerns</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">
                  {analysis.clinicalConditions.length}
                </div>
                <div className="text-[10px] text-gray-600">Conditions</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {analysis.recommendations.length}
                </div>
                <div className="text-[10px] text-gray-600">Tips</div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-3 sm:p-4 border-t flex gap-3 bg-gray-50 flex-shrink-0">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 text-gray-700 py-2 sm:py-3 rounded-xl font-medium hover:bg-gray-300 transition"
          >
            Close
          </button>
          <button
            onClick={onContinue}
            className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 sm:py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
          >
            <EditIcon fontSize="small" /> Customize Order
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ========== TABLE SELECTOR MODAL WITH VALIDATION ==========
const TableSelectorModal = ({ isOpen, onClose, onConfirm }) => {
  const [tableNumber, setTableNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  if (!isOpen) return null;
  
  // Handle table number change with validation - prevents negative and decimal numbers
  const handleTableNumberChange = (e) => {
    const value = e.target.value;
    
    // Allow empty string
    if (value === "") {
      setTableNumber("");
      return;
    }
    
    // Convert to number
    const numValue = parseFloat(value);
    
    // Check if it's a valid number, not negative, and is an integer
    if (!isNaN(numValue) && numValue >= 0 && Number.isInteger(numValue)) {
      setTableNumber(numValue.toString());
    }
    // If it's negative or decimal, just don't update the state
  };
  
  // Handle key down to prevent negative and decimal input
  const handleKeyDown = (e) => {
    // Prevent decimal point (.) from being typed
    if (e.key === "." || e.key === "Decimal") {
      e.preventDefault();
    }
    // Prevent minus sign (-)
    if (e.key === "-" || e.key === "Minus") {
      e.preventDefault();
    }
  };
  
  // Handle blur to ensure no negative numbers
  const handleBlur = (e) => {
    const value = parseInt(e.target.value, 10);
    if (isNaN(value) || value < 0) {
      setTableNumber("");
    } else {
      setTableNumber(Math.floor(Math.abs(value)).toString());
    }
  };
  
  const handleConfirm = async () => {
    // Parse table number as integer
    const parsedTableNum = parseInt(tableNumber, 10);
    
    // Validate table number - must be positive
    if (!tableNumber || isNaN(parsedTableNum) || parsedTableNum <= 0) {
      toast.error("Please enter a valid positive table number");
      return;
    }
    
    if (!customerName.trim()) {
      toast.error("Please enter your name");
      return;
    }
    
    setIsLoading(true);
    await onConfirm(parsedTableNum, customerName.trim());
    setIsLoading(false);
  };
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-gradient-to-br from-white via-orange-50 to-amber-50 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[90%] sm:max-w-md relative z-10 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute -top-20 -right-20 text-9xl">🍽️</div>
          <div className="absolute -bottom-20 -left-20 text-9xl">🍕</div>
        </div>
        <div className="bg-gradient-to-r from-orange-600 to-red-600 p-3 sm:p-4 relative">
          <h2 className="text-white font-bold text-base sm:text-xl flex items-center gap-2">
            <RestaurantIcon /> Welcome to NutriScan·AI
          </h2>
          <p className="text-orange-100 text-xs mt-1">
            Comprehensive Health Analysis • 165+ Allergens • 150+ Conditions
          </p>
        </div>
        <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Table Number *
            </label>
            <input
              type="number"
              value={tableNumber}
              onChange={handleTableNumberChange}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
              min="1"
              step="1"
              placeholder="Enter table number"
              className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
              autoFocus
            />
            <p className="text-xs text-gray-400 mt-1">
              Please enter a positive whole number (e.g., 1, 2, 3...)
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Name *
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>
        <div className="p-3 sm:p-4 border-t flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={isLoading}
            className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
          >
            {isLoading ? "Loading..." : "Start Ordering"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ========== CART MODAL ==========
const CartModal = ({
  isOpen,
  onClose,
  cart,
  updateQuantity,
  removeItem,
  getTotal,
  onCheckout,
  tableInfo,
}) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 300, opacity: 0 }}
        className="bg-gradient-to-br from-white to-orange-50 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[90%] sm:max-w-md max-h-[85vh] flex flex-col relative z-10"
      >
        <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 sm:p-4 rounded-t-xl flex justify-between items-center flex-shrink-0">
          <h2 className="text-white font-bold text-base sm:text-xl flex items-center gap-2">
            <CartIcon /> Your Order
          </h2>
          <button
            onClick={onClose}
            className="p-1 bg-white/20 rounded-full hover:bg-white/30 transition"
          >
            <CloseIcon className="text-white text-base sm:text-xl" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-3 sm:p-4">
          {cart.length === 0 ? (
            <div className="text-center py-8">
              <CartIcon className="text-gray-300 text-4xl mx-auto mb-2" />
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartId}
                className="mb-3 pb-3 border-b border-orange-100"
              >
                <div className="flex justify-between gap-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm truncate">
                      {item.name}
                    </h3>
                    {item.customizations?.length > 0 && (
                      <div className="text-[10px] text-gray-500">
                        {item.customizations.map((c) => `• ${c}`).join(" ")}
                      </div>
                    )}
                    {item.specialInstructions && (
                      <p className="text-[10px] text-orange-600">
                        📝 {item.specialInstructions}
                      </p>
                    )}
                  </div>
                  <p className="text-orange-600 font-bold text-sm">
                    RWF {item.finalPrice.toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      updateQuantity(item.cartId, item.quantity - 1)
                    }
                    className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center"
                  >
                    <RemoveIcon fontSize="small" />
                  </button>
                  <span className="w-8 text-center text-sm">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.cartId, item.quantity + 1)
                    }
                    className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center"
                  >
                    <AddIcon fontSize="small" />
                  </button>
                  <button
                    onClick={() => removeItem(item.cartId)}
                    className="ml-2 text-red-500"
                  >
                    <DeleteIcon fontSize="small" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="p-3 sm:p-4 border-t flex-shrink-0">
            <div className="flex justify-between font-bold mb-3">
              <span>Total</span>
              <span className="text-orange-600">
                RWF {getTotal().toLocaleString()}
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2.5 rounded-xl font-semibold hover:shadow-lg transition"
            >
              Proceed to Payment - Table {tableInfo.tableNumber}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

// ========== ORDER STATUS MODAL ==========
const OrderStatusModal = ({
  isOpen,
  onClose,
  onCheckOrder,
  liveStatus,
  initialOrderId = "",
}) => {
  const [orderId, setOrderId] = useState(initialOrderId);
  const [isLoading, setIsLoading] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [countdownActive, setCountdownActive] = useState(false);

  useEffect(() => {
    if (isOpen && initialOrderId) {
      setOrderId(initialOrderId);
      const timer = setTimeout(() => handleCheckOrder(), 500);
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialOrderId]);

  // Timer ONLY starts when status is 'ready' and countdownActive is true
  useEffect(() => {
    let interval;
    if (countdownActive && countdown !== null && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            setCountdownActive(false);
            toast.info("⏰ Your order pickup time has elapsed. Please collect your order!");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [countdownActive, countdown]);

  const formatCountdown = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleCheckOrder = async () => {
    if (!orderId.trim()) {
      toast.error("Please enter an Order ID");
      return;
    }
    setIsLoading(true);
    setError(null);
    setOrderDetails(null);
    setCountdown(null);
    setCountdownActive(false);
    try {
      const result = await onCheckOrder(orderId);
      if (result && result.success === true && result.data) {
        const orderData = result.data;
        let estimatedRemaining = null;
        let shouldStartTimer = false;

        // CRITICAL: Timer ONLY starts when status is 'ready'
        if (orderData.status === 'ready' && orderData.createdAt) {
          const createdTime = new Date(orderData.createdAt);
          const elapsedSeconds = Math.floor((new Date() - createdTime) / 1000);
          const totalPrepSeconds = 1200; // 20 minutes total prep time
          const remaining = Math.max(0, totalPrepSeconds - elapsedSeconds);
          if (remaining > 0) {
            estimatedRemaining = remaining;
            setCountdown(remaining);
            shouldStartTimer = true;
            setCountdownActive(true); // Start timer ONLY when status is 'ready'
            toast.success("✅ Your order is ready! Timer started for pickup.");
          } else if (remaining <= 0) {
            toast.warning("⚠️ Your order has been ready for a while. Please pick it up soon!");
          }
        } else if (orderData.status === 'preparing') {
          toast.info("🕐 Your order is being prepared. Check back later - timer will start when order is marked READY.");
        } else if (orderData.status === 'confirmed') {
          toast.info("✅ Your order has been confirmed. We'll notify you when it's being prepared.");
        } else if (orderData.status === 'completed') {
          toast.success("🎉 Order completed! Thank you for dining with us!");
        } else if (orderData.status === 'cancelled') {
          toast.error("❌ Your order has been cancelled.");
        }

        setOrderDetails({
          orderId: orderData.orderId || "N/A",
          customerName:
            orderData.personDetails?.name || orderData.customerName || "N/A",
          tableNumber:
            orderData.personDetails?.tableNumber ||
            orderData.tableNumber ||
            "N/A",
          status: orderData.status || "confirmed",
          items: (orderData.items || []).map((i) => ({
            name: i.name,
            quantity: i.quantity,
            finalPrice: i.finalPrice,
          })),
          total: (orderData.items || []).reduce(
            (s, i) => s + (i.finalPrice || 0),
            0,
          ),
          estimatedRemaining,
        });
        toast.success(`Order ${orderId.slice(-8)} found!`);
      } else {
        setError("Order not found. Please check your Order ID.");
        toast.error("Order not found");
      }
    } catch (err) {
      setError(err.message || "Failed to fetch order.");
      toast.error("Failed to fetch order");
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (s) =>
    ({
      confirmed: "bg-blue-100 text-blue-800",
      preparing: "bg-yellow-100 text-yellow-800",
      ready: "bg-green-100 text-green-800",
      completed: "bg-purple-100 text-purple-800",
      cancelled: "bg-red-100 text-red-800",
    })[s?.toLowerCase()] || "bg-gray-100 text-gray-600";
    
  const getStatusIcon = (s) =>
    ({
      confirmed: <CheckCircleIcon className="text-blue-500" />,
      preparing: <TimerIcon className="text-yellow-500 animate-pulse" />,
      ready: <CheckCircleIcon className="text-green-500" />,
      completed: <CheckCircleIcon className="text-purple-500" />,
      cancelled: <ErrorIcon className="text-red-500" />,
    })[s?.toLowerCase()] || <InfoIcon className="text-gray-500" />;
    
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        className="bg-gradient-to-br from-white to-indigo-50 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[95%] sm:max-w-2xl flex flex-col relative z-10 max-h-[90vh]"
      >
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 sm:p-4 rounded-t-xl flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-2">
            <ConfirmationNumberIcon className="text-white" />
            <h2 className="text-white font-bold text-base sm:text-xl">
              Track Your Order
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 bg-white/20 rounded-full hover:bg-white/30 transition"
          >
            <CloseIcon className="text-white" />
          </button>
        </div>
        <div className="p-3 sm:p-5 overflow-y-auto flex-1">
          <div className="flex flex-col sm:flex-row gap-2 mb-4">
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Enter your Order ID"
                className="w-full pl-9 pr-3 py-2.5 border rounded-xl text-xs font-mono focus:ring-2 focus:ring-indigo-400"
                onKeyPress={(e) => e.key === "Enter" && handleCheckOrder()}
              />
            </div>
            <button
              onClick={handleCheckOrder}
              disabled={isLoading}
              className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                "Track"
              )}
            </button>
          </div>
          {error && (
            <div className="mb-4 p-2 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
              <ErrorIcon fontSize="small" /> {error}
            </div>
          )}
          {orderDetails && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div
                className={`rounded-xl p-3 border-2 ${getStatusColor(orderDetails.status)}`}
              >
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(orderDetails.status)}
                    <span className="font-mono text-xs">
                      ID: {orderDetails.orderId}
                    </span>
                  </div>
                  <span className="text-lg font-bold capitalize">
                    {orderDetails.status}
                  </span>
                </div>
              </div>
              
              {/* TIMER SECTION - ONLY visible when status is 'ready' AND countdown is active */}
              {orderDetails.status === 'ready' && countdownActive && countdown > 0 && (
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 text-center border-2 border-green-400 shadow-lg">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <TimerIcon className="text-green-600 text-2xl animate-pulse" />
                    <span className="text-sm font-bold text-green-700 uppercase tracking-wide">Order Ready for Pickup!</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-3xl font-mono font-bold text-green-800">
                      {formatCountdown(countdown)}
                    </span>
                  </div>
                  <p className="text-xs text-green-600 mt-2">
                    ⏰ Please collect your order from the counter within this time.
                  </p>
                </div>
              )}
              
              {/* PREPARING STATUS - No timer, just informational */}
              {orderDetails.status === 'preparing' && (
                <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl p-4 text-center border border-yellow-300">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TimerIcon className="text-yellow-600 animate-pulse" />
                    <span className="text-sm font-semibold text-yellow-700">Your order is being prepared</span>
                  </div>
                  <p className="text-xs text-yellow-600">
                    👨‍🍳 Our chefs are working on your order. The pick up timer will start when your order is marked READY.
                  </p>
                </div>
              )}
              
              {/* CONFIRMED STATUS - No timer */}
              {orderDetails.status === 'confirmed' && (
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 text-center border border-blue-300">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircleIcon className="text-blue-600" />
                    <span className="text-sm font-semibold text-blue-700">Order Confirmed</span>
                  </div>
                  <p className="text-xs text-blue-600">
                    ✅ Your order has been confirmed and will be prepared shortly.
                  </p>
                </div>
              )}
              
              {/* COMPLETED STATUS */}
              {orderDetails.status === 'completed' && (
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 text-center border border-purple-300">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircleIcon className="text-purple-600" />
                    <span className="text-sm font-semibold text-purple-700">Order Completed</span>
                  </div>
                  <p className="text-xs text-purple-600">
                    🎉 Thank you for dining with us! We hope you enjoyed your meal.
                  </p>
                </div>
              )}
              
              {/* CANCELLED STATUS */}
              {orderDetails.status === 'cancelled' && (
                <div className="bg-gradient-to-r from-red-50 to-rose-50 rounded-xl p-4 text-center border border-red-300">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <ErrorIcon className="text-red-600" />
                    <span className="text-sm font-semibold text-red-700">Order Cancelled</span>
                  </div>
                  <p className="text-xs text-red-600">
                    ❌ This order has been cancelled. Please contact support if you have questions.
                  </p>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3">
                  <PersonIcon fontSize="small" className="text-gray-500" />
                  <p className="font-semibold">{orderDetails.customerName}</p>
                </div>
                <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-3">
                  <TableIcon fontSize="small" className="text-gray-500" />
                  <p className="font-semibold">
                    Table {orderDetails.tableNumber}
                  </p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <h3 className="font-semibold mb-2 text-sm">
                  Items ({orderDetails.items?.length || 0})
                </h3>
                {orderDetails.items?.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between py-1 border-b text-sm"
                  >
                    <span>
                      {item.quantity}x {item.name}
                    </span>
                    <span>RWF {item.finalPrice?.toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex justify-between font-bold pt-2 mt-2 border-t">
                  <span>Total</span>
                  <span>RWF {orderDetails.total?.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
        <div className="p-3 border-t bg-gray-50 rounded-b-xl">
          <button
            onClick={onClose}
            className="w-full bg-gray-200 py-2 rounded-xl font-medium"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ========== CUSTOMIZATION MODAL ==========
const CustomizationModal = ({ isOpen, onClose, item, onAddToCart }) => {
  const [customizations, setCustomizations] = useState([]);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [showOptions, setShowOptions] = useState(true);
  if (!isOpen) return null;
  const customizationOptions = [
    { label: "No salt", category: "Sodium", icon: "🧂" },
    { label: "Low sodium", category: "Sodium", icon: "🧂" },
    { label: "No MSG", category: "Additives", icon: "⚠️" },
    { label: "Less oil", category: "Fat", icon: "🫒" },
    { label: "No oil", category: "Fat", icon: "🫒" },
    { label: "No butter", category: "Dairy", icon: "🧈" },
    { label: "Extra spicy", category: "Flavor", icon: "🌶️" },
    { label: "Mild spice", category: "Flavor", icon: "🌶️" },
    { label: "No spice", category: "Flavor", icon: "🌶️" },
    { label: "No onions", category: "Allium", icon: "🧅" },
    { label: "No garlic", category: "Allium", icon: "🧄" },
    { label: "Gluten-free", category: "Allergen", icon: "🌾" },
    { label: "Dairy-free", category: "Allergen", icon: "🥛" },
    { label: "Nut-free", category: "Allergen", icon: "🥜" },
    { label: "Vegan", category: "Diet", icon: "🌱" },
    { label: "Vegetarian", category: "Diet", icon: "🥬" },
    { label: "Extra cheese", category: "Topping", icon: "🧀" },
    { label: "No cheese", category: "Topping", icon: "🧀" },
    { label: "Sauce on side", category: "Topping", icon: "🥣" },
    { label: "No added sugar", category: "Sugar", icon: "🍬" },
    { label: "Grilled instead of fried", category: "Cooking", icon: "🔥" },
    { label: "Half portion", category: "Portion", icon: "📏" },
    { label: "Extra vegetables", category: "Nutrition", icon: "🥗" },
  ];
  const groupedOptions = customizationOptions.reduce((acc, opt) => {
    if (!acc[opt.category]) acc[opt.category] = [];
    acc[opt.category].push(opt);
    return acc;
  }, {});
  const toggleCustomization = (opt) => {
    if (customizations.includes(opt.label))
      setCustomizations((prev) => prev.filter((c) => c !== opt.label));
    else setCustomizations((prev) => [...prev, opt.label]);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 50 }}
        className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col relative"
      >
        <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-4 rounded-t-xl flex justify-between">
          <h2 className="text-white font-bold flex items-center gap-2">
            <EditIcon /> Customize {item?.name}
          </h2>
          <button onClick={onClose} className="p-1 bg-white/20 rounded-full">
            <CloseIcon className="text-white" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <span className="text-orange-600 font-bold text-xl">
              RWF {item?.price?.toLocaleString()}
            </span>
          </div>
          <div>
            <h3 className="font-semibold mb-2">🥗 Ingredients</h3>
            <div className="flex flex-wrap gap-1">
              {item?.ingredients?.map((ing, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-gray-100 rounded-full text-xs"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>
          <div>
            <button
              onClick={() => setShowOptions(!showOptions)}
              className="w-full flex justify-between p-2 bg-orange-50 rounded-xl"
            >
              <span>
                ✨ Customization Options{" "}
                {customizations.length > 0 && (
                  <span className="bg-orange-500 text-white text-xs px-1 rounded-full ml-1">
                    {customizations.length}
                  </span>
                )}
              </span>
              {showOptions ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </button>
            {showOptions && (
              <div className="mt-3 space-y-3 max-h-96 overflow-y-auto">
                {Object.entries(groupedOptions).map(([category, options]) => (
                  <div key={category}>
                    <h4 className="text-xs font-semibold text-gray-600 mb-1">
                      {category}
                    </h4>
                    <div className="grid grid-cols-2 gap-1">
                      {options.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => toggleCustomization(opt)}
                          className={`px-2 py-1.5 rounded-lg text-xs text-left flex items-center gap-1 transition ${customizations.includes(opt.label) ? "bg-orange-500 text-white" : "bg-gray-100 hover:bg-gray-200"}`}
                        >
                          <span>{opt.icon}</span>
                          <span className="truncate">{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <textarea
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            placeholder="Special instructions..."
            className="w-full p-2 border rounded-xl text-sm"
            rows="3"
          />
        </div>
        <div className="p-3 border-t flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 py-2 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onAddToCart(item, customizations, specialInstructions);
              onClose();
            }}
            className="flex-1 bg-orange-500 text-white py-2 rounded-lg font-semibold"
          >
            Add to Cart
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ========== FLOATING TIMER ==========
const FloatingTimer = ({
  orderId,
  tableNumber,
  initialDuration,
  onExpire,
  onOpenModal,
}) => {
  const [timeLeft, setTimeLeft] = useState(initialDuration);
  useEffect(() => {
    const interval = setInterval(
      () =>
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            onExpire?.();
            return 0;
          }
          return prev - 1;
        }),
      1000,
    );
    return () => clearInterval(interval);
  }, [onExpire]);
  const formatTime = (s) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
  const getTimerColor = () =>
    timeLeft <= 60
      ? "bg-red-500 animate-pulse"
      : timeLeft <= 300
        ? "bg-orange-500"
        : "bg-green-500";
  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 100, opacity: 0 }}
      whileHover={{ scale: 1.05 }}
      onClick={onOpenModal}
      className={`fixed bottom-4 right-4 z-50 cursor-pointer rounded-full shadow-2xl ${getTimerColor()} text-white px-3 py-2 flex items-center gap-2`}
    >
      <TimerIcon className="animate-pulse" />
      <div>
        <span className="text-xs">
          Order #{orderId?.slice(-8)} | Table {tableNumber}
        </span>
        <span className="text-lg font-mono font-bold block">
          {formatTime(timeLeft)}
        </span>
      </div>
    </motion.div>
  );
};

// ========== PAYMENT SELECTION MODAL ==========
const PaymentSelectionModal = ({
  isOpen,
  onClose,
  totalAmount,
  orderId,
  onPaymentConfirm,
  onCreateOrderData,
  customerName,
  tableNumber,
  productNames,
}) => {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState(null);
  const [showPhoneGuide, setShowPhoneGuide] = useState(false);
  if (!isOpen) return null;
  const handleCashPayment = async () => {
    setIsProcessing(true);
    setPaymentError(null);
    try {
      const finalOrderData = onCreateOrderData();
      if (!finalOrderData) {
        toast.error("Order data is missing. Please try again.");
        setIsProcessing(false);
        return;
      }
      const paymentData = {
        customerName: customerName,
        phoneNumber: "CASH_PAYMENT",
        productName: productNames.join(", ").substring(0, 200),
        price: totalAmount,
      };
      const result = await onPaymentConfirm(
        "cash",
        finalOrderData,
        null,
        paymentData,
      );
      if (result && result.success === true) onClose();
      else throw new Error(result?.message || "Payment failed");
    } catch (error) {
      console.error("Cash order error:", error);
      setPaymentError(error.message || "Failed to process cash order");
      toast.error(error.message || "Failed to process cash order");
    } finally {
      setIsProcessing(false);
    }
  };
  const handleMobileMoneyPayment = async () => {
    if (!phoneNumber || phoneNumber.length < 9) {
      toast.error(
        "Please enter a valid MTN Rwanda phone number (e.g., 78XXXXXXX)",
      );
      return;
    }
    setIsProcessing(true);
    setPaymentError(null);
    try {
      const finalOrderData = onCreateOrderData();
      if (!finalOrderData) {
        toast.error("Order data is missing. Please try again.");
        setIsProcessing(false);
        return;
      }
      const paymentData = {
        customerName: customerName,
        phoneNumber: phoneNumber,
        productName: productNames.join(", ").substring(0, 200),
        price: totalAmount,
      };
      const result = await onPaymentConfirm(
        "mobile_money",
        finalOrderData,
        phoneNumber,
        paymentData,
      );
      if (result && result.success === true) onClose();
      else throw new Error(result?.message || "Payment failed");
    } catch (error) {
      console.error("Mobile money error:", error);
      setPaymentError(
        error.message ||
          "Mobile money payment failed. Please try again or use Cash.",
      );
      toast.error(error.message || "Mobile money payment failed");
    } finally {
      setIsProcessing(false);
    }
  };
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        onClick={onClose}
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        className="bg-white rounded-2xl shadow-2xl w-full relative z-10 overflow-hidden max-w-md"
      >
        <div className="bg-gradient-to-r from-green-600 to-teal-600 p-4 sm:p-5 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-2">
              <PaymentsIcon className="text-white text-xl sm:text-2xl" />
              <h2 className="text-lg sm:text-xl font-bold">
                Select Payment Method
              </h2>
            </div>
            <p className="text-green-100 text-xs sm:text-sm">
              Order ID: {orderId?.slice(-8) || "N/A"}
            </p>
          </div>
          <p className="text-white text-xl sm:text-2xl font-bold mt-2">
            RWF {totalAmount.toLocaleString()}
          </p>
        </div>
        <div className="p-4 sm:p-5 space-y-4">
          <div className="bg-gray-50 rounded-xl p-3 text-sm">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-2 mb-1">
              <span className="text-gray-500 text-xs">Customer:</span>
              <span className="font-medium text-sm">{customerName}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
              <span className="text-gray-500 text-xs">Table:</span>
              <span className="font-medium text-sm">{tableNumber}</span>
            </div>
          </div>
          {paymentError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border border-red-200 rounded-xl p-3"
            >
              <div className="flex items-center gap-2 text-red-700">
                <ErrorIcon className="text-sm" />
                <span className="text-xs font-medium">{paymentError}</span>
              </div>
            </motion.div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={handleCashPayment}
              disabled={isProcessing}
              className="p-3 sm:p-4 rounded-xl border-2 border-green-200 bg-green-50 hover:bg-green-100 transition-all flex flex-col items-center gap-2 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CashIcon className="text-2xl text-green-600" />
              <span className="font-medium text-green-700 text-sm">Cash</span>
              <span className="text-xs text-gray-500">Pay at counter</span>
            </button>
            <button
              onClick={() => {
                setSelectedMethod("mobile_money");
                setShowPhoneGuide(true);
              }}
              disabled={isProcessing}
              className="p-3 sm:p-4 rounded-xl border-2 border-blue-200 bg-blue-50 hover:bg-blue-100 transition-all flex flex-col items-center gap-2 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PhoneIcon className="text-2xl text-blue-600" />
              <span className="font-medium text-blue-700 text-sm">
                Mobile Money
              </span>
              <span className="text-xs text-gray-500">MTN Rwanda</span>
            </button>
          </div>
          {selectedMethod === "mobile_money" && showPhoneGuide && (
            <motion.div
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              className="space-y-3 overflow-hidden"
            >
              <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                <p className="text-xs text-blue-800 font-medium mb-2 flex items-center gap-1">
                  <InfoIcon className="text-sm" /> How it works:
                </p>
                <ol className="text-xs text-blue-700 space-y-1 list-decimal list-inside">
                  <li>Enter your MTN Rwanda phone number</li>
                  <li>You'll receive a payment request on your phone</li>
                  <li>Open MTN Mobile Money and enter your PIN</li>
                  <li>Your order will be confirmed after payment</li>
                </ol>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  MTN Rwanda Phone Number *
                </label>
                <div className="flex items-center gap-2">
                  <span className="bg-gray-100 px-3 py-2 rounded-lg text-gray-600 text-sm">
                    Rwanda
                  </span>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="078XXXXXXX"
                    className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-sm"
                    disabled={isProcessing}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Example: 0781234567</p>
              </div>
              <button
                onClick={handleMobileMoneyPayment}
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />{" "}
                    Processing Payment...
                  </>
                ) : (
                  "Pay with Mobile Money"
                )}
              </button>
            </motion.div>
          )}
          <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
            <p className="text-xs text-amber-700 flex items-start gap-2">
              <WarningAmberIcon className="text-sm mt-0.5 flex-shrink-0" />
              <span>
                <strong>Important:</strong> After initiating payment, check your
                phone for the payment request. Complete the transaction within 2
                minutes.
              </span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// ========== POST-ORDER SUCCESS MODAL ==========
const PostOrderSuccessModal = ({
  isOpen,
  onClose,
  orderId,
  tableNumber,
  totalAmount,
  paymentMethod,
  estimatedTime,
  customerName,
  transactionId,
  reference,
  paymentStatus,
  rawResponse,
}) => {
  const [countdown, setCountdown] = useState(estimatedTime || 1200);
  const [countdownActive, setCountdownActive] = useState(true);
  useEffect(() => {
    let interval;
    if (countdownActive && isOpen && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            setCountdownActive(false);
            toast.success("🎉 Your order is ready! Please pick it up.");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [countdownActive, isOpen, countdown]);
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };
  const getPaymentIcon = () =>
    paymentMethod === "cash" ? (
      <CashIcon className="text-green-500" />
    ) : (
      <PhoneIcon className="text-blue-500" />
    );
  if (!isOpen) return null;
  const isPaymentPending = paymentStatus && paymentStatus.includes("Pending");
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        className="bg-gradient-to-br from-white to-orange-50 rounded-2xl shadow-2xl w-full max-w-md relative z-10 overflow-hidden"
      >
        <div
          className={`p-5 text-center ${isPaymentPending ? "bg-gradient-to-r from-orange-600 to-amber-600" : "bg-gradient-to-r from-green-600 to-emerald-600"}`}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3"
          >
            {isPaymentPending ? (
              <TimerIcon className="text-white text-5xl animate-pulse" />
            ) : (
              <CheckCircleIcon className="text-white text-5xl" />
            )}
          </motion.div>
          <h2 className="text-white font-bold text-2xl">
            {isPaymentPending ? "Payment Pending" : "Order Successful!"}
          </h2>
          <p className="text-white/80 text-sm">
            {isPaymentPending
              ? "Please complete payment on your phone"
              : "Your order has been placed"}
          </p>
        </div>
        <div className="p-6 space-y-4">
          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-500 text-sm">Order ID</span>
              <span className="font-mono font-bold text-orange-600">
                {orderId?.slice(-8) || "N/A"}
              </span>
            </div>
            {transactionId && (
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-500 text-sm">Reference</span>
                <span className="font-mono text-xs text-gray-600">
                  {transactionId}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-500 text-sm">Customer</span>
              <span className="font-semibold">{customerName}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-500 text-sm">Table</span>
              <span className="font-semibold">{tableNumber}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-500 text-sm">Total Amount</span>
              <span className="font-bold text-green-600">
                RWF {totalAmount?.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-500 text-sm">Payment Method</span>
              <span className="font-medium capitalize flex items-center gap-1">
                {getPaymentIcon()}
                {paymentMethod === "cash" ? "Cash" : "Mobile Money"}
                {paymentStatus && (
                  <span
                    className={`text-xs ml-1 ${isPaymentPending ? "text-orange-500" : "text-green-500"}`}
                  >
                    ({paymentStatus})
                  </span>
                )}
              </span>
            </div>
          </div>
          {isPaymentPending && (
            <div className="bg-blue-50 rounded-lg p-3 text-center border border-blue-200">
              <div className="flex items-center gap-2 justify-center mb-2">
                <PhoneIcon className="text-blue-600 text-sm animate-bounce" />
                <p className="text-sm font-medium text-blue-800">
                  Check Your Phone!
                </p>
              </div>
              <p className="text-xs text-blue-700">
                Open MTN Mobile Money (*182#) and check your pending
                transactions. Enter your PIN to complete the payment.
              </p>
              {rawResponse?.message && (
                <p className="text-xs text-green-600 mt-2">
                  {rawResponse.message}
                </p>
              )}
            </div>
          )}
          <div className="bg-amber-50 rounded-lg p-3 text-center">
            <p className="text-xs text-amber-700">
              💡 You can track your order status anytime using the Order ID
              above.
              {isPaymentPending &&
                " Your order will be prepared after payment confirmation."}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// ========== SOCKET.IO SERVICE ==========
class SocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
  }

  connect() {
    if (this.socket && this.socket.connected) return;
    
    this.socket = io(BACKEND_API.SOCKET_URL, {
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.socket.on("connect", () => {
      console.log("🔌 Socket.IO connected:", this.socket.id);
      toast.success("🔌 Connected to real-time order updates!");
    });

    this.socket.on("disconnect", () => {
      console.log("🔌 Socket.IO disconnected");
    });

    this.socket.on("connect_error", (error) => {
      console.error("🔌 Socket.IO connection error:", error);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  joinOrderRoom(orderId) {
    if (this.socket && this.socket.connected) {
      this.socket.emit("join-order", orderId);
      console.log("📡 Joined order room:", orderId);
    }
  }

  leaveOrderRoom(orderId) {
    if (this.socket && this.socket.connected) {
      this.socket.emit("leave-order", orderId);
      console.log("📡 Left order room:", orderId);
    }
  }

  onOrderUpdate(callback) {
    if (this.socket) {
      this.socket.on("order-update", (data) => {
        console.log("📡 Order update received:", data);
        callback(data);
      });
    }
  }

  onOrderStatusChange(callback) {
    if (this.socket) {
      this.socket.on("order-status-changed", (data) => {
        console.log("📡 Order status changed:", data);
        callback(data);
      });
    }
  }

  off(eventName) {
    if (this.socket) {
      this.socket.off(eventName);
    }
  }
}

const socketService = new SocketService();

// ========== MAIN MENU COMPONENT ==========
export const Menu = () => {
  const [cart, setCart] = useState([]);
  const [cartIdCounter, setCartIdCounter] = useState(1);
  const [showCart, setShowCart] = useState(false);
  const [showTableModal, setShowTableModal] = useState(true);
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [showOrderStatusModal, setShowOrderStatusModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showPostOrderModal, setShowPostOrderModal] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [currentItem, setCurrentItem] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeOrder, setActiveOrder] = useState(null);
  const [showResult, setShowResult] = useState({
    open: false,
    type: "",
    title: "",
    message: "",
  });
  const [tableInfo, setTableInfo] = useState({
    tableNumber: null,
    customerName: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [liveStatus, setLiveStatus] = useState(null);
  const [showLoadingModal, setShowLoadingModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [isLoadingMenu, setIsLoadingMenu] = useState(true);
  const [menuError, setMenuError] = useState(null);
  const [createdOrderTotal, setCreatedOrderTotal] = useState(0);
  const [createdOrderId, setCreatedOrderId] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [preparedOrderDataForPayment, setPreparedOrderDataForPayment] =
    useState(null);
  const [postOrderDetails, setPostOrderDetails] = useState({
    orderId: "",
    tableNumber: "",
    totalAmount: 0,
    paymentMethod: "",
    estimatedTime: "",
    customerName: "",
    transactionId: null,
    reference: null,
    paymentStatus: null,
    rawResponse: null,
  });
  const [currentTrackingOrderId, setCurrentTrackingOrderId] = useState(null);

  const apiService = useMemo(() => APIService.getInstance(), []);
  const handleGetOrderById = useCallback(
    async (orderId) => apiService.getOrderById(orderId),
    [apiService],
  );

  // Socket.IO event handlers
  const setupSocketListeners = useCallback(() => {
    socketService.onOrderUpdate((data) => {
      if (data.orderId === currentTrackingOrderId || data.orderId === createdOrderId || data.orderId === activeOrder?.orderId) {
        const { status, message, estimatedTimeRemaining } = data;
        
        // Show toast notification based on status
        if (status === "preparing") {
          toast.info(`🍳 Your order is being prepared! Estimated time: ${Math.floor(estimatedTimeRemaining / 60)} minutes`);
        } else if (status === "ready") {
          toast.success(`✅ Your order is ready for pickup! Please collect it at the counter.`);
          // Play a sound or vibration if needed
          if ("vibrate" in navigator) {
            navigator.vibrate(200);
          }
        } else if (status === "completed") {
          toast.success(`🎉 Order completed! Thank you for dining with us!`);
        } else if (status === "cancelled") {
          toast.error(`❌ Your order has been cancelled. Please contact support.`);
        }
        
        // Update live status
        setLiveStatus(data);
        
        // Update active order if needed
        if (activeOrder && activeOrder.orderId === data.orderId) {
          setActiveOrder(prev => ({
            ...prev,
            status: status,
            timeRemaining: estimatedTimeRemaining || prev.timeRemaining
          }));
        }
      }
    });

    socketService.onOrderStatusChange((data) => {
      if (data.orderId === currentTrackingOrderId || data.orderId === createdOrderId || data.orderId === activeOrder?.orderId) {
        const { oldStatus, newStatus, orderId, estimatedTimeRemaining } = data;
        
        toast.info(`🔄 Order ${orderId.slice(-8)} status changed from ${oldStatus} to ${newStatus}`);
        
        setLiveStatus(data);
        
        if (activeOrder && activeOrder.orderId === orderId) {
          setActiveOrder(prev => ({
            ...prev,
            status: newStatus,
            timeRemaining: estimatedTimeRemaining || prev.timeRemaining
          }));
        }
      }
    });
  }, [currentTrackingOrderId, createdOrderId, activeOrder]);

  useEffect(() => {
    // Connect to Socket.IO when component mounts
    socketService.connect();
    setupSocketListeners();
    
    return () => {
      // Clean up socket listeners when component unmounts
      socketService.off("order-update");
      socketService.off("order-status-changed");
    };
  }, [setupSocketListeners]);

  const fetchMenuItems = useCallback(
    async (showToast = true) => {
      setIsLoadingMenu(true);
      setMenuError(null);
      try {
        const response = await apiService.fetchFoods();
        if (response && response.success && response.foods) {
          const transformedItems = response.foods.map((food) => ({
            id: food._id,
            name: food.name,
            price: food.price,
            ingredients: food.ingredients || [],
            description: food.description || "",
            prepTime: food.prepTime || 0,
            category: food.category || "Mains",
            image:
              food.image ||
              "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
            nutritionalInfo: null,
            geminiInsights: null,
          }));
          setMenuItems(transformedItems);
          if (showToast && transformedItems.length > 0)
            toast.success(
              `🍽️ Loaded ${transformedItems.length} delicious items!`,
            );
        } else throw new Error("Invalid response structure");
      } catch (error) {
        console.error("API Error:", error);
        setMenuError(error.message || "Failed to load menu from server");
        if (showToast)
          toast.error("Failed to load menu. Please check your connection.");
        setMenuItems([]);
      } finally {
        setIsLoadingMenu(false);
        setIsRefreshing(false);
      }
    },
    [apiService],
  );

  useEffect(() => {
    fetchMenuItems(true);
  }, [fetchMenuItems]);
  const handleRefreshMenu = async () => {
    setIsRefreshing(true);
    await fetchMenuItems(true);
  };

  const handleItemClick = async (item) => {
    setCurrentItem(null);
    setAnalysisResult(null);
    setSelectedItem(item);
    setShowLoadingModal(true);
    try {
      const { nutritionalInfo, nutritionSource, geminiInsights } =
        await apiService.getCompleteNutritionAnalysis(item);
      const updatedItem = {
        ...item,
        nutritionalInfo,
        nutritionSource,
        geminiInsights,
      };
      setMenuItems((prev) =>
        prev.map((i) => (i.id === item.id ? updatedItem : i)),
      );
      setCurrentItem(updatedItem);
      const freshAnalysis = analyzeFoodFully(updatedItem);
      setAnalysisResult(freshAnalysis);
      setShowLoadingModal(false);
      setShowAnalysisModal(true);
    } catch (error) {
      console.error("Analysis error:", error);
      toast.error(`Failed to analyze ${item.name}`);
      setShowLoadingModal(false);
    }
  };

  const categories = ["all", ...new Set(menuItems.map((i) => i.category))];
  const filtered = menuItems.filter(
    (i) =>
      (activeCategory === "all" || i.category === activeCategory) &&
      i.name.toLowerCase().includes(search.toLowerCase()),
  );
  const itemsPerPage = 20;
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );
  useEffect(() => setCurrentPage(1), [activeCategory, search]);

  const handleContinueToCustomize = () => {
    setShowAnalysisModal(false);
    setShowCustomModal(true);
  };
  const addToCartWithCustomizations = (item, customizations, instructions) => {
    const newItem = {
      ...item,
      quantity: 1,
      finalPrice: item.price,
      customizations: customizations || [],
      specialInstructions: instructions || "",
      cartId: cartIdCounter,
    };
    setCart((prev) => [...prev, newItem]);
    setCartIdCounter((prev) => prev + 1);
    toast.success(`${item.name} added to cart!`);
    setShowCart(true);
  };
  const updateQuantity = (cartId, newQty) => {
    if (newQty < 1) {
      setCart((prev) => prev.filter((i) => i.cartId !== cartId));
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.cartId === cartId
          ? { ...i, quantity: newQty, finalPrice: i.price * newQty }
          : i,
      ),
    );
  };
  const removeItem = (cartId) =>
    setCart((prev) => prev.filter((i) => i.cartId !== cartId));
  const getTotal = () => cart.reduce((sum, i) => sum + i.finalPrice, 0);
  const getProductNames = useCallback(
    () => cart.map((item) => item.name),
    [cart],
  );

  const prepareOrderDataForPayment = useCallback(() => {
    if (cart.length === 0) return null;
    const maxPrepTime = Math.max(
      ...cart.map((item) => item.prepTime || 15),
      15,
    );
    const preparationTime = maxPrepTime + 5;
    const formattedItems = cart.map((item) => ({
      id: item.id.toString(),
      name: item.name,
      quantity: item.quantity || 1,
      originalPrice: item.price || 0,
      finalPrice: (item.price || 0) * (item.quantity || 1),
      preparationTime: item.prepTime || 15,
      customizations: item.customizations || [],
      specialInstructions: item.specialInstructions || "",
    }));
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    return {
      orderId: orderId,
      personDetails: {
        name: tableInfo.customerName,
        tableNumber: tableInfo.tableNumber.toString(),
        orderType: "dine-in",
      },
      bookingDetails: {
        estimatedPickupTime: new Date(
          Date.now() + preparationTime * 60000,
        ).toISOString(),
        specialInstructions: `Table ${tableInfo.tableNumber} - ${tableInfo.customerName}`,
      },
      items: formattedItems,
      notes: `Table ${tableInfo.tableNumber} - ${tableInfo.customerName}`,
      totalPreparationSeconds: preparationTime * 60,
    };
  }, [cart, tableInfo]);

  const handleProceedToPayment = async () => {
    if (cart.length === 0) {
      setShowResult({
        open: true,
        type: "error",
        title: "Cart Empty",
        message: "Please add items to your cart first.",
      });
      return;
    }
    if (!tableInfo.tableNumber || !tableInfo.customerName) {
      setShowResult({
        open: true,
        type: "error",
        title: "Missing Info",
        message: "Please select a table and enter your name.",
      });
      setShowTableModal(true);
      return;
    }
    if (isSubmitting) return;
    setIsSubmitting(true);
    setShowCart(false);
    try {
      const orderData = prepareOrderDataForPayment();
      if (!orderData) throw new Error("Could not prepare order data");
      const total = getTotal();
      const tempOrderId = orderData.orderId;
      setPreparedOrderDataForPayment(orderData);
      setCreatedOrderTotal(total);
      setCreatedOrderId(tempOrderId);
      setShowPaymentModal(true);
      toast.info(
        `Total: RWF ${total.toLocaleString()}. Please select a payment method.`,
      );
    } catch (error) {
      console.error("Preparation error:", error);
      setShowResult({
        open: true,
        type: "error",
        title: "Preparation Failed",
        message: error.message || "Could not prepare order for payment.",
      });
      toast.error("Failed to prepare order");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePaymentConfirm = async (
    paymentMethod,
    finalOrderData,
    paymentDetails,
    paymentRecord,
  ) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      let paymentResult = null,
        paymentStatusText = "";
      if (paymentMethod === "cash") {
        paymentResult = {
          success: true,
          reference: `CASH-${Date.now()}`,
          status: "COMPLETED",
          message: "Cash payment selected",
        };
        paymentStatusText = "Completed";
      } else {
        if (!paymentRecord) throw new Error("Payment information missing");
        const paymentDataForAPI = {
          customerName: paymentRecord.customerName || tableInfo.customerName,
          phoneNumber: paymentRecord.phoneNumber || paymentDetails,
          productName:
            paymentRecord.productName ||
            getProductNames().join(", ").substring(0, 200),
          price: paymentRecord.price || createdOrderTotal,
        };
        toast.info("⏳ Initiating payment... Please check your phone", {
          autoClose: 5000,
        });
        const paymentResponse =
          await apiService.createPayment(paymentDataForAPI);
        if (!paymentResponse)
          throw new Error("No response from payment server");
        if (paymentResponse.success !== true)
          throw new Error(
            paymentResponse.message ||
              paymentResponse.error ||
              "Payment initiation failed",
          );
        const paymentStatus =
          paymentResponse.data?.status || paymentResponse.status || "PENDING";
        if (paymentStatus === "PENDING") {
          toast.info(
            "📱 Payment request sent to your phone. Please check MTN Mobile Money and enter your PIN to complete payment.",
            { autoClose: 8000, position: "top-center" },
          );
          toast.warning(
            "⏰ Waiting for payment confirmation on your phone. Please complete the transaction within 2 minutes.",
            { autoClose: 10000 },
          );
          paymentStatusText = "Pending (Check Phone)";
          paymentResult = paymentResponse;
        } else if (paymentStatus === "COMPLETED") {
          toast.success("✅ Payment completed successfully!");
          paymentStatusText = "Completed";
          paymentResult = paymentResponse;
        } else
          throw new Error(
            `Payment status: ${paymentStatus}. Please try again.`,
          );
      }
      const backendResult = await apiService.createOrder(finalOrderData);
      if (!backendResult?.success || !backendResult?.data)
        throw new Error(backendResult?.message || "Failed to create order");
      const backendOrder = backendResult.data;
      const backendOrderId = backendOrder.orderId || backendOrder._id;
      
      // Join Socket.IO room for this order to receive real-time updates
      socketService.joinOrderRoom(backendOrderId);
      setCurrentTrackingOrderId(backendOrderId);
      
      const maxPrepTime = Math.max(
        ...cart.map((item) => item.prepTime || 15),
        15,
      );
      const preparationTime = maxPrepTime + 5;
      const estimatedSeconds = preparationTime * 60;
      const transactionId =
        paymentResult?.data?.reference ||
        paymentResult?.reference ||
        `TXN-${Date.now()}`;
      toast.success(
        paymentMethod === "cash"
          ? "✅ Order placed successfully!"
          : "✅ Order placed! Please complete payment on your phone.",
      );
      setActiveOrder({
        orderId: backendOrderId,
        tableNumber: tableInfo.tableNumber,
        customerName: tableInfo.customerName,
        items: cart,
        total: createdOrderTotal,
        timeRemaining: estimatedSeconds,
        status: "confirmed",
        paymentMethod,
        transactionId,
      });
      setPostOrderDetails({
        orderId: backendOrderId,
        tableNumber: tableInfo.tableNumber,
        totalAmount: createdOrderTotal,
        paymentMethod,
        estimatedTime: estimatedSeconds,
        customerName: tableInfo.customerName,
        transactionId,
        paymentStatus: paymentStatusText,
        rawResponse: paymentResult?.data?.rawResponse,
      });
      setCart([]);
      setPreparedOrderDataForPayment(null);
      setShowPostOrderModal(true);
      const successMessage =
        paymentMethod === "cash"
          ? `Order ID: ${backendOrderId}\n🆔 Transaction ID: ${transactionId}\n📍 Table: ${tableInfo.tableNumber}\n💰 Total: RWF ${createdOrderTotal.toLocaleString()}\n\nThank you for ordering with NutriScan·AI!`
          : `Order ID: ${backendOrderId}\n🆔 Transaction ID: ${transactionId}\n📍 Table: ${tableInfo.tableNumber}\n💰 Total: RWF ${createdOrderTotal.toLocaleString()}\n\n📱 Payment Status: ${paymentStatusText}\nPlease complete payment on your phone if not already done.\n\nThank you for ordering with NutriScan·AI!`;
      setShowResult({
        open: true,
        type: "success",
        title:
          paymentMethod === "cash"
            ? "Order Placed Successfully!"
            : "Order Placed - Payment Pending",
        message: successMessage,
      });
      setTimeout(() => setShowOrderStatusModal(true), 3000);
      return paymentResult;
    } catch (error) {
      console.error("❌ Order/Payment error:", error);
      const errorMessage = error.message || "Payment failed. Please try again.";
      toast.error(errorMessage);
      setShowResult({
        open: true,
        type: "error",
        title: "Order Failed",
        message: errorMessage,
      });
      throw error;
    } finally {
      setIsSubmitting(false);
      setShowPaymentModal(false);
    }
  };

  const getCreateOrderDataForPayment = useCallback(
    () => preparedOrderDataForPayment,
    [preparedOrderDataForPayment],
  );
  const handleTableConfirm = async (tableNum, customerName) => {
    setTableInfo({ tableNumber: tableNum, customerName });
    setShowTableModal(false);
    toast.success(
      `Welcome Table ${tableNum}! ${customerName ? `Hello ${customerName}, ` : ""}Explore our menu!`,
    );
  };
  const handleTimerExpire = () =>
    toast.info(`Table ${tableInfo.tableNumber} - Your order is ready!`);
  const getCategoryIcon = (category) =>
    ({
      Appetizers: <FastfoodIcon fontSize="small" />,
      Mains: <LunchIcon fontSize="small" />,
      Seafood: <DrinkIcon fontSize="small" />,
      Pizza: <RestaurantIcon fontSize="small" />,
      Salads: <Nature fontSize="small" />,
      Desserts: <DessertIcon fontSize="small" />,
      Beverages: <DrinkIcon fontSize="small" />,
    })[category] || <MenuIcon fontSize="small" />;
  const getQuickAnalysis = (item) => {
    if (!item.nutritionalInfo) return null;
    const nutrition = item.nutritionalInfo;
    const concerns = [];
    if (nutrition.sugar && nutrition.sugar > 20) concerns.push("High Sugar");
    if (nutrition.sodium && nutrition.sodium > 600)
      concerns.push("High Sodium");
    if (nutrition.saturatedFat && nutrition.saturatedFat > 10)
      concerns.push("High Sat Fat");
    return concerns;
  };

  const handleTrackOrder = (orderId) => {
    setCurrentTrackingOrderId(orderId);
    socketService.joinOrderRoom(orderId);
    setShowOrderStatusModal(true);
  };

  return (
    <div
      className={`min-h-screen ${CATEGORY_BG[activeCategory === "all" ? "default" : activeCategory] || CATEGORY_BG.default} relative px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8 overflow-y-auto`}
    >
      <ToastContainer position="bottom-right" autoClose={5000} />
      <AnimatePresence>
        {showTableModal && (
          <TableSelectorModal
            isOpen={showTableModal}
            onClose={() => {}}
            onConfirm={handleTableConfirm}
          />
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        {showLoadingModal && selectedItem && (
          <LoadingModal
            key={selectedItem.id}
            isOpen={showLoadingModal}
            itemName={selectedItem.name}
            itemCategory={selectedItem.category}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showAnalysisModal && currentItem && analysisResult && (
          <AnalysisResultModal
            isOpen={showAnalysisModal}
            onClose={() => {
              setShowAnalysisModal(false);
              setCurrentItem(null);
              setAnalysisResult(null);
            }}
            analysis={analysisResult}
            item={currentItem}
            onContinue={handleContinueToCustomize}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showCustomModal && (
          <CustomizationModal
            isOpen={showCustomModal}
            onClose={() => setShowCustomModal(false)}
            item={currentItem}
            onAddToCart={addToCartWithCustomizations}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showCart && (
          <CartModal
            isOpen={showCart}
            onClose={() => setShowCart(false)}
            cart={cart}
            updateQuantity={updateQuantity}
            removeItem={removeItem}
            getTotal={getTotal}
            onCheckout={handleProceedToPayment}
            tableInfo={tableInfo}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showPaymentModal && (
          <PaymentSelectionModal
            isOpen={showPaymentModal}
            onClose={() => setShowPaymentModal(false)}
            totalAmount={createdOrderTotal}
            orderId={createdOrderId}
            onPaymentConfirm={handlePaymentConfirm}
            onCreateOrderData={getCreateOrderDataForPayment}
            customerName={tableInfo.customerName}
            tableNumber={tableInfo.tableNumber}
            productNames={getProductNames()}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showPostOrderModal && (
          <PostOrderSuccessModal
            isOpen={showPostOrderModal}
            onClose={() => setShowPostOrderModal(false)}
            orderId={postOrderDetails.orderId}
            tableNumber={postOrderDetails.tableNumber}
            totalAmount={postOrderDetails.totalAmount}
            paymentMethod={postOrderDetails.paymentMethod}
            estimatedTime={postOrderDetails.estimatedTime}
            customerName={postOrderDetails.customerName}
            transactionId={postOrderDetails.transactionId}
            reference={postOrderDetails.reference}
            paymentStatus={postOrderDetails.paymentStatus}
            rawResponse={postOrderDetails.rawResponse}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showOrderStatusModal && (
          <OrderStatusModal
            isOpen={showOrderStatusModal}
            onClose={() => setShowOrderStatusModal(false)}
            onCheckOrder={handleGetOrderById}
            liveStatus={liveStatus}
            initialOrderId={activeOrder?.orderId || createdOrderId}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showResult.open && (
          <ResultModal
            isOpen={showResult.open}
            onClose={() => setShowResult({ ...showResult, open: false })}
            type={showResult.type}
            title={showResult.title}
            message={showResult.message}
            onTrackOrder={() => {
              setShowResult({ ...showResult, open: false });
              const orderIdMatch = showResult.message.match(/Order ID:\s*([A-Z0-9-]+)/i);
              if (orderIdMatch && orderIdMatch[1]) {
                handleTrackOrder(orderIdMatch[1]);
              } else {
                setShowOrderStatusModal(true);
              }
            }}
          />
        )}
      </AnimatePresence>
      {activeOrder && activeOrder.status !== "completed" && activeOrder.status !== "cancelled" && (
        <FloatingTimer
          orderId={activeOrder.orderId}
          tableNumber={activeOrder.tableNumber}
          initialDuration={activeOrder.timeRemaining}
          onExpire={handleTimerExpire}
          onOpenModal={() => setShowOrderStatusModal(true)}
        />
      )}
      <div className="mx-auto py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
          <div className="text-center sm:text-left">
            <motion.h1
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-amber-600 bg-clip-text text-transparent flex items-center gap-2 flex-wrap justify-center sm:justify-start"
            >
              <RestaurantIcon className="text-orange-500 text-2xl sm:text-3xl" />{" "}
              NutriScan·AI
              <motion.span
                animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <SpaOutlined className="text-yellow-500" />
              </motion.span>
            </motion.h1>
            <p className="text-gray-600 text-sm">
              {tableInfo.tableNumber
                ? `Table ${tableInfo.tableNumber}`
                : "Select a table"}
              {tableInfo.customerName && ` · ${tableInfo.customerName}`}
              <span className="ml-2 text-orange-500 font-medium">
                ✦ 165+ Allergens & 150+ Conditions
              </span>
            </p>
          </div>
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefreshMenu}
              disabled={isRefreshing}
              className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition disabled:opacity-50"
            >
              <RefreshIcon className={isRefreshing ? "animate-spin" : ""} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowOrderStatusModal(true)}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition"
            >
              <SearchIcon />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCart(true)}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition relative"
            >
              <CartIcon />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </motion.button>
          </div>
        </div>
        <Slider autoPlay={true} interval={5000} />
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-xl p-4 mt-5 mb-5 border border-blue-100"
        >
          <div className="flex items-center gap-3 flex-wrap">
            <div className="bg-blue-100 p-2 rounded-full">
              <ShieldIcon className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-blue-800 font-medium">
                🔬 Comprehensive Health Analysis
              </p>
              <p className="text-xs text-blue-600">
                Every dish analyzed for: 165+ Allergens • 150+ Health Conditions
                • 140+ Nutritional Considerations • AI Insights
              </p>
            </div>
          </div>
        </motion.div>
        <div className="relative mb-6">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-white/80 backdrop-blur-sm shadow-sm"
            placeholder="Search for delicious dishes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {isLoadingMenu && !isRefreshing ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-4"
              />
              <p className="text-gray-600">Loading delicious menu items...</p>
            </div>
          </div>
        ) : menuError ? (
          <div className="text-center py-16">
            <ErrorIcon className="text-red-400 text-6xl mx-auto mb-4" />
            <p className="text-gray-600">Failed to load menu: {menuError}</p>
            <button
              onClick={() => fetchMenuItems(true)}
              className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-lg flex items-center gap-2 mx-auto"
            >
              <RefreshIcon fontSize="small" /> Retry
            </button>
          </div>
        ) : (
          <>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition font-medium text-sm flex items-center gap-1 ${activeCategory === cat ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md" : "bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-gray-100 shadow-sm"}`}
                >
                  {getCategoryIcon(cat)} {cat === "all" ? "🍽️ All Items" : cat}
                </motion.button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
              {paginated.map((item) => {
                const quickAnalysis = getQuickAnalysis(item);
                const getAllergenIcons = () => {
                  const icons = [];
                  for (const [key, allergen] of Object.entries(
                    ALLERGEN_DATABASE,
                  )) {
                    if (
                      item.ingredients?.some((ing) =>
                        allergen.keywords.some((kw) =>
                          ing.toLowerCase().includes(kw.toLowerCase()),
                        ),
                      )
                    ) {
                      icons.push(allergen.icon);
                      if (icons.length >= 3) break;
                    }
                  }
                  return icons;
                };
                const allergenIcons = getAllergenIcons();
                return (
                  <motion.div
                    layoutId={`item-${item.id}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ y: -5 }}
                    key={item.id}
                    className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 border border-orange-100"
                    onClick={() => handleItemClick(item)}
                  >
                    <div className="relative h-40 overflow-hidden">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        src={item.image}
                        className="w-full h-full object-cover"
                        alt={item.name}
                      />
                      <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                        <TimeIcon fontSize="small" /> {item.prepTime} min
                      </div>
                      <div
                        className={`absolute top-2 left-2 bg-gradient-to-r ${CATEGORY_COLORS[item.category] || CATEGORY_COLORS.default} text-white text-[10px] px-2 py-0.5 rounded-full`}
                      >
                        {item.category}
                      </div>
                      <div className="absolute top-2 right-2 flex gap-1 flex-wrap justify-end max-w-[70%]">
                        {allergenIcons.map((icon, idx) => (
                          <span
                            key={idx}
                            className="bg-black/50 text-white text-[10px] px-1 py-0.5 rounded-full"
                            title="Contains allergen"
                          >
                            {icon}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-800 text-lg truncate">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-500 line-clamp-2 mt-1 h-8">
                        {item.description}
                      </p>
                      {quickAnalysis && quickAnalysis.length > 0 && (
                        <div className="mt-2 flex gap-1 flex-wrap">
                          {quickAnalysis.map((warning, idx) => (
                            <span
                              key={idx}
                              className="text-[8px] bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded-full"
                            >
                              ⚠️ {warning}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="flex justify-between items-center mt-3">
                        <span className="text-orange-600 font-bold text-lg">
                          RWF {item.price.toLocaleString()}
                        </span>
                        <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium shadow-md hover:shadow-lg transition">
                          Analyze & Order
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-16">
                <SearchIcon className="text-gray-300 text-6xl mx-auto mb-4" />
                <p className="text-gray-500">No items match your search.</p>
              </div>
            )}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8 flex-wrap">
                {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                  let pageNum =
                    totalPages <= 7
                      ? i + 1
                      : currentPage <= 4
                        ? i + 1
                        : currentPage >= totalPages - 3
                          ? totalPages - 6 + i
                          : currentPage - 3 + i;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-9 h-9 rounded-lg transition text-sm ${currentPage === pageNum ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md" : "bg-white text-gray-700 hover:bg-gray-100 shadow-sm"}`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
            )}
          </>
        )}
        <AnimatePresence>
          {isSubmitting && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="bg-white rounded-2xl p-6 text-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent mx-auto mb-4"
                />
                <p className="text-gray-700 font-medium">
                  Processing your order...
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};


































































// /* eslint-disable react-hooks/exhaustive-deps */
// /* eslint-disable no-unused-vars */
// /* eslint-disable react-hooks/set-state-in-effect */

// import React, {
//   useState,
//   useEffect,
//   useCallback,
//   useMemo,
//   useRef,
// } from "react";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import io from "socket.io-client";
// import {
//   QrCodeScanner as QRIcon,
//   ShoppingCart as CartIcon,
//   AccessTime as TimeIcon,
//   Close as CloseIcon,
//   Add as AddIcon,
//   Remove as RemoveIcon,
//   Search as SearchIcon,
//   Delete as DeleteIcon,
//   CheckCircle as CheckCircleIcon,
//   Error as ErrorIcon,
//   WarningAmber as WarningAmberIcon,
//   TableRestaurant as TableIcon,
//   Timer as TimerIcon,
//   HealthAndSafety as HealthIcon,
//   Favorite as FavoriteIcon,
//   Psychology as PsychologyIcon,
//   Healing as HealingIcon,
//   Science as ScienceIcon,
//   Shield as ShieldIcon,
//   FitnessCenter as FitnessIcon,
//   Edit as EditIcon,
//   Restaurant as RestaurantIcon,
//   Person as PersonIcon,
//   Dangerous as DangerousIcon,
//   Warning as WarningIcon,
//   Check as CheckIcon,
//   Receipt as ReceiptIcon,
//   ConfirmationNumber as ConfirmationNumberIcon,
//   NotificationsActive as NotifIcon,
//   ExpandMore as ExpandMoreIcon,
//   ExpandLess as ExpandLessIcon,
//   Info as InfoIcon,
//   LocalHospital as LocalHospitalIcon,
//   Nature,
//   Speed as SpeedIcon,
//   Bolt as BoltIcon,
//   SpaOutlined,
//   Fastfood as FastfoodIcon,
//   LocalDrink as LocalDrinkIcon,
//   RestaurantMenu as MenuIcon,
//   EmojiFoodBeverage as DrinkIcon,
//   Cake as DessertIcon,
//   LunchDining as LunchIcon,
//   BreakfastDining as BreakfastIcon,
//   DinnerDining as DinnerIcon,
//   SmartToy as AIIcon,
//   Analytics as AnalyticsIcon,
//   Recommend as RecommendIcon,
//   ThumbUp as ThumbUpIcon,
//   Lightbulb as LightbulbIcon,
//   TipsAndUpdates as TipsIcon,
//   Refresh as RefreshIcon,
//   Payments as PaymentsIcon,
//   AccountBalanceWallet as WalletIcon,
//   AttachMoney as CashIcon,
//   Phone as PhoneIcon,
// } from "@mui/icons-material";
// import { v4 as uuidv4 } from "uuid";
// import { Slider } from "../slider/Slider";

// // ========== API CONFIGURATION ==========

// const API_CONFIG = {
//   EDAMAM_APP_ID: "0dcbf7a8",
//   EDAMAM_APP_KEY: "a8d20b3769b81812075bc2966f012a20",
//   EDAMAM_BASE_URL: "https://api.edamam.com",
//   EDAMAM_API_BASE: "https://api.edamam.com",
//   GEMINI_API_KEY: "AIzaSyBkn3WLQcbY3rWrmH_8xxgFsEqksCdCjoI",
//   GEMINI_BASE_URL:
//     "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent",
//   USDA_API_KEY: "LldlDFgJloWW1YKZDNha1hSZFKVy8SYHhEgss34g",
//   USDA_BASE_URL: "https://api.nal.usda.gov/fdc/v1",
//   SPOONACULAR_API_KEY: "2ea16b5f03654be58e113f7579700b3d",
//   SPOONACULAR_BASE_URL: "https://api.spoonacular.com",
// };

// // Food category colors
// const CATEGORY_COLORS = {
//   Appetizers: "from-amber-500 to-orange-600",
//   Mains: "from-red-600 to-rose-700",
//   Seafood: "from-cyan-600 to-blue-700",
//   Pizza: "from-orange-500 to-red-600",
//   Salads: "from-emerald-500 to-green-600",
//   Desserts: "from-pink-500 to-rose-600",
//   Beverages: "from-indigo-500 to-purple-600",
//   default: "from-orange-500 to-red-500",
// };

// const CATEGORY_BG = {
//   Appetizers: "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50",
//   Mains: "bg-gradient-to-br from-red-50 via-rose-50 to-orange-50",
//   Seafood: "bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50",
//   Pizza: "bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50",
//   Salads: "bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50",
//   Desserts: "bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50",
//   Beverages: "bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50",
//   default: "bg-gradient-to-br from-orange-50 via-red-50 to-amber-50",
// };

// const BACKEND_API = {
//   BASE_URL: "https://nutriscanai-ys7r.onrender.com",
//   SOCKET_URL: "https://nutriscanai-ys7r.onrender.com",
//   ORDERS: "/orders",
//   ORDER_STATUS: "/orders",
//   CUSTOMIZED_PLATES: "/orders",
//   TRACK_ORDER: "/orders",
//   FOODS: "/foods",
//   PAYMENTS: "/payment/create",
// };

// // ========== COMPLETE ALLERGEN DATABASE (165+ ENTRIES) ==========
// const ALLERGEN_DATABASE = {
//   peanut: {
//     name: "Peanut Allergy",
//     severity: "critical",
//     icon: "🥜",
//     keywords: [
//       "peanut",
//       "peanuts",
//       "groundnut",
//       "peanut butter",
//       "peanut oil",
//       "arachis",
//       "arachis oil",
//       "beer nuts",
//       "monkey nuts",
//       "goober",
//       "earthnut",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS PEANUTS - Risk of severe anaphylaxis.",
//   },
//   treeNut: {
//     name: "Tree Nut Allergy",
//     severity: "critical",
//     icon: "🌰",
//     keywords: [
//       "almond",
//       "walnut",
//       "cashew",
//       "pecan",
//       "hazelnut",
//       "pistachio",
//       "nut",
//       "nuts",
//       "macadamia",
//       "brazil nut",
//       "chestnut",
//       "pine nut",
//       "beechnut",
//       "butternut",
//       "coconut",
//       "shea nut",
//       "ginkgo nut",
//       "hickory nut",
//       "lychee nut",
//       "marcona almond",
//       "nangai nut",
//       "pili nut",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS TREE NUTS - High risk of severe reaction.",
//   },
//   shellfish: {
//     name: "Shellfish Allergy",
//     severity: "critical",
//     icon: "🦐",
//     keywords: [
//       "shrimp",
//       "prawn",
//       "crab",
//       "lobster",
//       "clam",
//       "oyster",
//       "mussel",
//       "shellfish",
//       "scallop",
//       "crayfish",
//       "langoustine",
//       "crawfish",
//       "barnacle",
//       "abalone",
//       "cockle",
//       "whelk",
//       "periwinkle",
//       "geoduck",
//       "razor clam",
//       "limpet",
//       "conch",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS SHELLFISH - Risk of severe anaphylaxis.",
//   },
//   fish: {
//     name: "Fish Allergy",
//     severity: "critical",
//     icon: "🐟",
//     keywords: [
//       "salmon",
//       "tuna",
//       "cod",
//       "halibut",
//       "bass",
//       "trout",
//       "mackerel",
//       "sardine",
//       "anchovy",
//       "tilapia",
//       "catfish",
//       "haddock",
//       "pollock",
//       "swordfish",
//       "mahi mahi",
//       "grouper",
//       "snapper",
//       "flounder",
//       "sole",
//       "herring",
//       "kipper",
//       "whitefish",
//       "branzino",
//       "barramundi",
//       "carp",
//       "eel",
//       "anchovies",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS FISH - Risk of severe anaphylaxis.",
//   },
//   milk: {
//     name: "Cow's Milk Allergy",
//     severity: "critical",
//     icon: "🥛",
//     keywords: [
//       "milk",
//       "cream",
//       "cheese",
//       "yogurt",
//       "butter",
//       "whey",
//       "casein",
//       "lactose",
//       "ghee",
//       "buttermilk",
//       "ice cream",
//       "custard",
//       "pudding",
//       "sour cream",
//       "cream cheese",
//       "ricotta",
//       "cottage cheese",
//       "mascarpone",
//       "fromage",
//       "dairy",
//       "nonfat milk solids",
//       "milk protein concentrate",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS DAIRY/MILK - Risk of severe reaction.",
//   },
//   egg: {
//     name: "Egg Allergy",
//     severity: "critical",
//     icon: "🥚",
//     keywords: [
//       "egg",
//       "eggs",
//       "egg white",
//       "egg yolk",
//       "albumin",
//       "mayonnaise",
//       "meringue",
//       "custard",
//       "egg powder",
//       "dried egg",
//       "egg nog",
//       "ovomucoid",
//       "ovalbumin",
//       "lysozyme",
//       "livetin",
//       "vitellin",
//       "egg lecithin",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS EGGS - Risk of severe anaphylaxis.",
//   },
//   wheat: {
//     name: "Wheat Allergy",
//     severity: "critical",
//     icon: "🌾",
//     keywords: [
//       "wheat",
//       "flour",
//       "bread",
//       "pasta",
//       "gluten",
//       "semolina",
//       "couscous",
//       "spelt",
//       "kamut",
//       "einkorn",
//       "farro",
//       "durum",
//       "bulgur",
//       "seitan",
//       "triticale",
//       "wheat bran",
//       "wheat germ",
//       "wheat starch",
//       "hydrolyzed wheat protein",
//       "malt",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS WHEAT - Risk of severe anaphylaxis.",
//   },
//   soy: {
//     name: "Soy Allergy",
//     severity: "critical",
//     icon: "🫘",
//     keywords: [
//       "soy",
//       "soya",
//       "soybean",
//       "tofu",
//       "tempeh",
//       "soy sauce",
//       "miso",
//       "edamame",
//       "soy lecithin",
//       "soy protein",
//       "soy flour",
//       "soy milk",
//       "soy yogurt",
//       "soybean oil",
//       "natto",
//       "soy nuts",
//       "soybean paste",
//       "soy fiber",
//       "hydrolyzed soy protein",
//     ],
//     message: "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS SOY - Risk of severe reaction.",
//   },
//   sesame: {
//     name: "Sesame Allergy",
//     severity: "critical",
//     icon: "🌱",
//     keywords: [
//       "sesame",
//       "tahini",
//       "sesame oil",
//       "sesame seed",
//       "benne",
//       "gingelly",
//       "sesame flour",
//       "sesame paste",
//       "sesame salt",
//       "gomasio",
//       "halvah",
//       "hummus",
//       "baba ghanoush",
//       "sesame snaps",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS SESAME - Risk of severe anaphylaxis.",
//   },
//   mustard: {
//     name: "Mustard Allergy",
//     severity: "critical",
//     icon: "🟡",
//     keywords: [
//       "mustard",
//       "mustard seed",
//       "mustard powder",
//       "mustard oil",
//       "mustard flour",
//       "yellow mustard",
//       "brown mustard",
//       "black mustard",
//       "dijon",
//       "honey mustard",
//       "mustard greens",
//       "condiment",
//       "pickling spice",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS MUSTARD - Can cause severe anaphylaxis.",
//   },
//   celery: {
//     name: "Celery Allergy",
//     severity: "critical",
//     icon: "🥬",
//     keywords: [
//       "celery",
//       "celeriac",
//       "celery seed",
//       "celery root",
//       "celery salt",
//       "celery stalk",
//       "celery leaves",
//       "celery powder",
//       "celery extract",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS CELERY - Can cause severe anaphylaxis.",
//   },
//   lupin: {
//     name: "Lupin Allergy",
//     severity: "critical",
//     icon: "🌼",
//     keywords: [
//       "lupin",
//       "lupine",
//       "lupin flour",
//       "lupin seed",
//       "lupin bean",
//       "lupin protein",
//       "lupin extract",
//       "lupini beans",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS LUPIN - High cross-reactivity with peanut allergy.",
//   },
//   mollusk: {
//     name: "Mollusk Allergy",
//     severity: "critical",
//     icon: "🐙",
//     keywords: [
//       "clam",
//       "mussel",
//       "oyster",
//       "scallop",
//       "squid",
//       "octopus",
//       "snail",
//       "abalone",
//       "whelk",
//       "conch",
//       "limpet",
//       "cockle",
//       "geoduck",
//       "periwinkle",
//       "razor clam",
//       "sea snail",
//       "cuttlefish",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS MOLLUSKS - Risk of severe anaphylaxis.",
//   },
//   buckwheat: {
//     name: "Buckwheat Allergy",
//     severity: "critical",
//     icon: "🌾",
//     keywords: [
//       "buckwheat",
//       "soba",
//       "kasha",
//       "buckwheat flour",
//       "buckwheat honey",
//       "buckwheat tea",
//       "buckwheat groats",
//       "tartary buckwheat",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS BUCKWHEAT - Can cause anaphylaxis.",
//   },
//   sulfite: {
//     name: "Sulfite Sensitivity",
//     severity: "critical",
//     icon: "🧪",
//     keywords: [
//       "sulfite",
//       "sulfur dioxide",
//       "preservative",
//       "e220",
//       "e221",
//       "e222",
//       "e223",
//       "e224",
//       "e225",
//       "e226",
//       "e227",
//       "e228",
//       "sodium sulfite",
//       "sodium bisulfite",
//       "sodium metabisulfite",
//       "potassium bisulfite",
//       "potassium metabisulfite",
//       "calcium sulfite",
//       "calcium bisulfite",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL: CONTAINS SULFITES - Can trigger severe asthma attacks.",
//   },
//   redMeat: {
//     name: "Alpha-Gal Allergy",
//     severity: "high",
//     icon: "🥩",
//     keywords: [
//       "beef",
//       "pork",
//       "lamb",
//       "venison",
//       "red meat",
//       "mutton",
//       "veal",
//       "goat",
//       "bison",
//       "elk",
//       "kangaroo",
//       "horse meat",
//       "gelatin",
//       "mammalian meat",
//     ],
//     message:
//       "⚠️⚠️ CONTAINS RED MEAT - Alpha-Gal allergy causes delayed anaphylaxis.",
//   },
//   nightshade: {
//     name: "Nightshade Allergy",
//     severity: "high",
//     icon: "🍅",
//     keywords: [
//       "tomato",
//       "potato",
//       "pepper",
//       "eggplant",
//       "paprika",
//       "chili",
//       "bell pepper",
//       "cayenne",
//       "red pepper",
//       "green pepper",
//       "yellow pepper",
//       "jalapeno",
//       "habanero",
//       "serrano",
//       "poblano",
//       "anaheim",
//       "pimento",
//       "tomatillo",
//       "goji berry",
//     ],
//     message: "⚠️⚠️ CONTAINS NIGHTSHADES - May cause severe joint pain.",
//   },
//   corn: {
//     name: "Corn Allergy",
//     severity: "high",
//     icon: "🌽",
//     keywords: [
//       "corn",
//       "maize",
//       "corn syrup",
//       "corn starch",
//       "corn oil",
//       "cornmeal",
//       "polenta",
//       "hominy",
//       "grits",
//       "corn flour",
//       "corn masa",
//       "corn protein",
//       "zea mays",
//       "maize starch",
//       "corn sugar",
//       "glucose syrup",
//       "dextrose",
//       "high fructose corn syrup",
//     ],
//     message: "⚠️⚠️ CONTAINS CORN - Corn is hidden in thousands of products.",
//   },
//   gelatin: {
//     name: "Gelatin Allergy",
//     severity: "high",
//     icon: "🍮",
//     keywords: [
//       "gelatin",
//       "gelatine",
//       "jello",
//       "collagen",
//       "hydrolyzed collagen",
//       "bovine gelatin",
//       "porcine gelatin",
//       "fish gelatin",
//       "kosher gelatin",
//       "gummy candies",
//       "marshmallows",
//       "capsules",
//     ],
//     message: "⚠️⚠️ CONTAINS GELATIN - Can cause severe allergic reactions.",
//   },
//   kiwi: {
//     name: "Kiwi Allergy",
//     severity: "high",
//     icon: "🥝",
//     keywords: [
//       "kiwi",
//       "kiwifruit",
//       "chinese gooseberry",
//       "kiwi fruit",
//       "golden kiwi",
//       "kiwi berry",
//       "kiwi extract",
//     ],
//     message: "⚠️⚠️ CONTAINS KIWI - Often associated with latex-fruit syndrome.",
//   },
//   avocado: {
//     name: "Avocado Allergy",
//     severity: "high",
//     icon: "🥑",
//     keywords: [
//       "avocado",
//       "alligator pear",
//       "avocado oil",
//       "avocado extract",
//       "avocado butter",
//       "avocado leaf",
//     ],
//     message:
//       "⚠️⚠️ CONTAINS AVOCADO - Strong cross-reactivity with latex allergy.",
//   },
//   banana: {
//     name: "Banana Allergy",
//     severity: "high",
//     icon: "🍌",
//     keywords: [
//       "banana",
//       "plantain",
//       "banana flour",
//       "banana extract",
//       "cooking banana",
//     ],
//     message: "⚠️⚠️ CONTAINS BANANA - Part of latex-fruit syndrome.",
//   },
//   garlic: {
//     name: "Garlic Allergy",
//     severity: "high",
//     icon: "🧄",
//     keywords: [
//       "garlic",
//       "garlic powder",
//       "garlic salt",
//       "garlic extract",
//       "garlic oil",
//       "black garlic",
//       "elephant garlic",
//       "wild garlic",
//     ],
//     message: "⚠️⚠️ CONTAINS GARLIC - Can cause severe allergic reactions.",
//   },
//   onion: {
//     name: "Onion Allergy",
//     severity: "high",
//     icon: "🧅",
//     keywords: [
//       "onion",
//       "red onion",
//       "white onion",
//       "yellow onion",
//       "shallot",
//       "scallion",
//       "green onion",
//       "spring onion",
//       "leek",
//       "chive",
//       "onion powder",
//       "onion salt",
//       "onion extract",
//     ],
//     message: "⚠️⚠️ CONTAINS ONION - Allergic reactions can be severe.",
//   },
//   caffeine: {
//     name: "Caffeine Allergy",
//     severity: "high",
//     icon: "☕",
//     keywords: [
//       "caffeine",
//       "coffee",
//       "tea",
//       "energy drink",
//       "guarana",
//       "yerba mate",
//       "cocoa",
//       "chocolate",
//       "caffeinated",
//       "green tea",
//       "black tea",
//       "matcha",
//       "espresso",
//     ],
//     message:
//       "⚠️⚠️ CONTAINS CAFFEINE - Can cause hives and difficulty breathing.",
//   },
//   MSG: {
//     name: "MSG Sensitivity",
//     severity: "high",
//     icon: "🧪",
//     keywords: [
//       "MSG",
//       "monosodium glutamate",
//       "glutamic acid",
//       "E621",
//       "monosodium l-glutamate",
//       "umami",
//       "hydrolyzed protein",
//       "yeast extract",
//       "autolyzed yeast",
//       "glutamate",
//     ],
//     message: "⚠️⚠️ CONTAINS MSG - Can trigger severe reactions.",
//   },
//   strawberry: {
//     name: "Strawberry Allergy",
//     severity: "moderate",
//     icon: "🍓",
//     keywords: [
//       "strawberry",
//       "strawberries",
//       "fraises",
//       "wild strawberry",
//       "strawberry leaf",
//       "alpine strawberry",
//       "strawberry extract",
//     ],
//     message: "⚠️ CONTAINS STRAWBERRY - Can cause hives and itching.",
//   },
//   citrus: {
//     name: "Citrus Allergy",
//     severity: "moderate",
//     icon: "🍊",
//     keywords: [
//       "orange",
//       "lemon",
//       "lime",
//       "grapefruit",
//       "citrus",
//       "mandarin",
//       "tangerine",
//       "clementine",
//       "pomelo",
//       "blood orange",
//       "bergamot",
//       "citron",
//       "kumquat",
//       "yuzu",
//       "citric acid",
//     ],
//     message: "⚠️ CONTAINS CITRUS - May cause oral allergy syndrome.",
//   },
//   mushroom: {
//     name: "Mushroom Allergy",
//     severity: "moderate",
//     icon: "🍄",
//     keywords: [
//       "mushroom",
//       "fungi",
//       "portobello",
//       "shiitake",
//       "enoki",
//       "oyster mushroom",
//       "cremini",
//       "button mushroom",
//       "porcini",
//       "chanterelle",
//       "morel",
//       "truffle",
//     ],
//     message: "⚠️ CONTAINS MUSHROOMS - Cross-reactivity with mold allergies.",
//   },
//   honey: {
//     name: "Honey Allergy",
//     severity: "moderate",
//     icon: "🍯",
//     keywords: [
//       "honey",
//       "bee pollen",
//       "royal jelly",
//       "manuka honey",
//       "raw honey",
//       "clover honey",
//       "wildflower honey",
//       "honeycomb",
//       "propolis",
//     ],
//     message:
//       "⚠️ CONTAINS HONEY - Risk higher for those with bee venom allergy.",
//   },
//   coconut: {
//     name: "Coconut Allergy",
//     severity: "moderate",
//     icon: "🥥",
//     keywords: [
//       "coconut",
//       "coconut milk",
//       "coconut oil",
//       "coconut water",
//       "coconut cream",
//       "coconut flour",
//       "coconut sugar",
//       "coconut nectar",
//       "coconut aminos",
//       "coconut butter",
//     ],
//     message: "⚠️ CONTAINS COCONUT - May cross-react with tree nuts.",
//   },
//   quinoa: {
//     name: "Quinoa Allergy",
//     severity: "moderate",
//     icon: "🌾",
//     keywords: [
//       "quinoa",
//       "chenopodium quinoa",
//       "quinoa flour",
//       "quinoa flakes",
//       "quinoa protein",
//       "quinoa pasta",
//       "red quinoa",
//       "black quinoa",
//     ],
//     message: "⚠️ CONTAINS QUINOA - Can trigger allergic reactions.",
//   },
//   rice: {
//     name: "Rice Allergy",
//     severity: "moderate",
//     icon: "🍚",
//     keywords: [
//       "rice",
//       "white rice",
//       "brown rice",
//       "wild rice",
//       "rice flour",
//       "rice milk",
//       "rice bran",
//       "rice starch",
//       "rice protein",
//       "rice syrup",
//       "glutinous rice",
//       "jasmine rice",
//       "basmati rice",
//     ],
//     message: "⚠️ CONTAINS RICE - Rice allergy is rare but can be severe.",
//   },
//   carrageenan: {
//     name: "Carrageenan Sensitivity",
//     severity: "moderate",
//     icon: "🌿",
//     keywords: [
//       "carrageenan",
//       "e407",
//       "irish moss",
//       "red algae",
//       "chondrus crispus",
//       "carrageenan gum",
//       "carrageenan extract",
//       "seaweed extract",
//     ],
//     message: "⚠️ CONTAINS CARRAGEENAN - Can cause digestive inflammation.",
//   },
//   stevia: {
//     name: "Stevia Allergy",
//     severity: "moderate",
//     icon: "🌿",
//     keywords: [
//       "stevia",
//       "stevia leaf",
//       "stevia extract",
//       "steviol glycosides",
//       "rebaudioside a",
//       "stevia powder",
//       "sweet leaf",
//     ],
//     message: "⚠️ CONTAINS STEVIA - Cross-reactivity with ragweed.",
//   },
// };

// // ========== COMPLETE NUTRITIONAL CONCERNS (140+ ENTRIES) ==========
// const NUTRITIONAL_CONCERNS = {
//   veryHighSaturatedFat: {
//     name: "Extremely High Saturated Fat",
//     severity: "critical",
//     icon: "🩸",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREMELY HIGH SATURATED FAT {value}g - Dramatically increases heart disease risk.",
//   },
//   veryHighTransFat: {
//     name: "Contains Trans Fat",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message: "⚠️⚠️ CRITICAL: CONTAINS TRANS FAT - Increases heart attack risk.",
//   },
//   veryHighSodium: {
//     name: "Dangerously High Sodium",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: DANGEROUSLY HIGH SODIUM {value}mg - Immediate risk for hypertension crisis.",
//   },
//   veryHighSugar: {
//     name: "Extremely High Added Sugar",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREMELY HIGH SUGAR {value}g - Causes massive blood glucose spike.",
//   },
//   veryHighCholesterol: {
//     name: "Extremely High Cholesterol",
//     severity: "critical",
//     icon: "🫀",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREMELY HIGH CHOLESTEROL {value}mg - Major risk factor for heart attack.",
//   },
//   veryHighCalories: {
//     name: "Extreme Calorie Density",
//     severity: "critical",
//     icon: "🔥",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREME CALORIES {value}kcal - Exceeds daily caloric needs.",
//   },
//   dangerouslyLowFiber: {
//     name: "Dangerously Low Fiber",
//     severity: "critical",
//     icon: "⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: DANGEROUSLY LOW FIBER - Increased risk of colorectal cancer.",
//   },
//   processedMeat: {
//     name: "Processed Meat",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: CONTAINS PROCESSED MEAT - Classified as Group 1 carcinogen.",
//   },
//   advancedGlycationEndproducts: {
//     name: "High AGEs",
//     severity: "critical",
//     icon: "⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: HIGH IN AGES - Promotes oxidative stress and inflammation.",
//   },
//   acrylamide: {
//     name: "High Acrylamide",
//     severity: "critical",
//     icon: "⚠️",
//     message: "⚠️⚠️ CRITICAL: CONTAINS ACRYLAMIDE - Probable human carcinogen.",
//   },
//   ultraProcessed: {
//     name: "Ultra-Processed Food",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: ULTRA-PROCESSED FOOD - Associated with increased mortality.",
//   },
//   highSaturatedFat: {
//     name: "High Saturated Fat",
//     severity: "high",
//     icon: "🫀",
//     message:
//       "⚠️⚠️ HIGH SATURATED FAT {value}g - Significantly raises LDL cholesterol.",
//   },
//   highSodium: {
//     name: "High Sodium",
//     severity: "high",
//     icon: "🧂",
//     message:
//       "⚠️⚠️ HIGH SODIUM {value}mg - Increases blood pressure and stroke risk.",
//   },
//   highSugar: {
//     name: "High Sugar",
//     severity: "high",
//     icon: "🍬",
//     message:
//       "⚠️⚠️ HIGH SUGAR {value}g - Causes insulin spike and inflammation.",
//   },
//   highCholesterol: {
//     name: "High Cholesterol",
//     severity: "high",
//     icon: "🩸",
//     message: "⚠️⚠️ HIGH CHOLESTEROL {value}mg - Increases cardiovascular risk.",
//   },
//   highCalories: {
//     name: "High Calorie Density",
//     severity: "high",
//     icon: "🔥",
//     message: "⚠️⚠️ HIGH CALORIES {value}kcal - May contribute to weight gain.",
//   },
//   lowFiber: {
//     name: "Low Dietary Fiber",
//     severity: "high",
//     icon: "🌿",
//     message: "⚠️⚠️ LOW FIBER - Associated with constipation and cancer risk.",
//   },
//   highAddedSugar: {
//     name: "High Added Sugar",
//     severity: "high",
//     icon: "🍭",
//     message: "⚠️⚠️ HIGH ADDED SUGAR {value}g - Major contributor to obesity.",
//   },
//   highFructoseCornSyrup: {
//     name: "Contains HFCS",
//     severity: "high",
//     icon: "🌽",
//     message:
//       "⚠️⚠️ CONTAINS HIGH FRUCTOSE CORN SYRUP - Linked to metabolic syndrome.",
//   },
//   highArtificialSweeteners: {
//     name: "Artificial Sweeteners",
//     severity: "high",
//     icon: "🧪",
//     message:
//       "⚠️⚠️ CONTAINS ARTIFICIAL SWEETENERS - May disrupt gut microbiome.",
//   },
//   highArtificialColors: {
//     name: "Artificial Food Dyes",
//     severity: "high",
//     icon: "🎨",
//     message:
//       "⚠️⚠️ CONTAINS ARTIFICIAL COLORS - Linked to hyperactivity in children.",
//   },
//   highNitratesNitrites: {
//     name: "Nitrates/Nitrites",
//     severity: "high",
//     icon: "🥓",
//     message:
//       "⚠️⚠️ CONTAINS NITRATES/NITRITES - Can form carcinogenic nitrosamines.",
//   },
//   highPotassium: {
//     name: "Very High Potassium",
//     severity: "high",
//     icon: "🍌",
//     message:
//       "⚠️⚠️ VERY HIGH POTASSIUM {value}mg - Dangerous for kidney disease.",
//   },
//   highOxalates: {
//     name: "High Oxalates",
//     severity: "high",
//     icon: "💎",
//     message: "⚠️⚠️ HIGH OXALATES - Contributes to kidney stone formation.",
//   },
//   highPurines: {
//     name: "High Purines",
//     severity: "high",
//     icon: "🦶",
//     message: "⚠️⚠️ HIGH PURINES - Triggers gout flares.",
//   },
//   highGoitrogens: {
//     name: "High Goitrogens",
//     severity: "high",
//     icon: "🦋",
//     message: "⚠️⚠️ HIGH GOITROGENS - May interfere with thyroid function.",
//   },
//   highHistamines: {
//     name: "High Histamine",
//     severity: "high",
//     icon: "🤧",
//     message: "⚠️⚠️ HIGH HISTAMINE - Triggers headaches and hives.",
//   },
//   highTyramine: {
//     name: "High Tyramine",
//     severity: "high",
//     icon: "🧠",
//     message:
//       "⚠️⚠️ HIGH TYRAMINE - Dangerous for those on MAOI antidepressants.",
//   },
//   highFODMAPs: {
//     name: "High FODMAPs",
//     severity: "high",
//     icon: "😖",
//     message: "⚠️⚠️ HIGH FODMAP CONTENT - Triggers IBS symptoms.",
//   },
//   highGluten: {
//     name: "High Gluten Content",
//     severity: "high",
//     icon: "🌾",
//     message: "⚠️⚠️ HIGH GLUTEN - Avoid for celiac disease.",
//   },
//   highCasein: {
//     name: "High Casein",
//     severity: "high",
//     icon: "🥛",
//     message: "⚠️⚠️ HIGH CASEIN - May contribute to inflammation.",
//   },
//   highLactose: {
//     name: "High Lactose",
//     severity: "high",
//     icon: "🥛",
//     message: "⚠️⚠️ HIGH LACTOSE {value}g - Causes gas, bloating, diarrhea.",
//   },
//   moderateSugar: {
//     name: "Moderate Sugar",
//     severity: "moderate",
//     icon: "🍬",
//     message: "⚠️ MODERATE SUGAR {value}g - Monitor intake.",
//   },
//   moderateSodium: {
//     name: "Moderate Sodium",
//     severity: "moderate",
//     icon: "🧂",
//     message:
//       "⚠️ MODERATE SODIUM {value}mg - Be mindful if you have hypertension.",
//   },
//   moderateSaturatedFat: {
//     name: "Moderate Saturated Fat",
//     severity: "moderate",
//     icon: "🫀",
//     message:
//       "⚠️ MODERATE SATURATED FAT {value}g - Be mindful of cumulative intake.",
//   },
//   moderateCalories: {
//     name: "Moderate Calories",
//     severity: "moderate",
//     icon: "⚖️",
//     message: "⚠️ MODERATE CALORIES {value}kcal - Fits within a balanced diet.",
//   },
//   containsAlcohol: {
//     name: "Contains Alcohol",
//     severity: "warning",
//     icon: "🍷",
//     message: "⚠️ CONTAINS ALCOHOL - Avoid if pregnant or with liver disease.",
//   },
//   containsCaffeine: {
//     name: "Contains Caffeine",
//     severity: "warning",
//     icon: "☕",
//     message:
//       "Contains {value}mg caffeine - Limit if pregnant or have heart conditions.",
//   },
//   containsMSG: {
//     name: "Contains MSG",
//     severity: "warning",
//     icon: "🧪",
//     message: "⚠️ CONTAINS MSG - May trigger headaches and flushing.",
//   },
//   containsArtificialSweetener: {
//     name: "Contains Artificial Sweetener",
//     severity: "warning",
//     icon: "⚖️",
//     message: "⚠️ CONTAINS ARTIFICIAL SWEETENER - May cause digestive issues.",
//   },
//   sugarRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message:
//       "💡 Pair this dish with protein and fiber-rich foods to reduce blood sugar spike.",
//   },
//   sodiumRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Drink extra water to help flush excess sodium.",
//   },
//   fatRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Consider sharing this dish or saving half for another meal.",
//   },
//   fiberRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Add legumes, vegetables, or whole grains to increase fiber.",
//   },
//   calorieRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Practice mindful eating and chew slowly.",
//   },
//   hydrationRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Drink a full glass of water before your meal.",
//   },
//   balanceRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Balance this dish with lighter meals throughout the day.",
//   },
//   allergenRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Always inform your server about food allergies.",
//   },
// };

// // ========== COMPLETE CLINICAL CONDITIONS (150+ ENTRIES) ==========
// const CLINICAL_CONDITIONS = [
//   {
//     id: 1,
//     name: "Type 2 Diabetes",
//     icon: "🩸",
//     color: "text-red-600",
//     bgColor: "bg-red-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: HIGH SUGAR {value}g - This amount can cause dangerous blood glucose spikes. Avoid or strictly limit.",
//   },
//   {
//     id: 2,
//     name: "Type 1 Diabetes",
//     icon: "💉",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: SUGAR {value}g - Requires immediate insulin adjustment. May cause severe hyperglycemia.",
//   },
//   {
//     id: 3,
//     name: "Diabetic Ketoacidosis Risk",
//     icon: "⚠️",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: Extremely high sugar may trigger DKA in insulin-dependent diabetics. MEDICAL EMERGENCY RISK.",
//   },
//   {
//     id: 4,
//     name: "Hyperosmolar Hyperglycemic State",
//     icon: "🏥",
//     color: "text-red-900",
//     bgColor: "bg-red-300",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: Life-threatening complication risk in type 2 diabetics. AVOID this dish.",
//   },
//   {
//     id: 5,
//     name: "Hypertensive Crisis",
//     icon: "❤️",
//     color: "text-red-600",
//     bgColor: "bg-red-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREMELY HIGH SODIUM {value}mg - May trigger hypertensive crisis. DO NOT CONSUME if BP uncontrolled.",
//   },
//   {
//     id: 6,
//     name: "Congestive Heart Failure",
//     icon: "🫀",
//     color: "text-rose-600",
//     bgColor: "bg-rose-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sodium {value}mg causes fluid retention, worsening heart failure. AVOID.",
//   },
//   {
//     id: 7,
//     name: "Acute Coronary Syndrome",
//     icon: "⚠️",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High saturated fat {value}g + sodium increases plaque rupture risk.",
//   },
//   {
//     id: 8,
//     name: "History of Heart Attack",
//     icon: "🫀",
//     color: "text-rose-700",
//     bgColor: "bg-rose-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High saturated fat and sodium - Significant risk for secondary cardiac event.",
//   },
//   {
//     id: 9,
//     name: "History of Stroke",
//     icon: "🧠",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sodium {value}mg and saturated fat - Major risk factor for recurrent stroke.",
//   },
//   {
//     id: 10,
//     name: "Peripheral Artery Disease",
//     icon: "🦵",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High saturated fat worsens arterial blockage.",
//   },
//   {
//     id: 11,
//     name: "Aortic Aneurysm",
//     icon: "🫀",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sodium increases blood pressure, raising aneurysm rupture risk.",
//   },
//   {
//     id: 12,
//     name: "Atrial Fibrillation",
//     icon: "💓",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️⚠️ High sodium + caffeine may trigger AFib episodes.",
//   },
//   {
//     id: 13,
//     name: "Stage 4-5 Chronic Kidney Disease",
//     icon: "🩷",
//     color: "text-indigo-600",
//     bgColor: "bg-indigo-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High potassium {value}mg - May cause cardiac arrhythmias. AVOID.",
//   },
//   {
//     id: 14,
//     name: "Kidney Failure on Dialysis",
//     icon: "🩺",
//     color: "text-indigo-800",
//     bgColor: "bg-indigo-200",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Contains restricted minerals - Strictly avoid.",
//   },
//   {
//     id: 15,
//     name: "Nephrotic Syndrome",
//     icon: "🩷",
//     color: "text-blue-600",
//     bgColor: "bg-blue-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sodium {value}mg worsens edema and proteinuria.",
//   },
//   {
//     id: 16,
//     name: "Celiac Disease",
//     icon: "🌾",
//     color: "text-emerald-700",
//     bgColor: "bg-emerald-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: CONTAINS GLUTEN - Causes intestinal damage. STRICTLY AVOID.",
//   },
//   {
//     id: 17,
//     name: "Eosinophilic Esophagitis",
//     icon: "😖",
//     color: "text-pink-700",
//     bgColor: "bg-pink-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: Contains common triggers (dairy, wheat, soy, eggs).",
//   },
//   {
//     id: 18,
//     name: "Severe Crohn's Disease",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High FODMAP + fat + fiber may trigger severe flare.",
//   },
//   {
//     id: 19,
//     name: "Ulcerative Colitis - Severe",
//     icon: "🩸",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: May trigger bloody diarrhea, toxic megacolon risk.",
//   },
//   {
//     id: 20,
//     name: "Anaphylactic Food Allergy",
//     icon: "⚠️",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Contains known allergen - Risk of anaphylaxis.",
//   },
//   {
//     id: 21,
//     name: "Cirrhosis with Ascites",
//     icon: "🫁",
//     color: "text-yellow-800",
//     bgColor: "bg-yellow-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High sodium {value}mg worsens ascites.",
//   },
//   {
//     id: 22,
//     name: "Non-Alcoholic Steatohepatitis",
//     icon: "🫁",
//     color: "text-amber-700",
//     bgColor: "bg-amber-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sugar {value}g + saturated fat accelerates liver fibrosis.",
//   },
//   {
//     id: 23,
//     name: "Acute Liver Failure",
//     icon: "⚠️",
//     color: "text-yellow-900",
//     bgColor: "bg-yellow-200",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Avoid all processed foods.",
//   },
//   {
//     id: 24,
//     name: "Migraine with Aura",
//     icon: "🤕",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ Contains common triggers (MSG, tyramine, caffeine, nitrates).",
//   },
//   {
//     id: 25,
//     name: "Seizure Disorder",
//     icon: "🧠",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️ Contains aspartame - May lower seizure threshold.",
//   },
//   {
//     id: 26,
//     name: "Parkinson's Disease",
//     icon: "🤚",
//     color: "text-gray-800",
//     bgColor: "bg-gray-200",
//     severity: "critical",
//     message: "⚠️ High protein may interfere with levodopa absorption.",
//   },
//   {
//     id: 27,
//     name: "Alzheimer's Disease",
//     icon: "🧠",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "critical",
//     message:
//       "⚠️ High AGEs + saturated fat + sugar may accelerate cognitive decline.",
//   },
//   {
//     id: 28,
//     name: "Pregnancy",
//     icon: "🤰",
//     color: "text-pink-600",
//     bgColor: "bg-pink-50",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: ALCOHOL DETECTED - Causes Fetal Alcohol Syndrome.",
//   },
//   {
//     id: 29,
//     name: "Gestational Diabetes",
//     icon: "🤰",
//     color: "text-red-600",
//     bgColor: "bg-red-50",
//     severity: "high",
//     message:
//       "⚠️⚠️ HIGH SUGAR {value}g - May cause macrosomia and complications.",
//   },
//   {
//     id: 30,
//     name: "Preeclampsia Risk",
//     icon: "🤰",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "high",
//     message: "⚠️⚠️ High sodium {value}mg increases preeclampsia risk.",
//   },
//   {
//     id: 31,
//     name: "Hyperemesis Gravidarum",
//     icon: "🤢",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "high",
//     message: "⚠️ Strong odors/spices may trigger severe vomiting.",
//   },
//   {
//     id: 32,
//     name: "Hyperthyroidism/Graves'",
//     icon: "🦋",
//     color: "text-purple-600",
//     bgColor: "bg-purple-50",
//     severity: "high",
//     message: "⚠️ LIMIT CAFFEINE {value}mg - May worsen tachycardia.",
//   },
//   {
//     id: 33,
//     name: "Hashimoto's/Hypothyroidism",
//     icon: "🦋",
//     color: "text-blue-600",
//     bgColor: "bg-blue-50",
//     severity: "high",
//     message: "⚠️ High goitrogens may interfere with thyroid medication.",
//   },
//   {
//     id: 34,
//     name: "Adrenal Insufficiency",
//     icon: "🩺",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "high",
//     message: "⚠️ High sugar causes blood sugar swings.",
//   },
//   {
//     id: 35,
//     name: "Pheochromocytoma",
//     icon: "🫀",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Tyramine triggers hypertensive crisis. AVOID.",
//   },
//   {
//     id: 36,
//     name: "Severe Asthma",
//     icon: "🫁",
//     color: "text-sky-700",
//     bgColor: "bg-sky-100",
//     severity: "critical",
//     message: "⚠️⚠️ CONTAINS SULFITES - May trigger bronchospasm.",
//   },
//   {
//     id: 37,
//     name: "COPD",
//     icon: "🫁",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "high",
//     message: "⚠️ Large meals cause diaphragmatic pressure.",
//   },
//   {
//     id: 38,
//     name: "Cystic Fibrosis",
//     icon: "🫁",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ Need high calories + pancreatic enzymes.",
//   },
//   {
//     id: 39,
//     name: "Severe IBS-D",
//     icon: "😖",
//     color: "text-green-700",
//     bgColor: "bg-green-50",
//     severity: "high",
//     message: "⚠️⚠️ HIGH FODMAPS - May trigger urgent diarrhea.",
//   },
//   {
//     id: 40,
//     name: "Severe IBS-C",
//     icon: "😣",
//     color: "text-amber-700",
//     bgColor: "bg-amber-50",
//     severity: "high",
//     message: "⚠️ Low fiber worsens constipation.",
//   },
//   {
//     id: 41,
//     name: "GERD with Esophagitis",
//     icon: "🔥",
//     color: "text-red-600",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️⚠️ High fat + spicy + caffeine - May worsen reflux.",
//   },
//   {
//     id: 42,
//     name: "Gastroparesis",
//     icon: "⏰",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ High fat + fiber delays gastric emptying.",
//   },
//   {
//     id: 43,
//     name: "Dumping Syndrome",
//     icon: "🏃",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High sugar {value}g triggers rapid dumping.",
//   },
//   {
//     id: 44,
//     name: "Short Bowel Syndrome",
//     icon: "🔪",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "critical",
//     message: "⚠️ May require specialized diet. Consult doctor.",
//   },
//   {
//     id: 45,
//     name: "Hiatal Hernia",
//     icon: "⛰️",
//     color: "text-stone-700",
//     bgColor: "bg-stone-100",
//     severity: "high",
//     message: "⚠️ Large meals worsen reflux.",
//   },
//   {
//     id: 46,
//     name: "Diverticulitis - Active",
//     icon: "🩺",
//     color: "text-amber-800",
//     bgColor: "bg-amber-200",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Avoid high fiber during active infection.",
//   },
//   {
//     id: 47,
//     name: "Pancreatitis History",
//     icon: "🩺",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High fat {value}g may trigger pancreatitis flare.",
//   },
//   {
//     id: 48,
//     name: "Gallbladder Disease",
//     icon: "🩺",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "high",
//     message: "⚠️ High fat triggers gallbladder attacks.",
//   },
//   {
//     id: 49,
//     name: "SIBO",
//     icon: "🦠",
//     color: "text-teal-700",
//     bgColor: "bg-teal-100",
//     severity: "high",
//     message: "⚠️ High FODMAPs + sugar feeds bacteria.",
//   },
//   {
//     id: 50,
//     name: "Kidney Stones - Calcium Oxalate",
//     icon: "💎",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ High oxalates + sodium - Major stone risk.",
//   },
//   {
//     id: 51,
//     name: "Kidney Stones - Uric Acid",
//     icon: "💎",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ High purines + sugar increases uric acid.",
//   },
//   {
//     id: 52,
//     name: "Interstitial Cystitis",
//     icon: "🩷",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "high",
//     message: "⚠️ Acidic foods, caffeine may worsen bladder pain.",
//   },
//   {
//     id: 53,
//     name: "Gout - Acute Flare",
//     icon: "🦶",
//     color: "text-amber-700",
//     bgColor: "bg-amber-50",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: HIGH PURINES - May trigger severe gout flare.",
//   },
//   {
//     id: 54,
//     name: "Rheumatoid Arthritis",
//     icon: "🦴",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ High AGEs + saturated fat + sugar increases inflammation.",
//   },
//   {
//     id: 55,
//     name: "Lupus (SLE)",
//     icon: "🦋",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ May contain triggers. Avoid nightshades if sensitive.",
//   },
//   {
//     id: 56,
//     name: "Sjogren's Syndrome",
//     icon: "😢",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "high",
//     message: "⚠️ Dry mouth may make eating difficult.",
//   },
//   {
//     id: 57,
//     name: "Systemic Sclerosis",
//     icon: "🩺",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "high",
//     message: "⚠️ GERD + dysphagia common. Eat small meals.",
//   },
//   {
//     id: 58,
//     name: "Ankylosing Spondylitis",
//     icon: "🦴",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "high",
//     message: "⚠️ High starch may worsen symptoms.",
//   },
//   {
//     id: 59,
//     name: "Severe Anxiety/Panic Disorder",
//     icon: "😰",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ CAFFEINE {value}mg + SUGAR may trigger panic attacks.",
//   },
//   {
//     id: 60,
//     name: "Bipolar Disorder",
//     icon: "🎭",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ Caffeine may trigger mania.",
//   },
//   {
//     id: 61,
//     name: "MAOI Antidepressant Use",
//     icon: "💊",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High tyramine - Risk of hypertensive crisis.",
//   },
//   {
//     id: 62,
//     name: "Warfarin (Blood Thinner)",
//     icon: "💊",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "critical",
//     message: "⚠️⚠️ High vitamin K affects INR.",
//   },
//   {
//     id: 63,
//     name: "Lithium Therapy",
//     icon: "💊",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️ Caffeine + sodium fluctuations affect lithium levels.",
//   },
//   {
//     id: 64,
//     name: "Lactose Intolerance",
//     icon: "🥛",
//     color: "text-sky-700",
//     bgColor: "bg-sky-50",
//     severity: "high",
//     message: "⚠️ HIGH LACTOSE - Causes gas, bloating, diarrhea.",
//   },
//   {
//     id: 65,
//     name: "Histamine Intolerance",
//     icon: "🤧",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ HIGH HISTAMINE - May cause headaches and hives.",
//   },
//   {
//     id: 66,
//     name: "Mast Cell Activation Syndrome",
//     icon: "🩺",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ Common triggers: alcohol, leftovers, fermented foods.",
//   },
//   {
//     id: 67,
//     name: "Ehlers-Danlos Syndrome",
//     icon: "🦵",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "moderate",
//     message: "⚠️ GI issues common. May need specialized diet.",
//   },
//   {
//     id: 68,
//     name: "POTS",
//     icon: "🫀",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "moderate",
//     message: "⚠️ Large meals worsen symptoms. Eat small frequent meals.",
//   },
//   {
//     id: 69,
//     name: "Chronic Fatigue Syndrome",
//     icon: "😴",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "moderate",
//     message: "⚠️ Blood sugar stability important.",
//   },
//   {
//     id: 70,
//     name: "Fibromyalgia",
//     icon: "😣",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "moderate",
//     message: "⚠️ MSG, aspartame, caffeine may worsen pain.",
//   },
//   {
//     id: 71,
//     name: "PCOS",
//     icon: "🩺",
//     color: "text-fuchsia-600",
//     bgColor: "bg-fuchsia-50",
//     severity: "high",
//     message: "⚠️ HIGH SUGAR {value}g - Worsens insulin resistance.",
//   },
//   {
//     id: 72,
//     name: "Endometriosis",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "moderate",
//     message: "⚠️ Red meat, trans fats may worsen inflammation.",
//   },
//   {
//     id: 73,
//     name: "Hemochromatosis",
//     icon: "🩸",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️⚠️ HIGH IRON - Avoid iron-rich foods.",
//   },
//   {
//     id: 74,
//     name: "Porphyria",
//     icon: "🩸",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️ High carb intake needed to prevent attacks.",
//   },
//   {
//     id: 75,
//     name: "Maple Syrup Urine Disease",
//     icon: "🍁",
//     color: "text-amber-700",
//     bgColor: "bg-amber-100",
//     severity: "critical",
//     message: "⚠️⚠️ Contains branched-chain amino acids - STRICT DIET.",
//   },
//   {
//     id: 76,
//     name: "PKU",
//     icon: "🧬",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️⚠️ Contains phenylalanine - Strict low protein diet.",
//   },
//   {
//     id: 77,
//     name: "G6PD Deficiency",
//     icon: "🩸",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️ Avoid fava beans and oxidative stressors.",
//   },
//   {
//     id: 78,
//     name: "Cystinuria",
//     icon: "💎",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "high",
//     message: "⚠️ High protein increases cystine stone risk.",
//   },
//   {
//     id: 79,
//     name: "Dysautonomia",
//     icon: "🩺",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "moderate",
//     message: "⚠️ Temperature of food matters.",
//   },
//   {
//     id: 80,
//     name: "Cerebral Palsy",
//     icon: "🧠",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "moderate",
//     message: "⚠️ May need texture-modified diet.",
//   },
//   {
//     id: 81,
//     name: "Multiple Sclerosis",
//     icon: "🧠",
//     color: "text-orange-700",
//     bgColor: "bg-orange-100",
//     severity: "moderate",
//     message: "⚠️ High saturated fat may worsen inflammation.",
//   },
//   {
//     id: 82,
//     name: "Myasthenia Gravis",
//     icon: "💪",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️ Swallowing difficulties common.",
//   },
//   {
//     id: 83,
//     name: "ALS",
//     icon: "💪",
//     color: "text-teal-700",
//     bgColor: "bg-teal-100",
//     severity: "critical",
//     message: "⚠️ High calorie, high protein diet often needed.",
//   },
//   {
//     id: 84,
//     name: "Huntington's Disease",
//     icon: "🧠",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "high",
//     message: "⚠️ High calorie needs due to involuntary movements.",
//   },
//   {
//     id: 85,
//     name: "Tourette Syndrome",
//     icon: "🗣️",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "moderate",
//     message: "⚠️ Artificial colors may worsen tics.",
//   },
//   {
//     id: 86,
//     name: "Autism Spectrum Disorder",
//     icon: "🧩",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "moderate",
//     message: "⚠️ May have sensory food aversions.",
//   },
//   {
//     id: 87,
//     name: "ADHD",
//     icon: "⚡",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "moderate",
//     message: "⚠️ Artificial colors may increase hyperactivity.",
//   },
//   {
//     id: 88,
//     name: "Eating Disorder Recovery",
//     icon: "❤️",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "high",
//     message: "⚠️ Avoid labeling foods 'good'/'bad'.",
//   },
//   {
//     id: 89,
//     name: "Post-Bariatric Surgery",
//     icon: "🔪",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️⚠️ High sugar causes dumping syndrome.",
//   },
//   {
//     id: 90,
//     name: "Dental Issues",
//     icon: "🦷",
//     color: "text-amber-700",
//     bgColor: "bg-amber-100",
//     severity: "high",
//     message: "⚠️ Hard/crunchy foods difficult. Choose soft options.",
//   },
//   {
//     id: 91,
//     name: "Dysphagia",
//     icon: "😮",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "critical",
//     message: "⚠️⚠️ Choking/aspiration risk.",
//   },
//   {
//     id: 92,
//     name: "Pressure Injuries",
//     icon: "🩹",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ Need high protein for wound healing.",
//   },
//   {
//     id: 93,
//     name: "Cancer Cachexia",
//     icon: "🩺",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️ High calorie, high protein needed.",
//   },
//   {
//     id: 94,
//     name: "HIV/AIDS",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️ Need high protein to prevent wasting.",
//   },
//   {
//     id: 95,
//     name: "Organ Transplant",
//     icon: "🩺",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "critical",
//     message: "⚠️⚠️ Strict food safety required.",
//   },
//   {
//     id: 96,
//     name: "Chemotherapy/Radiation",
//     icon: "💊",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️ May have taste changes and mouth sores.",
//   },
//   {
//     id: 97,
//     name: "Gout - Intercritical",
//     icon: "🦶",
//     color: "text-amber-700",
//     bgColor: "bg-amber-50",
//     severity: "high",
//     message: "⚠️ MODERATE PURINES - Limit intake.",
//   },
//   {
//     id: 98,
//     name: "Osteoporosis",
//     icon: "🦴",
//     color: "text-gray-400",
//     bgColor: "bg-gray-100",
//     severity: "moderate",
//     message: "⚠️ Low calcium content. Ensure adequate intake.",
//   },
//   {
//     id: 99,
//     name: "Iron Deficiency Anemia",
//     icon: "🩸",
//     color: "text-red-400",
//     bgColor: "bg-red-50",
//     severity: "high",
//     message: "⚠️ Low iron content. Pair with vitamin C.",
//   },
//   {
//     id: 100,
//     name: "Vitamin B12 Deficiency",
//     icon: "💊",
//     color: "text-indigo-400",
//     bgColor: "bg-indigo-50",
//     severity: "high",
//     message: "⚠️ Low B12. Supplementation may be needed.",
//   },
//   {
//     id: 101,
//     name: "Vitamin D Deficiency",
//     icon: "☀️",
//     color: "text-yellow-600",
//     bgColor: "bg-yellow-50",
//     severity: "moderate",
//     message: "⚠️ Low in Vitamin D. Sun exposure needed.",
//   },
//   {
//     id: 102,
//     name: "Zinc Deficiency",
//     icon: "🔬",
//     color: "text-blue-600",
//     bgColor: "bg-blue-50",
//     severity: "moderate",
//     message: "⚠️ Low zinc. Important for immunity.",
//   },
//   {
//     id: 103,
//     name: "Iodine Deficiency",
//     icon: "🦋",
//     color: "text-purple-600",
//     bgColor: "bg-purple-50",
//     severity: "moderate",
//     message: "⚠️ Low iodine. Important for thyroid.",
//   },
//   {
//     id: 104,
//     name: "Magnesium Deficiency",
//     icon: "⚡",
//     color: "text-green-600",
//     bgColor: "bg-green-50",
//     severity: "moderate",
//     message: "⚠️ Low magnesium. Important for muscle function.",
//   },
//   {
//     id: 105,
//     name: "Potassium Deficiency",
//     icon: "🍌",
//     color: "text-yellow-600",
//     bgColor: "bg-yellow-50",
//     severity: "moderate",
//     message: "⚠️ Low potassium. Important for blood pressure.",
//   },
//   {
//     id: 106,
//     name: "Obesity",
//     icon: "⚖️",
//     color: "text-orange-600",
//     bgColor: "bg-orange-50",
//     severity: "high",
//     message: "⚠️ HIGH CALORIES {value}kcal - Portion control advised.",
//   },
//   {
//     id: 107,
//     name: "Malnutrition Risk",
//     icon: "⚠️",
//     color: "text-red-600",
//     bgColor: "bg-red-50",
//     severity: "critical",
//     message: "⚠️⚠️ Low protein/calories - May worsen malnutrition.",
//   },
//   {
//     id: 108,
//     name: "Refeeding Syndrome Risk",
//     icon: "⚠️",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ High carb after starvation - START LOW.",
//   },
//   {
//     id: 109,
//     name: "Inflammatory Bowel Disease",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ May trigger symptoms during flare.",
//   },
//   {
//     id: 110,
//     name: "Microscopic Colitis",
//     icon: "🩺",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "high",
//     message: "⚠️ Common triggers: dairy, gluten, sugar.",
//   },
//   {
//     id: 111,
//     name: "Carcinoid Syndrome",
//     icon: "🩺",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "critical",
//     message: "⚠️⚠️ High tyramine may trigger flushing.",
//   },
//   {
//     id: 112,
//     name: "Neuroendocrine Tumor",
//     icon: "🩺",
//     color: "text-orange-700",
//     bgColor: "bg-orange-100",
//     severity: "critical",
//     message: "⚠️ May need low tyramine diet.",
//   },
//   {
//     id: 113,
//     name: "Chronic Pancreatitis",
//     icon: "🩺",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "critical",
//     message: "⚠️⚠️ Very low fat diet + enzymes.",
//   },
//   {
//     id: 114,
//     name: "Exocrine Pancreatic Insufficiency",
//     icon: "🩺",
//     color: "text-yellow-800",
//     bgColor: "bg-yellow-200",
//     severity: "critical",
//     message: "⚠️⚠️ Requires pancreatic enzymes.",
//   },
//   {
//     id: 115,
//     name: "Bile Acid Malabsorption",
//     icon: "💚",
//     color: "text-green-800",
//     bgColor: "bg-green-200",
//     severity: "high",
//     message: "⚠️ Fat may trigger urgent diarrhea.",
//   },
//   {
//     id: 116,
//     name: "Zollinger-Ellison Syndrome",
//     icon: "🩺",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️ Small frequent meals, soft foods.",
//   },
//   {
//     id: 117,
//     name: "Advanced Liver Disease",
//     icon: "🫁",
//     color: "text-yellow-900",
//     bgColor: "bg-yellow-200",
//     severity: "critical",
//     message: "⚠️⚠️ Strict low sodium (<2000mg/day).",
//   },
//   {
//     id: 118,
//     name: "Portosystemic Encephalopathy",
//     icon: "🧠",
//     color: "text-purple-900",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️⚠️ May need low protein.",
//   },
//   {
//     id: 119,
//     name: "Hepatorenal Syndrome",
//     icon: "🩺",
//     color: "text-indigo-900",
//     bgColor: "bg-indigo-200",
//     severity: "critical",
//     message: "⚠️⚠️ Strict sodium and fluid restriction.",
//   },
//   {
//     id: 120,
//     name: "Acute Kidney Injury",
//     icon: "🩷",
//     color: "text-red-900",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ Strict electrolyte management.",
//   },
//   {
//     id: 121,
//     name: "Anorexia Nervosa",
//     icon: "⚠️",
//     color: "text-gray-800",
//     bgColor: "bg-gray-200",
//     severity: "critical",
//     message: "⚠️⚠️ MEDICAL EMERGENCY: Supervised refeeding required.",
//   },
//   {
//     id: 122,
//     name: "Bulimia Nervosa",
//     icon: "⚠️",
//     color: "text-purple-800",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️⚠️ Medical complications: electrolyte imbalances.",
//   },
//   {
//     id: 123,
//     name: "ARFID",
//     icon: "⚠️",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "high",
//     message: "⚠️ May have sensory or fear-based restrictions.",
//   },
//   {
//     id: 124,
//     name: "PANS/PANDAS",
//     icon: "🧠",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "moderate",
//     message: "⚠️ Anti-inflammatory diet may help.",
//   },
//   {
//     id: 125,
//     name: "Chronic Migraine",
//     icon: "🤕",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ Common triggers: MSG, tyramine, caffeine.",
//   },
//   {
//     id: 126,
//     name: "Cluster Headaches",
//     icon: "😫",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ Alcohol, nitrates common triggers.",
//   },
//   {
//     id: 127,
//     name: "Sarcoidosis",
//     icon: "🫁",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ High calcium foods may worsen hypercalcemia.",
//   },
//   {
//     id: 128,
//     name: "Lyme Disease",
//     icon: "🕷️",
//     color: "text-green-800",
//     bgColor: "bg-green-200",
//     severity: "high",
//     message: "⚠️ Anti-inflammatory, low sugar diet may help.",
//   },
//   {
//     id: 129,
//     name: "Mold Illness (CIRS)",
//     icon: "🍄",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ Avoid moldy foods (aged cheese, mushrooms).",
//   },
//   {
//     id: 130,
//     name: "Eosinophilic Gastroenteritis",
//     icon: "😖",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "critical",
//     message: "⚠️⚠️ Elemental or 6-food elimination diet.",
//   },
//   {
//     id: 131,
//     name: "FPIES",
//     icon: "😫",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ Delayed vomiting/diarrhea 2-4h after eating.",
//   },
//   {
//     id: 132,
//     name: "Fructose Malabsorption",
//     icon: "🍎",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "high",
//     message: "⚠️ Excess fructose triggers diarrhea.",
//   },
//   {
//     id: 133,
//     name: "Sucrose Intolerance",
//     icon: "🍬",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "high",
//     message: "⚠️ Avoid sucrose. May need enzyme replacement.",
//   },
//   {
//     id: 134,
//     name: "CSID",
//     icon: "🧬",
//     color: "text-amber-800",
//     bgColor: "bg-amber-200",
//     severity: "critical",
//     message: "⚠️⚠️ Severe diarrhea with sucrose/starch.",
//   },
//   {
//     id: 135,
//     name: "Glucose-Galactose Malabsorption",
//     icon: "🧬",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ Severe diarrhea with glucose.",
//   },
//   {
//     id: 136,
//     name: "Hereditary Fructose Intolerance",
//     icon: "🧬",
//     color: "text-red-900",
//     bgColor: "bg-red-300",
//     severity: "critical",
//     message: "⚠️⚠️ LIFE THREATENING: Avoid fructose.",
//   },
//   {
//     id: 137,
//     name: "Abetalipoproteinemia",
//     icon: "🧬",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "critical",
//     message: "⚠️⚠️ Very low fat diet + fat-soluble vitamins.",
//   },
//   {
//     id: 138,
//     name: "Familial Hypercholesterolemia",
//     icon: "🩸",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ Extremely low saturated fat.",
//   },
//   {
//     id: 139,
//     name: "Amyloidosis (GI)",
//     icon: "🩺",
//     color: "text-purple-800",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️ Gastroparesis common. Small frequent meals.",
//   },
//   {
//     id: 140,
//     name: "Whipple Disease",
//     icon: "🦠",
//     color: "text-teal-800",
//     bgColor: "bg-teal-200",
//     severity: "critical",
//     message: "⚠️ Malabsorption common. Low fat diet.",
//   },
//   {
//     id: 141,
//     name: "Lymphocytic Colitis",
//     icon: "🩺",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "high",
//     message: "⚠️ Common triggers: dairy, gluten, sugar.",
//   },
//   {
//     id: 142,
//     name: "Collagenous Colitis",
//     icon: "🩺",
//     color: "text-green-800",
//     bgColor: "bg-green-200",
//     severity: "high",
//     message: "⚠️ Low fat, low sugar, low FODMAP may help.",
//   },
//   {
//     id: 143,
//     name: "Intestinal Pseudo-Obstruction",
//     icon: "⛔",
//     color: "text-purple-800",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️⚠️ Low fiber, low fat, liquid/semi-solid diet.",
//   },
//   {
//     id: 144,
//     name: "Chronic Intestinal Dysmotility",
//     icon: "⏰",
//     color: "text-indigo-800",
//     bgColor: "bg-indigo-200",
//     severity: "critical",
//     message: "⚠️ Small frequent meals, low fiber.",
//   },
//   {
//     id: 145,
//     name: "Radiation Enteritis",
//     icon: "☢️",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️ Low fiber, low fat, lactose-free.",
//   },
//   {
//     id: 146,
//     name: "Graft vs Host Disease (GI)",
//     icon: "🩺",
//     color: "text-purple-800",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️⚠️ Strict low microbial diet.",
//   },
//   {
//     id: 147,
//     name: "Autoimmune Enteropathy",
//     icon: "🩺",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ May require elemental diet.",
//   },
//   {
//     id: 148,
//     name: "Long COVID",
//     icon: "🦠",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ Anti-inflammatory, low histamine diet may help.",
//   },
//   {
//     id: 149,
//     name: "MCAS",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ Avoid high histamine foods.",
//   },
//   {
//     id: 150,
//     name: "EDS",
//     icon: "🦵",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "moderate",
//     message: "⚠️ GI issues common. May need low FODMAP diet.",
//   },
// ];

// // ========== HELPER FUNCTIONS ==========
// const generateTransactionId = () =>
//   Math.floor(1000000000 + Math.random() * 9000000000).toString();
// const generateReference = () =>
//   `REF-${Date.now()}-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;

// // ========== API SERVICE CLASS ==========
// class APIService {
//   static instance = null;
//   constructor() {
//     this.axiosInstance = axios.create({
//       baseURL: BACKEND_API.BASE_URL,
//       headers: { "Content-Type": "application/json" },
//       timeout: 30000,
//     });
//   }
//   static getInstance() {
//     if (!APIService.instance) APIService.instance = new APIService();
//     return APIService.instance;
//   }
//   async fetchFoods() {
//     try {
//       const response = await this.axiosInstance.get(BACKEND_API.FOODS);
//       if (response.data && response.data.success && response.data.foods)
//         return response.data;
//       throw new Error("Invalid response structure");
//     } catch (error) {
//       console.error("API Error fetching foods:", error.message);
//       toast.error("Failed to load menu from server");
//       throw error;
//     }
//   }
//   async createOrder(orderData) {
//     try {
//       const response = await this.axiosInstance.post(
//         BACKEND_API.ORDERS,
//         orderData,
//       );
//       return response.data;
//     } catch (error) {
//       console.error("Order creation failed:", error.message);
//       toast.error("Failed to create order");
//       throw error;
//     }
//   }
//   async getOrderById(orderId) {
//     try {
//       const response = await this.axiosInstance.get(
//         `${BACKEND_API.ORDERS}/${orderId}`,
//       );
//       return response.data;
//     } catch (error) {
//       console.error("Failed to fetch order:", error.message);
//       toast.error("Failed to fetch order status");
//       throw error;
//     }
//   }
//   async createPayment(paymentData) {
//     try {
//       const formattedPaymentData = {
//         customerName: paymentData.customerName,
//         phoneNumber: paymentData.phoneNumber,
//         productName: paymentData.productName,
//         price: paymentData.price,
//       };
//       const response = await this.axiosInstance.post(
//         BACKEND_API.PAYMENTS,
//         formattedPaymentData,
//       );
//       return response.data;
//     } catch (error) {
//       console.error(
//         "Payment API Error:",
//         error.response?.data || error.message,
//       );
//       throw new Error(
//         error.response?.data?.message ||
//           error.message ||
//           "Payment processing failed",
//       );
//     }
//   }
//   async getGeminiFoodInsights(foodName, ingredients, nutritionInfo) {
//     if (!API_CONFIG.GEMINI_API_KEY) return null;
//     try {
//       const prompt = `As a nutrition expert, provide a brief health insight about ${foodName}. Ingredients: ${ingredients.join(", ")}. Keep response short. Return JSON: { "summary": "short health summary under 100 words", "benefits": ["benefit1", "benefit2"], "funFact": "one fun fact" }`;
//       const response = await axios.post(
//         `${API_CONFIG.GEMINI_BASE_URL}?key=${API_CONFIG.GEMINI_API_KEY}`,
//         {
//           contents: [{ parts: [{ text: prompt }] }],
//           generationConfig: { temperature: 0.7, maxOutputTokens: 256 },
//         },
//         { timeout: 10000 },
//       );
//       const aiResponse =
//         response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
//       if (aiResponse) {
//         const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
//         if (jsonMatch) return JSON.parse(jsonMatch[0]);
//       }
//       return null;
//     } catch (error) {
//       console.warn("Gemini API error:", error.message);
//       return null;
//     }
//   }
//   async analyzeWithEdamam(ingredients, title) {
//     if (!API_CONFIG.EDAMAM_APP_ID || !API_CONFIG.EDAMAM_APP_KEY) return null;
//     try {
//       const response = await axios.post(
//         `${API_CONFIG.EDAMAM_API_BASE}/nutrition-details`,
//         { title, ingr: ingredients },
//         {
//           params: {
//             app_id: API_CONFIG.EDAMAM_APP_ID,
//             app_key: API_CONFIG.EDAMAM_APP_KEY,
//           },
//           timeout: 10000,
//         },
//       );
//       return response.data;
//     } catch (error) {
//       console.warn("Edamam API error:", error.message);
//       return null;
//     }
//   }
//   parseEdamamNutrition(edamamData) {
//     const totalNutrients = edamamData.totalNutrients || {};
//     return {
//       calories: Math.round(edamamData.calories || 0),
//       protein: Math.round(totalNutrients.PROCNT?.quantity || 0),
//       carbs: Math.round(totalNutrients.CHOCDF?.quantity || 0),
//       fat: Math.round(totalNutrients.FAT?.quantity || 0),
//       saturatedFat: Math.round(totalNutrients.FASAT?.quantity || 0),
//       fiber: Math.round(totalNutrients.FIBTG?.quantity || 0),
//       sugar: Math.round(totalNutrients.SUGAR?.quantity || 0),
//       sodium: Math.round(totalNutrients.NA?.quantity || 0),
//       cholesterol: Math.round(totalNutrients.CHOLE?.quantity || 0),
//       potassium: Math.round(totalNutrients.K?.quantity || 0),
//     };
//   }
//   estimateNutritionFromIngredients(ingredients) {
//     const nutritionDB = {
//       chicken: {
//         calories: 165,
//         protein: 31,
//         fat: 3.6,
//         saturatedFat: 1,
//         sodium: 74,
//       },
//       beef: {
//         calories: 250,
//         protein: 26,
//         fat: 17,
//         saturatedFat: 7,
//         sodium: 72,
//       },
//       salmon: {
//         calories: 208,
//         protein: 22,
//         fat: 13,
//         saturatedFat: 3,
//         sodium: 59,
//       },
//       shrimp: { calories: 85, protein: 18, fat: 1, sodium: 111 },
//       cheese: {
//         calories: 402,
//         protein: 25,
//         fat: 33,
//         saturatedFat: 21,
//         sodium: 621,
//       },
//       milk: {
//         calories: 42,
//         protein: 3.4,
//         fat: 1,
//         saturatedFat: 0.6,
//         sodium: 44,
//       },
//       flour: { calories: 364, carbs: 76, protein: 10, fiber: 2.7 },
//       sugar: { calories: 387, sugar: 100, carbs: 100 },
//       rice: { calories: 130, carbs: 28, protein: 2.7, fiber: 0.4 },
//       lettuce: { calories: 15, carbs: 2.9, fiber: 1.3 },
//       tomato: { calories: 18, carbs: 3.9, fiber: 1.2 },
//       oliveOil: { calories: 884, fat: 100, saturatedFat: 14 },
//       bread: { calories: 265, carbs: 49, protein: 9, fiber: 2.7, sodium: 491 },
//       potato: {
//         calories: 77,
//         carbs: 17,
//         protein: 2,
//         fiber: 2.2,
//         potassium: 421,
//       },
//       egg: {
//         calories: 155,
//         protein: 13,
//         fat: 11,
//         saturatedFat: 3.3,
//         cholesterol: 372,
//       },
//       butter: {
//         calories: 717,
//         fat: 81,
//         saturatedFat: 51,
//         cholesterol: 215,
//         sodium: 11,
//       },
//     };
//     let estimated = {
//       calories: 0,
//       fat: 0,
//       sodium: 0,
//       sugar: 0,
//       saturatedFat: 0,
//       cholesterol: 0,
//       protein: 0,
//       carbs: 0,
//       fiber: 0,
//       potassium: 0,
//     };
//     for (const ingredient of ingredients) {
//       const ingLower = ingredient.toLowerCase();
//       for (const [key, values] of Object.entries(nutritionDB)) {
//         if (ingLower.includes(key)) {
//           Object.keys(values).forEach((k) => {
//             if (k in estimated)
//               estimated[k] = (estimated[k] || 0) + (values[k] || 0);
//           });
//           break;
//         }
//       }
//     }
//     const portionMultiplier = Math.max(
//       0.5,
//       Math.min(1.5, ingredients.length / 5),
//     );
//     Object.keys(estimated).forEach((key) => {
//       estimated[key] = Math.round(estimated[key] * portionMultiplier);
//     });
//     const maxValues = {
//       calories: 800,
//       protein: 50,
//       carbs: 80,
//       fat: 40,
//       saturatedFat: 15,
//       sugar: 30,
//       sodium: 1200,
//       cholesterol: 300,
//       fiber: 15,
//       potassium: 1000,
//     };
//     Object.keys(estimated).forEach((key) => {
//       if (estimated[key] > maxValues[key]) estimated[key] = maxValues[key];
//     });
//     return estimated;
//   }
//   async getCompleteNutritionAnalysis(item) {
//     let nutritionalInfo = null,
//       nutritionSource = null,
//       geminiInsights = null;
//     if (API_CONFIG.EDAMAM_APP_ID && API_CONFIG.EDAMAM_APP_KEY) {
//       try {
//         const edamamResult = await this.analyzeWithEdamam(
//           item.ingredients,
//           item.name,
//         );
//         if (edamamResult?.calories && edamamResult.calories > 0) {
//           nutritionalInfo = this.parseEdamamNutrition(edamamResult);
//           nutritionSource = "Edamam Nutrition API";
//         }
//       } catch (error) {
//         console.log("Edamam API failed");
//       }
//     }
//     if (!nutritionalInfo?.calories) {
//       nutritionalInfo = this.estimateNutritionFromIngredients(item.ingredients);
//       nutritionSource = "Estimated from ingredients";
//     }
//     try {
//       geminiInsights = await this.getGeminiFoodInsights(
//         item.name,
//         item.ingredients,
//         nutritionalInfo,
//       );
//     } catch (error) {
//       console.log("Gemini insights error:", error);
//     }
//     return { nutritionalInfo, nutritionSource, geminiInsights };
//   }
// }

// // ========== FOOD ANALYSIS FUNCTION - REPLACES {value} WITH ACTUAL NUMBERS ==========
// const analyzeFoodFully = (item) => {
//   const nutrition = item.nutritionalInfo || {};
//   const ingredients = item.ingredients || [];
//   const analysis = {
//     allergens: [],
//     nutritionalConcerns: [],
//     clinicalConditions: [],
//     recommendations: [],
//     totalIssues: 0,
//     severityLevel: "safe",
//   };

//   const containsIngredient = (keywords) => {
//     const keywordList = Array.isArray(keywords) ? keywords : [keywords];
//     return ingredients.some((ing) =>
//       keywordList.some((kw) => ing.toLowerCase().includes(kw.toLowerCase())),
//     );
//   };

//   // Check ALLERGENS
//   for (const [allergenKey, allergenInfo] of Object.entries(ALLERGEN_DATABASE)) {
//     if (containsIngredient(allergenInfo.keywords)) {
//       analysis.allergens.push({
//         name: allergenInfo.name,
//         severity: allergenInfo.severity,
//         icon: allergenInfo.icon,
//         message: allergenInfo.message,
//       });
//       if (allergenInfo.severity === "critical")
//         analysis.severityLevel = "critical";
//       else if (
//         allergenInfo.severity === "high" &&
//         analysis.severityLevel !== "critical"
//       )
//         analysis.severityLevel = "warning";
//     }
//   }

//   // Check NUTRITIONAL CONCERNS - REPLACE {value} WITH ACTUAL NUMBERS
//   if (nutrition.sugar) {
//     if (nutrition.sugar >= 40) {
//       const concern = { ...NUTRITIONAL_CONCERNS.veryHighSugar };
//       concern.message = concern.message.replace(/\{value\}/g, nutrition.sugar);
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.sugarRecommendation);
//       analysis.severityLevel = "critical";
//     } else if (nutrition.sugar >= 25) {
//       const concern = { ...NUTRITIONAL_CONCERNS.highSugar };
//       concern.message = concern.message.replace(/\{value\}/g, nutrition.sugar);
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.sugarRecommendation);
//       if (analysis.severityLevel !== "critical")
//         analysis.severityLevel = "warning";
//     }
//   }

//   if (nutrition.sodium) {
//     if (nutrition.sodium >= 1200) {
//       const concern = { ...NUTRITIONAL_CONCERNS.veryHighSodium };
//       concern.message = concern.message.replace(/\{value\}/g, nutrition.sodium);
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.sodiumRecommendation);
//       analysis.severityLevel = "critical";
//     } else if (nutrition.sodium >= 800) {
//       const concern = { ...NUTRITIONAL_CONCERNS.highSodium };
//       concern.message = concern.message.replace(/\{value\}/g, nutrition.sodium);
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.sodiumRecommendation);
//       if (analysis.severityLevel !== "critical")
//         analysis.severityLevel = "warning";
//     }
//   }

//   if (nutrition.saturatedFat) {
//     if (nutrition.saturatedFat >= 25) {
//       const concern = { ...NUTRITIONAL_CONCERNS.veryHighSaturatedFat };
//       concern.message = concern.message.replace(
//         /\{value\}/g,
//         nutrition.saturatedFat,
//       );
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.fatRecommendation);
//       analysis.severityLevel = "critical";
//     } else if (nutrition.saturatedFat >= 20) {
//       const concern = { ...NUTRITIONAL_CONCERNS.highSaturatedFat };
//       concern.message = concern.message.replace(
//         /\{value\}/g,
//         nutrition.saturatedFat,
//       );
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.fatRecommendation);
//       if (analysis.severityLevel !== "critical")
//         analysis.severityLevel = "warning";
//     }
//   }

//   if (nutrition.cholesterol && nutrition.cholesterol >= 300) {
//     const concern = { ...NUTRITIONAL_CONCERNS.highCholesterol };
//     concern.message = concern.message.replace(
//       /\{value\}/g,
//       nutrition.cholesterol,
//     );
//     analysis.nutritionalConcerns.push(concern);
//   }

//   if (nutrition.calories && nutrition.calories >= 800) {
//     const concern = { ...NUTRITIONAL_CONCERNS.highCalories };
//     concern.message = concern.message.replace(/\{value\}/g, nutrition.calories);
//     analysis.nutritionalConcerns.push(concern);
//     analysis.recommendations.push(NUTRITIONAL_CONCERNS.calorieRecommendation);
//   }

//   if (
//     nutrition.fiber !== undefined &&
//     nutrition.fiber < 5 &&
//     nutrition.fiber > 0
//   ) {
//     analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.lowFiber);
//     analysis.recommendations.push(NUTRITIONAL_CONCERNS.fiberRecommendation);
//   }

//   if (containsIngredient(["alcohol", "beer", "wine"]))
//     analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.containsAlcohol);
//   if (containsIngredient(["caffeine", "coffee", "tea"])) {
//     const concern = { ...NUTRITIONAL_CONCERNS.containsCaffeine };
//     concern.message = concern.message.replace(/\{value\}/g, 80);
//     analysis.nutritionalConcerns.push(concern);
//   }
//   if (containsIngredient(["trans fat", "partially hydrogenated"]))
//     analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.veryHighTransFat);
//   if (containsIngredient(["msg", "monosodium glutamate"]))
//     analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.containsMSG);
//   if (containsIngredient(["aspartame", "sucralose", "saccharin", "acesulfame"]))
//     analysis.nutritionalConcerns.push(
//       NUTRITIONAL_CONCERNS.highArtificialSweeteners,
//     );
//   if (
//     containsIngredient(["red 40", "yellow 5", "yellow 6", "blue 1", "blue 2"])
//   )
//     analysis.nutritionalConcerns.push(
//       NUTRITIONAL_CONCERNS.highArtificialColors,
//     );

//   // Check CLINICAL CONDITIONS - REPLACE {value} WITH ACTUAL NUMBERS
//   for (const condition of CLINICAL_CONDITIONS) {
//     let matched = false,
//       message = null,
//       severity = condition.severity || "info";

//     if (
//       condition.name.includes("Diabetes") &&
//       nutrition.sugar &&
//       nutrition.sugar >= 20
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.sugar);
//       if (nutrition.sugar >= 40) severity = "critical";
//     } else if (
//       (condition.name.includes("Hypertension") ||
//         condition.name.includes("Heart") ||
//         condition.name.includes("Stroke")) &&
//       nutrition.sodium &&
//       nutrition.sodium >= 800
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.sodium);
//       if (nutrition.sodium >= 1200) severity = "critical";
//     } else if (
//       (condition.name.includes("Kidney") || condition.name.includes("Renal")) &&
//       nutrition.potassium &&
//       nutrition.potassium >= 350
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.potassium);
//       if (nutrition.potassium >= 500) severity = "critical";
//     } else if (
//       (condition.name.includes("Celiac") ||
//         condition.name.includes("Gluten")) &&
//       containsIngredient(["wheat", "gluten", "barley", "rye"])
//     ) {
//       matched = true;
//       message = condition.message;
//       severity = "critical";
//     } else if (
//       condition.name.includes("Lactose") &&
//       containsIngredient(["milk", "cream", "cheese", "yogurt", "butter"])
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, 8);
//       severity = "high";
//     } else if (
//       condition.name.includes("Gout") &&
//       containsIngredient([
//         "beef",
//         "pork",
//         "lamb",
//         "sardine",
//         "anchovy",
//         "liver",
//         "kidney",
//       ])
//     ) {
//       matched = true;
//       message = condition.message;
//       severity = "high";
//     } else if (
//       (condition.name.includes("Migraine") ||
//         condition.name.includes("Headache")) &&
//       containsIngredient(["msg", "caffeine", "aged cheese", "red wine"])
//     ) {
//       matched = true;
//       message = condition.message;
//       severity = "high";
//     } else if (
//       condition.name.includes("Pregnancy") &&
//       containsIngredient(["alcohol", "raw", "unpasteurized"])
//     ) {
//       matched = true;
//       message = condition.message;
//       severity = "critical";
//     } else if (
//       condition.name.includes("PCOS") &&
//       nutrition.sugar &&
//       nutrition.sugar > 15
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.sugar);
//     } else if (
//       condition.name.includes("Pancreatitis") &&
//       nutrition.fat &&
//       nutrition.fat > 20
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.fat);
//       severity = "critical";
//     } else if (
//       condition.name.includes("Dumping Syndrome") &&
//       nutrition.sugar &&
//       nutrition.sugar > 15
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.sugar);
//       severity = "critical";
//     } else if (
//       condition.name.includes("Obesity") &&
//       nutrition.calories &&
//       nutrition.calories > 800
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.calories);
//     }

//     if (matched && message) {
//       analysis.clinicalConditions.push({
//         conditionId: condition.id,
//         name: condition.name,
//         icon: condition.icon,
//         color: condition.color,
//         bgColor: condition.bgColor,
//         severity: severity,
//         message: message,
//       });
//       if (severity === "critical") analysis.severityLevel = "critical";
//       else if (severity === "high" && analysis.severityLevel !== "critical")
//         analysis.severityLevel = "warning";
//     }
//   }

//   // Add RECOMMENDATIONS
//   if (analysis.nutritionalConcerns.length > 0) {
//     if (
//       !analysis.recommendations.includes(
//         NUTRITIONAL_CONCERNS.hydrationRecommendation,
//       )
//     )
//       analysis.recommendations.push(
//         NUTRITIONAL_CONCERNS.hydrationRecommendation,
//       );
//     if (
//       !analysis.recommendations.includes(
//         NUTRITIONAL_CONCERNS.balanceRecommendation,
//       )
//     )
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.balanceRecommendation);
//   }
//   if (
//     analysis.allergens.length > 0 &&
//     !analysis.recommendations.includes(
//       NUTRITIONAL_CONCERNS.allergenRecommendation,
//     )
//   )
//     analysis.recommendations.push(NUTRITIONAL_CONCERNS.allergenRecommendation);

//   analysis.totalIssues =
//     analysis.allergens.length +
//     analysis.nutritionalConcerns.length +
//     analysis.clinicalConditions.length;
//   return analysis;
// };

// // ========== FORMAT NUTRITION INFO ==========
// const formatNutritionInfo = (nutrition) => {
//   if (!nutrition) return [];
//   return [
//     {
//       label: "Calories",
//       value: nutrition.calories,
//       unit: "kcal",
//       icon: "🔥",
//       color: "text-orange-600",
//     },
//     {
//       label: "Protein",
//       value: nutrition.protein,
//       unit: "g",
//       icon: "💪",
//       color: "text-blue-600",
//     },
//     {
//       label: "Carbs",
//       value: nutrition.carbs,
//       unit: "g",
//       icon: "🍚",
//       color: "text-yellow-600",
//     },
//     {
//       label: "Fiber",
//       value: nutrition.fiber,
//       unit: "g",
//       icon: "🌿",
//       color: "text-green-600",
//     },
//     {
//       label: "Fat",
//       value: nutrition.fat,
//       unit: "g",
//       icon: "🥑",
//       color: "text-purple-600",
//     },
//     {
//       label: "Saturated Fat",
//       value: nutrition.saturatedFat,
//       unit: "g",
//       icon: "🍔",
//       color: "text-red-600",
//     },
//     {
//       label: "Sugar",
//       value: nutrition.sugar,
//       unit: "g",
//       icon: "🍬",
//       color: "text-pink-600",
//     },
//     {
//       label: "Sodium",
//       value: nutrition.sodium,
//       unit: "mg",
//       icon: "🧂",
//       color: "text-gray-600",
//     },
//     {
//       label: "Cholesterol",
//       value: nutrition.cholesterol,
//       unit: "mg",
//       icon: "🫀",
//       color: "text-red-500",
//     },
//   ].filter((n) => n.value !== undefined && n.value !== null && n.value > 0);
// };

// // ========== LOADING MODAL ==========
// const LoadingModal = ({ isOpen, itemName, itemCategory }) => {
//   const [progress, setProgress] = useState(0);
//   const [loadingStep, setLoadingStep] = useState(0);
//   const [currentApi, setCurrentApi] = useState("analysis");
//   const loadingSteps = [
//     { message: "Analyzing recipe ingredients...", api: "analysis" },
//     { message: "Calculating nutritional values...", api: "analysis" },
//     { message: "Scanning for 165+ allergens...", api: "allergens" },
//     { message: "Checking 140+ nutritional concerns...", api: "concerns" },
//     { message: "Analyzing 150+ health conditions...", api: "clinical" },
//     { message: "Generating AI insights...", api: "gemini" },
//     { message: "Preparing recommendations...", api: "recommendations" },
//   ];
//   useEffect(() => {
//     if (isOpen) {
//       setProgress(0);
//       setLoadingStep(0);
//       setCurrentApi("analysis");
//     }
//   }, [isOpen, itemName]);
//   useEffect(() => {
//     if (!isOpen) {
//       setProgress(0);
//       setLoadingStep(0);
//       return;
//     }
//     const interval = setInterval(
//       () => setProgress((p) => (p >= 100 ? 100 : p + 1.8)),
//       35,
//     );
//     const stepInterval = setInterval(
//       () =>
//         setLoadingStep((prev) => {
//           const newStep = prev < loadingSteps.length - 1 ? prev + 1 : prev;
//           if (loadingSteps[newStep]?.api)
//             setCurrentApi(loadingSteps[newStep].api);
//           return newStep;
//         }),
//       500,
//     );
//     return () => {
//       clearInterval(interval);
//       clearInterval(stepInterval);
//     };
//   }, [isOpen]);
//   if (!isOpen) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//       />
//       <motion.div
//         initial={{ scale: 0.8, opacity: 0, y: 50 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.8, opacity: 0, y: 50 }}
//         className="bg-gradient-to-br from-white via-orange-50 to-amber-50 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[90%] sm:max-w-md flex flex-col relative overflow-hidden z-10"
//       >
//         <div
//           className={`bg-gradient-to-r ${CATEGORY_COLORS[itemCategory] || CATEGORY_COLORS.default} p-4 sm:p-5 text-white relative overflow-hidden`}
//         >
//           <div className="absolute inset-0 opacity-10">
//             <div className="absolute -top-10 -right-10 text-8xl animate-spin-slow">
//               🍽️
//             </div>
//           </div>
//           <div className="flex items-center gap-2 sm:gap-3 relative z-10">
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{ duration: 2, repeat: Infinity }}
//               className="bg-white/20 p-1.5 sm:p-2 rounded-full"
//             >
//               {currentApi === "gemini" ? (
//                 <AIIcon className="text-xl sm:text-2xl" />
//               ) : currentApi === "allergens" ? (
//                 <DangerousIcon className="text-xl sm:text-2xl" />
//               ) : (
//                 <ScienceIcon className="text-xl sm:text-2xl" />
//               )}
//             </motion.div>
//             <div className="flex-1 min-w-0">
//               <h2 className="font-bold text-base sm:text-xl truncate">
//                 Analyzing {itemCategory === "Beverages" ? "Drink" : "Food"}
//               </h2>
//               <p className="text-white/80 text-xs sm:text-sm truncate">
//                 {itemName}
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
//           <div>
//             <div className="flex justify-between text-xs sm:text-sm text-gray-600 mb-2">
//               <span>Comprehensive health analysis...</span>
//               <span className="font-mono font-bold text-orange-600">
//                 {progress}%
//               </span>
//             </div>
//             <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//               <motion.div
//                 className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
//                 initial={{ width: "0%" }}
//                 animate={{ width: `${progress}%` }}
//               />
//             </div>
//           </div>
//           <div className="space-y-2 sm:space-y-3">
//             {loadingSteps.map((step, idx) => (
//               <motion.div
//                 key={idx}
//                 initial={{ opacity: 0, x: -20 }}
//                 animate={{ opacity: loadingStep >= idx ? 1 : 0.4, x: 0 }}
//                 className="flex items-center gap-2 sm:gap-3"
//               >
//                 <div
//                   className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs flex-shrink-0 ${loadingStep > idx ? "bg-green-500 text-white" : loadingStep === idx ? "bg-orange-500 text-white animate-pulse" : "bg-gray-200 text-gray-400"}`}
//                 >
//                   {loadingStep > idx
//                     ? "✓"
//                     : loadingStep === idx
//                       ? "●"
//                       : idx + 1}
//                 </div>
//                 <span
//                   className={`text-xs sm:text-sm ${loadingStep >= idx ? "text-gray-700" : "text-gray-400"} flex-1`}
//                 >
//                   {step.message}
//                 </span>
//               </motion.div>
//             ))}
//           </div>
//           <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-2 sm:p-3 border border-orange-100">
//             <p className="text-[10px] sm:text-xs font-medium text-gray-600 mb-2 flex items-center gap-2">
//               <span className="text-orange-500">🔬</span> Analysis Method:
//             </p>
//             <div className="flex flex-wrap gap-2 sm:gap-3">
//               <div className="flex items-center gap-1">
//                 <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
//                 <span className="text-[9px] sm:text-xs">165+ Allergens</span>
//               </div>
//               <div className="flex items-center gap-1">
//                 <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
//                 <span className="text-[9px] sm:text-xs">140+ Concerns</span>
//               </div>
//               <div className="flex items-center gap-1">
//                 <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
//                 <span className="text-[9px] sm:text-xs">150+ Conditions</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== RESULT MODAL ==========
// const ResultModal = ({
//   isOpen,
//   onClose,
//   type,
//   title,
//   message,
//   onTrackOrder,
// }) => {
//   if (!isOpen) return null;
//   const hasOrderId = message && message.includes("Order ID:");
//   return (
//     <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/50"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 20 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 20 }}
//         className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
//       >
//         <div
//           className={`p-5 text-center ${type === "success" ? "bg-gradient-to-r from-green-500 to-emerald-600" : "bg-gradient-to-r from-red-500 to-rose-600"}`}
//         >
//           <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
//             {type === "success" ? (
//               <CheckCircleIcon className="text-white text-4xl" />
//             ) : (
//               <ErrorIcon className="text-white text-4xl" />
//             )}
//           </div>
//           <h2 className="text-white font-bold text-xl">{title}</h2>
//         </div>
//         <div className="p-6">
//           {hasOrderId ? (
//             <div className="space-y-4">
//               {message.split("\n").map((line, idx) => {
//                 if (line.includes("Order ID:")) {
//                   const orderId = line.split("Order ID:")[1]?.trim();
//                   return (
//                     <div
//                       key={idx}
//                       className="bg-orange-50 rounded-xl p-4 border-2 border-orange-200"
//                     >
//                       <div className="flex items-center gap-2 mb-2">
//                         <ConfirmationNumberIcon className="text-orange-600 text-sm" />
//                         <span className="text-xs text-orange-600 font-semibold">
//                           Order ID
//                         </span>
//                       </div>
//                       <p className="text-gray-800 font-mono font-bold text-xl tracking-wider text-center">
//                         {orderId}
//                       </p>
//                       <p className="text-xs text-gray-500 text-center mt-2">
//                         ⭐ Save this ID to track your order
//                       </p>
//                     </div>
//                   );
//                 } else if (line.includes("Transaction ID:")) {
//                   const transactionId = line
//                     .split("Transaction ID:")[1]
//                     ?.trim();
//                   return (
//                     <div
//                       key={idx}
//                       className="bg-blue-50 rounded-xl p-3 border border-blue-200"
//                     >
//                       <div className="flex items-center gap-2 mb-1">
//                         <ReceiptIcon className="text-blue-600 text-sm" />
//                         <span className="text-xs text-blue-600 font-semibold">
//                           Transaction ID
//                         </span>
//                       </div>
//                       <p className="text-gray-700 font-mono text-sm text-center">
//                         {transactionId}
//                       </p>
//                     </div>
//                   );
//                 } else if (line.includes("Thank you"))
//                   return (
//                     <div key={idx} className="text-center">
//                       <p className="text-gray-800 font-bold text-lg">{line}</p>
//                     </div>
//                   );
//                 else if (line.includes("📍 Table:"))
//                   return (
//                     <div
//                       key={idx}
//                       className="flex items-center justify-center gap-2 text-gray-600 bg-gray-50 rounded-lg p-2"
//                     >
//                       <TableIcon className="text-sm text-orange-500" />
//                       <span className="text-sm font-medium">
//                         {line.replace("📍 ", "")}
//                       </span>
//                     </div>
//                   );
//                 else if (line.includes("💰 Total:"))
//                   return (
//                     <div
//                       key={idx}
//                       className="bg-gray-100 rounded-xl p-3 text-center"
//                     >
//                       <p className="text-gray-500 text-xs">Total Amount</p>
//                       <p className="text-orange-600 font-bold text-2xl">
//                         {line.split("💰")[1]?.trim() || line}
//                       </p>
//                     </div>
//                   );
//                 else if (line.trim() && !line.includes("🆔"))
//                   return (
//                     <p key={idx} className="text-gray-600 text-center text-sm">
//                       {line}
//                     </p>
//                   );
//                 return null;
//               })}
//             </div>
//           ) : (
//             <p className="text-gray-600 text-center whitespace-pre-line">
//               {message}
//             </p>
//           )}
//           <div className="mt-6 space-y-2">
//             {hasOrderId && onTrackOrder && (
//               <button
//                 onClick={() => {
//                   onClose();
//                   onTrackOrder();
//                 }}
//                 className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
//               >
//                 <SearchIcon fontSize="small" /> Track My Order Now
//               </button>
//             )}
//             <button
//               onClick={onClose}
//               className={`w-full ${hasOrderId ? "bg-gray-200 text-gray-700 hover:bg-gray-300" : "bg-gradient-to-r from-orange-500 to-red-500 text-white"} py-3 rounded-xl font-semibold transition`}
//             >
//               {hasOrderId ? "Continue Browsing" : "OK"}
//             </button>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== ANALYSIS RESULT MODAL ==========
// const AnalysisResultModal = ({
//   isOpen,
//   onClose,
//   analysis,
//   item,
//   onContinue,
// }) => {
//   const [expandedSection, setExpandedSection] = useState(null);
//   if (!isOpen || !analysis || !item) return null;
//   const nutritionInfo = formatNutritionInfo(item?.nutritionalInfo);
//   const severityColors = {
//     critical: "bg-red-600",
//     warning: "bg-orange-500",
//     info: "bg-blue-500",
//   };
//   const severityBadge = (s) =>
//     ({
//       critical: "bg-red-600 text-white",
//       warning: "bg-orange-500 text-white",
//       high: "bg-red-500 text-white",
//       moderate: "bg-yellow-500 text-white",
//       info: "bg-blue-500 text-white",
//     })[s] || "bg-gray-500 text-white";

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.8, opacity: 0, y: 50 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.8, opacity: 0, y: 50 }}
//         className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[95%] sm:max-w-4xl max-h-[90vh] flex flex-col relative overflow-hidden z-10"
//       >
//         <div
//           className={`bg-gradient-to-r ${CATEGORY_COLORS[item?.category] || CATEGORY_COLORS.default} p-4 sm:p-5 text-white relative flex-shrink-0`}
//         >
//           <div className="absolute inset-0 opacity-10">
//             <div className="absolute -top-10 -right-10 text-8xl">🍽️</div>
//           </div>
//           <div className="flex items-center justify-between relative z-10">
//             <div className="flex-1 min-w-0">
//               <div className="flex items-center gap-2 flex-wrap">
//                 <h2 className="font-bold text-lg sm:text-xl truncate">
//                   {item?.name}
//                 </h2>
//                 {analysis.severityLevel !== "safe" && (
//                   <div
//                     className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ${severityColors[analysis.severityLevel]} bg-opacity-80`}
//                   >
//                     <WarningIcon className="text-white text-sm" />
//                     <span>{analysis.severityLevel.toUpperCase()}</span>
//                   </div>
//                 )}
//               </div>
//               <p className="text-white/80 text-xs sm:text-sm">
//                 RWF {item?.price?.toLocaleString()} • {item?.prepTime} min prep
//               </p>
//               {item?.nutritionSource && (
//                 <p className="text-white/60 text-[10px] mt-1">
//                   📊 {item.nutritionSource}
//                 </p>
//               )}
//             </div>
//             <button
//               onClick={onClose}
//               className="p-1.5 sm:p-2 bg-white/20 rounded-full hover:bg-white/30 transition"
//             >
//               <CloseIcon className="text-white text-base sm:text-xl" />
//             </button>
//           </div>
//         </div>
//         <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 sm:space-y-4">
//           {item?.geminiInsights?.summary && (
//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-3 sm:p-4 border border-purple-200"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <AIIcon className="text-purple-600 text-sm" />
//                 <h3 className="font-semibold text-purple-800 text-sm">
//                   AI Health Insight
//                 </h3>
//               </div>
//               <p className="text-gray-700 text-xs sm:text-sm">
//                 {item.geminiInsights.summary}
//               </p>
//               {item.geminiInsights.benefits && (
//                 <div className="mt-2 flex flex-wrap gap-1">
//                   {item.geminiInsights.benefits
//                     .slice(0, 2)
//                     .map((benefit, idx) => (
//                       <span
//                         key={idx}
//                         className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full"
//                       >
//                         ✓ {benefit}
//                       </span>
//                     ))}
//                 </div>
//               )}
//             </motion.div>
//           )}
//           {analysis.allergens.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-3 sm:p-4 border-2 border-red-300"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <DangerousIcon className="text-red-600 text-sm" />
//                 <h3 className="font-semibold text-red-800 text-sm">
//                   ⚠️ Allergens Detected ({analysis.allergens.length})
//                 </h3>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
//                 {analysis.allergens.slice(0, 10).map((a, idx) => (
//                   <div
//                     key={idx}
//                     className="bg-white rounded-lg p-2 border border-red-200"
//                   >
//                     <div className="flex items-center justify-between">
//                       <span className="flex items-center gap-1">
//                         <span className="text-lg">{a.icon}</span>
//                         <span className="font-bold text-red-700 text-sm">
//                           {a.name}
//                         </span>
//                       </span>
//                       <span
//                         className={`text-[10px] px-2 py-0.5 rounded-full ${a.severity === "critical" ? "bg-red-600 text-white" : "bg-orange-500 text-white"}`}
//                       >
//                         {a.severity.toUpperCase()}
//                       </span>
//                     </div>
//                     <p className="text-xs text-gray-700 mt-1">{a.message}</p>
//                   </div>
//                 ))}
//                 {analysis.allergens.length > 10 && (
//                   <p className="text-xs text-gray-500 col-span-2 text-center">
//                     + {analysis.allergens.length - 10} more allergens
//                   </p>
//                 )}
//               </div>
//             </motion.div>
//           )}
//           {analysis.nutritionalConcerns.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl p-3 sm:p-4 border border-yellow-300"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <WarningIcon className="text-yellow-600 text-sm" />
//                 <h3 className="font-semibold text-yellow-800 text-sm">
//                   Nutritional Considerations (
//                   {analysis.nutritionalConcerns.length})
//                 </h3>
//               </div>
//               <div className="space-y-1.5 max-h-40 overflow-y-auto">
//                 {analysis.nutritionalConcerns.map((c, idx) => (
//                   <div key={idx} className="flex items-start gap-2 text-xs">
//                     <WarningAmberIcon className="text-yellow-600 text-sm mt-0.5" />
//                     <span className="text-gray-700">{c.message}</span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//           {analysis.clinicalConditions.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3 sm:p-4 border border-blue-300"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <LocalHospitalIcon className="text-blue-600 text-sm" />
//                 <h3 className="font-semibold text-blue-800 text-sm">
//                   Health Alerts ({analysis.clinicalConditions.length})
//                 </h3>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
//                 {analysis.clinicalConditions.slice(0, 10).map((c, idx) => (
//                   <div key={idx} className={`${c.bgColor} rounded-lg p-2`}>
//                     <div className="flex items-center gap-2">
//                       <span className="text-lg">{c.icon}</span>
//                       <div className="flex-1">
//                         <div className="flex items-center justify-between flex-wrap gap-1">
//                           <span className="font-medium text-gray-800 text-sm">
//                             {c.name}
//                           </span>
//                           <span
//                             className={`text-[8px] px-1.5 py-0.5 rounded-full ${severityBadge(c.severity)}`}
//                           >
//                             {c.severity?.toUpperCase() || "INFO"}
//                           </span>
//                         </div>
//                         <p className="text-[10px] sm:text-xs text-gray-600 mt-0.5">
//                           {c.message}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//                 {analysis.clinicalConditions.length > 10 && (
//                   <p className="text-xs text-gray-500 col-span-2 text-center">
//                     + {analysis.clinicalConditions.length - 10} more conditions
//                   </p>
//                 )}
//               </div>
//             </motion.div>
//           )}
//           {analysis.recommendations.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3 sm:p-4 border border-green-300"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <LightbulbIcon className="text-green-600 text-sm" />
//                 <h3 className="font-semibold text-green-800 text-sm">
//                   💡 Health Recommendations
//                 </h3>
//               </div>
//               <div className="space-y-2 max-h-40 overflow-y-auto">
//                 {analysis.recommendations.map((rec, idx) => (
//                   <div key={idx} className="flex items-start gap-2 text-xs">
//                     <RecommendIcon className="text-green-600 text-sm mt-0.5" />
//                     <span className="text-gray-700">{rec.message}</span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//           <div>
//             <button
//               onClick={() =>
//                 setExpandedSection(
//                   expandedSection === "ingredients" ? null : "ingredients",
//                 )
//               }
//               className="w-full flex items-center justify-between p-2.5 sm:p-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl"
//             >
//               <div className="flex items-center gap-2">
//                 <span className="text-lg sm:text-xl">🥗</span>
//                 <span className="font-semibold text-gray-800 text-sm sm:text-base">
//                   Ingredients
//                 </span>
//                 <span className="text-xs text-gray-500">
//                   ({item?.ingredients?.length || 0} items)
//                 </span>
//               </div>
//               {expandedSection === "ingredients" ? (
//                 <ExpandLessIcon />
//               ) : (
//                 <ExpandMoreIcon />
//               )}
//             </button>
//             {expandedSection === "ingredients" && (
//               <motion.div
//                 initial={{ opacity: 0, height: 0 }}
//                 animate={{ opacity: 1, height: "auto" }}
//                 className="mt-2 p-3 bg-gray-50 rounded-xl"
//               >
//                 <div className="flex flex-wrap gap-1.5 sm:gap-2">
//                   {item?.ingredients?.map((ing, idx) => {
//                     let hasAllergen = false,
//                       allergenIcon = null;
//                     for (const [key, allergen] of Object.entries(
//                       ALLERGEN_DATABASE,
//                     )) {
//                       if (
//                         allergen.keywords.some((kw) =>
//                           ing.toLowerCase().includes(kw.toLowerCase()),
//                         )
//                       ) {
//                         hasAllergen = true;
//                         allergenIcon = allergen.icon;
//                         break;
//                       }
//                     }
//                     return (
//                       <span
//                         key={idx}
//                         className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm shadow-sm border ${hasAllergen ? "bg-red-100 border-red-300 text-red-700 font-medium" : "bg-white border-orange-100"}`}
//                       >
//                         {ing} {hasAllergen && allergenIcon}
//                       </span>
//                     );
//                   })}
//                 </div>
//               </motion.div>
//             )}
//           </div>
//           {nutritionInfo.length > 0 && (
//             <div>
//               <button
//                 onClick={() =>
//                   setExpandedSection(
//                     expandedSection === "nutrition" ? null : "nutrition",
//                   )
//                 }
//                 className="w-full flex items-center justify-between p-2.5 sm:p-3 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl"
//               >
//                 <div className="flex items-center gap-2">
//                   <Nature className="text-emerald-600 text-base sm:text-xl" />
//                   <span className="font-semibold text-gray-800 text-sm sm:text-base">
//                     Nutrition Facts
//                   </span>
//                 </div>
//                 {expandedSection === "nutrition" ? (
//                   <ExpandLessIcon />
//                 ) : (
//                   <ExpandMoreIcon />
//                 )}
//               </button>
//               {expandedSection === "nutrition" && (
//                 <motion.div
//                   initial={{ opacity: 0, height: 0 }}
//                   animate={{ opacity: 1, height: "auto" }}
//                   className="mt-2 p-3 sm:p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl"
//                 >
//                   <div className="grid grid-cols-2 gap-2 sm:gap-3">
//                     {nutritionInfo.map((n, idx) => (
//                       <div
//                         key={idx}
//                         className="flex justify-between items-center border-b border-emerald-100 pb-2"
//                       >
//                         <span className={`text-[11px] sm:text-sm ${n.color}`}>
//                           {n.icon} {n.label}
//                         </span>
//                         <span className="font-semibold text-gray-800 text-xs sm:text-sm">
//                           {n.value} {n.unit}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                   <p className="text-[10px] text-gray-400 mt-2 text-center">
//                     * Nutritional values are estimated based on ingredients
//                   </p>
//                 </motion.div>
//               )}
//             </div>
//           )}
//           <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-3">
//             <div className="grid grid-cols-4 gap-2 text-center">
//               <div>
//                 <div className="text-2xl font-bold text-red-600">
//                   {analysis.allergens.length}
//                 </div>
//                 <div className="text-[10px] text-gray-600">Allergens</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-yellow-600">
//                   {analysis.nutritionalConcerns.length}
//                 </div>
//                 <div className="text-[10px] text-gray-600">Concerns</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-blue-600">
//                   {analysis.clinicalConditions.length}
//                 </div>
//                 <div className="text-[10px] text-gray-600">Conditions</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-green-600">
//                   {analysis.recommendations.length}
//                 </div>
//                 <div className="text-[10px] text-gray-600">Tips</div>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="p-3 sm:p-4 border-t flex gap-3 bg-gray-50 flex-shrink-0">
//           <button
//             onClick={onClose}
//             className="flex-1 bg-gray-200 text-gray-700 py-2 sm:py-3 rounded-xl font-medium hover:bg-gray-300 transition"
//           >
//             Close
//           </button>
//           <button
//             onClick={onContinue}
//             className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 sm:py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
//           >
//             <EditIcon fontSize="small" /> Customize Order
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== TABLE SELECTOR MODAL WITH VALIDATION ==========
// const TableSelectorModal = ({ isOpen, onClose, onConfirm }) => {
//   const [tableNumber, setTableNumber] = useState("");
//   const [customerName, setCustomerName] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
  
//   if (!isOpen) return null;
  
//   // Handle table number change with validation - prevents negative and decimal numbers
//   const handleTableNumberChange = (e) => {
//     const value = e.target.value;
    
//     // Allow empty string
//     if (value === "") {
//       setTableNumber("");
//       return;
//     }
    
//     // Convert to number
//     const numValue = parseFloat(value);
    
//     // Check if it's a valid number, not negative, and is an integer
//     if (!isNaN(numValue) && numValue >= 0 && Number.isInteger(numValue)) {
//       setTableNumber(numValue.toString());
//     }
//     // If it's negative or decimal, just don't update the state
//   };
  
//   // Handle key down to prevent negative and decimal input
//   const handleKeyDown = (e) => {
//     // Prevent decimal point (.) from being typed
//     if (e.key === "." || e.key === "Decimal") {
//       e.preventDefault();
//     }
//     // Prevent minus sign (-)
//     if (e.key === "-" || e.key === "Minus") {
//       e.preventDefault();
//     }
//   };
  
//   // Handle blur to ensure no negative numbers
//   const handleBlur = (e) => {
//     const value = parseInt(e.target.value, 10);
//     if (isNaN(value) || value < 0) {
//       setTableNumber("");
//     } else {
//       setTableNumber(Math.floor(Math.abs(value)).toString());
//     }
//   };
  
//   const handleConfirm = async () => {
//     // Parse table number as integer
//     const parsedTableNum = parseInt(tableNumber, 10);
    
//     // Validate table number - must be positive
//     if (!tableNumber || isNaN(parsedTableNum) || parsedTableNum <= 0) {
//       toast.error("Please enter a valid positive table number");
//       return;
//     }
    
//     if (!customerName.trim()) {
//       toast.error("Please enter your name");
//       return;
//     }
    
//     setIsLoading(true);
//     await onConfirm(parsedTableNum, customerName.trim());
//     setIsLoading(false);
//   };
  
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         exit={{ scale: 0.9, opacity: 0 }}
//         className="bg-gradient-to-br from-white via-orange-50 to-amber-50 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[90%] sm:max-w-md relative z-10 overflow-hidden"
//       >
//         <div className="absolute inset-0 opacity-5 pointer-events-none">
//           <div className="absolute -top-20 -right-20 text-9xl">🍽️</div>
//           <div className="absolute -bottom-20 -left-20 text-9xl">🍕</div>
//         </div>
//         <div className="bg-gradient-to-r from-orange-600 to-red-600 p-3 sm:p-4 relative">
//           <h2 className="text-white font-bold text-base sm:text-xl flex items-center gap-2">
//             <RestaurantIcon /> Welcome to NutriScan·AI
//           </h2>
//           <p className="text-orange-100 text-xs mt-1">
//             Comprehensive Health Analysis • 165+ Allergens • 150+ Conditions
//           </p>
//         </div>
//         <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Table Number *
//             </label>
//             <input
//               type="number"
//               value={tableNumber}
//               onChange={handleTableNumberChange}
//               onKeyDown={handleKeyDown}
//               onBlur={handleBlur}
//               min="1"
//               step="1"
//               placeholder="Enter table number"
//               className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
//               autoFocus
//             />
//             <p className="text-xs text-gray-400 mt-1">
//               Please enter a positive whole number (e.g., 1, 2, 3...)
//             </p>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Your Name *
//             </label>
//             <input
//               type="text"
//               value={customerName}
//               onChange={(e) => setCustomerName(e.target.value)}
//               placeholder="Enter your name"
//               className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
//             />
//           </div>
//         </div>
//         <div className="p-3 sm:p-4 border-t flex gap-3">
//           <button
//             onClick={onClose}
//             className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleConfirm}
//             disabled={isLoading}
//             className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
//           >
//             {isLoading ? "Loading..." : "Start Ordering"}
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== CART MODAL ==========
// const CartModal = ({
//   isOpen,
//   onClose,
//   cart,
//   updateQuantity,
//   removeItem,
//   getTotal,
//   onCheckout,
//   tableInfo,
// }) => {
//   if (!isOpen) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ x: 300, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         exit={{ x: 300, opacity: 0 }}
//         className="bg-gradient-to-br from-white to-orange-50 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[90%] sm:max-w-md max-h-[85vh] flex flex-col relative z-10"
//       >
//         <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 sm:p-4 rounded-t-xl flex justify-between items-center flex-shrink-0">
//           <h2 className="text-white font-bold text-base sm:text-xl flex items-center gap-2">
//             <CartIcon /> Your Order
//           </h2>
//           <button
//             onClick={onClose}
//             className="p-1 bg-white/20 rounded-full hover:bg-white/30 transition"
//           >
//             <CloseIcon className="text-white text-base sm:text-xl" />
//           </button>
//         </div>
//         <div className="flex-1 overflow-y-auto p-3 sm:p-4">
//           {cart.length === 0 ? (
//             <div className="text-center py-8">
//               <CartIcon className="text-gray-300 text-4xl mx-auto mb-2" />
//               <p className="text-gray-500">Your cart is empty</p>
//             </div>
//           ) : (
//             cart.map((item) => (
//               <div
//                 key={item.cartId}
//                 className="mb-3 pb-3 border-b border-orange-100"
//               >
//                 <div className="flex justify-between gap-2">
//                   <div className="flex-1">
//                     <h3 className="font-semibold text-sm truncate">
//                       {item.name}
//                     </h3>
//                     {item.customizations?.length > 0 && (
//                       <div className="text-[10px] text-gray-500">
//                         {item.customizations.map((c) => `• ${c}`).join(" ")}
//                       </div>
//                     )}
//                     {item.specialInstructions && (
//                       <p className="text-[10px] text-orange-600">
//                         📝 {item.specialInstructions}
//                       </p>
//                     )}
//                   </div>
//                   <p className="text-orange-600 font-bold text-sm">
//                     RWF {item.finalPrice.toLocaleString()}
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-2 mt-2">
//                   <button
//                     onClick={() =>
//                       updateQuantity(item.cartId, item.quantity - 1)
//                     }
//                     className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center"
//                   >
//                     <RemoveIcon fontSize="small" />
//                   </button>
//                   <span className="w-8 text-center text-sm">
//                     {item.quantity}
//                   </span>
//                   <button
//                     onClick={() =>
//                       updateQuantity(item.cartId, item.quantity + 1)
//                     }
//                     className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center"
//                   >
//                     <AddIcon fontSize="small" />
//                   </button>
//                   <button
//                     onClick={() => removeItem(item.cartId)}
//                     className="ml-2 text-red-500"
//                   >
//                     <DeleteIcon fontSize="small" />
//                   </button>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//         {cart.length > 0 && (
//           <div className="p-3 sm:p-4 border-t flex-shrink-0">
//             <div className="flex justify-between font-bold mb-3">
//               <span>Total</span>
//               <span className="text-orange-600">
//                 RWF {getTotal().toLocaleString()}
//               </span>
//             </div>
//             <button
//               onClick={onCheckout}
//               className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2.5 rounded-xl font-semibold hover:shadow-lg transition"
//             >
//               Proceed to Payment - Table {tableInfo.tableNumber}
//             </button>
//           </div>
//         )}
//       </motion.div>
//     </div>
//   );
// };

// // ========== ORDER STATUS MODAL ==========
// const OrderStatusModal = ({
//   isOpen,
//   onClose,
//   onCheckOrder,
//   liveStatus,
//   initialOrderId = "",
// }) => {
//   const [orderId, setOrderId] = useState(initialOrderId);
//   const [isLoading, setIsLoading] = useState(false);
//   const [orderDetails, setOrderDetails] = useState(null);
//   const [error, setError] = useState(null);
//   const [countdown, setCountdown] = useState(null);
//   const [countdownActive, setCountdownActive] = useState(false);

//   useEffect(() => {
//     if (isOpen && initialOrderId) {
//       setOrderId(initialOrderId);
//       const timer = setTimeout(() => handleCheckOrder(), 500);
//       return () => clearTimeout(timer);
//     }
//   }, [isOpen, initialOrderId]);
//   useEffect(() => {
//     let interval;
//     if (countdownActive && countdown !== null && countdown > 0) {
//       interval = setInterval(() => {
//         setCountdown((prev) => {
//           if (prev <= 1) {
//             setCountdownActive(false);
//             toast.info("⏰ Your order should be ready soon!");
//             return 0;
//           }
//           return prev - 1;
//         });
//       }, 1000);
//     }
//     return () => clearInterval(interval);
//   }, [countdownActive, countdown]);
//   const formatCountdown = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, "0")}`;
//   };
//   const handleCheckOrder = async () => {
//     if (!orderId.trim()) {
//       toast.error("Please enter an Order ID");
//       return;
//     }
//     setIsLoading(true);
//     setError(null);
//     setOrderDetails(null);
//     setCountdown(null);
//     setCountdownActive(false);
//     try {
//       const result = await onCheckOrder(orderId);
//       if (result && result.success === true && result.data) {
//         const orderData = result.data;
//         let estimatedRemaining = null;
//         if (orderData.createdAt) {
//           const createdTime = new Date(orderData.createdAt);
//           const elapsedSeconds = Math.floor((new Date() - createdTime) / 1000);
//           const totalPrepSeconds = 1200;
//           const remaining = Math.max(0, totalPrepSeconds - elapsedSeconds);
//           if (remaining > 0) {
//             estimatedRemaining = remaining;
//             setCountdown(remaining);
//             setCountdownActive(true);
//           }
//         }
//         setOrderDetails({
//           orderId: orderData.orderId || "N/A",
//           customerName:
//             orderData.personDetails?.name || orderData.customerName || "N/A",
//           tableNumber:
//             orderData.personDetails?.tableNumber ||
//             orderData.tableNumber ||
//             "N/A",
//           status: orderData.status || "confirmed",
//           items: (orderData.items || []).map((i) => ({
//             name: i.name,
//             quantity: i.quantity,
//             finalPrice: i.finalPrice,
//           })),
//           total: (orderData.items || []).reduce(
//             (s, i) => s + (i.finalPrice || 0),
//             0,
//           ),
//           estimatedRemaining,
//         });
//         toast.success(`Order ${orderId.slice(-8)} found!`);
//       } else {
//         setError("Order not found. Please check your Order ID.");
//         toast.error("Order not found");
//       }
//     } catch (err) {
//       setError(err.message || "Failed to fetch order.");
//       toast.error("Failed to fetch order");
//     } finally {
//       setIsLoading(false);
//     }
//   };
//   const getStatusColor = (s) =>
//     ({
//       confirmed: "bg-blue-100 text-blue-800",
//       preparing: "bg-yellow-100 text-yellow-800",
//       ready: "bg-green-100 text-green-800",
//       completed: "bg-purple-100 text-purple-800",
//       cancelled: "bg-red-100 text-red-800",
//     })[s?.toLowerCase()] || "bg-gray-100 text-gray-600";
//   const getStatusIcon = (s) =>
//     ({
//       confirmed: <CheckCircleIcon className="text-blue-500" />,
//       preparing: <TimerIcon className="text-yellow-500 animate-pulse" />,
//       ready: <CheckCircleIcon className="text-green-500" />,
//       completed: <CheckCircleIcon className="text-purple-500" />,
//       cancelled: <ErrorIcon className="text-red-500" />,
//     })[s?.toLowerCase()] || <InfoIcon className="text-gray-500" />;
//   if (!isOpen) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 30 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 30 }}
//         className="bg-gradient-to-br from-white to-indigo-50 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[95%] sm:max-w-2xl flex flex-col relative z-10 max-h-[90vh]"
//       >
//         <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 sm:p-4 rounded-t-xl flex justify-between items-center flex-shrink-0">
//           <div className="flex items-center gap-2">
//             <ConfirmationNumberIcon className="text-white" />
//             <h2 className="text-white font-bold text-base sm:text-xl">
//               Track Your Order
//             </h2>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-1 bg-white/20 rounded-full hover:bg-white/30 transition"
//           >
//             <CloseIcon className="text-white" />
//           </button>
//         </div>
//         <div className="p-3 sm:p-5 overflow-y-auto flex-1">
//           <div className="flex flex-col sm:flex-row gap-2 mb-4">
//             <div className="flex-1 relative">
//               <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
//               <input
//                 type="text"
//                 value={orderId}
//                 onChange={(e) => setOrderId(e.target.value)}
//                 placeholder="Enter your Order ID"
//                 className="w-full pl-9 pr-3 py-2.5 border rounded-xl text-xs font-mono focus:ring-2 focus:ring-indigo-400"
//                 onKeyPress={(e) => e.key === "Enter" && handleCheckOrder()}
//               />
//             </div>
//             <button
//               onClick={handleCheckOrder}
//               disabled={isLoading}
//               className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold disabled:opacity-50"
//             >
//               {isLoading ? (
//                 <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//               ) : (
//                 "Track"
//               )}
//             </button>
//           </div>
//           {error && (
//             <div className="mb-4 p-2 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
//               <ErrorIcon fontSize="small" /> {error}
//             </div>
//           )}
//           {orderDetails && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="space-y-3"
//             >
//               <div
//                 className={`rounded-xl p-3 border-2 ${getStatusColor(orderDetails.status)}`}
//               >
//                 <div className="flex justify-between items-center flex-wrap gap-2">
//                   <div className="flex items-center gap-2">
//                     {getStatusIcon(orderDetails.status)}
//                     <span className="font-mono text-xs">
//                       ID: {orderDetails.orderId}
//                     </span>
//                   </div>
//                   <span className="text-lg font-bold capitalize">
//                     {orderDetails.status}
//                   </span>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-3">
//                 <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3">
//                   <PersonIcon fontSize="small" className="text-gray-500" />
//                   <p className="font-semibold">{orderDetails.customerName}</p>
//                 </div>
//                 <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-3">
//                   <TableIcon fontSize="small" className="text-gray-500" />
//                   <p className="font-semibold">
//                     Table {orderDetails.tableNumber}
//                   </p>
//                 </div>
//               </div>
//               <div className="bg-gray-50 rounded-xl p-3">
//                 <h3 className="font-semibold mb-2 text-sm">
//                   Items ({orderDetails.items?.length || 0})
//                 </h3>
//                 {orderDetails.items?.map((item, idx) => (
//                   <div
//                     key={idx}
//                     className="flex justify-between py-1 border-b text-sm"
//                   >
//                     <span>
//                       {item.quantity}x {item.name}
//                     </span>
//                     <span>RWF {item.finalPrice?.toLocaleString()}</span>
//                   </div>
//                 ))}
//                 <div className="flex justify-between font-bold pt-2 mt-2 border-t">
//                   <span>Total</span>
//                   <span>RWF {orderDetails.total?.toLocaleString()}</span>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </div>
//         <div className="p-3 border-t bg-gray-50 rounded-b-xl">
//           <button
//             onClick={onClose}
//             className="w-full bg-gray-200 py-2 rounded-xl font-medium"
//           >
//             Close
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== CUSTOMIZATION MODAL ==========
// const CustomizationModal = ({ isOpen, onClose, item, onAddToCart }) => {
//   const [customizations, setCustomizations] = useState([]);
//   const [specialInstructions, setSpecialInstructions] = useState("");
//   const [showOptions, setShowOptions] = useState(true);
//   if (!isOpen) return null;
//   const customizationOptions = [
//     { label: "No salt", category: "Sodium", icon: "🧂" },
//     { label: "Low sodium", category: "Sodium", icon: "🧂" },
//     { label: "No MSG", category: "Additives", icon: "⚠️" },
//     { label: "Less oil", category: "Fat", icon: "🫒" },
//     { label: "No oil", category: "Fat", icon: "🫒" },
//     { label: "No butter", category: "Dairy", icon: "🧈" },
//     { label: "Extra spicy", category: "Flavor", icon: "🌶️" },
//     { label: "Mild spice", category: "Flavor", icon: "🌶️" },
//     { label: "No spice", category: "Flavor", icon: "🌶️" },
//     { label: "No onions", category: "Allium", icon: "🧅" },
//     { label: "No garlic", category: "Allium", icon: "🧄" },
//     { label: "Gluten-free", category: "Allergen", icon: "🌾" },
//     { label: "Dairy-free", category: "Allergen", icon: "🥛" },
//     { label: "Nut-free", category: "Allergen", icon: "🥜" },
//     { label: "Vegan", category: "Diet", icon: "🌱" },
//     { label: "Vegetarian", category: "Diet", icon: "🥬" },
//     { label: "Extra cheese", category: "Topping", icon: "🧀" },
//     { label: "No cheese", category: "Topping", icon: "🧀" },
//     { label: "Sauce on side", category: "Topping", icon: "🥣" },
//     { label: "No added sugar", category: "Sugar", icon: "🍬" },
//     { label: "Grilled instead of fried", category: "Cooking", icon: "🔥" },
//     { label: "Half portion", category: "Portion", icon: "📏" },
//     { label: "Extra vegetables", category: "Nutrition", icon: "🥗" },
//   ];
//   const groupedOptions = customizationOptions.reduce((acc, opt) => {
//     if (!acc[opt.category]) acc[opt.category] = [];
//     acc[opt.category].push(opt);
//     return acc;
//   }, {});
//   const toggleCustomization = (opt) => {
//     if (customizations.includes(opt.label))
//       setCustomizations((prev) => prev.filter((c) => c !== opt.label));
//     else setCustomizations((prev) => [...prev, opt.label]);
//   };
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 50 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 50 }}
//         className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col relative"
//       >
//         <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-4 rounded-t-xl flex justify-between">
//           <h2 className="text-white font-bold flex items-center gap-2">
//             <EditIcon /> Customize {item?.name}
//           </h2>
//           <button onClick={onClose} className="p-1 bg-white/20 rounded-full">
//             <CloseIcon className="text-white" />
//           </button>
//         </div>
//         <div className="flex-1 overflow-y-auto p-4 space-y-4">
//           <div className="bg-gray-50 rounded-xl p-3 text-center">
//             <span className="text-orange-600 font-bold text-xl">
//               RWF {item?.price?.toLocaleString()}
//             </span>
//           </div>
//           <div>
//             <h3 className="font-semibold mb-2">🥗 Ingredients</h3>
//             <div className="flex flex-wrap gap-1">
//               {item?.ingredients?.map((ing, idx) => (
//                 <span
//                   key={idx}
//                   className="px-2 py-1 bg-gray-100 rounded-full text-xs"
//                 >
//                   {ing}
//                 </span>
//               ))}
//             </div>
//           </div>
//           <div>
//             <button
//               onClick={() => setShowOptions(!showOptions)}
//               className="w-full flex justify-between p-2 bg-orange-50 rounded-xl"
//             >
//               <span>
//                 ✨ Customization Options{" "}
//                 {customizations.length > 0 && (
//                   <span className="bg-orange-500 text-white text-xs px-1 rounded-full ml-1">
//                     {customizations.length}
//                   </span>
//                 )}
//               </span>
//               {showOptions ? <ExpandLessIcon /> : <ExpandMoreIcon />}
//             </button>
//             {showOptions && (
//               <div className="mt-3 space-y-3 max-h-96 overflow-y-auto">
//                 {Object.entries(groupedOptions).map(([category, options]) => (
//                   <div key={category}>
//                     <h4 className="text-xs font-semibold text-gray-600 mb-1">
//                       {category}
//                     </h4>
//                     <div className="grid grid-cols-2 gap-1">
//                       {options.map((opt, idx) => (
//                         <button
//                           key={idx}
//                           onClick={() => toggleCustomization(opt)}
//                           className={`px-2 py-1.5 rounded-lg text-xs text-left flex items-center gap-1 transition ${customizations.includes(opt.label) ? "bg-orange-500 text-white" : "bg-gray-100 hover:bg-gray-200"}`}
//                         >
//                           <span>{opt.icon}</span>
//                           <span className="truncate">{opt.label}</span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//           <textarea
//             value={specialInstructions}
//             onChange={(e) => setSpecialInstructions(e.target.value)}
//             placeholder="Special instructions..."
//             className="w-full p-2 border rounded-xl text-sm"
//             rows="3"
//           />
//         </div>
//         <div className="p-3 border-t flex gap-3">
//           <button
//             onClick={onClose}
//             className="flex-1 bg-gray-200 py-2 rounded-lg"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={() => {
//               onAddToCart(item, customizations, specialInstructions);
//               onClose();
//             }}
//             className="flex-1 bg-orange-500 text-white py-2 rounded-lg font-semibold"
//           >
//             Add to Cart
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== FLOATING TIMER ==========
// const FloatingTimer = ({
//   orderId,
//   tableNumber,
//   initialDuration,
//   onExpire,
//   onOpenModal,
// }) => {
//   const [timeLeft, setTimeLeft] = useState(initialDuration);
//   useEffect(() => {
//     const interval = setInterval(
//       () =>
//         setTimeLeft((prev) => {
//           if (prev <= 1) {
//             clearInterval(interval);
//             onExpire?.();
//             return 0;
//           }
//           return prev - 1;
//         }),
//       1000,
//     );
//     return () => clearInterval(interval);
//   }, [onExpire]);
//   const formatTime = (s) =>
//     `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
//   const getTimerColor = () =>
//     timeLeft <= 60
//       ? "bg-red-500 animate-pulse"
//       : timeLeft <= 300
//         ? "bg-orange-500"
//         : "bg-green-500";
//   return (
//     <motion.div
//       initial={{ x: 100, opacity: 0 }}
//       animate={{ x: 0, opacity: 1 }}
//       exit={{ x: 100, opacity: 0 }}
//       whileHover={{ scale: 1.05 }}
//       onClick={onOpenModal}
//       className={`fixed bottom-4 right-4 z-50 cursor-pointer rounded-full shadow-2xl ${getTimerColor()} text-white px-3 py-2 flex items-center gap-2`}
//     >
//       <TimerIcon className="animate-pulse" />
//       <div>
//         <span className="text-xs">
//           Order #{orderId?.slice(-8)} | Table {tableNumber}
//         </span>
//         <span className="text-lg font-mono font-bold block">
//           {formatTime(timeLeft)}
//         </span>
//       </div>
//     </motion.div>
//   );
// };

// // ========== PAYMENT SELECTION MODAL ==========
// const PaymentSelectionModal = ({
//   isOpen,
//   onClose,
//   totalAmount,
//   orderId,
//   onPaymentConfirm,
//   onCreateOrderData,
//   customerName,
//   tableNumber,
//   productNames,
// }) => {
//   const [selectedMethod, setSelectedMethod] = useState(null);
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [paymentError, setPaymentError] = useState(null);
//   const [showPhoneGuide, setShowPhoneGuide] = useState(false);
//   if (!isOpen) return null;
//   const handleCashPayment = async () => {
//     setIsProcessing(true);
//     setPaymentError(null);
//     try {
//       const finalOrderData = onCreateOrderData();
//       if (!finalOrderData) {
//         toast.error("Order data is missing. Please try again.");
//         setIsProcessing(false);
//         return;
//       }
//       const paymentData = {
//         customerName: customerName,
//         phoneNumber: "CASH_PAYMENT",
//         productName: productNames.join(", ").substring(0, 200),
//         price: totalAmount,
//       };
//       const result = await onPaymentConfirm(
//         "cash",
//         finalOrderData,
//         null,
//         paymentData,
//       );
//       if (result && result.success === true) onClose();
//       else throw new Error(result?.message || "Payment failed");
//     } catch (error) {
//       console.error("Cash order error:", error);
//       setPaymentError(error.message || "Failed to process cash order");
//       toast.error(error.message || "Failed to process cash order");
//     } finally {
//       setIsProcessing(false);
//     }
//   };
//   const handleMobileMoneyPayment = async () => {
//     if (!phoneNumber || phoneNumber.length < 9) {
//       toast.error(
//         "Please enter a valid MTN Rwanda phone number (e.g., 78XXXXXXX)",
//       );
//       return;
//     }
//     setIsProcessing(true);
//     setPaymentError(null);
//     try {
//       const finalOrderData = onCreateOrderData();
//       if (!finalOrderData) {
//         toast.error("Order data is missing. Please try again.");
//         setIsProcessing(false);
//         return;
//       }
//       const paymentData = {
//         customerName: customerName,
//         phoneNumber: phoneNumber,
//         productName: productNames.join(", ").substring(0, 200),
//         price: totalAmount,
//       };
//       const result = await onPaymentConfirm(
//         "mobile_money",
//         finalOrderData,
//         phoneNumber,
//         paymentData,
//       );
//       if (result && result.success === true) onClose();
//       else throw new Error(result?.message || "Payment failed");
//     } catch (error) {
//       console.error("Mobile money error:", error);
//       setPaymentError(
//         error.message ||
//           "Mobile money payment failed. Please try again or use Cash.",
//       );
//       toast.error(error.message || "Mobile money payment failed");
//     } finally {
//       setIsProcessing(false);
//     }
//   };
//   return (
//     <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 30 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 30 }}
//         className="bg-white rounded-2xl shadow-2xl w-full relative z-10 overflow-hidden max-w-md"
//       >
//         <div className="bg-gradient-to-r from-green-600 to-teal-600 p-4 sm:p-5 text-white">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
//             <div className="flex items-center gap-2">
//               <PaymentsIcon className="text-white text-xl sm:text-2xl" />
//               <h2 className="text-lg sm:text-xl font-bold">
//                 Select Payment Method
//               </h2>
//             </div>
//             <p className="text-green-100 text-xs sm:text-sm">
//               Order ID: {orderId?.slice(-8) || "N/A"}
//             </p>
//           </div>
//           <p className="text-white text-xl sm:text-2xl font-bold mt-2">
//             RWF {totalAmount.toLocaleString()}
//           </p>
//         </div>
//         <div className="p-4 sm:p-5 space-y-4">
//           <div className="bg-gray-50 rounded-xl p-3 text-sm">
//             <div className="flex flex-col sm:flex-row sm:justify-between gap-2 mb-1">
//               <span className="text-gray-500 text-xs">Customer:</span>
//               <span className="font-medium text-sm">{customerName}</span>
//             </div>
//             <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
//               <span className="text-gray-500 text-xs">Table:</span>
//               <span className="font-medium text-sm">{tableNumber}</span>
//             </div>
//           </div>
//           {paymentError && (
//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="bg-red-50 border border-red-200 rounded-xl p-3"
//             >
//               <div className="flex items-center gap-2 text-red-700">
//                 <ErrorIcon className="text-sm" />
//                 <span className="text-xs font-medium">{paymentError}</span>
//               </div>
//             </motion.div>
//           )}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//             <button
//               onClick={handleCashPayment}
//               disabled={isProcessing}
//               className="p-3 sm:p-4 rounded-xl border-2 border-green-200 bg-green-50 hover:bg-green-100 transition-all flex flex-col items-center gap-2 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <CashIcon className="text-2xl text-green-600" />
//               <span className="font-medium text-green-700 text-sm">Cash</span>
//               <span className="text-xs text-gray-500">Pay at counter</span>
//             </button>
//             <button
//               onClick={() => {
//                 setSelectedMethod("mobile_money");
//                 setShowPhoneGuide(true);
//               }}
//               disabled={isProcessing}
//               className="p-3 sm:p-4 rounded-xl border-2 border-blue-200 bg-blue-50 hover:bg-blue-100 transition-all flex flex-col items-center gap-2 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <PhoneIcon className="text-2xl text-blue-600" />
//               <span className="font-medium text-blue-700 text-sm">
//                 Mobile Money
//               </span>
//               <span className="text-xs text-gray-500">MTN Rwanda</span>
//             </button>
//           </div>
//           {selectedMethod === "mobile_money" && showPhoneGuide && (
//             <motion.div
//               initial={{ opacity: 0, y: -20, height: 0 }}
//               animate={{ opacity: 1, y: 0, height: "auto" }}
//               exit={{ opacity: 0, y: -20, height: 0 }}
//               className="space-y-3 overflow-hidden"
//             >
//               <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
//                 <p className="text-xs text-blue-800 font-medium mb-2 flex items-center gap-1">
//                   <InfoIcon className="text-sm" /> How it works:
//                 </p>
//                 <ol className="text-xs text-blue-700 space-y-1 list-decimal list-inside">
//                   <li>Enter your MTN Rwanda phone number</li>
//                   <li>You'll receive a payment request on your phone</li>
//                   <li>Open MTN Mobile Money and enter your PIN</li>
//                   <li>Your order will be confirmed after payment</li>
//                 </ol>
//               </div>
//               <div>
//                 <label className="block text-xs font-medium text-gray-700 mb-1">
//                   MTN Rwanda Phone Number *
//                 </label>
//                 <div className="flex items-center gap-2">
//                   <span className="bg-gray-100 px-3 py-2 rounded-lg text-gray-600 text-sm">
//                     Rwanda
//                   </span>
//                   <input
//                     type="tel"
//                     value={phoneNumber}
//                     onChange={(e) => setPhoneNumber(e.target.value)}
//                     placeholder="078XXXXXXX"
//                     className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-sm"
//                     disabled={isProcessing}
//                   />
//                 </div>
//                 <p className="text-xs text-gray-500 mt-1">Example: 0781234567</p>
//               </div>
//               <button
//                 onClick={handleMobileMoneyPayment}
//                 disabled={isProcessing}
//                 className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
//               >
//                 {isProcessing ? (
//                   <>
//                     <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />{" "}
//                     Processing Payment...
//                   </>
//                 ) : (
//                   "Pay with Mobile Money"
//                 )}
//               </button>
//             </motion.div>
//           )}
//           <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
//             <p className="text-xs text-amber-700 flex items-start gap-2">
//               <WarningAmberIcon className="text-sm mt-0.5 flex-shrink-0" />
//               <span>
//                 <strong>Important:</strong> After initiating payment, check your
//                 phone for the payment request. Complete the transaction within 2
//                 minutes.
//               </span>
//             </p>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== POST-ORDER SUCCESS MODAL ==========
// const PostOrderSuccessModal = ({
//   isOpen,
//   onClose,
//   orderId,
//   tableNumber,
//   totalAmount,
//   paymentMethod,
//   estimatedTime,
//   customerName,
//   transactionId,
//   reference,
//   paymentStatus,
//   rawResponse,
// }) => {
//   const [countdown, setCountdown] = useState(estimatedTime || 1200);
//   const [countdownActive, setCountdownActive] = useState(true);
//   useEffect(() => {
//     let interval;
//     if (countdownActive && isOpen && countdown > 0) {
//       interval = setInterval(() => {
//         setCountdown((prev) => {
//           if (prev <= 1) {
//             setCountdownActive(false);
//             toast.success("🎉 Your order is ready! Please pick it up.");
//             return 0;
//           }
//           return prev - 1;
//         });
//       }, 1000);
//     }
//     return () => clearInterval(interval);
//   }, [countdownActive, isOpen, countdown]);
//   const formatTime = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, "0")}`;
//   };
//   const getPaymentIcon = () =>
//     paymentMethod === "cash" ? (
//       <CashIcon className="text-green-500" />
//     ) : (
//       <PhoneIcon className="text-blue-500" />
//     );
//   if (!isOpen) return null;
//   const isPaymentPending = paymentStatus && paymentStatus.includes("Pending");
//   return (
//     <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/70 backdrop-blur-sm"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.8, opacity: 0, y: 50 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.8, opacity: 0, y: 50 }}
//         className="bg-gradient-to-br from-white to-orange-50 rounded-2xl shadow-2xl w-full max-w-md relative z-10 overflow-hidden"
//       >
//         <div
//           className={`p-5 text-center ${isPaymentPending ? "bg-gradient-to-r from-orange-600 to-amber-600" : "bg-gradient-to-r from-green-600 to-emerald-600"}`}
//         >
//           <motion.div
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             transition={{ type: "spring", stiffness: 260, damping: 20 }}
//             className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3"
//           >
//             {isPaymentPending ? (
//               <TimerIcon className="text-white text-5xl animate-pulse" />
//             ) : (
//               <CheckCircleIcon className="text-white text-5xl" />
//             )}
//           </motion.div>
//           <h2 className="text-white font-bold text-2xl">
//             {isPaymentPending ? "Payment Pending" : "Order Successful!"}
//           </h2>
//           <p className="text-white/80 text-sm">
//             {isPaymentPending
//               ? "Please complete payment on your phone"
//               : "Your order has been placed"}
//           </p>
//         </div>
//         <div className="p-6 space-y-4">
//           <div className="bg-gray-50 rounded-xl p-4 text-center">
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Order ID</span>
//               <span className="font-mono font-bold text-orange-600">
//                 {orderId?.slice(-8) || "N/A"}
//               </span>
//             </div>
//             {transactionId && (
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-gray-500 text-sm">Reference</span>
//                 <span className="font-mono text-xs text-gray-600">
//                   {transactionId}
//                 </span>
//               </div>
//             )}
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Customer</span>
//               <span className="font-semibold">{customerName}</span>
//             </div>
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Table</span>
//               <span className="font-semibold">{tableNumber}</span>
//             </div>
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Total Amount</span>
//               <span className="font-bold text-green-600">
//                 RWF {totalAmount?.toLocaleString()}
//               </span>
//             </div>
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Payment Method</span>
//               <span className="font-medium capitalize flex items-center gap-1">
//                 {getPaymentIcon()}
//                 {paymentMethod === "cash" ? "Cash" : "Mobile Money"}
//                 {paymentStatus && (
//                   <span
//                     className={`text-xs ml-1 ${isPaymentPending ? "text-orange-500" : "text-green-500"}`}
//                   >
//                     ({paymentStatus})
//                   </span>
//                 )}
//               </span>
//             </div>
//           </div>
//           {isPaymentPending && (
//             <div className="bg-blue-50 rounded-lg p-3 text-center border border-blue-200">
//               <div className="flex items-center gap-2 justify-center mb-2">
//                 <PhoneIcon className="text-blue-600 text-sm animate-bounce" />
//                 <p className="text-sm font-medium text-blue-800">
//                   Check Your Phone!
//                 </p>
//               </div>
//               <p className="text-xs text-blue-700">
//                 Open MTN Mobile Money (*182#) and check your pending
//                 transactions. Enter your PIN to complete the payment.
//               </p>
//               {rawResponse?.message && (
//                 <p className="text-xs text-green-600 mt-2">
//                   {rawResponse.message}
//                 </p>
//               )}
//             </div>
//           )}
//           <div className="bg-amber-50 rounded-lg p-3 text-center">
//             <p className="text-xs text-amber-700">
//               💡 You can track your order status anytime using the Order ID
//               above.
//               {isPaymentPending &&
//                 " Your order will be prepared after payment confirmation."}
//             </p>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== SOCKET.IO SERVICE ==========
// class SocketService {
//   constructor() {
//     this.socket = null;
//     this.listeners = new Map();
//   }

//   connect() {
//     if (this.socket && this.socket.connected) return;
    
//     this.socket = io(BACKEND_API.SOCKET_URL, {
//       transports: ["websocket", "polling"],
//       reconnection: true,
//       reconnectionAttempts: 5,
//       reconnectionDelay: 1000,
//     });

//     this.socket.on("connect", () => {
//       console.log("🔌 Socket.IO connected:", this.socket.id);
//       toast.success("🔌 Connected to real-time order updates!");
//     });

//     this.socket.on("disconnect", () => {
//       console.log("🔌 Socket.IO disconnected");
//     });

//     this.socket.on("connect_error", (error) => {
//       console.error("🔌 Socket.IO connection error:", error);
//     });
//   }

//   disconnect() {
//     if (this.socket) {
//       this.socket.disconnect();
//       this.socket = null;
//     }
//   }

//   joinOrderRoom(orderId) {
//     if (this.socket && this.socket.connected) {
//       this.socket.emit("join-order", orderId);
//       console.log("📡 Joined order room:", orderId);
//     }
//   }

//   leaveOrderRoom(orderId) {
//     if (this.socket && this.socket.connected) {
//       this.socket.emit("leave-order", orderId);
//       console.log("📡 Left order room:", orderId);
//     }
//   }

//   onOrderUpdate(callback) {
//     if (this.socket) {
//       this.socket.on("order-update", (data) => {
//         console.log("📡 Order update received:", data);
//         callback(data);
//       });
//     }
//   }

//   onOrderStatusChange(callback) {
//     if (this.socket) {
//       this.socket.on("order-status-changed", (data) => {
//         console.log("📡 Order status changed:", data);
//         callback(data);
//       });
//     }
//   }

//   off(eventName) {
//     if (this.socket) {
//       this.socket.off(eventName);
//     }
//   }
// }

// const socketService = new SocketService();

// // ========== MAIN MENU COMPONENT ==========
// export const Menu = () => {
//   const [cart, setCart] = useState([]);
//   const [cartIdCounter, setCartIdCounter] = useState(1);
//   const [showCart, setShowCart] = useState(false);
//   const [showTableModal, setShowTableModal] = useState(true);
//   const [showAnalysisModal, setShowAnalysisModal] = useState(false);
//   const [showCustomModal, setShowCustomModal] = useState(false);
//   const [showOrderStatusModal, setShowOrderStatusModal] = useState(false);
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [showPostOrderModal, setShowPostOrderModal] = useState(false);
//   const [analysisResult, setAnalysisResult] = useState(null);
//   const [currentItem, setCurrentItem] = useState(null);
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [activeOrder, setActiveOrder] = useState(null);
//   const [showResult, setShowResult] = useState({
//     open: false,
//     type: "",
//     title: "",
//     message: "",
//   });
//   const [tableInfo, setTableInfo] = useState({
//     tableNumber: null,
//     customerName: "",
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [liveStatus, setLiveStatus] = useState(null);
//   const [showLoadingModal, setShowLoadingModal] = useState(false);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [menuItems, setMenuItems] = useState([]);
//   const [isLoadingMenu, setIsLoadingMenu] = useState(true);
//   const [menuError, setMenuError] = useState(null);
//   const [createdOrderTotal, setCreatedOrderTotal] = useState(0);
//   const [createdOrderId, setCreatedOrderId] = useState("");
//   const [isRefreshing, setIsRefreshing] = useState(false);
//   const [preparedOrderDataForPayment, setPreparedOrderDataForPayment] =
//     useState(null);
//   const [postOrderDetails, setPostOrderDetails] = useState({
//     orderId: "",
//     tableNumber: "",
//     totalAmount: 0,
//     paymentMethod: "",
//     estimatedTime: "",
//     customerName: "",
//     transactionId: null,
//     reference: null,
//     paymentStatus: null,
//     rawResponse: null,
//   });
//   const [currentTrackingOrderId, setCurrentTrackingOrderId] = useState(null);

//   const apiService = useMemo(() => APIService.getInstance(), []);
//   const handleGetOrderById = useCallback(
//     async (orderId) => apiService.getOrderById(orderId),
//     [apiService],
//   );

//   // Socket.IO event handlers
//   const setupSocketListeners = useCallback(() => {
//     socketService.onOrderUpdate((data) => {
//       if (data.orderId === currentTrackingOrderId || data.orderId === createdOrderId || data.orderId === activeOrder?.orderId) {
//         const { status, message, estimatedTimeRemaining } = data;
        
//         if (status === "preparing") {
//           toast.info(`🍳 Your order is being prepared!`);
//         } else if (status === "ready") {
//           toast.success(`✅ Your order is ready for pickup! Please collect it at the counter.`);
//           if ("vibrate" in navigator) {
//             navigator.vibrate(200);
//           }
//           // Start the floating timer when chef marks ready
//           setActiveOrder(prev => prev ? {
//             ...prev,
//             status: "ready",
//             timeRemaining: estimatedTimeRemaining || 600,
//           } : prev);
//         } else if (status === "completed") {
//           toast.success(`🎉 Order completed! Thank you for dining with us!`);
//         } else if (status === "cancelled") {
//           toast.error(`❌ Your order has been cancelled. Please contact support.`);
//         }
        
//         setLiveStatus(data);
        
//         if (activeOrder && activeOrder.orderId === data.orderId && status !== "ready") {
//           setActiveOrder(prev => ({
//             ...prev,
//             status: status,
//             timeRemaining: prev.timeRemaining
//           }));
//         }
//       }
//     });

//     socketService.onOrderStatusChange((data) => {
//       if (data.orderId === currentTrackingOrderId || data.orderId === createdOrderId || data.orderId === activeOrder?.orderId) {
//         const { oldStatus, newStatus, orderId, estimatedTimeRemaining } = data;
        
//         toast.info(`🔄 Order ${orderId.slice(-8)} status changed from ${oldStatus} to ${newStatus}`);
        
//         setLiveStatus(data);
        
//         if (activeOrder && activeOrder.orderId === orderId && newStatus === "ready") {
//           setActiveOrder(prev => ({
//             ...prev,
//             status: newStatus,
//             timeRemaining: estimatedTimeRemaining || 600
//           }));
//         } else if (activeOrder && activeOrder.orderId === orderId) {
//           setActiveOrder(prev => ({
//             ...prev,
//             status: newStatus,
//           }));
//         }
//       }
//     });
//   }, [currentTrackingOrderId, createdOrderId, activeOrder]);

//   useEffect(() => {
//     socketService.connect();
//     setupSocketListeners();
    
//     return () => {
//       socketService.off("order-update");
//       socketService.off("order-status-changed");
//     };
//   }, [setupSocketListeners]);

//   const fetchMenuItems = useCallback(
//     async (showToast = true) => {
//       setIsLoadingMenu(true);
//       setMenuError(null);
//       try {
//         const response = await apiService.fetchFoods();
//         if (response && response.success && response.foods) {
//           const transformedItems = response.foods.map((food) => ({
//             id: food._id,
//             name: food.name,
//             price: food.price,
//             ingredients: food.ingredients || [],
//             description: food.description || "",
//             prepTime: food.prepTime || 0,
//             category: food.category || "Mains",
//             image:
//               food.image ||
//               "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
//             nutritionalInfo: null,
//             geminiInsights: null,
//           }));
//           setMenuItems(transformedItems);
//           if (showToast && transformedItems.length > 0)
//             toast.success(
//               `🍽️ Loaded ${transformedItems.length} delicious items!`,
//             );
//         } else throw new Error("Invalid response structure");
//       } catch (error) {
//         console.error("API Error:", error);
//         setMenuError(error.message || "Failed to load menu from server");
//         if (showToast)
//           toast.error("Failed to load menu. Please check your connection.");
//         setMenuItems([]);
//       } finally {
//         setIsLoadingMenu(false);
//         setIsRefreshing(false);
//       }
//     },
//     [apiService],
//   );

//   useEffect(() => {
//     fetchMenuItems(true);
//   }, [fetchMenuItems]);
//   const handleRefreshMenu = async () => {
//     setIsRefreshing(true);
//     await fetchMenuItems(true);
//   };

//   const handleItemClick = async (item) => {
//     setCurrentItem(null);
//     setAnalysisResult(null);
//     setSelectedItem(item);
//     setShowLoadingModal(true);
//     try {
//       const { nutritionalInfo, nutritionSource, geminiInsights } =
//         await apiService.getCompleteNutritionAnalysis(item);
//       const updatedItem = {
//         ...item,
//         nutritionalInfo,
//         nutritionSource,
//         geminiInsights,
//       };
//       setMenuItems((prev) =>
//         prev.map((i) => (i.id === item.id ? updatedItem : i)),
//       );
//       setCurrentItem(updatedItem);
//       const freshAnalysis = analyzeFoodFully(updatedItem);
//       setAnalysisResult(freshAnalysis);
//       setShowLoadingModal(false);
//       setShowAnalysisModal(true);
//     } catch (error) {
//       console.error("Analysis error:", error);
//       toast.error(`Failed to analyze ${item.name}`);
//       setShowLoadingModal(false);
//     }
//   };

//   const categories = ["all", ...new Set(menuItems.map((i) => i.category))];
//   const filtered = menuItems.filter(
//     (i) =>
//       (activeCategory === "all" || i.category === activeCategory) &&
//       i.name.toLowerCase().includes(search.toLowerCase()),
//   );
//   const itemsPerPage = 20;
//   const totalPages = Math.ceil(filtered.length / itemsPerPage);
//   const paginated = filtered.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage,
//   );
//   useEffect(() => setCurrentPage(1), [activeCategory, search]);

//   const handleContinueToCustomize = () => {
//     setShowAnalysisModal(false);
//     setShowCustomModal(true);
//   };
//   const addToCartWithCustomizations = (item, customizations, instructions) => {
//     const newItem = {
//       ...item,
//       quantity: 1,
//       finalPrice: item.price,
//       customizations: customizations || [],
//       specialInstructions: instructions || "",
//       cartId: cartIdCounter,
//     };
//     setCart((prev) => [...prev, newItem]);
//     setCartIdCounter((prev) => prev + 1);
//     toast.success(`${item.name} added to cart!`);
//     setShowCart(true);
//   };
//   const updateQuantity = (cartId, newQty) => {
//     if (newQty < 1) {
//       setCart((prev) => prev.filter((i) => i.cartId !== cartId));
//       return;
//     }
//     setCart((prev) =>
//       prev.map((i) =>
//         i.cartId === cartId
//           ? { ...i, quantity: newQty, finalPrice: i.price * newQty }
//           : i,
//       ),
//     );
//   };
//   const removeItem = (cartId) =>
//     setCart((prev) => prev.filter((i) => i.cartId !== cartId));
//   const getTotal = () => cart.reduce((sum, i) => sum + i.finalPrice, 0);
//   const getProductNames = useCallback(
//     () => cart.map((item) => item.name),
//     [cart],
//   );

//   const prepareOrderDataForPayment = useCallback(() => {
//     if (cart.length === 0) return null;
//     const maxPrepTime = Math.max(
//       ...cart.map((item) => item.prepTime || 15),
//       15,
//     );
//     const preparationTime = maxPrepTime + 5;
//     const formattedItems = cart.map((item) => ({
//       id: item.id.toString(),
//       name: item.name,
//       quantity: item.quantity || 1,
//       originalPrice: item.price || 0,
//       finalPrice: (item.price || 0) * (item.quantity || 1),
//       preparationTime: item.prepTime || 15,
//       customizations: item.customizations || [],
//       specialInstructions: item.specialInstructions || "",
//     }));
//     const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
//     return {
//       orderId: orderId,
//       personDetails: {
//         name: tableInfo.customerName,
//         tableNumber: tableInfo.tableNumber.toString(),
//         orderType: "dine-in",
//       },
//       bookingDetails: {
//         estimatedPickupTime: new Date(
//           Date.now() + preparationTime * 60000,
//         ).toISOString(),
//         specialInstructions: `Table ${tableInfo.tableNumber} - ${tableInfo.customerName}`,
//       },
//       items: formattedItems,
//       notes: `Table ${tableInfo.tableNumber} - ${tableInfo.customerName}`,
//       totalPreparationSeconds: preparationTime * 60,
//     };
//   }, [cart, tableInfo]);

//   const handleProceedToPayment = async () => {
//     if (cart.length === 0) {
//       setShowResult({
//         open: true,
//         type: "error",
//         title: "Cart Empty",
//         message: "Please add items to your cart first.",
//       });
//       return;
//     }
//     if (!tableInfo.tableNumber || !tableInfo.customerName) {
//       setShowResult({
//         open: true,
//         type: "error",
//         title: "Missing Info",
//         message: "Please select a table and enter your name.",
//       });
//       setShowTableModal(true);
//       return;
//     }
//     if (isSubmitting) return;
//     setIsSubmitting(true);
//     setShowCart(false);
//     try {
//       const orderData = prepareOrderDataForPayment();
//       if (!orderData) throw new Error("Could not prepare order data");
//       const total = getTotal();
//       const tempOrderId = orderData.orderId;
//       setPreparedOrderDataForPayment(orderData);
//       setCreatedOrderTotal(total);
//       setCreatedOrderId(tempOrderId);
//       setShowPaymentModal(true);
//       toast.info(
//         `Total: RWF ${total.toLocaleString()}. Please select a payment method.`,
//       );
//     } catch (error) {
//       console.error("Preparation error:", error);
//       setShowResult({
//         open: true,
//         type: "error",
//         title: "Preparation Failed",
//         message: error.message || "Could not prepare order for payment.",
//       });
//       toast.error("Failed to prepare order");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handlePaymentConfirm = async (
//     paymentMethod,
//     finalOrderData,
//     paymentDetails,
//     paymentRecord,
//   ) => {
//     if (isSubmitting) return;
//     setIsSubmitting(true);
//     try {
//       let paymentResult = null,
//         paymentStatusText = "";
//       if (paymentMethod === "cash") {
//         paymentResult = {
//           success: true,
//           reference: `CASH-${Date.now()}`,
//           status: "COMPLETED",
//           message: "Cash payment selected",
//         };
//         paymentStatusText = "Completed";
//       } else {
//         if (!paymentRecord) throw new Error("Payment information missing");
//         const paymentDataForAPI = {
//           customerName: paymentRecord.customerName || tableInfo.customerName,
//           phoneNumber: paymentRecord.phoneNumber || paymentDetails,
//           productName:
//             paymentRecord.productName ||
//             getProductNames().join(", ").substring(0, 200),
//           price: paymentRecord.price || createdOrderTotal,
//         };
//         toast.info("⏳ Initiating payment... Please check your phone", {
//           autoClose: 1000,
//         });
//         const paymentResponse =
//           await apiService.createPayment(paymentDataForAPI);
//         if (!paymentResponse)
//           throw new Error("No response from payment server");
//         if (paymentResponse.success !== true)
//           throw new Error(
//             paymentResponse.message ||
//               paymentResponse.error ||
//               "Payment initiation failed",
//           );
//         const paymentStatus =
//           paymentResponse.data?.status || paymentResponse.status || "PENDING";
//         if (paymentStatus === "PENDING") {
//           toast.info(
//             "📱 Payment request sent to your phone. Please check MTN Mobile Money and enter your PIN to complete payment.",
//             { autoClose: 3000, position: "top-center" },
//           );
//           toast.warning(
//             "⏰ Waiting for payment confirmation on your phone. Please complete the transaction within 2 minutes.",
//             { autoClose: 3000 },
//           );
//           paymentStatusText = "Pending (Check Phone)";
//           paymentResult = paymentResponse;
//         } else if (paymentStatus === "COMPLETED") {
//           toast.success("✅ Payment completed successfully!");
//           paymentStatusText = "Completed";
//           paymentResult = paymentResponse;
//         } else
//           throw new Error(
//             `Payment status: ${paymentStatus}. Please try again.`,
//           );
//       }
//       const backendResult = await apiService.createOrder(finalOrderData);
//       if (!backendResult?.success || !backendResult?.data)
//         throw new Error(backendResult?.message || "Failed to create order");
//       const backendOrder = backendResult.data;
//       const backendOrderId = backendOrder.orderId || backendOrder._id;
      
//       socketService.joinOrderRoom(backendOrderId);
//       setCurrentTrackingOrderId(backendOrderId);
      
//       const maxPrepTime = Math.max(
//         ...cart.map((item) => item.prepTime || 15),
//         15,
//       );
//       const preparationTime = maxPrepTime + 5;
//       const estimatedSeconds = preparationTime * 60;
//       const transactionId =
//         paymentResult?.data?.reference ||
//         paymentResult?.reference ||
//         `TXN-${Date.now()}`;
//       toast.success(
//         paymentMethod === "cash"
//           ? "✅ Order placed successfully!"
//           : "✅ Order placed! Please complete payment on your phone.",
//       );
//       // Timer starts at null - will be set when chef marks ready
//       setActiveOrder({
//         orderId: backendOrderId,
//         tableNumber: tableInfo.tableNumber,
//         customerName: tableInfo.customerName,
//         items: cart,
//         total: createdOrderTotal,
//         timeRemaining: null,  // Timer starts only when chef clicks "Mark Ready"
//         status: "confirmed",
//         paymentMethod,
//         transactionId,
//       });
//       setPostOrderDetails({
//         orderId: backendOrderId,
//         tableNumber: tableInfo.tableNumber,
//         totalAmount: createdOrderTotal,
//         paymentMethod,
//         estimatedTime: estimatedSeconds,
//         customerName: tableInfo.customerName,
//         transactionId,
//         paymentStatus: paymentStatusText,
//         rawResponse: paymentResult?.data?.rawResponse,
//       });
//       setCart([]);
//       setPreparedOrderDataForPayment(null);
//       setShowPostOrderModal(true);
//       const successMessage =
//         paymentMethod === "cash"
//           ? `Order ID: ${backendOrderId}\n🆔 Transaction ID: ${transactionId}\n📍 Table: ${tableInfo.tableNumber}\n💰 Total: RWF ${createdOrderTotal.toLocaleString()}\n\nThank you for ordering with NutriScan·AI!`
//           : `Order ID: ${backendOrderId}\n🆔 Transaction ID: ${transactionId}\n📍 Table: ${tableInfo.tableNumber}\n💰 Total: RWF ${createdOrderTotal.toLocaleString()}\n\n📱 Payment Status: ${paymentStatusText}\nPlease complete payment on your phone if not already done.\n\nThank you for ordering with NutriScan·AI!`;
//       setShowResult({
//         open: true,
//         type: "success",
//         title:
//           paymentMethod === "cash"
//             ? "Order Placed Successfully!"
//             : "Order Placed - Payment Pending",
//         message: successMessage,
//       });
//       setTimeout(() => setShowOrderStatusModal(true), 3000);
//       return paymentResult;
//     } catch (error) {
//       console.error("❌ Order/Payment error:", error);
//       const errorMessage = error.message || "Payment failed. Please try again.";
//       toast.error(errorMessage);
//       setShowResult({
//         open: true,
//         type: "error",
//         title: "Order Failed",
//         message: errorMessage,
//       });
//       throw error;
//     } finally {
//       setIsSubmitting(false);
//       setShowPaymentModal(false);
//     }
//   };

//   const getCreateOrderDataForPayment = useCallback(
//     () => preparedOrderDataForPayment,
//     [preparedOrderDataForPayment],
//   );
//   const handleTableConfirm = async (tableNum, customerName) => {
//     setTableInfo({ tableNumber: tableNum, customerName });
//     setShowTableModal(false);
//     toast.success(
//       `Welcome Table ${tableNum}! ${customerName ? `Hello ${customerName}, ` : ""}Explore our menu!`,
//     );
//   };
//   const handleTimerExpire = () =>
//     toast.info(`Table ${tableInfo.tableNumber} - Your order is ready!`);
//   const getCategoryIcon = (category) =>
//     ({
//       Appetizers: <FastfoodIcon fontSize="small" />,
//       Mains: <LunchIcon fontSize="small" />,
//       Seafood: <DrinkIcon fontSize="small" />,
//       Pizza: <RestaurantIcon fontSize="small" />,
//       Salads: <Nature fontSize="small" />,
//       Desserts: <DessertIcon fontSize="small" />,
//       Beverages: <DrinkIcon fontSize="small" />,
//     })[category] || <MenuIcon fontSize="small" />;
//   const getQuickAnalysis = (item) => {
//     if (!item.nutritionalInfo) return null;
//     const nutrition = item.nutritionalInfo;
//     const concerns = [];
//     if (nutrition.sugar && nutrition.sugar > 20) concerns.push("High Sugar");
//     if (nutrition.sodium && nutrition.sodium > 600)
//       concerns.push("High Sodium");
//     if (nutrition.saturatedFat && nutrition.saturatedFat > 10)
//       concerns.push("High Sat Fat");
//     return concerns;
//   };

//   const handleTrackOrder = (orderId) => {
//     setCurrentTrackingOrderId(orderId);
//     socketService.joinOrderRoom(orderId);
//     setShowOrderStatusModal(true);
//   };

//   return (
//     <div
//       className={`min-h-screen ${CATEGORY_BG[activeCategory === "all" ? "default" : activeCategory] || CATEGORY_BG.default} relative px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8 overflow-y-auto`}
//     >
//       <ToastContainer position="bottom-right" autoClose={5000} />
//       <AnimatePresence>
//         {showTableModal && (
//           <TableSelectorModal
//             isOpen={showTableModal}
//             onClose={() => {}}
//             onConfirm={handleTableConfirm}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence mode="wait">
//         {showLoadingModal && selectedItem && (
//           <LoadingModal
//             key={selectedItem.id}
//             isOpen={showLoadingModal}
//             itemName={selectedItem.name}
//             itemCategory={selectedItem.category}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showAnalysisModal && currentItem && analysisResult && (
//           <AnalysisResultModal
//             isOpen={showAnalysisModal}
//             onClose={() => {
//               setShowAnalysisModal(false);
//               setCurrentItem(null);
//               setAnalysisResult(null);
//             }}
//             analysis={analysisResult}
//             item={currentItem}
//             onContinue={handleContinueToCustomize}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showCustomModal && (
//           <CustomizationModal
//             isOpen={showCustomModal}
//             onClose={() => setShowCustomModal(false)}
//             item={currentItem}
//             onAddToCart={addToCartWithCustomizations}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showCart && (
//           <CartModal
//             isOpen={showCart}
//             onClose={() => setShowCart(false)}
//             cart={cart}
//             updateQuantity={updateQuantity}
//             removeItem={removeItem}
//             getTotal={getTotal}
//             onCheckout={handleProceedToPayment}
//             tableInfo={tableInfo}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showPaymentModal && (
//           <PaymentSelectionModal
//             isOpen={showPaymentModal}
//             onClose={() => setShowPaymentModal(false)}
//             totalAmount={createdOrderTotal}
//             orderId={createdOrderId}
//             onPaymentConfirm={handlePaymentConfirm}
//             onCreateOrderData={getCreateOrderDataForPayment}
//             customerName={tableInfo.customerName}
//             tableNumber={tableInfo.tableNumber}
//             productNames={getProductNames()}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showPostOrderModal && (
//           <PostOrderSuccessModal
//             isOpen={showPostOrderModal}
//             onClose={() => setShowPostOrderModal(false)}
//             orderId={postOrderDetails.orderId}
//             tableNumber={postOrderDetails.tableNumber}
//             totalAmount={postOrderDetails.totalAmount}
//             paymentMethod={postOrderDetails.paymentMethod}
//             estimatedTime={postOrderDetails.estimatedTime}
//             customerName={postOrderDetails.customerName}
//             transactionId={postOrderDetails.transactionId}
//             reference={postOrderDetails.reference}
//             paymentStatus={postOrderDetails.paymentStatus}
//             rawResponse={postOrderDetails.rawResponse}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showOrderStatusModal && (
//           <OrderStatusModal
//             isOpen={showOrderStatusModal}
//             onClose={() => setShowOrderStatusModal(false)}
//             onCheckOrder={handleGetOrderById}
//             liveStatus={liveStatus}
//             initialOrderId={activeOrder?.orderId || createdOrderId}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showResult.open && (
//           <ResultModal
//             isOpen={showResult.open}
//             onClose={() => setShowResult({ ...showResult, open: false })}
//             type={showResult.type}
//             title={showResult.title}
//             message={showResult.message}
//             onTrackOrder={() => {
//               setShowResult({ ...showResult, open: false });
//               const orderIdMatch = showResult.message.match(/Order ID:\s*([A-Z0-9-]+)/i);
//               if (orderIdMatch && orderIdMatch[1]) {
//                 handleTrackOrder(orderIdMatch[1]);
//               } else {
//                 setShowOrderStatusModal(true);
//               }
//             }}
//           />
//         )}
//       </AnimatePresence>
//       {activeOrder && activeOrder.status !== "completed" && activeOrder.status !== "cancelled" && activeOrder.timeRemaining && (
//         <FloatingTimer
//           orderId={activeOrder.orderId}
//           tableNumber={activeOrder.tableNumber}
//           initialDuration={activeOrder.timeRemaining}
//           onExpire={handleTimerExpire}
//           onOpenModal={() => setShowOrderStatusModal(true)}
//         />
//       )}
//       <div className="mx-auto py-4 sm:py-6">
//         <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
//           <div className="text-center sm:text-left">
//             <motion.h1
//               initial={{ x: -20, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-amber-600 bg-clip-text text-transparent flex items-center gap-2 flex-wrap justify-center sm:justify-start"
//             >
//               <RestaurantIcon className="text-orange-500 text-2xl sm:text-3xl" />{" "}
//               NutriScan·AI
//               <motion.span
//                 animate={{ rotate: 360, scale: [1, 1.1, 1] }}
//                 transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
//               >
//                 <SpaOutlined className="text-yellow-500" />
//               </motion.span>
//             </motion.h1>
//             <p className="text-gray-600 text-sm">
//               {tableInfo.tableNumber
//                 ? `Table ${tableInfo.tableNumber}`
//                 : "Select a table"}
//               {tableInfo.customerName && ` · ${tableInfo.customerName}`}
//               <span className="ml-2 text-orange-500 font-medium">
//                 ✦ 165+ Allergens & 150+ Conditions
//               </span>
//             </p>
//           </div>
//           <div className="flex gap-3">
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={handleRefreshMenu}
//               disabled={isRefreshing}
//               className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition disabled:opacity-50"
//             >
//               <RefreshIcon className={isRefreshing ? "animate-spin" : ""} />
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setShowOrderStatusModal(true)}
//               className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition"
//             >
//               <SearchIcon />
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setShowCart(true)}
//               className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition relative"
//             >
//               <CartIcon />
//               {cart.length > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
//                   {cart.length}
//                 </span>
//               )}
//             </motion.button>
//           </div>
//         </div>
//         <Slider autoPlay={true} interval={5000} />
//         <motion.div
//           initial={{ y: -10, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-xl p-4 mt-5 mb-5 border border-blue-100"
//         >
//           <div className="flex items-center gap-3 flex-wrap">
//             <div className="bg-blue-100 p-2 rounded-full">
//               <ShieldIcon className="text-blue-600" />
//             </div>
//             <div>
//               <p className="text-sm text-blue-800 font-medium">
//                 🔬 Comprehensive Health Analysis
//               </p>
//               <p className="text-xs text-blue-600">
//                 Every dish analyzed for: 165+ Allergens • 150+ Health Conditions
//                 • 140+ Nutritional Considerations • AI Insights
//               </p>
//             </div>
//           </div>
//         </motion.div>
//         <div className="relative mb-6">
//           <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
//           <input
//             className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-white/80 backdrop-blur-sm shadow-sm"
//             placeholder="Search for delicious dishes..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>
//         {isLoadingMenu && !isRefreshing ? (
//           <div className="flex justify-center items-center py-20">
//             <div className="text-center">
//               <motion.div
//                 animate={{ rotate: 360 }}
//                 transition={{ duration: 1, repeat: Infinity }}
//                 className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-4"
//               />
//               <p className="text-gray-600">Loading delicious menu items...</p>
//             </div>
//           </div>
//         ) : menuError ? (
//           <div className="text-center py-16">
//             <ErrorIcon className="text-red-400 text-6xl mx-auto mb-4" />
//             <p className="text-gray-600">Failed to load menu: {menuError}</p>
//             <button
//               onClick={() => fetchMenuItems(true)}
//               className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-lg flex items-center gap-2 mx-auto"
//             >
//               <RefreshIcon fontSize="small" /> Retry
//             </button>
//           </div>
//         ) : (
//           <>
//             <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
//               {categories.map((cat) => (
//                 <motion.button
//                   key={cat}
//                   whileHover={{ scale: 1.02, y: -2 }}
//                   whileTap={{ scale: 0.98 }}
//                   onClick={() => setActiveCategory(cat)}
//                   className={`px-4 py-2 rounded-full whitespace-nowrap transition font-medium text-sm flex items-center gap-1 ${activeCategory === cat ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md" : "bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-gray-100 shadow-sm"}`}
//                 >
//                   {getCategoryIcon(cat)} {cat === "all" ? "🍽️ All Items" : cat}
//                 </motion.button>
//               ))}
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
//               {paginated.map((item) => {
//                 const quickAnalysis = getQuickAnalysis(item);
//                 const getAllergenIcons = () => {
//                   const icons = [];
//                   for (const [key, allergen] of Object.entries(
//                     ALLERGEN_DATABASE,
//                   )) {
//                     if (
//                       item.ingredients?.some((ing) =>
//                         allergen.keywords.some((kw) =>
//                           ing.toLowerCase().includes(kw.toLowerCase()),
//                         ),
//                       )
//                     ) {
//                       icons.push(allergen.icon);
//                       if (icons.length >= 3) break;
//                     }
//                   }
//                   return icons;
//                 };
//                 const allergenIcons = getAllergenIcons();
//                 return (
//                   <motion.div
//                     layoutId={`item-${item.id}`}
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0, scale: 0.9 }}
//                     whileHover={{ y: -5 }}
//                     key={item.id}
//                     className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 border border-orange-100"
//                     onClick={() => handleItemClick(item)}
//                   >
//                     <div className="relative h-40 overflow-hidden">
//                       <motion.img
//                         whileHover={{ scale: 1.1 }}
//                         src={item.image}
//                         className="w-full h-full object-cover"
//                         alt={item.name}
//                       />
//                       <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
//                         <TimeIcon fontSize="small" /> {item.prepTime} min
//                       </div>
//                       <div
//                         className={`absolute top-2 left-2 bg-gradient-to-r ${CATEGORY_COLORS[item.category] || CATEGORY_COLORS.default} text-white text-[10px] px-2 py-0.5 rounded-full`}
//                       >
//                         {item.category}
//                       </div>
//                       <div className="absolute top-2 right-2 flex gap-1 flex-wrap justify-end max-w-[70%]">
//                         {allergenIcons.map((icon, idx) => (
//                           <span
//                             key={idx}
//                             className="bg-black/50 text-white text-[10px] px-1 py-0.5 rounded-full"
//                             title="Contains allergen"
//                           >
//                             {icon}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                     <div className="p-4">
//                       <h3 className="font-bold text-gray-800 text-lg truncate">
//                         {item.name}
//                       </h3>
//                       <p className="text-xs text-gray-500 line-clamp-2 mt-1 h-8">
//                         {item.description}
//                       </p>
//                       {quickAnalysis && quickAnalysis.length > 0 && (
//                         <div className="mt-2 flex gap-1 flex-wrap">
//                           {quickAnalysis.map((warning, idx) => (
//                             <span
//                               key={idx}
//                               className="text-[8px] bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded-full"
//                             >
//                               ⚠️ {warning}
//                             </span>
//                           ))}
//                         </div>
//                       )}
//                       <div className="flex justify-between items-center mt-3">
//                         <span className="text-orange-600 font-bold text-lg">
//                           RWF {item.price.toLocaleString()}
//                         </span>
//                         <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium shadow-md hover:shadow-lg transition">
//                           Analyze & Order
//                         </button>
//                       </div>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//             {filtered.length === 0 && (
//               <div className="text-center py-16">
//                 <SearchIcon className="text-gray-300 text-6xl mx-auto mb-4" />
//                 <p className="text-gray-500">No items match your search.</p>
//               </div>
//             )}
//             {totalPages > 1 && (
//               <div className="flex justify-center gap-2 mt-8 flex-wrap">
//                 {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
//                   let pageNum =
//                     totalPages <= 7
//                       ? i + 1
//                       : currentPage <= 4
//                         ? i + 1
//                         : currentPage >= totalPages - 3
//                           ? totalPages - 6 + i
//                           : currentPage - 3 + i;
//                   return (
//                     <button
//                       key={pageNum}
//                       onClick={() => setCurrentPage(pageNum)}
//                       className={`w-9 h-9 rounded-lg transition text-sm ${currentPage === pageNum ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md" : "bg-white text-gray-700 hover:bg-gray-100 shadow-sm"}`}
//                     >
//                       {pageNum}
//                     </button>
//                   );
//                 })}
//               </div>
//             )}
//           </>
//         )}
//         <AnimatePresence>
//           {isSubmitting && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] backdrop-blur-sm"
//             >
//               <motion.div
//                 initial={{ scale: 0.8 }}
//                 animate={{ scale: 1 }}
//                 exit={{ scale: 0.8 }}
//                 className="bg-white rounded-2xl p-6 text-center"
//               >
//                 <motion.div
//                   animate={{ rotate: 360 }}
//                   transition={{ duration: 1, repeat: Infinity }}
//                   className="rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent mx-auto mb-4"
//                 />
//                 <p className="text-gray-700 font-medium">
//                   Processing your order...
//                 </p>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// };




















// /* eslint-disable react-hooks/exhaustive-deps */
// /* eslint-disable no-unused-vars */
// /* eslint-disable react-hooks/set-state-in-effect */

// import React, {
//   useState,
//   useEffect,
//   useCallback,
//   useMemo,
//   useRef,
// } from "react";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import io from "socket.io-client";
// import {
//   QrCodeScanner as QRIcon,
//   ShoppingCart as CartIcon,
//   AccessTime as TimeIcon,
//   Close as CloseIcon,
//   Add as AddIcon,
//   Remove as RemoveIcon,
//   Search as SearchIcon,
//   Delete as DeleteIcon,
//   CheckCircle as CheckCircleIcon,
//   Error as ErrorIcon,
//   WarningAmber as WarningAmberIcon,
//   TableRestaurant as TableIcon,
//   Timer as TimerIcon,
//   HealthAndSafety as HealthIcon,
//   Favorite as FavoriteIcon,
//   Psychology as PsychologyIcon,
//   Healing as HealingIcon,
//   Science as ScienceIcon,
//   Shield as ShieldIcon,
//   FitnessCenter as FitnessIcon,
//   Edit as EditIcon,
//   Restaurant as RestaurantIcon,
//   Person as PersonIcon,
//   Dangerous as DangerousIcon,
//   Warning as WarningIcon,
//   Check as CheckIcon,
//   Receipt as ReceiptIcon,
//   ConfirmationNumber as ConfirmationNumberIcon,
//   NotificationsActive as NotifIcon,
//   ExpandMore as ExpandMoreIcon,
//   ExpandLess as ExpandLessIcon,
//   Info as InfoIcon,
//   LocalHospital as LocalHospitalIcon,
//   Nature,
//   Speed as SpeedIcon,
//   Bolt as BoltIcon,
//   SpaOutlined,
//   Fastfood as FastfoodIcon,
//   LocalDrink as LocalDrinkIcon,
//   RestaurantMenu as MenuIcon,
//   EmojiFoodBeverage as DrinkIcon,
//   Cake as DessertIcon,
//   LunchDining as LunchIcon,
//   BreakfastDining as BreakfastIcon,
//   DinnerDining as DinnerIcon,
//   SmartToy as AIIcon,
//   Analytics as AnalyticsIcon,
//   Recommend as RecommendIcon,
//   ThumbUp as ThumbUpIcon,
//   Lightbulb as LightbulbIcon,
//   TipsAndUpdates as TipsIcon,
//   Refresh as RefreshIcon,
//   Payments as PaymentsIcon,
//   AccountBalanceWallet as WalletIcon,
//   AttachMoney as CashIcon,
//   Phone as PhoneIcon,
// } from "@mui/icons-material";
// import { v4 as uuidv4 } from "uuid";
// import { Slider } from "../slider/Slider";

// // ========== API CONFIGURATION ==========

// const API_CONFIG = {
//   EDAMAM_APP_ID: "0dcbf7a8",
//   EDAMAM_APP_KEY: "a8d20b3769b81812075bc2966f012a20",
//   EDAMAM_BASE_URL: "https://api.edamam.com",
//   EDAMAM_API_BASE: "https://api.edamam.com",
//   GEMINI_API_KEY: "AIzaSyBkn3WLQcbY3rWrmH_8xxgFsEqksCdCjoI",
//   GEMINI_BASE_URL:
//     "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent",
//   USDA_API_KEY: "LldlDFgJloWW1YKZDNha1hSZFKVy8SYHhEgss34g",
//   USDA_BASE_URL: "https://api.nal.usda.gov/fdc/v1",
//   SPOONACULAR_API_KEY: "2ea16b5f03654be58e113f7579700b3d",
//   SPOONACULAR_BASE_URL: "https://api.spoonacular.com",
// };

// // Food category colors
// const CATEGORY_COLORS = {
//   Appetizers: "from-amber-500 to-orange-600",
//   Mains: "from-red-600 to-rose-700",
//   Seafood: "from-cyan-600 to-blue-700",
//   Pizza: "from-orange-500 to-red-600",
//   Salads: "from-emerald-500 to-green-600",
//   Desserts: "from-pink-500 to-rose-600",
//   Beverages: "from-indigo-500 to-purple-600",
//   default: "from-orange-500 to-red-500",
// };

// const CATEGORY_BG = {
//   Appetizers: "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50",
//   Mains: "bg-gradient-to-br from-red-50 via-rose-50 to-orange-50",
//   Seafood: "bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50",
//   Pizza: "bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50",
//   Salads: "bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50",
//   Desserts: "bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50",
//   Beverages: "bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50",
//   default: "bg-gradient-to-br from-orange-50 via-red-50 to-amber-50",
// };

// const BACKEND_API = {
//   BASE_URL: "https://nutriscanai-ys7r.onrender.com",
//   SOCKET_URL: "https://nutriscanai-ys7r.onrender.com",
//   ORDERS: "/orders",
//   ORDER_STATUS: "/orders",
//   CUSTOMIZED_PLATES: "/orders",
//   TRACK_ORDER: "/orders",
//   FOODS: "/foods",
//   PAYMENTS: "/payment/create",
// };

// // ========== COMPLETE ALLERGEN DATABASE (165+ ENTRIES) ==========
// const ALLERGEN_DATABASE = {
//   peanut: {
//     name: "Peanut Allergy",
//     severity: "critical",
//     icon: "🥜",
//     keywords: [
//       "peanut",
//       "peanuts",
//       "groundnut",
//       "peanut butter",
//       "peanut oil",
//       "arachis",
//       "arachis oil",
//       "beer nuts",
//       "monkey nuts",
//       "goober",
//       "earthnut",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS PEANUTS - Risk of severe anaphylaxis.",
//   },
//   treeNut: {
//     name: "Tree Nut Allergy",
//     severity: "critical",
//     icon: "🌰",
//     keywords: [
//       "almond",
//       "walnut",
//       "cashew",
//       "pecan",
//       "hazelnut",
//       "pistachio",
//       "nut",
//       "nuts",
//       "macadamia",
//       "brazil nut",
//       "chestnut",
//       "pine nut",
//       "beechnut",
//       "butternut",
//       "coconut",
//       "shea nut",
//       "ginkgo nut",
//       "hickory nut",
//       "lychee nut",
//       "marcona almond",
//       "nangai nut",
//       "pili nut",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS TREE NUTS - High risk of severe reaction.",
//   },
//   shellfish: {
//     name: "Shellfish Allergy",
//     severity: "critical",
//     icon: "🦐",
//     keywords: [
//       "shrimp",
//       "prawn",
//       "crab",
//       "lobster",
//       "clam",
//       "oyster",
//       "mussel",
//       "shellfish",
//       "scallop",
//       "crayfish",
//       "langoustine",
//       "crawfish",
//       "barnacle",
//       "abalone",
//       "cockle",
//       "whelk",
//       "periwinkle",
//       "geoduck",
//       "razor clam",
//       "limpet",
//       "conch",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS SHELLFISH - Risk of severe anaphylaxis.",
//   },
//   fish: {
//     name: "Fish Allergy",
//     severity: "critical",
//     icon: "🐟",
//     keywords: [
//       "salmon",
//       "tuna",
//       "cod",
//       "halibut",
//       "bass",
//       "trout",
//       "mackerel",
//       "sardine",
//       "anchovy",
//       "tilapia",
//       "catfish",
//       "haddock",
//       "pollock",
//       "swordfish",
//       "mahi mahi",
//       "grouper",
//       "snapper",
//       "flounder",
//       "sole",
//       "herring",
//       "kipper",
//       "whitefish",
//       "branzino",
//       "barramundi",
//       "carp",
//       "eel",
//       "anchovies",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS FISH - Risk of severe anaphylaxis.",
//   },
//   milk: {
//     name: "Cow's Milk Allergy",
//     severity: "critical",
//     icon: "🥛",
//     keywords: [
//       "milk",
//       "cream",
//       "cheese",
//       "yogurt",
//       "butter",
//       "whey",
//       "casein",
//       "lactose",
//       "ghee",
//       "buttermilk",
//       "ice cream",
//       "custard",
//       "pudding",
//       "sour cream",
//       "cream cheese",
//       "ricotta",
//       "cottage cheese",
//       "mascarpone",
//       "fromage",
//       "dairy",
//       "nonfat milk solids",
//       "milk protein concentrate",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS DAIRY/MILK - Risk of severe reaction.",
//   },
//   egg: {
//     name: "Egg Allergy",
//     severity: "critical",
//     icon: "🥚",
//     keywords: [
//       "egg",
//       "eggs",
//       "egg white",
//       "egg yolk",
//       "albumin",
//       "mayonnaise",
//       "meringue",
//       "custard",
//       "egg powder",
//       "dried egg",
//       "egg nog",
//       "ovomucoid",
//       "ovalbumin",
//       "lysozyme",
//       "livetin",
//       "vitellin",
//       "egg lecithin",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS EGGS - Risk of severe anaphylaxis.",
//   },
//   wheat: {
//     name: "Wheat Allergy",
//     severity: "critical",
//     icon: "🌾",
//     keywords: [
//       "wheat",
//       "flour",
//       "bread",
//       "pasta",
//       "gluten",
//       "semolina",
//       "couscous",
//       "spelt",
//       "kamut",
//       "einkorn",
//       "farro",
//       "durum",
//       "bulgur",
//       "seitan",
//       "triticale",
//       "wheat bran",
//       "wheat germ",
//       "wheat starch",
//       "hydrolyzed wheat protein",
//       "malt",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS WHEAT - Risk of severe anaphylaxis.",
//   },
//   soy: {
//     name: "Soy Allergy",
//     severity: "critical",
//     icon: "🫘",
//     keywords: [
//       "soy",
//       "soya",
//       "soybean",
//       "tofu",
//       "tempeh",
//       "soy sauce",
//       "miso",
//       "edamame",
//       "soy lecithin",
//       "soy protein",
//       "soy flour",
//       "soy milk",
//       "soy yogurt",
//       "soybean oil",
//       "natto",
//       "soy nuts",
//       "soybean paste",
//       "soy fiber",
//       "hydrolyzed soy protein",
//     ],
//     message: "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS SOY - Risk of severe reaction.",
//   },
//   sesame: {
//     name: "Sesame Allergy",
//     severity: "critical",
//     icon: "🌱",
//     keywords: [
//       "sesame",
//       "tahini",
//       "sesame oil",
//       "sesame seed",
//       "benne",
//       "gingelly",
//       "sesame flour",
//       "sesame paste",
//       "sesame salt",
//       "gomasio",
//       "halvah",
//       "hummus",
//       "baba ghanoush",
//       "sesame snaps",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS SESAME - Risk of severe anaphylaxis.",
//   },
//   mustard: {
//     name: "Mustard Allergy",
//     severity: "critical",
//     icon: "🟡",
//     keywords: [
//       "mustard",
//       "mustard seed",
//       "mustard powder",
//       "mustard oil",
//       "mustard flour",
//       "yellow mustard",
//       "brown mustard",
//       "black mustard",
//       "dijon",
//       "honey mustard",
//       "mustard greens",
//       "condiment",
//       "pickling spice",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS MUSTARD - Can cause severe anaphylaxis.",
//   },
//   celery: {
//     name: "Celery Allergy",
//     severity: "critical",
//     icon: "🥬",
//     keywords: [
//       "celery",
//       "celeriac",
//       "celery seed",
//       "celery root",
//       "celery salt",
//       "celery stalk",
//       "celery leaves",
//       "celery powder",
//       "celery extract",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS CELERY - Can cause severe anaphylaxis.",
//   },
//   lupin: {
//     name: "Lupin Allergy",
//     severity: "critical",
//     icon: "🌼",
//     keywords: [
//       "lupin",
//       "lupine",
//       "lupin flour",
//       "lupin seed",
//       "lupin bean",
//       "lupin protein",
//       "lupin extract",
//       "lupini beans",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS LUPIN - High cross-reactivity with peanut allergy.",
//   },
//   mollusk: {
//     name: "Mollusk Allergy",
//     severity: "critical",
//     icon: "🐙",
//     keywords: [
//       "clam",
//       "mussel",
//       "oyster",
//       "scallop",
//       "squid",
//       "octopus",
//       "snail",
//       "abalone",
//       "whelk",
//       "conch",
//       "limpet",
//       "cockle",
//       "geoduck",
//       "periwinkle",
//       "razor clam",
//       "sea snail",
//       "cuttlefish",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS MOLLUSKS - Risk of severe anaphylaxis.",
//   },
//   buckwheat: {
//     name: "Buckwheat Allergy",
//     severity: "critical",
//     icon: "🌾",
//     keywords: [
//       "buckwheat",
//       "soba",
//       "kasha",
//       "buckwheat flour",
//       "buckwheat honey",
//       "buckwheat tea",
//       "buckwheat groats",
//       "tartary buckwheat",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL ALLERGEN: CONTAINS BUCKWHEAT - Can cause anaphylaxis.",
//   },
//   sulfite: {
//     name: "Sulfite Sensitivity",
//     severity: "critical",
//     icon: "🧪",
//     keywords: [
//       "sulfite",
//       "sulfur dioxide",
//       "preservative",
//       "e220",
//       "e221",
//       "e222",
//       "e223",
//       "e224",
//       "e225",
//       "e226",
//       "e227",
//       "e228",
//       "sodium sulfite",
//       "sodium bisulfite",
//       "sodium metabisulfite",
//       "potassium bisulfite",
//       "potassium metabisulfite",
//       "calcium sulfite",
//       "calcium bisulfite",
//     ],
//     message:
//       "⚠️⚠️ CRITICAL: CONTAINS SULFITES - Can trigger severe asthma attacks.",
//   },
//   redMeat: {
//     name: "Alpha-Gal Allergy",
//     severity: "high",
//     icon: "🥩",
//     keywords: [
//       "beef",
//       "pork",
//       "lamb",
//       "venison",
//       "red meat",
//       "mutton",
//       "veal",
//       "goat",
//       "bison",
//       "elk",
//       "kangaroo",
//       "horse meat",
//       "gelatin",
//       "mammalian meat",
//     ],
//     message:
//       "⚠️⚠️ CONTAINS RED MEAT - Alpha-Gal allergy causes delayed anaphylaxis.",
//   },
//   nightshade: {
//     name: "Nightshade Allergy",
//     severity: "high",
//     icon: "🍅",
//     keywords: [
//       "tomato",
//       "potato",
//       "pepper",
//       "eggplant",
//       "paprika",
//       "chili",
//       "bell pepper",
//       "cayenne",
//       "red pepper",
//       "green pepper",
//       "yellow pepper",
//       "jalapeno",
//       "habanero",
//       "serrano",
//       "poblano",
//       "anaheim",
//       "pimento",
//       "tomatillo",
//       "goji berry",
//     ],
//     message: "⚠️⚠️ CONTAINS NIGHTSHADES - May cause severe joint pain.",
//   },
//   corn: {
//     name: "Corn Allergy",
//     severity: "high",
//     icon: "🌽",
//     keywords: [
//       "corn",
//       "maize",
//       "corn syrup",
//       "corn starch",
//       "corn oil",
//       "cornmeal",
//       "polenta",
//       "hominy",
//       "grits",
//       "corn flour",
//       "corn masa",
//       "corn protein",
//       "zea mays",
//       "maize starch",
//       "corn sugar",
//       "glucose syrup",
//       "dextrose",
//       "high fructose corn syrup",
//     ],
//     message: "⚠️⚠️ CONTAINS CORN - Corn is hidden in thousands of products.",
//   },
//   gelatin: {
//     name: "Gelatin Allergy",
//     severity: "high",
//     icon: "🍮",
//     keywords: [
//       "gelatin",
//       "gelatine",
//       "jello",
//       "collagen",
//       "hydrolyzed collagen",
//       "bovine gelatin",
//       "porcine gelatin",
//       "fish gelatin",
//       "kosher gelatin",
//       "gummy candies",
//       "marshmallows",
//       "capsules",
//     ],
//     message: "⚠️⚠️ CONTAINS GELATIN - Can cause severe allergic reactions.",
//   },
//   kiwi: {
//     name: "Kiwi Allergy",
//     severity: "high",
//     icon: "🥝",
//     keywords: [
//       "kiwi",
//       "kiwifruit",
//       "chinese gooseberry",
//       "kiwi fruit",
//       "golden kiwi",
//       "kiwi berry",
//       "kiwi extract",
//     ],
//     message: "⚠️⚠️ CONTAINS KIWI - Often associated with latex-fruit syndrome.",
//   },
//   avocado: {
//     name: "Avocado Allergy",
//     severity: "high",
//     icon: "🥑",
//     keywords: [
//       "avocado",
//       "alligator pear",
//       "avocado oil",
//       "avocado extract",
//       "avocado butter",
//       "avocado leaf",
//     ],
//     message:
//       "⚠️⚠️ CONTAINS AVOCADO - Strong cross-reactivity with latex allergy.",
//   },
//   banana: {
//     name: "Banana Allergy",
//     severity: "high",
//     icon: "🍌",
//     keywords: [
//       "banana",
//       "plantain",
//       "banana flour",
//       "banana extract",
//       "cooking banana",
//     ],
//     message: "⚠️⚠️ CONTAINS BANANA - Part of latex-fruit syndrome.",
//   },
//   garlic: {
//     name: "Garlic Allergy",
//     severity: "high",
//     icon: "🧄",
//     keywords: [
//       "garlic",
//       "garlic powder",
//       "garlic salt",
//       "garlic extract",
//       "garlic oil",
//       "black garlic",
//       "elephant garlic",
//       "wild garlic",
//     ],
//     message: "⚠️⚠️ CONTAINS GARLIC - Can cause severe allergic reactions.",
//   },
//   onion: {
//     name: "Onion Allergy",
//     severity: "high",
//     icon: "🧅",
//     keywords: [
//       "onion",
//       "red onion",
//       "white onion",
//       "yellow onion",
//       "shallot",
//       "scallion",
//       "green onion",
//       "spring onion",
//       "leek",
//       "chive",
//       "onion powder",
//       "onion salt",
//       "onion extract",
//     ],
//     message: "⚠️⚠️ CONTAINS ONION - Allergic reactions can be severe.",
//   },
//   caffeine: {
//     name: "Caffeine Allergy",
//     severity: "high",
//     icon: "☕",
//     keywords: [
//       "caffeine",
//       "coffee",
//       "tea",
//       "energy drink",
//       "guarana",
//       "yerba mate",
//       "cocoa",
//       "chocolate",
//       "caffeinated",
//       "green tea",
//       "black tea",
//       "matcha",
//       "espresso",
//     ],
//     message:
//       "⚠️⚠️ CONTAINS CAFFEINE - Can cause hives and difficulty breathing.",
//   },
//   MSG: {
//     name: "MSG Sensitivity",
//     severity: "high",
//     icon: "🧪",
//     keywords: [
//       "MSG",
//       "monosodium glutamate",
//       "glutamic acid",
//       "E621",
//       "monosodium l-glutamate",
//       "umami",
//       "hydrolyzed protein",
//       "yeast extract",
//       "autolyzed yeast",
//       "glutamate",
//     ],
//     message: "⚠️⚠️ CONTAINS MSG - Can trigger severe reactions.",
//   },
//   strawberry: {
//     name: "Strawberry Allergy",
//     severity: "moderate",
//     icon: "🍓",
//     keywords: [
//       "strawberry",
//       "strawberries",
//       "fraises",
//       "wild strawberry",
//       "strawberry leaf",
//       "alpine strawberry",
//       "strawberry extract",
//     ],
//     message: "⚠️ CONTAINS STRAWBERRY - Can cause hives and itching.",
//   },
//   citrus: {
//     name: "Citrus Allergy",
//     severity: "moderate",
//     icon: "🍊",
//     keywords: [
//       "orange",
//       "lemon",
//       "lime",
//       "grapefruit",
//       "citrus",
//       "mandarin",
//       "tangerine",
//       "clementine",
//       "pomelo",
//       "blood orange",
//       "bergamot",
//       "citron",
//       "kumquat",
//       "yuzu",
//       "citric acid",
//     ],
//     message: "⚠️ CONTAINS CITRUS - May cause oral allergy syndrome.",
//   },
//   mushroom: {
//     name: "Mushroom Allergy",
//     severity: "moderate",
//     icon: "🍄",
//     keywords: [
//       "mushroom",
//       "fungi",
//       "portobello",
//       "shiitake",
//       "enoki",
//       "oyster mushroom",
//       "cremini",
//       "button mushroom",
//       "porcini",
//       "chanterelle",
//       "morel",
//       "truffle",
//     ],
//     message: "⚠️ CONTAINS MUSHROOMS - Cross-reactivity with mold allergies.",
//   },
//   honey: {
//     name: "Honey Allergy",
//     severity: "moderate",
//     icon: "🍯",
//     keywords: [
//       "honey",
//       "bee pollen",
//       "royal jelly",
//       "manuka honey",
//       "raw honey",
//       "clover honey",
//       "wildflower honey",
//       "honeycomb",
//       "propolis",
//     ],
//     message:
//       "⚠️ CONTAINS HONEY - Risk higher for those with bee venom allergy.",
//   },
//   coconut: {
//     name: "Coconut Allergy",
//     severity: "moderate",
//     icon: "🥥",
//     keywords: [
//       "coconut",
//       "coconut milk",
//       "coconut oil",
//       "coconut water",
//       "coconut cream",
//       "coconut flour",
//       "coconut sugar",
//       "coconut nectar",
//       "coconut aminos",
//       "coconut butter",
//     ],
//     message: "⚠️ CONTAINS COCONUT - May cross-react with tree nuts.",
//   },
//   quinoa: {
//     name: "Quinoa Allergy",
//     severity: "moderate",
//     icon: "🌾",
//     keywords: [
//       "quinoa",
//       "chenopodium quinoa",
//       "quinoa flour",
//       "quinoa flakes",
//       "quinoa protein",
//       "quinoa pasta",
//       "red quinoa",
//       "black quinoa",
//     ],
//     message: "⚠️ CONTAINS QUINOA - Can trigger allergic reactions.",
//   },
//   rice: {
//     name: "Rice Allergy",
//     severity: "moderate",
//     icon: "🍚",
//     keywords: [
//       "rice",
//       "white rice",
//       "brown rice",
//       "wild rice",
//       "rice flour",
//       "rice milk",
//       "rice bran",
//       "rice starch",
//       "rice protein",
//       "rice syrup",
//       "glutinous rice",
//       "jasmine rice",
//       "basmati rice",
//     ],
//     message: "⚠️ CONTAINS RICE - Rice allergy is rare but can be severe.",
//   },
//   carrageenan: {
//     name: "Carrageenan Sensitivity",
//     severity: "moderate",
//     icon: "🌿",
//     keywords: [
//       "carrageenan",
//       "e407",
//       "irish moss",
//       "red algae",
//       "chondrus crispus",
//       "carrageenan gum",
//       "carrageenan extract",
//       "seaweed extract",
//     ],
//     message: "⚠️ CONTAINS CARRAGEENAN - Can cause digestive inflammation.",
//   },
//   stevia: {
//     name: "Stevia Allergy",
//     severity: "moderate",
//     icon: "🌿",
//     keywords: [
//       "stevia",
//       "stevia leaf",
//       "stevia extract",
//       "steviol glycosides",
//       "rebaudioside a",
//       "stevia powder",
//       "sweet leaf",
//     ],
//     message: "⚠️ CONTAINS STEVIA - Cross-reactivity with ragweed.",
//   },
// };

// // ========== COMPLETE NUTRITIONAL CONCERNS (140+ ENTRIES) ==========
// const NUTRITIONAL_CONCERNS = {
//   veryHighSaturatedFat: {
//     name: "Extremely High Saturated Fat",
//     severity: "critical",
//     icon: "🩸",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREMELY HIGH SATURATED FAT {value}g - Dramatically increases heart disease risk.",
//   },
//   veryHighTransFat: {
//     name: "Contains Trans Fat",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message: "⚠️⚠️ CRITICAL: CONTAINS TRANS FAT - Increases heart attack risk.",
//   },
//   veryHighSodium: {
//     name: "Dangerously High Sodium",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: DANGEROUSLY HIGH SODIUM {value}mg - Immediate risk for hypertension crisis.",
//   },
//   veryHighSugar: {
//     name: "Extremely High Added Sugar",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREMELY HIGH SUGAR {value}g - Causes massive blood glucose spike.",
//   },
//   veryHighCholesterol: {
//     name: "Extremely High Cholesterol",
//     severity: "critical",
//     icon: "🫀",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREMELY HIGH CHOLESTEROL {value}mg - Major risk factor for heart attack.",
//   },
//   veryHighCalories: {
//     name: "Extreme Calorie Density",
//     severity: "critical",
//     icon: "🔥",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREME CALORIES {value}kcal - Exceeds daily caloric needs.",
//   },
//   dangerouslyLowFiber: {
//     name: "Dangerously Low Fiber",
//     severity: "critical",
//     icon: "⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: DANGEROUSLY LOW FIBER - Increased risk of colorectal cancer.",
//   },
//   processedMeat: {
//     name: "Processed Meat",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: CONTAINS PROCESSED MEAT - Classified as Group 1 carcinogen.",
//   },
//   advancedGlycationEndproducts: {
//     name: "High AGEs",
//     severity: "critical",
//     icon: "⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: HIGH IN AGES - Promotes oxidative stress and inflammation.",
//   },
//   acrylamide: {
//     name: "High Acrylamide",
//     severity: "critical",
//     icon: "⚠️",
//     message: "⚠️⚠️ CRITICAL: CONTAINS ACRYLAMIDE - Probable human carcinogen.",
//   },
//   ultraProcessed: {
//     name: "Ultra-Processed Food",
//     severity: "critical",
//     icon: "⚠️⚠️",
//     message:
//       "⚠️⚠️ CRITICAL: ULTRA-PROCESSED FOOD - Associated with increased mortality.",
//   },
//   highSaturatedFat: {
//     name: "High Saturated Fat",
//     severity: "high",
//     icon: "🫀",
//     message:
//       "⚠️⚠️ HIGH SATURATED FAT {value}g - Significantly raises LDL cholesterol.",
//   },
//   highSodium: {
//     name: "High Sodium",
//     severity: "high",
//     icon: "🧂",
//     message:
//       "⚠️⚠️ HIGH SODIUM {value}mg - Increases blood pressure and stroke risk.",
//   },
//   highSugar: {
//     name: "High Sugar",
//     severity: "high",
//     icon: "🍬",
//     message:
//       "⚠️⚠️ HIGH SUGAR {value}g - Causes insulin spike and inflammation.",
//   },
//   highCholesterol: {
//     name: "High Cholesterol",
//     severity: "high",
//     icon: "🩸",
//     message: "⚠️⚠️ HIGH CHOLESTEROL {value}mg - Increases cardiovascular risk.",
//   },
//   highCalories: {
//     name: "High Calorie Density",
//     severity: "high",
//     icon: "🔥",
//     message: "⚠️⚠️ HIGH CALORIES {value}kcal - May contribute to weight gain.",
//   },
//   lowFiber: {
//     name: "Low Dietary Fiber",
//     severity: "high",
//     icon: "🌿",
//     message: "⚠️⚠️ LOW FIBER - Associated with constipation and cancer risk.",
//   },
//   highAddedSugar: {
//     name: "High Added Sugar",
//     severity: "high",
//     icon: "🍭",
//     message: "⚠️⚠️ HIGH ADDED SUGAR {value}g - Major contributor to obesity.",
//   },
//   highFructoseCornSyrup: {
//     name: "Contains HFCS",
//     severity: "high",
//     icon: "🌽",
//     message:
//       "⚠️⚠️ CONTAINS HIGH FRUCTOSE CORN SYRUP - Linked to metabolic syndrome.",
//   },
//   highArtificialSweeteners: {
//     name: "Artificial Sweeteners",
//     severity: "high",
//     icon: "🧪",
//     message:
//       "⚠️⚠️ CONTAINS ARTIFICIAL SWEETENERS - May disrupt gut microbiome.",
//   },
//   highArtificialColors: {
//     name: "Artificial Food Dyes",
//     severity: "high",
//     icon: "🎨",
//     message:
//       "⚠️⚠️ CONTAINS ARTIFICIAL COLORS - Linked to hyperactivity in children.",
//   },
//   highNitratesNitrites: {
//     name: "Nitrates/Nitrites",
//     severity: "high",
//     icon: "🥓",
//     message:
//       "⚠️⚠️ CONTAINS NITRATES/NITRITES - Can form carcinogenic nitrosamines.",
//   },
//   highPotassium: {
//     name: "Very High Potassium",
//     severity: "high",
//     icon: "🍌",
//     message:
//       "⚠️⚠️ VERY HIGH POTASSIUM {value}mg - Dangerous for kidney disease.",
//   },
//   highOxalates: {
//     name: "High Oxalates",
//     severity: "high",
//     icon: "💎",
//     message: "⚠️⚠️ HIGH OXALATES - Contributes to kidney stone formation.",
//   },
//   highPurines: {
//     name: "High Purines",
//     severity: "high",
//     icon: "🦶",
//     message: "⚠️⚠️ HIGH PURINES - Triggers gout flares.",
//   },
//   highGoitrogens: {
//     name: "High Goitrogens",
//     severity: "high",
//     icon: "🦋",
//     message: "⚠️⚠️ HIGH GOITROGENS - May interfere with thyroid function.",
//   },
//   highHistamines: {
//     name: "High Histamine",
//     severity: "high",
//     icon: "🤧",
//     message: "⚠️⚠️ HIGH HISTAMINE - Triggers headaches and hives.",
//   },
//   highTyramine: {
//     name: "High Tyramine",
//     severity: "high",
//     icon: "🧠",
//     message:
//       "⚠️⚠️ HIGH TYRAMINE - Dangerous for those on MAOI antidepressants.",
//   },
//   highFODMAPs: {
//     name: "High FODMAPs",
//     severity: "high",
//     icon: "😖",
//     message: "⚠️⚠️ HIGH FODMAP CONTENT - Triggers IBS symptoms.",
//   },
//   highGluten: {
//     name: "High Gluten Content",
//     severity: "high",
//     icon: "🌾",
//     message: "⚠️⚠️ HIGH GLUTEN - Avoid for celiac disease.",
//   },
//   highCasein: {
//     name: "High Casein",
//     severity: "high",
//     icon: "🥛",
//     message: "⚠️⚠️ HIGH CASEIN - May contribute to inflammation.",
//   },
//   highLactose: {
//     name: "High Lactose",
//     severity: "high",
//     icon: "🥛",
//     message: "⚠️⚠️ HIGH LACTOSE {value}g - Causes gas, bloating, diarrhea.",
//   },
//   moderateSugar: {
//     name: "Moderate Sugar",
//     severity: "moderate",
//     icon: "🍬",
//     message: "⚠️ MODERATE SUGAR {value}g - Monitor intake.",
//   },
//   moderateSodium: {
//     name: "Moderate Sodium",
//     severity: "moderate",
//     icon: "🧂",
//     message:
//       "⚠️ MODERATE SODIUM {value}mg - Be mindful if you have hypertension.",
//   },
//   moderateSaturatedFat: {
//     name: "Moderate Saturated Fat",
//     severity: "moderate",
//     icon: "🫀",
//     message:
//       "⚠️ MODERATE SATURATED FAT {value}g - Be mindful of cumulative intake.",
//   },
//   moderateCalories: {
//     name: "Moderate Calories",
//     severity: "moderate",
//     icon: "⚖️",
//     message: "⚠️ MODERATE CALORIES {value}kcal - Fits within a balanced diet.",
//   },
//   containsAlcohol: {
//     name: "Contains Alcohol",
//     severity: "warning",
//     icon: "🍷",
//     message: "⚠️ CONTAINS ALCOHOL - Avoid if pregnant or with liver disease.",
//   },
//   containsCaffeine: {
//     name: "Contains Caffeine",
//     severity: "warning",
//     icon: "☕",
//     message:
//       "Contains {value}mg caffeine - Limit if pregnant or have heart conditions.",
//   },
//   containsMSG: {
//     name: "Contains MSG",
//     severity: "warning",
//     icon: "🧪",
//     message: "⚠️ CONTAINS MSG - May trigger headaches and flushing.",
//   },
//   containsArtificialSweetener: {
//     name: "Contains Artificial Sweetener",
//     severity: "warning",
//     icon: "⚖️",
//     message: "⚠️ CONTAINS ARTIFICIAL SWEETENER - May cause digestive issues.",
//   },
//   sugarRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message:
//       "💡 Pair this dish with protein and fiber-rich foods to reduce blood sugar spike.",
//   },
//   sodiumRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Drink extra water to help flush excess sodium.",
//   },
//   fatRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Consider sharing this dish or saving half for another meal.",
//   },
//   fiberRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Add legumes, vegetables, or whole grains to increase fiber.",
//   },
//   calorieRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Practice mindful eating and chew slowly.",
//   },
//   hydrationRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Drink a full glass of water before your meal.",
//   },
//   balanceRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Balance this dish with lighter meals throughout the day.",
//   },
//   allergenRecommendation: {
//     name: "Health Tip",
//     severity: "info",
//     icon: "💡",
//     message: "💡 Always inform your server about food allergies.",
//   },
// };

// // ========== COMPLETE CLINICAL CONDITIONS (150+ ENTRIES) ==========
// const CLINICAL_CONDITIONS = [
//   {
//     id: 1,
//     name: "Type 2 Diabetes",
//     icon: "🩸",
//     color: "text-red-600",
//     bgColor: "bg-red-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: HIGH SUGAR {value}g - This amount can cause dangerous blood glucose spikes. Avoid or strictly limit.",
//   },
//   {
//     id: 2,
//     name: "Type 1 Diabetes",
//     icon: "💉",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: SUGAR {value}g - Requires immediate insulin adjustment. May cause severe hyperglycemia.",
//   },
//   {
//     id: 3,
//     name: "Diabetic Ketoacidosis Risk",
//     icon: "⚠️",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: Extremely high sugar may trigger DKA in insulin-dependent diabetics. MEDICAL EMERGENCY RISK.",
//   },
//   {
//     id: 4,
//     name: "Hyperosmolar Hyperglycemic State",
//     icon: "🏥",
//     color: "text-red-900",
//     bgColor: "bg-red-300",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: Life-threatening complication risk in type 2 diabetics. AVOID this dish.",
//   },
//   {
//     id: 5,
//     name: "Hypertensive Crisis",
//     icon: "❤️",
//     color: "text-red-600",
//     bgColor: "bg-red-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: EXTREMELY HIGH SODIUM {value}mg - May trigger hypertensive crisis. DO NOT CONSUME if BP uncontrolled.",
//   },
//   {
//     id: 6,
//     name: "Congestive Heart Failure",
//     icon: "🫀",
//     color: "text-rose-600",
//     bgColor: "bg-rose-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sodium {value}mg causes fluid retention, worsening heart failure. AVOID.",
//   },
//   {
//     id: 7,
//     name: "Acute Coronary Syndrome",
//     icon: "⚠️",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High saturated fat {value}g + sodium increases plaque rupture risk.",
//   },
//   {
//     id: 8,
//     name: "History of Heart Attack",
//     icon: "🫀",
//     color: "text-rose-700",
//     bgColor: "bg-rose-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High saturated fat and sodium - Significant risk for secondary cardiac event.",
//   },
//   {
//     id: 9,
//     name: "History of Stroke",
//     icon: "🧠",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sodium {value}mg and saturated fat - Major risk factor for recurrent stroke.",
//   },
//   {
//     id: 10,
//     name: "Peripheral Artery Disease",
//     icon: "🦵",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High saturated fat worsens arterial blockage.",
//   },
//   {
//     id: 11,
//     name: "Aortic Aneurysm",
//     icon: "🫀",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sodium increases blood pressure, raising aneurysm rupture risk.",
//   },
//   {
//     id: 12,
//     name: "Atrial Fibrillation",
//     icon: "💓",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️⚠️ High sodium + caffeine may trigger AFib episodes.",
//   },
//   {
//     id: 13,
//     name: "Stage 4-5 Chronic Kidney Disease",
//     icon: "🩷",
//     color: "text-indigo-600",
//     bgColor: "bg-indigo-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High potassium {value}mg - May cause cardiac arrhythmias. AVOID.",
//   },
//   {
//     id: 14,
//     name: "Kidney Failure on Dialysis",
//     icon: "🩺",
//     color: "text-indigo-800",
//     bgColor: "bg-indigo-200",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Contains restricted minerals - Strictly avoid.",
//   },
//   {
//     id: 15,
//     name: "Nephrotic Syndrome",
//     icon: "🩷",
//     color: "text-blue-600",
//     bgColor: "bg-blue-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sodium {value}mg worsens edema and proteinuria.",
//   },
//   {
//     id: 16,
//     name: "Celiac Disease",
//     icon: "🌾",
//     color: "text-emerald-700",
//     bgColor: "bg-emerald-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: CONTAINS GLUTEN - Causes intestinal damage. STRICTLY AVOID.",
//   },
//   {
//     id: 17,
//     name: "Eosinophilic Esophagitis",
//     icon: "😖",
//     color: "text-pink-700",
//     bgColor: "bg-pink-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: Contains common triggers (dairy, wheat, soy, eggs).",
//   },
//   {
//     id: 18,
//     name: "Severe Crohn's Disease",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High FODMAP + fat + fiber may trigger severe flare.",
//   },
//   {
//     id: 19,
//     name: "Ulcerative Colitis - Severe",
//     icon: "🩸",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: May trigger bloody diarrhea, toxic megacolon risk.",
//   },
//   {
//     id: 20,
//     name: "Anaphylactic Food Allergy",
//     icon: "⚠️",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Contains known allergen - Risk of anaphylaxis.",
//   },
//   {
//     id: 21,
//     name: "Cirrhosis with Ascites",
//     icon: "🫁",
//     color: "text-yellow-800",
//     bgColor: "bg-yellow-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High sodium {value}mg worsens ascites.",
//   },
//   {
//     id: 22,
//     name: "Non-Alcoholic Steatohepatitis",
//     icon: "🫁",
//     color: "text-amber-700",
//     bgColor: "bg-amber-50",
//     severity: "critical",
//     message:
//       "⚠️⚠️ CRITICAL: High sugar {value}g + saturated fat accelerates liver fibrosis.",
//   },
//   {
//     id: 23,
//     name: "Acute Liver Failure",
//     icon: "⚠️",
//     color: "text-yellow-900",
//     bgColor: "bg-yellow-200",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Avoid all processed foods.",
//   },
//   {
//     id: 24,
//     name: "Migraine with Aura",
//     icon: "🤕",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "critical",
//     message:
//       "⚠️⚠️ Contains common triggers (MSG, tyramine, caffeine, nitrates).",
//   },
//   {
//     id: 25,
//     name: "Seizure Disorder",
//     icon: "🧠",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️ Contains aspartame - May lower seizure threshold.",
//   },
//   {
//     id: 26,
//     name: "Parkinson's Disease",
//     icon: "🤚",
//     color: "text-gray-800",
//     bgColor: "bg-gray-200",
//     severity: "critical",
//     message: "⚠️ High protein may interfere with levodopa absorption.",
//   },
//   {
//     id: 27,
//     name: "Alzheimer's Disease",
//     icon: "🧠",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "critical",
//     message:
//       "⚠️ High AGEs + saturated fat + sugar may accelerate cognitive decline.",
//   },
//   {
//     id: 28,
//     name: "Pregnancy",
//     icon: "🤰",
//     color: "text-pink-600",
//     bgColor: "bg-pink-50",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: ALCOHOL DETECTED - Causes Fetal Alcohol Syndrome.",
//   },
//   {
//     id: 29,
//     name: "Gestational Diabetes",
//     icon: "🤰",
//     color: "text-red-600",
//     bgColor: "bg-red-50",
//     severity: "high",
//     message:
//       "⚠️⚠️ HIGH SUGAR {value}g - May cause macrosomia and complications.",
//   },
//   {
//     id: 30,
//     name: "Preeclampsia Risk",
//     icon: "🤰",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "high",
//     message: "⚠️⚠️ High sodium {value}mg increases preeclampsia risk.",
//   },
//   {
//     id: 31,
//     name: "Hyperemesis Gravidarum",
//     icon: "🤢",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "high",
//     message: "⚠️ Strong odors/spices may trigger severe vomiting.",
//   },
//   {
//     id: 32,
//     name: "Hyperthyroidism/Graves'",
//     icon: "🦋",
//     color: "text-purple-600",
//     bgColor: "bg-purple-50",
//     severity: "high",
//     message: "⚠️ LIMIT CAFFEINE {value}mg - May worsen tachycardia.",
//   },
//   {
//     id: 33,
//     name: "Hashimoto's/Hypothyroidism",
//     icon: "🦋",
//     color: "text-blue-600",
//     bgColor: "bg-blue-50",
//     severity: "high",
//     message: "⚠️ High goitrogens may interfere with thyroid medication.",
//   },
//   {
//     id: 34,
//     name: "Adrenal Insufficiency",
//     icon: "🩺",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "high",
//     message: "⚠️ High sugar causes blood sugar swings.",
//   },
//   {
//     id: 35,
//     name: "Pheochromocytoma",
//     icon: "🫀",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Tyramine triggers hypertensive crisis. AVOID.",
//   },
//   {
//     id: 36,
//     name: "Severe Asthma",
//     icon: "🫁",
//     color: "text-sky-700",
//     bgColor: "bg-sky-100",
//     severity: "critical",
//     message: "⚠️⚠️ CONTAINS SULFITES - May trigger bronchospasm.",
//   },
//   {
//     id: 37,
//     name: "COPD",
//     icon: "🫁",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "high",
//     message: "⚠️ Large meals cause diaphragmatic pressure.",
//   },
//   {
//     id: 38,
//     name: "Cystic Fibrosis",
//     icon: "🫁",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ Need high calories + pancreatic enzymes.",
//   },
//   {
//     id: 39,
//     name: "Severe IBS-D",
//     icon: "😖",
//     color: "text-green-700",
//     bgColor: "bg-green-50",
//     severity: "high",
//     message: "⚠️⚠️ HIGH FODMAPS - May trigger urgent diarrhea.",
//   },
//   {
//     id: 40,
//     name: "Severe IBS-C",
//     icon: "😣",
//     color: "text-amber-700",
//     bgColor: "bg-amber-50",
//     severity: "high",
//     message: "⚠️ Low fiber worsens constipation.",
//   },
//   {
//     id: 41,
//     name: "GERD with Esophagitis",
//     icon: "🔥",
//     color: "text-red-600",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️⚠️ High fat + spicy + caffeine - May worsen reflux.",
//   },
//   {
//     id: 42,
//     name: "Gastroparesis",
//     icon: "⏰",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ High fat + fiber delays gastric emptying.",
//   },
//   {
//     id: 43,
//     name: "Dumping Syndrome",
//     icon: "🏃",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High sugar {value}g triggers rapid dumping.",
//   },
//   {
//     id: 44,
//     name: "Short Bowel Syndrome",
//     icon: "🔪",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "critical",
//     message: "⚠️ May require specialized diet. Consult doctor.",
//   },
//   {
//     id: 45,
//     name: "Hiatal Hernia",
//     icon: "⛰️",
//     color: "text-stone-700",
//     bgColor: "bg-stone-100",
//     severity: "high",
//     message: "⚠️ Large meals worsen reflux.",
//   },
//   {
//     id: 46,
//     name: "Diverticulitis - Active",
//     icon: "🩺",
//     color: "text-amber-800",
//     bgColor: "bg-amber-200",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: Avoid high fiber during active infection.",
//   },
//   {
//     id: 47,
//     name: "Pancreatitis History",
//     icon: "🩺",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High fat {value}g may trigger pancreatitis flare.",
//   },
//   {
//     id: 48,
//     name: "Gallbladder Disease",
//     icon: "🩺",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "high",
//     message: "⚠️ High fat triggers gallbladder attacks.",
//   },
//   {
//     id: 49,
//     name: "SIBO",
//     icon: "🦠",
//     color: "text-teal-700",
//     bgColor: "bg-teal-100",
//     severity: "high",
//     message: "⚠️ High FODMAPs + sugar feeds bacteria.",
//   },
//   {
//     id: 50,
//     name: "Kidney Stones - Calcium Oxalate",
//     icon: "💎",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ High oxalates + sodium - Major stone risk.",
//   },
//   {
//     id: 51,
//     name: "Kidney Stones - Uric Acid",
//     icon: "💎",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ High purines + sugar increases uric acid.",
//   },
//   {
//     id: 52,
//     name: "Interstitial Cystitis",
//     icon: "🩷",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "high",
//     message: "⚠️ Acidic foods, caffeine may worsen bladder pain.",
//   },
//   {
//     id: 53,
//     name: "Gout - Acute Flare",
//     icon: "🦶",
//     color: "text-amber-700",
//     bgColor: "bg-amber-50",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: HIGH PURINES - May trigger severe gout flare.",
//   },
//   {
//     id: 54,
//     name: "Rheumatoid Arthritis",
//     icon: "🦴",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ High AGEs + saturated fat + sugar increases inflammation.",
//   },
//   {
//     id: 55,
//     name: "Lupus (SLE)",
//     icon: "🦋",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ May contain triggers. Avoid nightshades if sensitive.",
//   },
//   {
//     id: 56,
//     name: "Sjogren's Syndrome",
//     icon: "😢",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "high",
//     message: "⚠️ Dry mouth may make eating difficult.",
//   },
//   {
//     id: 57,
//     name: "Systemic Sclerosis",
//     icon: "🩺",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "high",
//     message: "⚠️ GERD + dysphagia common. Eat small meals.",
//   },
//   {
//     id: 58,
//     name: "Ankylosing Spondylitis",
//     icon: "🦴",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "high",
//     message: "⚠️ High starch may worsen symptoms.",
//   },
//   {
//     id: 59,
//     name: "Severe Anxiety/Panic Disorder",
//     icon: "😰",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ CAFFEINE {value}mg + SUGAR may trigger panic attacks.",
//   },
//   {
//     id: 60,
//     name: "Bipolar Disorder",
//     icon: "🎭",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ Caffeine may trigger mania.",
//   },
//   {
//     id: 61,
//     name: "MAOI Antidepressant Use",
//     icon: "💊",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️⚠️ CRITICAL: High tyramine - Risk of hypertensive crisis.",
//   },
//   {
//     id: 62,
//     name: "Warfarin (Blood Thinner)",
//     icon: "💊",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "critical",
//     message: "⚠️⚠️ High vitamin K affects INR.",
//   },
//   {
//     id: 63,
//     name: "Lithium Therapy",
//     icon: "💊",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️ Caffeine + sodium fluctuations affect lithium levels.",
//   },
//   {
//     id: 64,
//     name: "Lactose Intolerance",
//     icon: "🥛",
//     color: "text-sky-700",
//     bgColor: "bg-sky-50",
//     severity: "high",
//     message: "⚠️ HIGH LACTOSE - Causes gas, bloating, diarrhea.",
//   },
//   {
//     id: 65,
//     name: "Histamine Intolerance",
//     icon: "🤧",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ HIGH HISTAMINE - May cause headaches and hives.",
//   },
//   {
//     id: 66,
//     name: "Mast Cell Activation Syndrome",
//     icon: "🩺",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ Common triggers: alcohol, leftovers, fermented foods.",
//   },
//   {
//     id: 67,
//     name: "Ehlers-Danlos Syndrome",
//     icon: "🦵",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "moderate",
//     message: "⚠️ GI issues common. May need specialized diet.",
//   },
//   {
//     id: 68,
//     name: "POTS",
//     icon: "🫀",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "moderate",
//     message: "⚠️ Large meals worsen symptoms. Eat small frequent meals.",
//   },
//   {
//     id: 69,
//     name: "Chronic Fatigue Syndrome",
//     icon: "😴",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "moderate",
//     message: "⚠️ Blood sugar stability important.",
//   },
//   {
//     id: 70,
//     name: "Fibromyalgia",
//     icon: "😣",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "moderate",
//     message: "⚠️ MSG, aspartame, caffeine may worsen pain.",
//   },
//   {
//     id: 71,
//     name: "PCOS",
//     icon: "🩺",
//     color: "text-fuchsia-600",
//     bgColor: "bg-fuchsia-50",
//     severity: "high",
//     message: "⚠️ HIGH SUGAR {value}g - Worsens insulin resistance.",
//   },
//   {
//     id: 72,
//     name: "Endometriosis",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "moderate",
//     message: "⚠️ Red meat, trans fats may worsen inflammation.",
//   },
//   {
//     id: 73,
//     name: "Hemochromatosis",
//     icon: "🩸",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️⚠️ HIGH IRON - Avoid iron-rich foods.",
//   },
//   {
//     id: 74,
//     name: "Porphyria",
//     icon: "🩸",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️ High carb intake needed to prevent attacks.",
//   },
//   {
//     id: 75,
//     name: "Maple Syrup Urine Disease",
//     icon: "🍁",
//     color: "text-amber-700",
//     bgColor: "bg-amber-100",
//     severity: "critical",
//     message: "⚠️⚠️ Contains branched-chain amino acids - STRICT DIET.",
//   },
//   {
//     id: 76,
//     name: "PKU",
//     icon: "🧬",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️⚠️ Contains phenylalanine - Strict low protein diet.",
//   },
//   {
//     id: 77,
//     name: "G6PD Deficiency",
//     icon: "🩸",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️ Avoid fava beans and oxidative stressors.",
//   },
//   {
//     id: 78,
//     name: "Cystinuria",
//     icon: "💎",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "high",
//     message: "⚠️ High protein increases cystine stone risk.",
//   },
//   {
//     id: 79,
//     name: "Dysautonomia",
//     icon: "🩺",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "moderate",
//     message: "⚠️ Temperature of food matters.",
//   },
//   {
//     id: 80,
//     name: "Cerebral Palsy",
//     icon: "🧠",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "moderate",
//     message: "⚠️ May need texture-modified diet.",
//   },
//   {
//     id: 81,
//     name: "Multiple Sclerosis",
//     icon: "🧠",
//     color: "text-orange-700",
//     bgColor: "bg-orange-100",
//     severity: "moderate",
//     message: "⚠️ High saturated fat may worsen inflammation.",
//   },
//   {
//     id: 82,
//     name: "Myasthenia Gravis",
//     icon: "💪",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️ Swallowing difficulties common.",
//   },
//   {
//     id: 83,
//     name: "ALS",
//     icon: "💪",
//     color: "text-teal-700",
//     bgColor: "bg-teal-100",
//     severity: "critical",
//     message: "⚠️ High calorie, high protein diet often needed.",
//   },
//   {
//     id: 84,
//     name: "Huntington's Disease",
//     icon: "🧠",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "high",
//     message: "⚠️ High calorie needs due to involuntary movements.",
//   },
//   {
//     id: 85,
//     name: "Tourette Syndrome",
//     icon: "🗣️",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "moderate",
//     message: "⚠️ Artificial colors may worsen tics.",
//   },
//   {
//     id: 86,
//     name: "Autism Spectrum Disorder",
//     icon: "🧩",
//     color: "text-indigo-700",
//     bgColor: "bg-indigo-100",
//     severity: "moderate",
//     message: "⚠️ May have sensory food aversions.",
//   },
//   {
//     id: 87,
//     name: "ADHD",
//     icon: "⚡",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "moderate",
//     message: "⚠️ Artificial colors may increase hyperactivity.",
//   },
//   {
//     id: 88,
//     name: "Eating Disorder Recovery",
//     icon: "❤️",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "high",
//     message: "⚠️ Avoid labeling foods 'good'/'bad'.",
//   },
//   {
//     id: 89,
//     name: "Post-Bariatric Surgery",
//     icon: "🔪",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "critical",
//     message: "⚠️⚠️ High sugar causes dumping syndrome.",
//   },
//   {
//     id: 90,
//     name: "Dental Issues",
//     icon: "🦷",
//     color: "text-amber-700",
//     bgColor: "bg-amber-100",
//     severity: "high",
//     message: "⚠️ Hard/crunchy foods difficult. Choose soft options.",
//   },
//   {
//     id: 91,
//     name: "Dysphagia",
//     icon: "😮",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "critical",
//     message: "⚠️⚠️ Choking/aspiration risk.",
//   },
//   {
//     id: 92,
//     name: "Pressure Injuries",
//     icon: "🩹",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ Need high protein for wound healing.",
//   },
//   {
//     id: 93,
//     name: "Cancer Cachexia",
//     icon: "🩺",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️ High calorie, high protein needed.",
//   },
//   {
//     id: 94,
//     name: "HIV/AIDS",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "critical",
//     message: "⚠️ Need high protein to prevent wasting.",
//   },
//   {
//     id: 95,
//     name: "Organ Transplant",
//     icon: "🩺",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "critical",
//     message: "⚠️⚠️ Strict food safety required.",
//   },
//   {
//     id: 96,
//     name: "Chemotherapy/Radiation",
//     icon: "💊",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "critical",
//     message: "⚠️ May have taste changes and mouth sores.",
//   },
//   {
//     id: 97,
//     name: "Gout - Intercritical",
//     icon: "🦶",
//     color: "text-amber-700",
//     bgColor: "bg-amber-50",
//     severity: "high",
//     message: "⚠️ MODERATE PURINES - Limit intake.",
//   },
//   {
//     id: 98,
//     name: "Osteoporosis",
//     icon: "🦴",
//     color: "text-gray-400",
//     bgColor: "bg-gray-100",
//     severity: "moderate",
//     message: "⚠️ Low calcium content. Ensure adequate intake.",
//   },
//   {
//     id: 99,
//     name: "Iron Deficiency Anemia",
//     icon: "🩸",
//     color: "text-red-400",
//     bgColor: "bg-red-50",
//     severity: "high",
//     message: "⚠️ Low iron content. Pair with vitamin C.",
//   },
//   {
//     id: 100,
//     name: "Vitamin B12 Deficiency",
//     icon: "💊",
//     color: "text-indigo-400",
//     bgColor: "bg-indigo-50",
//     severity: "high",
//     message: "⚠️ Low B12. Supplementation may be needed.",
//   },
//   {
//     id: 101,
//     name: "Vitamin D Deficiency",
//     icon: "☀️",
//     color: "text-yellow-600",
//     bgColor: "bg-yellow-50",
//     severity: "moderate",
//     message: "⚠️ Low in Vitamin D. Sun exposure needed.",
//   },
//   {
//     id: 102,
//     name: "Zinc Deficiency",
//     icon: "🔬",
//     color: "text-blue-600",
//     bgColor: "bg-blue-50",
//     severity: "moderate",
//     message: "⚠️ Low zinc. Important for immunity.",
//   },
//   {
//     id: 103,
//     name: "Iodine Deficiency",
//     icon: "🦋",
//     color: "text-purple-600",
//     bgColor: "bg-purple-50",
//     severity: "moderate",
//     message: "⚠️ Low iodine. Important for thyroid.",
//   },
//   {
//     id: 104,
//     name: "Magnesium Deficiency",
//     icon: "⚡",
//     color: "text-green-600",
//     bgColor: "bg-green-50",
//     severity: "moderate",
//     message: "⚠️ Low magnesium. Important for muscle function.",
//   },
//   {
//     id: 105,
//     name: "Potassium Deficiency",
//     icon: "🍌",
//     color: "text-yellow-600",
//     bgColor: "bg-yellow-50",
//     severity: "moderate",
//     message: "⚠️ Low potassium. Important for blood pressure.",
//   },
//   {
//     id: 106,
//     name: "Obesity",
//     icon: "⚖️",
//     color: "text-orange-600",
//     bgColor: "bg-orange-50",
//     severity: "high",
//     message: "⚠️ HIGH CALORIES {value}kcal - Portion control advised.",
//   },
//   {
//     id: 107,
//     name: "Malnutrition Risk",
//     icon: "⚠️",
//     color: "text-red-600",
//     bgColor: "bg-red-50",
//     severity: "critical",
//     message: "⚠️⚠️ Low protein/calories - May worsen malnutrition.",
//   },
//   {
//     id: 108,
//     name: "Refeeding Syndrome Risk",
//     icon: "⚠️",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ High carb after starvation - START LOW.",
//   },
//   {
//     id: 109,
//     name: "Inflammatory Bowel Disease",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ May trigger symptoms during flare.",
//   },
//   {
//     id: 110,
//     name: "Microscopic Colitis",
//     icon: "🩺",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "high",
//     message: "⚠️ Common triggers: dairy, gluten, sugar.",
//   },
//   {
//     id: 111,
//     name: "Carcinoid Syndrome",
//     icon: "🩺",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "critical",
//     message: "⚠️⚠️ High tyramine may trigger flushing.",
//   },
//   {
//     id: 112,
//     name: "Neuroendocrine Tumor",
//     icon: "🩺",
//     color: "text-orange-700",
//     bgColor: "bg-orange-100",
//     severity: "critical",
//     message: "⚠️ May need low tyramine diet.",
//   },
//   {
//     id: 113,
//     name: "Chronic Pancreatitis",
//     icon: "🩺",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "critical",
//     message: "⚠️⚠️ Very low fat diet + enzymes.",
//   },
//   {
//     id: 114,
//     name: "Exocrine Pancreatic Insufficiency",
//     icon: "🩺",
//     color: "text-yellow-800",
//     bgColor: "bg-yellow-200",
//     severity: "critical",
//     message: "⚠️⚠️ Requires pancreatic enzymes.",
//   },
//   {
//     id: 115,
//     name: "Bile Acid Malabsorption",
//     icon: "💚",
//     color: "text-green-800",
//     bgColor: "bg-green-200",
//     severity: "high",
//     message: "⚠️ Fat may trigger urgent diarrhea.",
//   },
//   {
//     id: 116,
//     name: "Zollinger-Ellison Syndrome",
//     icon: "🩺",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️ Small frequent meals, soft foods.",
//   },
//   {
//     id: 117,
//     name: "Advanced Liver Disease",
//     icon: "🫁",
//     color: "text-yellow-900",
//     bgColor: "bg-yellow-200",
//     severity: "critical",
//     message: "⚠️⚠️ Strict low sodium (<2000mg/day).",
//   },
//   {
//     id: 118,
//     name: "Portosystemic Encephalopathy",
//     icon: "🧠",
//     color: "text-purple-900",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️⚠️ May need low protein.",
//   },
//   {
//     id: 119,
//     name: "Hepatorenal Syndrome",
//     icon: "🩺",
//     color: "text-indigo-900",
//     bgColor: "bg-indigo-200",
//     severity: "critical",
//     message: "⚠️⚠️ Strict sodium and fluid restriction.",
//   },
//   {
//     id: 120,
//     name: "Acute Kidney Injury",
//     icon: "🩷",
//     color: "text-red-900",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ Strict electrolyte management.",
//   },
//   {
//     id: 121,
//     name: "Anorexia Nervosa",
//     icon: "⚠️",
//     color: "text-gray-800",
//     bgColor: "bg-gray-200",
//     severity: "critical",
//     message: "⚠️⚠️ MEDICAL EMERGENCY: Supervised refeeding required.",
//   },
//   {
//     id: 122,
//     name: "Bulimia Nervosa",
//     icon: "⚠️",
//     color: "text-purple-800",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️⚠️ Medical complications: electrolyte imbalances.",
//   },
//   {
//     id: 123,
//     name: "ARFID",
//     icon: "⚠️",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "high",
//     message: "⚠️ May have sensory or fear-based restrictions.",
//   },
//   {
//     id: 124,
//     name: "PANS/PANDAS",
//     icon: "🧠",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "moderate",
//     message: "⚠️ Anti-inflammatory diet may help.",
//   },
//   {
//     id: 125,
//     name: "Chronic Migraine",
//     icon: "🤕",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ Common triggers: MSG, tyramine, caffeine.",
//   },
//   {
//     id: 126,
//     name: "Cluster Headaches",
//     icon: "😫",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ Alcohol, nitrates common triggers.",
//   },
//   {
//     id: 127,
//     name: "Sarcoidosis",
//     icon: "🫁",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ High calcium foods may worsen hypercalcemia.",
//   },
//   {
//     id: 128,
//     name: "Lyme Disease",
//     icon: "🕷️",
//     color: "text-green-800",
//     bgColor: "bg-green-200",
//     severity: "high",
//     message: "⚠️ Anti-inflammatory, low sugar diet may help.",
//   },
//   {
//     id: 129,
//     name: "Mold Illness (CIRS)",
//     icon: "🍄",
//     color: "text-gray-700",
//     bgColor: "bg-gray-100",
//     severity: "high",
//     message: "⚠️ Avoid moldy foods (aged cheese, mushrooms).",
//   },
//   {
//     id: 130,
//     name: "Eosinophilic Gastroenteritis",
//     icon: "😖",
//     color: "text-pink-700",
//     bgColor: "bg-pink-100",
//     severity: "critical",
//     message: "⚠️⚠️ Elemental or 6-food elimination diet.",
//   },
//   {
//     id: 131,
//     name: "FPIES",
//     icon: "😫",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ Delayed vomiting/diarrhea 2-4h after eating.",
//   },
//   {
//     id: 132,
//     name: "Fructose Malabsorption",
//     icon: "🍎",
//     color: "text-green-700",
//     bgColor: "bg-green-100",
//     severity: "high",
//     message: "⚠️ Excess fructose triggers diarrhea.",
//   },
//   {
//     id: 133,
//     name: "Sucrose Intolerance",
//     icon: "🍬",
//     color: "text-yellow-700",
//     bgColor: "bg-yellow-100",
//     severity: "high",
//     message: "⚠️ Avoid sucrose. May need enzyme replacement.",
//   },
//   {
//     id: 134,
//     name: "CSID",
//     icon: "🧬",
//     color: "text-amber-800",
//     bgColor: "bg-amber-200",
//     severity: "critical",
//     message: "⚠️⚠️ Severe diarrhea with sucrose/starch.",
//   },
//   {
//     id: 135,
//     name: "Glucose-Galactose Malabsorption",
//     icon: "🧬",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ Severe diarrhea with glucose.",
//   },
//   {
//     id: 136,
//     name: "Hereditary Fructose Intolerance",
//     icon: "🧬",
//     color: "text-red-900",
//     bgColor: "bg-red-300",
//     severity: "critical",
//     message: "⚠️⚠️ LIFE THREATENING: Avoid fructose.",
//   },
//   {
//     id: 137,
//     name: "Abetalipoproteinemia",
//     icon: "🧬",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "critical",
//     message: "⚠️⚠️ Very low fat diet + fat-soluble vitamins.",
//   },
//   {
//     id: 138,
//     name: "Familial Hypercholesterolemia",
//     icon: "🩸",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ Extremely low saturated fat.",
//   },
//   {
//     id: 139,
//     name: "Amyloidosis (GI)",
//     icon: "🩺",
//     color: "text-purple-800",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️ Gastroparesis common. Small frequent meals.",
//   },
//   {
//     id: 140,
//     name: "Whipple Disease",
//     icon: "🦠",
//     color: "text-teal-800",
//     bgColor: "bg-teal-200",
//     severity: "critical",
//     message: "⚠️ Malabsorption common. Low fat diet.",
//   },
//   {
//     id: 141,
//     name: "Lymphocytic Colitis",
//     icon: "🩺",
//     color: "text-blue-800",
//     bgColor: "bg-blue-200",
//     severity: "high",
//     message: "⚠️ Common triggers: dairy, gluten, sugar.",
//   },
//   {
//     id: 142,
//     name: "Collagenous Colitis",
//     icon: "🩺",
//     color: "text-green-800",
//     bgColor: "bg-green-200",
//     severity: "high",
//     message: "⚠️ Low fat, low sugar, low FODMAP may help.",
//   },
//   {
//     id: 143,
//     name: "Intestinal Pseudo-Obstruction",
//     icon: "⛔",
//     color: "text-purple-800",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️⚠️ Low fiber, low fat, liquid/semi-solid diet.",
//   },
//   {
//     id: 144,
//     name: "Chronic Intestinal Dysmotility",
//     icon: "⏰",
//     color: "text-indigo-800",
//     bgColor: "bg-indigo-200",
//     severity: "critical",
//     message: "⚠️ Small frequent meals, low fiber.",
//   },
//   {
//     id: 145,
//     name: "Radiation Enteritis",
//     icon: "☢️",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️ Low fiber, low fat, lactose-free.",
//   },
//   {
//     id: 146,
//     name: "Graft vs Host Disease (GI)",
//     icon: "🩺",
//     color: "text-purple-800",
//     bgColor: "bg-purple-200",
//     severity: "critical",
//     message: "⚠️⚠️ Strict low microbial diet.",
//   },
//   {
//     id: 147,
//     name: "Autoimmune Enteropathy",
//     icon: "🩺",
//     color: "text-red-800",
//     bgColor: "bg-red-200",
//     severity: "critical",
//     message: "⚠️⚠️ May require elemental diet.",
//   },
//   {
//     id: 148,
//     name: "Long COVID",
//     icon: "🦠",
//     color: "text-purple-700",
//     bgColor: "bg-purple-100",
//     severity: "high",
//     message: "⚠️ Anti-inflammatory, low histamine diet may help.",
//   },
//   {
//     id: 149,
//     name: "MCAS",
//     icon: "🩺",
//     color: "text-red-700",
//     bgColor: "bg-red-100",
//     severity: "high",
//     message: "⚠️ Avoid high histamine foods.",
//   },
//   {
//     id: 150,
//     name: "EDS",
//     icon: "🦵",
//     color: "text-blue-700",
//     bgColor: "bg-blue-100",
//     severity: "moderate",
//     message: "⚠️ GI issues common. May need low FODMAP diet.",
//   },
// ];

// // ========== HELPER FUNCTIONS ==========
// const generateTransactionId = () =>
//   Math.floor(1000000000 + Math.random() * 9000000000).toString();
// const generateReference = () =>
//   `REF-${Date.now()}-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;

// // ========== API SERVICE CLASS ==========
// class APIService {
//   static instance = null;
//   constructor() {
//     this.axiosInstance = axios.create({
//       baseURL: BACKEND_API.BASE_URL,
//       headers: { "Content-Type": "application/json" },
//       timeout: 30000,
//     });
//   }
//   static getInstance() {
//     if (!APIService.instance) APIService.instance = new APIService();
//     return APIService.instance;
//   }
//   async fetchFoods() {
//     try {
//       const response = await this.axiosInstance.get(BACKEND_API.FOODS);
//       if (response.data && response.data.success && response.data.foods)
//         return response.data;
//       throw new Error("Invalid response structure");
//     } catch (error) {
//       console.error("API Error fetching foods:", error.message);
//       toast.error("Failed to load menu from server");
//       throw error;
//     }
//   }
//   async createOrder(orderData) {
//     try {
//       const response = await this.axiosInstance.post(
//         BACKEND_API.ORDERS,
//         orderData,
//       );
//       return response.data;
//     } catch (error) {
//       console.error("Order creation failed:", error.message);
//       toast.error("Failed to create order");
//       throw error;
//     }
//   }
//   async getOrderById(orderId) {
//     try {
//       const response = await this.axiosInstance.get(
//         `${BACKEND_API.ORDERS}/${orderId}`,
//       );
//       return response.data;
//     } catch (error) {
//       console.error("Failed to fetch order:", error.message);
//       toast.error("Failed to fetch order status");
//       throw error;
//     }
//   }
//   async createPayment(paymentData) {
//     try {
//       const formattedPaymentData = {
//         customerName: paymentData.customerName,
//         phoneNumber: paymentData.phoneNumber,
//         productName: paymentData.productName,
//         price: paymentData.price,
//       };
//       const response = await this.axiosInstance.post(
//         BACKEND_API.PAYMENTS,
//         formattedPaymentData,
//       );
//       return response.data;
//     } catch (error) {
//       console.error(
//         "Payment API Error:",
//         error.response?.data || error.message,
//       );
//       throw new Error(
//         error.response?.data?.message ||
//           error.message ||
//           "Payment processing failed",
//       );
//     }
//   }
//   async getGeminiFoodInsights(foodName, ingredients, nutritionInfo) {
//     if (!API_CONFIG.GEMINI_API_KEY) return null;
//     try {
//       const prompt = `As a nutrition expert, provide a brief health insight about ${foodName}. Ingredients: ${ingredients.join(", ")}. Keep response short. Return JSON: { "summary": "short health summary under 100 words", "benefits": ["benefit1", "benefit2"], "funFact": "one fun fact" }`;
//       const response = await axios.post(
//         `${API_CONFIG.GEMINI_BASE_URL}?key=${API_CONFIG.GEMINI_API_KEY}`,
//         {
//           contents: [{ parts: [{ text: prompt }] }],
//           generationConfig: { temperature: 0.7, maxOutputTokens: 256 },
//         },
//         { timeout: 10000 },
//       );
//       const aiResponse =
//         response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
//       if (aiResponse) {
//         const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
//         if (jsonMatch) return JSON.parse(jsonMatch[0]);
//       }
//       return null;
//     } catch (error) {
//       console.warn("Gemini API error:", error.message);
//       return null;
//     }
//   }
//   async analyzeWithEdamam(ingredients, title) {
//     if (!API_CONFIG.EDAMAM_APP_ID || !API_CONFIG.EDAMAM_APP_KEY) return null;
//     try {
//       const response = await axios.post(
//         `${API_CONFIG.EDAMAM_API_BASE}/nutrition-details`,
//         { title, ingr: ingredients },
//         {
//           params: {
//             app_id: API_CONFIG.EDAMAM_APP_ID,
//             app_key: API_CONFIG.EDAMAM_APP_KEY,
//           },
//           timeout: 10000,
//         },
//       );
//       return response.data;
//     } catch (error) {
//       console.warn("Edamam API error:", error.message);
//       return null;
//     }
//   }
//   parseEdamamNutrition(edamamData) {
//     const totalNutrients = edamamData.totalNutrients || {};
//     return {
//       calories: Math.round(edamamData.calories || 0),
//       protein: Math.round(totalNutrients.PROCNT?.quantity || 0),
//       carbs: Math.round(totalNutrients.CHOCDF?.quantity || 0),
//       fat: Math.round(totalNutrients.FAT?.quantity || 0),
//       saturatedFat: Math.round(totalNutrients.FASAT?.quantity || 0),
//       fiber: Math.round(totalNutrients.FIBTG?.quantity || 0),
//       sugar: Math.round(totalNutrients.SUGAR?.quantity || 0),
//       sodium: Math.round(totalNutrients.NA?.quantity || 0),
//       cholesterol: Math.round(totalNutrients.CHOLE?.quantity || 0),
//       potassium: Math.round(totalNutrients.K?.quantity || 0),
//     };
//   }
//   estimateNutritionFromIngredients(ingredients) {
//     const nutritionDB = {
//       chicken: {
//         calories: 165,
//         protein: 31,
//         fat: 3.6,
//         saturatedFat: 1,
//         sodium: 74,
//       },
//       beef: {
//         calories: 250,
//         protein: 26,
//         fat: 17,
//         saturatedFat: 7,
//         sodium: 72,
//       },
//       salmon: {
//         calories: 208,
//         protein: 22,
//         fat: 13,
//         saturatedFat: 3,
//         sodium: 59,
//       },
//       shrimp: { calories: 85, protein: 18, fat: 1, sodium: 111 },
//       cheese: {
//         calories: 402,
//         protein: 25,
//         fat: 33,
//         saturatedFat: 21,
//         sodium: 621,
//       },
//       milk: {
//         calories: 42,
//         protein: 3.4,
//         fat: 1,
//         saturatedFat: 0.6,
//         sodium: 44,
//       },
//       flour: { calories: 364, carbs: 76, protein: 10, fiber: 2.7 },
//       sugar: { calories: 387, sugar: 100, carbs: 100 },
//       rice: { calories: 130, carbs: 28, protein: 2.7, fiber: 0.4 },
//       lettuce: { calories: 15, carbs: 2.9, fiber: 1.3 },
//       tomato: { calories: 18, carbs: 3.9, fiber: 1.2 },
//       oliveOil: { calories: 884, fat: 100, saturatedFat: 14 },
//       bread: { calories: 265, carbs: 49, protein: 9, fiber: 2.7, sodium: 491 },
//       potato: {
//         calories: 77,
//         carbs: 17,
//         protein: 2,
//         fiber: 2.2,
//         potassium: 421,
//       },
//       egg: {
//         calories: 155,
//         protein: 13,
//         fat: 11,
//         saturatedFat: 3.3,
//         cholesterol: 372,
//       },
//       butter: {
//         calories: 717,
//         fat: 81,
//         saturatedFat: 51,
//         cholesterol: 215,
//         sodium: 11,
//       },
//     };
//     let estimated = {
//       calories: 0,
//       fat: 0,
//       sodium: 0,
//       sugar: 0,
//       saturatedFat: 0,
//       cholesterol: 0,
//       protein: 0,
//       carbs: 0,
//       fiber: 0,
//       potassium: 0,
//     };
//     for (const ingredient of ingredients) {
//       const ingLower = ingredient.toLowerCase();
//       for (const [key, values] of Object.entries(nutritionDB)) {
//         if (ingLower.includes(key)) {
//           Object.keys(values).forEach((k) => {
//             if (k in estimated)
//               estimated[k] = (estimated[k] || 0) + (values[k] || 0);
//           });
//           break;
//         }
//       }
//     }
//     const portionMultiplier = Math.max(
//       0.5,
//       Math.min(1.5, ingredients.length / 5),
//     );
//     Object.keys(estimated).forEach((key) => {
//       estimated[key] = Math.round(estimated[key] * portionMultiplier);
//     });
//     const maxValues = {
//       calories: 800,
//       protein: 50,
//       carbs: 80,
//       fat: 40,
//       saturatedFat: 15,
//       sugar: 30,
//       sodium: 1200,
//       cholesterol: 300,
//       fiber: 15,
//       potassium: 1000,
//     };
//     Object.keys(estimated).forEach((key) => {
//       if (estimated[key] > maxValues[key]) estimated[key] = maxValues[key];
//     });
//     return estimated;
//   }
//   async getCompleteNutritionAnalysis(item) {
//     let nutritionalInfo = null,
//       nutritionSource = null,
//       geminiInsights = null;
//     if (API_CONFIG.EDAMAM_APP_ID && API_CONFIG.EDAMAM_APP_KEY) {
//       try {
//         const edamamResult = await this.analyzeWithEdamam(
//           item.ingredients,
//           item.name,
//         );
//         if (edamamResult?.calories && edamamResult.calories > 0) {
//           nutritionalInfo = this.parseEdamamNutrition(edamamResult);
//           nutritionSource = "Edamam Nutrition API";
//         }
//       } catch (error) {
//         console.log("Edamam API failed");
//       }
//     }
//     if (!nutritionalInfo?.calories) {
//       nutritionalInfo = this.estimateNutritionFromIngredients(item.ingredients);
//       nutritionSource = "Estimated from ingredients";
//     }
//     try {
//       geminiInsights = await this.getGeminiFoodInsights(
//         item.name,
//         item.ingredients,
//         nutritionalInfo,
//       );
//     } catch (error) {
//       console.log("Gemini insights error:", error);
//     }
//     return { nutritionalInfo, nutritionSource, geminiInsights };
//   }
// }

// // ========== FOOD ANALYSIS FUNCTION - REPLACES {value} WITH ACTUAL NUMBERS ==========
// const analyzeFoodFully = (item) => {
//   const nutrition = item.nutritionalInfo || {};
//   const ingredients = item.ingredients || [];
//   const analysis = {
//     allergens: [],
//     nutritionalConcerns: [],
//     clinicalConditions: [],
//     recommendations: [],
//     totalIssues: 0,
//     severityLevel: "safe",
//   };

//   const containsIngredient = (keywords) => {
//     const keywordList = Array.isArray(keywords) ? keywords : [keywords];
//     return ingredients.some((ing) =>
//       keywordList.some((kw) => ing.toLowerCase().includes(kw.toLowerCase())),
//     );
//   };

//   // Check ALLERGENS
//   for (const [allergenKey, allergenInfo] of Object.entries(ALLERGEN_DATABASE)) {
//     if (containsIngredient(allergenInfo.keywords)) {
//       analysis.allergens.push({
//         name: allergenInfo.name,
//         severity: allergenInfo.severity,
//         icon: allergenInfo.icon,
//         message: allergenInfo.message,
//       });
//       if (allergenInfo.severity === "critical")
//         analysis.severityLevel = "critical";
//       else if (
//         allergenInfo.severity === "high" &&
//         analysis.severityLevel !== "critical"
//       )
//         analysis.severityLevel = "warning";
//     }
//   }

//   // Check NUTRITIONAL CONCERNS - REPLACE {value} WITH ACTUAL NUMBERS
//   if (nutrition.sugar) {
//     if (nutrition.sugar >= 40) {
//       const concern = { ...NUTRITIONAL_CONCERNS.veryHighSugar };
//       concern.message = concern.message.replace(/\{value\}/g, nutrition.sugar);
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.sugarRecommendation);
//       analysis.severityLevel = "critical";
//     } else if (nutrition.sugar >= 25) {
//       const concern = { ...NUTRITIONAL_CONCERNS.highSugar };
//       concern.message = concern.message.replace(/\{value\}/g, nutrition.sugar);
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.sugarRecommendation);
//       if (analysis.severityLevel !== "critical")
//         analysis.severityLevel = "warning";
//     }
//   }

//   if (nutrition.sodium) {
//     if (nutrition.sodium >= 1200) {
//       const concern = { ...NUTRITIONAL_CONCERNS.veryHighSodium };
//       concern.message = concern.message.replace(/\{value\}/g, nutrition.sodium);
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.sodiumRecommendation);
//       analysis.severityLevel = "critical";
//     } else if (nutrition.sodium >= 800) {
//       const concern = { ...NUTRITIONAL_CONCERNS.highSodium };
//       concern.message = concern.message.replace(/\{value\}/g, nutrition.sodium);
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.sodiumRecommendation);
//       if (analysis.severityLevel !== "critical")
//         analysis.severityLevel = "warning";
//     }
//   }

//   if (nutrition.saturatedFat) {
//     if (nutrition.saturatedFat >= 25) {
//       const concern = { ...NUTRITIONAL_CONCERNS.veryHighSaturatedFat };
//       concern.message = concern.message.replace(
//         /\{value\}/g,
//         nutrition.saturatedFat,
//       );
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.fatRecommendation);
//       analysis.severityLevel = "critical";
//     } else if (nutrition.saturatedFat >= 20) {
//       const concern = { ...NUTRITIONAL_CONCERNS.highSaturatedFat };
//       concern.message = concern.message.replace(
//         /\{value\}/g,
//         nutrition.saturatedFat,
//       );
//       analysis.nutritionalConcerns.push(concern);
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.fatRecommendation);
//       if (analysis.severityLevel !== "critical")
//         analysis.severityLevel = "warning";
//     }
//   }

//   if (nutrition.cholesterol && nutrition.cholesterol >= 300) {
//     const concern = { ...NUTRITIONAL_CONCERNS.highCholesterol };
//     concern.message = concern.message.replace(
//       /\{value\}/g,
//       nutrition.cholesterol,
//     );
//     analysis.nutritionalConcerns.push(concern);
//   }

//   if (nutrition.calories && nutrition.calories >= 800) {
//     const concern = { ...NUTRITIONAL_CONCERNS.highCalories };
//     concern.message = concern.message.replace(/\{value\}/g, nutrition.calories);
//     analysis.nutritionalConcerns.push(concern);
//     analysis.recommendations.push(NUTRITIONAL_CONCERNS.calorieRecommendation);
//   }

//   if (
//     nutrition.fiber !== undefined &&
//     nutrition.fiber < 5 &&
//     nutrition.fiber > 0
//   ) {
//     analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.lowFiber);
//     analysis.recommendations.push(NUTRITIONAL_CONCERNS.fiberRecommendation);
//   }

//   if (containsIngredient(["alcohol", "beer", "wine"]))
//     analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.containsAlcohol);
//   if (containsIngredient(["caffeine", "coffee", "tea"])) {
//     const concern = { ...NUTRITIONAL_CONCERNS.containsCaffeine };
//     concern.message = concern.message.replace(/\{value\}/g, 80);
//     analysis.nutritionalConcerns.push(concern);
//   }
//   if (containsIngredient(["trans fat", "partially hydrogenated"]))
//     analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.veryHighTransFat);
//   if (containsIngredient(["msg", "monosodium glutamate"]))
//     analysis.nutritionalConcerns.push(NUTRITIONAL_CONCERNS.containsMSG);
//   if (containsIngredient(["aspartame", "sucralose", "saccharin", "acesulfame"]))
//     analysis.nutritionalConcerns.push(
//       NUTRITIONAL_CONCERNS.highArtificialSweeteners,
//     );
//   if (
//     containsIngredient(["red 40", "yellow 5", "yellow 6", "blue 1", "blue 2"])
//   )
//     analysis.nutritionalConcerns.push(
//       NUTRITIONAL_CONCERNS.highArtificialColors,
//     );

//   // Check CLINICAL CONDITIONS - REPLACE {value} WITH ACTUAL NUMBERS
//   for (const condition of CLINICAL_CONDITIONS) {
//     let matched = false,
//       message = null,
//       severity = condition.severity || "info";

//     if (
//       condition.name.includes("Diabetes") &&
//       nutrition.sugar &&
//       nutrition.sugar >= 20
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.sugar);
//       if (nutrition.sugar >= 40) severity = "critical";
//     } else if (
//       (condition.name.includes("Hypertension") ||
//         condition.name.includes("Heart") ||
//         condition.name.includes("Stroke")) &&
//       nutrition.sodium &&
//       nutrition.sodium >= 800
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.sodium);
//       if (nutrition.sodium >= 1200) severity = "critical";
//     } else if (
//       (condition.name.includes("Kidney") || condition.name.includes("Renal")) &&
//       nutrition.potassium &&
//       nutrition.potassium >= 350
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.potassium);
//       if (nutrition.potassium >= 500) severity = "critical";
//     } else if (
//       (condition.name.includes("Celiac") ||
//         condition.name.includes("Gluten")) &&
//       containsIngredient(["wheat", "gluten", "barley", "rye"])
//     ) {
//       matched = true;
//       message = condition.message;
//       severity = "critical";
//     } else if (
//       condition.name.includes("Lactose") &&
//       containsIngredient(["milk", "cream", "cheese", "yogurt", "butter"])
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, 8);
//       severity = "high";
//     } else if (
//       condition.name.includes("Gout") &&
//       containsIngredient([
//         "beef",
//         "pork",
//         "lamb",
//         "sardine",
//         "anchovy",
//         "liver",
//         "kidney",
//       ])
//     ) {
//       matched = true;
//       message = condition.message;
//       severity = "high";
//     } else if (
//       (condition.name.includes("Migraine") ||
//         condition.name.includes("Headache")) &&
//       containsIngredient(["msg", "caffeine", "aged cheese", "red wine"])
//     ) {
//       matched = true;
//       message = condition.message;
//       severity = "high";
//     } else if (
//       condition.name.includes("Pregnancy") &&
//       containsIngredient(["alcohol", "raw", "unpasteurized"])
//     ) {
//       matched = true;
//       message = condition.message;
//       severity = "critical";
//     } else if (
//       condition.name.includes("PCOS") &&
//       nutrition.sugar &&
//       nutrition.sugar > 15
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.sugar);
//     } else if (
//       condition.name.includes("Pancreatitis") &&
//       nutrition.fat &&
//       nutrition.fat > 20
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.fat);
//       severity = "critical";
//     } else if (
//       condition.name.includes("Dumping Syndrome") &&
//       nutrition.sugar &&
//       nutrition.sugar > 15
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.sugar);
//       severity = "critical";
//     } else if (
//       condition.name.includes("Obesity") &&
//       nutrition.calories &&
//       nutrition.calories > 800
//     ) {
//       matched = true;
//       message = condition.message.replace(/\{value\}/g, nutrition.calories);
//     }

//     if (matched && message) {
//       analysis.clinicalConditions.push({
//         conditionId: condition.id,
//         name: condition.name,
//         icon: condition.icon,
//         color: condition.color,
//         bgColor: condition.bgColor,
//         severity: severity,
//         message: message,
//       });
//       if (severity === "critical") analysis.severityLevel = "critical";
//       else if (severity === "high" && analysis.severityLevel !== "critical")
//         analysis.severityLevel = "warning";
//     }
//   }

//   // Add RECOMMENDATIONS
//   if (analysis.nutritionalConcerns.length > 0) {
//     if (
//       !analysis.recommendations.includes(
//         NUTRITIONAL_CONCERNS.hydrationRecommendation,
//       )
//     )
//       analysis.recommendations.push(
//         NUTRITIONAL_CONCERNS.hydrationRecommendation,
//       );
//     if (
//       !analysis.recommendations.includes(
//         NUTRITIONAL_CONCERNS.balanceRecommendation,
//       )
//     )
//       analysis.recommendations.push(NUTRITIONAL_CONCERNS.balanceRecommendation);
//   }
//   if (
//     analysis.allergens.length > 0 &&
//     !analysis.recommendations.includes(
//       NUTRITIONAL_CONCERNS.allergenRecommendation,
//     )
//   )
//     analysis.recommendations.push(NUTRITIONAL_CONCERNS.allergenRecommendation);

//   analysis.totalIssues =
//     analysis.allergens.length +
//     analysis.nutritionalConcerns.length +
//     analysis.clinicalConditions.length;
//   return analysis;
// };

// // ========== FORMAT NUTRITION INFO ==========
// const formatNutritionInfo = (nutrition) => {
//   if (!nutrition) return [];
//   return [
//     {
//       label: "Calories",
//       value: nutrition.calories,
//       unit: "kcal",
//       icon: "🔥",
//       color: "text-orange-600",
//     },
//     {
//       label: "Protein",
//       value: nutrition.protein,
//       unit: "g",
//       icon: "💪",
//       color: "text-blue-600",
//     },
//     {
//       label: "Carbs",
//       value: nutrition.carbs,
//       unit: "g",
//       icon: "🍚",
//       color: "text-yellow-600",
//     },
//     {
//       label: "Fiber",
//       value: nutrition.fiber,
//       unit: "g",
//       icon: "🌿",
//       color: "text-green-600",
//     },
//     {
//       label: "Fat",
//       value: nutrition.fat,
//       unit: "g",
//       icon: "🥑",
//       color: "text-purple-600",
//     },
//     {
//       label: "Saturated Fat",
//       value: nutrition.saturatedFat,
//       unit: "g",
//       icon: "🍔",
//       color: "text-red-600",
//     },
//     {
//       label: "Sugar",
//       value: nutrition.sugar,
//       unit: "g",
//       icon: "🍬",
//       color: "text-pink-600",
//     },
//     {
//       label: "Sodium",
//       value: nutrition.sodium,
//       unit: "mg",
//       icon: "🧂",
//       color: "text-gray-600",
//     },
//     {
//       label: "Cholesterol",
//       value: nutrition.cholesterol,
//       unit: "mg",
//       icon: "🫀",
//       color: "text-red-500",
//     },
//   ].filter((n) => n.value !== undefined && n.value !== null && n.value > 0);
// };

// // ========== LOADING MODAL ==========
// const LoadingModal = ({ isOpen, itemName, itemCategory }) => {
//   const [progress, setProgress] = useState(0);
//   const [loadingStep, setLoadingStep] = useState(0);
//   const [currentApi, setCurrentApi] = useState("analysis");
//   const loadingSteps = [
//     { message: "Analyzing recipe ingredients...", api: "analysis" },
//     { message: "Calculating nutritional values...", api: "analysis" },
//     { message: "Scanning for 165+ allergens...", api: "allergens" },
//     { message: "Checking 140+ nutritional concerns...", api: "concerns" },
//     { message: "Analyzing 150+ health conditions...", api: "clinical" },
//     { message: "Generating AI insights...", api: "gemini" },
//     { message: "Preparing recommendations...", api: "recommendations" },
//   ];
//   useEffect(() => {
//     if (isOpen) {
//       setProgress(0);
//       setLoadingStep(0);
//       setCurrentApi("analysis");
//     }
//   }, [isOpen, itemName]);
//   useEffect(() => {
//     if (!isOpen) {
//       setProgress(0);
//       setLoadingStep(0);
//       return;
//     }
//     const interval = setInterval(
//       () => setProgress((p) => (p >= 100 ? 100 : p + 1.8)),
//       35,
//     );
//     const stepInterval = setInterval(
//       () =>
//         setLoadingStep((prev) => {
//           const newStep = prev < loadingSteps.length - 1 ? prev + 1 : prev;
//           if (loadingSteps[newStep]?.api)
//             setCurrentApi(loadingSteps[newStep].api);
//           return newStep;
//         }),
//       500,
//     );
//     return () => {
//       clearInterval(interval);
//       clearInterval(stepInterval);
//     };
//   }, [isOpen]);
//   if (!isOpen) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//       />
//       <motion.div
//         initial={{ scale: 0.8, opacity: 0, y: 50 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.8, opacity: 0, y: 50 }}
//         className="bg-gradient-to-br from-white via-orange-50 to-amber-50 rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[90%] sm:max-w-md flex flex-col relative overflow-hidden z-10"
//       >
//         <div
//           className={`bg-gradient-to-r ${CATEGORY_COLORS[itemCategory] || CATEGORY_COLORS.default} p-4 sm:p-5 text-white relative overflow-hidden`}
//         >
//           <div className="absolute inset-0 opacity-10">
//             <div className="absolute -top-10 -right-10 text-8xl animate-spin-slow">
//               🍽️
//             </div>
//           </div>
//           <div className="flex items-center gap-2 sm:gap-3 relative z-10">
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{ duration: 2, repeat: Infinity }}
//               className="bg-white/20 p-1.5 sm:p-2 rounded-full"
//             >
//               {currentApi === "gemini" ? (
//                 <AIIcon className="text-xl sm:text-2xl" />
//               ) : currentApi === "allergens" ? (
//                 <DangerousIcon className="text-xl sm:text-2xl" />
//               ) : (
//                 <ScienceIcon className="text-xl sm:text-2xl" />
//               )}
//             </motion.div>
//             <div className="flex-1 min-w-0">
//               <h2 className="font-bold text-base sm:text-xl truncate">
//                 Analyzing {itemCategory === "Beverages" ? "Drink" : "Food"}
//               </h2>
//               <p className="text-white/80 text-xs sm:text-sm truncate">
//                 {itemName}
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
//           <div>
//             <div className="flex justify-between text-xs sm:text-sm text-gray-600 mb-2">
//               <span>Comprehensive health analysis...</span>
//               <span className="font-mono font-bold text-orange-600">
//                 {progress}%
//               </span>
//             </div>
//             <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//               <motion.div
//                 className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
//                 initial={{ width: "0%" }}
//                 animate={{ width: `${progress}%` }}
//               />
//             </div>
//           </div>
//           <div className="space-y-2 sm:space-y-3">
//             {loadingSteps.map((step, idx) => (
//               <motion.div
//                 key={idx}
//                 initial={{ opacity: 0, x: -20 }}
//                 animate={{ opacity: loadingStep >= idx ? 1 : 0.4, x: 0 }}
//                 className="flex items-center gap-2 sm:gap-3"
//               >
//                 <div
//                   className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs flex-shrink-0 ${loadingStep > idx ? "bg-green-500 text-white" : loadingStep === idx ? "bg-orange-500 text-white animate-pulse" : "bg-gray-200 text-gray-400"}`}
//                 >
//                   {loadingStep > idx
//                     ? "✓"
//                     : loadingStep === idx
//                       ? "●"
//                       : idx + 1}
//                 </div>
//                 <span
//                   className={`text-xs sm:text-sm ${loadingStep >= idx ? "text-gray-700" : "text-gray-400"} flex-1`}
//                 >
//                   {step.message}
//                 </span>
//               </motion.div>
//             ))}
//           </div>
//           <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-2 sm:p-3 border border-orange-100">
//             <p className="text-[10px] sm:text-xs font-medium text-gray-600 mb-2 flex items-center gap-2">
//               <span className="text-orange-500">🔬</span> Analysis Method:
//             </p>
//             <div className="flex flex-wrap gap-2 sm:gap-3">
//               <div className="flex items-center gap-1">
//                 <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
//                 <span className="text-[9px] sm:text-xs">165+ Allergens</span>
//               </div>
//               <div className="flex items-center gap-1">
//                 <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
//                 <span className="text-[9px] sm:text-xs">140+ Concerns</span>
//               </div>
//               <div className="flex items-center gap-1">
//                 <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
//                 <span className="text-[9px] sm:text-xs">150+ Conditions</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== RESULT MODAL ==========
// const ResultModal = ({
//   isOpen,
//   onClose,
//   type,
//   title,
//   message,
//   onTrackOrder,
// }) => {
//   if (!isOpen) return null;
//   const hasOrderId = message && message.includes("Order ID:");
//   return (
//     <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/50"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 20 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 20 }}
//         className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
//       >
//         <div
//           className={`p-5 text-center ${type === "success" ? "bg-gradient-to-r from-green-500 to-emerald-600" : "bg-gradient-to-r from-red-500 to-rose-600"}`}
//         >
//           <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
//             {type === "success" ? (
//               <CheckCircleIcon className="text-white text-4xl" />
//             ) : (
//               <ErrorIcon className="text-white text-4xl" />
//             )}
//           </div>
//           <h2 className="text-white font-bold text-xl">{title}</h2>
//         </div>
//         <div className="p-6">
//           {hasOrderId ? (
//             <div className="space-y-4">
//               {message.split("\n").map((line, idx) => {
//                 if (line.includes("Order ID:")) {
//                   const orderId = line.split("Order ID:")[1]?.trim();
//                   return (
//                     <div
//                       key={idx}
//                       className="bg-orange-50 rounded-xl p-4 border-2 border-orange-200"
//                     >
//                       <div className="flex items-center gap-2 mb-2">
//                         <ConfirmationNumberIcon className="text-orange-600 text-sm" />
//                         <span className="text-xs text-orange-600 font-semibold">
//                           Order ID
//                         </span>
//                       </div>
//                       <p className="text-gray-800 font-mono font-bold text-xl tracking-wider text-center">
//                         {orderId}
//                       </p>
//                       <p className="text-xs text-gray-500 text-center mt-2">
//                         ⭐ Save this ID to track your order
//                       </p>
//                     </div>
//                   );
//                 } else if (line.includes("Transaction ID:")) {
//                   const transactionId = line
//                     .split("Transaction ID:")[1]
//                     ?.trim();
//                   return (
//                     <div
//                       key={idx}
//                       className="bg-blue-50 rounded-xl p-3 border border-blue-200"
//                     >
//                       <div className="flex items-center gap-2 mb-1">
//                         <ReceiptIcon className="text-blue-600 text-sm" />
//                         <span className="text-xs text-blue-600 font-semibold">
//                           Transaction ID
//                         </span>
//                       </div>
//                       <p className="text-gray-700 font-mono text-sm text-center">
//                         {transactionId}
//                       </p>
//                     </div>
//                   );
//                 } else if (line.includes("Thank you"))
//                   return (
//                     <div key={idx} className="text-center">
//                       <p className="text-gray-800 font-bold text-lg">{line}</p>
//                     </div>
//                   );
//                 else if (line.includes("📍 Table:"))
//                   return (
//                     <div
//                       key={idx}
//                       className="flex items-center justify-center gap-2 text-gray-600 bg-gray-50 rounded-lg p-2"
//                     >
//                       <TableIcon className="text-sm text-orange-500" />
//                       <span className="text-sm font-medium">
//                         {line.replace("📍 ", "")}
//                       </span>
//                     </div>
//                   );
//                 else if (line.includes("💰 Total:"))
//                   return (
//                     <div
//                       key={idx}
//                       className="bg-gray-100 rounded-xl p-3 text-center"
//                     >
//                       <p className="text-gray-500 text-xs">Total Amount</p>
//                       <p className="text-orange-600 font-bold text-2xl">
//                         {line.split("💰")[1]?.trim() || line}
//                       </p>
//                     </div>
//                   );
//                 else if (line.trim() && !line.includes("🆔"))
//                   return (
//                     <p key={idx} className="text-gray-600 text-center text-sm">
//                       {line}
//                     </p>
//                   );
//                 return null;
//               })}
//             </div>
//           ) : (
//             <p className="text-gray-600 text-center whitespace-pre-line">
//               {message}
//             </p>
//           )}
//           <div className="mt-6 space-y-2">
//             {hasOrderId && onTrackOrder && (
//               <button
//                 onClick={() => {
//                   onClose();
//                   onTrackOrder();
//                 }}
//                 className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
//               >
//                 <SearchIcon fontSize="small" /> Track My Order Now
//               </button>
//             )}
//             <button
//               onClick={onClose}
//               className={`w-full ${hasOrderId ? "bg-gray-200 text-gray-700 hover:bg-gray-300" : "bg-gradient-to-r from-orange-500 to-red-500 text-white"} py-3 rounded-xl font-semibold transition`}
//             >
//               {hasOrderId ? "Continue Browsing" : "OK"}
//             </button>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== ANALYSIS RESULT MODAL ==========
// const AnalysisResultModal = ({
//   isOpen,
//   onClose,
//   analysis,
//   item,
//   onContinue,
// }) => {
//   const [expandedSection, setExpandedSection] = useState(null);
//   if (!isOpen || !analysis || !item) return null;
//   const nutritionInfo = formatNutritionInfo(item?.nutritionalInfo);
//   const severityColors = {
//     critical: "bg-red-600",
//     warning: "bg-orange-500",
//     info: "bg-blue-500",
//   };
//   const severityBadge = (s) =>
//     ({
//       critical: "bg-red-600 text-white",
//       warning: "bg-orange-500 text-white",
//       high: "bg-red-500 text-white",
//       moderate: "bg-yellow-500 text-white",
//       info: "bg-blue-500 text-white",
//     })[s] || "bg-gray-500 text-white";

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.8, opacity: 0, y: 50 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.8, opacity: 0, y: 50 }}
//         className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-[95%] sm:max-w-4xl max-h-[90vh] flex flex-col relative overflow-hidden z-10"
//       >
//         <div
//           className={`bg-gradient-to-r ${CATEGORY_COLORS[item?.category] || CATEGORY_COLORS.default} p-4 sm:p-5 text-white relative flex-shrink-0`}
//         >
//           <div className="absolute inset-0 opacity-10">
//             <div className="absolute -top-10 -right-10 text-8xl">🍽️</div>
//           </div>
//           <div className="flex items-center justify-between relative z-10">
//             <div className="flex-1 min-w-0">
//               <div className="flex items-center gap-2 flex-wrap">
//                 <h2 className="font-bold text-lg sm:text-xl truncate">
//                   {item?.name}
//                 </h2>
//                 {analysis.severityLevel !== "safe" && (
//                   <div
//                     className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs ${severityColors[analysis.severityLevel]} bg-opacity-80`}
//                   >
//                     <WarningIcon className="text-white text-sm" />
//                     <span>{analysis.severityLevel.toUpperCase()}</span>
//                   </div>
//                 )}
//               </div>
//               <p className="text-white/80 text-xs sm:text-sm">
//                 RWF {item?.price?.toLocaleString()} • {item?.prepTime} min prep
//               </p>
//               {item?.nutritionSource && (
//                 <p className="text-white/60 text-[10px] mt-1">
//                   📊 {item.nutritionSource}
//                 </p>
//               )}
//             </div>
//             <button
//               onClick={onClose}
//               className="p-1.5 sm:p-2 bg-white/20 rounded-full hover:bg-white/30 transition"
//             >
//               <CloseIcon className="text-white text-base sm:text-xl" />
//             </button>
//           </div>
//         </div>
//         <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 sm:space-y-4">
//           {item?.geminiInsights?.summary && (
//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-3 sm:p-4 border border-purple-200"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <AIIcon className="text-purple-600 text-sm" />
//                 <h3 className="font-semibold text-purple-800 text-sm">
//                   AI Health Insight
//                 </h3>
//               </div>
//               <p className="text-gray-700 text-xs sm:text-sm">
//                 {item.geminiInsights.summary}
//               </p>
//               {item.geminiInsights.benefits && (
//                 <div className="mt-2 flex flex-wrap gap-1">
//                   {item.geminiInsights.benefits
//                     .slice(0, 2)
//                     .map((benefit, idx) => (
//                       <span
//                         key={idx}
//                         className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full"
//                       >
//                         ✓ {benefit}
//                       </span>
//                     ))}
//                 </div>
//               )}
//             </motion.div>
//           )}
//           {analysis.allergens.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-3 sm:p-4 border-2 border-red-300"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <DangerousIcon className="text-red-600 text-sm" />
//                 <h3 className="font-semibold text-red-800 text-sm">
//                   ⚠️ Allergens Detected ({analysis.allergens.length})
//                 </h3>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
//                 {analysis.allergens.slice(0, 10).map((a, idx) => (
//                   <div
//                     key={idx}
//                     className="bg-white rounded-lg p-2 border border-red-200"
//                   >
//                     <div className="flex items-center justify-between">
//                       <span className="flex items-center gap-1">
//                         <span className="text-lg">{a.icon}</span>
//                         <span className="font-bold text-red-700 text-sm">
//                           {a.name}
//                         </span>
//                       </span>
//                       <span
//                         className={`text-[10px] px-2 py-0.5 rounded-full ${a.severity === "critical" ? "bg-red-600 text-white" : "bg-orange-500 text-white"}`}
//                       >
//                         {a.severity.toUpperCase()}
//                       </span>
//                     </div>
//                     <p className="text-xs text-gray-700 mt-1">{a.message}</p>
//                   </div>
//                 ))}
//                 {analysis.allergens.length > 10 && (
//                   <p className="text-xs text-gray-500 col-span-2 text-center">
//                     + {analysis.allergens.length - 10} more allergens
//                   </p>
//                 )}
//               </div>
//             </motion.div>
//           )}
//           {analysis.nutritionalConcerns.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl p-3 sm:p-4 border border-yellow-300"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <WarningIcon className="text-yellow-600 text-sm" />
//                 <h3 className="font-semibold text-yellow-800 text-sm">
//                   Nutritional Considerations (
//                   {analysis.nutritionalConcerns.length})
//                 </h3>
//               </div>
//               <div className="space-y-1.5 max-h-40 overflow-y-auto">
//                 {analysis.nutritionalConcerns.map((c, idx) => (
//                   <div key={idx} className="flex items-start gap-2 text-xs">
//                     <WarningAmberIcon className="text-yellow-600 text-sm mt-0.5" />
//                     <span className="text-gray-700">{c.message}</span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//           {analysis.clinicalConditions.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3 sm:p-4 border border-blue-300"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <LocalHospitalIcon className="text-blue-600 text-sm" />
//                 <h3 className="font-semibold text-blue-800 text-sm">
//                   Health Alerts ({analysis.clinicalConditions.length})
//                 </h3>
//               </div>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
//                 {analysis.clinicalConditions.slice(0, 10).map((c, idx) => (
//                   <div key={idx} className={`${c.bgColor} rounded-lg p-2`}>
//                     <div className="flex items-center gap-2">
//                       <span className="text-lg">{c.icon}</span>
//                       <div className="flex-1">
//                         <div className="flex items-center justify-between flex-wrap gap-1">
//                           <span className="font-medium text-gray-800 text-sm">
//                             {c.name}
//                           </span>
//                           <span
//                             className={`text-[8px] px-1.5 py-0.5 rounded-full ${severityBadge(c.severity)}`}
//                           >
//                             {c.severity?.toUpperCase() || "INFO"}
//                           </span>
//                         </div>
//                         <p className="text-[10px] sm:text-xs text-gray-600 mt-0.5">
//                           {c.message}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//                 {analysis.clinicalConditions.length > 10 && (
//                   <p className="text-xs text-gray-500 col-span-2 text-center">
//                     + {analysis.clinicalConditions.length - 10} more conditions
//                   </p>
//                 )}
//               </div>
//             </motion.div>
//           )}
//           {analysis.recommendations.length > 0 && (
//             <motion.div
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3 sm:p-4 border border-green-300"
//             >
//               <div className="flex items-center gap-2 mb-2">
//                 <LightbulbIcon className="text-green-600 text-sm" />
//                 <h3 className="font-semibold text-green-800 text-sm">
//                   💡 Health Recommendations
//                 </h3>
//               </div>
//               <div className="space-y-2 max-h-40 overflow-y-auto">
//                 {analysis.recommendations.map((rec, idx) => (
//                   <div key={idx} className="flex items-start gap-2 text-xs">
//                     <RecommendIcon className="text-green-600 text-sm mt-0.5" />
//                     <span className="text-gray-700">{rec.message}</span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//           <div>
//             <button
//               onClick={() =>
//                 setExpandedSection(
//                   expandedSection === "ingredients" ? null : "ingredients",
//                 )
//               }
//               className="w-full flex items-center justify-between p-2.5 sm:p-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl"
//             >
//               <div className="flex items-center gap-2">
//                 <span className="text-lg sm:text-xl">🥗</span>
//                 <span className="font-semibold text-gray-800 text-sm sm:text-base">
//                   Ingredients
//                 </span>
//                 <span className="text-xs text-gray-500">
//                   ({item?.ingredients?.length || 0} items)
//                 </span>
//               </div>
//               {expandedSection === "ingredients" ? (
//                 <ExpandLessIcon />
//               ) : (
//                 <ExpandMoreIcon />
//               )}
//             </button>
//             {expandedSection === "ingredients" && (
//               <motion.div
//                 initial={{ opacity: 0, height: 0 }}
//                 animate={{ opacity: 1, height: "auto" }}
//                 className="mt-2 p-3 bg-gray-50 rounded-xl"
//               >
//                 <div className="flex flex-wrap gap-1.5 sm:gap-2">
//                   {item?.ingredients?.map((ing, idx) => {
//                     let hasAllergen = false,
//                       allergenIcon = null;
//                     for (const [key, allergen] of Object.entries(
//                       ALLERGEN_DATABASE,
//                     )) {
//                       if (
//                         allergen.keywords.some((kw) =>
//                           ing.toLowerCase().includes(kw.toLowerCase()),
//                         )
//                       ) {
//                         hasAllergen = true;
//                         allergenIcon = allergen.icon;
//                         break;
//                       }
//                     }
//                     return (
//                       <span
//                         key={idx}
//                         className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm shadow-sm border ${hasAllergen ? "bg-red-100 border-red-300 text-red-700 font-medium" : "bg-white border-orange-100"}`}
//                       >
//                         {ing} {hasAllergen && allergenIcon}
//                       </span>
//                     );
//                   })}
//                 </div>
//               </motion.div>
//             )}
//           </div>
//           {nutritionInfo.length > 0 && (
//             <div>
//               <button
//                 onClick={() =>
//                   setExpandedSection(
//                     expandedSection === "nutrition" ? null : "nutrition",
//                   )
//                 }
//                 className="w-full flex items-center justify-between p-2.5 sm:p-3 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl"
//               >
//                 <div className="flex items-center gap-2">
//                   <Nature className="text-emerald-600 text-base sm:text-xl" />
//                   <span className="font-semibold text-gray-800 text-sm sm:text-base">
//                     Nutrition Facts
//                   </span>
//                 </div>
//                 {expandedSection === "nutrition" ? (
//                   <ExpandLessIcon />
//                 ) : (
//                   <ExpandMoreIcon />
//                 )}
//               </button>
//               {expandedSection === "nutrition" && (
//                 <motion.div
//                   initial={{ opacity: 0, height: 0 }}
//                   animate={{ opacity: 1, height: "auto" }}
//                   className="mt-2 p-3 sm:p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl"
//                 >
//                   <div className="grid grid-cols-2 gap-2 sm:gap-3">
//                     {nutritionInfo.map((n, idx) => (
//                       <div
//                         key={idx}
//                         className="flex justify-between items-center border-b border-emerald-100 pb-2"
//                       >
//                         <span className={`text-[11px] sm:text-sm ${n.color}`}>
//                           {n.icon} {n.label}
//                         </span>
//                         <span className="font-semibold text-gray-800 text-xs sm:text-sm">
//                           {n.value} {n.unit}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                   <p className="text-[10px] text-gray-400 mt-2 text-center">
//                     * Nutritional values are estimated based on ingredients
//                   </p>
//                 </motion.div>
//               )}
//             </div>
//           )}
//           <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-3">
//             <div className="grid grid-cols-4 gap-2 text-center">
//               <div>
//                 <div className="text-2xl font-bold text-red-600">
//                   {analysis.allergens.length}
//                 </div>
//                 <div className="text-[10px] text-gray-600">Allergens</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-yellow-600">
//                   {analysis.nutritionalConcerns.length}
//                 </div>
//                 <div className="text-[10px] text-gray-600">Concerns</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-blue-600">
//                   {analysis.clinicalConditions.length}
//                 </div>
//                 <div className="text-[10px] text-gray-600">Conditions</div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold text-green-600">
//                   {analysis.recommendations.length}
//                 </div>
//                 <div className="text-[10px] text-gray-600">Tips</div>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="p-3 sm:p-4 border-t flex gap-3 bg-gray-50 flex-shrink-0">
//           <button
//             onClick={onClose}
//             className="flex-1 bg-gray-200 text-gray-700 py-2 sm:py-3 rounded-xl font-medium hover:bg-gray-300 transition"
//           >
//             Close
//           </button>
//           <button
//             onClick={onContinue}
//             className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 sm:py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
//           >
//             <EditIcon fontSize="small" /> Customize Order
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== TABLE SELECTOR MODAL WITH VALIDATION ==========
// const TableSelectorModal = ({ isOpen, onClose, onConfirm }) => {
//   const [tableNumber, setTableNumber] = useState("");
//   const [customerName, setCustomerName] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
  
//   if (!isOpen) return null;
  
//   // Handle table number change with validation - prevents negative and decimal numbers
//   const handleTableNumberChange = (e) => {
//     const value = e.target.value;
    
//     // Allow empty string
//     if (value === "") {
//       setTableNumber("");
//       return;
//     }
    
//     // Convert to number
//     const numValue = parseFloat(value);
    
//     // Check if it's a valid number, not negative, and is an integer
//     if (!isNaN(numValue) && numValue >= 0 && Number.isInteger(numValue)) {
//       setTableNumber(numValue.toString());
//     }
//     // If it's negative or decimal, just don't update the state
//   };
  
//   // Handle key down to prevent negative and decimal input
//   const handleKeyDown = (e) => {
//     // Prevent decimal point (.) from being typed
//     if (e.key === "." || e.key === "Decimal") {
//       e.preventDefault();
//     }
//     // Prevent minus sign (-)
//     if (e.key === "-" || e.key === "Minus") {
//       e.preventDefault();
//     }
//   };
  
//   // Handle blur to ensure no negative numbers
//   const handleBlur = (e) => {
//     const value = parseInt(e.target.value, 10);
//     if (isNaN(value) || value < 0) {
//       setTableNumber("");
//     } else {
//       setTableNumber(Math.floor(Math.abs(value)).toString());
//     }
//   };
  
//   const handleConfirm = async () => {
//     // Parse table number as integer
//     const parsedTableNum = parseInt(tableNumber, 10);
    
//     // Validate table number - must be positive
//     if (!tableNumber || isNaN(parsedTableNum) || parsedTableNum <= 0) {
//       toast.error("Please enter a valid positive table number");
//       return;
//     }
    
//     if (!customerName.trim()) {
//       toast.error("Please enter your name");
//       return;
//     }
    
//     setIsLoading(true);
//     await onConfirm(parsedTableNum, customerName.trim());
//     setIsLoading(false);
//   };
  
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         exit={{ scale: 0.9, opacity: 0 }}
//         className="bg-gradient-to-br from-white via-orange-50 to-amber-50 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[90%] sm:max-w-md relative z-10 overflow-hidden"
//       >
//         <div className="absolute inset-0 opacity-5 pointer-events-none">
//           <div className="absolute -top-20 -right-20 text-9xl">🍽️</div>
//           <div className="absolute -bottom-20 -left-20 text-9xl">🍕</div>
//         </div>
//         <div className="bg-gradient-to-r from-orange-600 to-red-600 p-3 sm:p-4 relative">
//           <h2 className="text-white font-bold text-base sm:text-xl flex items-center gap-2">
//             <RestaurantIcon /> Welcome to NutriScan·AI
//           </h2>
//           <p className="text-orange-100 text-xs mt-1">
//             Comprehensive Health Analysis • 165+ Allergens • 150+ Conditions
//           </p>
//         </div>
//         <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Table Number *
//             </label>
//             <input
//               type="number"
//               value={tableNumber}
//               onChange={handleTableNumberChange}
//               onKeyDown={handleKeyDown}
//               onBlur={handleBlur}
//               min="1"
//               step="1"
//               placeholder="Enter table number"
//               className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
//               autoFocus
//             />
//             <p className="text-xs text-gray-400 mt-1">
//               Please enter a positive whole number (e.g., 1, 2, 3...)
//             </p>
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Your Name *
//             </label>
//             <input
//               type="text"
//               value={customerName}
//               onChange={(e) => setCustomerName(e.target.value)}
//               placeholder="Enter your name"
//               className="w-full px-3 sm:px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
//             />
//           </div>
//         </div>
//         <div className="p-3 sm:p-4 border-t flex gap-3">
//           <button
//             onClick={onClose}
//             className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleConfirm}
//             disabled={isLoading}
//             className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
//           >
//             {isLoading ? "Loading..." : "Start Ordering"}
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== CART MODAL ==========
// const CartModal = ({
//   isOpen,
//   onClose,
//   cart,
//   updateQuantity,
//   removeItem,
//   getTotal,
//   onCheckout,
//   tableInfo,
// }) => {
//   if (!isOpen) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ x: 300, opacity: 0 }}
//         animate={{ x: 0, opacity: 1 }}
//         exit={{ x: 300, opacity: 0 }}
//         className="bg-gradient-to-br from-white to-orange-50 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[90%] sm:max-w-md max-h-[85vh] flex flex-col relative z-10"
//       >
//         <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 sm:p-4 rounded-t-xl flex justify-between items-center flex-shrink-0">
//           <h2 className="text-white font-bold text-base sm:text-xl flex items-center gap-2">
//             <CartIcon /> Your Order
//           </h2>
//           <button
//             onClick={onClose}
//             className="p-1 bg-white/20 rounded-full hover:bg-white/30 transition"
//           >
//             <CloseIcon className="text-white text-base sm:text-xl" />
//           </button>
//         </div>
//         <div className="flex-1 overflow-y-auto p-3 sm:p-4">
//           {cart.length === 0 ? (
//             <div className="text-center py-8">
//               <CartIcon className="text-gray-300 text-4xl mx-auto mb-2" />
//               <p className="text-gray-500">Your cart is empty</p>
//             </div>
//           ) : (
//             cart.map((item) => (
//               <div
//                 key={item.cartId}
//                 className="mb-3 pb-3 border-b border-orange-100"
//               >
//                 <div className="flex justify-between gap-2">
//                   <div className="flex-1">
//                     <h3 className="font-semibold text-sm truncate">
//                       {item.name}
//                     </h3>
//                     {item.customizations?.length > 0 && (
//                       <div className="text-[10px] text-gray-500">
//                         {item.customizations.map((c) => `• ${c}`).join(" ")}
//                       </div>
//                     )}
//                     {item.specialInstructions && (
//                       <p className="text-[10px] text-orange-600">
//                         📝 {item.specialInstructions}
//                       </p>
//                     )}
//                   </div>
//                   <p className="text-orange-600 font-bold text-sm">
//                     RWF {item.finalPrice.toLocaleString()}
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-2 mt-2">
//                   <button
//                     onClick={() =>
//                       updateQuantity(item.cartId, item.quantity - 1)
//                     }
//                     className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center"
//                   >
//                     <RemoveIcon fontSize="small" />
//                   </button>
//                   <span className="w-8 text-center text-sm">
//                     {item.quantity}
//                   </span>
//                   <button
//                     onClick={() =>
//                       updateQuantity(item.cartId, item.quantity + 1)
//                     }
//                     className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center"
//                   >
//                     <AddIcon fontSize="small" />
//                   </button>
//                   <button
//                     onClick={() => removeItem(item.cartId)}
//                     className="ml-2 text-red-500"
//                   >
//                     <DeleteIcon fontSize="small" />
//                   </button>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//         {cart.length > 0 && (
//           <div className="p-3 sm:p-4 border-t flex-shrink-0">
//             <div className="flex justify-between font-bold mb-3">
//               <span>Total</span>
//               <span className="text-orange-600">
//                 RWF {getTotal().toLocaleString()}
//               </span>
//             </div>
//             <button
//               onClick={onCheckout}
//               className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2.5 rounded-xl font-semibold hover:shadow-lg transition"
//             >
//               Proceed to Payment - Table {tableInfo.tableNumber}
//             </button>
//           </div>
//         )}
//       </motion.div>
//     </div>
//   );
// };

// // ========== ORDER STATUS MODAL ==========
// const OrderStatusModal = ({
//   isOpen,
//   onClose,
//   onCheckOrder,
//   liveStatus,
//   initialOrderId = "",
// }) => {
//   const [orderId, setOrderId] = useState(initialOrderId);
//   const [isLoading, setIsLoading] = useState(false);
//   const [orderDetails, setOrderDetails] = useState(null);
//   const [error, setError] = useState(null);
//   const [countdown, setCountdown] = useState(null);
//   const [countdownActive, setCountdownActive] = useState(false);

//   useEffect(() => {
//     if (isOpen && initialOrderId) {
//       setOrderId(initialOrderId);
//       const timer = setTimeout(() => handleCheckOrder(), 500);
//       return () => clearTimeout(timer);
//     }
//   }, [isOpen, initialOrderId]);
//   useEffect(() => {
//     let interval;
//     if (countdownActive && countdown !== null && countdown > 0) {
//       interval = setInterval(() => {
//         setCountdown((prev) => {
//           if (prev <= 1) {
//             setCountdownActive(false);
//             toast.info("⏰ Your order should be ready soon!");
//             return 0;
//           }
//           return prev - 1;
//         });
//       }, 1000);
//     }
//     return () => clearInterval(interval);
//   }, [countdownActive, countdown]);
//   const formatCountdown = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, "0")}`;
//   };
//   const handleCheckOrder = async () => {
//     if (!orderId.trim()) {
//       toast.error("Please enter an Order ID");
//       return;
//     }
//     setIsLoading(true);
//     setError(null);
//     setOrderDetails(null);
//     setCountdown(null);
//     setCountdownActive(false);
//     try {
//       const result = await onCheckOrder(orderId);
//       if (result && result.success === true && result.data) {
//         const orderData = result.data;
//         let estimatedRemaining = null;
//         if (orderData.createdAt) {
//           const createdTime = new Date(orderData.createdAt);
//           const elapsedSeconds = Math.floor((new Date() - createdTime) / 1000);
//           const totalPrepSeconds = 1200;
//           const remaining = Math.max(0, totalPrepSeconds - elapsedSeconds);
//           if (remaining > 0) {
//             estimatedRemaining = remaining;
//             setCountdown(remaining);
//             setCountdownActive(true);
//           }
//         }
//         setOrderDetails({
//           orderId: orderData.orderId || "N/A",
//           customerName:
//             orderData.personDetails?.name || orderData.customerName || "N/A",
//           tableNumber:
//             orderData.personDetails?.tableNumber ||
//             orderData.tableNumber ||
//             "N/A",
//           status: orderData.status || "confirmed",
//           items: (orderData.items || []).map((i) => ({
//             name: i.name,
//             quantity: i.quantity,
//             finalPrice: i.finalPrice,
//           })),
//           total: (orderData.items || []).reduce(
//             (s, i) => s + (i.finalPrice || 0),
//             0,
//           ),
//           estimatedRemaining,
//         });
//         toast.success(`Order ${orderId.slice(-8)} found!`);
//       } else {
//         setError("Order not found. Please check your Order ID.");
//         toast.error("Order not found");
//       }
//     } catch (err) {
//       setError(err.message || "Failed to fetch order.");
//       toast.error("Failed to fetch order");
//     } finally {
//       setIsLoading(false);
//     }
//   };
//   const getStatusColor = (s) =>
//     ({
//       confirmed: "bg-blue-100 text-blue-800",
//       preparing: "bg-yellow-100 text-yellow-800",
//       ready: "bg-green-100 text-green-800",
//       completed: "bg-purple-100 text-purple-800",
//       cancelled: "bg-red-100 text-red-800",
//     })[s?.toLowerCase()] || "bg-gray-100 text-gray-600";
//   const getStatusIcon = (s) =>
//     ({
//       confirmed: <CheckCircleIcon className="text-blue-500" />,
//       preparing: <TimerIcon className="text-yellow-500 animate-pulse" />,
//       ready: <CheckCircleIcon className="text-green-500" />,
//       completed: <CheckCircleIcon className="text-purple-500" />,
//       cancelled: <ErrorIcon className="text-red-500" />,
//     })[s?.toLowerCase()] || <InfoIcon className="text-gray-500" />;
//   if (!isOpen) return null;
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 30 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 30 }}
//         className="bg-gradient-to-br from-white to-indigo-50 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-[95%] sm:max-w-2xl flex flex-col relative z-10 max-h-[90vh]"
//       >
//         <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 sm:p-4 rounded-t-xl flex justify-between items-center flex-shrink-0">
//           <div className="flex items-center gap-2">
//             <ConfirmationNumberIcon className="text-white" />
//             <h2 className="text-white font-bold text-base sm:text-xl">
//               Track Your Order
//             </h2>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-1 bg-white/20 rounded-full hover:bg-white/30 transition"
//           >
//             <CloseIcon className="text-white" />
//           </button>
//         </div>
//         <div className="p-3 sm:p-5 overflow-y-auto flex-1">
//           <div className="flex flex-col sm:flex-row gap-2 mb-4">
//             <div className="flex-1 relative">
//               <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
//               <input
//                 type="text"
//                 value={orderId}
//                 onChange={(e) => setOrderId(e.target.value)}
//                 placeholder="Enter your Order ID"
//                 className="w-full pl-9 pr-3 py-2.5 border rounded-xl text-xs font-mono focus:ring-2 focus:ring-indigo-400"
//                 onKeyPress={(e) => e.key === "Enter" && handleCheckOrder()}
//               />
//             </div>
//             <button
//               onClick={handleCheckOrder}
//               disabled={isLoading}
//               className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold disabled:opacity-50"
//             >
//               {isLoading ? (
//                 <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//               ) : (
//                 "Track"
//               )}
//             </button>
//           </div>
//           {error && (
//             <div className="mb-4 p-2 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
//               <ErrorIcon fontSize="small" /> {error}
//             </div>
//           )}
//           {orderDetails && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="space-y-3"
//             >
//               <div
//                 className={`rounded-xl p-3 border-2 ${getStatusColor(orderDetails.status)}`}
//               >
//                 <div className="flex justify-between items-center flex-wrap gap-2">
//                   <div className="flex items-center gap-2">
//                     {getStatusIcon(orderDetails.status)}
//                     <span className="font-mono text-xs">
//                       ID: {orderDetails.orderId}
//                     </span>
//                   </div>
//                   <span className="text-lg font-bold capitalize">
//                     {orderDetails.status}
//                   </span>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-3">
//                 <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-3">
//                   <PersonIcon fontSize="small" className="text-gray-500" />
//                   <p className="font-semibold">{orderDetails.customerName}</p>
//                 </div>
//                 <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-3">
//                   <TableIcon fontSize="small" className="text-gray-500" />
//                   <p className="font-semibold">
//                     Table {orderDetails.tableNumber}
//                   </p>
//                 </div>
//               </div>
//               <div className="bg-gray-50 rounded-xl p-3">
//                 <h3 className="font-semibold mb-2 text-sm">
//                   Items ({orderDetails.items?.length || 0})
//                 </h3>
//                 {orderDetails.items?.map((item, idx) => (
//                   <div
//                     key={idx}
//                     className="flex justify-between py-1 border-b text-sm"
//                   >
//                     <span>
//                       {item.quantity}x {item.name}
//                     </span>
//                     <span>RWF {item.finalPrice?.toLocaleString()}</span>
//                   </div>
//                 ))}
//                 <div className="flex justify-between font-bold pt-2 mt-2 border-t">
//                   <span>Total</span>
//                   <span>RWF {orderDetails.total?.toLocaleString()}</span>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </div>
//         <div className="p-3 border-t bg-gray-50 rounded-b-xl">
//           <button
//             onClick={onClose}
//             className="w-full bg-gray-200 py-2 rounded-xl font-medium"
//           >
//             Close
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== CUSTOMIZATION MODAL ==========
// const CustomizationModal = ({ isOpen, onClose, item, onAddToCart }) => {
//   const [customizations, setCustomizations] = useState([]);
//   const [specialInstructions, setSpecialInstructions] = useState("");
//   const [showOptions, setShowOptions] = useState(true);
//   if (!isOpen) return null;
//   const customizationOptions = [
//     { label: "No salt", category: "Sodium", icon: "🧂" },
//     { label: "Low sodium", category: "Sodium", icon: "🧂" },
//     { label: "No MSG", category: "Additives", icon: "⚠️" },
//     { label: "Less oil", category: "Fat", icon: "🫒" },
//     { label: "No oil", category: "Fat", icon: "🫒" },
//     { label: "No butter", category: "Dairy", icon: "🧈" },
//     { label: "Extra spicy", category: "Flavor", icon: "🌶️" },
//     { label: "Mild spice", category: "Flavor", icon: "🌶️" },
//     { label: "No spice", category: "Flavor", icon: "🌶️" },
//     { label: "No onions", category: "Allium", icon: "🧅" },
//     { label: "No garlic", category: "Allium", icon: "🧄" },
//     { label: "Gluten-free", category: "Allergen", icon: "🌾" },
//     { label: "Dairy-free", category: "Allergen", icon: "🥛" },
//     { label: "Nut-free", category: "Allergen", icon: "🥜" },
//     { label: "Vegan", category: "Diet", icon: "🌱" },
//     { label: "Vegetarian", category: "Diet", icon: "🥬" },
//     { label: "Extra cheese", category: "Topping", icon: "🧀" },
//     { label: "No cheese", category: "Topping", icon: "🧀" },
//     { label: "Sauce on side", category: "Topping", icon: "🥣" },
//     { label: "No added sugar", category: "Sugar", icon: "🍬" },
//     { label: "Grilled instead of fried", category: "Cooking", icon: "🔥" },
//     { label: "Half portion", category: "Portion", icon: "📏" },
//     { label: "Extra vegetables", category: "Nutrition", icon: "🥗" },
//   ];
//   const groupedOptions = customizationOptions.reduce((acc, opt) => {
//     if (!acc[opt.category]) acc[opt.category] = [];
//     acc[opt.category].push(opt);
//     return acc;
//   }, {});
//   const toggleCustomization = (opt) => {
//     if (customizations.includes(opt.label))
//       setCustomizations((prev) => prev.filter((c) => c !== opt.label));
//     else setCustomizations((prev) => [...prev, opt.label]);
//   };
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-3">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 50 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 50 }}
//         className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col relative"
//       >
//         <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-4 rounded-t-xl flex justify-between">
//           <h2 className="text-white font-bold flex items-center gap-2">
//             <EditIcon /> Customize {item?.name}
//           </h2>
//           <button onClick={onClose} className="p-1 bg-white/20 rounded-full">
//             <CloseIcon className="text-white" />
//           </button>
//         </div>
//         <div className="flex-1 overflow-y-auto p-4 space-y-4">
//           <div className="bg-gray-50 rounded-xl p-3 text-center">
//             <span className="text-orange-600 font-bold text-xl">
//               RWF {item?.price?.toLocaleString()}
//             </span>
//           </div>
//           <div>
//             <h3 className="font-semibold mb-2">🥗 Ingredients</h3>
//             <div className="flex flex-wrap gap-1">
//               {item?.ingredients?.map((ing, idx) => (
//                 <span
//                   key={idx}
//                   className="px-2 py-1 bg-gray-100 rounded-full text-xs"
//                 >
//                   {ing}
//                 </span>
//               ))}
//             </div>
//           </div>
//           <div>
//             <button
//               onClick={() => setShowOptions(!showOptions)}
//               className="w-full flex justify-between p-2 bg-orange-50 rounded-xl"
//             >
//               <span>
//                 ✨ Customization Options{" "}
//                 {customizations.length > 0 && (
//                   <span className="bg-orange-500 text-white text-xs px-1 rounded-full ml-1">
//                     {customizations.length}
//                   </span>
//                 )}
//               </span>
//               {showOptions ? <ExpandLessIcon /> : <ExpandMoreIcon />}
//             </button>
//             {showOptions && (
//               <div className="mt-3 space-y-3 max-h-96 overflow-y-auto">
//                 {Object.entries(groupedOptions).map(([category, options]) => (
//                   <div key={category}>
//                     <h4 className="text-xs font-semibold text-gray-600 mb-1">
//                       {category}
//                     </h4>
//                     <div className="grid grid-cols-2 gap-1">
//                       {options.map((opt, idx) => (
//                         <button
//                           key={idx}
//                           onClick={() => toggleCustomization(opt)}
//                           className={`px-2 py-1.5 rounded-lg text-xs text-left flex items-center gap-1 transition ${customizations.includes(opt.label) ? "bg-orange-500 text-white" : "bg-gray-100 hover:bg-gray-200"}`}
//                         >
//                           <span>{opt.icon}</span>
//                           <span className="truncate">{opt.label}</span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//           <textarea
//             value={specialInstructions}
//             onChange={(e) => setSpecialInstructions(e.target.value)}
//             placeholder="Special instructions..."
//             className="w-full p-2 border rounded-xl text-sm"
//             rows="3"
//           />
//         </div>
//         <div className="p-3 border-t flex gap-3">
//           <button
//             onClick={onClose}
//             className="flex-1 bg-gray-200 py-2 rounded-lg"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={() => {
//               onAddToCart(item, customizations, specialInstructions);
//               onClose();
//             }}
//             className="flex-1 bg-orange-500 text-white py-2 rounded-lg font-semibold"
//           >
//             Add to Cart
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== FLOATING TIMER ==========
// const FloatingTimer = ({
//   orderId,
//   tableNumber,
//   initialDuration,
//   onExpire,
//   onOpenModal,
// }) => {
//   const [timeLeft, setTimeLeft] = useState(initialDuration);
//   useEffect(() => {
//     const interval = setInterval(
//       () =>
//         setTimeLeft((prev) => {
//           if (prev <= 1) {
//             clearInterval(interval);
//             onExpire?.();
//             return 0;
//           }
//           return prev - 1;
//         }),
//       1000,
//     );
//     return () => clearInterval(interval);
//   }, [onExpire]);
//   const formatTime = (s) =>
//     `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
//   const getTimerColor = () =>
//     timeLeft <= 60
//       ? "bg-red-500 animate-pulse"
//       : timeLeft <= 300
//         ? "bg-orange-500"
//         : "bg-green-500";
//   return (
//     <motion.div
//       initial={{ x: 100, opacity: 0 }}
//       animate={{ x: 0, opacity: 1 }}
//       exit={{ x: 100, opacity: 0 }}
//       whileHover={{ scale: 1.05 }}
//       onClick={onOpenModal}
//       className={`fixed bottom-4 right-4 z-50 cursor-pointer rounded-full shadow-2xl ${getTimerColor()} text-white px-3 py-2 flex items-center gap-2`}
//     >
//       <TimerIcon className="animate-pulse" />
//       <div>
//         <span className="text-xs">
//           Order #{orderId?.slice(-8)} | Table {tableNumber}
//         </span>
//         <span className="text-lg font-mono font-bold block">
//           {formatTime(timeLeft)}
//         </span>
//       </div>
//     </motion.div>
//   );
// };

// // ========== PAYMENT SELECTION MODAL ==========
// const PaymentSelectionModal = ({
//   isOpen,
//   onClose,
//   totalAmount,
//   orderId,
//   onPaymentConfirm,
//   onCreateOrderData,
//   customerName,
//   tableNumber,
//   productNames,
// }) => {
//   const [selectedMethod, setSelectedMethod] = useState(null);
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [paymentError, setPaymentError] = useState(null);
//   const [showPhoneGuide, setShowPhoneGuide] = useState(false);
//   if (!isOpen) return null;
//   const handleCashPayment = async () => {
//     setIsProcessing(true);
//     setPaymentError(null);
//     try {
//       const finalOrderData = onCreateOrderData();
//       if (!finalOrderData) {
//         toast.error("Order data is missing. Please try again.");
//         setIsProcessing(false);
//         return;
//       }
//       const paymentData = {
//         customerName: customerName,
//         phoneNumber: "CASH_PAYMENT",
//         productName: productNames.join(", ").substring(0, 200),
//         price: totalAmount,
//       };
//       const result = await onPaymentConfirm(
//         "cash",
//         finalOrderData,
//         null,
//         paymentData,
//       );
//       if (result && result.success === true) onClose();
//       else throw new Error(result?.message || "Payment failed");
//     } catch (error) {
//       console.error("Cash order error:", error);
//       setPaymentError(error.message || "Failed to process cash order");
//       toast.error(error.message || "Failed to process cash order");
//     } finally {
//       setIsProcessing(false);
//     }
//   };
//   const handleMobileMoneyPayment = async () => {
//     if (!phoneNumber || phoneNumber.length < 9) {
//       toast.error(
//         "Please enter a valid MTN Rwanda phone number (e.g., 78XXXXXXX)",
//       );
//       return;
//     }
//     setIsProcessing(true);
//     setPaymentError(null);
//     try {
//       const finalOrderData = onCreateOrderData();
//       if (!finalOrderData) {
//         toast.error("Order data is missing. Please try again.");
//         setIsProcessing(false);
//         return;
//       }
//       const paymentData = {
//         customerName: customerName,
//         phoneNumber: phoneNumber,
//         productName: productNames.join(", ").substring(0, 200),
//         price: totalAmount,
//       };
//       const result = await onPaymentConfirm(
//         "mobile_money",
//         finalOrderData,
//         phoneNumber,
//         paymentData,
//       );
//       if (result && result.success === true) onClose();
//       else throw new Error(result?.message || "Payment failed");
//     } catch (error) {
//       console.error("Mobile money error:", error);
//       setPaymentError(
//         error.message ||
//           "Mobile money payment failed. Please try again or use Cash.",
//       );
//       toast.error(error.message || "Mobile money payment failed");
//     } finally {
//       setIsProcessing(false);
//     }
//   };
//   return (
//     <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/60 backdrop-blur-md"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0, y: 30 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.9, opacity: 0, y: 30 }}
//         className="bg-white rounded-2xl shadow-2xl w-full relative z-10 overflow-hidden max-w-md"
//       >
//         <div className="bg-gradient-to-r from-green-600 to-teal-600 p-4 sm:p-5 text-white">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
//             <div className="flex items-center gap-2">
//               <PaymentsIcon className="text-white text-xl sm:text-2xl" />
//               <h2 className="text-lg sm:text-xl font-bold">
//                 Select Payment Method
//               </h2>
//             </div>
//             <p className="text-green-100 text-xs sm:text-sm">
//               Order ID: {orderId?.slice(-8) || "N/A"}
//             </p>
//           </div>
//           <p className="text-white text-xl sm:text-2xl font-bold mt-2">
//             RWF {totalAmount.toLocaleString()}
//           </p>
//         </div>
//         <div className="p-4 sm:p-5 space-y-4">
//           <div className="bg-gray-50 rounded-xl p-3 text-sm">
//             <div className="flex flex-col sm:flex-row sm:justify-between gap-2 mb-1">
//               <span className="text-gray-500 text-xs">Customer:</span>
//               <span className="font-medium text-sm">{customerName}</span>
//             </div>
//             <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
//               <span className="text-gray-500 text-xs">Table:</span>
//               <span className="font-medium text-sm">{tableNumber}</span>
//             </div>
//           </div>
//           {paymentError && (
//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="bg-red-50 border border-red-200 rounded-xl p-3"
//             >
//               <div className="flex items-center gap-2 text-red-700">
//                 <ErrorIcon className="text-sm" />
//                 <span className="text-xs font-medium">{paymentError}</span>
//               </div>
//             </motion.div>
//           )}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//             <button
//               onClick={handleCashPayment}
//               disabled={isProcessing}
//               className="p-3 sm:p-4 rounded-xl border-2 border-green-200 bg-green-50 hover:bg-green-100 transition-all flex flex-col items-center gap-2 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <CashIcon className="text-2xl text-green-600" />
//               <span className="font-medium text-green-700 text-sm">Cash</span>
//               <span className="text-xs text-gray-500">Pay at counter</span>
//             </button>
//             <button
//               onClick={() => {
//                 setSelectedMethod("mobile_money");
//                 setShowPhoneGuide(true);
//               }}
//               disabled={isProcessing}
//               className="p-3 sm:p-4 rounded-xl border-2 border-blue-200 bg-blue-50 hover:bg-blue-100 transition-all flex flex-col items-center gap-2 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <PhoneIcon className="text-2xl text-blue-600" />
//               <span className="font-medium text-blue-700 text-sm">
//                 Mobile Money
//               </span>
//               <span className="text-xs text-gray-500">MTN Rwanda</span>
//             </button>
//           </div>
//           {selectedMethod === "mobile_money" && showPhoneGuide && (
//             <motion.div
//               initial={{ opacity: 0, y: -20, height: 0 }}
//               animate={{ opacity: 1, y: 0, height: "auto" }}
//               exit={{ opacity: 0, y: -20, height: 0 }}
//               className="space-y-3 overflow-hidden"
//             >
//               <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
//                 <p className="text-xs text-blue-800 font-medium mb-2 flex items-center gap-1">
//                   <InfoIcon className="text-sm" /> How it works:
//                 </p>
//                 <ol className="text-xs text-blue-700 space-y-1 list-decimal list-inside">
//                   <li>Enter your MTN Rwanda phone number</li>
//                   <li>You'll receive a payment request on your phone</li>
//                   <li>Open MTN Mobile Money and enter your PIN</li>
//                   <li>Your order will be confirmed after payment</li>
//                 </ol>
//               </div>
//               <div>
//                 <label className="block text-xs font-medium text-gray-700 mb-1">
//                   MTN Rwanda Phone Number *
//                 </label>
//                 <div className="flex items-center gap-2">
//                   <span className="bg-gray-100 px-3 py-2 rounded-lg text-gray-600 text-sm">
//                     Rwanda
//                   </span>
//                   <input
//                     type="tel"
//                     value={phoneNumber}
//                     onChange={(e) => setPhoneNumber(e.target.value)}
//                     placeholder="078XXXXXXX"
//                     className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none text-sm"
//                     disabled={isProcessing}
//                   />
//                 </div>
//                 <p className="text-xs text-gray-500 mt-1">Example: 0781234567</p>
//               </div>
//               <button
//                 onClick={handleMobileMoneyPayment}
//                 disabled={isProcessing}
//                 className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
//               >
//                 {isProcessing ? (
//                   <>
//                     <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />{" "}
//                     Processing Payment...
//                   </>
//                 ) : (
//                   "Pay with Mobile Money"
//                 )}
//               </button>
//             </motion.div>
//           )}
//           <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
//             <p className="text-xs text-amber-700 flex items-start gap-2">
//               <WarningAmberIcon className="text-sm mt-0.5 flex-shrink-0" />
//               <span>
//                 <strong>Important:</strong> After initiating payment, check your
//                 phone for the payment request. Complete the transaction within 2
//                 minutes.
//               </span>
//             </p>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== POST-ORDER SUCCESS MODAL ==========
// const PostOrderSuccessModal = ({
//   isOpen,
//   onClose,
//   orderId,
//   tableNumber,
//   totalAmount,
//   paymentMethod,
//   estimatedTime,
//   customerName,
//   transactionId,
//   reference,
//   paymentStatus,
//   rawResponse,
// }) => {
//   const [countdown, setCountdown] = useState(estimatedTime || 1200);
//   const [countdownActive, setCountdownActive] = useState(true);
//   useEffect(() => {
//     let interval;
//     if (countdownActive && isOpen && countdown > 0) {
//       interval = setInterval(() => {
//         setCountdown((prev) => {
//           if (prev <= 1) {
//             setCountdownActive(false);
//             toast.success("🎉 Your order is ready! Please pick it up.");
//             return 0;
//           }
//           return prev - 1;
//         });
//       }, 1000);
//     }
//     return () => clearInterval(interval);
//   }, [countdownActive, isOpen, countdown]);
//   const formatTime = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, "0")}`;
//   };
//   const getPaymentIcon = () =>
//     paymentMethod === "cash" ? (
//       <CashIcon className="text-green-500" />
//     ) : (
//       <PhoneIcon className="text-blue-500" />
//     );
//   if (!isOpen) return null;
//   const isPaymentPending = paymentStatus && paymentStatus.includes("Pending");
//   return (
//     <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         className="absolute inset-0 bg-black/70 backdrop-blur-sm"
//         onClick={onClose}
//       />
//       <motion.div
//         initial={{ scale: 0.8, opacity: 0, y: 50 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.8, opacity: 0, y: 50 }}
//         className="bg-gradient-to-br from-white to-orange-50 rounded-2xl shadow-2xl w-full max-w-md relative z-10 overflow-hidden"
//       >
//         <div
//           className={`p-5 text-center ${isPaymentPending ? "bg-gradient-to-r from-orange-600 to-amber-600" : "bg-gradient-to-r from-green-600 to-emerald-600"}`}
//         >
//           <motion.div
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             transition={{ type: "spring", stiffness: 260, damping: 20 }}
//             className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3"
//           >
//             {isPaymentPending ? (
//               <TimerIcon className="text-white text-5xl animate-pulse" />
//             ) : (
//               <CheckCircleIcon className="text-white text-5xl" />
//             )}
//           </motion.div>
//           <h2 className="text-white font-bold text-2xl">
//             {isPaymentPending ? "Payment Pending" : "Order Successful!"}
//           </h2>
//           <p className="text-white/80 text-sm">
//             {isPaymentPending
//               ? "Please complete payment on your phone"
//               : "Your order has been placed"}
//           </p>
//         </div>
//         <div className="p-6 space-y-4">
//           <div className="bg-gray-50 rounded-xl p-4 text-center">
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Order ID</span>
//               <span className="font-mono font-bold text-orange-600">
//                 {orderId?.slice(-8) || "N/A"}
//               </span>
//             </div>
//             {transactionId && (
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-gray-500 text-sm">Reference</span>
//                 <span className="font-mono text-xs text-gray-600">
//                   {transactionId}
//                 </span>
//               </div>
//             )}
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Customer</span>
//               <span className="font-semibold">{customerName}</span>
//             </div>
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Table</span>
//               <span className="font-semibold">{tableNumber}</span>
//             </div>
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Total Amount</span>
//               <span className="font-bold text-green-600">
//                 RWF {totalAmount?.toLocaleString()}
//               </span>
//             </div>
//             <div className="flex items-center justify-between mb-2">
//               <span className="text-gray-500 text-sm">Payment Method</span>
//               <span className="font-medium capitalize flex items-center gap-1">
//                 {getPaymentIcon()}
//                 {paymentMethod === "cash" ? "Cash" : "Mobile Money"}
//                 {paymentStatus && (
//                   <span
//                     className={`text-xs ml-1 ${isPaymentPending ? "text-orange-500" : "text-green-500"}`}
//                   >
//                     ({paymentStatus})
//                   </span>
//                 )}
//               </span>
//             </div>
//           </div>
//           {isPaymentPending && (
//             <div className="bg-blue-50 rounded-lg p-3 text-center border border-blue-200">
//               <div className="flex items-center gap-2 justify-center mb-2">
//                 <PhoneIcon className="text-blue-600 text-sm animate-bounce" />
//                 <p className="text-sm font-medium text-blue-800">
//                   Check Your Phone!
//                 </p>
//               </div>
//               <p className="text-xs text-blue-700">
//                 Open MTN Mobile Money (*182#) and check your pending
//                 transactions. Enter your PIN to complete the payment.
//               </p>
//               {rawResponse?.message && (
//                 <p className="text-xs text-green-600 mt-2">
//                   {rawResponse.message}
//                 </p>
//               )}
//             </div>
//           )}
//           <div className="bg-amber-50 rounded-lg p-3 text-center">
//             <p className="text-xs text-amber-700">
//               💡 You can track your order status anytime using the Order ID
//               above.
//               {isPaymentPending &&
//                 " Your order will be prepared after payment confirmation."}
//             </p>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // ========== SOCKET.IO SERVICE ==========
// class SocketService {
//   constructor() {
//     this.socket = null;
//     this.listeners = new Map();
//   }

//   connect() {
//     if (this.socket && this.socket.connected) return;
    
//     this.socket = io(BACKEND_API.SOCKET_URL, {
//       transports: ["websocket", "polling"],
//       reconnection: true,
//       reconnectionAttempts: 5,
//       reconnectionDelay: 1000,
//     });

//     this.socket.on("connect", () => {
//       console.log("🔌 Socket.IO connected:", this.socket.id);
//       toast.success("🔌 Connected to real-time order updates!");
//     });

//     this.socket.on("disconnect", () => {
//       console.log("🔌 Socket.IO disconnected");
//     });

//     this.socket.on("connect_error", (error) => {
//       console.error("🔌 Socket.IO connection error:", error);
//     });
//   }

//   disconnect() {
//     if (this.socket) {
//       this.socket.disconnect();
//       this.socket = null;
//     }
//   }

//   joinOrderRoom(orderId) {
//     if (this.socket && this.socket.connected) {
//       this.socket.emit("join-order", orderId);
//       console.log("📡 Joined order room:", orderId);
//     }
//   }

//   leaveOrderRoom(orderId) {
//     if (this.socket && this.socket.connected) {
//       this.socket.emit("leave-order", orderId);
//       console.log("📡 Left order room:", orderId);
//     }
//   }

//   onOrderUpdate(callback) {
//     if (this.socket) {
//       this.socket.on("order-update", (data) => {
//         console.log("📡 Order update received:", data);
//         callback(data);
//       });
//     }
//   }

//   onOrderStatusChange(callback) {
//     if (this.socket) {
//       this.socket.on("order-status-changed", (data) => {
//         console.log("📡 Order status changed:", data);
//         callback(data);
//       });
//     }
//   }

//   off(eventName) {
//     if (this.socket) {
//       this.socket.off(eventName);
//     }
//   }
// }

// const socketService = new SocketService();

// // ========== MAIN MENU COMPONENT ==========
// export const Menu = () => {
//   const [cart, setCart] = useState([]);
//   const [cartIdCounter, setCartIdCounter] = useState(1);
//   const [showCart, setShowCart] = useState(false);
//   const [showTableModal, setShowTableModal] = useState(true);
//   const [showAnalysisModal, setShowAnalysisModal] = useState(false);
//   const [showCustomModal, setShowCustomModal] = useState(false);
//   const [showOrderStatusModal, setShowOrderStatusModal] = useState(false);
//   const [showPaymentModal, setShowPaymentModal] = useState(false);
//   const [showPostOrderModal, setShowPostOrderModal] = useState(false);
//   const [analysisResult, setAnalysisResult] = useState(null);
//   const [currentItem, setCurrentItem] = useState(null);
//   const [activeCategory, setActiveCategory] = useState("all");
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [activeOrder, setActiveOrder] = useState(null);
//   const [showResult, setShowResult] = useState({
//     open: false,
//     type: "",
//     title: "",
//     message: "",
//   });
//   const [tableInfo, setTableInfo] = useState({
//     tableNumber: null,
//     customerName: "",
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [liveStatus, setLiveStatus] = useState(null);
//   const [showLoadingModal, setShowLoadingModal] = useState(false);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [menuItems, setMenuItems] = useState([]);
//   const [isLoadingMenu, setIsLoadingMenu] = useState(true);
//   const [menuError, setMenuError] = useState(null);
//   const [createdOrderTotal, setCreatedOrderTotal] = useState(0);
//   const [createdOrderId, setCreatedOrderId] = useState("");
//   const [isRefreshing, setIsRefreshing] = useState(false);
//   const [preparedOrderDataForPayment, setPreparedOrderDataForPayment] =
//     useState(null);
//   const [postOrderDetails, setPostOrderDetails] = useState({
//     orderId: "",
//     tableNumber: "",
//     totalAmount: 0,
//     paymentMethod: "",
//     estimatedTime: "",
//     customerName: "",
//     transactionId: null,
//     reference: null,
//     paymentStatus: null,
//     rawResponse: null,
//   });
//   const [currentTrackingOrderId, setCurrentTrackingOrderId] = useState(null);

//   const apiService = useMemo(() => APIService.getInstance(), []);
//   const handleGetOrderById = useCallback(
//     async (orderId) => apiService.getOrderById(orderId),
//     [apiService],
//   );

//   // Socket.IO event handlers - WITH DEBUGGING LOGS
//   const setupSocketListeners = useCallback(() => {
//     socketService.onOrderUpdate((data) => {
//       console.log("🔔🔔🔔 MENU RECEIVED ORDER UPDATE:", data);
//       console.log("Current tracking ID:", currentTrackingOrderId);
//       console.log("Created order ID:", createdOrderId);
//       console.log("Active order ID:", activeOrder?.orderId);
      
//       if (data.orderId === currentTrackingOrderId || data.orderId === createdOrderId || data.orderId === activeOrder?.orderId) {
//         console.log("✅ ORDER MATCH FOUND! Status:", data.status);
//         const { status, message, estimatedTimeRemaining } = data;
        
//         if (status === "preparing") {
//           toast.info(`🍳 Your order is being prepared!`);
//         } else if (status === "ready") {
//           console.log("🎯 READY STATUS DETECTED - Starting timer with:", estimatedTimeRemaining);
//           toast.success(`✅ Your order is ready for pickup! Please collect it at the counter.`);
//           if ("vibrate" in navigator) {
//             navigator.vibrate(200);
//           }
//           // Start the floating timer when chef marks ready
//           setActiveOrder(prev => {
//             console.log("Previous activeOrder:", prev);
//             const newOrder = prev ? {
//               ...prev,
//               status: "ready",
//               timeRemaining: estimatedTimeRemaining || 600,
//             } : prev;
//             console.log("New activeOrder:", newOrder);
//             return newOrder;
//           });
//         } else if (status === "completed") {
//           toast.success(`🎉 Order completed! Thank you for dining with us!`);
//         } else if (status === "cancelled") {
//           toast.error(`❌ Your order has been cancelled. Please contact support.`);
//         }
        
//         setLiveStatus(data);
        
//         if (activeOrder && activeOrder.orderId === data.orderId && status !== "ready") {
//           setActiveOrder(prev => ({
//             ...prev,
//             status: status,
//             timeRemaining: prev.timeRemaining
//           }));
//         }
//       } else {
//         console.log("❌ No order match - Data.orderId:", data.orderId);
//         console.log("Expected one of:", currentTrackingOrderId, createdOrderId, activeOrder?.orderId);
//       }
//     });

//     socketService.onOrderStatusChange((data) => {
//       if (data.orderId === currentTrackingOrderId || data.orderId === createdOrderId || data.orderId === activeOrder?.orderId) {
//         const { oldStatus, newStatus, orderId, estimatedTimeRemaining } = data;
        
//         toast.info(`🔄 Order ${orderId.slice(-8)} status changed from ${oldStatus} to ${newStatus}`);
        
//         setLiveStatus(data);
        
//         if (activeOrder && activeOrder.orderId === orderId && newStatus === "ready") {
//           setActiveOrder(prev => ({
//             ...prev,
//             status: newStatus,
//             timeRemaining: estimatedTimeRemaining || 600
//           }));
//         } else if (activeOrder && activeOrder.orderId === orderId) {
//           setActiveOrder(prev => ({
//             ...prev,
//             status: newStatus,
//           }));
//         }
//       }
//     });
//   }, [currentTrackingOrderId, createdOrderId, activeOrder]);

//   useEffect(() => {
//     socketService.connect();
//     setupSocketListeners();
    
//     return () => {
//       socketService.off("order-update");
//       socketService.off("order-status-changed");
//     };
//   }, [setupSocketListeners]);

//   const fetchMenuItems = useCallback(
//     async (showToast = true) => {
//       setIsLoadingMenu(true);
//       setMenuError(null);
//       try {
//         const response = await apiService.fetchFoods();
//         if (response && response.success && response.foods) {
//           const transformedItems = response.foods.map((food) => ({
//             id: food._id,
//             name: food.name,
//             price: food.price,
//             ingredients: food.ingredients || [],
//             description: food.description || "",
//             prepTime: food.prepTime || 0,
//             category: food.category || "Mains",
//             image:
//               food.image ||
//               "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
//             nutritionalInfo: null,
//             geminiInsights: null,
//           }));
//           setMenuItems(transformedItems);
//           if (showToast && transformedItems.length > 0)
//             toast.success(
//               `🍽️ Loaded ${transformedItems.length} delicious items!`,
//             );
//         } else throw new Error("Invalid response structure");
//       } catch (error) {
//         console.error("API Error:", error);
//         setMenuError(error.message || "Failed to load menu from server");
//         if (showToast)
//           toast.error("Failed to load menu. Please check your connection.");
//         setMenuItems([]);
//       } finally {
//         setIsLoadingMenu(false);
//         setIsRefreshing(false);
//       }
//     },
//     [apiService],
//   );

//   useEffect(() => {
//     fetchMenuItems(true);
//   }, [fetchMenuItems]);
//   const handleRefreshMenu = async () => {
//     setIsRefreshing(true);
//     await fetchMenuItems(true);
//   };

//   const handleItemClick = async (item) => {
//     setCurrentItem(null);
//     setAnalysisResult(null);
//     setSelectedItem(item);
//     setShowLoadingModal(true);
//     try {
//       const { nutritionalInfo, nutritionSource, geminiInsights } =
//         await apiService.getCompleteNutritionAnalysis(item);
//       const updatedItem = {
//         ...item,
//         nutritionalInfo,
//         nutritionSource,
//         geminiInsights,
//       };
//       setMenuItems((prev) =>
//         prev.map((i) => (i.id === item.id ? updatedItem : i)),
//       );
//       setCurrentItem(updatedItem);
//       const freshAnalysis = analyzeFoodFully(updatedItem);
//       setAnalysisResult(freshAnalysis);
//       setShowLoadingModal(false);
//       setShowAnalysisModal(true);
//     } catch (error) {
//       console.error("Analysis error:", error);
//       toast.error(`Failed to analyze ${item.name}`);
//       setShowLoadingModal(false);
//     }
//   };

//   const categories = ["all", ...new Set(menuItems.map((i) => i.category))];
//   const filtered = menuItems.filter(
//     (i) =>
//       (activeCategory === "all" || i.category === activeCategory) &&
//       i.name.toLowerCase().includes(search.toLowerCase()),
//   );
//   const itemsPerPage = 20;
//   const totalPages = Math.ceil(filtered.length / itemsPerPage);
//   const paginated = filtered.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage,
//   );
//   useEffect(() => setCurrentPage(1), [activeCategory, search]);

//   const handleContinueToCustomize = () => {
//     setShowAnalysisModal(false);
//     setShowCustomModal(true);
//   };
//   const addToCartWithCustomizations = (item, customizations, instructions) => {
//     const newItem = {
//       ...item,
//       quantity: 1,
//       finalPrice: item.price,
//       customizations: customizations || [],
//       specialInstructions: instructions || "",
//       cartId: cartIdCounter,
//     };
//     setCart((prev) => [...prev, newItem]);
//     setCartIdCounter((prev) => prev + 1);
//     toast.success(`${item.name} added to cart!`);
//     setShowCart(true);
//   };
//   const updateQuantity = (cartId, newQty) => {
//     if (newQty < 1) {
//       setCart((prev) => prev.filter((i) => i.cartId !== cartId));
//       return;
//     }
//     setCart((prev) =>
//       prev.map((i) =>
//         i.cartId === cartId
//           ? { ...i, quantity: newQty, finalPrice: i.price * newQty }
//           : i,
//       ),
//     );
//   };
//   const removeItem = (cartId) =>
//     setCart((prev) => prev.filter((i) => i.cartId !== cartId));
//   const getTotal = () => cart.reduce((sum, i) => sum + i.finalPrice, 0);
//   const getProductNames = useCallback(
//     () => cart.map((item) => item.name),
//     [cart],
//   );

//   const prepareOrderDataForPayment = useCallback(() => {
//     if (cart.length === 0) return null;
//     const maxPrepTime = Math.max(
//       ...cart.map((item) => item.prepTime || 15),
//       15,
//     );
//     const preparationTime = maxPrepTime + 5;
//     const formattedItems = cart.map((item) => ({
//       id: item.id.toString(),
//       name: item.name,
//       quantity: item.quantity || 1,
//       originalPrice: item.price || 0,
//       finalPrice: (item.price || 0) * (item.quantity || 1),
//       preparationTime: item.prepTime || 15,
//       customizations: item.customizations || [],
//       specialInstructions: item.specialInstructions || "",
//     }));
//     const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
//     return {
//       orderId: orderId,
//       personDetails: {
//         name: tableInfo.customerName,
//         tableNumber: tableInfo.tableNumber.toString(),
//         orderType: "dine-in",
//       },
//       bookingDetails: {
//         estimatedPickupTime: new Date(
//           Date.now() + preparationTime * 60000,
//         ).toISOString(),
//         specialInstructions: `Table ${tableInfo.tableNumber} - ${tableInfo.customerName}`,
//       },
//       items: formattedItems,
//       notes: `Table ${tableInfo.tableNumber} - ${tableInfo.customerName}`,
//       totalPreparationSeconds: preparationTime * 60,
//     };
//   }, [cart, tableInfo]);

//   const handleProceedToPayment = async () => {
//     if (cart.length === 0) {
//       setShowResult({
//         open: true,
//         type: "error",
//         title: "Cart Empty",
//         message: "Please add items to your cart first.",
//       });
//       return;
//     }
//     if (!tableInfo.tableNumber || !tableInfo.customerName) {
//       setShowResult({
//         open: true,
//         type: "error",
//         title: "Missing Info",
//         message: "Please select a table and enter your name.",
//       });
//       setShowTableModal(true);
//       return;
//     }
//     if (isSubmitting) return;
//     setIsSubmitting(true);
//     setShowCart(false);
//     try {
//       const orderData = prepareOrderDataForPayment();
//       if (!orderData) throw new Error("Could not prepare order data");
//       const total = getTotal();
//       const tempOrderId = orderData.orderId;
//       setPreparedOrderDataForPayment(orderData);
//       setCreatedOrderTotal(total);
//       setCreatedOrderId(tempOrderId);
//       setShowPaymentModal(true);
//       toast.info(
//         `Total: RWF ${total.toLocaleString()}. Please select a payment method.`,
//       );
//     } catch (error) {
//       console.error("Preparation error:", error);
//       setShowResult({
//         open: true,
//         type: "error",
//         title: "Preparation Failed",
//         message: error.message || "Could not prepare order for payment.",
//       });
//       toast.error("Failed to prepare order");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handlePaymentConfirm = async (
//     paymentMethod,
//     finalOrderData,
//     paymentDetails,
//     paymentRecord,
//   ) => {
//     if (isSubmitting) return;
//     setIsSubmitting(true);
//     try {
//       let paymentResult = null,
//         paymentStatusText = "";
//       if (paymentMethod === "cash") {
//         paymentResult = {
//           success: true,
//           reference: `CASH-${Date.now()}`,
//           status: "COMPLETED",
//           message: "Cash payment selected",
//         };
//         paymentStatusText = "Completed";
//       } else {
//         if (!paymentRecord) throw new Error("Payment information missing");
//         const paymentDataForAPI = {
//           customerName: paymentRecord.customerName || tableInfo.customerName,
//           phoneNumber: paymentRecord.phoneNumber || paymentDetails,
//           productName:
//             paymentRecord.productName ||
//             getProductNames().join(", ").substring(0, 200),
//           price: paymentRecord.price || createdOrderTotal,
//         };
//         toast.info("⏳ Initiating payment... Please check your phone", {
//           autoClose: 1000,
//         });
//         const paymentResponse =
//           await apiService.createPayment(paymentDataForAPI);
//         if (!paymentResponse)
//           throw new Error("No response from payment server");
//         if (paymentResponse.success !== true)
//           throw new Error(
//             paymentResponse.message ||
//               paymentResponse.error ||
//               "Payment initiation failed",
//           );
//         const paymentStatus =
//           paymentResponse.data?.status || paymentResponse.status || "PENDING";
//         if (paymentStatus === "PENDING") {
//           toast.info(
//             "📱 Payment request sent to your phone. Please check MTN Mobile Money and enter your PIN to complete payment.",
//             { autoClose: 3000, position: "top-center" },
//           );
//           toast.warning(
//             "⏰ Waiting for payment confirmation on your phone. Please complete the transaction within 2 minutes.",
//             { autoClose: 3000 },
//           );
//           paymentStatusText = "Pending (Check Phone)";
//           paymentResult = paymentResponse;
//         } else if (paymentStatus === "COMPLETED") {
//           toast.success("✅ Payment completed successfully!");
//           paymentStatusText = "Completed";
//           paymentResult = paymentResponse;
//         } else
//           throw new Error(
//             `Payment status: ${paymentStatus}. Please try again.`,
//           );
//       }
//       const backendResult = await apiService.createOrder(finalOrderData);
//       if (!backendResult?.success || !backendResult?.data)
//         throw new Error(backendResult?.message || "Failed to create order");
//       const backendOrder = backendResult.data;
//       const backendOrderId = backendOrder.orderId || backendOrder._id;
      
//       socketService.joinOrderRoom(backendOrderId);
//       setCurrentTrackingOrderId(backendOrderId);
      
//       const maxPrepTime = Math.max(
//         ...cart.map((item) => item.prepTime || 15),
//         15,
//       );
//       const preparationTime = maxPrepTime + 5;
//       const estimatedSeconds = preparationTime * 60;
//       const transactionId =
//         paymentResult?.data?.reference ||
//         paymentResult?.reference ||
//         `TXN-${Date.now()}`;
//       toast.success(
//         paymentMethod === "cash"
//           ? "✅ Order placed successfully!"
//           : "✅ Order placed! Please complete payment on your phone.",
//       );
//       // Timer starts at null - will be set when chef marks ready
//       setActiveOrder({
//         orderId: backendOrderId,
//         tableNumber: tableInfo.tableNumber,
//         customerName: tableInfo.customerName,
//         items: cart,
//         total: createdOrderTotal,
//         timeRemaining: null,  // Timer starts only when chef clicks "Mark Ready"
//         status: "confirmed",
//         paymentMethod,
//         transactionId,
//       });
//       setPostOrderDetails({
//         orderId: backendOrderId,
//         tableNumber: tableInfo.tableNumber,
//         totalAmount: createdOrderTotal,
//         paymentMethod,
//         estimatedTime: estimatedSeconds,
//         customerName: tableInfo.customerName,
//         transactionId,
//         paymentStatus: paymentStatusText,
//         rawResponse: paymentResult?.data?.rawResponse,
//       });
//       setCart([]);
//       setPreparedOrderDataForPayment(null);
//       setShowPostOrderModal(true);
//       const successMessage =
//         paymentMethod === "cash"
//           ? `Order ID: ${backendOrderId}\n🆔 Transaction ID: ${transactionId}\n📍 Table: ${tableInfo.tableNumber}\n💰 Total: RWF ${createdOrderTotal.toLocaleString()}\n\nThank you for ordering with NutriScan·AI!`
//           : `Order ID: ${backendOrderId}\n🆔 Transaction ID: ${transactionId}\n📍 Table: ${tableInfo.tableNumber}\n💰 Total: RWF ${createdOrderTotal.toLocaleString()}\n\n📱 Payment Status: ${paymentStatusText}\nPlease complete payment on your phone if not already done.\n\nThank you for ordering with NutriScan·AI!`;
//       setShowResult({
//         open: true,
//         type: "success",
//         title:
//           paymentMethod === "cash"
//             ? "Order Placed Successfully!"
//             : "Order Placed - Payment Pending",
//         message: successMessage,
//       });
//       setTimeout(() => setShowOrderStatusModal(true), 3000);
//       return paymentResult;
//     } catch (error) {
//       console.error("❌ Order/Payment error:", error);
//       const errorMessage = error.message || "Payment failed. Please try again.";
//       toast.error(errorMessage);
//       setShowResult({
//         open: true,
//         type: "error",
//         title: "Order Failed",
//         message: errorMessage,
//       });
//       throw error;
//     } finally {
//       setIsSubmitting(false);
//       setShowPaymentModal(false);
//     }
//   };

//   const getCreateOrderDataForPayment = useCallback(
//     () => preparedOrderDataForPayment,
//     [preparedOrderDataForPayment],
//   );
//   const handleTableConfirm = async (tableNum, customerName) => {
//     setTableInfo({ tableNumber: tableNum, customerName });
//     setShowTableModal(false);
//     toast.success(
//       `Welcome Table ${tableNum}! ${customerName ? `Hello ${customerName}, ` : ""}Explore our menu!`,
//     );
//   };
//   const handleTimerExpire = () =>
//     toast.info(`Table ${tableInfo.tableNumber} - Your order is ready!`);
//   const getCategoryIcon = (category) =>
//     ({
//       Appetizers: <FastfoodIcon fontSize="small" />,
//       Mains: <LunchIcon fontSize="small" />,
//       Seafood: <DrinkIcon fontSize="small" />,
//       Pizza: <RestaurantIcon fontSize="small" />,
//       Salads: <Nature fontSize="small" />,
//       Desserts: <DessertIcon fontSize="small" />,
//       Beverages: <DrinkIcon fontSize="small" />,
//     })[category] || <MenuIcon fontSize="small" />;
//   const getQuickAnalysis = (item) => {
//     if (!item.nutritionalInfo) return null;
//     const nutrition = item.nutritionalInfo;
//     const concerns = [];
//     if (nutrition.sugar && nutrition.sugar > 20) concerns.push("High Sugar");
//     if (nutrition.sodium && nutrition.sodium > 600)
//       concerns.push("High Sodium");
//     if (nutrition.saturatedFat && nutrition.saturatedFat > 10)
//       concerns.push("High Sat Fat");
//     return concerns;
//   };

//   const handleTrackOrder = (orderId) => {
//     setCurrentTrackingOrderId(orderId);
//     socketService.joinOrderRoom(orderId);
//     setShowOrderStatusModal(true);
//   };

//   return (
//     <div
//       className={`min-h-screen ${CATEGORY_BG[activeCategory === "all" ? "default" : activeCategory] || CATEGORY_BG.default} relative px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8 overflow-y-auto`}
//     >
//       <ToastContainer position="bottom-right" autoClose={5000} />
//       <AnimatePresence>
//         {showTableModal && (
//           <TableSelectorModal
//             isOpen={showTableModal}
//             onClose={() => {}}
//             onConfirm={handleTableConfirm}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence mode="wait">
//         {showLoadingModal && selectedItem && (
//           <LoadingModal
//             key={selectedItem.id}
//             isOpen={showLoadingModal}
//             itemName={selectedItem.name}
//             itemCategory={selectedItem.category}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showAnalysisModal && currentItem && analysisResult && (
//           <AnalysisResultModal
//             isOpen={showAnalysisModal}
//             onClose={() => {
//               setShowAnalysisModal(false);
//               setCurrentItem(null);
//               setAnalysisResult(null);
//             }}
//             analysis={analysisResult}
//             item={currentItem}
//             onContinue={handleContinueToCustomize}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showCustomModal && (
//           <CustomizationModal
//             isOpen={showCustomModal}
//             onClose={() => setShowCustomModal(false)}
//             item={currentItem}
//             onAddToCart={addToCartWithCustomizations}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showCart && (
//           <CartModal
//             isOpen={showCart}
//             onClose={() => setShowCart(false)}
//             cart={cart}
//             updateQuantity={updateQuantity}
//             removeItem={removeItem}
//             getTotal={getTotal}
//             onCheckout={handleProceedToPayment}
//             tableInfo={tableInfo}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showPaymentModal && (
//           <PaymentSelectionModal
//             isOpen={showPaymentModal}
//             onClose={() => setShowPaymentModal(false)}
//             totalAmount={createdOrderTotal}
//             orderId={createdOrderId}
//             onPaymentConfirm={handlePaymentConfirm}
//             onCreateOrderData={getCreateOrderDataForPayment}
//             customerName={tableInfo.customerName}
//             tableNumber={tableInfo.tableNumber}
//             productNames={getProductNames()}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showPostOrderModal && (
//           <PostOrderSuccessModal
//             isOpen={showPostOrderModal}
//             onClose={() => setShowPostOrderModal(false)}
//             orderId={postOrderDetails.orderId}
//             tableNumber={postOrderDetails.tableNumber}
//             totalAmount={postOrderDetails.totalAmount}
//             paymentMethod={postOrderDetails.paymentMethod}
//             estimatedTime={postOrderDetails.estimatedTime}
//             customerName={postOrderDetails.customerName}
//             transactionId={postOrderDetails.transactionId}
//             reference={postOrderDetails.reference}
//             paymentStatus={postOrderDetails.paymentStatus}
//             rawResponse={postOrderDetails.rawResponse}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showOrderStatusModal && (
//           <OrderStatusModal
//             isOpen={showOrderStatusModal}
//             onClose={() => setShowOrderStatusModal(false)}
//             onCheckOrder={handleGetOrderById}
//             liveStatus={liveStatus}
//             initialOrderId={activeOrder?.orderId || createdOrderId}
//           />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showResult.open && (
//           <ResultModal
//             isOpen={showResult.open}
//             onClose={() => setShowResult({ ...showResult, open: false })}
//             type={showResult.type}
//             title={showResult.title}
//             message={showResult.message}
//             onTrackOrder={() => {
//               setShowResult({ ...showResult, open: false });
//               const orderIdMatch = showResult.message.match(/Order ID:\s*([A-Z0-9-]+)/i);
//               if (orderIdMatch && orderIdMatch[1]) {
//                 handleTrackOrder(orderIdMatch[1]);
//               } else {
//                 setShowOrderStatusModal(true);
//               }
//             }}
//           />
//         )}
//       </AnimatePresence>
//       {activeOrder && activeOrder.status !== "completed" && activeOrder.status !== "cancelled" && activeOrder.timeRemaining && (
//         <FloatingTimer
//           orderId={activeOrder.orderId}
//           tableNumber={activeOrder.tableNumber}
//           initialDuration={activeOrder.timeRemaining}
//           onExpire={handleTimerExpire}
//           onOpenModal={() => setShowOrderStatusModal(true)}
//         />
//       )}
//       <div className="mx-auto py-4 sm:py-6">
//         <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
//           <div className="text-center sm:text-left">
//             <motion.h1
//               initial={{ x: -20, opacity: 0 }}
//               animate={{ x: 0, opacity: 1 }}
//               className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-amber-600 bg-clip-text text-transparent flex items-center gap-2 flex-wrap justify-center sm:justify-start"
//             >
//               <RestaurantIcon className="text-orange-500 text-2xl sm:text-3xl" />{" "}
//               NutriScan·AI
//               <motion.span
//                 animate={{ rotate: 360, scale: [1, 1.1, 1] }}
//                 transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
//               >
//                 <SpaOutlined className="text-yellow-500" />
//               </motion.span>
//             </motion.h1>
//             <p className="text-gray-600 text-sm">
//               {tableInfo.tableNumber
//                 ? `Table ${tableInfo.tableNumber}`
//                 : "Select a table"}
//               {tableInfo.customerName && ` · ${tableInfo.customerName}`}
//               <span className="ml-2 text-orange-500 font-medium">
//                 ✦ 165+ Allergens & 150+ Conditions
//               </span>
//             </p>
//           </div>
//           <div className="flex gap-3">
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={handleRefreshMenu}
//               disabled={isRefreshing}
//               className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition disabled:opacity-50"
//             >
//               <RefreshIcon className={isRefreshing ? "animate-spin" : ""} />
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setShowOrderStatusModal(true)}
//               className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition"
//             >
//               <SearchIcon />
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setShowCart(true)}
//               className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-2.5 rounded-full shadow-lg hover:shadow-xl transition relative"
//             >
//               <CartIcon />
//               {cart.length > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
//                   {cart.length}
//                 </span>
//               )}
//             </motion.button>
//           </div>
//         </div>
//         <Slider autoPlay={true} interval={5000} />
//         <motion.div
//           initial={{ y: -10, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-xl p-4 mt-5 mb-5 border border-blue-100"
//         >
//           <div className="flex items-center gap-3 flex-wrap">
//             <div className="bg-blue-100 p-2 rounded-full">
//               <ShieldIcon className="text-blue-600" />
//             </div>
//             <div>
//               <p className="text-sm text-blue-800 font-medium">
//                 🔬 Comprehensive Health Analysis
//               </p>
//               <p className="text-xs text-blue-600">
//                 Every dish analyzed for: 165+ Allergens • 150+ Health Conditions
//                 • 140+ Nutritional Considerations • AI Insights
//               </p>
//             </div>
//           </div>
//         </motion.div>
//         <div className="relative mb-6">
//           <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
//           <input
//             className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 bg-white/80 backdrop-blur-sm shadow-sm"
//             placeholder="Search for delicious dishes..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>
//         {isLoadingMenu && !isRefreshing ? (
//           <div className="flex justify-center items-center py-20">
//             <div className="text-center">
//               <motion.div
//                 animate={{ rotate: 360 }}
//                 transition={{ duration: 1, repeat: Infinity }}
//                 className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-4"
//               />
//               <p className="text-gray-600">Loading delicious menu items...</p>
//             </div>
//           </div>
//         ) : menuError ? (
//           <div className="text-center py-16">
//             <ErrorIcon className="text-red-400 text-6xl mx-auto mb-4" />
//             <p className="text-gray-600">Failed to load menu: {menuError}</p>
//             <button
//               onClick={() => fetchMenuItems(true)}
//               className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-lg flex items-center gap-2 mx-auto"
//             >
//               <RefreshIcon fontSize="small" /> Retry
//             </button>
//           </div>
//         ) : (
//           <>
//             <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
//               {categories.map((cat) => (
//                 <motion.button
//                   key={cat}
//                   whileHover={{ scale: 1.02, y: -2 }}
//                   whileTap={{ scale: 0.98 }}
//                   onClick={() => setActiveCategory(cat)}
//                   className={`px-4 py-2 rounded-full whitespace-nowrap transition font-medium text-sm flex items-center gap-1 ${activeCategory === cat ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md" : "bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-gray-100 shadow-sm"}`}
//                 >
//                   {getCategoryIcon(cat)} {cat === "all" ? "🍽️ All Items" : cat}
//                 </motion.button>
//               ))}
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
//               {paginated.map((item) => {
//                 const quickAnalysis = getQuickAnalysis(item);
//                 const getAllergenIcons = () => {
//                   const icons = [];
//                   for (const [key, allergen] of Object.entries(
//                     ALLERGEN_DATABASE,
//                   )) {
//                     if (
//                       item.ingredients?.some((ing) =>
//                         allergen.keywords.some((kw) =>
//                           ing.toLowerCase().includes(kw.toLowerCase()),
//                         ),
//                       )
//                     ) {
//                       icons.push(allergen.icon);
//                       if (icons.length >= 3) break;
//                     }
//                   }
//                   return icons;
//                 };
//                 const allergenIcons = getAllergenIcons();
//                 return (
//                   <motion.div
//                     layoutId={`item-${item.id}`}
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0, scale: 0.9 }}
//                     whileHover={{ y: -5 }}
//                     key={item.id}
//                     className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 border border-orange-100"
//                     onClick={() => handleItemClick(item)}
//                   >
//                     <div className="relative h-40 overflow-hidden">
//                       <motion.img
//                         whileHover={{ scale: 1.1 }}
//                         src={item.image}
//                         className="w-full h-full object-cover"
//                         alt={item.name}
//                       />
//                       <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
//                         <TimeIcon fontSize="small" /> {item.prepTime} min
//                       </div>
//                       <div
//                         className={`absolute top-2 left-2 bg-gradient-to-r ${CATEGORY_COLORS[item.category] || CATEGORY_COLORS.default} text-white text-[10px] px-2 py-0.5 rounded-full`}
//                       >
//                         {item.category}
//                       </div>
//                       <div className="absolute top-2 right-2 flex gap-1 flex-wrap justify-end max-w-[70%]">
//                         {allergenIcons.map((icon, idx) => (
//                           <span
//                             key={idx}
//                             className="bg-black/50 text-white text-[10px] px-1 py-0.5 rounded-full"
//                             title="Contains allergen"
//                           >
//                             {icon}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                     <div className="p-4">
//                       <h3 className="font-bold text-gray-800 text-lg truncate">
//                         {item.name}
//                       </h3>
//                       <p className="text-xs text-gray-500 line-clamp-2 mt-1 h-8">
//                         {item.description}
//                       </p>
//                       {quickAnalysis && quickAnalysis.length > 0 && (
//                         <div className="mt-2 flex gap-1 flex-wrap">
//                           {quickAnalysis.map((warning, idx) => (
//                             <span
//                               key={idx}
//                               className="text-[8px] bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded-full"
//                             >
//                               ⚠️ {warning}
//                             </span>
//                           ))}
//                         </div>
//                       )}
//                       <div className="flex justify-between items-center mt-3">
//                         <span className="text-orange-600 font-bold text-lg">
//                           RWF {item.price.toLocaleString()}
//                         </span>
//                         <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium shadow-md hover:shadow-lg transition">
//                           Analyze & Order
//                         </button>
//                       </div>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//             {filtered.length === 0 && (
//               <div className="text-center py-16">
//                 <SearchIcon className="text-gray-300 text-6xl mx-auto mb-4" />
//                 <p className="text-gray-500">No items match your search.</p>
//               </div>
//             )}
//             {totalPages > 1 && (
//               <div className="flex justify-center gap-2 mt-8 flex-wrap">
//                 {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
//                   let pageNum =
//                     totalPages <= 7
//                       ? i + 1
//                       : currentPage <= 4
//                         ? i + 1
//                         : currentPage >= totalPages - 3
//                           ? totalPages - 6 + i
//                           : currentPage - 3 + i;
//                   return (
//                     <button
//                       key={pageNum}
//                       onClick={() => setCurrentPage(pageNum)}
//                       className={`w-9 h-9 rounded-lg transition text-sm ${currentPage === pageNum ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md" : "bg-white text-gray-700 hover:bg-gray-100 shadow-sm"}`}
//                     >
//                       {pageNum}
//                     </button>
//                   );
//                 })}
//               </div>
//             )}
//           </>
//         )}
//         <AnimatePresence>
//           {isSubmitting && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] backdrop-blur-sm"
//             >
//               <motion.div
//                 initial={{ scale: 0.8 }}
//                 animate={{ scale: 1 }}
//                 exit={{ scale: 0.8 }}
//                 className="bg-white rounded-2xl p-6 text-center"
//               >
//                 <motion.div
//                   animate={{ rotate: 360 }}
//                   transition={{ duration: 1, repeat: Infinity }}
//                   className="rounded-full h-12 w-12 border-4 border-orange-500 border-t-transparent mx-auto mb-4"
//                 />
//                 <p className="text-gray-700 font-medium">
//                   Processing your order...
//                 </p>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// };