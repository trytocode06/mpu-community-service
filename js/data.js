/**
 * Quiz It Right — Question Bank, Bin Definitions & Sorting Mini-Game Items
 * Bilingual content: English (en) & Bahasa Melayu (ms)
 */

export const POINTS_PER_QUESTION = 10;
export const TIMED_MODE_DURATION = 60;

export const MODES = {
  standard: {
    id: "standard",
    count: 10,
    pointsPerQuestion: POINTS_PER_QUESTION,
    labelKey: "mode10Title"
  },
  timed: {
    id: "timed",
    count: null,
    durationSeconds: TIMED_MODE_DURATION,
    pointsPerQuestion: POINTS_PER_QUESTION,
    labelKey: "modeTimedTitle"
  },
  challenge: {
    id: "challenge",
    count: 15,
    pointsPerQuestion: POINTS_PER_QUESTION,
    labelKey: "mode15Title"
  }
};

export const QUESTIONS = [
  {
    id: "q1",
    category: { en: "Plastic & Metal", ms: "Plastik & Logam" },
    question: {
      en: "Which recycling bin should a clean mineral water PET bottle go into?",
      ms: "Tong kitar semula manakah yang sesuai untuk botol air mineral PET yang bersih?"
    },
    options: {
      en: ["Blue Bin (Paper)", "Brown Bin (Glass)", "Orange Bin (Plastic & Metal)", "General Waste Bin"],
      ms: ["Tong Biru (Kertas)", "Tong Coklat (Kaca)", "Tong Jingga (Plastik & Logam)", "Tong Sisa Am"]
    },
    answer: 2,
    explanation: {
      en: "In Malaysia's 3R system, the Orange Bin is for plastics, aluminium cans, and tin containers. Empty and rinse the bottle first!",
      ms: "Dalam sistem 3R Malaysia, Tong Jingga adalah untuk plastik, tin aluminium, dan tin makanan. Kosongkan dan bilas botol terlebih dahulu!"
    }
  },
  {
    id: "q2",
    category: { en: "Paper & Cardboard", ms: "Kertas & Kadboard" },
    question: {
      en: "You received an online delivery box made of corrugated cardboard. What should you do before recycling it?",
      ms: "Anda menerima kotak penghantaran kadbod. Apakah yang perlu dilakukan sebelum mengitar semulanya?"
    },
    options: {
      en: ["Throw it whole into the Brown Bin", "Flatten the box and place it in the Blue Bin", "Burn it at the staircase", "Put it in the wet food bin"],
      ms: ["Buang terus ke dalam Tong Coklat", "Leperkan kotak dan masukkan ke Tong Biru", "Bakar di tangga", "Masukkan ke tong sisa makanan"]
    },
    answer: 1,
    explanation: {
      en: "Flattening cardboard boxes saves valuable bin space at Desa Mentari collection points, and clean cardboard belongs in the Blue Bin.",
      ms: "Meleperkan kotak kadbod menjimatkan ruang tong di pusat pengumpulan Desa Mentari, dan kadbod bersih perlu dimasukkan ke Tong Biru."
    }
  },
  {
    id: "q3",
    category: { en: "Contamination Rules", ms: "Peraturan Pencemaran" },
    question: {
      en: "A pizza box has heavy grease stains and melted cheese stuck to the bottom. Where does it go?",
      ms: "Kotak piza mempunyai kesan minyak yang banyak dan keju melekat di bahagian bawah. Ke manakah ia perlu dibuang?"
    },
    options: {
      en: ["Blue Bin (Paper)", "Orange Bin (Plastic)", "General Waste Bin", "Brown Bin (Glass)"],
      ms: ["Tong Biru (Kertas)", "Tong Jingga (Plastik)", "Tong Sisa Am", "Tong Coklat (Kaca)"]
    },
    answer: 2,
    explanation: {
      en: "Oil and food residue contaminate paper fibres during pulping. Greasy cardboard must go into General Waste (though a clean top lid can be torn off for the Blue Bin!).",
      ms: "Minyak dan sisa makanan mencemarkan serat kertas semasa proses kitar semula. Kadbod berminyak mesti dibuang ke Sisa Am (bahagian penutup yang bersih boleh dikoyakkan untuk Tong Biru!)."
    }
  },
  {
    id: "q4",
    category: { en: "Glass Recycling", ms: "Kitar Semula Kaca" },
    question: {
      en: "Which bin is designated for rinsed soy sauce bottles and jam jars?",
      ms: "Tong manakah yang dikhaskan untuk botol kicap dan balang jem kaca yang telah dibilas?"
    },
    options: {
      en: ["Brown Bin (Glass)", "Blue Bin (Paper)", "Orange Bin (Plastic & Metal)", "Organic Compost Bin"],
      ms: ["Tong Coklat (Kaca)", "Tong Biru (Kertas)", "Tong Jingga (Plastik & Logam)", "Tong Kompos Organik"]
    },
    answer: 0,
    explanation: {
      en: "The Brown Bin collects glass bottles and jars. Rinse out food residue and remove metal lids (metal lids go into the Orange Bin).",
      ms: "Tong Coklat mengumpul botol dan balang kaca. Bilas sisa makanan dan tanggalkan penutup logam (penutup logam masuk ke Tong Jingga)."
    }
  },
  {
    id: "q5",
    category: { en: "Glass Safety", ms: "Keselamatan Kaca" },
    question: {
      en: "Are broken mirrors, ceramic mugs, and light bulbs accepted in the Brown Glass Bin?",
      ms: "Adakah cermin pecah, cawan seramik, dan mentol lampu diterima dalam Tong Kaca Coklat?"
    },
    options: {
      en: ["Yes, all glass-like items are fine", "No, they have different melting points or hazardous materials", "Only if wrapped in plastic", "Yes, during weekends only"],
      ms: ["Ya, semua barangan seperti kaca boleh diterima", "Tidak, ia mempunyai takat lebur berbeza atau bahan berbahaya", "Hanya jika dibalut plastik", "Ya, pada hujung minggu sahaja"]
    },
    answer: 1,
    explanation: {
      en: "Mirrors, ceramics, and light bulbs cannot be melted together with container glass—and fluorescent bulbs contain mercury, requiring e-waste disposal.",
      ms: "Cermin, seramik, dan mentol tidak boleh dileburkan bersama kaca bekas makanan—dan mentol pendarfluor mengandungi merkuri yang memerlukan pelupusan e-sisa."
    }
  },
  {
    id: "q6",
    category: { en: "Neighbourhood Hygiene", ms: "Kebersihan Kejiranan" },
    question: {
      en: "Why is it important to tie kitchen food waste tightly in bags before placing it in general waste bins?",
      ms: "Mengapakah penting untuk mengikat sisa makanan dapur dengan ketat sebelum membuangnya ke tong sisa am?"
    },
    options: {
      en: ["To make the bin look colourful", "To prevent foul odours, pests, and clogged drains during rain", "Because food waste is recyclable plastic", "To increase bin weight"],
      ms: ["Supaya tong kelihatan berwarna-warni", "Untuk mengelakkan bau busuk, haiwan perosak, dan longkang tersumbat", "Kerana sisa makanan ialah plastik kitar semula", "Untuk menambah berat tong"]
    },
    answer: 1,
    explanation: {
      en: "Loose food waste attracts rats and cockroaches and washes into storm drains, causing blockages and flash floods in high-density apartments.",
      ms: "Sisa makanan yang terdedah menarik tikus dan lipas serta mengalir ke dalam longkang, menyebabkan tersumbat dan banjir kilat di kawasan pangsapuri."
    }
  },
  {
    id: "q7",
    category: { en: "Plastic & Metal", ms: "Plastik & Logam" },
    question: {
      en: "Where should empty aluminium soft drink cans and sardine tins be placed?",
      ms: "Di manakah tin minuman aluminium dan tin sardin kosong perlu diletakkan?"
    },
    options: {
      en: ["Blue Bin", "Brown Bin", "Orange Bin", "General Waste"],
      ms: ["Tong Biru", "Tong Coklat", "Tong Jingga", "Sisa Am"]
    },
    answer: 2,
    explanation: {
      en: "Both aluminium and steel/tin cans belong in the Orange Bin. Give them a quick rinse so they don't attract ants!",
      ms: "Kedua-dua tin aluminium dan tin keluli perlu dimasukkan ke Tong Jingga. Bilas dengan cepat supaya tidak menarik semut!"
    }
  },
  {
    id: "q8",
    category: { en: "General Waste", ms: "Sisa Am" },
    question: {
      en: "Where do used tissues, disposable baby diapers, and wet wipes belong?",
      ms: "Ke manakah tisu terpakai, lampin pakai buang bayi, dan tisu basah perlu dibuang?"
    },
    options: {
      en: ["Blue Bin (Paper)", "Orange Bin (Plastic)", "General Waste Bin", "Brown Bin (Glass)"],
      ms: ["Tong Biru (Kertas)", "Tong Jingga (Plastik)", "Tong Sisa Am", "Tong Coklat (Kaca)"]
    },
    answer: 2,
    explanation: {
      en: "Hygiene products and soiled tissues cannot be recycled due to sanitary contamination and short paper fibres. Always dispose of them in General Waste.",
      ms: "Produk kebersihan dan tisu kotor tidak boleh dikitar semula kerana pencemaran kebersihan dan serat kertas yang pendek. Sentiasa buang ke Sisa Am."
    }
  },
  {
    id: "q9",
    category: { en: "E-Waste", ms: "E-Sisa" },
    question: {
      en: "Your phone charger, old batteries, and broken kettle no longer work. What is the safest way to dispose of them?",
      ms: "Pengecas telefon, bateri lama, dan cerek rosak anda tidak lagi berfungsi. Apakah cara paling selamat untuk melupuskannya?"
    },
    options: {
      en: ["Drop them at a designated E-Waste collection point", "Throw them down the rubbish chute", "Put them in the Brown Bin", "Bury them in a flower pot"],
      ms: ["Hantar ke pusat pengumpulan E-Sisa yang ditetapkan", "Buang ke dalam saluran sampah", "Masukkan ke dalam Tong Coklat", "Tanam di dalam pasu bunga"]
    },
    answer: 0,
    explanation: {
      en: "E-waste contains toxic heavy metals and lithium batteries that can catch fire in garbage trucks. Always bring them to e-waste collection drives or centers.",
      ms: "E-sisa mengandungi logam berat toksik dan bateri litium yang boleh terbakar di dalam lori sampah. Sentiasa hantar ke pusat pengumpulan e-sisa."
    }
  },
  {
    id: "q10",
    category: { en: "Plastic & Metal", ms: "Plastik & Logam" },
    question: {
      en: "Is polystyrene (styrofoam) takeaway packaging accepted in standard Malaysian Orange recycling bins?",
      ms: "Adakah bekas makanan polistirena (styrofoam) diterima dalam Tong Jingga kitar semula biasa di Malaysia?"
    },
    options: {
      en: ["Yes, it is the best plastic to recycle", "No, styrofoam goes to General Waste (and is best avoided)", "Yes, put it in the Blue Bin", "Yes, put it in the Brown Bin"],
      ms: ["Ya, ia plastik terbaik untuk dikitar semula", "Tidak, polistirena masuk ke Sisa Am (dan sebaiknya dielakkan)", "Ya, masukkan ke Tong Biru", "Ya, masukkan ke Tong Coklat"]
    },
    answer: 1,
    explanation: {
      en: "Expanded polystyrene is bulky, easily contaminated by food, and rarely accepted in kerbside recycling. Bring your own reusable container whenever possible!",
      ms: "Polistirena mudah tercemar dengan makanan dan jarang diterima dalam kitar semula biasa. Bawa bekas makanan guna semula anda sendiri!"
    }
  },
  {
    id: "q11",
    category: { en: "3R Principles", ms: "Prinsip 3R" },
    question: {
      en: "What does '3R' stand for, and which action has the biggest environmental impact?",
      ms: "Apakah maksud '3R', dan tindakan manakah yang memberi impak alam sekitar paling besar?"
    },
    options: {
      en: ["Reduce, Reuse, Recycle — Reduce comes first", "Run, Rest, Repeat — Repeat comes first", "Rinse, Remove, Replace — Rinse comes first", "Recycle, Rebuild, Resell — Recycle comes first"],
      ms: ["Reduce (Kurangkan), Reuse (Guna Semula), Recycle (Kitar Semula) — Reduce paling utama", "Run, Rest, Repeat — Repeat paling utama", "Rinse, Remove, Replace — Rinse paling utama", "Recycle, Rebuild, Resell — Recycle paling utama"]
    },
    answer: 0,
    explanation: {
      en: "Reduce, Reuse, Recycle are ordered by priority! Reducing waste first means less packaging to sort, transport, or process.",
      ms: "Kurangkan, Guna Semula, Kitar Semula disusun mengikut keutamaan! Mengurangkan sisa terlebih dahulu bermakna kurang sampah perlu diuruskan."
    }
  },
  {
    id: "q12",
    category: { en: "Cooking Oil", ms: "Minyak Masak" },
    question: {
      en: "How should used household cooking oil be handled after frying?",
      ms: "Bagaimanakah minyak masak terpakai di rumah perlu diuruskan selepas menggoreng?"
    },
    options: {
      en: ["Pour it straight down the kitchen sink", "Cool it, bottle it, and send it to a Used Cooking Oil recycling point", "Pour it into the corridor drain", "Mix it with paper in the Blue Bin"],
      ms: ["Tuang terus ke dalam singki dapur", "Sejukkan, isi dalam botol, dan hantar ke pusat kitar semula Minyak Masak Terpakai", "Tuang ke dalam longkang koridor", "Campur dengan kertas dalam Tong Biru"]
    },
    answer: 1,
    explanation: {
      en: "Pouring oil down sinks solidifies in pipes and causes severe apartment plumbing blockages. Bottled used cooking oil can be recycled into biodiesel!",
      ms: "Menuang minyak ke dalam singki akan membeku di dalam paip dan menyebabkan paip pangsapuri tersumbat. Minyak masak terpakai boleh dikitar semula menjadi biodiesel!"
    }
  },
  {
    id: "q13",
    category: { en: "Paper & Cardboard", ms: "Kertas & Kadboard" },
    question: {
      en: "Which of these items belongs in the Blue Bin?",
      ms: "Manakah antara barangan berikut perlu dimasukkan ke dalam Tong Biru?"
    },
    options: {
      en: ["Old school exercise books and newspapers", "Glass chilli sauce bottle", "Plastic shampoo bottle", "Leftover nasi lemak"],
      ms: ["Buku latihan sekolah lama dan surat khabar", "Botol sos cili kaca", "Botol syampu plastik", "Sisa nasi lemak"]
    },
    answer: 0,
    explanation: {
      en: "Clean paper products like exercise books, newspapers, and printed worksheets belong in the Blue Bin.",
      ms: "Produk kertas bersih seperti buku latihan, surat khabar, dan kertas bercetak perlu dimasukkan ke Tong Biru."
    }
  },
  {
    id: "q14",
    category: { en: "Plastic & Metal", ms: "Plastik & Logam" },
    question: {
      en: "Before putting a plastic yoghurt cup or detergent bottle into the Orange Bin, what is the best habit?",
      ms: "Sebelum memasukkan cawan yogurt plastik atau botol pencuci ke dalam Tong Jingga, apakah amalan terbaik?"
    },
    options: {
      en: ["Leave it half-full of liquid", "Empty and give it a quick rinse", "Crush glass inside it", "Wrap it in wet tissue"],
      ms: ["Biarkan separuh penuh dengan cecair", "Kosongkan dan bilas dengan cepat", "Masukkan kaca di dalamnya", "Balut dengan tisu basah"]
    },
    answer: 1,
    explanation: {
      en: "A quick rinse prevents foul smells, maggots, and contamination of other clean recyclables in the Orange Bin.",
      ms: "Bilasan ringkas mengelakkan bau busuk, ulat, dan pencemaran terhadap barangan kitar semula lain di dalam Tong Jingga."
    }
  },
  {
    id: "q15",
    category: { en: "Bulk Waste", ms: "Sisa Pukal" },
    question: {
      en: "You want to dispose of an old broken wooden chair or mattress at Desa Mentari. What should you do?",
      ms: "Anda ingin membuang kerusi kayu rosak atau tilam lama di Desa Mentari. Apakah yang perlu anda lakukan?"
    },
    options: {
      en: ["Leave it blocking the lift lobby or fire exit", "Coordinate with JMB/management or municipal bulk waste collection", "Force it into the Blue recycling bin", "Leave it beside the playground"],
      ms: ["Tinggalkan sehingga menghalang lobi lif atau pintu kecemasan", "Berhubung dengan pihak JMB/pengurusan atau kutipan sisa pukal majlis", "Sumbat ke dalam Tong Biru", "Tinggalkan di tepi taman permainan"]
    },
    answer: 1,
    explanation: {
      en: "Blocking corridors and fire exits is a safety hazard. Always use designated bulk waste areas or scheduled municipal collection days.",
      ms: "Menghalang koridor dan pintu kecemasan adalah bahaya keselamatan. Sentiasa gunakan kawasan sisa pukal yang ditetapkan atau jadual kutipan majlis."
    }
  },
  {
    id: "q16",
    category: { en: "3R Principles", ms: "Prinsip 3R" },
    question: {
      en: "Bringing a cloth tote bag when shopping at the pasar malam or supermarket is an example of:",
      ms: "Membawa beg kain guna semula semasa membeli-belah di pasar malam atau pasar raya ialah contoh:"
    },
    options: {
      en: ["Reduce & Reuse", "E-Waste disposal", "Glass recycling", "Hazardous dumping"],
      ms: ["Reduce & Reuse (Kurangkan & Guna Semula)", "Pelupusan E-Sisa", "Kitar semula kaca", "Pembuangan berbahaya"]
    },
    answer: 0,
    explanation: {
      en: "Reusing a sturdy tote bag reduces single-use plastic bag waste every single week!",
      ms: "Menggunakan semula beg kain mengurangkan sisa beg plastik sekali guna setiap minggu!"
    }
  },
  {
    id: "q17",
    category: { en: "Plastic & Metal", ms: "Plastik & Logam" },
    question: {
      en: "Can empty aerosol spray cans (like empty air freshener) be placed in household recycling bins?",
      ms: "Bolehkah tin penyembur aerosol kosong (seperti penyegar udara) dimasukkan ke tong kitar semula biasa?"
    },
    options: {
      en: ["No, pressurized cans pose explosion risks during compaction", "Yes, in the Blue Paper Bin", "Yes, if punctured with a knife", "Yes, in the Brown Glass Bin"],
      ms: ["Tidak, tin bertekanan berisiko meletup semasa pemadatan", "Ya, di dalam Tong Kertas Biru", "Ya, jika ditebuk dengan pisau", "Ya, di dalam Tong Kaca Coklat"]
    },
    answer: 0,
    explanation: {
      en: "Pressurized aerosol cans can explode in waste compactors. Never puncture them; follow local hazardous/special waste guidelines.",
      ms: "Tin aerosol bertekanan boleh meletup di dalam mesin pemadat sampah. Jangan tebuk tin; ikut garis panduan sisa khas tempatan."
    }
  },
  {
    id: "q18",
    category: { en: "Paper & Cardboard", ms: "Kertas & Kadboard" },
    question: {
      en: "Are thermal shopping receipts (shiny paper that fades over time) good for the Blue Paper Bin?",
      ms: "Adakah resit pembelian terma (kertas licin yang mudah pudar) sesuai untuk Tong Kertas Biru?"
    },
    options: {
      en: ["No, thermal paper is coated with chemicals (BPA/BPS) and goes to General Waste", "Yes, it is pure high-grade paper", "Put it in the Brown Glass Bin", "Put it in the Orange Bin"],
      ms: ["Tidak, kertas terma bersalut bahan kimia (BPA/BPS) dan masuk ke Sisa Am", "Ya, ia kertas tulen berkualiti tinggi", "Masukkan ke Tong Kaca Coklat", "Masukkan ke Tong Jingga"]
    },
    answer: 0,
    explanation: {
      en: "Thermal receipts contain chemical coatings that contaminate recycled paper pulp. Dispose of them in General Waste (or request digital receipts!).",
      ms: "Resit terma mengandungi salutan kimia yang mencemarkan pulpa kertas kitar semula. Buang ke Sisa Am (atau pilih resit digital!)."
    }
  },
  {
    id: "q19",
    category: { en: "Community Impact", ms: "Impak Komuniti" },
    question: {
      en: "What happens when recyclable items are mixed with wet food waste in the same bag?",
      ms: "Apakah yang berlaku apabila barangan kitar semula dicampur dengan sisa makanan basah dalam beg yang sama?"
    },
    options: {
      en: ["Clean recyclables get contaminated and often end up in landfills", "The food turns plastic into glass", "Recycling plants clean everything automatically for free", "It increases recycling value"],
      ms: ["Barangan kitar semula bersih tercemar dan terpaksa dihantar ke tapak pelupusan", "Makanan menukarkan plastik menjadi kaca", "Kilang kitar semula mencuci semuanya secara percuma", "Ia meningkatkan nilai kitar semula"]
    },
    answer: 0,
    explanation: {
      en: "Separation at source is key! Keeping recyclables dry and separate ensures they can actually be processed and turned into new products.",
      ms: "Pengasingan di punca amat penting! Memastikan barangan kitar semula kering dan berasingan membolehkannya diproses menjadi produk baharu."
    }
  },
  {
    id: "q20",
    category: { en: "Plastic & Metal", ms: "Plastik & Logam" },
    question: {
      en: "Which bin does a clean metal biscuit tin belong in?",
      ms: "Tong manakah yang sesuai untuk tin biskut logam yang bersih?"
    },
    options: {
      en: ["Orange Bin (Plastic & Metal)", "Blue Bin (Paper)", "Brown Bin (Glass)", "General Waste"],
      ms: ["Tong Jingga (Plastik & Logam)", "Tong Biru (Kertas)", "Tong Coklat (Kaca)", "Sisa Am"]
    },
    answer: 0,
    explanation: {
      en: "Metal biscuit tins are 100% recyclable in the Orange Bin (or you can reuse them at home for storage!).",
      ms: "Tin biskut logam boleh dikitar semula 100% di dalam Tong Jingga (atau anda boleh menggunakannya semula di rumah untuk menyimpan barang!)."
    }
  }
];

