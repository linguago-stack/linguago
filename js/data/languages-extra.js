// LinguaGo - Extra Languages (Globe pins)

LANGUAGES_DATA.push({
  id: "ru", name: "الروسية", nativeName: "Русский", flag: "🇷🇺",
  difficulty: "advanced", color: "#8B5CF6",
  gradient: "linear-gradient(135deg, #8B5CF6, #EC4899)",
  description: "تعلم الروسية لغة الأدب والفضاء والثقافة العريقة",
  lessons: [{
    id: "ru-lesson-1", title: "التحيات الروسية", description: "تعلم التحيات الأساسية بالروسية",
    vocabulary: [
      { word: "Привет", translation: "مرحباً", phonetic: "/privet/", example: "Привет, как дела?", exampleTranslation: "مرحباً، كيف حالك؟" },
      { word: "Спасибо", translation: "شكراً", phonetic: "/spasibo/", example: "Большое спасибо!", exampleTranslation: "شكراً جزيلاً!" },
      { word: "Да", translation: "نعم", phonetic: "/da/", example: "Да, я понимаю.", exampleTranslation: "نعم، أفهم." },
      { word: "Нет", translation: "لا", phonetic: "/nyet/", example: "Нет, спасибо.", exampleTranslation: "لا، شكراً." },
      { word: "Меня зовут", translation: "اسمي", phonetic: "/menya zovut/", example: "Меня зовут Ахмед.", exampleTranslation: "اسمي أحمد." },
      { word: "До свидания", translation: "وداعاً", phonetic: "/do svidaniya/", example: "До свидания!", exampleTranslation: "وداعاً!" },
      { word: "Доброе утро", translation: "صباح الخير", phonetic: "/dobroye utro/", example: "Доброе утро!", exampleTranslation: "صباح الخير!" },
      { word: "Пожалуйста", translation: "من فضلك", phonetic: "/pozhaluysta/", example: "Пожалуйста, помогите.", exampleTranslation: "من فضلك ساعدني." },
      { word: "Извините", translation: "آسف", phonetic: "/izvinite/", example: "Извините!", exampleTranslation: "آسف!" },
      { word: "Как дела?", translation: "كيف حالك؟", phonetic: "/kak dela/", example: "Как дела сегодня?", exampleTranslation: "كيف حالك اليوم؟" }
    ],
    grammar: [{ title: "الجملة الاسمية", explanation: "الفعل быть لا يُستخدم في الحاضر", examples: ["Я студент (أنا طالب)", "Он врач (هو طبيب)"] }],
    exercises: [
      { type: "multiple-choice", question: "ما معنى 'Спасибо'؟", options: ["مرحباً", "شكراً", "وداعاً", "نعم"], answer: "شكراً", explanation: "Спасибо تعني شكراً." },
      { type: "fill-blank", question: "___ зовут Ахмед.", answer: "Меня", explanation: "Меня зовут تعني اسمي." },
      { type: "multiple-choice", question: "ما معنى 'Да'؟", options: ["لا", "نعم", "شكراً", "مرحباً"], answer: "نعم", explanation: "Да تعني نعم." }
    ]
  }]
});

