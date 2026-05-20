/* ============================================================================
   BUCKENHAM 4X4 — "BUILD YOUR 79" CONFIGURATOR DATA MODEL
   ----------------------------------------------------------------------------
   This file is the single source of truth for the configurator.
   Buckenham staff can safely edit PRICES and TEXT here without touching code.

   Each price is a RANGE (priceMin / priceMax) in South African Rand.
   - Single-select modules: customer picks ONE option.
   - Multi-select modules:  customer picks ANY NUMBER of options.
   Set "default: true" on the option that should be pre-selected on load.
   ========================================================================== */

const BUILDER_BRAND = {
  whatsapp: "27828643653",                       // digits only, no + or spaces
  email: "joshua@buckenhamcustoms.co.za",
  phone: "+27 32 061 0510",
  vehicle: "Toyota Land Cruiser 79"
};

/* A fixed line item always added to every build (fabrication + labour). */
const BUILDER_BASELINE = {
  name: "Fabrication, Fitment, Labour & Sundries",
  blurb: "Workshop fabrication, professional fitment, alignment and consumables.",
  priceMin: 90000,
  priceMax: 120000
};

const BUILDER_MODULES = [
  {
    id: "base",
    name: "Base Vehicle",
    icon: "truck",
    blurb: "Choose the Land Cruiser 79 platform your build starts from.",
    type: "single",
    options: [
      {
        id: "base-sc-28",
        name: "79 Single Cab — 2.8 GD-6",
        blurb: "Lightweight single-cab platform. Manual. The classic workhorse.",
        priceMin: 950000, priceMax: 950000,
        tags: ["Lightweight", "Manual"]
      },
      {
        id: "base-dc-28",
        name: "79 Double Cab — 2.8 GD-6 Auto",
        blurb: "Family-capable double cab, 2.8 turbo-diesel automatic. Most popular.",
        priceMin: 1100000, priceMax: 1100000,
        tags: ["Touring Ready", "Auto"],
        default: true
      },
      {
        id: "base-dc-45",
        name: "79 Double Cab — 4.5 V8 Diesel",
        blurb: "Legendary 4.5 V8 turbo-diesel. Maximum torque and presence.",
        priceMin: 1250000, priceMax: 1250000,
        tags: ["Premium", "V8"]
      }
    ]
  },
  {
    id: "protection",
    name: "Paint & Protection",
    icon: "shield",
    blurb: "Protect the investment from day one.",
    type: "single",
    options: [
      {
        id: "prot-none",
        name: "None",
        blurb: "Factory finish, no added protection.",
        priceMin: 0, priceMax: 0, default: true
      },
      {
        id: "prot-ceramic",
        name: "Ceramic Coating",
        blurb: "Full-body ceramic coat for lasting gloss and easy cleaning.",
        priceMin: 18000, priceMax: 18000,
        tags: ["Premium"]
      },
      {
        id: "prot-full",
        name: "Ceramic + PPF + Smash & Grab",
        blurb: "Ceramic, paint protection film on impact zones, and window film.",
        priceMin: 35000, priceMax: 35000,
        tags: ["Premium", "Complete"]
      }
    ]
  },
  {
    id: "suspension",
    name: "Suspension",
    icon: "spring",
    blurb: "The foundation of ride quality and load capability.",
    type: "single",
    options: [
      {
        id: "susp-standard",
        name: "Factory Standard",
        blurb: "Retain the standard suspension setup.",
        priceMin: 0, priceMax: 0
      },
      {
        id: "susp-ome-stage1",
        name: "OME Stage 1 Lift Kit",
        blurb: "Old Man Emu 2\" lift — improved comfort, clearance and control.",
        priceMin: 45000, priceMax: 65000,
        tags: ["Capable"]
      },
      {
        id: "susp-bp51",
        name: "OME BP-51 Suspension Kit",
        blurb: "2\" lift, bypass dampers, load-tuned and geometry corrected.",
        priceMin: 90000, priceMax: 130000,
        tags: ["Premium", "Touring Ready"],
        default: true
      }
    ]
  },
  {
    id: "wheels",
    name: "Wheels & Tyres",
    icon: "wheel",
    blurb: "Grip, balance and stance for dirt and tar.",
    type: "single",
    options: [
      {
        id: "wheel-standard",
        name: "Factory Steel Wheels",
        blurb: "Standard steel wheels and road tyres.",
        priceMin: 0, priceMax: 0
      },
      {
        id: "wheel-17",
        name: "17\" Black Alloy + BFGoodrich KO3",
        blurb: "17\" black alloys with 285/75R17 KO3 all-terrains. Perfectly balanced.",
        priceMin: 90000, priceMax: 120000,
        tags: ["Capable"],
        default: true
      },
      {
        id: "wheel-18",
        name: "18\" Black Alloy + BFGoodrich KO2",
        blurb: "18\" black alloys with KO2 all-terrains for a bolder stance.",
        priceMin: 105000, priceMax: 135000,
        tags: ["Premium"]
      }
    ]
  },
  {
    id: "frontbar",
    name: "Front Bar & Winch",
    icon: "bar",
    blurb: "Front-end protection and self-recovery.",
    type: "single",
    options: [
      {
        id: "front-none",
        name: "None",
        blurb: "Retain the factory front bumper.",
        priceMin: 0, priceMax: 0
      },
      {
        id: "front-onca",
        name: "Onca Bull Bar",
        blurb: "Heavy-duty Onca bull bar — strong, clean integration.",
        priceMin: 38000, priceMax: 55000,
        tags: ["Capable"]
      },
      {
        id: "front-arb",
        name: "ARB Summit Sahara Bar",
        blurb: "ARB Summit Sahara bar — premium protection, winch-ready.",
        priceMin: 60000, priceMax: 85000,
        tags: ["Premium"]
      },
      {
        id: "front-arb-winch",
        name: "ARB Summit Sahara Bar + Warn 12-S Winch",
        blurb: "ARB Summit bar with an integrated Warn Zeon Platinum 12-S winch.",
        priceMin: 120000, priceMax: 180000,
        tags: ["Premium", "Recovery Ready"],
        default: true
      }
    ]
  },
  {
    id: "roofrack",
    name: "Roof Rack",
    icon: "rack",
    blurb: "Carry gear without compromising handling.",
    type: "single",
    options: [
      {
        id: "roof-none",
        name: "None",
        blurb: "No roof rack — keep it low and light.",
        priceMin: 0, priceMax: 0
      },
      {
        id: "roof-slimline",
        name: "Front Runner Slimline II",
        blurb: "Low-profile, lightweight Slimline II — recovery-board ready.",
        priceMin: 25000, priceMax: 40000,
        tags: ["Lightweight"],
        default: true
      },
      {
        id: "roof-full",
        name: "Full-Length Expedition Rack",
        blurb: "Full-length rack for maximum gear, awnings and lighting.",
        priceMin: 38000, priceMax: 58000,
        tags: ["Capable"]
      }
    ]
  },
  {
    id: "tray",
    name: "Load Bay & Canopy",
    icon: "tray",
    blurb: "How you carry the load behind the cab.",
    type: "single",
    options: [
      {
        id: "tray-standard",
        name: "Standard Steel Tray",
        blurb: "Factory-style steel load tray.",
        priceMin: 0, priceMax: 0
      },
      {
        id: "tray-alucab",
        name: "Alu-Cab Aluminium Tray",
        blurb: "Lightweight, modular and practical aluminium tray.",
        priceMin: 55000, priceMax: 75000,
        tags: ["Lightweight"],
        default: true
      },
      {
        id: "tray-canopy",
        name: "Rhinoman Aluminium Canopy",
        blurb: "Sealed, lockable aluminium canopy — touring and security ready.",
        priceMin: 75000, priceMax: 105000,
        tags: ["Premium", "Touring Ready"]
      }
    ]
  },
  {
    id: "electrical",
    name: "Electrical & Power",
    icon: "bolt",
    blurb: "Power for fridges, lighting and devices off-grid.",
    type: "single",
    options: [
      {
        id: "elec-none",
        name: "None",
        blurb: "No auxiliary power system.",
        priceMin: 0, priceMax: 0
      },
      {
        id: "elec-ecoflow",
        name: "EcoFlow Delta 2 Max (Portable)",
        blurb: "Portable, flexible, expandable power station. Perfect start to power.",
        priceMin: 45000, priceMax: 70000,
        tags: ["Flexible"],
        default: true
      },
      {
        id: "elec-dual",
        name: "Dual Battery + DC-DC (REDARC)",
        blurb: "Hard-wired dual battery system with REDARC DC-DC charging.",
        priceMin: 32000, priceMax: 55000,
        tags: ["Capable"]
      },
      {
        id: "elec-solar",
        name: "Dual Battery + Solar (Stage 2)",
        blurb: "Dual battery, DC-DC and roof solar for indefinite off-grid power.",
        priceMin: 70000, priceMax: 110000,
        tags: ["Premium", "Self-Sufficient"]
      }
    ]
  },
  {
    id: "interior",
    name: "Interior & Comfort",
    icon: "seat",
    blurb: "Pick any comfort upgrades — choose as many as you like.",
    type: "multi",
    options: [
      {
        id: "int-sound",
        name: "Full Vehicle Soundproofing",
        blurb: "Complete sound-deadening for a quiet, refined cabin.",
        priceMin: 35000, priceMax: 70000,
        tags: ["Refined"],
        default: true
      },
      {
        id: "int-fridge",
        name: "Bushman Roadie Fridge",
        blurb: "Compact, efficient Bushman Roadie 12V fridge/freezer.",
        priceMin: 15000, priceMax: 20000,
        tags: ["Touring Ready"],
        default: true
      },
      {
        id: "int-sony",
        name: "Sony CarPlay System + Cameras",
        blurb: "Sony Apple CarPlay head unit with reverse and trail cameras.",
        priceMin: 30000, priceMax: 50000,
        tags: ["Tech"],
        default: true
      },
      {
        id: "int-seats",
        name: "Premium Seat Upgrade",
        blurb: "Upgraded seats and trim for long-distance touring comfort.",
        priceMin: 22000, priceMax: 38000,
        tags: ["Premium"]
      }
    ]
  },
  {
    id: "extras",
    name: "Optional Extras",
    icon: "plus",
    blurb: "Finishing touches — choose as many as you like.",
    type: "multi",
    options: [
      {
        id: "ext-sliders",
        name: "Rock Sliders",
        blurb: "Side rock sliders for body protection and a step.",
        priceMin: 18000, priceMax: 28000
      },
      {
        id: "ext-drawers",
        name: "Drawer System",
        blurb: "Lockable drawer system for organised, secure storage.",
        priceMin: 22000, priceMax: 34000
      },
      {
        id: "ext-lighting",
        name: "LED Light Bar + Spotlights",
        blurb: "Auxiliary LED light bar and driving spotlights.",
        priceMin: 10000, priceMax: 20000
      },
      {
        id: "ext-fuel",
        name: "Long-Range Fuel Tank",
        blurb: "Auxiliary long-range tank for extended touring legs.",
        priceMin: 24000, priceMax: 38000
      },
      {
        id: "ext-awning",
        name: "Awning + Side Walls",
        blurb: "270° or side awning with walls for instant shelter.",
        priceMin: 9000, priceMax: 18000
      },
      {
        id: "ext-recovery",
        name: "Recovery Kit + Boards",
        blurb: "Recovery boards, straps, shackles — be ready for anything.",
        priceMin: 8000, priceMax: 16000
      }
    ]
  }
];

/* Exposed globally for builder.js (no module system / build step). */
window.BUILDER_BRAND = BUILDER_BRAND;
window.BUILDER_BASELINE = BUILDER_BASELINE;
window.BUILDER_MODULES = BUILDER_MODULES;
