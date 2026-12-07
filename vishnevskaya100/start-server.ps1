$root = [IO.Path]::GetFullPath($PSScriptRoot).TrimEnd('\') + '\'
$server = New-Object System.Net.HttpListener
$server.Prefixes.Add('http://localhost:8001/')
$server.IgnoreWriteExceptions = $true
$types = @{'.html'='text/html; charset=utf-8';'.css'='text/css';'.js'='application/javascript';'.png'='image/png';'.jpg'='image/jpeg';'.jpeg'='image/jpeg';'.svg'='image/svg+xml';'.mp3'='audio/mpeg';'.wav'='audio/wav';'.mp4'='video/mp4';'.pdf'='application/pdf';'.json'='application/json';'.webp'='image/webp'}
try {
 $server.Start(); Write-Host 'Promenade: http://localhost:8001/'
 while ($server.IsListening) {
  $ctx = $server.GetContext(); $res = $ctx.Response; $stream = $null
  try {
   $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
   if (!$path) {$path='index.html'}
   $file = [IO.Path]::GetFullPath([IO.Path]::Combine($root,$path.Replace('/','\')))
   if (!$file.StartsWith($root,[StringComparison]::OrdinalIgnoreCase) -or !(Test-Path -LiteralPath $file -PathType Leaf)) {$res.StatusCode=404; continue}
   $ext=[IO.Path]::GetExtension($file).ToLowerInvariant(); $res.ContentType=$types[$ext]; if (!$res.ContentType){$res.ContentType='application/octet-stream'}
   $res.Headers['Accept-Ranges']='bytes'; $res.Headers['Cache-Control']='no-cache'
   $stream=[IO.File]::OpenRead($file); $length=$stream.Length; $start=[long]0; $end=$length-1
   $range=$ctx.Request.Headers['Range']
   if ($range -and $range -match '^bytes=(\d*)-(\d*)$') {
    if ($Matches[1]) {$start=[long]$Matches[1]; if ($Matches[2]) {$end=[Math]::Min([long]$Matches[2],$end)}} elseif ($Matches[2]) {$start=[Math]::Max(0,$length-[long]$Matches[2])}
    if ($start -ge $length -or $end -lt $start) {$res.StatusCode=416; $res.Headers['Content-Range']="bytes */$length"; continue}
    $res.StatusCode=206; $res.Headers['Content-Range']="bytes $start-$end/$length"
   }
   $remaining=$end-$start+1; $res.ContentLength64=$remaining
   if ($ctx.Request.HttpMethod -ne 'HEAD') {
    $stream.Position=$start; $buffer=New-Object byte[] 65536
    while ($remaining -gt 0) {$n=$stream.Read($buffer,0,[int][Math]::Min($buffer.Length,$remaining)); if ($n -le 0){break}; $res.OutputStream.Write($buffer,0,$n); $remaining-=$n}
   }
  } catch { Write-Verbose $_ } finally {if ($stream){$stream.Dispose()}; try {$res.Close()} catch {}}
 }
} finally {$server.Close()}
