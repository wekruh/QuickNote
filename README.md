# QuickNote — Mini Sprint

QuickNote, alışveriş sırasında hızlıca not oluşturmak, notları listelemek, detayını görmek, düzenlemek ve silmek için hazırlanmış küçük bir React Native uygulamasıdır.

## Özellikler

- Home ekranında not listeleme
- Not yokken boş state gösterimi
- Floating `+` butonu ile not ekleme ekranına geçiş
- Başlık ve içerik girerek not kaydetme
- Kaydedilen notu Home ekranında gösterme
- Nota dokununca Note Detail ekranına geçiş
- Detay ekranında notun tam görünümünü gösterme
- Detay ekranında silme onay modalı ile not silme
- Silme sonrası Home ekranına dönme ve listeyi güncelleme
- React Navigation ile ekran geçişleri
- `useState` ile note state yönetimi
- `FlatList` ile not listeleme

## Bonus Özellikler

- Dark mode desteği
- Edit note ekranı ve güncelleme akışı
- Swipe-to-delete desteği
- Swipe-to-delete için silme onayı
- Reusable UI component yapısı

## Kullanılan Teknolojiler

- React Native CLI
- React Native 0.85.2
- React 19.2.3
- TypeScript
- React Navigation Native Stack
- React Native Safe Area Context
- React Native Screens
- Jest
- ESLint

## Kurulum

Bağımlılıkları yükleyin:

```bash
npm install
```

iOS için, macOS ortamında Pod bağımlılıklarını yükleyin:

```bash
cd ios && pod install && cd ..
```

## Android Çalıştırma

Android emülatörünü başlatın veya fiziksel cihaz bağlayın, ardından:

```bash
npm run android
```

## iOS Çalıştırma

iOS simülatörünü başlatın veya fiziksel cihaz bağlayın, ardından:

```bash
npm run ios
```

## Kontrol Komutları

```bash
npm run lint
npx tsc --noEmit
npm test -- --runInBand
```

## Proje Yapısı

```text
QuickNote/
├── App.tsx
├── src/
│   ├── components/
│   │   ├── Button.tsx
│   │   ├── ConfirmModal.tsx
│   │   ├── EmptyState.tsx
│   │   ├── Header.tsx
│   │   ├── Input.tsx
│   │   └── NoteCard.tsx
│   ├── constants/
│   │   ├── colors.ts
│   │   ├── layout.ts
│   │   └── typography.ts
│   ├── context/
│   │   └── ThemeContext.tsx
│   ├── screens/
│   │   ├── AddNoteScreen.tsx
│   │   ├── EditNoteScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   └── NoteDetailScreen.tsx
│   ├── types/
│   │   └── index.ts
│   └── utils/
│       └── formatDate.ts
├── android/
├── ios/
└── package.json
```

## Figma

https://www.figma.com/design/RZ8frXfpT0ZZNrGa0jkeS3/QuickNote-%E2%80%94-Mini-Sprint-UI?node-id=0-1&t=XmVGGdZCRV8oxJ9L-1

## Teslim Notu

Bu proje Pratech PRT-CASE-MOBİL case çalışması için hazırlanmıştır.