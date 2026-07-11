# استخدام Node.js 20 على Debian Slim
FROM node:20-slim

# تثبيت Python3 + pip + ffmpeg + أدوات مساعدة
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    python3 \
    python3-pip \
    ffmpeg \
    ca-certificates && \
    rm -rf /var/lib/apt/lists/*

# تثبيت yt-dlp عبر pip (الطريقة الأكثر استقراراً)
RUN pip3 install yt-dlp --break-system-packages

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
