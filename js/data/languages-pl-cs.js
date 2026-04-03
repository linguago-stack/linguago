// Extra lessons for Polish and Czech

// ── Polish: Lesson 4 - Food & Drinks ──
(function() {
  const pl = LANGUAGES_DATA.find(l => l.id === 'pl');
  if (!pl) return;
  pl.lessons.push({
    id: "pl-lesson-4",
    title: "الطعام والمشروبات",
    description: "تعلم أسماء الأطعمة والمشروبات الشائعة بالبولندية",
    vocabulary: [
      { word: "Chleb", translation: "خبز", phonetic: "/xlɛp/", example: "Chcę chleb, proszę.", exampleTranslation: "أريد خبزاً من فضلك." },
      { word: "Woda", translation: "ماء", phonetic: "/ˈvɔda/", example: "Poproszę szklankę wody.", exampleTranslation: "أريد كوب ماء من فضلك." },
      { word: "Kawa", translation: "قهوة", phonetic: "/ˈkava/", example: "Lubię kawę z mlekiem.", exampleTranslation: "أحب القهوة بالحليب." },
      { word: "Herbata", translation: "شاي", phonetic: "/xɛrˈbata/", example: "Herbata jest gorąca.", exampleTranslation: "الشاي ساخن." },
      { word: "Mleko", translation: "حليب", phonetic: "/ˈmlɛkɔ/", example: "Dzieci piją mleko.", exampleTranslation: "الأطفال يشربون الحليب." },
      { word: "Mięso", translation: "لحم", phonetic: "/ˈmʲɛɲsɔ/", example: "Lubię mięso z warzywami.", exampleTranslation: "أحب اللحم مع الخضروات." },
      { word: "Ryba", translation: "سمك", phonetic: "/ˈrɨba/", example: "Ryba jest świeża.", exampleTranslation: "السمك طازج." },
      { word: "Warzywa", translation: "خضروات", phonetic: "/vaˈʐɨva/", example: "Jem dużo warzyw.", exampleTranslation: "آكل الكثير من الخضروات." },
      { word: "Owoce", translation: "فواكه", phonetic: "/ɔˈvɔtsɛ/", example: "Owoce są zdrowe.", exampleTranslation: "الفواكه صحية." },
      { word: "Zupa", translation: "حساء", phonetic: "/ˈzupa/", example: "Zupa jest pyszna.", exampleTranslation: "الحساء لذيذ." },
      { word: "Ser", translation: "جبن", phonetic: "/sɛr/", example: "Kanapka z serem.", exampleTranslation: "ساندويتش بالجبن." },
      { word: "Jajko", translation: "بيضة", phonetic: "/ˈjajkɔ/", example: "Jajko na śniadanie.", exampleTranslation: "بيضة على الإفطار." },
      { word: "Cukier", translation: "سكر", phonetic: "/ˈtsukʲɛr/", example: "Kawa bez cukru.", exampleTranslation: "قهوة بدون سكر." },
      { word: "Sól", translation: "ملح", phonetic: "/sul/", example: "Dodaj trochę soli.", exampleTranslation: "أضف القليل من الملح." },
      { word: "Pyszny", translation: "لذيذ", phonetic: "/ˈpɨʂnɨ/", example: "To jest bardzo pyszne!", exampleTranslation: "هذا لذيذ جداً!" }
    ],
    grammar: [
      {
        title: "فعل jeść (يأكل) وpić (يشرب)",
        explanation: "jem (أنا آكل), jesz (أنت تأكل), je (هو يأكل) | piję (أنا أشرب), pijesz (أنت تشرب), pije (هو يشرب)",
        examples: ["Jem zupę. (أنا آكل الحساء)", "Piję kawę. (أنا أشرب القهوة)", "On je mięso. (هو يأكل اللحم)"]
      }
    ],
    exercises: [
      { type: "multiple-choice", question: "ما معنى 'Woda'؟", options: ["قهوة", "شاي", "ماء", "حليب"], answer: "ماء", explanation: "'Woda' تعني ماء بالبولندية." },
      { type: "fill-blank", question: "Lubię ___ z mlekiem. (أحب القهوة بالحليب)", answer: "kawę", explanation: "'Kawę' هي صيغة المفعول به لـ kawa (قهوة)." },
      { type: "multiple-choice", question: "ما معنى 'Pyszny'؟", options: ["مر", "حامض", "لذيذ", "مالح"], answer: "لذيذ", explanation: "'Pyszny' تعني لذيذ بالبولندية." },
      { type: "matching", question: "طابق الأطعمة والمشروبات", pairs: [["Chleb", "خبز"], ["Woda", "ماء"], ["Kawa", "قهوة"], ["Mleko", "حليب"]], answer: ["Chleb-خبز", "Woda-ماء", "Kawa-قهوة", "Mleko-حليب"], explanation: "الأطعمة والمشروبات الأساسية بالبولندية." },
      { type: "fill-blank", question: "Jem dużo ___. (آكل الكثير من الخضروات)", answer: "warzyw", explanation: "'Warzyw' هي صيغة الجمع لـ warzywa (خضروات)." },
      { type: "multiple-choice", question: "كيف تقول 'سمك' بالبولندية؟", options: ["Mięso", "Ryba", "Ser", "Jajko"], answer: "Ryba", explanation: "'Ryba' تعني سمك بالبولندية." }
    ]
  });

  // ── Polish: Lesson 5 - Daily Actions ──
  pl.lessons.push({
    id: "pl-lesson-5",
    title: "الأفعال اليومية",
    description: "تعلم الأفعال الأكثر استخداماً في الحياة اليومية بالبولندية",
    vocabulary: [
      { word: "Iść", translation: "يذهب", phonetic: "/iɕtɕ/", example: "Idę do szkoły.", exampleTranslation: "أذهب إلى المدرسة." },
      { word: "Mówić", translation: "يتكلم", phonetic: "/ˈmuviɕtɕ/", example: "Mówię po polsku.", exampleTranslation: "أتكلم البولندية." },
      { word: "Rozumieć", translation: "يفهم", phonetic: "/rɔˈzumʲɛɕtɕ/", example: "Rozumiem po angielsku.", exampleTranslation: "أفهم الإنجليزية." },
      { word: "Czytać", translation: "يقرأ", phonetic: "/ˈtʂɨtatɕ/", example: "Lubię czytać książki.", exampleTranslation: "أحب قراءة الكتب." },
      { word: "Pisać", translation: "يكتب", phonetic: "/ˈpisatɕ/", example: "Piszę list.", exampleTranslation: "أكتب رسالة." },
      { word: "Słuchać", translation: "يستمع", phonetic: "/ˈswuxatɕ/", example: "Słucham muzyki.", exampleTranslation: "أستمع إلى الموسيقى." },
      { word: "Widzieć", translation: "يرى", phonetic: "/ˈvidʑɛɕtɕ/", example: "Widzę piękny zachód słońca.", exampleTranslation: "أرى غروباً جميلاً." },
      { word: "Pracować", translation: "يعمل", phonetic: "/praˈtsɔvatɕ/", example: "Pracuję w biurze.", exampleTranslation: "أعمل في المكتب." },
      { word: "Uczyć się", translation: "يتعلم", phonetic: "/ˈutʂɨtɕ ɕɛ/", example: "Uczę się polskiego.", exampleTranslation: "أتعلم البولندية." },
      { word: "Spać", translation: "ينام", phonetic: "/spatɕ/", example: "Śpię osiem godzin.", exampleTranslation: "أنام ثماني ساعات." },
      { word: "Wstawać", translation: "يستيقظ", phonetic: "/fˈstavatɕ/", example: "Wstaję o siódmej.", exampleTranslation: "أستيقظ في السابعة." },
      { word: "Gotować", translation: "يطبخ", phonetic: "/ɡɔˈtɔvatɕ/", example: "Gotuję obiad.", exampleTranslation: "أطبخ الغداء." },
      { word: "Kupować", translation: "يشتري", phonetic: "/kuˈpɔvatɕ/", example: "Kupuję warzywa.", exampleTranslation: "أشتري الخضروات." },
      { word: "Lubić", translation: "يحب / يعجبه", phonetic: "/ˈlubitɕ/", example: "Lubię muzykę.", exampleTranslation: "أحب الموسيقى." },
      { word: "Chcieć", translation: "يريد", phonetic: "/xtɕɛtɕ/", example: "Chcę się uczyć.", exampleTranslation: "أريد أن أتعلم." }
    ],
    grammar: [
      {
        title: "تصريف الأفعال في المضارع",
        explanation: "الأفعال البولندية تتصرف حسب الضمير. مثال: mówić → mówię, mówisz, mówi, mówimy, mówicie, mówią",
        examples: ["Mówię po polsku. (أتكلم البولندية)", "Czytasz książkę. (أنت تقرأ كتاباً)", "On pracuje. (هو يعمل)"]
      }
    ],
    exercises: [
      { type: "multiple-choice", question: "ما معنى 'Czytać'؟", options: ["يكتب", "يقرأ", "يستمع", "يرى"], answer: "يقرأ", explanation: "'Czytać' تعني يقرأ بالبولندية." },
      { type: "fill-blank", question: "Mówię po ___. (أتكلم البولندية)", answer: "polsku", explanation: "'Polsku' هي صيغة المضاف إليه لـ polski." },
      { type: "multiple-choice", question: "ما معنى 'Spać'؟", options: ["يأكل", "يشرب", "ينام", "يعمل"], answer: "ينام", explanation: "'Spać' تعني ينام بالبولندية." },
      { type: "matching", question: "طابق الأفعال", pairs: [["Iść", "يذهب"], ["Mówić", "يتكلم"], ["Czytać", "يقرأ"], ["Spać", "ينام"]], answer: ["Iść-يذهب", "Mówić-يتكلم", "Czytać-يقرأ", "Spać-ينام"], explanation: "الأفعال الأساسية بالبولندية." },
      { type: "fill-blank", question: "Pracuję w ___. (أعمل في المكتب)", answer: "biurze", explanation: "'Biurze' هي صيغة المضاف إليه لـ biuro (مكتب)." },
      { type: "multiple-choice", question: "كيف تقول 'يريد' بالبولندية؟", options: ["Lubić", "Chcieć", "Widzieć", "Słuchać"], answer: "Chcieć", explanation: "'Chcieć' تعني يريد بالبولندية." }
    ]
  });
})();

