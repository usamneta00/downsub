// ==================================================
// مفتاح DownSub API
// لا تضع المفتاح الذي أرسلته في المحادثة هنا علناً.
// ضعه عندك في جهازك فقط.
// ==================================================
const DOWNSUB_API_KEY = "AIzaBx9po7cMk0ooPwWjTd3YkRhz053AzfT-hGu";

// ==================================================
// البروم الأول الذي سيضاف بعد كل فقرة (بحث متسلسل)
// ==================================================
const YOUTUBE_SEARCH_PROMPT_1 = `ابحث في YouTube باستخدام اتصالك بالإنترنت عن فيديوهات عربية قوية تتناول نفس موضوع النص أو المقال أو الفيديو الذي سأرسله لك.

المطلوب الأساسي:

أريد من 5 إلى 10 فيديوهات عربية أو مدبلجة إلى العربية، منشورة خلال آخر أسبوع أولاً، وإذا لم تتوفر نتائج كافية فوسّع البحث إلى آخر شهر.

لا أريد فيديوهات عادية أو سطحية، بل أريد فيديوهات نقاشية وتحليلية قوية تصلح لبناء مناقشة طويلة ومترابطة. يجب أن تكون الفيديوهات مرتبة كأنها سلسلة حوارية متدرجة: الفيديو الأول يفتح الموضوع، والثاني يكمّل أو يعمّق ما قبله، والثالث يناقش زاوية جديدة مرتبطة، وهكذا حتى تصبح النتائج كلها كأنها نقاش واحد طويل ومنظم.

ركّز على الفيديوهات التي تحتوي على:
تحليل سياسي أو عسكري أو اقتصادي عميق.
مقابلات مع خبراء أو محللين.
نقاشات تلفزيونية أو برامج حوارية.
استشهاد بمقالات أو تقارير من صحف ووكالات عالمية مثل Reuters وAP وBBC وCNN وBloomberg وFinancial Times وThe Guardian وThe Economist وThe New York Times وWashington Post.
مصادر عربية موثوقة مثل الجزيرة، العربية، الحدث، الشرق، سكاي نيوز عربية، BBC عربي، DW عربية، فرانس 24 عربي، TRT عربي، CNBC عربية، CNN بالعربية.

تجنب الفيديوهات التي تكون:
مجرد قراءة خبر قصير.
عناوينها مثيرة بلا محتوى حقيقي.
مكررة أو سطحية.
غير واضحة المصدر.
قديمة وغير مرتبطة بالتطور الحالي.

لكل فيديو اعرض الآتي:

1. عنوان الفيديو.
2. اسم القناة.
3. تاريخ النشر.
4. رابط الفيديو على YouTube.
5. ملخص من سطرين يوضح محتوى الفيديو.
6. لماذا هذا الفيديو قوي ومهم للنقاش.
7. ما علاقته بالفيديو السابق وما الذي يضيفه على السلسلة.
8. الزاوية التي يغطيها: خلفية، خبر عاجل، تحليل سياسي، تحليل عسكري، تحليل اقتصادي، رأي مخالف، سيناريوهات مستقبلية.
9. درجة الصلة من 10.
10. درجة قوة النقاش من 10.

رتّب الفيديوهات من الأقوى والأكثر ارتباطاً إلى الأقل، لكن حافظ أيضاً على تسلسل منطقي يجعل المشاهد ينتقل من فيديو إلى آخر بسلاسة.

إذا وجدت أن بعض الفيديوهات تقدم روايات أو تحليلات متناقضة، فاذكر ذلك بوضوح وبيّن أين يقع التناقض.

إذا كان هناك تطور جديد أو خبر عاجل متعلق بالموضوع، فأضفه في نهاية التقرير مع مصدره.

بعد عرض النتائج، اقترح لي 5 كلمات مفتاحية عربية و5 كلمات مفتاحية إنجليزية يمكن استخدامها للبحث عن فيديوهات أعمق وأكثر تخصصاً حول نفس القضية.

مهم جداً:
لا تختلق روابط أو تواريخ.
لا تضع فيديو إلا إذا كان موجوداً ويمكن التحقق منه.
اجعل النتائج مناسبة لشخص يريد بناء نقاش راقٍ وممتد، وليس مجرد معرفة الخبر بسرعة.

@Youtube`;

