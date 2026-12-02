# Öğrenci Kayıt Sistemi

Node.js, Express ve MongoDB kullanılarak hazırlanmış temel CRUD (Create, Read, Update, Delete) projesidir.

## Özellikler
- Öğrenci ekleme
- Öğrencileri listeleme
- Öğrenci bilgilerini güncelleme
- Öğrenci kaydını silme
- Öğrenci numarasının benzersiz olması
- Responsive, basit web arayüzü

## Kullanılan teknolojiler
- Node.js
- Express.js
- MongoDB
- Mongoose
- HTML, CSS, JavaScript

## Kurulum

### 1. Gereksinimler
Bilgisayarınızda Node.js ve MongoDB kurulu olmalıdır. MongoDB Atlas da kullanılabilir.

### 2. Projeyi indirin ve paketleri kurun
```bash
npm install
```

### 3. Ortam dosyasını oluşturun
`.env.example` dosyasını `.env` olarak kopyalayın ve MongoDB bağlantı adresinizi yazın.

macOS / Linux:
```bash
cp .env.example .env
```

Windows:
```bash
copy .env.example .env
```

MongoDB yerel kurulum için varsayılan bağlantı:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/ogrenci_db
PORT=3000
```

### 4. Uygulamayı çalıştırın
```bash
npm start
```

Tarayıcıda şu adresi açın:
http://localhost:3000

Geliştirme modunda otomatik yeniden başlatma:
```bash
npm run dev
```

## API uç noktaları

| HTTP | Endpoint | Açıklama |
|---|---|---|
| GET | `/api/students` | Öğrencileri listele |
| POST | `/api/students` | Öğrenci ekle |
| PUT | `/api/students/:id` | Öğrenci güncelle |
| DELETE | `/api/students/:id` | Öğrenci sil |

### POST örneği
```json
{
  "name": "Ayşe Yılmaz",
  "studentNo": "2026001",
  "department": "Bilgisayar Programcılığı"
}
```

## GitHub'a yükleme
GitHub üzerinde yeni bir repository oluşturun. Ardından proje klasöründe terminali açıp çalıştırın:

```bash
git init
git add .
git commit -m "Öğrenci kayıt sistemi CRUD uygulaması"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/REPO_ADI.git
git push -u origin main
```

`KULLANICI_ADIN` ve `REPO_ADI` alanlarını kendi GitHub bilgilerinizle değiştirin.

> Güvenlik: `.env` dosyanızı GitHub'a yüklemeyin. `.gitignore` içinde zaten listelenmiştir. MongoDB bağlantı şifrenizi paylaşmayın.