// ── Czech: Lesson 4 - Food & Drinks ──
(function() {
  const cs = LANGUAGES_DATA.find(l => l.id === 'cs');
  if (!cs) return;
  cs.lessons.push({
    id: "cs-lesson-4",
    title: "الطعام والمشروبات",
    description: "تعلم أسماء الأطعمة والمشروبات الشائعة بالتشيكية",
    vocabulary: [
      { word: "Chléb", translation: "خبز", phonetic: "/xlɛːp/", example: "Chci chléb, prosím.", exampleTranslation: "أريد خبزاً من فضلك." },
      { word: "Voda", translation: "ماء", phonetic: "/ˈvoda/", example: "Sklenici vody, prosím.", exampleTranslation: "كوب ماء من فضلك." },
      { word: "Káva", translation: "قهوة", phonetic: "/ˈkaːva/", example: "Mám rád kávu s mlékem.", exampleTranslation: "أحب القهوة بالحليب." },
      { word: "Čaj", translation: "شاي", phonetic: "/tʃaj/", example: "Čaj je horký.", exampleTranslation: "الشاي ساخن." },
      { word: "Mléko", translation: "حليب", phonetic: "/ˈmlɛːko/", example: "Děti pijí mléko.", exampleTranslation: "الأطفال يشربون الحليب." },
      { word: "Maso", translation: "لحم", phonetic: "/ˈmaso/", example: "Mám rád maso se zeleninou.", exampleTranslation: "أحب اللحم مع الخضروات." },
      { word: "Ryba", translation: "سمك", phonetic: "/ˈrɨba/", example: "Ryba je čerstvá.", exampleTranslation: "السمك طازج." },
      { word: "Zelenina", translation: "خضروات", phonetic: "/ˈzɛlɛnina/", example: "Jím hodně zeleniny.", exampleTranslation: "آكل الكثير من الخضروات." },
      { word: "Ovoce", translation: "فواكه", phonetic: "/ˈovɔtsɛ/", example: "Ovoce je zdravé.", exampleTranslation: "الفواكه صحية." },
      { word: "Polévka", translation: "حساء", phonetic: "/ˈpolɛːfka/", example: "Polévka je výborná.", exampleTranslation: "الحساء لذيذ." },
      { word: "Sýr", translation: "جبن", phonetic: "/siːr/", example: "Sendvič se sýrem.", exampleTranslation: "ساندويتش بالجبن." },
      { word: "Vejce", translation: "بيضة", phonetic: "/ˈvɛjtsɛ/", example: "Vejce k snídani.", exampleTranslation: "بيضة على الإفطار." },
      { word: "Cukr", translation: "سكر", phonetic: "/ˈtsukr/", example: "Káva bez cukru.", exampleTranslation: "قهوة بدون سكر." },
      { word: "Sůl", translation: "ملح", phonetic: "/suːl/", example: "Přidej trochu soli.", exampleTranslation: "أضف القليل من الملح." },
      { word: "Výborný", translation: "لذيذ / رائع", phonetic: "/ˈviːborniː/", example: "To je velmi výborné!", exampleTranslation: "هذا لذيذ جداً!" }
    ],
    grammar: [
      {
        title: "فعل jíst (يأكل) وpít (يشرب)",
        explanation: "jím (أنا آكل), jíš (أنت تأكل), jí (هو يأكل) | piji (أنا أشرب), piješ (أنت تشرب), pije (هو يشرب)",
        examples: ["Jím polévku. (أنا آكل الحساء)", "Piji kávu. (أنا أشرب القهوة)", "On jí maso. (هو يأكل اللحم)"]
      }
    ],
    exercises: [
      { type: "multiple-choice", question: "ما معنى 'Voda'؟", options: ["قهوة", "شاي", "ماء", "حليب"], answer: "ماء", explanation: "'Voda' تعني ماء بالتشيكية." },
      { type: "fill-blank", question: "Mám rád kávu s ___. (أحب القهوة بالحليب)", answer: "mlékem", explanation: "'Mlékem' هي صيغة المضاف إليه لـ mléko (حليب)." },
      { type: "multiple-choice", question: "ما معنى 'Výborný'؟", options: ["مر", "حامض", "لذيذ", "مالح"], answer: "لذيذ", explanation: "'Výborný' تعني لذيذ/رائع بالتشيكية." },
      { type: "matching", question: "طابق الأطعمة والمشروبات", pairs: [["Chléb", "خبز"], ["Voda", "ماء"], ["Káva", "قهوة"], ["Mléko", "حليب"]], answer: ["Chléb-خبز", "Voda-ماء", "Káva-قهوة", "Mléko-حليب"], explanation: "الأطعمة والمشروبات الأساسية بالتشيكية." },
      { type: "fill-blank", question: "Jím hodně ___. (آكل الكثير من الخضروات)", answer: "zeleniny", explanation: "'Zeleniny' هي صيغة الجمع لـ zelenina." },
      { type: "multiple-choice", question: "كيف تقول 'سمك' بالتشيكية؟", options: ["Maso", "Ryba", "Sýr", "Vejce"], answer: "Ryba", explanation: "'Ryba' تعني سمك بالتشيكية." }
    ]
  });

  // ── Czech: Lesson 5 - Daily Actions ──
  cs.lessons.push({
    id: "cs-lesson-5",
    title: "الأفعال اليومية",
    description: "تعلم الأفعال الأكثر استخداماً في الحياة اليومية بالتشيكية",
    vocabulary: [
      { word: "Jít", translation: "يذهب", phonetic: "/jiːt/", example: "Jdu do školy.", exampleTranslation: "أذهب إلى المدرسة." },
      { word: "Mluvit", translation: "يتكلم", phonetic: "/ˈmluvit/", example: "Mluvím česky.", exampleTranslation: "أتكلم التشيكية." },
      { word: "Rozumět", translation: "يفهم", phonetic: "/ˈrozumɲɛt/", example: "Rozumím anglicky.", exampleTranslation: "أفهم الإنجليزية." },
      { word: "Číst", translation: "يقرأ", phonetic: "/tʃiːst/", example: "Rád čtu knihy.", exampleTranslation: "أحب قراءة الكتب." },
      { word: "Psát", translation: "يكتب", phonetic: "/psaːt/", example: "Píšu dopis.", exampleTranslation: "أكتب رسالة." },
      { word: "Poslouchat", translation: "يستمع", phonetic: "/ˈposlouχat/", example: "Poslouchám hudbu.", exampleTranslation: "أستمع إلى الموسيقى." },
      { word: "Vidět", translation: "يرى", phonetic: "/ˈvidɲɛt/", example: "Vidím krásný západ slunce.", exampleTranslation: "أرى غروباً جميلاً." },
      { word: "Pracovat", translation: "يعمل", phonetic: "/ˈpratsovaːt/", example: "Pracuji v kanceláři.", exampleTranslation: "أعمل في المكتب." },
      { word: "Učit se", translation: "يتعلم", phonetic: "/ˈutʃit sɛ/", example: "Učím se česky.", exampleTranslation: "أتعلم التشيكية." },
      { word: "Spát", translation: "ينام", phonetic: "/spaːt/", example: "Spím osm hodin.", exampleTranslation: "أنام ثماني ساعات." },
      { word: "Vstávat", translation: "يستيقظ", phonetic: "/ˈfstaːvat/", example: "Vstávám v sedm.", exampleTranslation: "أستيقظ في السابعة." },
      { word: "Vařit", translation: "يطبخ", phonetic: "/ˈvarʒit/", example: "Vařím oběd.", exampleTranslation: "أطبخ الغداء." },
      { word: "Kupovat", translation: "يشتري", phonetic: "/ˈkupovaːt/", example: "Kupuji zeleninu.", exampleTranslation: "أشتري الخضروات." },
      { word: "Mít rád", translation: "يحب", phonetic: "/miːt raːt/", example: "Mám rád hudbu.", exampleTranslation: "أحب الموسيقى." },
      { word: "Chtít", translation: "يريد", phonetic: "/χtʃiːt/", example: "Chci se učit.", exampleTranslation: "أريد أن أتعلم." }
    ],
    grammar: [
      {
        title: "تصريف الأفعال في المضارع",
        explanation: "الأفعال التشيكية تتصرف حسب الضمير. مثال: mluvit → mluvím, mluvíš, mluví, mluvíme, mluvíte, mluví",
        examples: ["Mluvím česky. (أتكلم التشيكية)", "Čteš knihu. (أنت تقرأ كتاباً)", "On pracuje. (هو يعمل)"]
      }
    ],
    exercises: [
      { type: "multiple-choice", question: "ما معنى 'Číst'؟", options: ["يكتب", "يقرأ", "يستمع", "يرى"], answer: "يقرأ", explanation: "'Číst' تعني يقرأ بالتشيكية." },
      { type: "fill-blank", question: "Mluvím ___. (أتكلم التشيكية)", answer: "česky", explanation: "'Česky' تعني بالتشيكية." },
      { type: "multiple-choice", question: "ما معنى 'Spát'؟", options: ["يأكل", "يشرب", "ينام", "يعمل"], answer: "ينام", explanation: "'Spát' تعني ينام بالتشيكية." },
      { type: "matching", question: "طابق الأفعال", pairs: [["Jít", "يذهب"], ["Mluvit", "يتكلم"], ["Číst", "يقرأ"], ["Spát", "ينام"]], answer: ["Jít-يذهب", "Mluvit-يتكلم", "Číst-يقرأ", "Spát-ينام"], explanation: "الأفعال الأساسية بالتشيكية." },
      { type: "fill-blank", question: "Pracuji v ___. (أعمل في المكتب)", answer: "kanceláři", explanation: "'Kanceláři' هي صيغة المضاف إليه لـ kancelář (مكتب)." },
      { type: "multiple-choice", question: "كيف تقول 'يريد' بالتشيكية؟", options: ["Mít rád", "Chtít", "Vidět", "Poslouchat"], answer: "Chtít", explanation: "'Chtít' تعني يريد بالتشيكية." }
    ]
  });
})();
