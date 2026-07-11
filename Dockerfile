# استخدام Node.js 20 على Debian Slim
FROM node:20-slim

# تثبيت yt-dlp كـ binary مستقل + ffmpeg
RUN apt-get update && \
    apt-get install -y --no-install-recommends ffmpeg curl ca-certificates && \
    rm -rf /var/lib/apt/lists/*

# تحميل yt-dlp binary الرسمي مباشرة
RUN curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp \
    -o /usr/local/bin/yt-dlp && \
    chmod a+rx /usr/local/bin/yt-dlp

# التحقق من التثبيت
RUN yt-dlp --version

# مجلد العمل
WORKDIR /app

# نسخ ملفات التبعيات أولاً (للاستفادة من Docker cache)
COPY package*.json ./

# تثبيت مكتبات Node.js
RUN npm install --omit=dev

# نسخ كل ملفات المشروع
COPY . .

# المنفذ الذي سيستخدمه Railway
EXPOSE 3000

# تشغيل السيرفر
CMD ["node", "server.js"]
