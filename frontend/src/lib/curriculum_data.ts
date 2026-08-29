export interface SubjectItem {
  name: string;
  code?: string;
  chapters: string[];
}

export interface GradeCurriculum {
  stage: string;
  subjects: SubjectItem[];
}

export const COMPLETE_PAN_INDIA_CURRICULUM: { [board: string]: { [grade: string]: GradeCurriculum } } = {
  "CBSE": {
    "1": {
      stage: "Foundational Stage (NCF-FS · Ages 3-8)",
      subjects: [
        { name: "English (Mridang)", chapters: ["My Family and Me", "Life Around Us", "Food and Nutrition", "Seasons and Sky", "Our Surroundings"] },
        { name: "Hindi (Sarangi)", chapters: ["परिवार", "हमारा खान-पान", "हमारा खेल-कूद", "प्रकृति", "पशु-पक्षी"] },
        { name: "Mathematics (Joyful Math)", chapters: ["Shapes Around Us", "What is Long? What is Round?", "Mango Treat (Numbers 1-9)", "Making Ten", "Addition & Subtraction Basics", "Vegetable Farm (Patterns)"] },
        { name: "Art & Physical Play", chapters: ["Drawing and Painting", "Rhythm and Action Songs", "Clay Sculptures", "Healthy Habits"] }
      ]
    },
    "2": {
      stage: "Foundational Stage (NCF-FS · Ages 3-8)",
      subjects: [
        { name: "English (Mridang)", chapters: ["Welcome to My World", "Picture Reading", "Animals and Birds", "Music of Life", "Sharing and Caring"] },
        { name: "Hindi (Sarangi)", chapters: ["पत्ते ही पत्ते", "भालू ने खेली फुटबॉल", "म्याऊँ, म्याऊँ!", "अधिक बलवान कौन?", "दोस्त की मदद", "मेरी किताब"] },
        { name: "Mathematics (Joyful Math)", chapters: ["Day at Beach (Counting)", "Shapes Around Us", "Fun with Numbers (10-99)", "Shadow Stories (Length)", "Lines and Curves", "Weights & Balances"] },
        { name: "Art & Environmental Play", chapters: ["Clay Animals", "Leaf Stamping", "Paper Origami", "Community Helper Games"] }
      ]
    },
    "3": {
      stage: "Preparatory Stage (NCF 2023 · Activity-Based)",
      subjects: [
        { name: "English (Santoor)", chapters: ["Colours of Life", "Best Friends Forever", "Riddles and Rhymes", "The Moon and Stars", "The Toy Train", "Animals Worldwide"] },
        { name: "Hindi (Veena)", chapters: ["चाँद का कुर्ता", "चींटी और कबूतर", "घमंडी हाथी", "गाँव का मेला", "बहादुर बित्तो", "टिपटिपवा"] },
        { name: "Mathematics (Mela Math)", chapters: ["Where to Look From", "Fun with 3-Digit Numbers", "Give and Take", "Long and Short", "Shapes & Tangrams", "Time and Calendar", "Who is Heavier?"] },
        { name: "Environmental Studies (EVS)", chapters: ["Poonam's Day Out", "The Plant Fairy", "Water O' Water!", "Our First School", "Chhotu's House", "Foods We Eat", "Flying High (Birds)"] },
        { name: "Art & Craft", chapters: ["Paper Crafts", "Folk Rangoli", "Clay Pottery", "Puppet Theatre"] }
      ]
    },
    "4": {
      stage: "Preparatory Stage (NCF 2023 · Activity-Based)",
      subjects: [
        { name: "English (Marigold)", chapters: ["Wake Up!", "Neha's Alarm Clock", "Noses", "The Little Fir Tree", "Run!", "Alice in Wonderland", "Helen Keller", "The Giving Tree"] },
        { name: "Hindi (Rimjhim)", chapters: ["मन के भोले-भाले बादल", "जैसा सवाल वैसा जवाब", "किरमिच की गेंद", "पापा जब बच्चे थे", "दोस्त की पोशाक", "दान का हिसाब", "स्वतंत्रता की ओर", "सुनीता की पहिया कुर्सी"] },
        { name: "Mathematics (Math-Magic)", chapters: ["Building with Bricks", "Long and Short", "A Trip to Bhopal", "Tick-Tick-Tick", "The Way the World Looks", "The Junk Seller", "Jugs and Mugs", "Carts and Wheels", "Halves and Quarters"] },
        { name: "Environmental Studies (EVS)", chapters: ["Going to School", "Ear to Ear", "A Day with Nandu", "The Story of Amrita", "Anita and Honeybees", "Omana's Journey", "Valley of Flowers", "Changing Times"] },
        { name: "Art & Toy Pedagogy", chapters: ["Mask Making", "Clay Utensils", "Cardboard Toys", "Natural Dye Printing"] }
      ]
    },
    "5": {
      stage: "Preparatory Stage (NCF 2023 · Activity-Based)",
      subjects: [
        { name: "English (Marigold)", chapters: ["Ice-cream Man", "Wonderful Waste!", "Teamwork", "Flying Together", "My Shadow", "Robinson Crusoe", "The Talkative Barber", "Gulliver's Travels"] },
        { name: "Hindi (Rimjhim)", chapters: ["राख की रस्सी", "फ़सलों के त्योहार", "खिलौनेवाला", "नन्हा फ़नकार", "जहाँ चाह वहाँ राह", "चिट्ठी का सफ़र", "वे दिन भी क्या दिन थे", "स्वामी की दादी", "बाघ आया उस रात"] },
        { name: "Mathematics (Math-Magic)", chapters: ["The Fish Tale", "Shapes and Angles", "How Many Squares?", "Parts and Wholes", "Does it Look Same?", "Be My Multiple", "Mapping Your Way", "Boxes and Sketches", "Tenths and Hundredths", "Area and Boundary"] },
        { name: "Environmental Studies (EVS)", chapters: ["Super Senses", "Snake Charmer Story", "From Tasting to Digesting", "Seeds and Seeds", "Every Drop Counts", "Experiments with Water", "A Treat for Mosquitoes", "Up You Go!", "Walls Tell Stories", "Sunita in Space", "Whose Forests?"] },
        { name: "Coding & Digital Explorations", chapters: ["Scratch Block Coding", "Loops & Conditions", "Internet Safety"] }
      ]
    },
    "6": {
      stage: "Middle Stage (NCF 2023 · Experiential Inquiry)",
      subjects: [
        { name: "Science (Curiosity)", chapters: ["1. Wonderful World of Science", "2. Diversity in Living World", "3. Mindful Eating & Health", "4. Exploring Magnets", "5. Measurement & Motion", "6. Materials Around Us", "7. Temperature & Heat", "8. Water in Environment", "9. Separation Methods", "10. Nature's Treasures", "11. Beyond Earth (Space)"] },
        { name: "Mathematics (Ganita Prakash)", chapters: ["1. Patterns in Mathematics", "2. Lines and Angles", "3. Number Play", "4. Data Handling", "5. Prime Time (HCF & LCM)", "6. Perimeter and Area", "7. Fractions and Decimals"] },
        { name: "Social Science (Exploring Society)", chapters: ["1. Locating Places on Earth", "2. Oceans and Continents", "3. Landforms and Life", "4. Timeline & History Sources", "5. India, That is Bharat", "6. Beginnings of Civilization", "7. India's Cultural Roots", "8. Grassroots Democracy (Panchayats)", "9. Urban Local Bodies", "10. Value of Work"] },
        { name: "English (Poorvi)", chapters: ["1. Fables and Folk Tales", "2. Friendship & Loyalty", "3. Nurturing Nature", "4. Sports and Wellness", "5. Culture and Heritage"] },
        { name: "Hindi (Malhar)", chapters: ["1. मातृभूमि", "2. गोल (मेजर ध्यानचंद)", "3. हार की जीत", "4. रहीम के दोहे", "5. यात्रा की तैयारी", "6. मेला और उत्सव", "7. पेड़ का दर्द"] },
        { name: "Sanskrit (Deepakam)", chapters: ["1. संस्कृत वर्णमाला", "2. वृक्षाः", "3. शब्दपरिचयः (पुंल्लिङ्ग)", "4. शब्दपरिचयः (स्त्रीलिङ्ग)", "5. बकस्य प्रतीकारः", "6. सूक्तिस्तबकः"] },
        { name: "Vocational Education (Kaushal Bodh)", chapters: ["1. Clay Modeling & Pottery", "2. Paper Craft & Book Binding", "3. Kitchen Gardening & Compost", "4. Basic Electrical Circuits", "5. Carpentry & Bamboo Craft", "6. Traditional Textiles & Weaving", "7. Food Preservation"] },
        { name: "Artificial Intelligence & Coding", chapters: ["1. AI in Daily Life", "2. Block Coding in Scratch", "3. Computer Vision Basics", "4. Cyber Safety & Ethics"] }
      ]
    },
    "7": {
      stage: "Middle Stage (NCF 2023 · Experiential Inquiry)",
      subjects: [
        { name: "Science", chapters: ["1. Nutrition in Plants", "2. Nutrition in Animals", "3. Heat and Temperature", "4. Acids, Bases and Salts", "5. Physical & Chemical Changes", "6. Respiration in Organisms", "7. Transportation in Plants/Animals", "8. Reproduction in Plants", "9. Motion and Time", "10. Electric Current & Effects", "11. Light & Mirrors", "12. Forests: Our Lifeline"] },
        { name: "Mathematics", chapters: ["1. Integers", "2. Fractions and Decimals", "3. Data Handling", "4. Simple Equations", "5. Lines and Angles", "6. Triangle and its Properties", "7. Comparing Quantities", "8. Rational Numbers", "9. Perimeter and Area", "10. Algebraic Expressions", "11. Exponents and Powers"] },
        { name: "Social Science", chapters: ["1. Tracing Changes Through Thousand Years", "2. Kings and Kingdoms", "3. Delhi Sultanate", "4. The Mughal Empire", "5. Tribes and Nomads", "6. Bhakti and Sufi Traditions", "7. Our Environment", "8. Inside Our Earth", "9. Air & Water Dynamics", "10. On Equality (Democracy)", "11. State Government Working", "12. Media & Advertising"] },
        { name: "English (Honeycomb)", chapters: ["1. Three Questions", "2. A Gift of Chappals", "3. Gopal and Hilsa Fish", "4. The Ashes That Made Trees Bloom", "5. Quality", "6. Expert Detectives", "7. The Invention of Vita-Wonk", "8. Meadow Surprises"] },
        { name: "Hindi (Vasant)", chapters: ["1. हम पंछी उन्मुक्त गगन के", "2. हिमालय की बेटियां", "3. कठपुतली", "4. मिठाईवाला", "5. पापा खो गए", "6. शाम - एक किसान", "7. रहीम के दोहे", "8. नीलकंठ", "9. भोर और बरखा"] },
        { name: "Vocational & AI Modules", chapters: ["1. Hydroponics & Gardening", "2. Breadboard Electronics", "3. Graphic Design with Canva", "4. Financial Literacy Basics", "5. Python Programming"] }
      ]
    },
    "8": {
      stage: "Middle Stage (NCF 2023 · Experiential Inquiry)",
      subjects: [
        { name: "Science", chapters: ["1. Crop Production & Management", "2. Microorganisms: Friend and Foe", "3. Coal and Petroleum", "4. Combustion and Flame", "5. Conservation of Plants & Animals", "6. Reproduction in Animals", "7. Reaching the Age of Adolescence", "8. Force and Pressure", "9. Friction", "10. Sound", "11. Chemical Effects of Current", "12. Some Natural Phenomena", "13. Light"] },
        { name: "Mathematics", chapters: ["1. Rational Numbers", "2. Linear Equations in One Variable", "3. Understanding Quadrilaterals", "4. Data Handling", "5. Square and Square Roots", "6. Cube and Cube Roots", "7. Comparing Quantities", "8. Algebraic Expressions & Identities", "9. Mensuration", "10. Exponents and Powers", "11. Direct & Inverse Proportions", "12. Factorisation", "13. Introduction to Graphs"] },
        { name: "Social Science", chapters: ["1. From Trade to Territory", "2. Ruling the Countryside", "3. Tribals and Birsa Munda", "4. Revolt of 1857", "5. Women, Caste and Reform", "6. Making of National Movement", "7. Resources & Development", "8. Land, Soil, Water Resources", "9. Agriculture & Crops", "10. Industries & IT Clusters", "11. Indian Constitution", "12. Judiciary & Social Justice"] },
        { name: "English (Honeydew)", chapters: ["1. Best Christmas Present in World", "2. The Tsunami", "3. Glimpses of Past", "4. Bepin Choudhury's Memory", "5. The Summit Within", "6. This is Jody's Fawn", "7. A Visit to Cambridge", "8. Short Monsoon Diary"] },
        { name: "Hindi (Vasant)", chapters: ["1. ध्वनि", "2. लाख की चूड़ियाँ", "3. बस की यात्रा", "4. दीवानों की हस्ती", "5. भगवान के डाकिए", "6. क्या निराश हुआ जाए", "7. कबीर की साखियाँ", "8. सुदामा चरित", "9. जहाँ पहिया है"] },
        { name: "Artificial Intelligence & Coding", chapters: ["1. Python Loops & Functions", "2. Natural Language Processing", "3. Computer Vision Foundations", "4. AI Ethics & Society"] }
      ]
    },
    "9": {
      stage: "Secondary Stage (NCF 2023 · Critical & Applied)",
      subjects: [
        { name: "Science (Code 086)", code: "086", chapters: ["1. Matter in Our Surroundings", "2. Is Matter Around Us Pure?", "3. Atoms and Molecules", "4. Structure of Atom", "5. Fundamental Unit of Life (Cell)", "6. Tissues", "7. Motion", "8. Force and Laws of Motion", "9. Gravitation & Floatation", "10. Work and Energy", "11. Sound", "12. Improvement in Food Resources"] },
        { name: "Mathematics (Code 041)", code: "041", chapters: ["1. Number Systems", "2. Polynomials", "3. Coordinate Geometry", "4. Linear Equations in Two Variables", "5. Euclid's Geometry", "6. Lines and Angles", "7. Triangles", "8. Quadrilaterals", "9. Circles", "10. Heron's Formula", "11. Surface Areas and Volumes", "12. Statistics"] },
        { name: "Social Science (Code 087)", code: "087", chapters: ["1. French Revolution", "2. Socialism in Europe & Russian Revolution", "3. Nazism & Rise of Hitler", "4. India - Size and Location", "5. Physical Features of India", "6. Drainage & Rivers", "7. Climate & Monsoon", "8. Natural Vegetation & Wildlife", "9. What is Democracy? Why Democracy?", "10. Constitutional Design", "11. Electoral Politics", "12. Working of Institutions", "13. Democratic Rights", "14. People as Resource", "15. Poverty as a Challenge", "16. Food Security in India"] },
        { name: "English Language & Literature (Code 184)", code: "184", chapters: ["1. The Fun They Had", "2. The Sound of Music", "3. The Little Girl", "4. A Truly Beautiful Mind", "5. My Childhood", "6. Reach for the Top", "7. The Lost Child", "8. The Last Leaf", "9. The Beggar"] },
        { name: "Hindi Course A/B", code: "002/085", chapters: ["1. दो बैलों की कथा", "2. ल्हासा की ओर", "3. साँवले सपनों की याद", "4. साखियाँ एवं सबद", "5. कैदी और कोकिला", "6. मेघ आए", "7. बड़े भाई साहब", "8. हरिहर काका"] },
        { name: "Artificial Intelligence (Code 417)", code: "417", chapters: ["1. Introduction to AI Domains", "2. AI Project Cycle (4Ws)", "3. Advance Python (NumPy, Matplotlib)", "4. Computer Vision Basics", "5. NLP Basics"] },
        { name: "Information Technology (Code 402)", code: "402", chapters: ["1. Digital Documentation", "2. Electronic Spreadsheets", "3. Digital Presentations", "4. ICT & Employability Skills"] }
      ]
    },
    "10": {
      stage: "Secondary Stage (NCF 2023 · Board Exam Focus)",
      subjects: [
        { name: "Science (Code 086)", code: "086", chapters: ["1. Chemical Reactions & Equations", "2. Acids, Bases and Salts", "3. Metals and Non-Metals", "4. Carbon and its Compounds", "5. Life Processes (Nutrition, Respiration, Transport, Excretion)", "6. Control and Coordination", "7. How do Organisms Reproduce?", "8. Heredity and Evolution", "9. Light - Reflection & Refraction", "10. Human Eye & Colourful World", "11. Electricity (Ohm's Law & Power)", "12. Magnetic Effects of Electric Current", "13. Our Environment"] },
        { name: "Mathematics (Code 041)", code: "041", chapters: ["1. Real Numbers", "2. Polynomials", "3. Pair of Linear Equations", "4. Quadratic Equations", "5. Arithmetic Progressions", "6. Triangles (Similarity & BPT)", "7. Coordinate Geometry", "8. Introduction to Trigonometry", "9. Applications of Trigonometry (Heights & Distances)", "10. Circles & Tangents", "11. Areas Related to Circles", "12. Surface Areas and Volumes", "13. Statistics", "14. Probability"] },
        { name: "Social Science (Code 087)", code: "087", chapters: ["1. Rise of Nationalism in Europe", "2. Nationalism in India", "3. Making of a Global World", "4. Age of Industrialisation", "5. Print Culture & Modern World", "6. Resources and Development", "7. Forest & Wildlife Resources", "8. Water Resources", "9. Agriculture & Crops", "10. Minerals & Energy Resources", "11. Manufacturing Industries", "12. Lifelines of National Economy", "13. Power Sharing", "14. Federalism", "15. Gender, Religion & Caste", "16. Political Parties", "17. Outcomes of Democracy", "18. Development", "19. Sectors of Indian Economy", "20. Money and Credit", "21. Globalisation & Indian Economy"] },
        { name: "English Language & Literature (Code 184)", code: "184", chapters: ["1. Letter to God", "2. Nelson Mandela: Long Walk to Freedom", "3. Two Stories about Flying", "4. From Diary of Anne Frank", "5. Glimpses of India", "6. Madam Rides the Bus", "7. Sermon at Benares", "8. The Proposal", "9. Triumph of Surgery", "10. Thief's Story", "11. Footprints without Feet", "12. Making of a Scientist", "13. The Necklace", "14. Bholi"] },
        { name: "Hindi Course A/B", code: "002/085", chapters: ["1. नेताजी का चश्मा", "2. बालगोबिन भगत", "3. लखनवी अंदाज़", "4. सूरदास के पद", "5. राम-लक्ष्मण-परशुराम संवाद", "6. बड़े भाई साहब", "7. डायरी का एक पन्ना", "8. साखी (कबीर)", "9. तोप", "10. कारतूस"] },
        { name: "Artificial Intelligence (Code 417)", code: "417", chapters: ["1. AI Project Cycle & 4Ws", "2. Python for AI (NumPy, Matplotlib)", "3. Computer Vision (Convolution, Filters)", "4. Natural Language Processing (TF-IDF)", "5. Evaluation Metrics (Confusion Matrix, F1-Score)"] },
        { name: "Information Technology (Code 402)", code: "402", chapters: ["1. Advanced Digital Documentation", "2. Advanced Electronic Spreadsheets", "3. Database Management (MySQL / Base)", "4. Web Applications and Cyber Security"] }
      ]
    },
    "11": {
      stage: "Secondary Stage (Higher Secondary · Specialized Disciplines)",
      subjects: [
        { name: "Physics (Code 042)", code: "042", chapters: ["1. Units and Measurements", "2. Motion in a Straight Line", "3. Motion in a Plane (Vectors, Projectiles)", "4. Laws of Motion", "5. Work, Energy and Power", "6. Rotational Motion & Torque", "7. Gravitation", "8. Mechanical Properties of Solids", "9. Mechanical Properties of Fluids (Bernoulli)", "10. Thermal Properties of Matter", "11. Thermodynamics", "12. Kinetic Theory of Gases", "13. Oscillations (SHM)", "14. Waves & Sound"] },
        { name: "Chemistry (Code 043)", code: "043", chapters: ["1. Some Basic Concepts of Chemistry (Mole Concept)", "2. Structure of Atom (Quantum Numbers)", "3. Periodic Classification & Trends", "4. Chemical Bonding (VSEPR, Hybridization, MOT)", "5. Chemical Thermodynamics", "6. Equilibrium (Chemical & Ionic)", "7. Redox Reactions", "8. Organic Chemistry: Basic Principles", "9. Hydrocarbons (Alkanes, Alkenes, Alkynes, Aromatic)"] },
        { name: "Mathematics (Code 041)", code: "041", chapters: ["1. Sets and Functions", "2. Relations and Functions", "3. Trigonometric Functions", "4. Complex Numbers & Quadratic Equations", "5. Linear Inequalities", "6. Permutations and Combinations", "7. Binomial Theorem", "8. Sequences and Series (AP, GP)", "9. Straight Lines", "10. Conic Sections", "11. 3D Geometry Basics", "12. Limits and Derivatives", "13. Statistics & Probability"] },
        { name: "Biology (Code 044)", code: "044", chapters: ["1. The Living World", "2. Biological Classification", "3. Plant Kingdom", "4. Animal Kingdom", "5. Morphology of Flowering Plants", "6. Anatomy of Flowering Plants", "7. Cell: The Unit of Life", "8. Biomolecules", "9. Cell Cycle and Division", "10. Photosynthesis in Higher Plants", "11. Respiration in Plants", "12. Body Fluids & Circulation", "13. Neural Control & Coordination", "14. Chemical Coordination & Hormones"] },
        { name: "Computer Science with Python (Code 083)", code: "083", chapters: ["1. Computer Systems & Organisation", "2. Python Fundamentals & Logic", "3. Strings, Lists, Tuples & Dictionaries", "4. Python Modules & Functions", "5. Society, Law and Cyber Ethics"] },
        { name: "Accountancy (Code 055)", code: "055", chapters: ["1. Accounting Theoretical Framework", "2. Journal, Ledger & Cash Book", "3. Bank Reconciliation Statement (BRS)", "4. Trial Balance & Rectification of Errors", "5. Depreciation, Provisions & Reserves", "6. Financial Statements of Sole Proprietorship"] },
        { name: "Business Studies (Code 054)", code: "054", chapters: ["1. Nature and Purpose of Business", "2. Forms of Business Organisations", "3. Public, Private & Global Enterprises", "4. Business Services (Banking, Insurance)", "5. Emerging Modes of Business (E-Commerce)", "6. Sources of Business Finance", "7. Small Business & Entrepreneurship", "8. Internal & International Trade"] },
        { name: "Economics (Code 030)", code: "030", chapters: ["1. Statistics for Economics", "2. Collection, Organisation & Presentation of Data", "3. Measures of Central Tendency", "4. Introduction to Microeconomics", "5. Consumer's Equilibrium & Demand", "6. Producer Behaviour & Supply", "7. Market Forms & Price Determination"] },
        { name: "English Core (Code 301)", code: "301", chapters: ["1. The Portrait of a Lady", "2. We're Not Afraid to Die...", "3. Discovering Tut: Saga Continues", "4. The Laburnum Top", "5. The Voice of the Rain", "6. Summer of Beautiful White Horse", "7. The Address", "8. Mother's Day", "9. Birth"] }
      ]
    },
    "12": {
      stage: "Secondary Stage (Higher Secondary · Board & National Entrance Focus)",
      subjects: [
        { name: "Physics (Code 042)", code: "042", chapters: ["1. Electric Charges and Fields", "2. Electrostatic Potential & Capacitance", "3. Current Electricity (Kirchhoff & Potentiometer)", "4. Moving Charges and Magnetism", "5. Magnetism and Matter", "6. Electromagnetic Induction (Faraday & Lenz)", "7. Alternating Current (LCR Circuits & Transformer)", "8. Electromagnetic Waves", "9. Ray Optics & Optical Instruments", "10. Wave Optics (Interference & Diffraction)", "11. Dual Nature of Radiation & Matter", "12. Atoms & Nuclei", "13. Semiconductor Electronics (Diodes & Rectifiers)"] },
        { name: "Chemistry (Code 043)", code: "043", chapters: ["1. Solutions (Colligative Properties & Van't Hoff)", "2. Electrochemistry (Nernst Equation & Kohlrausch)", "3. Chemical Kinetics (Rate Law & Arrhenius)", "4. d- and f- Block Elements", "5. Coordination Compounds (Werner, CFT, IUPAC)", "6. Haloalkanes and Haloarenes (SN1/SN2)", "7. Alcohols, Phenols and Ethers", "8. Aldehydes, Ketones and Carboxylic Acids", "9. Amines & Diazonium Salts", "10. Biomolecules (Proteins, Nucleic Acids)"] },
        { name: "Mathematics (Code 041)", code: "041", chapters: ["1. Relations and Functions", "2. Inverse Trigonometric Functions", "3. Matrices & Operations", "4. Determinants & Matrix Inversion", "5. Continuity and Differentiability", "6. Applications of Derivatives (Maxima/Minima)", "7. Integrals (Definite & Indefinite)", "8. Applications of Integrals (Areas)", "9. Differential Equations", "10. Vectors (Dot & Cross Product)", "11. Three-Dimensional Geometry (Lines & Planes)", "12. Linear Programming (Graphical)", "13. Probability (Bayes' Theorem)"] },
        { name: "Biology (Code 044)", code: "044", chapters: ["1. Sexual Reproduction in Flowering Plants", "2. Human Reproduction", "3. Reproductive Health", "4. Principles of Inheritance & Variation (Genetics)", "5. Molecular Basis of Inheritance (DNA Replication, Operon)", "6. Evolution", "7. Human Health and Diseases (Immunity, AIDS, Cancer)", "8. Microbes in Human Welfare", "9. Biotechnology: Principles & Processes (rDNA, PCR)", "10. Biotechnology and its Applications", "11. Organisms and Populations", "12. Ecosystem & Biodiversity Conservation"] },
        { name: "Computer Science with Python (Code 083)", code: "083", chapters: ["1. Python Functions & Exception Handling", "2. File Handling (Text, Binary .dat, CSV)", "3. Data Structures (Stack using List)", "4. Computer Networks & Security Protocols", "5. Database Management (SQL Queries, Joins)", "6. Python-MySQL Connectivity (Connector)"] },
        { name: "Accountancy (Code 055)", code: "055", chapters: ["1. Partnership Accounts: Fundamentals", "2. Admission, Retirement & Death of Partner", "3. Dissolution of Partnership Firm", "4. Accounting for Share Capital", "5. Accounting for Debentures", "6. Financial Statements of Company", "7. Accounting Ratios", "8. Cash Flow Statement (AS-3)"] },
        { name: "Business Studies (Code 054)", code: "054", chapters: ["1. Nature & Significance of Management", "2. Principles of Management (Fayol & Taylor)", "3. Business Environment", "4. Planning & Organising", "5. Staffing & Directing (Leadership, Motivation)", "6. Controlling", "7. Financial Management & Markets (SEBI)", "8. Marketing Management (4Ps)", "9. Consumer Protection Act 2019"] },
        { name: "Economics (Code 030)", code: "030", chapters: ["1. National Income Accounting", "2. Money and Banking (RBI, Credit Creation)", "3. Income Determination & Multiplier", "4. Government Budget & Fiscal Deficit", "5. Balance of Payments & Foreign Exchange", "6. Indian Economic Development (1947-1990)", "7. Economic Reforms Since 1991 (LPG)", "8. Current Economic Challenges in India", "9. Development Comparison with China & Pakistan"] },
        { name: "English Core (Code 301)", code: "301", chapters: ["1. The Last Lesson", "2. Lost Spring", "3. Deep Water", "4. The Rattrap", "5. Indigo (Mahatma Gandhi)", "6. Poets and Pancakes", "7. The Interview", "8. Going Places", "9. My Mother at Sixty-Six", "10. Keeping Quiet", "11. A Thing of Beauty", "12. The Third Level", "13. The Tiger King", "14. The Enemy", "15. Memories of Childhood"] }
      ]
    }
  },

  "Tamil Nadu (Samacheer Kalvi)": {
    "10": {
      stage: "Secondary Stage (SSLC State Board)",
      subjects: [
        { name: "தமிழ் (Tamil)", chapters: ["இயல் 1: அமுதஊற்று", "இயல் 2: உயிரின் ஓசை", "இயல் 3: கூட்டஞ்சோறு", "இயல் 4: நான்காம் தமிழ்", "இயல் 5: மணற்கேணி", "இயல் 6: நிகழ்கலை", "இயல் 7: சிற்றகல் ஒளி", "இயல் 8: பெருவழி", "இயல் 9: அன்பின் மொழி"] },
        { name: "English", chapters: ["Unit 1: His First Flight", "Unit 2: The Night the Ghost Got In", "Unit 3: Empowered Women Navigating the World", "Unit 4: The Attic", "Unit 5: Tech Bloomers", "Unit 6: The Last Lesson", "Unit 7: A Dilemma"] },
        { name: "Mathematics (கணிதம்)", chapters: ["1. Relations and Functions", "2. Numbers and Sequences", "3. Algebra (Matrices & Quadratics)", "4. Geometry (Thales & Pythagoras)", "5. Coordinate Geometry", "6. Trigonometry (Heights & Distances)", "7. Mensuration", "8. Statistics and Probability"] },
        { name: "Science (அறிவியல்)", chapters: ["1. Laws of Motion", "2. Optics", "3. Thermal Physics", "4. Electricity", "5. Acoustics", "6. Nuclear Physics", "7. Atoms and Molecules", "8. Periodic Classification", "9. Solutions", "10. Chemical Reactions", "11. Carbon Compounds", "12. Plant Anatomy & Physiology", "13. Structural Organisation of Animals", "14. Transportation & Circulation", "15. Nervous System", "16. Plant & Animal Hormones", "17. Reproduction in Organisms", "18. Heredity & Genetics", "19. Origin & Evolution of Life", "20. Biotechnology", "21. Health and Diseases", "22. Environmental Management"] },
        { name: "Social Science (சமூக அறிவியல்)", chapters: ["1. World War I & Aftermath", "2. World War II", "3. 19th Century Social Reforms", "4. Freedom Struggle in Tamil Nadu", "5. Social Transformation in Tamil Nadu", "6. India: Relief and Drainage", "7. Climate & Natural Vegetation", "8. Agriculture & Resources", "9. Tamil Nadu Geography", "10. Indian Constitution", "11. Central & State Government", "12. India's Foreign Policy", "13. Gross Domestic Product (GDP)", "14. Globalization and Trade", "15. Food Security and Taxes"] }
      ]
    },
    "12": {
      stage: "Higher Secondary (HSC State Board)",
      subjects: [
        { name: "தமிழ் (Tamil)", chapters: ["இயல் 1: உயிரினும் சிறந்தன்று", "இயல் 2: பெய்யெனப் பெய்யும் மழை", "இயல் 3: சுற்றத்தார் கண்ணே உள", "இயல் 4: செல்வத்துப் பயனே ஈதல்", "இயல் 5: நாடென்ப நாடா வளத்தன", "இயல் 6: சிறுகதை உலகம்", "இயல் 7: இலக்கிய வரலாறு", "இயல் 8: படைப்பாற்றல் பயிற்சி"] },
        { name: "English", chapters: ["Unit 1: Two Gentlemen of Verona", "Unit 2: A Nice Cup of Tea", "Unit 3: In Celebration of Being Alive", "Unit 4: The Summit", "Unit 5: The Chair", "Unit 6: On the Rule of the Road"] },
        { name: "Physics (இயற்பியல்)", chapters: ["1. Electrostatics", "2. Current Electricity", "3. Magnetism & Magnetic Effects", "4. Electromagnetic Induction & AC", "5. Electromagnetic Waves", "6. Ray & Wave Optics", "7. Dual Nature of Radiation", "8. Atomic & Nuclear Physics", "9. Semiconductor Electronics", "10. Communication Systems"] },
        { name: "Chemistry (வேதியியல்)", chapters: ["1. Metallurgy", "2. p-Block Elements", "3. Transition & Inner Transition Elements", "4. Coordination Chemistry", "5. Solid State", "6. Chemical Kinetics", "7. Ionic Equilibrium", "8. Electrochemistry", "9. Surface Chemistry", "10. Hydroxy Compounds & Ethers", "11. Carbonyl Compounds", "12. Organic Nitrogen Compounds", "13. Biomolecules"] },
        { name: "Mathematics (கணிதம்)", chapters: ["1. Matrices & Determinants", "2. Complex Numbers", "3. Theory of Equations", "4. Inverse Trigonometric Functions", "5. 2D Analytical Geometry", "6. Vector Algebra Applications", "7. Differential Calculus Applications", "8. Differentials & Partial Derivatives", "9. Integration Applications", "10. Ordinary Differential Equations", "11. Probability Distributions", "12. Discrete Mathematics"] },
        { name: "Biology (உயிரியல்)", chapters: ["1. Reproduction in Organisms", "2. Classical Genetics", "3. Molecular Genetics", "4. Biotechnology Principles & Applications", "5. Plant Tissue Culture", "6. Ecology & Environmental Issues", "7. Human Health & Diseases", "8. Biodiversity Conservation"] },
        { name: "Computer Science (கணினி அறிவியல்)", chapters: ["1. Functions & Data Abstraction", "2. Scoping & Algorithmic Strategies", "3. Python Control Structures", "4. Python Functions & Strings", "5. Lists, Tuples, Sets, Dictionaries", "6. Object Oriented Programming in Python", "7. Database & SQL Queries", "8. Python and CSV Files", "9. Data Visualization with Pyplot"] },
        { name: "Accountancy (கணக்குப்பதிவியல்)", chapters: ["1. Accounts from Incomplete Records", "2. Not-for-Profit Organisations", "3. Partnership Accounts: Fundamentals", "4. Admission & Retirement of Partner", "5. Company Accounts (Shares)", "6. Financial Statement Analysis", "7. Ratio Analysis", "8. Computerised Accounting (Tally)"] }
      ]
    }
  }
};

export function getAvailableCurriculum(board: string, grade: string): GradeCurriculum {
  if (COMPLETE_PAN_INDIA_CURRICULUM[board] && COMPLETE_PAN_INDIA_CURRICULUM[board][grade]) {
    return COMPLETE_PAN_INDIA_CURRICULUM[board][grade];
  }
  if (COMPLETE_PAN_INDIA_CURRICULUM["CBSE"] && COMPLETE_PAN_INDIA_CURRICULUM["CBSE"][grade]) {
    return COMPLETE_PAN_INDIA_CURRICULUM["CBSE"][grade];
  }
  return COMPLETE_PAN_INDIA_CURRICULUM["CBSE"]["8"];
}
