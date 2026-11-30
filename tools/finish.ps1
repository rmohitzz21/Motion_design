# usage (from engine/): powershell -ExecutionPolicy Bypass -File ..\tools\finish.ps1 vo.mp3 Output_Name   (after rendering p1.mp4, p2.mp4 ...)
param([Parameter(Mandatory)][string]$VO, [Parameter(Mandatory)][string]$NAME)
$ErrorActionPreference = 'Stop'
Get-ChildItem p*.mp4 | Where-Object { $_.Name -match '^p(\d+)\.mp4$' } | Sort-Object { [int]($_.Name -replace '\D', '') } |
  ForEach-Object { "file '$($_.Name)'" } | Set-Content -Encoding ascii list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy v.mp4
ffmpeg -v error -y -i v.mp4 -i $VO -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$NAME.mp4"
ffmpeg -v error -y -i "$NAME.mp4" -filter_complex "[0:v]split[a][b];[a]scale=1920:-2,crop=1920:1080,boxblur=28:2,eq=brightness=-0.12:saturation=1.15[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,format=yuv420p[v]" -map "[v]" -map 0:a -c:v libx264 -crf 18 -preset veryfast -r 24 -c:a copy -movflags +faststart "${NAME}_YouTube_16x9.mp4"
Write-Host "done: $NAME.mp4 and ${NAME}_YouTube_16x9.mp4"
