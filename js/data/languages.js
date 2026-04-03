// LinguaGo - Language Data Store
// All language content embedded as JS objects (no server needed)

const LANGUAGES_DATA = [
  // ==================== ENGLISH ====================
  {
    id: "en",
    name: "الإنجليزية",
    nativeName: "English",
    flag: "🇬🇧",
    difficulty: "beginner",
    color: "#3B82F6",
    gradient: "linear-gradient(135deg, #3B82F6, #1D4ED8)",
    description: "تعلم الإنجليزية من الصفر مع دروس شاملة",
    lessons: [
      {
        id: "en-lesson-1",
        title: "التحيات والمقدمات",
        description: "تعلم كيفية التحية والتعريف بنفسك",
        vocabulary: [
          { word: "Hello", translation: "مرحبا", phonetic: "/həˈloʊ/", example: "Hello, how are you?", exampleTranslation: "مرحبا، كيف حالك؟" },
          { word: "Goodbye", translation: "وداعاً", phonetic: "/ˌɡʊdˈbaɪ/", example: "Goodbye, see you tomorrow!", exampleTranslation: "وداعاً، أراك غداً!" },
          { word: "Please", translation: "من فضلك", phonetic: "/pliːz/", example: "Please help me.", exampleTranslation: "من فضلك ساعدني." },
          { word: "Thank you", translation: "شكراً", phonetic: "/θæŋk juː/", example: "Thank you very much!", exampleTranslation: "شكراً جزيلاً!" },
          { word: "Sorry", translation: "آسف", phonetic: "/ˈsɒri/", example: "I am sorry for being late.", exampleTranslation: "أنا آسف على التأخير." },
          { word: "Yes", translation: "نعم", phonetic: "/jɛs/", example: "Yes, I understand.", exampleTranslation: "نعم، أنا أفهم." },
          { word: "No", translation: "لا", phonetic: "/noʊ/", example: "No, thank you.", exampleTranslation: "لا، شكراً." },
          { word: "My name is", translation: "اسمي", phonetic: "/maɪ neɪm ɪz/", example: "My name is Ahmed.", exampleTranslation: "اسمي أحمد." },
          { word: "Nice to meet you", translation: "سعيد بلقائك", phonetic: "/naɪs tə miːt juː/", example: "Nice to meet you, Sara!", exampleTranslation: "سعيد بلقائك يا سارة!" },
          { word: "How are you?", translation: "كيف حالك؟", phonetic: "/haʊ ɑːr juː/", example: "How are you today?", exampleTranslation: "كيف حالك اليوم؟" },
          { word: "I am fine", translation: "أنا بخير", phonetic: "/aɪ æm faɪn/", example: "I am fine, thank you!", exampleTranslation: "أنا بخير، شكراً!" },
          { word: "Good morning", translation: "صباح الخير", phonetic: "/ɡʊd ˈmɔːrnɪŋ/", example: "Good morning, everyone!", exampleTranslation: "صباح الخير للجميع!" },
          { word: "Good night", translation: "تصبح على خير", phonetic: "/ɡʊd naɪt/", example: "Good night, sleep well.", exampleTranslation: "تصبح على خير، نم جيداً." },
          { word: "Welcome", translation: "أهلاً وسهلاً", phonetic: "/ˈwɛlkəm/", example: "Welcome to our school!", exampleTranslation: "أهلاً وسهلاً في مدرستنا!" },
          { word: "See you later", translation: "أراك لاحقاً", phonetic: "/siː juː ˈleɪtər/", example: "See you later, friend!", exampleTranslation: "أراك لاحقاً يا صديقي!" },
          { word: "Excuse me", translation: "عفواً", phonetic: "/ɪkˈskjuːz miː/", example: "Excuse me, where is the library?", exampleTranslation: "عفواً، أين المكتبة؟" },
          { word: "I don't understand", translation: "لا أفهم", phonetic: "/aɪ doʊnt ˌʌndərˈstænd/", example: "I don't understand this word.", exampleTranslation: "لا أفهم هذه الكلمة." },
          { word: "Can you repeat?", translation: "هل يمكنك التكرار؟", phonetic: "/kæn juː rɪˈpiːt/", example: "Can you repeat that, please?", exampleTranslation: "هل يمكنك تكرار ذلك من فضلك؟" },
          { word: "Speak slowly", translation: "تكلم ببطء", phonetic: "/spiːk ˈsloʊli/", example: "Please speak slowly.", exampleTranslation: "من فضلك تكلم ببطء." },
          { word: "I love you", translation: "أحبك", phonetic: "/aɪ lʌv juː/", example: "I love you, mom!", exampleTranslation: "أحبك يا أمي!" }
        ],
        grammar: [
          {
            title: "الفعل To Be (أكون)",
            explanation: "يُستخدم الفعل 'to be' للتعبير عن الهوية والحالة. صيغه: am (أنا), is (هو/هي), are (أنتم/نحن/هم)",
            examples: ["I am a student.", "She is happy.", "They are friends.", "We are at school."]
          },
          {
            title: "الضمائر الشخصية",
            explanation: "الضمائر الشخصية في الإنجليزية: I (أنا), You (أنت/أنتم), He (هو), She (هي), It (هو/هي للأشياء), We (نحن), They (هم)",
            examples: ["I am Ahmed.", "You are my friend.", "He is a doctor.", "She is a teacher."]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى كلمة 'Hello'؟", options: ["مرحبا", "وداعاً", "شكراً", "آسف"], answer: "مرحبا", explanation: "'Hello' تعني مرحبا وتُستخدم للتحية." },
          { type: "multiple-choice", question: "كيف تقول 'شكراً' بالإنجليزية؟", options: ["Sorry", "Please", "Thank you", "Welcome"], answer: "Thank you", explanation: "'Thank you' تعني شكراً بالعربية." },
          { type: "fill-blank", question: "أكمل الجملة: ___ name is Sara.", answer: "My", explanation: "'My' تعني 'اسمي' وتأتي قبل الاسم." },
          { type: "multiple-choice", question: "ما معنى 'Good morning'؟", options: ["مساء الخير", "صباح الخير", "تصبح على خير", "أهلاً"], answer: "صباح الخير", explanation: "'Good morning' تعني صباح الخير." },
          { type: "fill-blank", question: "أكمل: I ___ fine, thank you!", answer: "am", explanation: "مع ضمير I نستخدم 'am' من الفعل to be." },
          { type: "matching", question: "طابق الكلمات مع معانيها", pairs: [["Hello", "مرحبا"], ["Goodbye", "وداعاً"], ["Please", "من فضلك"], ["Sorry", "آسف"]], answer: ["Hello-مرحبا", "Goodbye-وداعاً", "Please-من فضلك", "Sorry-آسف"], explanation: "هذه كلمات التحية الأساسية." }
        ]
      },
      {
        id: "en-lesson-2",
        title: "الأرقام والألوان",
        description: "تعلم الأرقام من 1 إلى 20 والألوان الأساسية",
        vocabulary: [
          { word: "One", translation: "واحد", phonetic: "/wʌn/", example: "I have one cat.", exampleTranslation: "لدي قطة واحدة." },
          { word: "Two", translation: "اثنان", phonetic: "/tuː/", example: "She has two brothers.", exampleTranslation: "لديها أخوان." },
          { word: "Three", translation: "ثلاثة", phonetic: "/θriː/", example: "There are three books.", exampleTranslation: "هناك ثلاثة كتب." },
          { word: "Four", translation: "أربعة", phonetic: "/fɔːr/", example: "I see four birds.", exampleTranslation: "أرى أربعة طيور." },
          { word: "Five", translation: "خمسة", phonetic: "/faɪv/", example: "Five students are here.", exampleTranslation: "خمسة طلاب هنا." },
          { word: "Ten", translation: "عشرة", phonetic: "/tɛn/", example: "I have ten fingers.", exampleTranslation: "لدي عشرة أصابع." },
          { word: "Red", translation: "أحمر", phonetic: "/rɛd/", example: "The apple is red.", exampleTranslation: "التفاحة حمراء." },
          { word: "Blue", translation: "أزرق", phonetic: "/bluː/", example: "The sky is blue.", exampleTranslation: "السماء زرقاء." },
          { word: "Green", translation: "أخضر", phonetic: "/ɡriːn/", example: "The grass is green.", exampleTranslation: "العشب أخضر." },
          { word: "Yellow", translation: "أصفر", phonetic: "/ˈjɛloʊ/", example: "The sun is yellow.", exampleTranslation: "الشمس صفراء." },
          { word: "White", translation: "أبيض", phonetic: "/waɪt/", example: "Snow is white.", exampleTranslation: "الثلج أبيض." },
          { word: "Black", translation: "أسود", phonetic: "/blæk/", example: "The night is black.", exampleTranslation: "الليل أسود." },
          { word: "Big", translation: "كبير", phonetic: "/bɪɡ/", example: "This is a big house.", exampleTranslation: "هذا بيت كبير." },
          { word: "Small", translation: "صغير", phonetic: "/smɔːl/", example: "She has a small dog.", exampleTranslation: "لديها كلب صغير." },
          { word: "Hot", translation: "حار", phonetic: "/hɒt/", example: "The coffee is hot.", exampleTranslation: "القهوة حارة." },
          { word: "Cold", translation: "بارد", phonetic: "/koʊld/", example: "The water is cold.", exampleTranslation: "الماء بارد." },
          { word: "Happy", translation: "سعيد", phonetic: "/ˈhæpi/", example: "I am very happy today.", exampleTranslation: "أنا سعيد جداً اليوم." },
          { word: "Sad", translation: "حزين", phonetic: "/sæd/", example: "Why are you sad?", exampleTranslation: "لماذا أنت حزين؟" },
          { word: "Beautiful", translation: "جميل", phonetic: "/ˈbjuːtɪfəl/", example: "What a beautiful day!", exampleTranslation: "يا له من يوم جميل!" },
          { word: "Good", translation: "جيد", phonetic: "/ɡʊd/", example: "This is a good idea.", exampleTranslation: "هذه فكرة جيدة." }
        ],
        grammar: [
          {
            title: "الصفات (Adjectives)",
            explanation: "الصفات في الإنجليزية تأتي قبل الاسم الذي تصفه، على عكس العربية.",
            examples: ["A red car (سيارة حمراء)", "A big house (بيت كبير)", "A beautiful girl (فتاة جميلة)"]
          },
          {
            title: "الجمع (Plural)",
            explanation: "لتكوين الجمع في الإنجليزية نضيف 's' أو 'es' في نهاية الكلمة.",
            examples: ["book → books (كتاب → كتب)", "box → boxes (صندوق → صناديق)", "cat → cats (قطة → قطط)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Blue'؟", options: ["أحمر", "أزرق", "أخضر", "أصفر"], answer: "أزرق", explanation: "'Blue' تعني اللون الأزرق." },
          { type: "fill-blank", question: "The sky is ___. (السماء زرقاء)", answer: "blue", explanation: "نستخدم 'blue' للتعبير عن اللون الأزرق." },
          { type: "multiple-choice", question: "كيف تقول 'خمسة' بالإنجليزية؟", options: ["Four", "Six", "Five", "Three"], answer: "Five", explanation: "'Five' تعني خمسة." },
          { type: "matching", question: "طابق الأرقام مع معانيها", pairs: [["One", "واحد"], ["Two", "اثنان"], ["Three", "ثلاثة"], ["Four", "أربعة"]], answer: ["One-واحد", "Two-اثنان", "Three-ثلاثة", "Four-أربعة"], explanation: "الأرقام الأساسية بالإنجليزية." },
          { type: "fill-blank", question: "I am very ___ today! (أنا سعيد جداً اليوم)", answer: "happy", explanation: "'Happy' تعني سعيد." },
          { type: "multiple-choice", question: "ما معنى 'Beautiful'؟", options: ["كبير", "صغير", "جميل", "حزين"], answer: "جميل", explanation: "'Beautiful' تعني جميل." }
        ]
      },
      {
        id: "en-lesson-3",
        title: "الأسرة والمنزل",
        description: "تعلم مفردات الأسرة وأجزاء المنزل",
        vocabulary: [
          { word: "Mother", translation: "أم", phonetic: "/ˈmʌðər/", example: "My mother is kind.", exampleTranslation: "أمي طيبة." },
          { word: "Father", translation: "أب", phonetic: "/ˈfɑːðər/", example: "My father is a doctor.", exampleTranslation: "أبي طبيب." },
          { word: "Brother", translation: "أخ", phonetic: "/ˈbrʌðər/", example: "I have one brother.", exampleTranslation: "لدي أخ واحد." },
          { word: "Sister", translation: "أخت", phonetic: "/ˈsɪstər/", example: "My sister is smart.", exampleTranslation: "أختي ذكية." },
          { word: "Family", translation: "عائلة", phonetic: "/ˈfæməli/", example: "I love my family.", exampleTranslation: "أحب عائلتي." },
          { word: "House", translation: "منزل", phonetic: "/haʊs/", example: "We live in a big house.", exampleTranslation: "نعيش في منزل كبير." },
          { word: "Room", translation: "غرفة", phonetic: "/ruːm/", example: "My room is clean.", exampleTranslation: "غرفتي نظيفة." },
          { word: "Kitchen", translation: "مطبخ", phonetic: "/ˈkɪtʃɪn/", example: "Mom is in the kitchen.", exampleTranslation: "أمي في المطبخ." },
          { word: "Bedroom", translation: "غرفة النوم", phonetic: "/ˈbɛdruːm/", example: "I sleep in my bedroom.", exampleTranslation: "أنام في غرفة نومي." },
          { word: "Bathroom", translation: "حمام", phonetic: "/ˈbæθruːm/", example: "The bathroom is clean.", exampleTranslation: "الحمام نظيف." },
          { word: "Garden", translation: "حديقة", phonetic: "/ˈɡɑːrdən/", example: "We have a beautiful garden.", exampleTranslation: "لدينا حديقة جميلة." },
          { word: "Door", translation: "باب", phonetic: "/dɔːr/", example: "Please close the door.", exampleTranslation: "من فضلك أغلق الباب." },
          { word: "Window", translation: "نافذة", phonetic: "/ˈwɪndoʊ/", example: "Open the window, please.", exampleTranslation: "افتح النافذة من فضلك." },
          { word: "Table", translation: "طاولة", phonetic: "/ˈteɪbəl/", example: "The book is on the table.", exampleTranslation: "الكتاب على الطاولة." },
          { word: "Chair", translation: "كرسي", phonetic: "/tʃɛr/", example: "Sit on the chair.", exampleTranslation: "اجلس على الكرسي." },
          { word: "Bed", translation: "سرير", phonetic: "/bɛd/", example: "The bed is comfortable.", exampleTranslation: "السرير مريح." },
          { word: "Grandfather", translation: "جد", phonetic: "/ˈɡrændfɑːðər/", example: "My grandfather is old.", exampleTranslation: "جدي كبير في السن." },
          { word: "Grandmother", translation: "جدة", phonetic: "/ˈɡrænmʌðər/", example: "My grandmother cooks well.", exampleTranslation: "جدتي تطبخ جيداً." },
          { word: "Friend", translation: "صديق", phonetic: "/frɛnd/", example: "He is my best friend.", exampleTranslation: "هو أفضل أصدقائي." },
          { word: "Neighbor", translation: "جار", phonetic: "/ˈneɪbər/", example: "Our neighbor is friendly.", exampleTranslation: "جارنا ودود." }
        ],
        grammar: [
          {
            title: "حروف الملكية (Possessive Pronouns)",
            explanation: "للتعبير عن الملكية نستخدم: my (لي), your (لك), his (له), her (لها), our (لنا), their (لهم)",
            examples: ["My book (كتابي)", "Your house (بيتك)", "His car (سيارته)", "Her bag (حقيبتها)"]
          },
          {
            title: "حروف الجر (Prepositions of Place)",
            explanation: "حروف الجر تحدد مكان الأشياء: in (في), on (على), under (تحت), next to (بجانب)",
            examples: ["The cat is on the table.", "The book is in the bag.", "The ball is under the chair."]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Mother'؟", options: ["أب", "أم", "أخت", "جدة"], answer: "أم", explanation: "'Mother' تعني أم." },
          { type: "fill-blank", question: "I love ___ family. (أحب عائلتي)", answer: "my", explanation: "نستخدم 'my' للتعبير عن الملكية مع ضمير المتكلم." },
          { type: "multiple-choice", question: "أين تطبخ الأم؟ (The kitchen is...)", options: ["Bedroom", "Bathroom", "Kitchen", "Garden"], answer: "Kitchen", explanation: "'Kitchen' هو المطبخ." },
          { type: "matching", question: "طابق أفراد الأسرة", pairs: [["Mother", "أم"], ["Father", "أب"], ["Brother", "أخ"], ["Sister", "أخت"]], answer: ["Mother-أم", "Father-أب", "Brother-أخ", "Sister-أخت"], explanation: "أفراد الأسرة الأساسيون." },
          { type: "fill-blank", question: "The book is ___ the table. (الكتاب على الطاولة)", answer: "on", explanation: "'on' تعني 'على' وتُستخدم للأشياء فوق سطح." },
          { type: "multiple-choice", question: "ما معنى 'Garden'؟", options: ["غرفة", "مطبخ", "حديقة", "حمام"], answer: "حديقة", explanation: "'Garden' تعني حديقة." }
        ]
      },
      {
        id: "en-lesson-4",
        title: "الطعام والمشروبات",
        description: "تعلم مفردات الطعام والمشروبات الشائعة",
        vocabulary: [
          { word: "Water", translation: "ماء", phonetic: "/ˈwɔːtər/", example: "I drink water every day.", exampleTranslation: "أشرب الماء كل يوم." },
          { word: "Bread", translation: "خبز", phonetic: "/brɛd/", example: "I eat bread for breakfast.", exampleTranslation: "آكل الخبز على الإفطار." },
          { word: "Rice", translation: "أرز", phonetic: "/raɪs/", example: "Rice is my favorite food.", exampleTranslation: "الأرز هو طعامي المفضل." },
          { word: "Chicken", translation: "دجاج", phonetic: "/ˈtʃɪkɪn/", example: "I love grilled chicken.", exampleTranslation: "أحب الدجاج المشوي." },
          { word: "Fish", translation: "سمك", phonetic: "/fɪʃ/", example: "We eat fish on Fridays.", exampleTranslation: "نأكل السمك يوم الجمعة." },
          { word: "Vegetables", translation: "خضروات", phonetic: "/ˈvɛdʒtəbəlz/", example: "Eat your vegetables!", exampleTranslation: "كل خضرواتك!" },
          { word: "Fruit", translation: "فاكهة", phonetic: "/fruːt/", example: "I eat fruit every morning.", exampleTranslation: "آكل الفاكهة كل صباح." },
          { word: "Milk", translation: "حليب", phonetic: "/mɪlk/", example: "Children drink milk.", exampleTranslation: "الأطفال يشربون الحليب." },
          { word: "Coffee", translation: "قهوة", phonetic: "/ˈkɒfi/", example: "I need coffee in the morning.", exampleTranslation: "أحتاج القهوة في الصباح." },
          { word: "Tea", translation: "شاي", phonetic: "/tiː/", example: "Would you like some tea?", exampleTranslation: "هل تريد بعض الشاي؟" },
          { word: "Juice", translation: "عصير", phonetic: "/dʒuːs/", example: "Orange juice is delicious.", exampleTranslation: "عصير البرتقال لذيذ." },
          { word: "Egg", translation: "بيضة", phonetic: "/ɛɡ/", example: "I eat two eggs for breakfast.", exampleTranslation: "آكل بيضتين على الإفطار." },
          { word: "Cheese", translation: "جبن", phonetic: "/tʃiːz/", example: "I love cheese pizza.", exampleTranslation: "أحب بيتزا الجبن." },
          { word: "Sugar", translation: "سكر", phonetic: "/ˈʃʊɡər/", example: "Do you want sugar in your tea?", exampleTranslation: "هل تريد سكراً في شايك؟" },
          { word: "Salt", translation: "ملح", phonetic: "/sɔːlt/", example: "Don't add too much salt.", exampleTranslation: "لا تضف ملحاً كثيراً." },
          { word: "Delicious", translation: "لذيذ", phonetic: "/dɪˈlɪʃəs/", example: "This food is delicious!", exampleTranslation: "هذا الطعام لذيذ!" },
          { word: "Hungry", translation: "جائع", phonetic: "/ˈhʌŋɡri/", example: "I am very hungry.", exampleTranslation: "أنا جائع جداً." },
          { word: "Thirsty", translation: "عطشان", phonetic: "/ˈθɜːrsti/", example: "Are you thirsty?", exampleTranslation: "هل أنت عطشان؟" },
          { word: "Restaurant", translation: "مطعم", phonetic: "/ˈrɛstərɒnt/", example: "Let's go to a restaurant.", exampleTranslation: "لنذهب إلى مطعم." },
          { word: "Menu", translation: "قائمة الطعام", phonetic: "/ˈmɛnjuː/", example: "Can I see the menu?", exampleTranslation: "هل يمكنني رؤية القائمة؟" }
        ],
        grammar: [
          {
            title: "فعل Like / Love / Hate",
            explanation: "للتعبير عن الإعجاب: I like (أحب), I love (أعشق), I hate (أكره). بعدها نضع اسماً أو فعلاً بصيغة -ing",
            examples: ["I like coffee. (أحب القهوة)", "She loves chocolate. (هي تعشق الشوكولاتة)", "He hates vegetables. (هو يكره الخضروات)"]
          },
          {
            title: "طلب الطعام في المطعم",
            explanation: "عبارات مفيدة في المطعم: I would like... (أريد...), Can I have...? (هل يمكنني الحصول على...?), The bill please (الحساب من فضلك)",
            examples: ["I would like a coffee, please.", "Can I have the menu?", "The bill, please!"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Delicious'؟", options: ["مر", "لذيذ", "حار", "بارد"], answer: "لذيذ", explanation: "'Delicious' تعني لذيذ." },
          { type: "fill-blank", question: "I am very ___. (أنا جائع جداً)", answer: "hungry", explanation: "'Hungry' تعني جائع." },
          { type: "multiple-choice", question: "كيف تطلب القهوة في مطعم؟", options: ["I hate coffee", "I would like a coffee, please", "Coffee is bad", "No coffee"], answer: "I would like a coffee, please", explanation: "نستخدم 'I would like' لطلب شيء بأدب." },
          { type: "matching", question: "طابق الطعام والشراب", pairs: [["Water", "ماء"], ["Bread", "خبز"], ["Milk", "حليب"], ["Coffee", "قهوة"]], answer: ["Water-ماء", "Bread-خبز", "Milk-حليب", "Coffee-قهوة"], explanation: "مفردات الطعام والشراب الأساسية." },
          { type: "fill-blank", question: "This food is ___! (هذا الطعام لذيذ)", answer: "delicious", explanation: "'Delicious' تعني لذيذ." },
          { type: "multiple-choice", question: "ما معنى 'Restaurant'؟", options: ["سوق", "مطعم", "مدرسة", "مستشفى"], answer: "مطعم", explanation: "'Restaurant' تعني مطعم." }
        ]
      },
      {
        id: "en-lesson-5",
        title: "السفر والمواصلات",
        description: "تعلم مفردات السفر والتنقل",
        vocabulary: [
          { word: "Airport", translation: "مطار", phonetic: "/ˈɛrpɔːrt/", example: "We go to the airport early.", exampleTranslation: "نذهب إلى المطار مبكراً." },
          { word: "Ticket", translation: "تذكرة", phonetic: "/ˈtɪkɪt/", example: "I need a ticket to London.", exampleTranslation: "أحتاج تذكرة إلى لندن." },
          { word: "Passport", translation: "جواز سفر", phonetic: "/ˈpæspɔːrt/", example: "Don't forget your passport!", exampleTranslation: "لا تنسَ جواز سفرك!" },
          { word: "Hotel", translation: "فندق", phonetic: "/hoʊˈtɛl/", example: "We stay in a nice hotel.", exampleTranslation: "نقيم في فندق جميل." },
          { word: "Train", translation: "قطار", phonetic: "/treɪn/", example: "The train is fast.", exampleTranslation: "القطار سريع." },
          { word: "Bus", translation: "حافلة", phonetic: "/bʌs/", example: "I take the bus to school.", exampleTranslation: "آخذ الحافلة إلى المدرسة." },
          { word: "Car", translation: "سيارة", phonetic: "/kɑːr/", example: "My car is red.", exampleTranslation: "سيارتي حمراء." },
          { word: "Taxi", translation: "تاكسي", phonetic: "/ˈtæksi/", example: "Let's take a taxi.", exampleTranslation: "لنأخذ تاكسي." },
          { word: "Map", translation: "خريطة", phonetic: "/mæp/", example: "I need a map of the city.", exampleTranslation: "أحتاج خريطة المدينة." },
          { word: "Street", translation: "شارع", phonetic: "/striːt/", example: "Turn left on this street.", exampleTranslation: "انعطف يساراً في هذا الشارع." },
          { word: "Left", translation: "يسار", phonetic: "/lɛft/", example: "Turn left here.", exampleTranslation: "انعطف يساراً هنا." },
          { word: "Right", translation: "يمين", phonetic: "/raɪt/", example: "The hotel is on the right.", exampleTranslation: "الفندق على اليمين." },
          { word: "Straight", translation: "مستقيم / للأمام", phonetic: "/streɪt/", example: "Go straight ahead.", exampleTranslation: "اذهب للأمام مباشرة." },
          { word: "Near", translation: "قريب", phonetic: "/nɪər/", example: "The station is near here.", exampleTranslation: "المحطة قريبة من هنا." },
          { word: "Far", translation: "بعيد", phonetic: "/fɑːr/", example: "Is it far from here?", exampleTranslation: "هل هو بعيد من هنا؟" },
          { word: "Luggage", translation: "أمتعة", phonetic: "/ˈlʌɡɪdʒ/", example: "My luggage is heavy.", exampleTranslation: "أمتعتي ثقيلة." },
          { word: "Flight", translation: "رحلة جوية", phonetic: "/flaɪt/", example: "My flight is at 8 AM.", exampleTranslation: "رحلتي الجوية في الساعة 8 صباحاً." },
          { word: "Reservation", translation: "حجز", phonetic: "/ˌrɛzərˈveɪʃən/", example: "I have a reservation.", exampleTranslation: "لدي حجز." },
          { word: "Where is", translation: "أين", phonetic: "/wɛr ɪz/", example: "Where is the bathroom?", exampleTranslation: "أين الحمام؟" },
          { word: "How much", translation: "كم الثمن؟", phonetic: "/haʊ mʌtʃ/", example: "How much is this ticket?", exampleTranslation: "كم ثمن هذه التذكرة؟" }
        ],
        grammar: [
          {
            title: "السؤال بـ Where / How / When",
            explanation: "كلمات الاستفهام: Where (أين), How (كيف), When (متى), How much (كم), How far (كم المسافة)",
            examples: ["Where is the airport? (أين المطار؟)", "How much is the ticket? (كم ثمن التذكرة؟)", "When does the train leave? (متى يغادر القطار؟)"]
          },
          {
            title: "المستقبل بـ Will / Going to",
            explanation: "للتعبير عن المستقبل: will + فعل (قرار مفاجئ), going to + فعل (خطة مسبقة)",
            examples: ["I will take a taxi. (سآخذ تاكسي - قرار الآن)", "I am going to fly to Paris. (سأسافر إلى باريس - خطة مسبقة)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Passport'؟", options: ["تذكرة", "جواز سفر", "خريطة", "فندق"], answer: "جواز سفر", explanation: "'Passport' تعني جواز سفر." },
          { type: "fill-blank", question: "___ is the airport? (أين المطار؟)", answer: "Where", explanation: "نستخدم 'Where' للسؤال عن المكان." },
          { type: "multiple-choice", question: "كيف تسأل عن الثمن؟", options: ["Where is it?", "How much is it?", "When is it?", "Who is it?"], answer: "How much is it?", explanation: "'How much' تُستخدم للسؤال عن الثمن." },
          { type: "matching", question: "طابق مفردات السفر", pairs: [["Airport", "مطار"], ["Hotel", "فندق"], ["Train", "قطار"], ["Ticket", "تذكرة"]], answer: ["Airport-مطار", "Hotel-فندق", "Train-قطار", "Ticket-تذكرة"], explanation: "مفردات السفر الأساسية." },
          { type: "fill-blank", question: "My ___ is heavy. (أمتعتي ثقيلة)", answer: "luggage", explanation: "'Luggage' تعني أمتعة." },
          { type: "multiple-choice", question: "ما معنى 'Near'؟", options: ["بعيد", "قريب", "كبير", "صغير"], answer: "قريب", explanation: "'Near' تعني قريب." }
        ]
      },
      {
        id: "en-lesson-6",
        title: "الوقت والتواريخ",
        description: "تعلم كيفية قراءة الوقت والتحدث عن التواريخ",
        vocabulary: [
          { word: "Monday", translation: "الاثنين", phonetic: "/ˈmʌndeɪ/", example: "School starts on Monday.", exampleTranslation: "تبدأ المدرسة يوم الاثنين." },
          { word: "Tuesday", translation: "الثلاثاء", phonetic: "/ˈtjuːzdeɪ/", example: "I have a meeting on Tuesday.", exampleTranslation: "لدي اجتماع يوم الثلاثاء." },
          { word: "Wednesday", translation: "الأربعاء", phonetic: "/ˈwɛnzdeɪ/", example: "Wednesday is the middle of the week.", exampleTranslation: "الأربعاء هو منتصف الأسبوع." },
          { word: "Thursday", translation: "الخميس", phonetic: "/ˈθɜːrzdeɪ/", example: "We play football on Thursday.", exampleTranslation: "نلعب كرة القدم يوم الخميس." },
          { word: "Friday", translation: "الجمعة", phonetic: "/ˈfraɪdeɪ/", example: "Friday is the weekend.", exampleTranslation: "الجمعة هي عطلة نهاية الأسبوع." },
          { word: "Saturday", translation: "السبت", phonetic: "/ˈsætərdeɪ/", example: "I rest on Saturday.", exampleTranslation: "أستريح يوم السبت." },
          { word: "Sunday", translation: "الأحد", phonetic: "/ˈsʌndeɪ/", example: "Sunday is a holiday.", exampleTranslation: "الأحد يوم عطلة." },
          { word: "Morning", translation: "صباح", phonetic: "/ˈmɔːrnɪŋ/", example: "I wake up early in the morning.", exampleTranslation: "أستيقظ مبكراً في الصباح." },
          { word: "Afternoon", translation: "بعد الظهر", phonetic: "/ˌæftərˈnuːn/", example: "I study in the afternoon.", exampleTranslation: "أدرس بعد الظهر." },
          { word: "Evening", translation: "مساء", phonetic: "/ˈiːvnɪŋ/", example: "We watch TV in the evening.", exampleTranslation: "نشاهد التلفاز في المساء." },
          { word: "Night", translation: "ليل", phonetic: "/naɪt/", example: "I sleep at night.", exampleTranslation: "أنام في الليل." },
          { word: "Today", translation: "اليوم", phonetic: "/təˈdeɪ/", example: "What day is today?", exampleTranslation: "ما هو اليوم؟" },
          { word: "Tomorrow", translation: "غداً", phonetic: "/təˈmɒroʊ/", example: "See you tomorrow!", exampleTranslation: "أراك غداً!" },
          { word: "Yesterday", translation: "أمس", phonetic: "/ˈjɛstərdeɪ/", example: "I was sick yesterday.", exampleTranslation: "كنت مريضاً أمس." },
          { word: "Week", translation: "أسبوع", phonetic: "/wiːk/", example: "There are 7 days in a week.", exampleTranslation: "هناك 7 أيام في الأسبوع." },
          { word: "Month", translation: "شهر", phonetic: "/mʌnθ/", example: "January is the first month.", exampleTranslation: "يناير هو الشهر الأول." },
          { word: "Year", translation: "سنة", phonetic: "/jɪər/", example: "Happy New Year!", exampleTranslation: "سنة جديدة سعيدة!" },
          { word: "Hour", translation: "ساعة", phonetic: "/aʊər/", example: "The class is one hour long.", exampleTranslation: "الحصة مدتها ساعة واحدة." },
          { word: "Minute", translation: "دقيقة", phonetic: "/ˈmɪnɪt/", example: "Wait five minutes please.", exampleTranslation: "انتظر خمس دقائق من فضلك." },
          { word: "What time is it?", translation: "كم الساعة؟", phonetic: "/wɒt taɪm ɪz ɪt/", example: "Excuse me, what time is it?", exampleTranslation: "عفواً، كم الساعة؟" }
        ],
        grammar: [
          {
            title: "الماضي البسيط (Past Simple)",
            explanation: "للتحدث عن أحداث في الماضي نضيف -ed للأفعال المنتظمة. الأفعال الشاذة لها صيغ خاصة.",
            examples: ["I walked to school. (مشيت إلى المدرسة)", "She ate breakfast. (هي أكلت الإفطار)", "We went to the park. (ذهبنا إلى الحديقة)"]
          },
          {
            title: "التعبير عن الوقت",
            explanation: "للسؤال عن الوقت: What time is it? للإجابة: It's + الوقت. مثال: It's 3 o'clock (الساعة 3)، It's half past 2 (الساعة 2 ونصف)",
            examples: ["It's 8 o'clock. (الساعة 8)", "It's quarter past 3. (الساعة 3 وربع)", "It's half past 5. (الساعة 5 ونصف)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Tomorrow'؟", options: ["أمس", "اليوم", "غداً", "الأسبوع"], answer: "غداً", explanation: "'Tomorrow' تعني غداً." },
          { type: "fill-blank", question: "What ___ is it? (كم الساعة؟)", answer: "time", explanation: "نستخدم 'What time is it?' للسؤال عن الوقت." },
          { type: "multiple-choice", question: "ما هو اليوم الأول في الأسبوع (بالإنجليزية)؟", options: ["Sunday", "Monday", "Saturday", "Friday"], answer: "Monday", explanation: "الأسبوع الإنجليزي يبدأ بـ Monday (الاثنين)." },
          { type: "matching", question: "طابق أيام الأسبوع", pairs: [["Monday", "الاثنين"], ["Friday", "الجمعة"], ["Saturday", "السبت"], ["Sunday", "الأحد"]], answer: ["Monday-الاثنين", "Friday-الجمعة", "Saturday-السبت", "Sunday-الأحد"], explanation: "أيام الأسبوع بالإنجليزية." },
          { type: "fill-blank", question: "I was sick ___. (كنت مريضاً أمس)", answer: "yesterday", explanation: "'Yesterday' تعني أمس." },
          { type: "multiple-choice", question: "ما معنى 'Morning'؟", options: ["مساء", "ليل", "صباح", "ظهر"], answer: "صباح", explanation: "'Morning' تعني صباح." }
        ]
      }
    ]
  },

  // ==================== FRENCH ====================
  {
    id: "fr",
    name: "الفرنسية",
    nativeName: "Français",
    flag: "🇫🇷",
    difficulty: "intermediate",
    color: "#8B5CF6",
    gradient: "linear-gradient(135deg, #8B5CF6, #6D28D9)",
    description: "تعلم الفرنسية لغة الرومانسية والثقافة",
    lessons: [
      {
        id: "fr-lesson-1",
        title: "التحيات الفرنسية",
        description: "تعلم كيفية التحية والتعريف بنفسك بالفرنسية",
        vocabulary: [
          { word: "Bonjour", translation: "صباح الخير / مرحبا", phonetic: "/bɔ̃ʒuʁ/", example: "Bonjour, comment allez-vous?", exampleTranslation: "مرحبا، كيف حالك؟" },
          { word: "Bonsoir", translation: "مساء الخير", phonetic: "/bɔ̃swaʁ/", example: "Bonsoir, madame!", exampleTranslation: "مساء الخير يا سيدتي!" },
          { word: "Au revoir", translation: "وداعاً", phonetic: "/o ʁəvwaʁ/", example: "Au revoir, à demain!", exampleTranslation: "وداعاً، أراك غداً!" },
          { word: "Merci", translation: "شكراً", phonetic: "/mɛʁsi/", example: "Merci beaucoup!", exampleTranslation: "شكراً جزيلاً!" },
          { word: "S'il vous plaît", translation: "من فضلك", phonetic: "/sil vu plɛ/", example: "Un café, s'il vous plaît.", exampleTranslation: "قهوة من فضلك." },
          { word: "Excusez-moi", translation: "عفواً", phonetic: "/ɛkskyze mwa/", example: "Excusez-moi, où est la gare?", exampleTranslation: "عفواً، أين المحطة؟" },
          { word: "Je m'appelle", translation: "اسمي", phonetic: "/ʒə mapɛl/", example: "Je m'appelle Marie.", exampleTranslation: "اسمي ماري." },
          { word: "Comment vous appelez-vous?", translation: "ما اسمك؟", phonetic: "/kɔmɑ̃ vu zaple vu/", example: "Comment vous appelez-vous?", exampleTranslation: "ما اسمك؟" },
          { word: "Enchanté(e)", translation: "سعيد بلقائك", phonetic: "/ɑ̃ʃɑ̃te/", example: "Enchanté de vous rencontrer!", exampleTranslation: "سعيد بلقائك!" },
          { word: "Oui", translation: "نعم", phonetic: "/wi/", example: "Oui, je comprends.", exampleTranslation: "نعم، أنا أفهم." },
          { word: "Non", translation: "لا", phonetic: "/nɔ̃/", example: "Non, merci.", exampleTranslation: "لا، شكراً." },
          { word: "Pardon", translation: "آسف", phonetic: "/paʁdɔ̃/", example: "Pardon, je ne comprends pas.", exampleTranslation: "آسف، لا أفهم." },
          { word: "Comment ça va?", translation: "كيف حالك؟", phonetic: "/kɔmɑ̃ sa va/", example: "Comment ça va aujourd'hui?", exampleTranslation: "كيف حالك اليوم؟" },
          { word: "Ça va bien", translation: "أنا بخير", phonetic: "/sa va bjɛ̃/", example: "Ça va bien, merci!", exampleTranslation: "أنا بخير، شكراً!" },
          { word: "Bonne nuit", translation: "تصبح على خير", phonetic: "/bɔn nɥi/", example: "Bonne nuit, dormez bien!", exampleTranslation: "تصبح على خير، نم جيداً!" },
          { word: "Bienvenue", translation: "أهلاً وسهلاً", phonetic: "/bjɛ̃vəny/", example: "Bienvenue en France!", exampleTranslation: "أهلاً وسهلاً في فرنسا!" },
          { word: "À bientôt", translation: "أراك قريباً", phonetic: "/a bjɛ̃to/", example: "À bientôt, mon ami!", exampleTranslation: "أراك قريباً يا صديقي!" },
          { word: "Je ne comprends pas", translation: "لا أفهم", phonetic: "/ʒə nə kɔ̃pʁɑ̃ pa/", example: "Je ne comprends pas ce mot.", exampleTranslation: "لا أفهم هذه الكلمة." },
          { word: "Répétez, s'il vous plaît", translation: "كرر من فضلك", phonetic: "/ʁepete sil vu plɛ/", example: "Répétez, s'il vous plaît!", exampleTranslation: "كرر من فضلك!" },
          { word: "Je t'aime", translation: "أحبك", phonetic: "/ʒə tɛm/", example: "Je t'aime, maman!", exampleTranslation: "أحبك يا أمي!" }
        ],
        grammar: [
          {
            title: "الفعل Être (أكون)",
            explanation: "الفعل 'être' يعادل 'to be' الإنجليزية. تصريفه: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont",
            examples: ["Je suis étudiant. (أنا طالب)", "Elle est médecin. (هي طبيبة)", "Nous sommes amis. (نحن أصدقاء)"]
          },
          {
            title: "المذكر والمؤنث",
            explanation: "في الفرنسية كل اسم له جنس: مذكر (masculin) أو مؤنث (féminin). المذكر يسبقه 'le' والمؤنث 'la'.",
            examples: ["le livre (الكتاب - مذكر)", "la maison (البيت - مؤنث)", "le garçon (الولد)", "la fille (البنت)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Bonjour'؟", options: ["وداعاً", "مرحبا", "شكراً", "آسف"], answer: "مرحبا", explanation: "'Bonjour' تعني مرحبا أو صباح الخير بالفرنسية." },
          { type: "fill-blank", question: "أكمل: ___ beaucoup! (شكراً جزيلاً)", answer: "Merci", explanation: "'Merci' تعني شكراً بالفرنسية." },
          { type: "multiple-choice", question: "كيف تقول 'وداعاً' بالفرنسية؟", options: ["Bonjour", "Merci", "Au revoir", "Oui"], answer: "Au revoir", explanation: "'Au revoir' تعني وداعاً بالفرنسية." },
          { type: "matching", question: "طابق التحيات الفرنسية", pairs: [["Bonjour", "مرحبا"], ["Merci", "شكراً"], ["Oui", "نعم"], ["Non", "لا"]], answer: ["Bonjour-مرحبا", "Merci-شكراً", "Oui-نعم", "Non-لا"], explanation: "التحيات الأساسية بالفرنسية." },
          { type: "fill-blank", question: "Je ___ étudiant. (أنا طالب)", answer: "suis", explanation: "مع 'je' نستخدم 'suis' من الفعل être." },
          { type: "multiple-choice", question: "ما معنى 'Enchanté'؟", options: ["وداعاً", "آسف", "سعيد بلقائك", "من فضلك"], answer: "سعيد بلقائك", explanation: "'Enchanté' تعني سعيد بلقائك." }
        ]
      },
      {
        id: "fr-lesson-2",
        title: "الأرقام والألوان بالفرنسية",
        description: "تعلم الأرقام والألوان الأساسية بالفرنسية",
        vocabulary: [
          { word: "Un / Une", translation: "واحد / واحدة", phonetic: "/œ̃ / yn/", example: "J'ai un chat.", exampleTranslation: "لدي قطة واحدة." },
          { word: "Deux", translation: "اثنان", phonetic: "/dø/", example: "Elle a deux frères.", exampleTranslation: "لديها أخوان." },
          { word: "Trois", translation: "ثلاثة", phonetic: "/tʁwa/", example: "Il y a trois livres.", exampleTranslation: "هناك ثلاثة كتب." },
          { word: "Quatre", translation: "أربعة", phonetic: "/katʁ/", example: "Je vois quatre oiseaux.", exampleTranslation: "أرى أربعة طيور." },
          { word: "Cinq", translation: "خمسة", phonetic: "/sɛ̃k/", example: "Cinq étudiants sont là.", exampleTranslation: "خمسة طلاب هنا." },
          { word: "Dix", translation: "عشرة", phonetic: "/dis/", example: "J'ai dix doigts.", exampleTranslation: "لدي عشرة أصابع." },
          { word: "Rouge", translation: "أحمر", phonetic: "/ʁuʒ/", example: "La pomme est rouge.", exampleTranslation: "التفاحة حمراء." },
          { word: "Bleu(e)", translation: "أزرق", phonetic: "/blø/", example: "Le ciel est bleu.", exampleTranslation: "السماء زرقاء." },
          { word: "Vert(e)", translation: "أخضر", phonetic: "/vɛʁ/", example: "L'herbe est verte.", exampleTranslation: "العشب أخضر." },
          { word: "Jaune", translation: "أصفر", phonetic: "/ʒon/", example: "Le soleil est jaune.", exampleTranslation: "الشمس صفراء." },
          { word: "Blanc / Blanche", translation: "أبيض", phonetic: "/blɑ̃/", example: "La neige est blanche.", exampleTranslation: "الثلج أبيض." },
          { word: "Noir(e)", translation: "أسود", phonetic: "/nwaʁ/", example: "La nuit est noire.", exampleTranslation: "الليل أسود." },
          { word: "Grand(e)", translation: "كبير", phonetic: "/ɡʁɑ̃/", example: "C'est une grande maison.", exampleTranslation: "هذا بيت كبير." },
          { word: "Petit(e)", translation: "صغير", phonetic: "/pəti/", example: "Elle a un petit chien.", exampleTranslation: "لديها كلب صغير." },
          { word: "Chaud(e)", translation: "حار", phonetic: "/ʃo/", example: "Le café est chaud.", exampleTranslation: "القهوة حارة." },
          { word: "Froid(e)", translation: "بارد", phonetic: "/fʁwa/", example: "L'eau est froide.", exampleTranslation: "الماء بارد." },
          { word: "Heureux / Heureuse", translation: "سعيد", phonetic: "/øʁø/", example: "Je suis très heureux.", exampleTranslation: "أنا سعيد جداً." },
          { word: "Triste", translation: "حزين", phonetic: "/tʁist/", example: "Pourquoi es-tu triste?", exampleTranslation: "لماذا أنت حزين؟" },
          { word: "Beau / Belle", translation: "جميل", phonetic: "/bo / bɛl/", example: "Quelle belle journée!", exampleTranslation: "يا له من يوم جميل!" },
          { word: "Bon(ne)", translation: "جيد", phonetic: "/bɔ̃/", example: "C'est une bonne idée.", exampleTranslation: "هذه فكرة جيدة." }
        ],
        grammar: [
          {
            title: "تطابق الصفة مع الاسم",
            explanation: "في الفرنسية، الصفة تتطابق مع الاسم في الجنس والعدد. المؤنث يضاف له 'e' والجمع يضاف له 's'.",
            examples: ["un grand garçon (ولد كبير)", "une grande fille (بنت كبيرة)", "des grands garçons (أولاد كبار)"]
          },
          {
            title: "أداة التعريف والتنكير",
            explanation: "المعرفة: le (مذكر), la (مؤنث), les (جمع). النكرة: un (مذكر), une (مؤنث), des (جمع).",
            examples: ["le chat (القطة)", "une maison (بيت)", "les enfants (الأطفال)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Rouge'؟", options: ["أزرق", "أخضر", "أحمر", "أصفر"], answer: "أحمر", explanation: "'Rouge' تعني اللون الأحمر بالفرنسية." },
          { type: "fill-blank", question: "Le ciel est ___. (السماء زرقاء)", answer: "bleu", explanation: "'Bleu' تعني أزرق بالفرنسية." },
          { type: "multiple-choice", question: "كيف تقول 'ثلاثة' بالفرنسية؟", options: ["Deux", "Quatre", "Trois", "Cinq"], answer: "Trois", explanation: "'Trois' تعني ثلاثة بالفرنسية." },
          { type: "matching", question: "طابق الأرقام الفرنسية", pairs: [["Un", "واحد"], ["Deux", "اثنان"], ["Trois", "ثلاثة"], ["Quatre", "أربعة"]], answer: ["Un-واحد", "Deux-اثنان", "Trois-ثلاثة", "Quatre-أربعة"], explanation: "الأرقام الأساسية بالفرنسية." },
          { type: "fill-blank", question: "Je suis très ___. (أنا سعيد جداً)", answer: "heureux", explanation: "'Heureux' تعني سعيد بالفرنسية." },
          { type: "multiple-choice", question: "ما معنى 'Petit'؟", options: ["كبير", "صغير", "جميل", "حزين"], answer: "صغير", explanation: "'Petit' تعني صغير بالفرنسية." }
        ]
      },
      {
        id: "fr-lesson-3",
        title: "الأسرة والمنزل بالفرنسية",
        description: "تعلم مفردات الأسرة وأجزاء المنزل بالفرنسية",
        vocabulary: [
          { word: "La mère", translation: "الأم", phonetic: "/la mɛʁ/", example: "Ma mère est gentille.", exampleTranslation: "أمي طيبة." },
          { word: "Le père", translation: "الأب", phonetic: "/lə pɛʁ/", example: "Mon père est médecin.", exampleTranslation: "أبي طبيب." },
          { word: "Le frère", translation: "الأخ", phonetic: "/lə fʁɛʁ/", example: "J'ai un frère.", exampleTranslation: "لدي أخ." },
          { word: "La sœur", translation: "الأخت", phonetic: "/la sœʁ/", example: "Ma sœur est intelligente.", exampleTranslation: "أختي ذكية." },
          { word: "La famille", translation: "العائلة", phonetic: "/la famij/", example: "J'aime ma famille.", exampleTranslation: "أحب عائلتي." },
          { word: "La maison", translation: "المنزل", phonetic: "/la mɛzɔ̃/", example: "Nous habitons une grande maison.", exampleTranslation: "نعيش في منزل كبير." },
          { word: "La chambre", translation: "الغرفة", phonetic: "/la ʃɑ̃bʁ/", example: "Ma chambre est propre.", exampleTranslation: "غرفتي نظيفة." },
          { word: "La cuisine", translation: "المطبخ", phonetic: "/la kɥizin/", example: "Maman est dans la cuisine.", exampleTranslation: "أمي في المطبخ." },
          { word: "La salle de bain", translation: "الحمام", phonetic: "/la sal də bɛ̃/", example: "La salle de bain est propre.", exampleTranslation: "الحمام نظيف." },
          { word: "Le jardin", translation: "الحديقة", phonetic: "/lə ʒaʁdɛ̃/", example: "Nous avons un beau jardin.", exampleTranslation: "لدينا حديقة جميلة." },
          { word: "La porte", translation: "الباب", phonetic: "/la pɔʁt/", example: "Fermez la porte, s'il vous plaît.", exampleTranslation: "أغلق الباب من فضلك." },
          { word: "La fenêtre", translation: "النافذة", phonetic: "/la fənɛtʁ/", example: "Ouvrez la fenêtre.", exampleTranslation: "افتح النافذة." },
          { word: "La table", translation: "الطاولة", phonetic: "/la tabl/", example: "Le livre est sur la table.", exampleTranslation: "الكتاب على الطاولة." },
          { word: "La chaise", translation: "الكرسي", phonetic: "/la ʃɛz/", example: "Asseyez-vous sur la chaise.", exampleTranslation: "اجلس على الكرسي." },
          { word: "Le lit", translation: "السرير", phonetic: "/lə li/", example: "Le lit est confortable.", exampleTranslation: "السرير مريح." },
          { word: "Le grand-père", translation: "الجد", phonetic: "/lə ɡʁɑ̃pɛʁ/", example: "Mon grand-père est vieux.", exampleTranslation: "جدي كبير في السن." },
          { word: "La grand-mère", translation: "الجدة", phonetic: "/la ɡʁɑ̃mɛʁ/", example: "Ma grand-mère cuisine bien.", exampleTranslation: "جدتي تطبخ جيداً." },
          { word: "L'ami / L'amie", translation: "الصديق / الصديقة", phonetic: "/lami/", example: "Il est mon meilleur ami.", exampleTranslation: "هو أفضل أصدقائي." },
          { word: "Le voisin", translation: "الجار", phonetic: "/lə vwazɛ̃/", example: "Notre voisin est sympa.", exampleTranslation: "جارنا ودود." },
          { word: "Le salon", translation: "غرفة المعيشة", phonetic: "/lə salɔ̃/", example: "Nous regardons la télé au salon.", exampleTranslation: "نشاهد التلفاز في غرفة المعيشة." }
        ],
        grammar: [
          {
            title: "أدوات الملكية",
            explanation: "للتعبير عن الملكية: mon/ma/mes (لي), ton/ta/tes (لك), son/sa/ses (له/لها), notre/nos (لنا), votre/vos (لكم), leur/leurs (لهم)",
            examples: ["mon livre (كتابي)", "ma maison (بيتي)", "son père (أبوه/أبوها)", "notre famille (عائلتنا)"]
          },
          {
            title: "حروف الجر",
            explanation: "حروف الجر الشائعة: dans (في), sur (على), sous (تحت), à côté de (بجانب), devant (أمام), derrière (خلف)",
            examples: ["Le chat est sur la table.", "Le livre est dans le sac.", "La balle est sous la chaise."]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'La mère'؟", options: ["الأب", "الأم", "الأخت", "الجدة"], answer: "الأم", explanation: "'La mère' تعني الأم بالفرنسية." },
          { type: "fill-blank", question: "J'aime ___ famille. (أحب عائلتي)", answer: "ma", explanation: "نستخدم 'ma' مع الأسماء المؤنثة للتعبير عن الملكية." },
          { type: "multiple-choice", question: "كيف تقول 'المطبخ' بالفرنسية؟", options: ["La chambre", "La cuisine", "Le salon", "Le jardin"], answer: "La cuisine", explanation: "'La cuisine' تعني المطبخ بالفرنسية." },
          { type: "matching", question: "طابق أفراد الأسرة بالفرنسية", pairs: [["La mère", "الأم"], ["Le père", "الأب"], ["Le frère", "الأخ"], ["La sœur", "الأخت"]], answer: ["La mère-الأم", "Le père-الأب", "Le frère-الأخ", "La sœur-الأخت"], explanation: "أفراد الأسرة بالفرنسية." },
          { type: "fill-blank", question: "Le livre est ___ la table. (الكتاب على الطاولة)", answer: "sur", explanation: "'sur' تعني 'على' بالفرنسية." },
          { type: "multiple-choice", question: "ما معنى 'Le jardin'؟", options: ["الغرفة", "المطبخ", "الحديقة", "الحمام"], answer: "الحديقة", explanation: "'Le jardin' تعني الحديقة بالفرنسية." }
        ]
      },
      {
        id: "fr-lesson-4",
        title: "الطعام والمطعم بالفرنسية",
        description: "تعلم مفردات الطعام وكيفية الطلب في المطعم",
        vocabulary: [
          { word: "L'eau", translation: "ماء", phonetic: "/lo/", example: "Je bois de l'eau.", exampleTranslation: "أشرب الماء." },
          { word: "Le pain", translation: "خبز", phonetic: "/lə pɛ̃/", example: "Je mange du pain.", exampleTranslation: "آكل الخبز." },
          { word: "Le riz", translation: "أرز", phonetic: "/lə ʁi/", example: "Le riz est mon plat préféré.", exampleTranslation: "الأرز هو طبقي المفضل." },
          { word: "Le poulet", translation: "دجاج", phonetic: "/lə pulɛ/", example: "J'aime le poulet grillé.", exampleTranslation: "أحب الدجاج المشوي." },
          { word: "Le poisson", translation: "سمك", phonetic: "/lə pwasɔ̃/", example: "Nous mangeons du poisson.", exampleTranslation: "نأكل السمك." },
          { word: "Les légumes", translation: "خضروات", phonetic: "/le leɡym/", example: "Mange tes légumes!", exampleTranslation: "كل خضرواتك!" },
          { word: "Les fruits", translation: "فاكهة", phonetic: "/le fʁɥi/", example: "Je mange des fruits.", exampleTranslation: "آكل الفاكهة." },
          { word: "Le lait", translation: "حليب", phonetic: "/lə lɛ/", example: "Les enfants boivent du lait.", exampleTranslation: "الأطفال يشربون الحليب." },
          { word: "Le café", translation: "قهوة", phonetic: "/lə kafe/", example: "Un café, s'il vous plaît.", exampleTranslation: "قهوة من فضلك." },
          { word: "Le thé", translation: "شاي", phonetic: "/lə te/", example: "Voulez-vous du thé?", exampleTranslation: "هل تريد شاياً؟" },
          { word: "Le jus", translation: "عصير", phonetic: "/lə ʒy/", example: "Le jus d'orange est délicieux.", exampleTranslation: "عصير البرتقال لذيذ." },
          { word: "L'œuf", translation: "بيضة", phonetic: "/lœf/", example: "Je mange deux œufs.", exampleTranslation: "آكل بيضتين." },
          { word: "Le fromage", translation: "جبن", phonetic: "/lə fʁɔmaʒ/", example: "J'adore le fromage.", exampleTranslation: "أعشق الجبن." },
          { word: "Le sucre", translation: "سكر", phonetic: "/lə sykʁ/", example: "Du sucre dans ton café?", exampleTranslation: "سكر في قهوتك؟" },
          { word: "Le sel", translation: "ملح", phonetic: "/lə sɛl/", example: "Ne mets pas trop de sel.", exampleTranslation: "لا تضف ملحاً كثيراً." },
          { word: "Délicieux", translation: "لذيذ", phonetic: "/delisjø/", example: "C'est délicieux!", exampleTranslation: "هذا لذيذ!" },
          { word: "J'ai faim", translation: "أنا جائع", phonetic: "/ʒe fɛ̃/", example: "J'ai très faim.", exampleTranslation: "أنا جائع جداً." },
          { word: "J'ai soif", translation: "أنا عطشان", phonetic: "/ʒe swaf/", example: "J'ai soif, de l'eau s'il vous plaît.", exampleTranslation: "أنا عطشان، ماء من فضلك." },
          { word: "Le restaurant", translation: "مطعم", phonetic: "/lə ʁɛstoʁɑ̃/", example: "Allons au restaurant.", exampleTranslation: "لنذهب إلى المطعم." },
          { word: "La carte", translation: "قائمة الطعام", phonetic: "/la kaʁt/", example: "La carte, s'il vous plaît.", exampleTranslation: "القائمة من فضلك." }
        ],
        grammar: [
          {
            title: "الفعل Manger و Boire",
            explanation: "manger (يأكل): je mange, tu manges, il mange, nous mangeons. boire (يشرب): je bois, tu bois, il boit, nous buvons",
            examples: ["Je mange une pomme. (آكل تفاحة)", "Elle boit du café. (هي تشرب قهوة)", "Nous mangeons ensemble. (نأكل معاً)"]
          },
          {
            title: "أدوات التبعيض du / de la / des",
            explanation: "للتعبير عن كمية غير محددة نستخدم: du (مذكر), de la (مؤنث), des (جمع)",
            examples: ["Je mange du pain. (آكل خبزاً)", "Elle boit de la limonade. (هي تشرب ليموناضة)", "Nous mangeons des fruits. (نأكل فاكهة)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Délicieux'؟", options: ["مر", "لذيذ", "حار", "بارد"], answer: "لذيذ", explanation: "'Délicieux' تعني لذيذ بالفرنسية." },
          { type: "fill-blank", question: "J'ai très ___. (أنا جائع جداً)", answer: "faim", explanation: "'J'ai faim' تعني أنا جائع بالفرنسية." },
          { type: "multiple-choice", question: "كيف تطلب القائمة في مطعم فرنسي؟", options: ["Le menu!", "La carte, s'il vous plaît.", "J'ai faim!", "Au revoir!"], answer: "La carte, s'il vous plaît.", explanation: "نقول 'La carte, s'il vous plaît' لطلب القائمة." },
          { type: "matching", question: "طابق الطعام والشراب بالفرنسية", pairs: [["L'eau", "ماء"], ["Le pain", "خبز"], ["Le lait", "حليب"], ["Le café", "قهوة"]], answer: ["L'eau-ماء", "Le pain-خبز", "Le lait-حليب", "Le café-قهوة"], explanation: "مفردات الطعام والشراب بالفرنسية." },
          { type: "fill-blank", question: "Je ___ une pomme. (آكل تفاحة)", answer: "mange", explanation: "مع 'je' نستخدم 'mange' من الفعل manger." },
          { type: "multiple-choice", question: "ما معنى 'Le restaurant'؟", options: ["سوق", "مطعم", "مدرسة", "مستشفى"], answer: "مطعم", explanation: "'Le restaurant' تعني مطعم بالفرنسية." }
        ]
      },
      {
        id: "fr-lesson-5",
        title: "السفر والاتجاهات بالفرنسية",
        description: "تعلم مفردات السفر وكيفية طلب الاتجاهات",
        vocabulary: [
          { word: "L'aéroport", translation: "مطار", phonetic: "/laeʁɔpɔʁ/", example: "Nous allons à l'aéroport.", exampleTranslation: "نذهب إلى المطار." },
          { word: "Le billet", translation: "تذكرة", phonetic: "/lə bijɛ/", example: "J'ai besoin d'un billet.", exampleTranslation: "أحتاج تذكرة." },
          { word: "Le passeport", translation: "جواز سفر", phonetic: "/lə paspɔʁ/", example: "N'oublie pas ton passeport!", exampleTranslation: "لا تنسَ جواز سفرك!" },
          { word: "L'hôtel", translation: "فندق", phonetic: "/lotɛl/", example: "Nous restons à l'hôtel.", exampleTranslation: "نقيم في الفندق." },
          { word: "Le train", translation: "قطار", phonetic: "/lə tʁɛ̃/", example: "Le train est rapide.", exampleTranslation: "القطار سريع." },
          { word: "Le bus", translation: "حافلة", phonetic: "/lə bys/", example: "Je prends le bus.", exampleTranslation: "آخذ الحافلة." },
          { word: "La voiture", translation: "سيارة", phonetic: "/la vwatyʁ/", example: "Ma voiture est rouge.", exampleTranslation: "سيارتي حمراء." },
          { word: "Le taxi", translation: "تاكسي", phonetic: "/lə taksi/", example: "Prenons un taxi.", exampleTranslation: "لنأخذ تاكسي." },
          { word: "La carte", translation: "خريطة", phonetic: "/la kaʁt/", example: "J'ai besoin d'une carte.", exampleTranslation: "أحتاج خريطة." },
          { word: "La rue", translation: "شارع", phonetic: "/la ʁy/", example: "Tournez à gauche dans cette rue.", exampleTranslation: "انعطف يساراً في هذا الشارع." },
          { word: "À gauche", translation: "يساراً", phonetic: "/a ɡoʃ/", example: "Tournez à gauche.", exampleTranslation: "انعطف يساراً." },
          { word: "À droite", translation: "يميناً", phonetic: "/a dʁwat/", example: "L'hôtel est à droite.", exampleTranslation: "الفندق على اليمين." },
          { word: "Tout droit", translation: "للأمام مباشرة", phonetic: "/tu dʁwa/", example: "Allez tout droit.", exampleTranslation: "اذهب للأمام مباشرة." },
          { word: "Près", translation: "قريب", phonetic: "/pʁɛ/", example: "La gare est près d'ici.", exampleTranslation: "المحطة قريبة من هنا." },
          { word: "Loin", translation: "بعيد", phonetic: "/lwɛ̃/", example: "Est-ce loin d'ici?", exampleTranslation: "هل هو بعيد من هنا؟" },
          { word: "Les bagages", translation: "أمتعة", phonetic: "/le baɡaʒ/", example: "Mes bagages sont lourds.", exampleTranslation: "أمتعتي ثقيلة." },
          { word: "Le vol", translation: "رحلة جوية", phonetic: "/lə vɔl/", example: "Mon vol est à 8h.", exampleTranslation: "رحلتي في الساعة 8." },
          { word: "La réservation", translation: "حجز", phonetic: "/la ʁezɛʁvasjɔ̃/", example: "J'ai une réservation.", exampleTranslation: "لدي حجز." },
          { word: "Où est", translation: "أين", phonetic: "/u ɛ/", example: "Où est la gare?", exampleTranslation: "أين المحطة؟" },
          { word: "Combien ça coûte?", translation: "كم الثمن؟", phonetic: "/kɔ̃bjɛ̃ sa kut/", example: "Combien ça coûte ce billet?", exampleTranslation: "كم ثمن هذه التذكرة؟" }
        ],
        grammar: [
          {
            title: "الفعل Aller (يذهب)",
            explanation: "الفعل 'aller' شاذ: je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont. يُستخدم أيضاً للمستقبل القريب: aller + infinitif",
            examples: ["Je vais à Paris. (أذهب إلى باريس)", "Nous allons au restaurant. (نذهب إلى المطعم)", "Je vais manger. (سآكل - مستقبل قريب)"]
          },
          {
            title: "طلب الاتجاهات",
            explanation: "للسؤال عن الاتجاهات: Où est...? (أين...?), Pour aller à...? (كيف أذهب إلى...?). للإجابة: Tournez à gauche/droite, Allez tout droit",
            examples: ["Où est la gare? (أين المحطة؟)", "Pour aller à l'hôtel? (كيف أذهب إلى الفندق؟)", "Tournez à droite. (انعطف يميناً)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Le passeport'؟", options: ["تذكرة", "جواز سفر", "خريطة", "فندق"], answer: "جواز سفر", explanation: "'Le passeport' تعني جواز سفر بالفرنسية." },
          { type: "fill-blank", question: "___ est la gare? (أين المحطة؟)", answer: "Où", explanation: "نستخدم 'Où' للسؤال عن المكان بالفرنسية." },
          { type: "multiple-choice", question: "كيف تقول 'انعطف يساراً' بالفرنسية؟", options: ["Allez tout droit", "Tournez à droite", "Tournez à gauche", "Revenez en arrière"], answer: "Tournez à gauche", explanation: "'À gauche' تعني يساراً بالفرنسية." },
          { type: "matching", question: "طابق مفردات السفر بالفرنسية", pairs: [["L'aéroport", "مطار"], ["L'hôtel", "فندق"], ["Le train", "قطار"], ["Le billet", "تذكرة"]], answer: ["L'aéroport-مطار", "L'hôtel-فندق", "Le train-قطار", "Le billet-تذكرة"], explanation: "مفردات السفر بالفرنسية." },
          { type: "fill-blank", question: "Mes bagages sont ___. (أمتعتي ثقيلة)", answer: "lourds", explanation: "'Lourds' تعني ثقيلة بالفرنسية." },
          { type: "multiple-choice", question: "ما معنى 'Près'؟", options: ["بعيد", "قريب", "كبير", "صغير"], answer: "قريب", explanation: "'Près' تعني قريب بالفرنسية." }
        ]
      },
      {
        id: "fr-lesson-6",
        title: "الأيام والوقت بالفرنسية",
        description: "تعلم أيام الأسبوع والتعبير عن الوقت",
        vocabulary: [
          { word: "Lundi", translation: "الاثنين", phonetic: "/lœ̃di/", example: "L'école commence lundi.", exampleTranslation: "تبدأ المدرسة يوم الاثنين." },
          { word: "Mardi", translation: "الثلاثاء", phonetic: "/maʁdi/", example: "J'ai une réunion mardi.", exampleTranslation: "لدي اجتماع يوم الثلاثاء." },
          { word: "Mercredi", translation: "الأربعاء", phonetic: "/mɛʁkʁədi/", example: "Mercredi est le milieu de la semaine.", exampleTranslation: "الأربعاء منتصف الأسبوع." },
          { word: "Jeudi", translation: "الخميس", phonetic: "/ʒødi/", example: "Nous jouons au foot jeudi.", exampleTranslation: "نلعب كرة القدم يوم الخميس." },
          { word: "Vendredi", translation: "الجمعة", phonetic: "/vɑ̃dʁədi/", example: "Vendredi c'est le week-end.", exampleTranslation: "الجمعة هي عطلة نهاية الأسبوع." },
          { word: "Samedi", translation: "السبت", phonetic: "/samdi/", example: "Je me repose samedi.", exampleTranslation: "أستريح يوم السبت." },
          { word: "Dimanche", translation: "الأحد", phonetic: "/dimɑ̃ʃ/", example: "Dimanche est un jour de repos.", exampleTranslation: "الأحد يوم راحة." },
          { word: "Le matin", translation: "الصباح", phonetic: "/lə matɛ̃/", example: "Je me lève tôt le matin.", exampleTranslation: "أستيقظ مبكراً في الصباح." },
          { word: "L'après-midi", translation: "بعد الظهر", phonetic: "/lapʁɛmidi/", example: "J'étudie l'après-midi.", exampleTranslation: "أدرس بعد الظهر." },
          { word: "Le soir", translation: "المساء", phonetic: "/lə swaʁ/", example: "Nous regardons la télé le soir.", exampleTranslation: "نشاهد التلفاز في المساء." },
          { word: "La nuit", translation: "الليل", phonetic: "/la nɥi/", example: "Je dors la nuit.", exampleTranslation: "أنام في الليل." },
          { word: "Aujourd'hui", translation: "اليوم", phonetic: "/oʒuʁdɥi/", example: "Quel jour est-on aujourd'hui?", exampleTranslation: "ما هو اليوم؟" },
          { word: "Demain", translation: "غداً", phonetic: "/dəmɛ̃/", example: "À demain!", exampleTranslation: "أراك غداً!" },
          { word: "Hier", translation: "أمس", phonetic: "/jɛʁ/", example: "J'étais malade hier.", exampleTranslation: "كنت مريضاً أمس." },
          { word: "La semaine", translation: "الأسبوع", phonetic: "/la səmɛn/", example: "Il y a 7 jours dans une semaine.", exampleTranslation: "هناك 7 أيام في الأسبوع." },
          { word: "Le mois", translation: "الشهر", phonetic: "/lə mwa/", example: "Janvier est le premier mois.", exampleTranslation: "يناير هو الشهر الأول." },
          { word: "L'année", translation: "السنة", phonetic: "/lane/", example: "Bonne année!", exampleTranslation: "سنة جديدة سعيدة!" },
          { word: "L'heure", translation: "الساعة", phonetic: "/lœʁ/", example: "Le cours dure une heure.", exampleTranslation: "الحصة مدتها ساعة." },
          { word: "La minute", translation: "الدقيقة", phonetic: "/la minyt/", example: "Attends cinq minutes.", exampleTranslation: "انتظر خمس دقائق." },
          { word: "Quelle heure est-il?", translation: "كم الساعة؟", phonetic: "/kɛl œʁ ɛtil/", example: "Excusez-moi, quelle heure est-il?", exampleTranslation: "عفواً، كم الساعة؟" }
        ],
        grammar: [
          {
            title: "الماضي المركب (Passé Composé)",
            explanation: "للتحدث عن الماضي نستخدم: avoir/être + participe passé. مثال: j'ai mangé (أكلت), je suis allé (ذهبت)",
            examples: ["J'ai mangé une pizza. (أكلت بيتزا)", "Elle est allée au cinéma. (ذهبت إلى السينما)", "Nous avons étudié. (درسنا)"]
          },
          {
            title: "التعبير عن الوقت",
            explanation: "للسؤال: Quelle heure est-il? للإجابة: Il est + الوقت. مثال: Il est trois heures (الساعة 3), Il est midi (الظهر)",
            examples: ["Il est huit heures. (الساعة 8)", "Il est trois heures et demie. (الساعة 3 ونصف)", "Il est midi. (الظهر)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Demain'؟", options: ["أمس", "اليوم", "غداً", "الأسبوع"], answer: "غداً", explanation: "'Demain' تعني غداً بالفرنسية." },
          { type: "fill-blank", question: "Quelle ___ est-il? (كم الساعة؟)", answer: "heure", explanation: "نستخدم 'Quelle heure est-il?' للسؤال عن الوقت." },
          { type: "multiple-choice", question: "ما هو يوم الجمعة بالفرنسية؟", options: ["Lundi", "Mercredi", "Vendredi", "Dimanche"], answer: "Vendredi", explanation: "'Vendredi' هو يوم الجمعة بالفرنسية." },
          { type: "matching", question: "طابق أيام الأسبوع بالفرنسية", pairs: [["Lundi", "الاثنين"], ["Vendredi", "الجمعة"], ["Samedi", "السبت"], ["Dimanche", "الأحد"]], answer: ["Lundi-الاثنين", "Vendredi-الجمعة", "Samedi-السبت", "Dimanche-الأحد"], explanation: "أيام الأسبوع بالفرنسية." },
          { type: "fill-blank", question: "J'étais malade ___. (كنت مريضاً أمس)", answer: "hier", explanation: "'Hier' تعني أمس بالفرنسية." },
          { type: "multiple-choice", question: "ما معنى 'Le matin'؟", options: ["مساء", "ليل", "صباح", "ظهر"], answer: "صباح", explanation: "'Le matin' تعني الصباح بالفرنسية." }
        ]
      }
    ]
  },

  // ==================== SPANISH ====================
  {
    id: "es",
    name: "الإسبانية",
    nativeName: "Español",
    flag: "🇪🇸",
    difficulty: "intermediate",
    color: "#F59E0B",
    gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
    description: "تعلم الإسبانية لغة أكثر من 500 مليون شخص",
    lessons: [
      {
        id: "es-lesson-1",
        title: "التحيات الإسبانية",
        description: "تعلم كيفية التحية والتعريف بنفسك بالإسبانية",
        vocabulary: [
          { word: "Hola", translation: "مرحبا", phonetic: "/ˈola/", example: "¡Hola, cómo estás?", exampleTranslation: "مرحبا، كيف حالك؟" },
          { word: "Buenos días", translation: "صباح الخير", phonetic: "/ˈbwenos ˈdias/", example: "¡Buenos días, señor!", exampleTranslation: "صباح الخير يا سيدي!" },
          { word: "Buenas noches", translation: "مساء الخير / تصبح على خير", phonetic: "/ˈbwenas ˈnotʃes/", example: "Buenas noches, hasta mañana.", exampleTranslation: "تصبح على خير، أراك غداً." },
          { word: "Adiós", translation: "وداعاً", phonetic: "/aˈðjos/", example: "¡Adiós, hasta luego!", exampleTranslation: "وداعاً، أراك لاحقاً!" },
          { word: "Gracias", translation: "شكراً", phonetic: "/ˈɡɾaθjas/", example: "¡Muchas gracias!", exampleTranslation: "شكراً جزيلاً!" },
          { word: "Por favor", translation: "من فضلك", phonetic: "/poɾ faˈβoɾ/", example: "Un café, por favor.", exampleTranslation: "قهوة من فضلك." },
          { word: "Perdón", translation: "عفواً / آسف", phonetic: "/peɾˈðon/", example: "Perdón, no entiendo.", exampleTranslation: "آسف، لا أفهم." },
          { word: "Me llamo", translation: "اسمي", phonetic: "/me ˈʎamo/", example: "Me llamo Carlos.", exampleTranslation: "اسمي كارلوس." },
          { word: "¿Cómo te llamas?", translation: "ما اسمك؟", phonetic: "/ˈkomo te ˈʎamas/", example: "¿Cómo te llamas?", exampleTranslation: "ما اسمك؟" },
          { word: "Mucho gusto", translation: "سعيد بلقائك", phonetic: "/ˈmutʃo ˈɡusto/", example: "¡Mucho gusto en conocerte!", exampleTranslation: "سعيد بلقائك!" },
          { word: "Sí", translation: "نعم", phonetic: "/si/", example: "Sí, entiendo.", exampleTranslation: "نعم، أفهم." },
          { word: "No", translation: "لا", phonetic: "/no/", example: "No, gracias.", exampleTranslation: "لا، شكراً." },
          { word: "¿Cómo estás?", translation: "كيف حالك؟", phonetic: "/ˈkomo esˈtas/", example: "¿Cómo estás hoy?", exampleTranslation: "كيف حالك اليوم؟" },
          { word: "Estoy bien", translation: "أنا بخير", phonetic: "/esˈtoj ˈbjen/", example: "Estoy bien, gracias.", exampleTranslation: "أنا بخير، شكراً." },
          { word: "Bienvenido", translation: "أهلاً وسهلاً", phonetic: "/bjenbeˈniðo/", example: "¡Bienvenido a España!", exampleTranslation: "أهلاً وسهلاً في إسبانيا!" },
          { word: "Hasta luego", translation: "أراك لاحقاً", phonetic: "/ˈasta ˈlweɣo/", example: "¡Hasta luego, amigo!", exampleTranslation: "أراك لاحقاً يا صديقي!" },
          { word: "No entiendo", translation: "لا أفهم", phonetic: "/no enˈtjendo/", example: "No entiendo esta palabra.", exampleTranslation: "لا أفهم هذه الكلمة." },
          { word: "¿Puede repetir?", translation: "هل يمكنك التكرار؟", phonetic: "/ˈpweðe repeˈtiɾ/", example: "¿Puede repetir, por favor?", exampleTranslation: "هل يمكنك التكرار من فضلك؟" },
          { word: "Hable despacio", translation: "تكلم ببطء", phonetic: "/ˈable desˈpaθjo/", example: "Hable despacio, por favor.", exampleTranslation: "تكلم ببطء من فضلك." },
          { word: "Te quiero", translation: "أحبك", phonetic: "/te ˈkjeɾo/", example: "¡Te quiero, mamá!", exampleTranslation: "أحبك يا أمي!" }
        ],
        grammar: [
          {
            title: "الفعل Ser و Estar (أكون)",
            explanation: "الإسبانية لها فعلان يعادلان 'to be': ser للصفات الدائمة، estar للحالات المؤقتة.",
            examples: ["Soy estudiante. (أنا طالب - دائم)", "Estoy cansado. (أنا متعب - مؤقت)", "Ella es médica. (هي طبيبة)", "Estamos en casa. (نحن في البيت)"]
          },
          {
            title: "الضمائر الشخصية",
            explanation: "الضمائر: yo (أنا), tú (أنت), él/ella (هو/هي), nosotros (نحن), vosotros (أنتم), ellos/ellas (هم/هن)",
            examples: ["Yo soy Ahmed.", "Tú eres mi amigo.", "Él es médico.", "Nosotros somos estudiantes."]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Hola'؟", options: ["وداعاً", "مرحبا", "شكراً", "آسف"], answer: "مرحبا", explanation: "'Hola' تعني مرحبا بالإسبانية." },
          { type: "fill-blank", question: "¡Muchas ___! (شكراً جزيلاً)", answer: "gracias", explanation: "'Gracias' تعني شكراً بالإسبانية." },
          { type: "multiple-choice", question: "كيف تقول 'وداعاً' بالإسبانية؟", options: ["Hola", "Gracias", "Adiós", "Sí"], answer: "Adiós", explanation: "'Adiós' تعني وداعاً بالإسبانية." },
          { type: "matching", question: "طابق التحيات الإسبانية", pairs: [["Hola", "مرحبا"], ["Gracias", "شكراً"], ["Sí", "نعم"], ["No", "لا"]], answer: ["Hola-مرحبا", "Gracias-شكراً", "Sí-نعم", "No-لا"], explanation: "التحيات الأساسية بالإسبانية." },
          { type: "fill-blank", question: "Estoy ___, gracias. (أنا بخير)", answer: "bien", explanation: "'Bien' تعني بخير بالإسبانية." },
          { type: "multiple-choice", question: "ما معنى 'Mucho gusto'؟", options: ["وداعاً", "آسف", "سعيد بلقائك", "من فضلك"], answer: "سعيد بلقائك", explanation: "'Mucho gusto' تعني سعيد بلقائك بالإسبانية." }
        ]
      },
      {
        id: "es-lesson-2",
        title: "الأرقام والألوان بالإسبانية",
        description: "تعلم الأرقام والألوان الأساسية بالإسبانية",
        vocabulary: [
          { word: "Uno / Una", translation: "واحد", phonetic: "/ˈuno/", example: "Tengo un gato.", exampleTranslation: "لدي قطة واحدة." },
          { word: "Dos", translation: "اثنان", phonetic: "/dos/", example: "Ella tiene dos hermanos.", exampleTranslation: "لديها أخوان." },
          { word: "Tres", translation: "ثلاثة", phonetic: "/tɾes/", example: "Hay tres libros.", exampleTranslation: "هناك ثلاثة كتب." },
          { word: "Cuatro", translation: "أربعة", phonetic: "/ˈkwatɾo/", example: "Veo cuatro pájaros.", exampleTranslation: "أرى أربعة طيور." },
          { word: "Cinco", translation: "خمسة", phonetic: "/ˈθiŋko/", example: "Cinco estudiantes están aquí.", exampleTranslation: "خمسة طلاب هنا." },
          { word: "Diez", translation: "عشرة", phonetic: "/ˈdjeθ/", example: "Tengo diez dedos.", exampleTranslation: "لدي عشرة أصابع." },
          { word: "Rojo", translation: "أحمر", phonetic: "/ˈroxo/", example: "La manzana es roja.", exampleTranslation: "التفاحة حمراء." },
          { word: "Azul", translation: "أزرق", phonetic: "/aˈθul/", example: "El cielo es azul.", exampleTranslation: "السماء زرقاء." },
          { word: "Verde", translation: "أخضر", phonetic: "/ˈbeɾðe/", example: "La hierba es verde.", exampleTranslation: "العشب أخضر." },
          { word: "Amarillo", translation: "أصفر", phonetic: "/amaˈɾiʎo/", example: "El sol es amarillo.", exampleTranslation: "الشمس صفراء." },
          { word: "Blanco", translation: "أبيض", phonetic: "/ˈblaŋko/", example: "La nieve es blanca.", exampleTranslation: "الثلج أبيض." },
          { word: "Negro", translation: "أسود", phonetic: "/ˈneɣɾo/", example: "La noche es negra.", exampleTranslation: "الليل أسود." },
          { word: "Grande", translation: "كبير", phonetic: "/ˈɡɾande/", example: "Es una casa grande.", exampleTranslation: "هذا بيت كبير." },
          { word: "Pequeño", translation: "صغير", phonetic: "/peˈkeɲo/", example: "Ella tiene un perro pequeño.", exampleTranslation: "لديها كلب صغير." },
          { word: "Caliente", translation: "حار", phonetic: "/kaˈljente/", example: "El café está caliente.", exampleTranslation: "القهوة حارة." },
          { word: "Frío", translation: "بارد", phonetic: "/ˈfɾio/", example: "El agua está fría.", exampleTranslation: "الماء بارد." },
          { word: "Feliz", translation: "سعيد", phonetic: "/feˈliθ/", example: "Estoy muy feliz hoy.", exampleTranslation: "أنا سعيد جداً اليوم." },
          { word: "Triste", translation: "حزين", phonetic: "/ˈtɾiste/", example: "¿Por qué estás triste?", exampleTranslation: "لماذا أنت حزين؟" },
          { word: "Hermoso / Hermosa", translation: "جميل", phonetic: "/eɾˈmoso/", example: "¡Qué día tan hermoso!", exampleTranslation: "يا له من يوم جميل!" },
          { word: "Bueno / Buena", translation: "جيد", phonetic: "/ˈbweno/", example: "Es una buena idea.", exampleTranslation: "هذه فكرة جيدة." }
        ],
        grammar: [
          {
            title: "تطابق الصفة مع الاسم",
            explanation: "في الإسبانية، الصفة تتطابق مع الاسم في الجنس والعدد. المؤنث ينتهي بـ 'a' والجمع بـ 's'.",
            examples: ["un chico alto (ولد طويل)", "una chica alta (بنت طويلة)", "unos chicos altos (أولاد طوال)"]
          },
          {
            title: "أداة التعريف",
            explanation: "المعرفة: el (مذكر مفرد), la (مؤنث مفرد), los (مذكر جمع), las (مؤنث جمع).",
            examples: ["el libro (الكتاب)", "la casa (البيت)", "los niños (الأطفال)", "las flores (الزهور)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Rojo'؟", options: ["أزرق", "أخضر", "أحمر", "أصفر"], answer: "أحمر", explanation: "'Rojo' تعني اللون الأحمر بالإسبانية." },
          { type: "fill-blank", question: "El cielo es ___. (السماء زرقاء)", answer: "azul", explanation: "'Azul' تعني أزرق بالإسبانية." },
          { type: "multiple-choice", question: "كيف تقول 'خمسة' بالإسبانية؟", options: ["Cuatro", "Seis", "Cinco", "Tres"], answer: "Cinco", explanation: "'Cinco' تعني خمسة بالإسبانية." },
          { type: "matching", question: "طابق الأرقام الإسبانية", pairs: [["Uno", "واحد"], ["Dos", "اثنان"], ["Tres", "ثلاثة"], ["Cuatro", "أربعة"]], answer: ["Uno-واحد", "Dos-اثنان", "Tres-ثلاثة", "Cuatro-أربعة"], explanation: "الأرقام الأساسية بالإسبانية." },
          { type: "fill-blank", question: "Estoy muy ___ hoy. (أنا سعيد جداً اليوم)", answer: "feliz", explanation: "'Feliz' تعني سعيد بالإسبانية." },
          { type: "multiple-choice", question: "ما معنى 'Pequeño'؟", options: ["كبير", "صغير", "جميل", "حزين"], answer: "صغير", explanation: "'Pequeño' تعني صغير بالإسبانية." }
        ]
      },
      {
        id: "es-lesson-3",
        title: "الأسرة والمنزل بالإسبانية",
        description: "تعلم مفردات الأسرة وأجزاء المنزل بالإسبانية",
        vocabulary: [
          { word: "La madre", translation: "الأم", phonetic: "/la ˈmaðɾe/", example: "Mi madre es amable.", exampleTranslation: "أمي طيبة." },
          { word: "El padre", translation: "الأب", phonetic: "/el ˈpaðɾe/", example: "Mi padre es médico.", exampleTranslation: "أبي طبيب." },
          { word: "El hermano", translation: "الأخ", phonetic: "/el eɾˈmano/", example: "Tengo un hermano.", exampleTranslation: "لدي أخ." },
          { word: "La hermana", translation: "الأخت", phonetic: "/la eɾˈmana/", example: "Mi hermana es inteligente.", exampleTranslation: "أختي ذكية." },
          { word: "La familia", translation: "العائلة", phonetic: "/la faˈmilja/", example: "Amo a mi familia.", exampleTranslation: "أحب عائلتي." },
          { word: "La casa", translation: "المنزل", phonetic: "/la ˈkasa/", example: "Vivimos en una casa grande.", exampleTranslation: "نعيش في منزل كبير." },
          { word: "La habitación", translation: "الغرفة", phonetic: "/la aβitaˈθjon/", example: "Mi habitación está limpia.", exampleTranslation: "غرفتي نظيفة." },
          { word: "La cocina", translation: "المطبخ", phonetic: "/la koˈθina/", example: "Mamá está en la cocina.", exampleTranslation: "أمي في المطبخ." },
          { word: "El baño", translation: "الحمام", phonetic: "/el ˈbaɲo/", example: "El baño está limpio.", exampleTranslation: "الحمام نظيف." },
          { word: "El jardín", translation: "الحديقة", phonetic: "/el xaɾˈðin/", example: "Tenemos un jardín bonito.", exampleTranslation: "لدينا حديقة جميلة." },
          { word: "La puerta", translation: "الباب", phonetic: "/la ˈpweɾta/", example: "Cierra la puerta, por favor.", exampleTranslation: "أغلق الباب من فضلك." },
          { word: "La ventana", translation: "النافذة", phonetic: "/la benˈtana/", example: "Abre la ventana.", exampleTranslation: "افتح النافذة." },
          { word: "La mesa", translation: "الطاولة", phonetic: "/la ˈmesa/", example: "El libro está sobre la mesa.", exampleTranslation: "الكتاب على الطاولة." },
          { word: "La silla", translation: "الكرسي", phonetic: "/la ˈsiʎa/", example: "Siéntate en la silla.", exampleTranslation: "اجلس على الكرسي." },
          { word: "La cama", translation: "السرير", phonetic: "/la ˈkama/", example: "La cama es cómoda.", exampleTranslation: "السرير مريح." },
          { word: "El abuelo", translation: "الجد", phonetic: "/el aˈβwelo/", example: "Mi abuelo es mayor.", exampleTranslation: "جدي كبير في السن." },
          { word: "La abuela", translation: "الجدة", phonetic: "/la aˈβwela/", example: "Mi abuela cocina bien.", exampleTranslation: "جدتي تطبخ جيداً." },
          { word: "El amigo / La amiga", translation: "الصديق / الصديقة", phonetic: "/el aˈmiɣo/", example: "Él es mi mejor amigo.", exampleTranslation: "هو أفضل أصدقائي." },
          { word: "El vecino", translation: "الجار", phonetic: "/el beˈθino/", example: "Nuestro vecino es simpático.", exampleTranslation: "جارنا ودود." },
          { word: "El salón", translation: "غرفة المعيشة", phonetic: "/el saˈlon/", example: "Vemos la tele en el salón.", exampleTranslation: "نشاهد التلفاز في غرفة المعيشة." }
        ],
        grammar: [
          {
            title: "أدوات الملكية",
            explanation: "للتعبير عن الملكية: mi/mis (لي), tu/tus (لك), su/sus (له/لها/لهم), nuestro/nuestra (لنا)",
            examples: ["mi libro (كتابي)", "tu casa (بيتك)", "su padre (أبوه)", "nuestra familia (عائلتنا)"]
          },
          {
            title: "حروف الجر",
            explanation: "حروف الجر الشائعة: en (في), sobre (على), debajo de (تحت), al lado de (بجانب), delante de (أمام)",
            examples: ["El gato está sobre la mesa.", "El libro está en la mochila.", "La pelota está debajo de la silla."]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'La madre'؟", options: ["الأب", "الأم", "الأخت", "الجدة"], answer: "الأم", explanation: "'La madre' تعني الأم بالإسبانية." },
          { type: "fill-blank", question: "Amo a ___ familia. (أحب عائلتي)", answer: "mi", explanation: "نستخدم 'mi' للتعبير عن الملكية بالإسبانية." },
          { type: "multiple-choice", question: "كيف تقول 'المطبخ' بالإسبانية؟", options: ["La habitación", "La cocina", "El salón", "El jardín"], answer: "La cocina", explanation: "'La cocina' تعني المطبخ بالإسبانية." },
          { type: "matching", question: "طابق أفراد الأسرة بالإسبانية", pairs: [["La madre", "الأم"], ["El padre", "الأب"], ["El hermano", "الأخ"], ["La hermana", "الأخت"]], answer: ["La madre-الأم", "El padre-الأب", "El hermano-الأخ", "La hermana-الأخت"], explanation: "أفراد الأسرة بالإسبانية." },
          { type: "fill-blank", question: "El libro está ___ la mesa. (الكتاب على الطاولة)", answer: "sobre", explanation: "'sobre' تعني 'على' بالإسبانية." },
          { type: "multiple-choice", question: "ما معنى 'El jardín'؟", options: ["الغرفة", "المطبخ", "الحديقة", "الحمام"], answer: "الحديقة", explanation: "'El jardín' تعني الحديقة بالإسبانية." }
        ]
      },
      {
        id: "es-lesson-4",
        title: "الطعام والمطعم بالإسبانية",
        description: "تعلم مفردات الطعام وكيفية الطلب في المطعم",
        vocabulary: [
          { word: "El agua", translation: "ماء", phonetic: "/el ˈaɣwa/", example: "Bebo agua todos los días.", exampleTranslation: "أشرب الماء كل يوم." },
          { word: "El pan", translation: "خبز", phonetic: "/el pan/", example: "Como pan en el desayuno.", exampleTranslation: "آكل الخبز على الإفطار." },
          { word: "El arroz", translation: "أرز", phonetic: "/el aˈroθ/", example: "El arroz es mi comida favorita.", exampleTranslation: "الأرز هو طعامي المفضل." },
          { word: "El pollo", translation: "دجاج", phonetic: "/el ˈpoʎo/", example: "Me encanta el pollo asado.", exampleTranslation: "أعشق الدجاج المشوي." },
          { word: "El pescado", translation: "سمك", phonetic: "/el pesˈkaðo/", example: "Comemos pescado los viernes.", exampleTranslation: "نأكل السمك يوم الجمعة." },
          { word: "Las verduras", translation: "خضروات", phonetic: "/las beɾˈðuɾas/", example: "¡Come tus verduras!", exampleTranslation: "كل خضرواتك!" },
          { word: "Las frutas", translation: "فاكهة", phonetic: "/las ˈfɾutas/", example: "Como frutas cada mañana.", exampleTranslation: "آكل الفاكهة كل صباح." },
          { word: "La leche", translation: "حليب", phonetic: "/la ˈletʃe/", example: "Los niños beben leche.", exampleTranslation: "الأطفال يشربون الحليب." },
          { word: "El café", translation: "قهوة", phonetic: "/el kaˈfe/", example: "Un café, por favor.", exampleTranslation: "قهوة من فضلك." },
          { word: "El té", translation: "شاي", phonetic: "/el te/", example: "¿Quieres té?", exampleTranslation: "هل تريد شاياً؟" },
          { word: "El jugo", translation: "عصير", phonetic: "/el ˈxuɣo/", example: "El jugo de naranja es rico.", exampleTranslation: "عصير البرتقال لذيذ." },
          { word: "El huevo", translation: "بيضة", phonetic: "/el ˈweβo/", example: "Como dos huevos.", exampleTranslation: "آكل بيضتين." },
          { word: "El queso", translation: "جبن", phonetic: "/el ˈkeso/", example: "Me encanta el queso.", exampleTranslation: "أعشق الجبن." },
          { word: "El azúcar", translation: "سكر", phonetic: "/el aˈθukaɾ/", example: "¿Azúcar en tu café?", exampleTranslation: "سكر في قهوتك؟" },
          { word: "La sal", translation: "ملح", phonetic: "/la sal/", example: "No pongas mucha sal.", exampleTranslation: "لا تضف ملحاً كثيراً." },
          { word: "Delicioso", translation: "لذيذ", phonetic: "/deliˈθjoso/", example: "¡Está delicioso!", exampleTranslation: "هذا لذيذ!" },
          { word: "Tengo hambre", translation: "أنا جائع", phonetic: "/ˈteŋɡo ˈambɾe/", example: "Tengo mucha hambre.", exampleTranslation: "أنا جائع جداً." },
          { word: "Tengo sed", translation: "أنا عطشان", phonetic: "/ˈteŋɡo seð/", example: "Tengo sed, agua por favor.", exampleTranslation: "أنا عطشان، ماء من فضلك." },
          { word: "El restaurante", translation: "مطعم", phonetic: "/el restoˈɾante/", example: "Vamos al restaurante.", exampleTranslation: "لنذهب إلى المطعم." },
          { word: "La carta", translation: "قائمة الطعام", phonetic: "/la ˈkaɾta/", example: "La carta, por favor.", exampleTranslation: "القائمة من فضلك." }
        ],
        grammar: [
          {
            title: "الفعل Comer و Beber",
            explanation: "comer (يأكل): yo como, tú comes, él come, nosotros comemos. beber (يشرب): yo bebo, tú bebes, él bebe, nosotros bebemos",
            examples: ["Yo como una manzana. (آكل تفاحة)", "Ella bebe café. (هي تشرب قهوة)", "Nosotros comemos juntos. (نأكل معاً)"]
          },
          {
            title: "التعبير عن الرغبة - Querer",
            explanation: "الفعل querer (يريد) شاذ: yo quiero, tú quieres, él quiere, nosotros queremos. يُستخدم للتعبير عن الرغبة في الطعام والشراب",
            examples: ["Quiero un café. (أريد قهوة)", "¿Quieres agua? (هل تريد ماء؟)", "Queremos comer. (نريد أن نأكل)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Delicioso'؟", options: ["مر", "لذيذ", "حار", "بارد"], answer: "لذيذ", explanation: "'Delicioso' تعني لذيذ بالإسبانية." },
          { type: "fill-blank", question: "Tengo mucha ___. (أنا جائع جداً)", answer: "hambre", explanation: "'Tengo hambre' تعني أنا جائع بالإسبانية." },
          { type: "multiple-choice", question: "كيف تطلب القائمة في مطعم إسباني؟", options: ["¡Tengo hambre!", "La carta, por favor.", "¡Adiós!", "No quiero nada."], answer: "La carta, por favor.", explanation: "نقول 'La carta, por favor' لطلب القائمة." },
          { type: "matching", question: "طابق الطعام والشراب بالإسبانية", pairs: [["El agua", "ماء"], ["El pan", "خبز"], ["La leche", "حليب"], ["El café", "قهوة"]], answer: ["El agua-ماء", "El pan-خبز", "La leche-حليب", "El café-قهوة"], explanation: "مفردات الطعام والشراب بالإسبانية." },
          { type: "fill-blank", question: "Yo ___ una manzana. (آكل تفاحة)", answer: "como", explanation: "مع 'yo' نستخدم 'como' من الفعل comer." },
          { type: "multiple-choice", question: "ما معنى 'El restaurante'؟", options: ["سوق", "مطعم", "مدرسة", "مستشفى"], answer: "مطعم", explanation: "'El restaurante' تعني مطعم بالإسبانية." }
        ]
      },
      {
        id: "es-lesson-5",
        title: "الأيام والوقت بالإسبانية",
        description: "تعلم أيام الأسبوع والتعبير عن الوقت",
        vocabulary: [
          { word: "Lunes", translation: "الاثنين", phonetic: "/ˈlunes/", example: "El colegio empieza el lunes.", exampleTranslation: "تبدأ المدرسة يوم الاثنين." },
          { word: "Martes", translation: "الثلاثاء", phonetic: "/ˈmaɾtes/", example: "Tengo una reunión el martes.", exampleTranslation: "لدي اجتماع يوم الثلاثاء." },
          { word: "Miércoles", translation: "الأربعاء", phonetic: "/ˈmjeɾkoles/", example: "Miércoles es el centro de la semana.", exampleTranslation: "الأربعاء منتصف الأسبوع." },
          { word: "Jueves", translation: "الخميس", phonetic: "/ˈxweβes/", example: "Jugamos fútbol el jueves.", exampleTranslation: "نلعب كرة القدم يوم الخميس." },
          { word: "Viernes", translation: "الجمعة", phonetic: "/ˈbjeɾnes/", example: "El viernes es el fin de semana.", exampleTranslation: "الجمعة هي عطلة نهاية الأسبوع." },
          { word: "Sábado", translation: "السبت", phonetic: "/ˈsaβaðo/", example: "Descanso el sábado.", exampleTranslation: "أستريح يوم السبت." },
          { word: "Domingo", translation: "الأحد", phonetic: "/doˈmiŋɡo/", example: "El domingo es día de descanso.", exampleTranslation: "الأحد يوم راحة." },
          { word: "La mañana", translation: "الصباح", phonetic: "/la maˈɲana/", example: "Me levanto temprano por la mañana.", exampleTranslation: "أستيقظ مبكراً في الصباح." },
          { word: "La tarde", translation: "بعد الظهر", phonetic: "/la ˈtaɾðe/", example: "Estudio por la tarde.", exampleTranslation: "أدرس بعد الظهر." },
          { word: "La noche", translation: "الليل / المساء", phonetic: "/la ˈnotʃe/", example: "Vemos la tele por la noche.", exampleTranslation: "نشاهد التلفاز في المساء." },
          { word: "Hoy", translation: "اليوم", phonetic: "/oj/", example: "¿Qué día es hoy?", exampleTranslation: "ما هو اليوم؟" },
          { word: "Mañana", translation: "غداً", phonetic: "/maˈɲana/", example: "¡Hasta mañana!", exampleTranslation: "أراك غداً!" },
          { word: "Ayer", translation: "أمس", phonetic: "/aˈjeɾ/", example: "Estaba enfermo ayer.", exampleTranslation: "كنت مريضاً أمس." },
          { word: "La semana", translation: "الأسبوع", phonetic: "/la seˈmana/", example: "Hay 7 días en una semana.", exampleTranslation: "هناك 7 أيام في الأسبوع." },
          { word: "El mes", translation: "الشهر", phonetic: "/el mes/", example: "Enero es el primer mes.", exampleTranslation: "يناير هو الشهر الأول." },
          { word: "El año", translation: "السنة", phonetic: "/el ˈaɲo/", example: "¡Feliz Año Nuevo!", exampleTranslation: "سنة جديدة سعيدة!" },
          { word: "La hora", translation: "الساعة", phonetic: "/la ˈoɾa/", example: "La clase dura una hora.", exampleTranslation: "الحصة مدتها ساعة." },
          { word: "El minuto", translation: "الدقيقة", phonetic: "/el miˈnuto/", example: "Espera cinco minutos.", exampleTranslation: "انتظر خمس دقائق." },
          { word: "¿Qué hora es?", translation: "كم الساعة؟", phonetic: "/ke ˈoɾa es/", example: "Perdona, ¿qué hora es?", exampleTranslation: "عفواً، كم الساعة؟" },
          { word: "Ahora", translation: "الآن", phonetic: "/aˈoɾa/", example: "¿Qué haces ahora?", exampleTranslation: "ماذا تفعل الآن؟" }
        ],
        grammar: [
          {
            title: "الماضي البسيط (Pretérito Indefinido)",
            explanation: "للتحدث عن أحداث منتهية في الماضي. الأفعال المنتظمة -ar: hablé, hablaste, habló. الأفعال -er/-ir: comí, comiste, comió",
            examples: ["Ayer comí pizza. (أمس أكلت بيتزا)", "Ella habló con su madre. (هي تحدثت مع أمها)", "Fuimos al cine. (ذهبنا إلى السينما)"]
          },
          {
            title: "التعبير عن الوقت",
            explanation: "للسؤال: ¿Qué hora es? للإجابة: Es la una (الساعة 1), Son las dos (الساعة 2). نستخدم 'es' مع الواحدة و'son' مع الباقي",
            examples: ["Es la una. (الساعة 1)", "Son las tres. (الساعة 3)", "Son las cinco y media. (الساعة 5 ونصف)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Mañana'؟", options: ["أمس", "اليوم", "غداً", "الأسبوع"], answer: "غداً", explanation: "'Mañana' تعني غداً بالإسبانية." },
          { type: "fill-blank", question: "¿Qué ___ es? (كم الساعة؟)", answer: "hora", explanation: "نستخدم '¿Qué hora es?' للسؤال عن الوقت." },
          { type: "multiple-choice", question: "ما هو يوم الجمعة بالإسبانية؟", options: ["Lunes", "Miércoles", "Viernes", "Domingo"], answer: "Viernes", explanation: "'Viernes' هو يوم الجمعة بالإسبانية." },
          { type: "matching", question: "طابق أيام الأسبوع بالإسبانية", pairs: [["Lunes", "الاثنين"], ["Viernes", "الجمعة"], ["Sábado", "السبت"], ["Domingo", "الأحد"]], answer: ["Lunes-الاثنين", "Viernes-الجمعة", "Sábado-السبت", "Domingo-الأحد"], explanation: "أيام الأسبوع بالإسبانية." },
          { type: "fill-blank", question: "Estaba enfermo ___. (كنت مريضاً أمس)", answer: "ayer", explanation: "'Ayer' تعني أمس بالإسبانية." },
          { type: "multiple-choice", question: "ما معنى 'La mañana'؟", options: ["مساء", "ليل", "صباح", "ظهر"], answer: "صباح", explanation: "'La mañana' تعني الصباح بالإسبانية." }
        ]
      }
    ]
  },

  // ==================== GERMAN ====================
  {
    id: "de",
    name: "الألمانية",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    difficulty: "advanced",
    color: "#EF4444",
    gradient: "linear-gradient(135deg, #EF4444, #B91C1C)",
    description: "تعلم الألمانية لغة العلم والتكنولوجيا",
    lessons: [
      {
        id: "de-lesson-1",
        title: "التحيات الألمانية",
        description: "تعلم كيفية التحية والتعريف بنفسك بالألمانية",
        vocabulary: [
          { word: "Hallo", translation: "مرحبا", phonetic: "/ˈhalo/", example: "Hallo, wie geht es dir?", exampleTranslation: "مرحبا، كيف حالك؟" },
          { word: "Guten Morgen", translation: "صباح الخير", phonetic: "/ˈɡuːtən ˈmɔʁɡən/", example: "Guten Morgen, alle!", exampleTranslation: "صباح الخير للجميع!" },
          { word: "Guten Abend", translation: "مساء الخير", phonetic: "/ˈɡuːtən ˈaːbənt/", example: "Guten Abend, Herr Müller!", exampleTranslation: "مساء الخير يا سيد مولر!" },
          { word: "Auf Wiedersehen", translation: "وداعاً", phonetic: "/aʊf ˈviːdɐzeːən/", example: "Auf Wiedersehen, bis morgen!", exampleTranslation: "وداعاً، أراك غداً!" },
          { word: "Danke", translation: "شكراً", phonetic: "/ˈdaŋkə/", example: "Danke sehr!", exampleTranslation: "شكراً جزيلاً!" },
          { word: "Bitte", translation: "من فضلك / عفواً", phonetic: "/ˈbɪtə/", example: "Einen Kaffee, bitte.", exampleTranslation: "قهوة من فضلك." },
          { word: "Entschuldigung", translation: "عفواً / آسف", phonetic: "/ɛntˈʃʊldɪɡʊŋ/", example: "Entschuldigung, wo ist der Bahnhof?", exampleTranslation: "عفواً، أين المحطة؟" },
          { word: "Ich heiße", translation: "اسمي", phonetic: "/ɪç ˈhaɪsə/", example: "Ich heiße Thomas.", exampleTranslation: "اسمي توماس." },
          { word: "Wie heißen Sie?", translation: "ما اسمك؟", phonetic: "/viː ˈhaɪsən ziː/", example: "Wie heißen Sie, bitte?", exampleTranslation: "ما اسمك من فضلك؟" },
          { word: "Freut mich", translation: "سعيد بلقائك", phonetic: "/fʁɔʏt mɪç/", example: "Freut mich, Sie kennenzulernen!", exampleTranslation: "سعيد بلقائك!" },
          { word: "Ja", translation: "نعم", phonetic: "/jaː/", example: "Ja, ich verstehe.", exampleTranslation: "نعم، أنا أفهم." },
          { word: "Nein", translation: "لا", phonetic: "/naɪn/", example: "Nein, danke.", exampleTranslation: "لا، شكراً." },
          { word: "Wie geht es Ihnen?", translation: "كيف حالك؟", phonetic: "/viː ɡeːt ɛs ˈiːnən/", example: "Wie geht es Ihnen heute?", exampleTranslation: "كيف حالك اليوم؟" },
          { word: "Mir geht es gut", translation: "أنا بخير", phonetic: "/miːɐ ɡeːt ɛs ɡuːt/", example: "Mir geht es gut, danke!", exampleTranslation: "أنا بخير، شكراً!" },
          { word: "Willkommen", translation: "أهلاً وسهلاً", phonetic: "/vɪlˈkɔmən/", example: "Willkommen in Deutschland!", exampleTranslation: "أهلاً وسهلاً في ألمانيا!" },
          { word: "Tschüss", translation: "مع السلامة (غير رسمي)", phonetic: "/tʃʏs/", example: "Tschüss, bis später!", exampleTranslation: "مع السلامة، أراك لاحقاً!" },
          { word: "Ich verstehe nicht", translation: "لا أفهم", phonetic: "/ɪç fɛɐˈʃteːə nɪçt/", example: "Ich verstehe dieses Wort nicht.", exampleTranslation: "لا أفهم هذه الكلمة." },
          { word: "Können Sie wiederholen?", translation: "هل يمكنك التكرار؟", phonetic: "/ˈkœnən ziː ˈviːdɐhoːlən/", example: "Können Sie das wiederholen, bitte?", exampleTranslation: "هل يمكنك تكرار ذلك من فضلك؟" },
          { word: "Sprechen Sie langsam", translation: "تكلم ببطء", phonetic: "/ˈʃpʁɛçən ziː ˈlaŋzaːm/", example: "Sprechen Sie bitte langsam.", exampleTranslation: "تكلم ببطء من فضلك." },
          { word: "Ich liebe dich", translation: "أحبك", phonetic: "/ɪç ˈliːbə dɪç/", example: "Ich liebe dich, Mama!", exampleTranslation: "أحبك يا أمي!" }
        ],
        grammar: [
          {
            title: "الفعل Sein (أكون)",
            explanation: "الفعل 'sein' يعادل 'to be'. تصريفه: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind",
            examples: ["Ich bin Student. (أنا طالب)", "Sie ist Ärztin. (هي طبيبة)", "Wir sind Freunde. (نحن أصدقاء)"]
          },
          {
            title: "الأسماء والجنس في الألمانية",
            explanation: "الألمانية لها ثلاثة أجناس: مذكر (der), مؤنث (die), محايد (das). يجب حفظ الجنس مع كل اسم.",
            examples: ["der Mann (الرجل - مذكر)", "die Frau (المرأة - مؤنث)", "das Kind (الطفل - محايد)", "die Kinder (الأطفال - جمع)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Hallo'؟", options: ["وداعاً", "مرحبا", "شكراً", "آسف"], answer: "مرحبا", explanation: "'Hallo' تعني مرحبا بالألمانية." },
          { type: "fill-blank", question: "___ sehr! (شكراً جزيلاً)", answer: "Danke", explanation: "'Danke' تعني شكراً بالألمانية." },
          { type: "multiple-choice", question: "كيف تقول 'وداعاً' رسمياً بالألمانية؟", options: ["Hallo", "Danke", "Auf Wiedersehen", "Ja"], answer: "Auf Wiedersehen", explanation: "'Auf Wiedersehen' تعني وداعاً بالألمانية." },
          { type: "matching", question: "طابق التحيات الألمانية", pairs: [["Hallo", "مرحبا"], ["Danke", "شكراً"], ["Ja", "نعم"], ["Nein", "لا"]], answer: ["Hallo-مرحبا", "Danke-شكراً", "Ja-نعم", "Nein-لا"], explanation: "التحيات الأساسية بالألمانية." },
          { type: "fill-blank", question: "Ich ___ Student. (أنا طالب)", answer: "bin", explanation: "مع 'ich' نستخدم 'bin' من الفعل sein." },
          { type: "multiple-choice", question: "ما معنى 'Freut mich'؟", options: ["وداعاً", "آسف", "سعيد بلقائك", "من فضلك"], answer: "سعيد بلقائك", explanation: "'Freut mich' تعني سعيد بلقائك بالألمانية." }
        ]
      },
      {
        id: "de-lesson-2",
        title: "الأرقام والألوان بالألمانية",
        description: "تعلم الأرقام والألوان الأساسية بالألمانية",
        vocabulary: [
          { word: "Eins", translation: "واحد", phonetic: "/aɪns/", example: "Ich habe eine Katze.", exampleTranslation: "لدي قطة واحدة." },
          { word: "Zwei", translation: "اثنان", phonetic: "/tsvaɪ/", example: "Sie hat zwei Brüder.", exampleTranslation: "لديها أخوان." },
          { word: "Drei", translation: "ثلاثة", phonetic: "/dʁaɪ/", example: "Es gibt drei Bücher.", exampleTranslation: "هناك ثلاثة كتب." },
          { word: "Vier", translation: "أربعة", phonetic: "/fiːɐ/", example: "Ich sehe vier Vögel.", exampleTranslation: "أرى أربعة طيور." },
          { word: "Fünf", translation: "خمسة", phonetic: "/fʏnf/", example: "Fünf Studenten sind hier.", exampleTranslation: "خمسة طلاب هنا." },
          { word: "Zehn", translation: "عشرة", phonetic: "/tseːn/", example: "Ich habe zehn Finger.", exampleTranslation: "لدي عشرة أصابع." },
          { word: "Rot", translation: "أحمر", phonetic: "/ʁoːt/", example: "Der Apfel ist rot.", exampleTranslation: "التفاحة حمراء." },
          { word: "Blau", translation: "أزرق", phonetic: "/blaʊ/", example: "Der Himmel ist blau.", exampleTranslation: "السماء زرقاء." },
          { word: "Grün", translation: "أخضر", phonetic: "/ɡʁyːn/", example: "Das Gras ist grün.", exampleTranslation: "العشب أخضر." },
          { word: "Gelb", translation: "أصفر", phonetic: "/ɡɛlp/", example: "Die Sonne ist gelb.", exampleTranslation: "الشمس صفراء." },
          { word: "Weiß", translation: "أبيض", phonetic: "/vaɪs/", example: "Der Schnee ist weiß.", exampleTranslation: "الثلج أبيض." },
          { word: "Schwarz", translation: "أسود", phonetic: "/ʃvaʁts/", example: "Die Nacht ist schwarz.", exampleTranslation: "الليل أسود." },
          { word: "Groß", translation: "كبير", phonetic: "/ɡʁoːs/", example: "Das ist ein großes Haus.", exampleTranslation: "هذا بيت كبير." },
          { word: "Klein", translation: "صغير", phonetic: "/klaɪn/", example: "Sie hat einen kleinen Hund.", exampleTranslation: "لديها كلب صغير." },
          { word: "Heiß", translation: "حار", phonetic: "/haɪs/", example: "Der Kaffee ist heiß.", exampleTranslation: "القهوة حارة." },
          { word: "Kalt", translation: "بارد", phonetic: "/kalt/", example: "Das Wasser ist kalt.", exampleTranslation: "الماء بارد." },
          { word: "Glücklich", translation: "سعيد", phonetic: "/ˈɡlʏklɪç/", example: "Ich bin sehr glücklich.", exampleTranslation: "أنا سعيد جداً." },
          { word: "Traurig", translation: "حزين", phonetic: "/ˈtʁaʊʁɪç/", example: "Warum bist du traurig?", exampleTranslation: "لماذا أنت حزين؟" },
          { word: "Schön", translation: "جميل", phonetic: "/ʃøːn/", example: "Was für ein schöner Tag!", exampleTranslation: "يا له من يوم جميل!" },
          { word: "Gut", translation: "جيد", phonetic: "/ɡuːt/", example: "Das ist eine gute Idee.", exampleTranslation: "هذه فكرة جيدة." }
        ],
        grammar: [
          {
            title: "تصريف الصفات",
            explanation: "الصفات في الألمانية تتغير حسب الجنس والحالة الإعرابية. مثال مع أداة التعريف: der große Mann, die große Frau, das große Kind",
            examples: ["ein roter Apfel (تفاحة حمراء - مذكر)", "eine rote Rose (وردة حمراء - مؤنث)", "ein rotes Auto (سيارة حمراء - محايد)"]
          },
          {
            title: "الجمع في الألمانية",
            explanation: "الجمع في الألمانية له أشكال متعددة: إضافة -e, -er, -en, -s, أو بدون تغيير مع تغيير الحرف الصائت.",
            examples: ["der Hund → die Hunde (الكلب → الكلاب)", "das Kind → die Kinder (الطفل → الأطفال)", "die Frau → die Frauen (المرأة → النساء)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Rot'؟", options: ["أزرق", "أخضر", "أحمر", "أصفر"], answer: "أحمر", explanation: "'Rot' تعني اللون الأحمر بالألمانية." },
          { type: "fill-blank", question: "Der Himmel ist ___. (السماء زرقاء)", answer: "blau", explanation: "'Blau' تعني أزرق بالألمانية." },
          { type: "multiple-choice", question: "كيف تقول 'خمسة' بالألمانية؟", options: ["Vier", "Sechs", "Fünf", "Drei"], answer: "Fünf", explanation: "'Fünf' تعني خمسة بالألمانية." },
          { type: "matching", question: "طابق الأرقام الألمانية", pairs: [["Eins", "واحد"], ["Zwei", "اثنان"], ["Drei", "ثلاثة"], ["Vier", "أربعة"]], answer: ["Eins-واحد", "Zwei-اثنان", "Drei-ثلاثة", "Vier-أربعة"], explanation: "الأرقام الأساسية بالألمانية." },
          { type: "fill-blank", question: "Ich bin sehr ___. (أنا سعيد جداً)", answer: "glücklich", explanation: "'Glücklich' تعني سعيد بالألمانية." },
          { type: "multiple-choice", question: "ما معنى 'Klein'؟", options: ["كبير", "صغير", "جميل", "حزين"], answer: "صغير", explanation: "'Klein' تعني صغير بالألمانية." }
        ]
      },
      {
        id: "de-lesson-3",
        title: "الأسرة والمنزل بالألمانية",
        description: "تعلم مفردات الأسرة وأجزاء المنزل بالألمانية",
        vocabulary: [
          { word: "Die Mutter", translation: "الأم", phonetic: "/diː ˈmʊtɐ/", example: "Meine Mutter ist nett.", exampleTranslation: "أمي طيبة." },
          { word: "Der Vater", translation: "الأب", phonetic: "/deːɐ ˈfaːtɐ/", example: "Mein Vater ist Arzt.", exampleTranslation: "أبي طبيب." },
          { word: "Der Bruder", translation: "الأخ", phonetic: "/deːɐ ˈbʁuːdɐ/", example: "Ich habe einen Bruder.", exampleTranslation: "لدي أخ." },
          { word: "Die Schwester", translation: "الأخت", phonetic: "/diː ˈʃvɛstɐ/", example: "Meine Schwester ist klug.", exampleTranslation: "أختي ذكية." },
          { word: "Die Familie", translation: "العائلة", phonetic: "/diː faˈmiːliə/", example: "Ich liebe meine Familie.", exampleTranslation: "أحب عائلتي." },
          { word: "Das Haus", translation: "المنزل", phonetic: "/das haʊs/", example: "Wir wohnen in einem großen Haus.", exampleTranslation: "نعيش في منزل كبير." },
          { word: "Das Zimmer", translation: "الغرفة", phonetic: "/das ˈtsɪmɐ/", example: "Mein Zimmer ist sauber.", exampleTranslation: "غرفتي نظيفة." },
          { word: "Die Küche", translation: "المطبخ", phonetic: "/diː ˈkʏçə/", example: "Mama ist in der Küche.", exampleTranslation: "أمي في المطبخ." },
          { word: "Das Badezimmer", translation: "الحمام", phonetic: "/das ˈbaːdətsɪmɐ/", example: "Das Badezimmer ist sauber.", exampleTranslation: "الحمام نظيف." },
          { word: "Der Garten", translation: "الحديقة", phonetic: "/deːɐ ˈɡaʁtən/", example: "Wir haben einen schönen Garten.", exampleTranslation: "لدينا حديقة جميلة." },
          { word: "Die Tür", translation: "الباب", phonetic: "/diː tyːɐ/", example: "Schließ die Tür, bitte.", exampleTranslation: "أغلق الباب من فضلك." },
          { word: "Das Fenster", translation: "النافذة", phonetic: "/das ˈfɛnstɐ/", example: "Öffne das Fenster.", exampleTranslation: "افتح النافذة." },
          { word: "Der Tisch", translation: "الطاولة", phonetic: "/deːɐ tɪʃ/", example: "Das Buch liegt auf dem Tisch.", exampleTranslation: "الكتاب على الطاولة." },
          { word: "Der Stuhl", translation: "الكرسي", phonetic: "/deːɐ ʃtuːl/", example: "Setz dich auf den Stuhl.", exampleTranslation: "اجلس على الكرسي." },
          { word: "Das Bett", translation: "السرير", phonetic: "/das bɛt/", example: "Das Bett ist bequem.", exampleTranslation: "السرير مريح." },
          { word: "Der Großvater", translation: "الجد", phonetic: "/deːɐ ˈɡʁoːsfaːtɐ/", example: "Mein Großvater ist alt.", exampleTranslation: "جدي كبير في السن." },
          { word: "Die Großmutter", translation: "الجدة", phonetic: "/diː ˈɡʁoːsmʊtɐ/", example: "Meine Großmutter kocht gut.", exampleTranslation: "جدتي تطبخ جيداً." },
          { word: "Der Freund / Die Freundin", translation: "الصديق / الصديقة", phonetic: "/deːɐ fʁɔʏnt/", example: "Er ist mein bester Freund.", exampleTranslation: "هو أفضل أصدقائي." },
          { word: "Der Nachbar", translation: "الجار", phonetic: "/deːɐ ˈnaxbaːɐ/", example: "Unser Nachbar ist freundlich.", exampleTranslation: "جارنا ودود." },
          { word: "Das Wohnzimmer", translation: "غرفة المعيشة", phonetic: "/das ˈvoːntsɪmɐ/", example: "Wir sehen fern im Wohnzimmer.", exampleTranslation: "نشاهد التلفاز في غرفة المعيشة." }
        ],
        grammar: [
          {
            title: "أدوات الملكية",
            explanation: "للتعبير عن الملكية: mein/meine (لي), dein/deine (لك), sein/seine (له), ihr/ihre (لها), unser/unsere (لنا)",
            examples: ["mein Buch (كتابي)", "meine Mutter (أمي)", "sein Vater (أبوه)", "unsere Familie (عائلتنا)"]
          },
          {
            title: "حروف الجر مع الحالة الإعرابية",
            explanation: "حروف الجر تحدد الحالة الإعرابية: in+Dativ (في), auf+Dativ (على), unter+Dativ (تحت), neben+Dativ (بجانب)",
            examples: ["Die Katze ist auf dem Tisch. (القطة على الطاولة)", "Das Buch ist in der Tasche. (الكتاب في الحقيبة)", "Der Ball ist unter dem Stuhl. (الكرة تحت الكرسي)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Die Mutter'؟", options: ["الأب", "الأم", "الأخت", "الجدة"], answer: "الأم", explanation: "'Die Mutter' تعني الأم بالألمانية." },
          { type: "fill-blank", question: "Ich liebe ___ Familie. (أحب عائلتي)", answer: "meine", explanation: "نستخدم 'meine' مع الأسماء المؤنثة للتعبير عن الملكية." },
          { type: "multiple-choice", question: "كيف تقول 'المطبخ' بالألمانية؟", options: ["Das Zimmer", "Die Küche", "Das Wohnzimmer", "Der Garten"], answer: "Die Küche", explanation: "'Die Küche' تعني المطبخ بالألمانية." },
          { type: "matching", question: "طابق أفراد الأسرة بالألمانية", pairs: [["Die Mutter", "الأم"], ["Der Vater", "الأب"], ["Der Bruder", "الأخ"], ["Die Schwester", "الأخت"]], answer: ["Die Mutter-الأم", "Der Vater-الأب", "Der Bruder-الأخ", "Die Schwester-الأخت"], explanation: "أفراد الأسرة بالألمانية." },
          { type: "fill-blank", question: "Das Buch liegt ___ dem Tisch. (الكتاب على الطاولة)", answer: "auf", explanation: "'auf' تعني 'على' بالألمانية." },
          { type: "multiple-choice", question: "ما معنى 'Der Garten'؟", options: ["الغرفة", "المطبخ", "الحديقة", "الحمام"], answer: "الحديقة", explanation: "'Der Garten' تعني الحديقة بالألمانية." }
        ]
      },
      {
        id: "de-lesson-4",
        title: "الطعام والمطعم بالألمانية",
        description: "تعلم مفردات الطعام وكيفية الطلب في المطعم",
        vocabulary: [
          { word: "Das Wasser", translation: "ماء", phonetic: "/das ˈvasɐ/", example: "Ich trinke Wasser.", exampleTranslation: "أشرب الماء." },
          { word: "Das Brot", translation: "خبز", phonetic: "/das bʁoːt/", example: "Ich esse Brot zum Frühstück.", exampleTranslation: "آكل الخبز على الإفطار." },
          { word: "Der Reis", translation: "أرز", phonetic: "/deːɐ ʁaɪs/", example: "Reis ist mein Lieblingsessen.", exampleTranslation: "الأرز هو طعامي المفضل." },
          { word: "Das Hähnchen", translation: "دجاج", phonetic: "/das ˈhɛːnçən/", example: "Ich liebe gegrilltes Hähnchen.", exampleTranslation: "أحب الدجاج المشوي." },
          { word: "Der Fisch", translation: "سمك", phonetic: "/deːɐ fɪʃ/", example: "Wir essen Fisch.", exampleTranslation: "نأكل السمك." },
          { word: "Das Gemüse", translation: "خضروات", phonetic: "/das ɡəˈmyːzə/", example: "Iss dein Gemüse!", exampleTranslation: "كل خضرواتك!" },
          { word: "Das Obst", translation: "فاكهة", phonetic: "/das ˈoːpst/", example: "Ich esse jeden Morgen Obst.", exampleTranslation: "آكل الفاكهة كل صباح." },
          { word: "Die Milch", translation: "حليب", phonetic: "/diː mɪlç/", example: "Kinder trinken Milch.", exampleTranslation: "الأطفال يشربون الحليب." },
          { word: "Der Kaffee", translation: "قهوة", phonetic: "/deːɐ kaˈfeː/", example: "Einen Kaffee, bitte.", exampleTranslation: "قهوة من فضلك." },
          { word: "Der Tee", translation: "شاي", phonetic: "/deːɐ teː/", example: "Möchten Sie Tee?", exampleTranslation: "هل تريد شاياً؟" },
          { word: "Der Saft", translation: "عصير", phonetic: "/deːɐ zaft/", example: "Orangensaft ist lecker.", exampleTranslation: "عصير البرتقال لذيذ." },
          { word: "Das Ei", translation: "بيضة", phonetic: "/das aɪ/", example: "Ich esse zwei Eier.", exampleTranslation: "آكل بيضتين." },
          { word: "Der Käse", translation: "جبن", phonetic: "/deːɐ ˈkɛːzə/", example: "Ich liebe Käse.", exampleTranslation: "أحب الجبن." },
          { word: "Der Zucker", translation: "سكر", phonetic: "/deːɐ ˈtsʊkɐ/", example: "Zucker in deinen Kaffee?", exampleTranslation: "سكر في قهوتك؟" },
          { word: "Das Salz", translation: "ملح", phonetic: "/das zalts/", example: "Nicht zu viel Salz!", exampleTranslation: "لا تضف ملحاً كثيراً!" },
          { word: "Lecker", translation: "لذيذ", phonetic: "/ˈlɛkɐ/", example: "Das ist sehr lecker!", exampleTranslation: "هذا لذيذ جداً!" },
          { word: "Ich habe Hunger", translation: "أنا جائع", phonetic: "/ɪç ˈhaːbə ˈhʊŋɐ/", example: "Ich habe großen Hunger.", exampleTranslation: "أنا جائع جداً." },
          { word: "Ich habe Durst", translation: "أنا عطشان", phonetic: "/ɪç ˈhaːbə dʊʁst/", example: "Ich habe Durst, Wasser bitte.", exampleTranslation: "أنا عطشان، ماء من فضلك." },
          { word: "Das Restaurant", translation: "مطعم", phonetic: "/das ʁɛstoˈʁɑ̃/", example: "Gehen wir ins Restaurant.", exampleTranslation: "لنذهب إلى المطعم." },
          { word: "Die Speisekarte", translation: "قائمة الطعام", phonetic: "/diː ˈʃpaɪzəkaʁtə/", example: "Die Speisekarte, bitte.", exampleTranslation: "القائمة من فضلك." }
        ],
        grammar: [
          {
            title: "الفعل Essen و Trinken",
            explanation: "essen (يأكل) شاذ: ich esse, du isst, er isst, wir essen. trinken (يشرب) منتظم: ich trinke, du trinkst, er trinkt, wir trinken",
            examples: ["Ich esse einen Apfel. (آكل تفاحة)", "Sie trinkt Kaffee. (هي تشرب قهوة)", "Wir essen zusammen. (نأكل معاً)"]
          },
          {
            title: "حالة المفعول به (Akkusativ)",
            explanation: "في حالة المفعول به تتغير أداة التعريف: der → den (مذكر), die → die (مؤنث), das → das (محايد)",
            examples: ["Ich esse den Apfel. (آكل التفاحة - مذكر)", "Ich trinke die Milch. (أشرب الحليب - مؤنث)", "Ich esse das Brot. (آكل الخبز - محايد)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Lecker'؟", options: ["مر", "لذيذ", "حار", "بارد"], answer: "لذيذ", explanation: "'Lecker' تعني لذيذ بالألمانية." },
          { type: "fill-blank", question: "Ich habe großen ___. (أنا جائع جداً)", answer: "Hunger", explanation: "'Ich habe Hunger' تعني أنا جائع بالألمانية." },
          { type: "multiple-choice", question: "كيف تطلب القائمة في مطعم ألماني؟", options: ["Ich habe Hunger!", "Die Speisekarte, bitte.", "Auf Wiedersehen!", "Nein danke."], answer: "Die Speisekarte, bitte.", explanation: "نقول 'Die Speisekarte, bitte' لطلب القائمة." },
          { type: "matching", question: "طابق الطعام والشراب بالألمانية", pairs: [["Das Wasser", "ماء"], ["Das Brot", "خبز"], ["Die Milch", "حليب"], ["Der Kaffee", "قهوة"]], answer: ["Das Wasser-ماء", "Das Brot-خبز", "Die Milch-حليب", "Der Kaffee-قهوة"], explanation: "مفردات الطعام والشراب بالألمانية." },
          { type: "fill-blank", question: "Ich ___ einen Apfel. (آكل تفاحة)", answer: "esse", explanation: "مع 'ich' نستخدم 'esse' من الفعل essen." },
          { type: "multiple-choice", question: "ما معنى 'Das Restaurant'؟", options: ["سوق", "مطعم", "مدرسة", "مستشفى"], answer: "مطعم", explanation: "'Das Restaurant' تعني مطعم بالألمانية." }
        ]
      },
      {
        id: "de-lesson-5",
        title: "الأيام والوقت بالألمانية",
        description: "تعلم أيام الأسبوع والتعبير عن الوقت",
        vocabulary: [
          { word: "Montag", translation: "الاثنين", phonetic: "/ˈmoːntaːk/", example: "Die Schule beginnt am Montag.", exampleTranslation: "تبدأ المدرسة يوم الاثنين." },
          { word: "Dienstag", translation: "الثلاثاء", phonetic: "/ˈdiːnstaːk/", example: "Ich habe ein Meeting am Dienstag.", exampleTranslation: "لدي اجتماع يوم الثلاثاء." },
          { word: "Mittwoch", translation: "الأربعاء", phonetic: "/ˈmɪtvoːx/", example: "Mittwoch ist die Mitte der Woche.", exampleTranslation: "الأربعاء منتصف الأسبوع." },
          { word: "Donnerstag", translation: "الخميس", phonetic: "/ˈdɔnɐstaːk/", example: "Wir spielen Fußball am Donnerstag.", exampleTranslation: "نلعب كرة القدم يوم الخميس." },
          { word: "Freitag", translation: "الجمعة", phonetic: "/ˈfʁaɪtaːk/", example: "Freitag ist das Wochenende.", exampleTranslation: "الجمعة هي عطلة نهاية الأسبوع." },
          { word: "Samstag", translation: "السبت", phonetic: "/ˈzamstaːk/", example: "Ich ruhe mich am Samstag aus.", exampleTranslation: "أستريح يوم السبت." },
          { word: "Sonntag", translation: "الأحد", phonetic: "/ˈzɔntaːk/", example: "Sonntag ist ein Ruhetag.", exampleTranslation: "الأحد يوم راحة." },
          { word: "Der Morgen", translation: "الصباح", phonetic: "/deːɐ ˈmɔʁɡən/", example: "Ich stehe früh am Morgen auf.", exampleTranslation: "أستيقظ مبكراً في الصباح." },
          { word: "Der Nachmittag", translation: "بعد الظهر", phonetic: "/deːɐ ˈnaːxmɪtaːk/", example: "Ich lerne am Nachmittag.", exampleTranslation: "أدرس بعد الظهر." },
          { word: "Der Abend", translation: "المساء", phonetic: "/deːɐ ˈaːbənt/", example: "Wir sehen abends fern.", exampleTranslation: "نشاهد التلفاز في المساء." },
          { word: "Die Nacht", translation: "الليل", phonetic: "/diː naxt/", example: "Ich schlafe nachts.", exampleTranslation: "أنام في الليل." },
          { word: "Heute", translation: "اليوم", phonetic: "/ˈhɔʏtə/", example: "Was ist heute für ein Tag?", exampleTranslation: "ما هو اليوم؟" },
          { word: "Morgen", translation: "غداً", phonetic: "/ˈmɔʁɡən/", example: "Bis morgen!", exampleTranslation: "أراك غداً!" },
          { word: "Gestern", translation: "أمس", phonetic: "/ˈɡɛstɐn/", example: "Ich war gestern krank.", exampleTranslation: "كنت مريضاً أمس." },
          { word: "Die Woche", translation: "الأسبوع", phonetic: "/diː ˈvɔxə/", example: "Es gibt 7 Tage in einer Woche.", exampleTranslation: "هناك 7 أيام في الأسبوع." },
          { word: "Der Monat", translation: "الشهر", phonetic: "/deːɐ ˈmoːnat/", example: "Januar ist der erste Monat.", exampleTranslation: "يناير هو الشهر الأول." },
          { word: "Das Jahr", translation: "السنة", phonetic: "/das jaːɐ/", example: "Frohes neues Jahr!", exampleTranslation: "سنة جديدة سعيدة!" },
          { word: "Die Stunde", translation: "الساعة", phonetic: "/diː ˈʃtʊndə/", example: "Die Stunde dauert 60 Minuten.", exampleTranslation: "الساعة مدتها 60 دقيقة." },
          { word: "Die Minute", translation: "الدقيقة", phonetic: "/diː miˈnuːtə/", example: "Warte fünf Minuten.", exampleTranslation: "انتظر خمس دقائق." },
          { word: "Wie spät ist es?", translation: "كم الساعة؟", phonetic: "/viː ʃpɛːt ɪst ɛs/", example: "Entschuldigung, wie spät ist es?", exampleTranslation: "عفواً، كم الساعة؟" }
        ],
        grammar: [
          {
            title: "الماضي البسيط (Präteritum) للأفعال الشائعة",
            explanation: "الأفعال الشائعة في الماضي: sein → war (كان), haben → hatte (كان لديه), gehen → ging (ذهب), kommen → kam (جاء)",
            examples: ["Ich war krank. (كنت مريضاً)", "Er hatte Hunger. (كان جائعاً)", "Wir gingen ins Kino. (ذهبنا إلى السينما)"]
          },
          {
            title: "التعبير عن الوقت",
            explanation: "للسؤال: Wie spät ist es? أو Wie viel Uhr ist es? للإجابة: Es ist + الوقت. مثال: Es ist drei Uhr (الساعة 3), Es ist halb vier (الساعة 3 ونصف)",
            examples: ["Es ist acht Uhr. (الساعة 8)", "Es ist Viertel nach drei. (الساعة 3 وربع)", "Es ist halb fünf. (الساعة 4 ونصف)"]
          }
        ],
        exercises: [
          { type: "multiple-choice", question: "ما معنى 'Morgen'؟", options: ["أمس", "اليوم", "غداً", "الأسبوع"], answer: "غداً", explanation: "'Morgen' تعني غداً بالألمانية." },
          { type: "fill-blank", question: "Wie ___ ist es? (كم الساعة؟)", answer: "spät", explanation: "نستخدم 'Wie spät ist es?' للسؤال عن الوقت." },
          { type: "multiple-choice", question: "ما هو يوم الجمعة بالألمانية؟", options: ["Montag", "Mittwoch", "Freitag", "Sonntag"], answer: "Freitag", explanation: "'Freitag' هو يوم الجمعة بالألمانية." },
          { type: "matching", question: "طابق أيام الأسبوع بالألمانية", pairs: [["Montag", "الاثنين"], ["Freitag", "الجمعة"], ["Samstag", "السبت"], ["Sonntag", "الأحد"]], answer: ["Montag-الاثنين", "Freitag-الجمعة", "Samstag-السبت", "Sonntag-الأحد"], explanation: "أيام الأسبوع بالألمانية." },
          { type: "fill-blank", question: "Ich war ___ krank. (كنت مريضاً أمس)", answer: "gestern", explanation: "'Gestern' تعني أمس بالألمانية." },
          { type: "multiple-choice", question: "ما معنى 'Der Morgen'؟", options: ["مساء", "ليل", "صباح", "ظهر"], answer: "صباح", explanation: "'Der Morgen' تعني الصباح بالألمانية." }
        ]
      }
    ]
  }
];

// ==================== POLISH ====================
LANGUAGES_DATA.push({
  id: "pl",
  name: "البولندية",
  nativeName: "Polski",
  flag: "🇵🇱",
  difficulty: "intermediate",
  color: "#DC143C",
  gradient: "linear-gradient(135deg, #DC143C, #8B0000)",
  description: "تعلم البولندية لغة أوروبا الوسطى الغنية بالثقافة والتاريخ",
  lessons: [
    {
      id: "pl-lesson-1",
      title: "التحيات الأساسية",
      description: "تعلم كيفية التحية والتعريف بنفسك بالبولندية",
      vocabulary: [
        { word: "Cześć", translation: "مرحباً", phonetic: "/tʃɛɕtɕ/", example: "Cześć, jak się masz?", exampleTranslation: "مرحباً، كيف حالك؟" },
        { word: "Dzień dobry", translation: "صباح الخير", phonetic: "/dʑɛɲ ˈdɔbrɨ/", example: "Dzień dobry, panie!", exampleTranslation: "صباح الخير يا سيدي!" },
        { word: "Dobry wieczór", translation: "مساء الخير", phonetic: "/ˈdɔbrɨ ˈvʲɛtʂur/", example: "Dobry wieczór wszystkim!", exampleTranslation: "مساء الخير للجميع!" },
        { word: "Do widzenia", translation: "وداعاً", phonetic: "/dɔ viˈdzɛɲa/", example: "Do widzenia, do jutra!", exampleTranslation: "وداعاً، أراك غداً!" },
        { word: "Proszę", translation: "من فضلك", phonetic: "/ˈprɔʂɛ/", example: "Proszę, pomóż mi.", exampleTranslation: "من فضلك، ساعدني." },
        { word: "Dziękuję", translation: "شكراً", phonetic: "/dʑɛŋˈkujɛ/", example: "Dziękuję bardzo!", exampleTranslation: "شكراً جزيلاً!" },
        { word: "Przepraszam", translation: "آسف / عفواً", phonetic: "/pʂɛˈpraʂam/", example: "Przepraszam za spóźnienie.", exampleTranslation: "آسف على التأخير." },
        { word: "Tak", translation: "نعم", phonetic: "/tak/", example: "Tak, rozumiem.", exampleTranslation: "نعم، أفهم." },
        { word: "Nie", translation: "لا", phonetic: "/ɲɛ/", example: "Nie, dziękuję.", exampleTranslation: "لا، شكراً." },
        { word: "Jak się masz?", translation: "كيف حالك؟", phonetic: "/jak ɕɛ maʂ/", example: "Jak się masz dzisiaj?", exampleTranslation: "كيف حالك اليوم؟" },
        { word: "Dobrze", translation: "بخير / جيد", phonetic: "/ˈdɔbʐɛ/", example: "Dobrze, dziękuję!", exampleTranslation: "بخير، شكراً!" },
        { word: "Mam na imię", translation: "اسمي", phonetic: "/mam na ˈimʲɛ/", example: "Mam na imię Ahmed.", exampleTranslation: "اسمي أحمد." },
        { word: "Miło mi", translation: "سعيد بلقائك", phonetic: "/ˈmiːwɔ mi/", example: "Miło mi cię poznać!", exampleTranslation: "سعيد بلقائك!" },
        { word: "Skąd jesteś?", translation: "من أين أنت؟", phonetic: "/skɔnt ˈjɛstɛɕ/", example: "Skąd jesteś?", exampleTranslation: "من أين أنت؟" },
        { word: "Jestem z", translation: "أنا من", phonetic: "/ˈjɛstɛm z/", example: "Jestem z Egiptu.", exampleTranslation: "أنا من مصر." }
      ],
      grammar: [
        {
          title: "الفعل być (أكون)",
          explanation: "الفعل الأساسي في البولندية: jestem (أنا), jesteś (أنت), jest (هو/هي), jesteśmy (نحن), jesteście (أنتم), są (هم)",
          examples: ["Jestem studentem. (أنا طالب)", "Ona jest lekarzem. (هي طبيبة)", "Jesteśmy przyjaciółmi. (نحن أصدقاء)"]
        },
        {
          title: "الضمائر الشخصية",
          explanation: "الضمائر: ja (أنا), ty (أنت), on/ona (هو/هي), my (نحن), wy (أنتم), oni/one (هم)",
          examples: ["Ja jestem Ahmed. (أنا أحمد)", "Ty jesteś moim przyjacielem. (أنت صديقي)", "On jest nauczycielem. (هو مدرس)"]
        }
      ],
      exercises: [
        { type: "multiple-choice", question: "ما معنى 'Dziękuję'؟", options: ["مرحباً", "وداعاً", "شكراً", "آسف"], answer: "شكراً", explanation: "'Dziękuję' تعني شكراً بالبولندية." },
        { type: "multiple-choice", question: "كيف تقول 'صباح الخير' بالبولندية؟", options: ["Cześć", "Dzień dobry", "Do widzenia", "Dobry wieczór"], answer: "Dzień dobry", explanation: "'Dzień dobry' تعني صباح الخير." },
        { type: "fill-blank", question: "Mam na ___ Ahmed. (اسمي أحمد)", answer: "imię", explanation: "'Mam na imię' تعني اسمي." },
        { type: "multiple-choice", question: "ما معنى 'Tak'؟", options: ["لا", "نعم", "ربما", "أحياناً"], answer: "نعم", explanation: "'Tak' تعني نعم بالبولندية." },
        { type: "fill-blank", question: "Jestem ___ Egiptu. (أنا من مصر)", answer: "z", explanation: "'z' تعني 'من' للتعبير عن الأصل." },
        { type: "matching", question: "طابق التحيات البولندية", pairs: [["Cześć", "مرحباً"], ["Dziękuję", "شكراً"], ["Tak", "نعم"], ["Nie", "لا"]], answer: ["Cześć-مرحباً", "Dziękuję-شكراً", "Tak-نعم", "Nie-لا"], explanation: "التحيات الأساسية بالبولندية." }
      ]
    },
    {
      id: "pl-lesson-2",
      title: "الأرقام والألوان",
      description: "تعلم الأرقام والألوان بالبولندية",
      vocabulary: [
        { word: "Jeden", translation: "واحد", phonetic: "/ˈjɛdɛn/", example: "Mam jednego kota.", exampleTranslation: "لدي قطة واحدة." },
        { word: "Dwa", translation: "اثنان", phonetic: "/dva/", example: "Mam dwa psy.", exampleTranslation: "لدي كلبان." },
        { word: "Trzy", translation: "ثلاثة", phonetic: "/tʂɨ/", example: "Trzy książki.", exampleTranslation: "ثلاثة كتب." },
        { word: "Cztery", translation: "أربعة", phonetic: "/ˈtʂtɛrɨ/", example: "Cztery pory roku.", exampleTranslation: "أربعة فصول." },
        { word: "Pięć", translation: "خمسة", phonetic: "/pʲɛɲtɕ/", example: "Pięć palców.", exampleTranslation: "خمسة أصابع." },
        { word: "Dziesięć", translation: "عشرة", phonetic: "/ˈdʑɛɕɛɲtɕ/", example: "Dziesięć minut.", exampleTranslation: "عشر دقائق." },
        { word: "Czerwony", translation: "أحمر", phonetic: "/tʂɛrˈvɔnɨ/", example: "Czerwone jabłko.", exampleTranslation: "تفاحة حمراء." },
        { word: "Niebieski", translation: "أزرق", phonetic: "/ɲɛˈbʲɛski/", example: "Niebieskie niebo.", exampleTranslation: "سماء زرقاء." },
        { word: "Zielony", translation: "أخضر", phonetic: "/ʑɛˈlɔnɨ/", example: "Zielona trawa.", exampleTranslation: "عشب أخضر." },
        { word: "Żółty", translation: "أصفر", phonetic: "/ˈʐuwti/", example: "Żółte słońce.", exampleTranslation: "شمس صفراء." },
        { word: "Biały", translation: "أبيض", phonetic: "/ˈbʲawɨ/", example: "Biały śnieg.", exampleTranslation: "ثلج أبيض." },
        { word: "Czarny", translation: "أسود", phonetic: "/ˈtʂarnɨ/", example: "Czarny kot.", exampleTranslation: "قطة سوداء." },
        { word: "Duży", translation: "كبير", phonetic: "/ˈduʐɨ/", example: "Duży dom.", exampleTranslation: "بيت كبير." },
        { word: "Mały", translation: "صغير", phonetic: "/ˈmawɨ/", example: "Mały pies.", exampleTranslation: "كلب صغير." },
        { word: "Piękny", translation: "جميل", phonetic: "/ˈpʲɛŋknɨ/", example: "Piękny dzień!", exampleTranslation: "يوم جميل!" }
      ],
      grammar: [
        {
          title: "الصفات في البولندية",
          explanation: "الصفات في البولندية تتغير حسب جنس الاسم: -y/-i للمذكر، -a للمؤنث، -e للمحايد",
          examples: ["Duży dom (بيت كبير - مذكر)", "Duża rodzina (عائلة كبيرة - مؤنث)", "Duże miasto (مدينة كبيرة - محايد)"]
        }
      ],
      exercises: [
        { type: "multiple-choice", question: "ما معنى 'Czerwony'؟", options: ["أزرق", "أخضر", "أحمر", "أصفر"], answer: "أحمر", explanation: "'Czerwony' تعني أحمر بالبولندية." },
        { type: "fill-blank", question: "Mam ___ psy. (لدي كلبان)", answer: "dwa", explanation: "'Dwa' تعني اثنان بالبولندية." },
        { type: "multiple-choice", question: "كيف تقول 'جميل' بالبولندية؟", options: ["Duży", "Mały", "Piękny", "Zielony"], answer: "Piękny", explanation: "'Piękny' تعني جميل بالبولندية." },
        { type: "matching", question: "طابق الأرقام البولندية", pairs: [["Jeden", "واحد"], ["Dwa", "اثنان"], ["Trzy", "ثلاثة"], ["Cztery", "أربعة"]], answer: ["Jeden-واحد", "Dwa-اثنان", "Trzy-ثلاثة", "Cztery-أربعة"], explanation: "الأرقام الأساسية بالبولندية." },
        { type: "fill-blank", question: "Niebieskie ___. (سماء زرقاء)", answer: "niebo", explanation: "'Niebo' تعني السماء بالبولندية." },
        { type: "multiple-choice", question: "ما معنى 'Mały'؟", options: ["كبير", "صغير", "جميل", "قبيح"], answer: "صغير", explanation: "'Mały' تعني صغير بالبولندية." }
      ]
    },
    {
      id: "pl-lesson-3",
      title: "الأسرة والمنزل",
      description: "تعلم مفردات الأسرة وأجزاء المنزل بالبولندية",
      vocabulary: [
        { word: "Mama", translation: "أم", phonetic: "/ˈmama/", example: "Moja mama jest miła.", exampleTranslation: "أمي طيبة." },
        { word: "Tata", translation: "أب", phonetic: "/ˈtata/", example: "Mój tata jest lekarzem.", exampleTranslation: "أبي طبيب." },
        { word: "Brat", translation: "أخ", phonetic: "/brat/", example: "Mam jednego brata.", exampleTranslation: "لدي أخ واحد." },
        { word: "Siostra", translation: "أخت", phonetic: "/ˈɕɔstra/", example: "Moja siostra jest mądra.", exampleTranslation: "أختي ذكية." },
        { word: "Rodzina", translation: "عائلة", phonetic: "/rɔˈdʑina/", example: "Kocham moją rodzinę.", exampleTranslation: "أحب عائلتي." },
        { word: "Dom", translation: "منزل", phonetic: "/dɔm/", example: "Mieszkamy w dużym domu.", exampleTranslation: "نعيش في منزل كبير." },
        { word: "Pokój", translation: "غرفة", phonetic: "/ˈpɔkuj/", example: "Mój pokój jest czysty.", exampleTranslation: "غرفتي نظيفة." },
        { word: "Kuchnia", translation: "مطبخ", phonetic: "/ˈkuxɲa/", example: "Mama jest w kuchni.", exampleTranslation: "أمي في المطبخ." },
        { word: "Sypialnia", translation: "غرفة النوم", phonetic: "/sɨˈpʲalɲa/", example: "Śpię w sypialni.", exampleTranslation: "أنام في غرفة النوم." },
        { word: "Łazienka", translation: "حمام", phonetic: "/waˈʑɛŋka/", example: "Łazienka jest czysta.", exampleTranslation: "الحمام نظيف." },
        { word: "Ogród", translation: "حديقة", phonetic: "/ˈɔɡrut/", example: "Mamy piękny ogród.", exampleTranslation: "لدينا حديقة جميلة." },
        { word: "Drzwi", translation: "باب", phonetic: "/dʐvi/", example: "Zamknij drzwi.", exampleTranslation: "أغلق الباب." },
        { word: "Okno", translation: "نافذة", phonetic: "/ˈɔknɔ/", example: "Otwórz okno.", exampleTranslation: "افتح النافذة." },
        { word: "Stół", translation: "طاولة", phonetic: "/stuw/", example: "Książka jest na stole.", exampleTranslation: "الكتاب على الطاولة." },
        { word: "Krzesło", translation: "كرسي", phonetic: "/ˈkʂɛswɔ/", example: "Usiądź na krześle.", exampleTranslation: "اجلس على الكرسي." }
      ],
      grammar: [
        {
          title: "حروف الملكية",
          explanation: "للتعبير عن الملكية: mój/moja/moje (لي), twój/twoja/twoje (لك), jego (له), jej (لها)",
          examples: ["Mój dom (بيتي)", "Moja rodzina (عائلتي)", "Twój pokój (غرفتك)"]
        }
      ],
      exercises: [
        { type: "multiple-choice", question: "ما معنى 'Rodzina'؟", options: ["منزل", "غرفة", "عائلة", "حديقة"], answer: "عائلة", explanation: "'Rodzina' تعني عائلة بالبولندية." },
        { type: "fill-blank", question: "Mój ___ jest czysty. (غرفتي نظيفة)", answer: "pokój", explanation: "'Pokój' تعني غرفة بالبولندية." },
        { type: "multiple-choice", question: "ما معنى 'Kuchnia'؟", options: ["حمام", "غرفة النوم", "مطبخ", "حديقة"], answer: "مطبخ", explanation: "'Kuchnia' تعني مطبخ بالبولندية." },
        { type: "matching", question: "طابق أفراد الأسرة", pairs: [["Mama", "أم"], ["Tata", "أب"], ["Brat", "أخ"], ["Siostra", "أخت"]], answer: ["Mama-أم", "Tata-أب", "Brat-أخ", "Siostra-أخت"], explanation: "أفراد الأسرة بالبولندية." },
        { type: "fill-blank", question: "Kocham moją ___. (أحب عائلتي)", answer: "rodzinę", explanation: "'Rodzinę' هي صيغة المفعول به لـ rodzina." },
        { type: "multiple-choice", question: "ما معنى 'Ogród'؟", options: ["غرفة", "مطبخ", "حديقة", "حمام"], answer: "حديقة", explanation: "'Ogród' تعني حديقة بالبولندية." }
      ]
    }
  ]
});

// ==================== CZECH ====================
LANGUAGES_DATA.push({
  id: "cs",
  name: "التشيكية",
  nativeName: "Čeština",
  flag: "🇨🇿",
  difficulty: "intermediate",
  color: "#D7263D",
  gradient: "linear-gradient(135deg, #D7263D, #1B4F72)",
  description: "تعلم التشيكية لغة قلب أوروبا وبراغ العريقة",
  lessons: [
    {
      id: "cs-lesson-1",
      title: "التحيات الأساسية",
      description: "تعلم كيفية التحية والتعريف بنفسك بالتشيكية",
      vocabulary: [
        { word: "Ahoj", translation: "مرحباً", phonetic: "/ˈahoj/", example: "Ahoj, jak se máš?", exampleTranslation: "مرحباً، كيف حالك؟" },
        { word: "Dobrý den", translation: "صباح الخير / مرحباً رسمي", phonetic: "/ˈdobriː dɛn/", example: "Dobrý den, pane!", exampleTranslation: "مرحباً يا سيدي!" },
        { word: "Dobré ráno", translation: "صباح الخير", phonetic: "/ˈdobreː ˈraːno/", example: "Dobré ráno, všichni!", exampleTranslation: "صباح الخير للجميع!" },
        { word: "Na shledanou", translation: "وداعاً", phonetic: "/na ˈsxlɛdanou/", example: "Na shledanou, na zítra!", exampleTranslation: "وداعاً، أراك غداً!" },
        { word: "Prosím", translation: "من فضلك", phonetic: "/ˈprosiːm/", example: "Prosím, pomoz mi.", exampleTranslation: "من فضلك، ساعدني." },
        { word: "Děkuji", translation: "شكراً", phonetic: "/ˈɟɛkuji/", example: "Děkuji moc!", exampleTranslation: "شكراً جزيلاً!" },
        { word: "Promiňte", translation: "آسف / عفواً", phonetic: "/ˈpromiɲtɛ/", example: "Promiňte za zpoždění.", exampleTranslation: "آسف على التأخير." },
        { word: "Ano", translation: "نعم", phonetic: "/ˈano/", example: "Ano, rozumím.", exampleTranslation: "نعم، أفهم." },
        { word: "Ne", translation: "لا", phonetic: "/nɛ/", example: "Ne, děkuji.", exampleTranslation: "لا، شكراً." },
        { word: "Jak se máš?", translation: "كيف حالك؟", phonetic: "/jak sɛ maːʃ/", example: "Jak se máš dnes?", exampleTranslation: "كيف حالك اليوم؟" },
        { word: "Dobře", translation: "بخير / جيد", phonetic: "/ˈdobrʒɛ/", example: "Dobře, děkuji!", exampleTranslation: "بخير، شكراً!" },
        { word: "Jmenuji se", translation: "اسمي", phonetic: "/ˈjmɛnuji sɛ/", example: "Jmenuji se Ahmed.", exampleTranslation: "اسمي أحمد." },
        { word: "Těší mě", translation: "سعيد بلقائك", phonetic: "/ˈtɛʃiː mɲɛ/", example: "Těší mě vás poznat!", exampleTranslation: "سعيد بلقائك!" },
        { word: "Odkud jsi?", translation: "من أين أنت؟", phonetic: "/ˈodkud jsi/", example: "Odkud jsi?", exampleTranslation: "من أين أنت؟" },
        { word: "Jsem z", translation: "أنا من", phonetic: "/jsɛm z/", example: "Jsem z Egypta.", exampleTranslation: "أنا من مصر." }
      ],
      grammar: [
        {
          title: "الفعل být (أكون)",
          explanation: "الفعل الأساسي: jsem (أنا), jsi (أنت), je (هو/هي), jsme (نحن), jste (أنتم), jsou (هم)",
          examples: ["Jsem student. (أنا طالب)", "Ona je lékařka. (هي طبيبة)", "Jsme přátelé. (نحن أصدقاء)"]
        },
        {
          title: "الضمائر الشخصية",
          explanation: "الضمائر: já (أنا), ty (أنت), on/ona (هو/هي), my (نحن), vy (أنتم), oni/ony (هم)",
          examples: ["Já jsem Ahmed. (أنا أحمد)", "Ty jsi můj přítel. (أنت صديقي)", "On je učitel. (هو مدرس)"]
        }
      ],
      exercises: [
        { type: "multiple-choice", question: "ما معنى 'Děkuji'؟", options: ["مرحباً", "وداعاً", "شكراً", "آسف"], answer: "شكراً", explanation: "'Děkuji' تعني شكراً بالتشيكية." },
        { type: "multiple-choice", question: "كيف تقول 'مرحباً' بشكل غير رسمي بالتشيكية؟", options: ["Dobrý den", "Ahoj", "Na shledanou", "Dobré ráno"], answer: "Ahoj", explanation: "'Ahoj' هي التحية غير الرسمية بالتشيكية." },
        { type: "fill-blank", question: "Jmenuji ___ Ahmed. (اسمي أحمد)", answer: "se", explanation: "'Jmenuji se' تعني اسمي بالتشيكية." },
        { type: "multiple-choice", question: "ما معنى 'Ano'؟", options: ["لا", "نعم", "ربما", "أحياناً"], answer: "نعم", explanation: "'Ano' تعني نعم بالتشيكية." },
        { type: "fill-blank", question: "Jsem ___ Egypta. (أنا من مصر)", answer: "z", explanation: "'z' تعني 'من' للتعبير عن الأصل بالتشيكية." },
        { type: "matching", question: "طابق التحيات التشيكية", pairs: [["Ahoj", "مرحباً"], ["Děkuji", "شكراً"], ["Ano", "نعم"], ["Ne", "لا"]], answer: ["Ahoj-مرحباً", "Děkuji-شكراً", "Ano-نعم", "Ne-لا"], explanation: "التحيات الأساسية بالتشيكية." }
      ]
    },
    {
      id: "cs-lesson-2",
      title: "الأرقام والألوان",
      description: "تعلم الأرقام والألوان بالتشيكية",
      vocabulary: [
        { word: "Jeden", translation: "واحد", phonetic: "/ˈjɛdɛn/", example: "Mám jednu kočku.", exampleTranslation: "لدي قطة واحدة." },
        { word: "Dva", translation: "اثنان", phonetic: "/dva/", example: "Mám dva psy.", exampleTranslation: "لدي كلبان." },
        { word: "Tři", translation: "ثلاثة", phonetic: "/tʃrʒi/", example: "Tři knihy.", exampleTranslation: "ثلاثة كتب." },
        { word: "Čtyři", translation: "أربعة", phonetic: "/ˈtʃtɨrʒi/", example: "Čtyři roční období.", exampleTranslation: "أربعة فصول." },
        { word: "Pět", translation: "خمسة", phonetic: "/pjɛt/", example: "Pět prstů.", exampleTranslation: "خمسة أصابع." },
        { word: "Deset", translation: "عشرة", phonetic: "/ˈdɛsɛt/", example: "Deset minut.", exampleTranslation: "عشر دقائق." },
        { word: "Červená", translation: "أحمر", phonetic: "/ˈtʃɛrvɛnaː/", example: "Červené jablko.", exampleTranslation: "تفاحة حمراء." },
        { word: "Modrá", translation: "أزرق", phonetic: "/ˈmodraː/", example: "Modré nebe.", exampleTranslation: "سماء زرقاء." },
        { word: "Zelená", translation: "أخضر", phonetic: "/ˈzɛlɛnaː/", example: "Zelená tráva.", exampleTranslation: "عشب أخضر." },
        { word: "Žlutá", translation: "أصفر", phonetic: "/ˈʒlutaː/", example: "Žluté slunce.", exampleTranslation: "شمس صفراء." },
        { word: "Bílá", translation: "أبيض", phonetic: "/ˈbiːlaː/", example: "Bílý sníh.", exampleTranslation: "ثلج أبيض." },
        { word: "Černá", translation: "أسود", phonetic: "/ˈtʃɛrnaː/", example: "Černá kočka.", exampleTranslation: "قطة سوداء." },
        { word: "Velký", translation: "كبير", phonetic: "/ˈvɛlkiː/", example: "Velký dům.", exampleTranslation: "بيت كبير." },
        { word: "Malý", translation: "صغير", phonetic: "/ˈmaliː/", example: "Malý pes.", exampleTranslation: "كلب صغير." },
        { word: "Krásný", translation: "جميل", phonetic: "/ˈkraːsniː/", example: "Krásný den!", exampleTranslation: "يوم جميل!" }
      ],
      grammar: [
        {
          title: "الصفات في التشيكية",
          explanation: "الصفات تتغير حسب الجنس: -ý/-í للمذكر، -á للمؤنث، -é للمحايد",
          examples: ["Velký dům (بيت كبير - مذكر)", "Velká rodina (عائلة كبيرة - مؤنث)", "Velké město (مدينة كبيرة - محايد)"]
        }
      ],
      exercises: [
        { type: "multiple-choice", question: "ما معنى 'Červená'؟", options: ["أزرق", "أخضر", "أحمر", "أصفر"], answer: "أحمر", explanation: "'Červená' تعني أحمر بالتشيكية." },
        { type: "fill-blank", question: "Mám ___ psy. (لدي كلبان)", answer: "dva", explanation: "'Dva' تعني اثنان بالتشيكية." },
        { type: "multiple-choice", question: "كيف تقول 'جميل' بالتشيكية؟", options: ["Velký", "Malý", "Krásný", "Zelená"], answer: "Krásný", explanation: "'Krásný' تعني جميل بالتشيكية." },
        { type: "matching", question: "طابق الأرقام التشيكية", pairs: [["Jeden", "واحد"], ["Dva", "اثنان"], ["Tři", "ثلاثة"], ["Čtyři", "أربعة"]], answer: ["Jeden-واحد", "Dva-اثنان", "Tři-ثلاثة", "Čtyři-أربعة"], explanation: "الأرقام الأساسية بالتشيكية." },
        { type: "fill-blank", question: "Modré ___. (سماء زرقاء)", answer: "nebe", explanation: "'Nebe' تعني السماء بالتشيكية." },
        { type: "multiple-choice", question: "ما معنى 'Malý'؟", options: ["كبير", "صغير", "جميل", "قبيح"], answer: "صغير", explanation: "'Malý' تعني صغير بالتشيكية." }
      ]
    },
    {
      id: "cs-lesson-3",
      title: "الأسرة والمنزل",
      description: "تعلم مفردات الأسرة وأجزاء المنزل بالتشيكية",
      vocabulary: [
        { word: "Máma", translation: "أم", phonetic: "/ˈmaːma/", example: "Moje máma je hodná.", exampleTranslation: "أمي طيبة." },
        { word: "Táta", translation: "أب", phonetic: "/ˈtaːta/", example: "Můj táta je lékař.", exampleTranslation: "أبي طبيب." },
        { word: "Bratr", translation: "أخ", phonetic: "/ˈbratr/", example: "Mám jednoho bratra.", exampleTranslation: "لدي أخ واحد." },
        { word: "Sestra", translation: "أخت", phonetic: "/ˈsɛstra/", example: "Moje sestra je chytrá.", exampleTranslation: "أختي ذكية." },
        { word: "Rodina", translation: "عائلة", phonetic: "/ˈrodina/", example: "Miluji svou rodinu.", exampleTranslation: "أحب عائلتي." },
        { word: "Dům", translation: "منزل", phonetic: "/duːm/", example: "Bydlíme ve velkém domě.", exampleTranslation: "نعيش في منزل كبير." },
        { word: "Pokoj", translation: "غرفة", phonetic: "/ˈpokoi/", example: "Můj pokoj je čistý.", exampleTranslation: "غرفتي نظيفة." },
        { word: "Kuchyně", translation: "مطبخ", phonetic: "/ˈkuxɨɲɛ/", example: "Máma je v kuchyni.", exampleTranslation: "أمي في المطبخ." },
        { word: "Ložnice", translation: "غرفة النوم", phonetic: "/ˈloʒɲitsɛ/", example: "Spím v ložnici.", exampleTranslation: "أنام في غرفة النوم." },
        { word: "Koupelna", translation: "حمام", phonetic: "/ˈkoupɛlna/", example: "Koupelna je čistá.", exampleTranslation: "الحمام نظيف." },
        { word: "Zahrada", translation: "حديقة", phonetic: "/ˈzahrada/", example: "Máme krásnou zahradu.", exampleTranslation: "لدينا حديقة جميلة." },
        { word: "Dveře", translation: "باب", phonetic: "/ˈdvɛrʒɛ/", example: "Zavři dveře.", exampleTranslation: "أغلق الباب." },
        { word: "Okno", translation: "نافذة", phonetic: "/ˈokno/", example: "Otevři okno.", exampleTranslation: "افتح النافذة." },
        { word: "Stůl", translation: "طاولة", phonetic: "/stuːl/", example: "Kniha je na stole.", exampleTranslation: "الكتاب على الطاولة." },
        { word: "Židle", translation: "كرسي", phonetic: "/ˈʒidlɛ/", example: "Sedni si na židli.", exampleTranslation: "اجلس على الكرسي." }
      ],
      grammar: [
        {
          title: "حروف الملكية",
          explanation: "للتعبير عن الملكية: můj/moje (لي), tvůj/tvoje (لك), jeho (له), její (لها)",
          examples: ["Můj dům (بيتي)", "Moje rodina (عائلتي)", "Tvůj pokoj (غرفتك)"]
        }
      ],
      exercises: [
        { type: "multiple-choice", question: "ما معنى 'Rodina'؟", options: ["منزل", "غرفة", "عائلة", "حديقة"], answer: "عائلة", explanation: "'Rodina' تعني عائلة بالتشيكية." },
        { type: "fill-blank", question: "Můj ___ je čistý. (غرفتي نظيفة)", answer: "pokoj", explanation: "'Pokoj' تعني غرفة بالتشيكية." },
        { type: "multiple-choice", question: "ما معنى 'Kuchyně'؟", options: ["حمام", "غرفة النوم", "مطبخ", "حديقة"], answer: "مطبخ", explanation: "'Kuchyně' تعني مطبخ بالتشيكية." },
        { type: "matching", question: "طابق أفراد الأسرة", pairs: [["Máma", "أم"], ["Táta", "أب"], ["Bratr", "أخ"], ["Sestra", "أخت"]], answer: ["Máma-أم", "Táta-أب", "Bratr-أخ", "Sestra-أخت"], explanation: "أفراد الأسرة بالتشيكية." },
        { type: "fill-blank", question: "Miluji svou ___. (أحب عائلتي)", answer: "rodinu", explanation: "'Rodinu' هي صيغة المفعول به لـ rodina." },
        { type: "multiple-choice", question: "ما معنى 'Zahrada'؟", options: ["غرفة", "مطبخ", "حديقة", "حمام"], answer: "حديقة", explanation: "'Zahrada' تعني حديقة بالتشيكية." }
      ]
    }
  ]
});

// ==================== ARABIC ====================
LANGUAGES_DATA.push({
  id: "ar",
  name: "العربية",
  nativeName: "العربية",
  flag: "🇸🇦",
  difficulty: "advanced",
  color: "#16A34A",
  gradient: "linear-gradient(135deg, #16A34A, #064E3B)",
  description: "تعلم العربية الفصحى لغة القرآن والحضارة",
  lessons: [
    {
      id: "ar-lesson-1",
      title: "الحروف الأبجدية",
      description: "تعلم الحروف العربية الأساسية",
      vocabulary: [
        { word: "أ - ألف", translation: "Alef", phonetic: "/ʔalif/", example: "أسد", exampleTranslation: "Lion" },
        { word: "ب - باء", translation: "Ba", phonetic: "/baːʔ/", example: "بيت", exampleTranslation: "House" },
        { word: "ت - تاء", translation: "Ta", phonetic: "/taːʔ/", example: "تفاحة", exampleTranslation: "Apple" },
        { word: "ج - جيم", translation: "Jim", phonetic: "/dʒiːm/", example: "جمل", exampleTranslation: "Camel" },
        { word: "د - دال", translation: "Dal", phonetic: "/daːl/", example: "دار", exampleTranslation: "Home" },
        { word: "ر - راء", translation: "Ra", phonetic: "/raːʔ/", example: "رجل", exampleTranslation: "Man" },
        { word: "س - سين", translation: "Sin", phonetic: "/siːn/", example: "سماء", exampleTranslation: "Sky" },
        { word: "ع - عين", translation: "Ain", phonetic: "/ʕayn/", example: "عين", exampleTranslation: "Eye" },
        { word: "ف - فاء", translation: "Fa", phonetic: "/faːʔ/", example: "فيل", exampleTranslation: "Elephant" },
        { word: "ق - قاف", translation: "Qaf", phonetic: "/qaːf/", example: "قلب", exampleTranslation: "Heart" },
        { word: "ك - كاف", translation: "Kaf", phonetic: "/kaːf/", example: "كتاب", exampleTranslation: "Book" },
        { word: "ل - لام", translation: "Lam", phonetic: "/laːm/", example: "ليل", exampleTranslation: "Night" },
        { word: "م - ميم", translation: "Mim", phonetic: "/miːm/", example: "ماء", exampleTranslation: "Water" },
        { word: "ن - نون", translation: "Nun", phonetic: "/nuːn/", example: "نور", exampleTranslation: "Light" },
        { word: "ه - هاء", translation: "Ha", phonetic: "/haːʔ/", example: "هواء", exampleTranslation: "Air" }
      ],
      grammar: [
        { title: "الجملة الاسمية", explanation: "الجملة الاسمية تتكون من مبتدأ وخبر بدون فعل", examples: ["البيت كبير", "الطالب مجتهد", "السماء زرقاء"] },
        { title: "التعريف والتنكير", explanation: "نضيف 'ال' للتعريف: كتاب → الكتاب", examples: ["كتاب → الكتاب", "بيت → البيت", "ولد → الولد"] }
      ],
      exercises: [
        { type: "multiple-choice", question: "ما هو حرف 'Ba'؟", options: ["أ", "ب", "ت", "ج"], answer: "ب", explanation: "حرف الباء هو الحرف الثاني في الأبجدية العربية." },
        { type: "multiple-choice", question: "ما معنى 'كتاب'؟", options: ["House", "Book", "Water", "Sky"], answer: "Book", explanation: "كتاب تعني Book بالإنجليزية." },
        { type: "fill-blank", question: "البيت ___ (The house is big)", answer: "كبير", explanation: "كبير تعني big." },
        { type: "matching", question: "طابق الحروف", pairs: [["أ", "Alef"], ["ب", "Ba"], ["ت", "Ta"], ["ج", "Jim"]], answer: ["أ-Alef", "ب-Ba", "ت-Ta", "ج-Jim"], explanation: "الحروف الأبجدية الأولى." },
        { type: "fill-blank", question: "___ كتاب (The book)", answer: "ال", explanation: "نضيف ال للتعريف." },
        { type: "multiple-choice", question: "ما معنى 'سماء'؟", options: ["Water", "Sky", "Earth", "Fire"], answer: "Sky", explanation: "سماء تعني Sky." }
      ]
    }
  ]
});

// ==================== JAPANESE ====================
LANGUAGES_DATA.push({
  id: "ja",
  name: "اليابانية",
  nativeName: "日本語",
  flag: "🇯🇵",
  difficulty: "advanced",
  color: "#DC2626",
  gradient: "linear-gradient(135deg, #DC2626, #7F1D1D)",
  description: "تعلم اليابانية لغة الساموراي والتكنولوجيا",
  lessons: [
    {
      id: "ja-lesson-1",
      title: "التحيات الأساسية",
      description: "تعلم التحيات اليابانية الأساسية",
      vocabulary: [
        { word: "こんにちは", translation: "مرحباً", phonetic: "/konnichiwa/", example: "こんにちは、元気ですか？", exampleTranslation: "مرحباً، كيف حالك؟" },
        { word: "おはようございます", translation: "صباح الخير", phonetic: "/ohayou gozaimasu/", example: "おはようございます！", exampleTranslation: "صباح الخير!" },
        { word: "こんばんは", translation: "مساء الخير", phonetic: "/konbanwa/", example: "こんばんは、みなさん！", exampleTranslation: "مساء الخير للجميع!" },
        { word: "さようなら", translation: "وداعاً", phonetic: "/sayounara/", example: "さようなら、またね！", exampleTranslation: "وداعاً، أراك لاحقاً!" },
        { word: "ありがとう", translation: "شكراً", phonetic: "/arigatou/", example: "ありがとうございます！", exampleTranslation: "شكراً جزيلاً!" },
        { word: "すみません", translation: "عفواً / آسف", phonetic: "/sumimasen/", example: "すみません、どこですか？", exampleTranslation: "عفواً، أين هو؟" },
        { word: "はい", translation: "نعم", phonetic: "/hai/", example: "はい、わかりました。", exampleTranslation: "نعم، فهمت." },
        { word: "いいえ", translation: "لا", phonetic: "/iie/", example: "いいえ、けっこうです。", exampleTranslation: "لا، شكراً." },
        { word: "わたしは", translation: "أنا", phonetic: "/watashi wa/", example: "わたしはアフメドです。", exampleTranslation: "أنا أحمد." },
        { word: "おなまえは？", translation: "ما اسمك؟", phonetic: "/onamae wa/", example: "おなまえはなんですか？", exampleTranslation: "ما اسمك؟" },
        { word: "どうぞよろしく", translation: "سعيد بلقائك", phonetic: "/douzo yoroshiku/", example: "どうぞよろしくお願いします！", exampleTranslation: "سعيد بلقائك!" },
        { word: "げんきですか？", translation: "كيف حالك؟", phonetic: "/genki desu ka/", example: "げんきですか？", exampleTranslation: "كيف حالك؟" },
        { word: "げんきです", translation: "أنا بخير", phonetic: "/genki desu/", example: "はい、げんきです！", exampleTranslation: "نعم، أنا بخير!" },
        { word: "ありがとうございます", translation: "شكراً جزيلاً", phonetic: "/arigatou gozaimasu/", example: "ありがとうございます！", exampleTranslation: "شكراً جزيلاً!" },
        { word: "どういたしまして", translation: "عفواً / بكل سرور", phonetic: "/dou itashimashite/", example: "どういたしまして！", exampleTranslation: "عفواً / بكل سرور!" }
      ],
      grammar: [
        { title: "جملة اسم + です", explanation: "للتعريف بالنفس نستخدم: اسم + です (desu)", examples: ["わたしはアフメドです (أنا أحمد)", "これはほんです (هذا كتاب)"] },
        { title: "السؤال بـ か", explanation: "نضيف か في نهاية الجملة للسؤال", examples: ["げんきですか？ (هل أنت بخير؟)", "にほんごですか？ (هل هذه يابانية؟)"] }
      ],
      exercises: [
        { type: "multiple-choice", question: "ما معنى 'ありがとう'؟", options: ["مرحباً", "وداعاً", "شكراً", "آسف"], answer: "شكراً", explanation: "'ありがとう' تعني شكراً باليابانية." },
        { type: "multiple-choice", question: "كيف تقول 'صباح الخير' باليابانية؟", options: ["こんにちは", "おはようございます", "こんばんは", "さようなら"], answer: "おはようございます", explanation: "'おはようございます' تعني صباح الخير." },
        { type: "fill-blank", question: "わたしは ___ です。(أنا أحمد)", answer: "アフメド", explanation: "نضع الاسم بين わたしは و です." },
        { type: "multiple-choice", question: "ما معنى 'はい'؟", options: ["لا", "نعم", "ربما", "أحياناً"], answer: "نعم", explanation: "'はい' تعني نعم باليابانية." },
        { type: "matching", question: "طابق التحيات اليابانية", pairs: [["こんにちは", "مرحباً"], ["ありがとう", "شكراً"], ["はい", "نعم"], ["いいえ", "لا"]], answer: ["こんにちは-مرحباً", "ありがとう-شكراً", "はい-نعم", "いいえ-لا"], explanation: "التحيات الأساسية باليابانية." },
        { type: "fill-blank", question: "げんき ___ か？ (كيف حالك؟)", answer: "です", explanation: "نستخدم です قبل か للسؤال." }
      ]
    }
  ]
});