// ==================================================
// البروم الثاني الذي سيضاف بعد كل فقرة (بحث عميق وتحليلي)
// ==================================================
const YOUTUBE_SEARCH_PROMPT_2 = `أريد بحثاً عميقاً في YouTube عن أفضل الفيديوهات العربية أو المدبلجة إلى العربية حول الموضوع الذي سأرسله لك.

لا أريد نتائج عادية. أريد فيديوهات قوية، راقية، تحليلية، ومناسبة لبناء نقاش طويل لا يُنسى. اختر الفيديوهات كأنك تبني برنامجاً حوارياً متكاملاً من عدة حلقات، بحيث يكون كل فيديو مرتبطاً بما قبله ويمهّد لما بعده.

ابدأ بتحليل النص أو المقال أو الفيديو الذي أرسله لك، ثم استخرج القضايا الرئيسية والفرعية، وبعدها ابحث عن فيديوهات YouTube التي تناقش هذه القضايا بعمق.

شروط الاختيار:

الفيديوهات يجب أن تكون عربية أو مترجمة أو مدبلجة إلى العربية.
الأولوية لآخر أسبوع، ثم آخر شهر إذا لم توجد نتائج كافية.
الأولوية للبرامج الحوارية، المقابلات، تحليلات الخبراء، والمواد التي تستشهد بتقارير أو صحف عالمية.
الأولوية للمصادر الموثوقة والقنوات المعروفة.
لا تختَر فيديو لمجرد أن عنوانه يشبه الموضوع؛ اختره فقط إذا كان محتواه يخدم النقاش فعلاً.

اعرض من 5 إلى 10 فيديوهات بهذا الشكل:

* رقم الفيديو في السلسلة.
* عنوان الفيديو.
* القناة.
* تاريخ النشر.
* رابط YouTube.
* الفكرة الرئيسية في الفيديو.
* ملخص من سطرين.
* لماذا يستحق المشاهدة.
* كيف يرتبط بالفيديو السابق.
* كيف يفتح الطريق للفيديو التالي.
* نوع النقاش: سياسي، عسكري، اقتصادي، استراتيجي، إعلامي، قانوني، إنساني، أو جيوسياسي.
* قوة المصدر من 10.
* قوة التحليل من 10.
* قوة الارتباط بالموضوع من 10.

في النهاية:
اكتب لي خلاصة توضح كيف يمكن استخدام هذه الفيديوهات لصناعة نقاش طويل ومترابط.
اذكر أي تناقضات بين الفيديوهات إن وجدت.
أضف آخر تطور عاجل متعلق بالقضية إن وجد.
اقترح 10 كلمات مفتاحية إضافية للبحث المتخصص، 5 بالعربية و5 بالإنجليزية.

لا تستخدم فيديوهات ضعيفة أو مكررة أو سطحية.
لا تختلق أي معلومات.
إذا لم تجد فيديوهات عربية كافية، استخدم فيديوهات أجنبية موثوقة بشرط أن تكون مترجمة أو مدبلجة أو يمكن شرحها بالعربية.

@Youtube`;

