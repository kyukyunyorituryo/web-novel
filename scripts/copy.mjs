import fs from 'fs';
import path from 'path';

const src = 'dist';
const dest = '../../novel';

// コピー先作成
fs.mkdirSync(dest, {
  recursive: true,
});

// コピー先の中身だけ削除
for (const file of fs.readdirSync(dest)) {
  // .git は除外
  if (file === '.git') continue;
  if (file === '.nojekyll') continue;
  if (file === 'README.md') continue;

  fs.rmSync(
    path.join(dest, file),
    {
      recursive: true,
      force: true,
    }
  );
}

// dist をコピー
fs.cpSync(src, dest, {
  recursive: true,
});

console.log('Copied');