$ErrorActionPreference = 'Continue'
$cred = "protocol=https`nhost=github.com`n`n" | git credential fill
$pass = ($cred -split "`n" | Where-Object { $_ -like 'password=*' }) -replace 'password=',''
$r = & curl.exe -s -i --max-time 30 -H ("Authorization: Bearer $pass") -H 'User-Agent: dsh' 'https://api.github.com/repos/Obl1Que/axioma-site'
'--- headers (scopes) ---'
$r | Select-String -Pattern 'x-oauth-scopes|x-accepted|http/' | Select-Object -First 5
'--- permissions ---'
$j = ($r -join "`n" | Select-String -Pattern '\{' | Select-Object -Last 1).ToString()
try { $o = $j | ConvertFrom-Json; 'private=' + $o.private + ' | permissions=' + ($o.permissions | ConvertTo-Json -Compress) } catch { $j.Substring(0, [Math]::Min(300, $j.Length)) }