// ==================================================
// البروم الثالث (بحث لقاءات القادة والتصريحات الرسمية)
// ==================================================
const YOUTUBE_SEARCH_PROMPT_3 = `ابحث في YouTube باستخدام اتصالك بالإنترنت عن أفضل الفيديوهات العربية أو المدبلجة إلى العربية حول الموضوع الذي سأرسله لك.

أريد نتائج حديثة جداً، والأولوية القصوى للفيديوهات المنشورة خلال آخر 72 ساعة، ثم آخر أسبوع، وإذا لم تتوفر نتائج كافية فوسّع البحث إلى آخر شهر فقط.

المطلوب ليس مجرد أخبار عادية، بل فيديوهات قوية تصلح لبناء نقاش سياسي أو عسكري أو اقتصادي عميق ومترابط.

ركّز بشكل خاص على الفيديوهات التي تحتوي على:

1. لقاءات حديثة جداً مع فلاديمير بوتين.
2. لقاءات أو تصريحات حديثة جداً مع دونالد ترامب.
3. مقابلات أو مؤتمرات صحفية مع رؤساء الدول أو رؤساء الحكومات أو وزراء الخارجية أو الدفاع.
4. تصريحات مباشرة من القادة في مؤتمرات صحفية أو قمم دولية.
5. مقاطع مترجمة أو مدبلجة إلى العربية من مقابلات أجنبية مهمة.
6. تحليلات عربية تستند إلى تصريحات بوتين أو ترامب أو قادة الدول.
7. برامج حوارية عربية تناقش مقابلات أو تصريحات الرؤساء وتربطها بالتطورات الحالية.
8. فيديوهات تستشهد بتقارير أو مقالات من صحف ووكالات عالمية مثل Reuters وAP وBBC وCNN وBloomberg وFinancial Times وThe Guardian وThe Economist وThe New York Times وWashington Post.

أريد الفيديوهات مرتبة كأنها سلسلة نقاش راقية ومترابطة:

الفيديو الأول يفتح الموضوع من خلال تصريح أو لقاء مباشر مع أحد القادة.
الفيديو الثاني يشرح خلفية التصريح أو اللقاء.
الفيديو الثالث يناقش ردود الفعل الدولية.
الفيديو الرابع يقدم تحليلاً سياسياً أو عسكرياً أعمق.
الفيديو الخامس يعرض رأياً مخالفاً أو زاوية مختلفة.
ثم تستمر السلسلة بشكل سلس حتى تصبح الفيديوهات كلها كأنها نقاش طويل واحد.

الأولوية للقنوات والمصادر التالية:

القنوات الرسمية للرؤساء أو الحكومات إن وجدت.
القنوات الإخبارية العالمية المترجمة أو المدبلجة.
BBC عربي، DW عربية، فرانس 24 عربي، CNN بالعربية، سكاي نيوز عربية، الجزيرة، العربية، الحدث، الشرق، TRT عربي، CNBC عربية، روسيا اليوم، يورونيوز عربي.
البرامج الحوارية التي تستضيف خبراء أو دبلوماسيين أو عسكريين سابقين أو محللين استراتيجيين.

تجنب الفيديوهات التي تكون:

قديمة أو غير مرتبطة بالتطور الحالي.
مجرد قراءة خبر قصير.
عناوينها مثيرة لكن محتواها ضعيف.
مكررة أو منسوخة من قنوات أخرى.
لا تحتوي على تحليل أو نقاش حقيقي.
تعتمد على شائعات أو مصادر غير واضحة.

aعرض من 5 إلى 10 فيديوهات، ولكل فيديو اكتب:

1. رقم الفيديو في السلسلة.
2. عنوان الفيديو.
3. اسم القناة.
4. تاريخ النشر.
5. رابط YouTube.
6. هل الفيديو يحتوي على لقاء مباشر، تصريح رسمي، مؤتمر صحفي، تحليل، أم نقاش؟
7. الشخصيات الرئيسية المذكورة في الفيديو: بوتين، ترامب، رئيس دولة، وزير، مسؤول عسكري، محلل، خبير.
8. ملخص من سطرين لمحتوى الفيديو.
9. لماذا هذا الفيديو قوي ومهم للنقاش.
10. كيف يرتبط بالفيديو السابق.
11. كيف يمهّد للفيديو التالي.
12. الزاوية التي يغطيها: لقاء مباشر، تصريح رسمي، تحليل سياسي، تحليل عسكري، تحليل اقتصادي، ردود فعل دولية، سيناريوهات مستقبلية.
13. درجة حداثة الفيديو من 10.
14. درجة قوة المصدر من 10.
15. درجة قوة النقاش من 10.
16. درجة الارتباط بالموضوع من 10.

مهم جداً:

لا تضع أي فيديو إلا إذا كان موجوداً فعلاً ويمكن التحقق منه.
لا تختلق روابط أو تواريخ أو أسماء قنوات.
لا تستخدم فيديو قديماً إلا إذا كان ضرورياً لفهم السياق، واذكر بوضوح أنه قديم.
إذا وجدت لقاءً حديثاً مع بوتين أو ترامب أو رئيس دولة، فاجعله في بداية النتائج أو ضمن أول 3 فيديوهات.
إذا كان الفيديو أجنبياً لكنه مترجم أو مدبلج للعربية، اذكر ذلك بوضوح.
إذا لم تجد فيديوهات عربية كافية، استخدم فيديوهات أجنبية موثوقة بشرط أن تكون مترجمة أو مدبلجة أو يمكن شرحها بالعربية.

في نهاية التقرير:

1. اكتب خلاصة توضح كيف يمكن مشاهدة هذه الفيديوهات كسلسلة نقاش مترابطة.
2. اذكر أي تناقضات بين تصريحات القادة أو تحليلات الخبراء.
3. أضف أحدث تطور عاجل متعلق بالموضوع إن وجد.
4. اقترح 5 كلمات مفتاحية عربية و5 كلمات مفتاحية إنجليزية للعثور على لقاءات أحدث وأكثر تخصصاً.

الكلمات المفتاحية يجب أن تركز على:
لقاء بوتين الأخير، تصريحات بوتين اليوم، مقابلة ترامب الأخيرة، مؤتمر صحفي ترامب، تصريحات الرؤساء، قمة دولية، مقابلة مترجمة، تحليل تصريحات بوتين وترامب، Putin latest interview Arabic, Trump latest interview Arabic, Putin press conference today, Trump speech today.

@Youtube`;

