param(
  [string]$Targets = "Video1Mars:v1_mars,Video2RedSquare:v2_redsquare,Video3Blockbuster:v3_blockbuster,Video4SwiftHeist:v4_swift,Video5FakeVermeer:v5_vermeer",
  [switch]$Upscale2K
)
$ErrorActionPreference = "Stop"
Set-Location "C:\Users\kurma\.gemini\antigravity\scratch\yt-channel-batch"
npx remotion bundle src/index.ts --out-dir build
foreach ($t in $Targets.Split(",")) {
  $parts = $t.Trim().Split(":")
  $comp = $parts[0]
  $slug = $parts[1]
  $silent = "out\${slug}_silent.mp4"
  $mix = "out\${slug}_mix.wav"
  $final = "out\${slug}.mp4"
  Write-Host "=== Rendering $comp -> $final ==="
  npx remotion render build $comp $silent --timeout=120000 --concurrency=2
  if ($LASTEXITCODE -ne 0) { throw "Remotion render failed for $comp" }
  if ($Upscale2K) {
    $vf = "scale=1440:2560:flags=lanczos,scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv"
    $maxrate = "24M"; $bufsize = "48M"
  } else {
    $vf = "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv"
    $maxrate = "16M"; $bufsize = "32M"
  }
  ffmpeg -y -i $silent -i $mix -vf $vf -c:v libx264 -profile:v high -level:v 4.1 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -g 15 -keyint_min 15 -sc_threshold 0 -bf 2 -flags +cgop -crf 18 -maxrate $maxrate -bufsize $bufsize -bsf:v "h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0" -c:a aac -b:a 384k -ar 48000 -movflags +faststart -use_editlist 0 -shortest $final
  if ($LASTEXITCODE -ne 0) { throw "FFmpeg mux failed for $final" }
  Remove-Item $silent -Force -ErrorAction SilentlyContinue
  ffprobe -v error -show_entries format=duration,size -of default=noprint_wrappers=1 $final
}
