@echo off
title Scraping Berita Auto-Start
echo Memulai Scraping Berita Server...

cd /d "c:\Nafi' Fauzi Al Fadhil\BPS%20Surabaya\Scraping new\scraping-berita-master\scraping-berita-master" 2>nul || cd /d "c:\Nafi' Fauzi Al Fadhil\BPS Surabaya\Scraping new\scraping-berita-master\scraping-berita-master"

:: Cek apakah port 3000 sudah digunakan
netstat -ano | findstr :3000 >nul
if %errorlevel% equ 0 (
    echo Server sudah berjalan di port 3000.
) else (
    echo Menjalankan Node.js server...
    start "Scraping Berita Server" cmd /c "npm start"
    timeout /t 3 /nobreak >nul
)

echo Membuka browser ke http://localhost:3000 ...
start http://localhost:3000/
exit
