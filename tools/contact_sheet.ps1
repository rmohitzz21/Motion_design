# usage (from engine/): powershell -ExecutionPolicy Bypass -File ..\tools\contact_sheet.ps1 <name> t1 t2 t3 t4 t5 t6 t7 t8   -> snaps\<name>.jpg
param([Parameter(Mandatory)][string]$n, [Parameter(ValueFromRemainingArguments)][string[]]$times)
$ErrorActionPreference = 'Stop'
if ($times.Count -ne 8) { throw "need exactly 8 times (got $($times.Count))" }
Push-Location snaps
try {
  $inputs = $times | ForEach-Object { '-i'; "$_.jpg" }
  ffmpeg -v error -y @inputs -filter_complex "[0][1][2][3][4][5][6][7]xstack=inputs=8:layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0|0_h0|w0_h0|w0+w1_h0|w0+w1+w2_h0,scale=1600:-1" "$n.jpg"
} finally { Pop-Location }
