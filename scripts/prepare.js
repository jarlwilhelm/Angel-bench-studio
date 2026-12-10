// Bundles everything the studio used to load from the internet, so the app works fully offline.
const fs = require('fs'), path = require('path');
const www = path.join(__dirname, '..', 'www'), nm = path.join(__dirname, '..', 'node_modules');

// Build number, so the app can tell when a newer build is on GitHub
try {
  const idx = path.join(www, 'index.html'), run = parseInt(process.env.GITHUB_RUN_NUMBER || '0', 10);
  fs.writeFileSync(idx, fs.readFileSync(idx, 'utf8').replace('<head>', '<head><script>window.AB_BUILD=' + run + '</script>'));
  console.log('Build number', run);
} catch (e) { console.warn('Build number not set:', e.message); }

// MP3 encoder (the studio loads ./lame.min.js first)
try {
  fs.copyFileSync(path.join(nm, 'lamejs', 'lame.min.js'), path.join(www, 'lame.min.js'));
  console.log('MP3 encoder bundled');
} catch (e) { console.warn('MP3 encoder not bundled:', e.message); }

// Fonts (replaces the Google Fonts link with local files)
const fonts = [['@fontsource/inter', [400, 500, 600]], ['@fontsource/barlow-condensed', [500, 600, 700]], ['@fontsource/playfair-display', [700]], ['@fontsource/share-tech-mono', [400]]];
try {
  const out = path.join(www, 'fonts', 'files');
  fs.mkdirSync(out, { recursive: true });
  let css = '';
  for (const [pkg, weights] of fonts) {
    const dir = path.join(nm, pkg);
    for (const w of weights) {
      const f = path.join(dir, w + '.css');
      if (!fs.existsSync(f)) { console.warn('missing', f); continue; }
      css += fs.readFileSync(f, 'utf8').replace(/url\(\.\/files\/([^)]+)\)/g, (m, fn) => {
        const src = path.join(dir, 'files', fn);
        if (fs.existsSync(src)) fs.copyFileSync(src, path.join(out, fn));
        return 'url(./files/' + fn + ')';
      }) + '\n';
    }
  }
  fs.writeFileSync(path.join(www, 'fonts', 'fonts.css'), css);
  const idx = path.join(www, 'index.html');
  let h = fs.readFileSync(idx, 'utf8');
  h = h.replace(/<link rel="preconnect"[^>]*>/g, '').replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fonts/fonts.css">');
  fs.writeFileSync(idx, h);
  console.log('Fonts bundled');
} catch (e) { console.warn('Fonts not bundled (system fonts will be used):', e.message); }
