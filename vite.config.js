import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// На GitHub Pages сайт открывается не из корня, а по адресу
// https://gulievaajlin31.github.io/ec-final-admission-gulieva-mamedova/,
// поэтому при сборке все пути к файлам должны начинаться с имени репозитория.
// Локально (npm run dev) сайт по-прежнему открывается из корня;
// npm run preview показывает собранный сайт по тому же адресу, что и на Pages.
export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  base: command === 'build' || isPreview ? '/ec-final-admission-gulieva-mamedova/' : '/',
}))