// ==================================================
// عناصر الصفحة
// ==================================================
const youtubeUrlInput = document.getElementById("youtubeUrl");
const paragraphSizeSelect = document.getElementById("paragraphSize");
const showRawTranscriptCheckbox = document.getElementById("showRawTranscript");

const startBtn = document.getElementById("startBtn");
const clearBtn = document.getElementById("clearBtn");
const statusBox = document.getElementById("status");

const rawSection = document.getElementById("rawSection");
const rawTranscriptTextarea = document.getElementById("rawTranscript");
const copyRawBtn = document.getElementById("copyRawBtn");

const resultsSection = document.getElementById("resultsSection");
const cardsContainer = document.getElementById("cardsContainer");
const paragraphCount = document.getElementById("paragraphCount");
const copyAllBtn1 = document.getElementById("copyAllBtn1");
const copyAllBtn2 = document.getElementById("copyAllBtn2");
const copyAllBtn3 = document.getElementById("copyAllBtn3");

let finalCards = [];

// ==================================================
// أحداث الأزرار
// ==================================================
startBtn.addEventListener("click", startProcess);
clearBtn.addEventListener("click", clearAll);
copyRawBtn.addEventListener("click", () => {
  copyText(rawTranscriptTextarea.value, copyRawBtn, "نسخ النص الخام");
});
copyAllBtn1.addEventListener("click", () => copyAllCards(1));
copyAllBtn2.addEventListener("click", () => copyAllCards(2));
copyAllBtn3.addEventListener("click", () => copyAllCards(3));

// ==================================================
// الدالة الرئيسية
// ==================================================
async function startProcess() {
  const youtubeUrl = youtubeUrlInput.value.trim();
  const maxChars = Number(paragraphSizeSelect.value || 1000);

  if (!youtubeUrl) {
    showStatus("أدخل رابط فيديو يوتيوب أولاً.", "error");
    return;
  }

  if (!isYoutubeUrl(youtubeUrl)) {
    showStatus("الرابط المدخل لا يبدو أنه رابط يوتيوب صحيح.", "error");
    return;
  }

  if (!DOWNSUB_API_KEY || DOWNSUB_API_KEY.includes("ضع_")) {
    showStatus("ضع مفتاح DownSub API داخل ملف app.js أولاً.", "error");
    return;
  }

  clearResultsOnly();

  try {
    startBtn.disabled = true;
    showStatus("جاري جلب الترجمة العربية من الفيديو...");

    const apiData = await fetchDownSub(youtubeUrl);

    showStatus("تم استلام رد DownSub. جاري استخراج رابط أو نص الترجمة العربية...");

    const transcript = await extractArabicTranscript(apiData);

    if (!transcript || transcript.length < 30) {
      throw new Error("لم يتم العثور على نص ترجمة عربي واضح لهذا الفيديو.");
    }

    rawTranscriptTextarea.value = transcript;

    if (showRawTranscriptCheckbox.checked) {
      rawSection.classList.remove("hidden");
    }

    showStatus("جاري تقسيم النص الكامل إلى فقرات بدون تلخيص وبدون إعادة صياغة...");

    const paragraphs = splitFullTranscriptIntoParagraphs(transcript, maxChars);

    if (!paragraphs.length) {
      throw new Error("لم يتم إنشاء فقرات من النص.");
    }

    finalCards = paragraphs.map((paragraph, index) => {
      return {
        number: index + 1,
        paragraph,
        fullCopyText1: buildFullCopyText(paragraph, 1),
        fullCopyText2: buildFullCopyText(paragraph, 2),
        fullCopyText3: buildFullCopyText(paragraph, 3)
      };
    });

    renderCards(finalCards);

    paragraphCount.textContent = `${finalCards.length} فقرة`;
    resultsSection.classList.remove("hidden");

    showStatus("تم تجهيز الفقرات بنجاح. النص لم يتم تلخيصه، بل تم تقسيمه فقط.", "success");
  } catch (error) {
    console.error(error);
    showStatus(error.message || "حدث خطأ غير متوقع.", "error");
  } finally {
    startBtn.disabled = false;
  }
}

// ==================================================
// التحقق من رابط يوتيوب
// ==================================================
function isYoutubeUrl(url) {
  return (
    url.includes("youtube.com/watch") ||
    url.includes("youtu.be/") ||
    url.includes("youtube.com/live/")
  );
}

