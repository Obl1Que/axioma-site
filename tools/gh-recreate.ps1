$ErrorActionPreference = 'Continue'
$cred = "protocol=https`nhost=github.com`n`n" | git credential fill
$pass = ($cred -split "`n" | Where-Object { $_ -like 'password=*' }) -replace 'password=',''
$d = 'C:\Users\Obl1Que\Desktop\site\tools'
$hdr = @('-H', ("Authorization: Bearer $pass"), '-H', 'User-Agent: dsh', '-H', 'Accept: application/vnd.github+json')
'--- delete old repo ---'
& curl.exe -s --max-time 60 -X DELETE @hdr 'https://api.github.com/repos/Obl1Que/axioma-site' | Select-Object -First 3
Start-Sleep -Seconds 3
'--- create public repo ---'
& curl.exe -s --max-time 60 -X POST @hdr -H 'Content-Type: application/json' --data-binary ("@$d\gh-new-repo.json") 'https://api.github.com/user/repos' | Out-String | ForEach-Object { if ($_.Length -gt 400) { $_.Substring(0, 400) } else { $_ } }