LANGUAGES_DATA.push({
  id: "ko", name: "الكورية", nativeName: "한국어", flag: "🇰🇷",
  difficulty: "advanced", color: "#06B6D4",
  gradient: "linear-gradient(135deg, #06B6D4, #3B82F6)",
  description: "تعلم الكورية لغة K-Pop والدراما والتكنولوجيا",
  lessons: [{
    id: "ko-lesson-1", title: "التحيات الكورية", description: "تعلم التحيات الأساسية بالكورية",
    vocabulary: [
      { word: "안녕하세요", translation: "مرحباً", phonetic: "/annyeonghaseyo/", example: "안녕하세요!", exampleTranslation: "مرحباً!" },
      { word: "감사합니다", translation: "شكراً", phonetic: "/gamsahamnida/", example: "감사합니다!", exampleTranslation: "شكراً جزيلاً!" },
      { word: "네", translation: "نعم", phonetic: "/ne/", example: "네, 알겠습니다.", exampleTranslation: "نعم، فهمت." },
      { word: "아니요", translation: "لا", phonetic: "/aniyo/", example: "아니요, 괜찮아요.", exampleTranslation: "لا، أنا بخير." },
      { word: "제 이름은", translation: "اسمي", phonetic: "/je ireumeun/", example: "제 이름은 아흐메드예요.", exampleTranslation: "اسمي أحمد." },
      { word: "안녕히 가세요", translation: "وداعاً", phonetic: "/annyeonghi gaseyo/", example: "안녕히 가세요!", exampleTranslation: "وداعاً!" },
      { word: "미안합니다", translation: "آسف", phonetic: "/mianhamnida/", example: "미안합니다!", exampleTranslation: "أنا آسف!" },
      { word: "좋아요", translation: "جيد", phonetic: "/joayo/", example: "한국어 좋아요!", exampleTranslation: "الكورية جيدة!" },
      { word: "반갑습니다", translation: "سعيد بلقائك", phonetic: "/bangapseumnida/", example: "반갑습니다!", exampleTranslation: "سعيد بلقائك!" },
      { word: "어떻게 지내세요?", translation: "كيف حالك؟", phonetic: "/eotteoke jinaeseyo/", example: "어떻게 지내세요?", exampleTranslation: "كيف حالك؟" }
    ],
    grammar: [{ title: "بنية الجملة الكورية SOV", explanation: "الكورية: فاعل + مفعول + فعل", examples: ["저는 학생이에요 (أنا طالب)", "한국어를 공부해요 (أدرس الكورية)"] }],
    exercises: [
      { type: "multiple-choice", question: "ما معنى '감사합니다'؟", options: ["مرحباً", "وداعاً", "شكراً", "آسف"], answer: "شكراً", explanation: "감사합니다 تعني شكراً." },
      { type: "multiple-choice", question: "ما معنى '네'؟", options: ["لا", "نعم", "شكراً", "مرحباً"], answer: "نعم", explanation: "네 تعني نعم." },
      { type: "fill-blank", question: "제 이름은 ___ 예요.", answer: "아흐메드", explanation: "نضع الاسم بعد 이름은." }
    ]
  }]
});

LANGUAGES_DATA.push({
  id: "it", name: "الإيطالية", nativeName: "Italiano", flag: "🇮🇹",
  difficulty: "intermediate", color: "#10B981",
  gradient: "linear-gradient(135deg, #10B981, #059669)",
  description: "تعلم الإيطالية لغة الفن والموضة والمطبخ الشهير",
  lessons: [{
    id: "it-lesson-1", title: "التحيات الإيطالية", description: "تعلم التحيات الأساسية بالإيطالية",
    vocabulary: [
      { word: "Ciao", translation: "مرحباً / وداعاً", phonetic: "/tʃao/", example: "Ciao, come stai?", exampleTranslation: "مرحباً، كيف حالك؟" },
      { word: "Buongiorno", translation: "صباح الخير", phonetic: "/bwondʒorno/", example: "Buongiorno!", exampleTranslation: "صباح الخير!" },
      { word: "Grazie", translation: "شكراً", phonetic: "/ˈɡrattsje/", example: "Grazie mille!", exampleTranslation: "شكراً جزيلاً!" },
      { word: "Prego", translation: "عفواً", phonetic: "/ˈprɛɡo/", example: "Prego!", exampleTranslation: "عفواً!" },
      { word: "Si", translation: "نعم", phonetic: "/si/", example: "Si, capisco.", exampleTranslation: "نعم، أفهم." },
      { word: "No", translation: "لا", phonetic: "/no/", example: "No, grazie.", exampleTranslation: "لا، شكراً." },
      { word: "Mi chiamo", translation: "اسمي", phonetic: "/mi ˈkjamo/", example: "Mi chiamo Ahmed.", exampleTranslation: "اسمي أحمد." },
      { word: "Arrivederci", translation: "وداعاً", phonetic: "/arrivedertʃi/", example: "Arrivederci!", exampleTranslation: "وداعاً!" },
      { word: "Per favore", translation: "من فضلك", phonetic: "/per faˈvore/", example: "Per favore, aiutami.", exampleTranslation: "من فضلك ساعدني." },
      { word: "Come stai?", translation: "كيف حالك؟", phonetic: "/ˈkome ˈstai/", example: "Come stai oggi?", exampleTranslation: "كيف حالك اليوم؟" }
    ],
    grammar: [{ title: "الفعل Essere", explanation: "sono (أنا), sei (أنت), e (هو/هي)", examples: ["Sono studente (أنا طالب)", "Lei e bella (هي جميلة)"] }],
    exercises: [
      { type: "multiple-choice", question: "ما معنى 'Grazie'؟", options: ["مرحباً", "شكراً", "وداعاً", "نعم"], answer: "شكراً", explanation: "Grazie تعني شكراً." },
      { type: "fill-blank", question: "Mi ___ Ahmed.", answer: "chiamo", explanation: "Mi chiamo تعني اسمي." },
      { type: "multiple-choice", question: "ما معنى 'Buongiorno'؟", options: ["مساء الخير", "صباح الخير", "وداعاً", "شكراً"], answer: "صباح الخير", explanation: "Buongiorno تعني صباح الخير." }
    ]
  }]
});

