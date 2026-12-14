param(
  [string]$Targets = "Video1Mars:v1_mars,Video2RedSquare:v2_redsquare,Video3Blockbuster:v3_blockbuster,Video4SwiftHeist:v4_swift,Video5FakeVermeer:v5_vermeer"
)
$ErrorActionPreference = "Stop"
Set-Location "C:\Users\kurma\.gemini\antigravity\scratch\yt-channel-batch"
if (-not (Test-Path "build\index.html")) {
  npx remotion bundle src/index.ts --out-dir build
}
foreach ($t in $Targets.Split(",")) {
  $parts = $t.Trim().Split(":")
  $comp = $parts[0]
  $slug = $parts[1]
  $silent = "out\${slug}_silent.mp4"
  $mix = "out\${slug}_mix.wav"
  $final = "out\${slug}.mp4"
  Write-Host "=== Rendering $comp -> $final ==="
  npx remotion render build $comp $silent --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe" --gl=angle --timeout=90000 --concurrency=3
  ffmpeg -y -i $silent -i $mix -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $final
  Remove-Item $silent -Force -ErrorAction SilentlyContinue
  ffprobe -v error -show_entries format=duration,size -of default=noprint_wrappers=1 $final
}
