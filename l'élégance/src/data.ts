import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'classic-gold',
    name: {
      EN: 'Classic Gold',
      TH: 'คลาสสิก โกลด์'
    },
    tagline: {
      EN: 'Our signature 24k-inspired latex finish for a timeless, decadent experience.',
      TH: 'สัมผัสอันเป็นเอกลักษณ์ที่ได้รับแรงบันดาลใจจากทองคำ 24k เพื่อประสบการณ์อันหรูหราเหนือกาลเวลา'
    },
    description: {
      EN: 'Crafted with premium latex and lubricated with our signature smooth serum, Classic Gold offers absolute comfort combined with French luxury aesthetic. Each unit is individually tested to the highest international safety standards.',
      TH: 'ผลิตจากน้ำยางธรรมชาติเกรดพรีเมียมและเคลือบผิวด้วยเซรั่มสูตรพิเศษ คลาสสิก โกลด์ มอบความสบายสูงสุดควบคู่ไปกับสุนทรียศาสตร์ความหรูหราแบบฝรั่งเศส ทุกชิ้นผ่านการทดสอบคุณภาพตามมาตรฐานสากลขั้นสูงสุด'
    },
    price: 999,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFU_nK7JG4AkgoZCf6btMetQGjP_6lwBgz_o7gXE4yxDHpbhCGBD9HJNqjfxYnJqzc9Lwg7XtrkUffIxWI2kYFw8FtycKHmVbvCuVORhek_8d9TzyK-uTrv5lDESsprwNvquY6ae7Ejj5qDZrrY5dvA49gRM7bUX5o8ySdiYLp0IOUNROBXz4ASJeZw0h3TJnbXKcTMACUT_ZnnA4X00lMqsCAKxDHNH6t_OqKIoOyRH4yPYLe6lDlXgqsub6CCjAm7EkRmeg6Rk4',
    category: {
      EN: 'Signature Collection',
      TH: 'คอลเลกชันซิกเนเจอร์'
    },
    tags: ['Best Seller', 'Gold Foil'],
    isLimited: true,
    features: [
      { EN: '24k gold foil embossed package', TH: 'บรรจุภัณฑ์พิมพ์ลายฟอยล์ทอง 24k' },
      { EN: 'Double lubricated formulation', TH: 'สูตรสารหล่อลื่นแบบทวีคูณ' },
      { EN: 'Discreet non-branded box packaging', TH: 'บรรจุในกล่องจัดส่งมิดชิดไม่ระบุชื่อแบรนด์' }
    ]
  },
  {
    id: 'midnight-silk',
    name: {
      EN: 'Midnight Silk',
      TH: 'มิดไนท์ ซิลก์'
    },
    tagline: {
      EN: 'Lubricated with silk-infused serum for a texture that defies friction and time.',
      TH: 'หล่อลื่นด้วยเซรั่มสกัดจากรังไหมเพื่อผิวสัมผัสที่ราบรื่นไร้ความรู้สึกเสียดทาน'
    },
    description: {
      EN: 'Ultra-thin latex for the most natural sensation. Designed for pure intimacy, Midnight Silk features premium French formulation and a matte midnight finish. Each set includes gold-wrapped individual foils on custom obsidian packaging.',
      TH: 'ถุงยางอนามัยเกรดบางพิเศษเพื่อความรู้สึกเป็นธรรมชาติที่สุด ออกแบบมาสำหรับความใกล้ชิดที่แท้จริง มิดไนท์ ซิลก์ ใช้สูตรพรีเมียมจากฝรั่งเศสและบรรจุภัณฑ์สีดำขลับ ในกล่องบรรจุฟอยล์ห่อหุ้มสีทองหรูหราวางเรียงอย่างประณีตบนถาดหินอ่อนขัดเงา'
    },
    price: 1299,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdzpYebujtlmGABfRWyB-DcFH1JyjqfB1-aJwfVUPQz5nsojXa9EQwU18y5H7p8pFwKbkKFlrsRu9mG7PCUrUPjQMmS7D_-RJwyu85rdOhNEBfxD0MGLHgiZ7ssQu659Q_GXClaRYbkgR5misyf7pSsZbZTtl0ohXf86zoCVx5gyFX6loozp6a2vVByl2EiVaaqG1kXGIqQ-LO2oSsCc68NFLmKJ0BJnxUBHjCQgi5x2CL3LAdyUvrQc_NepQ5AueRornJchHGjvE',
    category: {
      EN: 'Luxury Elite',
      TH: 'คอลเลกชันลักชัวรี อิลีท'
    },
    tags: ['Connoisseur Choice', 'Ultra-Thin'],
    isLimited: false,
    features: [
      { EN: 'Silk protein extract formula', TH: 'สูตรสารสกัดจากโปรตีนไหมธรรมชาติ' },
      { EN: 'Sheer 0.02mm natural feel', TH: 'ความบางเบาเสมือนจริงเพียง 0.02 มม.' },
      { EN: 'Elegant matte finish individual wrapper', TH: 'ซองฟอยล์สีดำด้านและทองประทับตราสุดหรู' }
    ]
  },
  {
    id: 'ultra-sensitive',
    name: {
      EN: 'Ultra Sensitive',
      TH: 'อัลตรา เซนซิทีฟ'
    },
    tagline: {
      EN: 'Precision engineered at 0.01mm for absolute proximity and unfiltered connection.',
      TH: 'วิศวกรรมความแม่นยำระดับ 0.01 มม. เพื่อความแนบชิดและสายใยที่ปราศจากสิ่งกีดขวาง'
    },
    description: {
      EN: 'Clean, high-fashion editorial product design. Ultra Sensitive collection is precision engineered for weightlessness and exceptional sensory precision. Housed in pristine matte silver packaging with semi-transparent embossed lines.',
      TH: 'งานดีไซน์ระดับไฮแฟชัน อัลตรา เซนซิทีฟ ถูกสร้างขึ้นมาอย่างพิถีพิถันเพื่อความเบาบางระดับสูงสุดและความแม่นยำในการรับรู้สัมผัส บรรจุในกล่องฟอยล์สีเงินเมทัลลิกประดับอักษรนูน ก่อเกิดความรู้สึกนุ่มนวลและใกล้ชิดเสมือนไม่ได้สวมใส่สิ่งใด'
    },
    price: 1499,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7UzLnJFNqOZb0P-Oq9zQl9b4FdyTMr4BSVHrd7gyDmpywK94MQv1eOs_n0Y7jy2t0a9zkSpWU18b5B7yCTMpRki8CDZ1T6Qguj_dFtI_26x2w6F-GZeC_V0xhaEHGoxEOKUIHFykByXUAD82X2vwBSmAfGYmkvts0WK2zhh50-s-QQTzwF-U-RjeSCFBKixmW3wbdQ0T_VNsswxH-BdjRZ_Mf3Lw9cW8LJarfmS6O4cFgHgcPScowT3H0xzH75ah7t4rMcdLzwNk',
    category: {
      EN: 'Essential Luxury',
      TH: 'คอลเลกชันเอสเซนเชียล ลักชัวรี'
    },
    tags: ['Featherlight', 'Barely There'],
    isLimited: false,
    features: [
      { EN: '0.01mm high-tensile material', TH: 'วัสดุเหนียวแน่นพิเศษหนาเพียง 0.01 มม.' },
      { EN: 'Anti-allergen polyurethane', TH: 'โพลียูรีเทนเกรดการแพทย์ ป้องกันอาการแพ้' },
      { EN: 'Odorless and transparent styling', TH: 'ไร้กลิ่นและโปร่งใสอย่างสมบูรณ์แบบ' }
    ]
  },
  {
    id: 'velvet-touch',
    name: {
      EN: 'Velvet Touch',
      TH: 'เวลเวท ทัช'
    },
    tagline: {
      EN: 'The ultimate in softness and lubrication.',
      TH: 'ที่สุดแห่งความนุ่มนวลและการหล่อลื่นที่สมบูรณ์แบบ'
    },
    description: {
      EN: 'Sleek, modern stand-up vertical container in premium matte black. Designed for optimal lubrication and velvet-like gliding sensations. Truly a statement piece for the modern intimate space.',
      TH: 'ดีไซน์ล้ำสมัยในรูปแบบกล่องแนวตั้งสีดำด้านพรีเมียม ออกแบบมาเพื่อให้มีการหล่อลื่นที่ดีที่สุดและมอบสัมผัสเสมือนก้าวผ่านกำมะหยี่นุ่มละมุน เป็นชิ้นงานตกแต่งชิ้นเอกสำหรับค่ำคืนอันสมบูรณ์แบบ'
    },
    price: 999,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbUr-8XsOFjnhQ0FQwbFGP2SVJk8-SdEKAoWrCpqGWoQOXEqmRtcj-GHgPuuYxj9AZRFOZcG0FmxaG1uJ_7MxeRp7NpWFtRlELpSvKXjE6UvOTd3cFqA28MfB3EBCsECEG1zMWc0FRSaatzMPRuZpOYZK0UaJzEPLNO8iAeDlX2qGb_oGdSgehwD1fsRYLRvJWpOyRN_qB8wOzWvZMYz5K1Jijh6FKsdRpkIT5y7PQN3_6V19Xyf1updyeFyhU5xbvCD6MLpDMQ1s',
    category: {
      EN: 'Performance Intimacy',
      TH: 'ประสิทธิภาพความใกล้ชิด'
    },
    tags: ['Velvety Glide', 'Sleek Black'],
    isLimited: false,
    features: [
      { EN: 'Continuous hydration technology', TH: 'เทคโนโลยีให้ความชุ่มชื้นยาวนานพิเศษ' },
      { EN: 'Matte black architectural box', TH: 'กล่องทรงสถาปัตยกรรมสีดำด้านล้ำสมัย' },
      { EN: 'Hyaluronic-infused lubricant', TH: 'สารหล่อลื่นสูตรผสมไฮยาลูรอนิกบริสุทธิ์' }
    ]
  },
  {
    id: 'royal-gold',
    name: {
      EN: 'Royal Gold Wrapper',
      TH: 'รอยัล โกลด์ แรปเปอร์'
    },
    tagline: {
      EN: 'Close up of L\'ÉLÉGANCE\'s premium gold foiled square wrapper with royal insignia.',
      TH: 'ถุงยางอนามัยเดี่ยวห่อฟอยล์สีทองสลักลายแบรนด์อย่างหรูหรา วางเด่นเป็นสง่า'
    },
    description: {
      EN: 'A close up view of our gold foiled single piece. Placed gently on dark grey silk cloth with soft folds, creating a high-end boutique atmosphere and providing an unmatched feeling of luxury prior to use.',
      TH: 'ชิ้นงานซิงเกิลทองคำระดับพรีเมียม วางอยู่อย่างวิจิตรงดงามบนผ้าไหมสีเทาเข้มสะท้อนความแวววาว มอบกลิ่นอายความหรูหราและการเปิดรับประสบการณ์ที่ลึกซึ้งยิ่งขึ้นในทุกวินาทีสำคัญ'
    },
    price: 1490,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUUnwYT5bAsQ1hw_mjzCvKa7FMVh_E8ppoIgi9EJoWk3qxvRosqRuB_GCROo4WDBpVjFWwHV2tDJzfp2zTFXIKLXIeBYeZAkj3Dl0ltB-POrGd_S_NUNeYSLmVqkr7Sk3F286taQghkbiMV6rxygb7IJVyi9De5oIZzkWdJbPUB_4ajovt12517_6w3OcV8Vm2fsex1uwWodxhzAhc4rmbZGhFwoefzlvlrlPJbu88clUvFgLevNVPatGTOWDc1pQs8ygGUeCjMrM',
    category: {
      EN: 'Artisanal Single',
      TH: 'งานศิลปะชิ้นเดี่ยว'
    },
    tags: ['Royal Edition', 'Pure Gold Design'],
    isLimited: true,
    features: [
      { EN: 'Embossed royal insignia on foil', TH: 'ปั๊มนูนสัญลักษณ์ราชวงศ์บนซองฟอยล์' },
      { EN: 'Exceptional texture and thickness', TH: 'ความบางเบาและการป้องกันที่เป็นเลิศ' },
      { EN: 'Silk cloth luxury presentation', TH: 'จัดส่งพร้อมคู่มือฉบับจำลองระดับพรีเมียม' }
    ]
  },
  {
    id: 'discovery-set',
    name: {
      EN: 'Discovery Set',
      TH: 'ดิสคัฟเวอรี เซ็ต'
    },
    tagline: {
      EN: 'A curated subscription box revealing neatly organized individual packages in a dark tray.',
      TH: 'กล่องสมัครสมาชิกแบบพรีเมียมที่รวบรวมผลิตภัณฑ์ที่ดีที่สุดเรียงอย่างหรูหรา'
    },
    description: {
      EN: 'The ultimate L\'ÉLÉGANCE experience. Includes a custom curated assortment of Classic Gold, Midnight Silk, and Velvet Touch in a gold-sealed presentation tray. Designed for the true modern connoisseur who wants to explore all textures.',
      TH: 'ประสบการณ์สุดพิเศษที่รวบรวมผลิตภัณฑ์คลาสสิกโกลด์ มลด์ไนท์ซิลก์ และเวลเวททัช เข้าด้วยกัน บรรจุในถาดพรีเมียมปิดผนึกด้วยตราประทับทองคำเลอค่า เหมาะอย่างยิ่งสำหรับผู้ที่ต้องการสัมผัสความหรูหราในทุกรูปแบบสะกดทุกห้วงอารมณ์'
    },
    price: 2400,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTU_9NqV1c8qmrXzM0Qa_xOhoMTrelrY-KSjCJWPjSAykgxH3yGOl7hUyPiY5YZwDE85MOEOE-QX-4iEX_5mMbwZ71CQg-IGUgmYoYRL0YaoEB6uAlmeLsrk6uSdwM7aaCflz9z--dQayzLU8AjfRmPyn9c8ykLF1isYdwMbR0A4FDlQw7T20eCCf8uhKMObgyGX0Abd0XDjoCk5dyqXETCxM8LUG5iRa_NN97Y26feVXxjSz_VXURKL6sXvN_MPQ82dYoJvBqAgo',
    category: {
      EN: 'Curated Sets',
      TH: 'คอลเลกชันเซ็ตสุดพิเศษ'
    },
    tags: ['Elite Membership', 'Complete Suite'],
    isLimited: true,
    features: [
      { EN: 'Premium handcrafted presentation drawer', TH: 'กล่องลิ้นชักทำมือสุดหรูหราอลังการ' },
      { EN: 'Selection of all three signature models', TH: 'รวมตัวอย่างรุ่นพรีเมียมยอดฮิตครบทั้ง 3 แบบ' },
      { EN: 'Exclusive gold seal wax stamp', TH: 'ประทับครั่งขี้ผึ้งสีทองสัญลักษณ์แบรนด์' }
    ]
  }
];