// ==================================================
// جلب البيانات من DownSub
// ==================================================
async function fetchDownSub(youtubeUrl) {
  const response = await fetch("https://api.downsub.com/download", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${DOWNSUB_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      url: youtubeUrl
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error("فشل الاتصال بـ DownSub API: " + errorText);
  }

  return await response.json();
}

// ==================================================
// استخراج الترجمة العربية من رد DownSub
// هذه الدالة مرنة لأن شكل رد API قد يختلف
// ==================================================
async function extractArabicTranscript(data) {
  console.log("DownSub Response:", data);

  const directText = findDirectTranscriptText(data);

  if (directText) {
    return cleanSubtitleText(directText);
  }

  const links = collectSubtitleLinks(data);

  if (!links.length) {
    throw new Error("لم أجد نصاً أو روابط ترجمة داخل رد DownSub. افتح Console لمشاهدة شكل الرد.");
  }

  const arabicLinks = links.filter(link => isArabicSubtitle(link));
  const subtitleLinks = arabicLinks.length ? arabicLinks : links;

  const bestLink =
    subtitleLinks.find(link => isSrtOrVttOrTxt(link)) ||
    subtitleLinks[0];

  if (!bestLink || !bestLink.url) {
    throw new Error("لم أجد رابط ترجمة صالح.");
  }

  const subtitleResponse = await fetch(bestLink.url);

  if (!subtitleResponse.ok) {
    throw new Error("وجدت رابط الترجمة لكن فشل تحميل ملف الترجمة.");
  }

  const subtitleRaw = await subtitleResponse.text();

  return cleanSubtitleText(subtitleRaw);
}

// ==================================================
// محاولة إيجاد النص مباشرة داخل JSON
// ==================================================
function findDirectTranscriptText(obj) {
  if (!obj || typeof obj !== "object") return "";

  const possibleKeys = [
    "transcript",
    "text",
    "content",
    "subtitle",
    "subtitles",
    "caption",
    "captions",
    "data"
  ];

  for (const key of possibleKeys) {
    const value = obj[key];

    if (typeof value === "string" && value.trim().length > 100) {
      return value;
    }

    if (Array.isArray(value)) {
      const joined = value
        .map(item => {
          if (typeof item === "string") return item;
          if (item && typeof item === "object") {
            return item.text || item.content || item.subtitle || "";
          }
          return "";
        })
        .filter(Boolean)
        .join(" ");

      if (joined.trim().length > 100) {
        return joined;
      }
    }
  }

  for (const value of Object.values(obj)) {
    if (value && typeof value === "object") {
      const found = findDirectTranscriptText(value);
      if (found) return found;
    }
  }

  return "";
}

// ==================================================
// جمع روابط الترجمة من رد JSON
// ==================================================
function collectSubtitleLinks(obj, result = []) {
  if (!obj) return result;

  if (Array.isArray(obj)) {
    for (const item of obj) {
      collectSubtitleLinks(item, result);
    }
    return result;
  }

  if (typeof obj !== "object") {
    return result;
  }

  const possibleUrl =
    obj.url ||
    obj.link ||
    obj.href ||
    obj.download ||
    obj.downloadUrl ||
    obj.download_url;

  if (typeof possibleUrl === "string" && possibleUrl.startsWith("http")) {
    result.push({
      url: possibleUrl,
      lang: obj.lang || obj.language || obj.languageName || obj.name || obj.label || "",
      format: obj.format || obj.ext || obj.extension || obj.type || "",
      raw: obj
    });
  }

  for (const value of Object.values(obj)) {
    if (value && typeof value === "object") {
      collectSubtitleLinks(value, result);
    }
  }

  return result;
}

// ==================================================
// فحص هل الرابط عربي
// ==================================================
function isArabicSubtitle(item) {
  const text = `${item.lang} ${item.format} ${item.url}`.toLowerCase();

  return (
    text.includes("arabic") ||
    text.includes("العربية") ||
    text.includes(" ar ") ||
    text.includes("lang=ar") ||
    text.includes("language=ar") ||
    text.includes("/ar") ||
    text.includes("ar.")
  );
}

// ==================================================
// فحص صيغة ملف الترجمة
// ==================================================
function isSrtOrVttOrTxt(item) {
  const text = `${item.format} ${item.url}`.toLowerCase();

  return (
    text.includes(".srt") ||
    text.includes(".vtt") ||
    text.includes(".txt") ||
    text.includes("srt") ||
    text.includes("vtt") ||
    text.includes("text")
  );
}

// ==================================================
// تنظيف ملف الترجمة من التوقيتات فقط
// لا يقوم بتلخيص الكلام ولا حذف الجمل
// ==================================================
function cleanSubtitleText(rawText) {
  if (!rawText) return "";

  let text = String(rawText);
  text = text.replace(/\r/g, "\n");

  // إذا كان الملف يحتوي على توقيتات أو ترويسة VTT، نقوم بالمعالجة الذكية لتفادي التكرار الناجم عن الـ roll-up
  if (text.includes("WEBVTT") || text.includes("-->")) {
    const blocks = text.split(/\n\s*\n/);
    let accumulatedText = "";

    for (let block of blocks) {
      let lines = block.split("\n").map(line => line.trim());
      
      // تصفية الأسطر وحذف الترويسات والتوقيتات
      lines = lines.filter(line => {
        if (!line) return false;
        if (line.startsWith("WEBVTT")) return false;
        if (line.startsWith("Kind:")) return false;
        if (line.startsWith("Language:")) return false;
        if (/^\d+$/.test(line)) return false;
        if (line.includes("-->")) return false;
        return true;
      });

      if (lines.length === 0) continue;

      // تنظيف وسوم HTML وفك الرموز الخاصة
      const blockText = lines
        .map(line => {
          let clean = line.replace(/<[^>]+>/g, "");
          return decodeHtmlEntities(clean).trim();
        })
        .filter(Boolean)
        .join(" ");

      if (!blockText) continue;

      // دمج النص الجديد مع النص المتراكم مع إزالة التداخل والكلمات المكررة بسبب حركة النص التلقائية
      accumulatedText = mergeWithOverlap(accumulatedText, blockText);
    }
    
    text = accumulatedText;
  } else {
    // معالجة افتراضية بسيطة في حال لم يتم التعرف على بنية VTT كاملة
    text = text.replace(/^WEBVTT.*$/gim, "");
    text = text.replace(/Kind:.*$/gim, "");
    text = text.replace(/Language:.*$/gim, "");
    text = text.replace(/^\d+\s*$/gm, "");
    text = text.replace(/\d{1,2}:\d{2}:\d{2}[,.]\d{3}\s*-->\s*\d{1,2}:\d{2}:\d{2}[,.]\d{3}.*$/gm, "");
    text = text.replace(/\d{1,2}:\d{2}[,.]\d{3}\s*-->\s*\d{1,2}:\d{2}[,.]\d{3}.*$/gm, "");
    text = text.replace(/<[^>]+>/g, "");
    text = decodeHtmlEntities(text);
    
    const lines = text
      .split("\n")
      .map(line => line.trim())
      .filter(line => {
        if (!line) return false;
        if (/^\d+$/.test(line)) return false;
        if (/^[-_]{2,}$/.test(line)) return false;
        return true;
      });

    text = lines.join(" ");
  }

  text = text.replace(/\s+/g, " ").trim();
  return removeRepeatedSubtitleLines(text);
}

// ==================================================
// دمج نصين مع إزالة التداخل اللفظي المتكرر (Overlap)
// ==================================================
function mergeWithOverlap(a, b) {
  a = a.trim();
  b = b.trim();
  if (!a) return b;
  if (!b) return a;

  const wordsA = a.split(/\s+/);
  const wordsB = b.split(/\s+/);

  const maxOverlap = Math.min(wordsA.length, wordsB.length);
  for (let len = maxOverlap; len > 0; len--) {
    const subA = wordsA.slice(wordsA.length - len).join(" ");
    const subB = wordsB.slice(0, len).join(" ");
    if (subA === subB) {
      return wordsA.concat(wordsB.slice(len)).join(" ");
    }
  }

  const maxCharOverlap = Math.min(a.length, b.length);
  for (let len = maxCharOverlap; len > 0; len--) {
    if (a.endsWith(b.substring(0, len))) {
      return a + b.substring(len);
    }
  }

  return a + " " + b;
}

// ==================================================
// فك بعض رموز HTML
// ==================================================
function decodeHtmlEntities(text) {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = text;
  return textarea.value;
}

// ==================================================
// إزالة التكرار القريب الناتج أحياناً من ملفات subtitle
// بدون حذف المعنى
// ==================================================
function removeRepeatedSubtitleLines(text) {
  const words = text.split(" ");
  const result = [];

  for (let i = 0; i < words.length; i++) {
    const current = words[i];
    const previous = result[result.length - 1];

    if (current === previous) {
      continue;
    }

    result.push(current);
  }

  return result.join(" ").trim();
}

// ==================================================
// تقسيم النص الكامل إلى فقرات بدون تلخيص
// هذه أهم دالة في النسخة الجديدة
// ==================================================
function splitFullTranscriptIntoParagraphs(text, maxChars = 1000) {
  if (!text) return [];

  const cleanText = text
    .replace(/\s+/g, " ")
    .trim();

  const sentences = splitTextIntoSentences(cleanText);

  const paragraphs = [];
  let currentParagraph = "";

  for (const sentence of sentences) {
    const cleanSentence = sentence.trim();

    if (!cleanSentence) continue;

    const nextParagraph = currentParagraph
      ? currentParagraph + " " + cleanSentence
      : cleanSentence;

    if (nextParagraph.length <= maxChars) {
      currentParagraph = nextParagraph;
    } else {
      if (currentParagraph.trim()) {
        paragraphs.push(currentParagraph.trim());
      }

      currentParagraph = cleanSentence;
    }
  }

  if (currentParagraph.trim()) {
    paragraphs.push(currentParagraph.trim());
  }

  return paragraphs.filter(paragraph => paragraph.length > 20);
}

// ==================================================
// تقسيم النص إلى جمل
// يحاول الوقوف عند علامات نهاية الجمل
// ==================================================
function splitTextIntoSentences(text) {
  const sentences = [];
  let current = "";

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    current += char;

    const isEndMark =
      char === "." ||
      char === "؟" ||
      char === "?" ||
      char === "!" ||
      char === "؛";

    const nextChar = text[i + 1] || "";

    if (isEndMark && nextChar === " ") {
      sentences.push(current.trim());
      current = "";
    }
  }

  if (current.trim()) {
    sentences.push(current.trim());
  }

  if (sentences.length <= 1) {
    return splitByWordCount(text, 120);
  }

  return sentences;
}

