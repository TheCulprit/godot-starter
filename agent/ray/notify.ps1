# Play one notification sound synchronously. Do not retry automatically.
param(
    [Parameter(Position = 0)]
    [ValidateNotNullOrEmpty()]
    [string]$Text = 'Task Complete'
)

$ErrorActionPreference = 'Stop'
$soundPath = Join-Path $PSScriptRoot 'task-complete.wav'
$temporaryAudio = $Text -cne 'Task Complete'
$player = $null
try {
    if ($temporaryAudio) {
        $soundPath = Join-Path $PSScriptRoot ('speech-' + [guid]::NewGuid().ToString('N') + '.wav')
        $previousEncoding = $OutputEncoding
        try {
            $OutputEncoding = New-Object System.Text.UTF8Encoding $false
            $generationOutput = $Text | & node (Join-Path $PSScriptRoot 'generate-notification.cjs') --stdin $soundPath 2>&1
            if ($LASTEXITCODE -ne 0) { throw "SAM generation failed: $generationOutput" }
        }
        finally {
            $OutputEncoding = $previousEncoding
        }
    }
    if (-not (Test-Path -LiteralPath $soundPath)) {
        throw "Notification sound file not found: $soundPath"
    }
    $player = New-Object System.Media.SoundPlayer $soundPath
    $player.Load()
    $player.PlaySync()
}
finally {
    if ($null -ne $player) { $player.Dispose() }
    if ($temporaryAudio -and (Test-Path -LiteralPath $soundPath)) {
        Remove-Item -LiteralPath $soundPath
    }
}
