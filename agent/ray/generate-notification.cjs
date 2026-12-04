// SAM source: https://github.com/discordier/sam
// Generate locally; playback is handled separately by notify.ps1.
const fs = require('node:fs');
const path = require('node:path');
const SamJs = require('./samjs.cjs');
function writeWave(samples, destination) {
if (!samples || !samples.length) throw new Error('SAM produced no audio');
const header = Buffer.alloc(44);
header.write('RIFF', 0);
header.writeUInt32LE(36 + samples.length, 4);
header.write('WAVEfmt ', 8);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(1, 22);
header.writeUInt32LE(22050, 24);
header.writeUInt32LE(22050, 28);
header.writeUInt16LE(1, 32);
header.writeUInt16LE(8, 34);
header.write('data', 36);
header.writeUInt32LE(samples.length, 40);
fs.writeFileSync(destination, Buffer.concat([header, Buffer.from(samples)]));
}
module.exports = { writeWave };
if (require.main === module) {
  // --stdin avoids shell quoting and encoding issues for caller-supplied text.
  const fromStdin = process.argv[2] === '--stdin';
  const text = fromStdin ? fs.readFileSync(0, 'utf8') : (process.argv[2] ?? 'Task Complete');
  const destination = process.argv[3] ?? path.join(__dirname, 'task-complete.wav');
  if (!text.trim()) throw new Error('Text must not be empty');
  // SAM pitch is a period: larger values produce a lower voice.
  const voice = { speed: 72, pitch: 100, throat: 100, mouth: 110 };
  writeWave(new SamJs(voice).buf8(text.replace(/\s+/g, ' ').trim()), destination);
}
