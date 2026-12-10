const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const htmlPath = path.join(ROOT, 'index.html');
const cssPath = path.join(ROOT, 'styles.css');

const html = fs.readFileSync(htmlPath, 'utf8');
const css = fs.readFileSync(cssPath, 'utf8');

const checks = [
  ['Declaración <!DOCTYPE html>', () => assert(html.trimStart().startsWith('<!DOCTYPE html>'))],
  ['Etiqueta <html lang="es">', () => assert(html.includes('<html lang="es">'))],
  ['Meta charset UTF-8 y viewport', () => {
    assert(html.includes('<meta charset="UTF-8"'));
    assert(html.includes('<meta name="viewport"'));
  }],
  ['Enlace a styles.css', () => assert(html.includes('href="styles.css"'))],
  ['Etiquetas semánticas principales', () => {
    for (const tag of ['<header', '<nav', '<main', '<section', '<article', '<aside', '<figure', '<figcaption', '<table', '<ol', '<ul', '<audio', '<details', '<summary', '<footer']) {
      assert(html.includes(tag), `Falta etiqueta semántica: ${tag}`);
    }
  }],
  ['Enlaces externos requeridos (W3Schools y MDN)', () => {
    assert(html.includes('https://www.w3schools.com/html/'));
    assert(html.includes('https://developer.mozilla.org/es/docs/Web/HTML'));
  }],
  ['Todas las etiquetas <img> tienen alt no vacío', () => {
    const imgTags = html.match(/<img\b[^>]*>/g) || [];
    assert(imgTags.length === 3, `Se esperaban 3 imágenes, se encontraron ${imgTags.length}`);
    for (const tag of imgTags) {
      const altMatch = tag.match(/\balt="([^"]+)"/);
      assert(altMatch && altMatch[1].trim().length > 5, `Imagen sin atributo alt descriptivo: ${tag}`);
    }
  }],
  ['Todos los recursos locales referenciados existen y no están vacíos', () => {
    const refs = [...html.matchAll(/(?:src|href)="(assets\/[^"]+|styles\.css)"/g)].map((m) => m[1]);
    assert(refs.length >= 5, 'Faltan referencias a recursos locales');
    for (const rel of refs) {
      const full = path.join(ROOT, rel);
      assert(fs.existsSync(full), `Recurso faltante: ${rel}`);
      assert(fs.statSync(full).size > 0, `Recurso vacío: ${rel}`);
    }
  }],
  ['CSS incluye diseño responsivo y foco accesible', () => {
    assert(css.includes('@media (max-width: 960px)'));
    assert(css.includes(':focus-visible'));
  }],
];

let passed = 0;
for (const [name, fn] of checks) {
  try {
    fn();
    passed += 1;
    console.log(`PASS: ${name}`);
  } catch (err) {
    console.error(`FAIL: ${name}\n  -> ${err.message}`);
    process.exitCode = 1;
  }
}

console.log(`\nResumen: ${passed}/${checks.length} verificaciones pasaron.`);
