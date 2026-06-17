# C++ Cheat Sheet

Website tra cứu nhanh C++ hiện đại, tập trung vào cú pháp, STL, idioms và các snippets thường dùng. Nội dung ngắn gọn, có ví dụ code C++ và từ khóa song ngữ để tìm kiếm nhanh.

## Tính năng

- Astro + Starlight documentation site.
- Search toàn trang bằng Pagefind sau khi build.
- Sidebar, table of contents, previous/next navigation.
- Dark mode và light mode.
- Syntax highlighting cho C++ và copy button cho code block.
- Responsive trên desktop và mobile.

## Cài đặt

```bash
npm install
```

Trên PowerShell Windows nếu `npm` bị chặn bởi execution policy, dùng:

```powershell
npm.cmd install
```

## Chạy local

```bash
npm run dev
```

Hoặc trên PowerShell:

```powershell
npm.cmd run dev
```

## Build

```bash
npm run build
```

Build output nằm trong thư mục `dist/`.

## Preview

```bash
npm run preview
```

## Deploy

GitHub Pages đã được cấu hình bằng GitHub Actions trong `.github/workflows/deploy.yml`.
Mỗi lần push lên nhánh `main`, workflow sẽ build và publish thư mục `dist/`.

URL dự kiến:

```txt
https://junndung.github.io/cplus-cheat-sheet/
```

## Cấu trúc thư mục

```txt
.
├── astro.config.mjs
├── package.json
├── public/
│   └── favicon.svg
├── src/
│   ├── content.config.ts
│   ├── content/docs/
│   │   ├── introduction.mdx
│   │   ├── stl-containers.mdx
│   │   └── ...
│   └── styles/custom.css
└── tsconfig.json
```

## Nội dung chính

- Introduction, Basic Syntax, Variables & Data Types.
- Input / Output, Operators, Conditions, Loops, Functions.
- Arrays, Strings, Pointers, References, Dynamic Memory.
- Struct, Enum, OOP, Templates, Lambda, Smart Pointers.
- STL Containers, STL Algorithms.
- Exception Handling, File Handling, Modern C++.
- Competitive Programming, Interview Questions, Common Snippets.
