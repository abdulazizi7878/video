const { spawnSync } = require('child_process');

console.log('Analyzing audio volume chunks...');
for (let t = 0; t < 136; t += 5) {
  const res = spawnSync('npx.cmd', ['remotion', 'ffmpeg', '-ss', String(t), '-t', '5', '-i', 'public/audio/speaker.mp3', '-af', 'volumedetect', '-f', 'null', '-'], {
    encoding: 'utf8'
  });
  const text = (res.stdout || '') + (res.stderr || '');
  const maxMatch = text.match(/max_volume: ([-\d.]+) dB/);
  const meanMatch = text.match(/mean_volume: ([-\d.]+) dB/);
  console.log(`[${String(t).padStart(3, ' ')}s - ${String(t + 5).padStart(3, ' ')}s]: max=${maxMatch ? maxMatch[1] : 'N/A'} dB, mean=${meanMatch ? meanMatch[1] : 'N/A'} dB`);
}
