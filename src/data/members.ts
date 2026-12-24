/**
 * UWATERLOO WEBRING MEMBERS
 *
 * To add yourself to the webring:
 * 1. Fork this repository
 * 2. Add your profile picture to /public/photos/ (see below)
 * 3. Add your entry to the members array below
 * 4. Submit a pull request
 *
 * Required fields:
 * - id: Your name with hyphens (e.g., "john-doe")
 * - name: Your full name
 * - website: Your personal website URL (required to be part of the webring!)
 *
 * Optional fields:
 * - program: Your program at UWaterloo
 * - year: Your graduation year
 * - roles: Tags for what you do (e.g., ["engineering", "design", "writer"])
 *          Options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
 * - verticals: Tags for industries you're interested in (e.g., ["fintech", "ai", "climate"])
 *              Options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
 * - profilePic: Path to your photo (see instructions below)
 * - instagram: Full URL to your Instagram profile
 * - twitter: Full URL to your Twitter/X profile
 * - linkedin: Full URL to your LinkedIn profile
 * - connections: Names of friends with hyphens (e.g., ["john-doe", "jane-smith"])
 *
 * ADDING YOUR PROFILE PICTURE:
 * 1. Use a square image, ideally 400x400 pixels (your Twitter/X profile pic works great!)
 * 2. Save it as: public/photos/your-name.jpg (or .png)
 * 3. Set profilePic to: "/photos/your-name.jpg"
 */

export interface Member {
  id: string;
  name: string;
  website: string;
  program?: string;
  year?: string;
  roles?: string[];
  verticals?: string[];
  profilePic?: string;
  instagram?: string;
  twitter?: string;
  linkedin?: string;
  connections?: string[];
}

export const ROLE_OPTIONS = [
  "engineering",
  "design",
  "product",
  "growth",
  "ai/ml",
  "research",
  "hardware",
  "quant",
  "software",
  "finance",
  "vc",
] as const;

export const VERTICAL_OPTIONS = [
  "fintech",
  "ai",
  "climate",
  "healthcare",
  "edtech",
  "marketplaces",
  "robotics",
  "defense",
  "hard tech",
  "saas",
  "consumer",
  "creator tools",
] as const;

// Connection type for the network graph
export interface Connection {
  fromId: string;
  toId: string;
}

