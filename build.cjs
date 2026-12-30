const fs = require('node:fs')
const {createHash} = require('node:crypto')
const {buildSync} = require('esbuild')

// Bundle all dependencies, including the race textures, into one portable file.
const {outputFiles} = buildSync({
  entryPoints: ['main.jsx'],
  // Bind the offline settings and drawing board only in the standalone build.
  inject: ['./local-ui.jsx'],
  bundle: true,
  minify: true,
  loader: {'.webp': 'dataurl'},
  legalComments: 'inline',
  write: false
})
const script = outputFiles[0].text.replace(/<\/script/gi, '<\\/script').replace(/\r\n?/g, '\n')
const digest = createHash('sha256').update(script).digest('base64')
const styles = ['balsamiq.css', 'style.css'].map(file => fs.readFileSync(file, 'utf8')).join('\n')
const notices = fs.readdirSync('licenses').filter(file => file.endsWith('.txt')).sort()
  .map(file => file + '\n' + fs.readFileSync('licenses/' + file, 'utf8'))
  .join('\n\n').replaceAll('--', '—')
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${digest}'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; connect-src 'self' data: blob: https://api.open-meteo.com https://geocoding-api.open-meteo.com; base-uri 'none'; form-action 'none'">
<link rel="icon" type="image/png" sizes="192x192" href="data:image/png;base64,${fs.readFileSync('bruno-192.png').toString('base64')}">
<title>Mischief — Doodle Playground</title>
<!--
Doodle Crew Footer by kedhareswer. Land data by Natural Earth.
Vacuum Cleaner by Gabby's Soundz, https://www.youtube.com/shorts/rjKC3d3c6OI
${notices}
-->
<style>${styles}</style>
</head>
<body id="top"><main></main><script>${script}</script></body>
</html>`

fs.mkdirSync('dist', {recursive:true})
fs.writeFileSync('dist/index.html', html)
console.log('Open dist/index.html in your browser.')
