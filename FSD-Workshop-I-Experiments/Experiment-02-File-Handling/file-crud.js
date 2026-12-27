import { writeFile, readFile, appendFile, unlink } from 'node:fs/promises';

const file = 'notes.txt';
try {
  await writeFile(file, 'FSD Workshop-I
', 'utf8');
  console.log('File created.');
  console.log('Original content:
' + await readFile(file, 'utf8'));
  await appendFile(file, 'Learning Node.js file system module.
', 'utf8');
  console.log('Updated content:
' + await readFile(file, 'utf8'));
  await unlink(file);
  console.log('File deleted.');
} catch (error) {
  console.error('File operation failed:', error.message);
  process.exitCode = 1;
}