export const members: Member[] = [
  // ============================================
  // ADD YOUR ENTRY BELOW THIS LINE
  // ============================================

  {
    id: "amaar-syed",
    name: "Amaar Syed",
    website: "https://amaarsy.com",
    profilePic: "/photos/amaar-syed.jpg",
    twitter: "https://x.com/amaarrsyed",
    linkedin: "https://www.linkedin.com/in/amaarshah/",
  },
  {
    id: "justin-tingxuan-wang",
    name: "Justin Tingxuan Wang",
    website: "https://www.justintwx.me/",
    profilePic: "/photos/justin-tingxuan-wang.jpg",
    connections: [],
  },

  {
    id: "peter-shao",
    name: "Peter Shao",
    website: "https://peteryhs.com",
    program: "Computer Engineering",
    year: "2031",
    roles: ["engineering", "software", "hardware", "ai/ml"],
    verticals: ["ai", "robotics", "cloud/infra"],
    profilePic: "/photos/peter-shao.jpg",
    instagram: "https://www.instagram.com/peter3_1415926/",
    linkedin: "https://www.linkedin.com/in/peter-shao-ysh/",
  },

  {
    id: "rohanth-marem",
    name: "Rohanth Marem",
    website: "https://rohanth.com",
    program: "Computer Science",
    year: "2030",
    roles: ["engineering", "software", "hardware"],
    verticals: ["robotics", "ai", "healthcare"],
    profilePic: "/photos/rohanth-marem.jpg",
    twitter: "https://x.com/rohanthmarem",
    connections: ["shayaan-azeem", "daniel-ching", "kevin-thomas", "austin-jian", "casper-dong", "zane-beeai"],
  },

  {
    id: "jamie-seoh",
    name: "Jamie Seoh",
    website: "https://dwseoh.com",
    program: "Software Engineering",
    year: "2030",
    roles: ["engineering", "ai/ml", "software"],
    verticals: ["ai", "robotics", "consumer"],
    profilePic: "/photos/jamie-seoh.jpg",
    instagram: "https://instagram.com/dongwan_seoh",
    twitter: "https://x.com/sdw1_",
    linkedin: "https://linkedin.com/in/jamie-seoh",
    connections: ["fiona-cai","ricky-tang","abdullah-rajput","vidu-widyalankara","victor-huang"],
  },

  {
    id: "mubarak-piracha",
    name: "Mubarak Ali Piracha",
    website: "https://mubarakpiracha.xyz",
    program: "Computational Mathematics",
    year: "2030",
    roles: ["engineering", "ai/ml", "software"],
    verticals: ["ai", "saas"],
    profilePic: "/photos/mubarak-piracha.jpg",
    instagram: "https://www.instagram.com/mpsdailyday/",
    twitter: "https://x.com/mubarkparacha",
    linkedin: "https://www.linkedin.com/in/mubarak-ali-piracha-063a58384",
    connections: ["shayaan-azeem", "muhib-waqar", "pranav-marthi"],
  },

  // Example entry (copy this as a template):
  // {
  //   id: "john-doe",
  //   name: "John Doe",
  //   website: "https://johndoe.com",
  //   program: "Computer Science",
  //   year: "2026",
  //   // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
  //   roles: ["engineering", "design"],
  //   // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
  //   verticals: ["fintech", "ai"],
  //   profilePic: "/photos/john-doe.jpg",
  //   instagram: "https://instagram.com/johndoe",
  //   twitter: "https://x.com/johndoe",
  //   linkedin: "https://linkedin.com/in/johndoe",
  //   connections: ["jane-smith", "bob-wilson"],
  // },

  {
    id: "yohance-pawania",
    name: "Yohance Pawania",
    website: "https://yohancepawania.com",
    program: "Computer Science",
    year: "2031",
    profilePic: "/photos/yohance-pawania.png",
    twitter: "https://x.com/ypawania_",
    linkedin: "https://www.linkedin.com/in/yohance-pawania-30aa902a4/",
    connections: ["fiona-cai", "shayaan-azeem", "zane-beeai", "casper-dong", "aayan-rahman", "tony-pan"],
  },
  {
    id: "zain-khalil",
    name: "Zain Khalil",
    website: "https://zainkhalil.ca",
    program: "CS/BBA",
    roles: [],
    verticals: [],
    profilePic: "/photos/zain-khalil.jpg",
    instagram: "https://www.instagram.com/zain.sabry/",
    linkedin: "https://www.linkedin.com/in/zainskhalil/",
    connections: ["avaansh-nanda", "isha-shenoy"],
  },
  {
    id: "shayaan-azeem",
    name: "Shayaan Azeem",
    website: "https://shayaanazeem.com",
    program: "Applied Math",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["engineering", "design", "growth"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai", "consumer"],
    profilePic: "/photos/shayaan-azeem.jpg",
    instagram: "https://instagram.com/shayaan.azeem",
    twitter: "https://x.com/shayaan",
    linkedin: "https://linkedin.com/in/shayaan-azeem",
    connections: ["daniel-ching", "fiona-cai", "kevin-thomas", "justin-wu"],
  },
  {
    id: "zane-beeai",
    name: "Zane Beeai",
    website: "https://zanebeeai.com",
    program: "Biomedical Engineering",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/zane-beeai.png",
    instagram: "https://www.instagram.com/zanevsgravity/",
    twitter: "https://x.com/zanebeeai",
    linkedin: "https://www.linkedin.com/in/zane-beeai/",
    connections: ["shayaan-azeem"],
  },
  {
    id: "daniel-ching",
    name: "Daniel Ching",
    website: "https://danielcwq.com",
    program: "Computer Science",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["engineering", "product"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["edtech", "saas"],
    profilePic: "/photos/daniel-ching.png",
    instagram: "https://www.instagram.com/daniel_cwq/",
    twitter: "https://x.com/danielchingwq",
    linkedin: "https://www.linkedin.com/in/danching/",
    connections: ["shayaan-azeem"],
  },
  {
    id: "kevin-thomas",
    name: "Kevin Thomas",
    website: "https://kevinjosethomas.com",
    program: "Computer Science",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["engineering", "ai/ml"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai", "saas"],
    profilePic: "/photos/kevin-thomas.png",
    instagram: "https://instagram.com/kevinjosethomas",
    twitter: "https://x.com/kevinjosethomas",
    linkedin: "https://linkedin.com/in/kevinjosethomas",
    connections: ["shayaan-azeem", "daniel-ching"],
  },
  {
    id: "fiona-cai",
    name: "Fiona Cai",
    website: "https://fiona-cai.vercel.app",
    program: "Computer Science",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/fiona-cai.jpg",
    instagram: "https://instagram.com/fcaiona",
    twitter: "https://x.com/fcaiona",
    linkedin: "https://linkedin.com/in/fiona--cai",
    connections: [],
  },
  {
    id: "muhib-waqar",
    name: "Muhib Waqar",
    website: "https://muhibwaqar.com",
    program: "Math/Business",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/muhib-waqar.jpg",
    instagram: "https://instagram.com/muhibwqr",
    twitter: "https://x.com/muhibwqr",
    linkedin: "https://linkedin.com/muhibwaqar",
    connections: ["shayaan-azeem"],
  },
  {
    id: "aayan-rahman",
    name: "Aayan Rahman",
    website: "https://ece.uwaterloo.ca/~a235rahm/",
    program: "Electrical Engineering",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/aayan-rahman.PNG",
    instagram: "https://www.instagram.com/aayanr300/",
    twitter: "https://x.com/aayanr07",
    linkedin: "https://www.linkedin.com/in/aayan-rahman/",
    connections: ["zane-beeai", "shayaan-azeem", "casper-dong", "avaansh-nanda"],
  },
  {
    id: "ibrahim-ansari",
    name: "Ibrahim Ansari",
    website: "https://ibrahimansari.ca/",
    program: "Management Engineering",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/ibrahim-ansari.png",
    instagram: "https://www.instagram.com/ibrahim.ansr/",
    twitter: "https://x.com/ibrahimansr",
    linkedin: "https://www.linkedin.com/in/ibrahim-ansari-code/",
    connections: ["muhib-waqar"],
  },
  {
    id: "pranav-marthi",
    name: "Pranav Marthi",
    website: "https://pranavmarthi.com",
    program: "Software Engineering",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/pranav-marthi.png",
    instagram: "https://www.instagram.com/pranav.marthi/",
    twitter: "https://x.com/pranavcmarthi",
    linkedin: "https://www.linkedin.com/in/pranav-marthi-7714a4215/",
    connections: ["shayaan-azeem", "zane-beeai", "kevin-thomas"],
  },
  {
    id: "victor-huang",
    name: "Victor Huang",
    website: "https://victor-huang.ca",
    program: "Computer Science",
    year: "2029",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/victor-huang.png",
    instagram: "https://www.instagram.com/vichua061001/",
    linkedin: "https://www.linkedin.com/in/victor-qibin-huang/",
    connections: ["shayaan-azeem"],
  },
  {
    id: "avaansh-nanda",
    name: "Avaansh Nanda",
    website: "https://www.avaansh-nanda.com/",
    program: "CFM",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/avaansh-nanda.jpg",
    instagram: "https://www.instagram.com/avaanshnanda/",
    linkedin: "https://www.linkedin.com/in/avaansh-nanda/",
    connections: ["shayaan-azeem", "pranav-marthi"],
  },
  {
    id: "casper-dong",
    name: "Casper Dong",
    website: "https://casperdong.com",
    program: "Knowledge Integration",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/casper-dong.jpg",
    twitter: "https://x.com/casperkeyidong",
    linkedin: "https://www.linkedin.com/in/casper-dong-64b623207/",
    connections: ["shayaan-azeem", "pranav-marthi", "kevin-thomas"],
  },
  {
    id: "justin-wu",
    name: "Justin Wu",
    website: "https://justinzwu.com",
    program: "Systems Design Engineering",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["engineering", "design", "product"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai", "saas", "creator tools"],
    profilePic: "/photos/justin-wu.jpg",
    twitter: "https://x.com/byjustinwu",
    linkedin: "https://www.linkedin.com/in/justinzijinwu/",
    connections: [
      "shayaan-azeem",
      "daniel-ching",
      "casper-dong",
      "kevin-thomas",
      "aayan-rahman",
      "raghav-agarwal",
      "demir-eren",
      "austin-jian",
    ],
  },
  {
    id: "tony-pan",
    name: "Tony Pan",
    website: "https://www.tony-pan.com",
    program: "Computer Science",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/tony-pan.jpg",
    instagram: "https://www.instagram.com/7onypan/",
    twitter: "https://x.com/tpypan",
    linkedin: "https://www.linkedin.com/in/tony-py-pan/",
    connections: [
      "shayaan-azeem",
      "zane-beeai",
      "pranav-marthi",
      "casper-dong",
      "aayan-rahman",
    ],
  },
  {
    id: "alex-xu",
    name: "Alex Xu",
    website: "https://www.alexxu.ca/",
    program: "Computer Science",
    year: "2028",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/alex-xu.jpg",
    twitter: "https://x.com/aalex_xu",
    linkedin: "https://www.linkedin.com/in/alex-xu7/",
    connections: ["shayaan-azeem"],
  },
  {
    id: "austin-jian",
    name: "Austin Jian",
    website: "https://www.austinjian.ca",
    program: "Computer Science",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["engineering", "product", "design", "software"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai", "saas", "consumer"],
    profilePic: "/photos/austin-jian.jpg",
    twitter: "https://x.com/austinjian_",
    linkedin: "https://www.linkedin.com/in/austin-jian",
    connections: ["shayaan-azeem"],
  },
  {
    id: "abdullah-rajput",
    name: "Abdullah Rajput",
    website: "https://abdullahr.com",
    program: "Software Engineering",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/abdullah-rajput.jpeg",
    instagram: "https://www.instagram.com/abdullah.rj29/",
    twitter: "https://x.com/abdullah_rjpt7",
    linkedin: "https://www.linkedin.com/in/abdullahrajput1",
    connections: ["shayaan-azeem", "pranav-marthi", "muhib-waqar"],
  },
  {
    id: "demir-eren",
    name: "Demir Eren",
    website: "https://www.demireren.ca/",
    program: "Management Engineering",
    year: "2028",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/demir-eren.jpg",
    instagram: "https://www.instagram.com/demirereno/",
    twitter: "https://x.com/demireren_",
    linkedin: "https://www.linkedin.com/in/demireren/",
    connections: [
      "shayaan-azeem",
      "muhib-waqar",
      "kevin-thomas",
      "justin-wu",
      "casper-dong",
      "austin-jian",
      "alex-xu",
    ],
  },
  {
    id: "advaith-karthikeyan",
    name: "Advaith Karthikeyan",
    website: "https://www.advaith.info/",
    program: "Exchange",
    year: "2026",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/advaith.jpg",
    instagram: "https://www.instagram.com/advaith_12/",
    twitter: "https://x.com/advaith_12",
    linkedin: "https://www.linkedin.com/in/advaithkarthikeyan/",
    connections: ["shayaan-azeem", "muhib-waqar"],
  },
  {
    id: "neiloy-chaudhuri",
    name: "Neiloy Chaudhuri",
    website: "https://neiloy.me/",
    program: "Management Engineering",
    year: "2028",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: [],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: [],
    profilePic: "/photos/neiloy-chaudhuri.jpg",
    instagram: "https://www.instagram.com/_neiloy/",
    twitter: "https://x.com/_neiloy",
    linkedin: "https://www.linkedin.com/in/neiloyc/",
    connections: ["muhib-waqar", "demir-eren"],
  },
  {
    id: "parsa-ahmadnezhad",
    name: "Parsa Ahmadnezhad",
    website: "https://parsaa.ca",
    program: "Mathematics",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["engineering", "design", "product", "growth", "software"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai", "saas", "consumer", "creator tools"],
    profilePic: "/photos/parsa.jpg",
    instagram: "https://instagram.com/parsa.1l",
    twitter: "https://x.com/parsaxa",
    linkedin: "https://linkedin.com/in/parsa-ahmadnezhad",
    connections: [
      "kevin-thomas",
      "shayaan-azeem",
      "casper-dong",
      "abdullah-rajput",
      "pranav-marthi",
      "aayan-rahman",
      "fiona-cai",
    ],
  },
  {
    id: "ricky-tang",
    name: "Ricky Tang",
    website: "https://rickytang.dev",
    program: "Software Engineering",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["engineering"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai", "saas", "consumer"],
    profilePic: "/photos/ricky-tang.jpg",
    instagram: "https://www.instagram.com/rickytang.dev/",
    twitter: "https://x.com/_rickytang",
    linkedin: "https://www.linkedin.com/in/ricky-tang-dev/",
    connections: ["abdullah-rajput", "muhib-waqar"],
  },
  {
    id: "raghav-agarwal",
    name: "Raghav Agarwal",
    website: "https://rghv.ca/",
    program: "Global Business and Digital Arts",
    roles: ["design", "product"],
    verticals: [],
    profilePic: "/photos/raghav-agarwal.png",
    twitter: "https://x.com/raghaav",
    linkedin: "https://www.linkedin.com/in/rghv-agrwl/",
    connections: ["shayaan-azeem", "justin-wu", "casper-dong"],
  },
  {
    id: "owen-li",
    name: "Owen Li",
    website: "https://owenli.ca/",
    program: "Management Engineering",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["engineering", "product"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai", "consumer", "fintech"],
    profilePic: "/photos/owen-li.jpg",
    instagram: "https://www.instagram.com/oweniscool69/",
    twitter: "https://x.com/Owenlingling",
    linkedin: "https://www.linkedin.com/in/owen-li-waterloo/",
    connections: ["ibrahim-ansari", "justin-wu", "avaansh-nanda"],
  },
  // ============================================
  {
    id: "isha-shenoy",
    name: "Isha Shenoy",
    website: "https://ishashenoy.dev/",
    program: "Management Engineering",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["software", "product"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai", "consumer", "saas"],
    profilePic: "/photos/isha-shenoy.png",
    instagram: "https://www.instagram.com/ishas_14/",
    twitter: "https://x.com/ichiberries",
    linkedin: "https://www.linkedin.com/in/ishashenoy/",
    connections: [],
  },
  {
    id: "jalen-cheng",
    name: "Jalen Cheng",
    website: "https://jalen.ca",
    program: "Computer Engineering",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["engineering", "software", "ai/ml", "product", "research" , "vc"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai", "saas", "fintech"],
    profilePic: "/photos/jalen-cheng.jpg",
    instagram: "https://www.instagram.com/jalen_cheng/",
    twitter: "https://x.com/jalen_cheng",
    linkedin: "https://linkedin.com/in/jalencheng",
    connections: ["shayaan-azeem"],
  },
  {
  id: "ayaan-faisal",
  name: "Ayaan Faisal",
  website: "https://ayaanfaisal.com",
  program: "Honours Mathematics",
  year: "2030",
  // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
  roles: ["software", "ai", "data science"],
  // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
  verticals: ["fintech", "ai"],
  profilePic: "/photos/ayaan-faisal.png",
  instagram: "https://instagram.com/ayaan.visuals",
  twitter: "https://x.com/ayaanyyz",
  linkedin: "https://linkedin.com/in/ayaanfaisal18",
  connections: ["shayaan-azeem", "avaansh-nanda", "muhib-waqar", "aayan-rahman"],
  },
  {
     id: "matthew-petersen",
     name: "Matthew Petersen",
     website: "https://matthewpetersen.ca",
     program: "Systems Design Engineering",
     year: "2030",
     // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
     roles: ["engineering", "design", "product"],
     // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
     verticals: ["ai", "saas", "consumer"],
     profilePic: "/photos/matthew-petersen.png",
     instagram: "https://instagram.com/mxtthewpetersen",
     twitter: "https://x.com/mmptrsn",
     linkedin: "https://linkedin.com/in/petersen-matthew",
     connections: ["justin-wu", "raghav-agarwal", "shayaan-azeem"],
  },
  {
    id: "vidu-widyalankara",
    name: "Vidu Widyalankara",
    website: "https://vidsterbroyo.com/",
    program: "Computer Science",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["engineering", "ai/ml", "software"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["fintech", "ai", "saas", "climate", "robotics"],
    profilePic: "/photos/vidu-widyalankara.jpg",
    twitter: "https://x.com/vidsterbroyo",
    linkedin: "https://www.linkedin.com/in/viduw/",
    connections: ["anahat-chhatwal", "victor-huang", "abdullah-rajput", "fiona-cai"]
  },
  {
    id: "anahat-chhatwal",
    name: "Anahat Chhatwal",
    website: "https://anahat-chhatwal.vercel.app/",
    program: "Computer Science and Business Administration",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["software", "product", "engineering", "design"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai", "consumer", "saas", "fintech", "creator tools"],
    profilePic: "/photos/anahat-chhatwal.jpg",
    linkedin: "https://www.linkedin.com/in/anahat-kc/",
    connections: ["shayaan-azeem"]
  },
  {
    id: "caleb-bellsmith",
    name: "Caleb Bellsmith",
    website: "https://calebbellsmith.github.io/",
    program: "Biomedical Engineering",
    year: "2030",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["hardware", "product", "engineering", "design"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["robotics", "defense", "healthcare", "hard tech"],
    profilePic: "/photos/caleb-bellsmith.jpg",
    linkedin: "https://www.linkedin.com/in/calebbellsmithuw/",
    connections: ["zane-beeai"],
  },
  {
    id: "jinay-patel",
    name: "Jinay Patel",
    website: "https://jinay-patel.vercel.app/",
    profilePic: "/photos/jinay-patel.jpg",
    connections: ["shayaan-azeem"],  // friends in the webring
    program: "Computer Engineering",
    year: "2031",
    linkedin: "https://www.linkedin.com/in/jinay-patel-6369002b4/",
  },
  {
    id: "ali-imran",
    name: "Ali Imran",
    website: "https://aliimrans.com",
    program: "Software Engineering",
    roles: ["engineering", "ai/ml", "software"],
    verticals: ["ai", "robotics", "saas"],
    profilePic: "/photos/ali-imran.jpg",
    twitter: "https://x.com/aliidevs",
    linkedin: "https://www.linkedin.com/in/ali-intelligence",
    connections: ["shayaan-azeem", "abdullah-rajput", "ricky-tang", "pranav-marthi"],
  },
// ============================================
  {
    id: "zain-khan",
    name: "Zain Khan",
    website: "https://zainkhan.dev",
    program: "Computer Engineering",
    year: "2030",
    roles: [],
    verticals: [],
    profilePic: "/photos/zain-khan.jpg",
    instagram: "https://www.instagram.com/7k.zain/",
    twitter: "https://x.com/sevenkzain",
    linkedin: "https://www.linkedin.com/in/zainkkhan/",
    connections: ["abdullah-rajput"],
  },
  {
    id: "ammar-adam",
    name: "Ammar Adam",
    website: "https://ammaradam.com/",
    program: "CS & Finance",
    roles: ["software", "product", "finance"],
    verticals: ["fintech", "consumer", "ai"],
    profilePic: "/photos/ammar-adam.png",
    twitter: "https://x.com/ammaradam_5807?s=11",
    instagram: "https://www.instagram.com/ammar_adam587/",
    linkedin: "https://www.linkedin.com/in/ammar-adam/",
    connections: ["shayaan-azeem", "pranav-marthi", "avaansh-nanda", "muhib-waqar", "abdullah-rajput"],
  },
  {
    id: "ashwathram-prathap",
    name: "Ashwathram Prathap",
    website: "https://ashwathram.ca",
    program: "Computer Science",
    year: "2031",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["software", "ai/ml", "finance"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai", "fintech"],
    profilePic: "/photos/ashwathram-prathap.jpg",
    twitter: "https://x.com/ashwaprathap",
    linkedin: "https://linkedin.com/in/ashwathram-prathap",
    connections: [],
  },
  {
    id: "nicholas-kim",
    name: "Nicholas Kim",
    website: "https://nickkim.dev",
    program: "Management Engineering",
    year: "2031",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["engineering", "software", "ai/ml", "product", "research"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai", "saas", "fintech"],
    profilePic: "/photos/nicholas-kim.png",
    instagram: "https://www.instagram.com/nicholas.kim17/",
    twitter: "https://x.com/nkimmer_17",
    linkedin: "https://linkedin.com/in/nicholaskim17",
    connections: ["justin-wu", "casper-dong","austin-jian",],
  },
  {
    id: "evan-yang",
    name: "Evan Yang",
    website: "https://evanzyang.ca",
    program: "Systems Design Engineering",
    // options: engineering, design, product, growth, ai/ml, research, hardware, quant, software, finance, vc
    roles: ["engineering", "design", "ai/ml", "software"],
    // options: fintech, ai, climate, healthcare, edtech, marketplaces, robotics, defense, hard tech, saas, consumer, creator tools
    verticals: ["ai"],
    profilePic: "/photos/evan-yang.jpg",
    instagram: "https://www.instagram.com/evanzyangg/",
    twitter: "https://x.com/evanzyangg",
    linkedin: "https://www.linkedin.com/in/evanzyang/",
    connections: ["justin-wu", "austin-jian", "ricky-tang", "matthew-petersen"],
  },
  {
    id: "rohan-katreddy",
    name: "Rohan Katreddy",
    website: "https://rohan.tech",
    program: "Computer Science",
    year: "2028",
    roles: ["engineering", "ai/ml", "hardware", "research", "software"],
    verticals: ["ai", "robotics", "hard tech", "defense"],
    profilePic: "/photos/rohan-katreddy.jpg",
    twitter: "https://x.com/rohan_katreddy",
    linkedin: "https://www.linkedin.com/in/rohankatreddy/",
    connections: ["shayaan-azeem", "jalen-cheng", "victor-huang"],
  },
  {
    id: "dylan-rolfe",
    name: "Dylan Rolfe",
    website: "https://dylanrolfe.ca",
    program: "Mechatronics Engineering",
    year: "2031",
    profilePic: "/photos/dylan-rolfe.jpg",
    linkedin: "https://linkedin.com/in/dylanrolfe",
    connections: [],
  },
  {
    id: "matthew-hamilton",
    name: "Matthew Hamilton",
    website: "https://matthewhamilton.dev",
    program: "Systems Design Engineering",
    roles: ["engineering", "software", "research"],
    verticals: ["robotics", "ai"],
    profilePic: "/photos/matthew-hamilton.jpg",
    twitter: "https://x.com/mhamilton3141",
    linkedin: "https://linkedin.com/in/matthewhamilton3141",
    connections: [],
  },
  // ADD YOUR ENTRY ABOVE THIS LINE
  // ============================================
];

// Helper to get all connections for the network graph
export function getConnections(): Connection[] {
  const connections: Connection[] = [];

  members.forEach((member) => {
    if (member.connections) {
      member.connections.forEach((targetId) => {
        // Only add connection if target member exists
        if (members.some((m) => m.id === targetId)) {
          connections.push({
            fromId: member.id,
            toId: targetId,
          });
        }
      });
    }
  });

  return connections;
}

// Helper to get the next and previous members for webring navigation
export function getWebringNavigation(currentWebsite: string): {
  prev: Member | null;
  next: Member | null;
} {
  const index = members.findIndex((m) => m.website === currentWebsite);
  if (index === -1) {
    return { prev: null, next: null };
  }

  const prevIndex = (index - 1 + members.length) % members.length;
  const nextIndex = (index + 1) % members.length;

  return {
    prev: members[prevIndex],
    next: members[nextIndex],
  };
}

// Get a random member (useful for the webring widget)
export function getRandomMember(): Member {
  return members[Math.floor(Math.random() * members.length)];
}
