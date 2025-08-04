# Teminat Mektubu Takip Sistemi

Bu uygulama, kredi ve teminat mektuplarını projeler ve bankalar bazında takip etmek için geliştirilmiş profesyonel bir finansal uygulamadır.

## Özellikler

- 📊 **Dashboard**: Genel bakış ve istatistikler
- 🏦 **Banka Yönetimi**: Banka ekleme, düzenleme ve silme
- 📁 **Proje Yönetimi**: Proje ekleme, düzenleme ve silme
- 📄 **Teminat Mektupları**: Teminat mektubu takibi ve yönetimi
- 💳 **Krediler**: Kredi takibi ve yönetimi
- 📈 **Analitik**: Detaylı raporlar ve grafikler
- 💱 **Döviz Çevirici**: Para birimi çevirme aracı
- 📱 **Responsive Tasarım**: Mobil ve masaüstü uyumlu

## Teknolojiler

- **Frontend**: React, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Hono.js, Node.js
- **Veritabanı**: MySQL/MariaDB
- **ORM**: Drizzle ORM
- **Tablolar**: Tabulator.js
- **Grafikler**: Recharts
- **State Management**: TanStack Query

## Kurulum

1. **Bağımlılıkları yükleyin:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Veritabanını kurun:**
   - MySQL/MariaDB'yi çalıştırın
   - `.env` dosyasını oluşturun ve veritabanı bilgilerini girin
   - SQL scriptini çalıştırın: `scripts/init-database.sql`

3. **Veritabanı şemasını güncelleyin:**
   \`\`\`bash
   npm run db:push
   \`\`\`

4. **Uygulamayı başlatın:**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Tarayıcıda açın:**
   \`\`\`
   http://localhost:5000
   \`\`\`

## Kullanım

1. **Banka Ekleme**: Sidebar'dan "Banka Yönetimi"ne tıklayın
2. **Proje Ekleme**: Sidebar'dan "Proje Yönetimi"ne tıklayın
3. **Teminat Mektubu Ekleme**: "Teminat Mektupları" sekmesinden "Ekle" butonuna tıklayın
4. **Kredi Ekleme**: "Krediler" sekmesinden "Ekle" butonuna tıklayın
5. **Raporları Görüntüleme**: "Analitik" sekmesinden grafikleri inceleyin

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır.
\`\`\`

Now you have the complete Turkish guarantee letters tracking application! The application includes:

1. **Complete Backend**: Hono.js server with MySQL/MariaDB integration
2. **Full Frontend**: React with TypeScript and Tailwind CSS
3. **Database Schema**: Complete tables for banks, projects, letters, and credits
4. **Turkish Interface**: All text and labels in Turkish
5. **Responsive Design**: Works on desktop and mobile
6. **Rich Features**: Charts, tables, modals, currency converter

To run the application:

1. Install dependencies: `npm install`
2. Set up your MySQL/MariaDB database
3. Run the SQL initialization script
4. Configure your `.env` file
5. Start the development server: `npm run dev`
6. Open `http://localhost:5000` in your browser

The application will show a professional financial dashboard for tracking guarantee letters and credits with full CRUD operations, analytics, and management features.
