$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$jobs = @(
    @{Folder='Assignment 06 - TCP Client Server\01 - TCP Communication'; Files=@('server.py','client.py')},
    @{Folder='Assignment 06 - TCP Client Server\02 - TCP File Transfer'; Files=@('server.py','client.py','sample.txt')},
    @{Folder='Assignment 08 - HTTP and Flask\01 - Python Flask'; Files=@('server.py','client.py')}
)
foreach ($job in $jobs) {
    $sources = @($job.Files | ForEach-Object { Join-Path $job.Folder $_ })
    Compress-Archive -LiteralPath $sources -DestinationPath ($job.Folder + '.zip') -Force
    Write-Host ('Created: ' + $job.Folder + '.zip')
}
Write-Host 'Python download bundles ready.'