// ==================================================
// في حال كان transcript بدون علامات ترقيم
// يتم تقسيمه كل عدد معين من الكلمات
// مع الحفاظ على الكلام كاملاً
// ==================================================
function splitByWordCount(text, wordsPerPart = 120) {
  const words = text.split(/\s+/).filter(Boolean);
  const parts = [];

  for (let i = 0; i < words.length; i += wordsPerPart) {
    parts.push(words.slice(i, i + wordsPerPart).join(" "));
  }

  return parts;
}

// ==================================================
// النص النهائي الذي سيتم نسخه من كل كرت
// ==================================================
function buildFullCopyText(paragraph, promptNum = 1) {
  let promptText;
  if (promptNum === 1) promptText = YOUTUBE_SEARCH_PROMPT_1;
  else if (promptNum === 2) promptText = YOUTUBE_SEARCH_PROMPT_2;
  else promptText = YOUTUBE_SEARCH_PROMPT_3;
  return `${paragraph}

${promptText}`;
}

// ==================================================
// عرض الكروت
// ==================================================
function renderCards(cards) {
  cardsContainer.innerHTML = "";

  cards.forEach(card => {
    const article = document.createElement("article");
    article.className = "card";

    const top = document.createElement("div");
    top.className = "card-top";

    const titleBox = document.createElement("div");

    const title = document.createElement("div");
    title.className = "card-title";
    title.textContent = `الفقرة رقم ${card.number}`;

    const meta = document.createElement("div");
    meta.className = "card-meta";
    meta.textContent = `${card.paragraph.length} حرف تقريباً`;

    titleBox.appendChild(title);
    titleBox.appendChild(meta);

    const cardButtons = document.createElement("div");
    cardButtons.className = "card-buttons";

    const copyBtn1 = document.createElement("button");
    copyBtn1.className = "copy-btn green-btn";
    copyBtn1.textContent = "نسخ بالبروم 1";
    copyBtn1.addEventListener("click", () => {
      copyText(card.fullCopyText1, copyBtn1, "نسخ بالبروم 1");
    });

    const copyBtn2 = document.createElement("button");
    copyBtn2.className = "copy-btn dark-btn";
    copyBtn2.textContent = "نسخ بالبروم 2";
    copyBtn2.addEventListener("click", () => {
      copyText(card.fullCopyText2, copyBtn2, "نسخ بالبروم 2");
    });

    const copyBtn3 = document.createElement("button");
    copyBtn3.className = "copy-btn blue-btn";
    copyBtn3.textContent = "نسخ بالبروم 3";
    copyBtn3.addEventListener("click", () => {
      copyText(card.fullCopyText3, copyBtn3, "نسخ بالبروم 3");
    });

    cardButtons.appendChild(copyBtn1);
    cardButtons.appendChild(copyBtn2);
    cardButtons.appendChild(copyBtn3);

    top.appendChild(titleBox);
    top.appendChild(cardButtons);

    const body = document.createElement("div");
    body.className = "card-body";

    const textBadge = document.createElement("div");
    textBadge.className = "badge";
    textBadge.textContent = "نص الفقرة الكامل من الفيديو";

    const textBox = document.createElement("div");
    textBox.className = "text-box";
    textBox.textContent = card.paragraph;

    const promptBadge1 = document.createElement("div");
    promptBadge1.className = "badge-1";
    promptBadge1.textContent = "البروم الأول (بحث يوتيوب متسلسل)";

    const promptBox1 = document.createElement("div");
    promptBox1.className = "prompt-box-1";
    promptBox1.textContent = YOUTUBE_SEARCH_PROMPT_1;

    const promptBadge2 = document.createElement("div");
    promptBadge2.className = "badge-2";
    promptBadge2.textContent = "البروم الثاني (بحث يوتيوب عميق وتحليلي)";

    const promptBox2 = document.createElement("div");
    promptBox2.className = "prompt-box-2";
    promptBox2.textContent = YOUTUBE_SEARCH_PROMPT_2;

    const promptBadge3 = document.createElement("div");
    promptBadge3.className = "badge-3";
    promptBadge3.textContent = "البروم الثالث (لقاءات القادة والتصريحات الرسمية)";

    const promptBox3 = document.createElement("div");
    promptBox3.className = "prompt-box-3";
    promptBox3.textContent = YOUTUBE_SEARCH_PROMPT_3;

    body.appendChild(textBadge);
    body.appendChild(textBox);
    body.appendChild(promptBadge1);
    body.appendChild(promptBox1);
    body.appendChild(promptBadge2);
    body.appendChild(promptBox2);
    body.appendChild(promptBadge3);
    body.appendChild(promptBox3);

    article.appendChild(top);
    article.appendChild(body);

    cardsContainer.appendChild(article);
  });
}

