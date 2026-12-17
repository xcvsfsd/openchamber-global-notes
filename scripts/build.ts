// 构建：本目录即为可安装扩展（panel 直出，无需打包）。built 产物必须随仓库提交。
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url)) + '/..';
const R = (p: string): string => resolve(root, p);

await mkdir(R('panel'), { recursive: true });

const panel = await Bun.build({
  entrypoints: [R('src/panel/main.ts')], format: 'iife', target: 'browser', minify: true,
});
if (!panel.success) { console.error(panel.logs.map((l) => l.message).join('\n')); process.exit(1); }
await writeFile(R('panel/main.js'), await panel.outputs[0]!.text());
console.log('build ok');