export const STORIES = [
  {
    year: '1924',
    title: {
      EN: 'THE GENESIS',
      TH: 'จุดเริ่มต้นแห่งตำนาน'
    },
    description: {
      EN: 'Opened our first boutique on the Rue du Faubourg Saint-Honoré, Paris. Crafting bespoke luxury intimacy goods for European nobility with absolute discretion.',
      TH: 'เปิดตัวบูติกแห่งแรกบนถนน Rue du Faubourg Saint-Honoré ณ กรุงปารีส รังสรรค์ผลิตภัณฑ์ความใกล้ชิดระดับสั่งทำพิเศษสำหรับชนชั้นสูงของยุโรปด้วยความมิดชิดขั้นสูงสุด'
    }
  },
  {
    year: '1970',
    title: {
      EN: 'GLOBAL EXPANSION',
      TH: 'การขยายตัวสู่สากล'
    },
    description: {
      EN: 'Bridging the gap between traditional Parisian tailoring and modern industrial design. Redefining intimate safety with state-of-the-art materials.',
      TH: 'เชื่อมประสานระหว่างศิลปะการตัดเย็บแบบปารีสโบราณและการออกแบบอุตสาหกรรมร่วมสมัย นิยามใหม่ของความปลอดภัยระดับใกล้ชิดด้วยการนำเสนอวัสดุอันล้ำสมัยเป็นประวัติการณ์'
    }
  },
  {
    year: '2024',
    title: {
      EN: 'THE DIGITAL ERA',
      TH: 'ยุคสมัยแห่งดิจิทัล'
    },
    description: {
      EN: 'Leveraging cutting-edge technology to create a bespoke, personalized luxury experience. Launching elite concierge logistics delivering to 120+ countries.',
      TH: 'ก้าวสู่นวัตกรรมเทคโนโลยีเพื่อส่งมอบประสบการณ์ลักชัวรีเฉพาะบุคคลแบบดิจิทัลอย่างสมบูรณ์แบบ พร้อมเปิดตัวระบบขนส่งคอนเซียร์จระดับสูงส่งตรงถึง 120 กว่าประเทศทั่วโลก'
    }
  }
];

