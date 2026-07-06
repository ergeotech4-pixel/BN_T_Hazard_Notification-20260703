# Геотехникийн аюулыг мэдээлэх тайлан — GitHub flat package

Энэ хувилбар нь `assets/` folder ашиглахгүй. Бүх HTML, CSS, JavaScript болон зураг нэг folder дотор задгай байрлана.

## Файлын бүтэц

```text
index.html
styles.css
script.js
logo.jpeg
location-map.JPG
slope-section.JPG
crack-photo-1.jpg
crack-photo-2.jpg
```

## Ашиглах заавар

1. ZIP файлыг задлана.
2. Дээрх бүх файлыг GitHub repository-ийн root folder дотор шууд upload хийнэ.
3. GitHub Pages асаах бол **Settings → Pages → Deploy from a branch → main / root** гэж сонгоно.
4. Тайланг browser дээр нээхдээ `index.html` файлыг ажиллуулна.

## Зассан зүйл

- `assets/logo.jpeg` → `logo.jpeg`
- `assets/location-map.JPG` → `location-map.JPG`
- `assets/slope-section.JPG` → `slope-section.JPG`
- `assets/crack-photo-1.jpg` → `crack-photo-1.jpg`
- `assets/crack-photo-2.jpg` → `crack-photo-2.jpg`
- Cache query буюу `?v=...` хэсгийг авсан.
- TARP түвшинг Normal/1/2/3 байдлаар зөв ажиллахаар JavaScript-г шинэчилсэн.
- Зураг том харагдах, тайлангийн өргөн арай илүү байх CSS override нэмсэн.
