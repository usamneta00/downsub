const express = require("express");
const { execFile } = require("child_process");
const path = require("path");
const fs = require("fs");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;

// ==================================================
// Middleware
// ==================================================
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ==================================================
// تحميل ملف Cookies من Environment Variable
// YOUTUBE_COOKIES = محتوى cookies.txt مشفراً بـ Base64
// ==================================================
const COOKIES_FILE = path.join(os.tmpdir(), "yt_cookies.txt");
let hasCookies = false;

function prepareCookies() {
  const cookiesBase64 = process.env.YOUTUBE_COOKIES;
  if (!cookiesBase64) {
    console.log("[cookies] لا يوجد YOUTUBE_COOKIES — سيعمل بدون كوكيز");
    return;
  }
  try {
    const content = Buffer.from(cookiesBase64.trim(), "base64").toString("utf8");
    fs.writeFileSync(COOKIES_FILE, content, "utf8");
    hasCookies = true;
    console.log("[cookies] ✅ تم تحميل ملف الكوكيز بنجاح");
  } catch (e) {
    console.error("[cookies] ❌ خطأ في فك تشفير الكوكيز:", e.message);
  }
}

prepareCookies();

// ==================================================
// استخراج معرّف الفيديو من الرابط
// ==================================================
function extractVideoId(url) {
  const match = url.match(
    /(?:v=|youtu\.be\/|youtube\.com\/live\/)([^&\n?#]+)/
  );
  return match ? match[1] : null;
}

// ==================================================
// تنظيف مجلد مؤقت
// ==================================================
function cleanup(dir) {
  try {
    fs.rmSync(dir, { recursive: true, force: true });
  } catch (e) {
    // تجاهل أخطاء الحذف
  }
}

// ==================================================
// جلب الترجمة باستخدام yt-dlp
// ==================================================
function getTranscript(youtubeUrl) {
  return new Promise((resolve, reject) => {
    const videoId = extractVideoId(youtubeUrl);
    if (!videoId) {
      return reject(new Error("رابط YouTube غير صالح"));
    }

    // إنشاء مجلد مؤقت فريد
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "yt-"));
    const outputTemplate = path.join(tmpDir, "%(id)s");

    const args = [
      "--write-subs",        // ترجمة مرفوعة
      "--write-auto-subs",   // ترجمة تلقائية
      "--sub-lang", "ar",    // اللغة العربية أولاً
      "--skip-download",     // لا تحمل الفيديو
      "--no-playlist",       // فيديو واحد فقط
      "--no-warnings",
      "--no-check-formats",  // تجاوز التحقق من صيغة الفيديو
      "--ignore-no-formats-error", // تجاهل خطأ عدم وجود صيغ مدعومة
      "-f", "ba",           // اطلب أفضل صوت فقط لتجنب طلب صيغ معقدة
      "-o", outputTemplate,
    ];

    // إضافة ملف الكوكيز إذا كان متاحاً
    if (hasCookies) {
      args.push("--cookies", COOKIES_FILE);
      console.log("[yt-dlp] ✅ يعمل مع كوكيز YouTube");
    } else {
      console.log("[yt-dlp] ⚠️ يعمل بدون كوكيز");
    }

    args.push(youtubeUrl);

    console.log(`[yt-dlp] جاري جلب ترجمة: ${youtubeUrl}`);

    execFile("yt-dlp", args, { timeout: 90000 }, (error, stdout, stderr) => {
      if (error) {
        cleanup(tmpDir);
        console.error("[yt-dlp] خطأ:", error.message);
        const msg = error.message.includes("Sign in")
          ? "YouTube يطلب تسجيل الدخول. أضف YOUTUBE_COOKIES في إعدادات Railway."
          : "فشل تشغيل yt-dlp: " + error.message;
        return reject(new Error(msg));
      }

      // البحث عن ملف الترجمة المُنشأ
      let files = [];
      try {
        files = fs.readdirSync(tmpDir);
      } catch (e) {
        return reject(new Error("لم يتم إنشاء ملفات مؤقتة"));
      }

      // أولوية: vtt ثم srt ثم أي شيء آخر
      const subFile =
        files.find((f) => f.endsWith(".ar.vtt")) ||
        files.find((f) => f.endsWith(".ar.srt")) ||
        files.find((f) => f.includes(".ar.")) ||
        files.find((f) => f.endsWith(".vtt")) ||
        files.find((f) => f.endsWith(".srt")) ||
        files[0];

      if (!subFile) {
        cleanup(tmpDir);
        return reject(
          new Error(
            "لم يتم العثور على ترجمة لهذا الفيديو. تأكد أن الفيديو يحتوي على ترجمة عربية أو تلقائية."
          )
        );
      }

      try {
        const content = fs.readFileSync(path.join(tmpDir, subFile), "utf8");
        const lang = subFile.includes(".ar.") ? "ar" : "other";
        console.log(`[yt-dlp] تم جلب الترجمة: ${subFile} (${content.length} حرف)`);
        cleanup(tmpDir);
        resolve({ content, lang, filename: subFile });
      } catch (readError) {
        cleanup(tmpDir);
        reject(new Error("فشل قراءة ملف الترجمة: " + readError.message));
      }
    });
  });
}

// ==================================================
// API: POST /api/transcript
// ==================================================
app.post("/api/transcript", async (req, res) => {
  const { url } = req.body;

  if (!url || typeof url !== "string") {
    return res.status(400).json({ success: false, error: "يجب إرسال رابط YouTube" });
  }

  const isYoutube =
    url.includes("youtube.com/watch") ||
    url.includes("youtu.be/") ||
    url.includes("youtube.com/live/");

  if (!isYoutube) {
    return res.status(400).json({ success: false, error: "الرابط ليس رابط YouTube صالح" });
  }

  try {
    const { content, lang, filename } = await getTranscript(url);
    res.json({ success: true, transcript: content, lang, filename });
  } catch (err) {
    console.error("[API Error]", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==================================================
// الصفحة الرئيسية
// ==================================================
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ==================================================
// تشغيل السيرفر
// ==================================================
app.listen(PORT, () => {
  console.log(`✅ السيرفر يعمل على المنفذ ${PORT}`);
  console.log(`🌐 افتح: http://localhost:${PORT}`);
});