export const REVIEWS = [
  {
    author: 'Jean-Pierre R.',
    location: 'Paris, France',
    rating: 5,
    text: {
      EN: 'Absolutely flawless. The attention to detail in the packaging alone makes it worth it, but the product quality itself is unmatched.',
      TH: 'ไร้ที่ติอย่างแท้จริง แค่ความใส่ใจในการออกแบบบรรจุภัณฑ์ก็คุ้มค่าเกินราคาแล้ว แต่คุณภาพของผลิตภัณฑ์ภายในนั้นยอดเยี่ยมยิ่งกว่าสิ่งใด'
    }
  },
  {
    author: 'Kornkanok S.',
    location: 'Bangkok, Thailand',
    rating: 5,
    text: {
      EN: 'The level of discretion is incredible. No logos on the outer box, and the shipping is fast. Classic Gold has redefined luxury for me.',
      TH: 'ความเป็นส่วนตัวระดับสุดยอด ไม่มีตราสินค้าบนกล่องส่งนอก และจัดส่งได้รวดเร็วมาก คลาสสิก โกลด์ ได้นิยามความหรูหราใหม่ให้กับฉันอย่างแท้จริง'
    }
  },
  {
    author: 'Alessandra M.',
    location: 'Milan, Italy',
    rating: 5,
    text: {
      EN: 'Ultra Sensitive is thin like nothing else. Highly recommend L\'ÉLÉGANCE for anyone who values safety, beauty, and sensation in equal measure.',
      TH: 'รุ่น อัลตรา เซนซิทีฟ บางเบาเหมือนไม่ได้ใส่ ขอแนะนำ แบรนด์ เลอเลก็องซ์ สำหรับผู้ที่เห็นคุณค่าของความปลอดภัย ความงดงาม และอารมณ์สัมผัสในสัดส่วนเท่าๆ กัน'
    }
  }
];
