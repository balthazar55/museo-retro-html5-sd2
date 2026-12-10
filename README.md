# Museo Digital de Videojuegos Retro — Evaluación 2 (SD2: Introducción a HTML5)

Página web estática estructurada con **HTML5 semántico** y **CSS3 responsivo**, desarrollada por **Di Mauro Vergara** para la unidad curricular **Inteligencia Artificial** de la UNETI.

- **Sitio desplegado en Vercel:** https://museo-retro-html5-sd2.vercel.app
- **Repositorio en GitHub:** https://github.com/balthazar55/museo-retro-html5-sd2

## Estructura del proyecto

```text
sd2_museo_retro/
├── index.html                  # Documento HTML5 semántico completo
├── styles.css                  # Hoja de estilos CSS3 responsiva y accesible
├── assets/
│   ├── arcade-cabinet.svg      # Ilustración vectorial de máquina arcade
│   ├── consola-8bit.svg        # Ilustración vectorial de consola de 8 bits
│   ├── portatil-retro.svg      # Ilustración vectorial de consola portátil
│   └── chiptune-intro.wav      # Pista de audio chiptune de 8 bits (<audio>)
├── test/
│   └── verify.js               # Verificación automatizada de HTML5 y recursos
├── vercel.json                 # Configuración de despliegue estático en Vercel
└── README.md
```

## Verificación local

```bash
node test/verify.js
```

Para previsualizar en navegador desde esta carpeta:

```bash
python3 -m http.server 3001
```
