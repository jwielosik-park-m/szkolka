// GitHub Pages nie zna tras aplikacji. Dla nieistniejącego pliku odsyła 404.html,
// więc kopia index.html sprawia, że odświeżenie podstrony (np. /rosliny) otwiera aplikację.
import { copyFileSync } from 'node:fs'

copyFileSync('dist/index.html', 'dist/404.html')