LANGUAGES_DATA.push({
  id: "pt", name: "البرتغالية", nativeName: "Português", flag: "🇧🇷",
  difficulty: "intermediate", color: "#22C55E",
  gradient: "linear-gradient(135deg, #22C55E, #16A34A)",
  description: "تعلم البرتغالية لغة البرازيل وأفريقيا",
  lessons: [{
    id: "pt-lesson-1", title: "التحيات البرتغالية", description: "تعلم التحيات الأساسية بالبرتغالية",
    vocabulary: [
      { word: "Ola", translation: "مرحباً", phonetic: "/oˈla/", example: "Ola, tudo bem?", exampleTranslation: "مرحباً، كيف حالك؟" },
      { word: "Obrigado", translation: "شكراً", phonetic: "/obriˈɡadu/", example: "Muito obrigado!", exampleTranslation: "شكراً جزيلاً!" },
      { word: "Sim", translation: "نعم", phonetic: "/sĩ/", example: "Sim, entendo.", exampleTranslation: "نعم، أفهم." },
      { word: "Nao", translation: "لا", phonetic: "/nɐ̃w/", example: "Nao, obrigado.", exampleTranslation: "لا، شكراً." },
      { word: "Meu nome e", translation: "اسمي", phonetic: "/mew ˈnomi ɛ/", example: "Meu nome e Ahmed.", exampleTranslation: "اسمي أحمد." },
      { word: "Tchau", translation: "وداعاً", phonetic: "/tʃaw/", example: "Tchau!", exampleTranslation: "وداعاً!" },
      { word: "Bom dia", translation: "صباح الخير", phonetic: "/bõ ˈdʒia/", example: "Bom dia!", exampleTranslation: "صباح الخير!" },
      { word: "Por favor", translation: "من فضلك", phonetic: "/pur faˈvor/", example: "Por favor, ajude-me.", exampleTranslation: "من فضلك ساعدني." },
      { word: "Desculpe", translation: "آسف", phonetic: "/desˈkulpe/", example: "Desculpe!", exampleTranslation: "آسف!" },
      { word: "Como vai?", translation: "كيف حالك؟", phonetic: "/ˈkomu vaj/", example: "Como vai voce?", exampleTranslation: "كيف حالك؟" }
    ],
    grammar: [{ title: "الفعل Ser", explanation: "sou (أنا), es (أنت), e (هو/هي)", examples: ["Sou estudante (أنا طالب)", "Ela e bonita (هي جميلة)"] }],
    exercises: [
      { type: "multiple-choice", question: "ما معنى 'Obrigado'؟", options: ["مرحباً", "شكراً", "وداعاً", "نعم"], answer: "شكراً", explanation: "Obrigado تعني شكراً." },
      { type: "fill-blank", question: "Meu ___ e Ahmed.", answer: "nome", explanation: "nome تعني اسم." },
      { type: "multiple-choice", question: "ما معنى 'Sim'؟", options: ["لا", "نعم", "شكراً", "مرحباً"], answer: "نعم", explanation: "Sim تعني نعم." }
    ]
  }]
});
