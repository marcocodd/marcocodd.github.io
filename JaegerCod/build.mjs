import * as esbuild from 'esbuild';
import { cp, mkdir, writeFile, readFile } from 'node:fs/promises';
import { watch } from 'node:fs';

const dev = process.argv.includes('--dev');
await mkdir('dist', { recursive: true });
const sync = () => cp('public', 'dist', { recursive: true });
await sync();

const settings = {
  entryPoints: ['src/main.jsx'],
  outfile: 'dist/site.js',
  bundle: true,
  minify: !dev,
  format: 'iife',
  jsx: 'automatic',
  target: ['es2020'],
  legalComments: 'eof',
  define: { 'process.env.NODE_ENV': JSON.stringify(dev ? 'development' : 'production') },
  external: ['./media/*'],
  logLevel: 'info',
  metafile: true
};

if (dev) {
  const ctx = await esbuild.context(settings);
  await ctx.watch();
  watch('public', { recursive: true }, () => sync().catch(console.error));
  const { port } = await ctx.serve({ servedir: 'dist', host: '127.0.0.1', port: 5173 });
  console.log('http://127.0.0.1:' + port);
} else {
  const { metafile } = await esbuild.build(settings);
  const used = new Set();
  for (const file of Object.keys(metafile.inputs)) {
    const part = file.split('node_modules/').pop();
    if (part !== file) used.add(part.split('/').slice(0, part[0] === '@' ? 2 : 1).join('/'));
  }
  const notices = ['Barlow — SIL Open Font License 1.1 · media/OFL.txt'];
  for (const name of [...used].sort()) {
    for (const entry of ['LICENSE','LICENSE.md','LICENSE.txt','LICENSE-MIT','LICENSE-MIT.txt','License','LICENCE']) {
      const license = await readFile('node_modules/' + name + '/' + entry, 'utf8').catch(() => null);
      if (license) { notices.push(name + '\n' + license.trim()); break; }
    }
  }
  await writeFile('dist/licenses.txt', notices.join('\n\n-----------------\n\n') + '\n');
}