export const SORT_ITEMS = [
  { id: "s1", emoji: "🧴", bin: "orange", name: { en: "Plastic Shampoo Bottle", ms: "Botol Syampu Plastik" } },
  { id: "s2", emoji: "📰", bin: "blue", name: { en: "Old Newspaper", ms: "Surat Khabar Lama" } },
  { id: "s3", emoji: "🫙", bin: "brown", name: { en: "Rinsed Jam Jar", ms: "Balang Jem Kaca" } },
  { id: "s4", emoji: "🥫", bin: "orange", name: { en: "Aluminium Drink Can", ms: "Tin Minuman Aluminium" } },
  { id: "s5", emoji: "📦", bin: "blue", name: { en: "Flattened Cardboard Box", ms: "Kotak Kadbod Leper" } },
  { id: "s6", emoji: "🍗", bin: "grey", name: { en: "Leftover Chicken Bones", ms: "Sisa Tulang Ayam" } },
  { id: "s7", emoji: "🍾", bin: "brown", name: { en: "Glass Sauce Bottle", ms: "Botol Sos Kaca" } },
  { id: "s8", emoji: "🧻", bin: "grey", name: { en: "Used Tissue & Wet Wipes", ms: "Tisu Terpakai & Tisu Basah" } },
  { id: "s9", emoji: "🥤", bin: "orange", name: { en: "Mineral Water Bottle", ms: "Botol Air Mineral" } },
  { id: "s10", emoji: "📚", bin: "blue", name: { en: "Old Magazines", ms: "Majalah Lama" } },
  { id: "s11", emoji: "🥡", bin: "grey", name: { en: "Greasy Styrofoam Box", ms: "Bekas Polistirena Berminyak" } },
  { id: "s12", emoji: "🥫", bin: "orange", name: { en: "Empty Sardine Tin", ms: "Tin Sardin Kosong" } }
];