// ==================================================
// نسخ كل الفقرات
// ==================================================
function copyAllCards(promptNum = 1) {
  if (!finalCards.length) {
    showStatus("لا توجد فقرات لنسخها.", "error");
    return;
  }

  const allText = finalCards
    .map(card => {
      let ct;
      if (promptNum === 1) ct = card.fullCopyText1;
      else if (promptNum === 2) ct = card.fullCopyText2;
      else ct = card.fullCopyText3;
      return `==============================
الفقرة رقم ${card.number}
==============================

${ct}`;
    })
    .join("\n\n");

  let btn, originalText;
  if (promptNum === 1) { btn = copyAllBtn1; originalText = "نسخ كل الفقرات بالبروم 1"; }
  else if (promptNum === 2) { btn = copyAllBtn2; originalText = "نسخ كل الفقرات بالبروم 2"; }
  else { btn = copyAllBtn3; originalText = "نسخ كل الفقرات بالبروم 3"; }
  copyText(allText, btn, originalText);
}

// ==================================================
// نسخ النص إلى الحافظة
// ==================================================
async function copyText(text, button, originalText) {
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);

    button.textContent = "تم النسخ";
    button.disabled = true;

    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
    }, 1200);
  } catch (error) {
    console.error(error);

    const tempTextarea = document.createElement("textarea");
    tempTextarea.value = text;
    document.body.appendChild(tempTextarea);
    tempTextarea.select();

    try {
      document.execCommand("copy");
      button.textContent = "تم النسخ";
      button.disabled = true;

      setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
      }, 1200);
    } catch (copyError) {
      alert("فشل النسخ. انسخ النص يدوياً.");
    }

    document.body.removeChild(tempTextarea);
  }
}

// ==================================================
// عرض حالة في الصفحة
// ==================================================
function showStatus(message, type = "info") {
  statusBox.textContent = message;
  statusBox.className = "status";

  if (type === "error") {
    statusBox.classList.add("error");
  }

  if (type === "success") {
    statusBox.classList.add("success");
  }

  statusBox.classList.remove("hidden");
}

// ==================================================
// مسح كل شيء
// ==================================================
function clearAll() {
  youtubeUrlInput.value = "";
  rawTranscriptTextarea.value = "";
  clearResultsOnly();
  statusBox.className = "status hidden";
}

// ==================================================
// مسح النتائج فقط
// ==================================================
function clearResultsOnly() {
  finalCards = [];
  cardsContainer.innerHTML = "";
  paragraphCount.textContent = "0 فقرة";
  rawTranscriptTextarea.value = "";
  rawSection.classList.add("hidden");
  resultsSection.classList.add("hidden");
}