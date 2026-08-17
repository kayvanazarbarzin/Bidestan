[CmdletBinding()]
param(
    [string]$OutputPath = "tel-standalone.html"
)

$ErrorActionPreference = "Stop"

$projectRoot = [System.IO.Path]::GetFullPath(
    (Split-Path -Parent $PSScriptRoot)
)
$outputFullPath = if ([System.IO.Path]::IsPathRooted($OutputPath)) {
    [System.IO.Path]::GetFullPath($OutputPath)
}
else {
    [System.IO.Path]::GetFullPath((Join-Path $projectRoot $OutputPath))
}

$allowedPrefix = $projectRoot.TrimEnd(
    [System.IO.Path]::DirectorySeparatorChar,
    [System.IO.Path]::AltDirectorySeparatorChar
) + [System.IO.Path]::DirectorySeparatorChar

if (-not $outputFullPath.StartsWith(
    $allowedPrefix,
    [System.StringComparison]::OrdinalIgnoreCase
)) {
    throw "Output path must stay inside the project root."
}

function Read-RequiredFile {
    param([string]$RelativePath)

    $fullPath = Join-Path $projectRoot $RelativePath
    if (-not (Test-Path -LiteralPath $fullPath -PathType Leaf)) {
        throw "Required file was not found: $RelativePath"
    }

    return [System.IO.File]::ReadAllText($fullPath)
}

function Convert-ToDataUri {
    param(
        [string]$RelativePath,
        [string]$MimeType
    )

    $fullPath = Join-Path $projectRoot $RelativePath
    if (-not (Test-Path -LiteralPath $fullPath -PathType Leaf)) {
        throw "Required asset was not found: $RelativePath"
    }

    $base64 = [Convert]::ToBase64String(
        [System.IO.File]::ReadAllBytes($fullPath)
    )
    return "data:$MimeType;base64,$base64"
}

$html = Read-RequiredFile "tel.html"
$css = Read-RequiredFile "assets/css/tel.css"
$dataScript = Read-RequiredFile "assets/js/tel-data.js"
$appScript = Read-RequiredFile "assets/js/tel-app.js"

$fontFiles = @(
    "Shabnam.woff2",
    "Shabnam-Medium.woff2",
    "Shabnam-Bold.woff2"
)

foreach ($fontFile in $fontFiles) {
    $woffFile = $fontFile -replace "\.woff2$", ".woff"
    $pattern = 'url\("\.\./fonts/' +
        [regex]::Escape($fontFile) +
        '"\) format\("woff2"\),\s*url\("\.\./fonts/' +
        [regex]::Escape($woffFile) +
        '"\) format\("woff"\)'
    $fontDataUri = Convert-ToDataUri "assets/fonts/$fontFile" "font/woff2"
    $replacement = 'url("' + $fontDataUri + '") format("woff2")'
    $css = [regex]::Replace($css, $pattern, $replacement)
}

$logoDataUri = Convert-ToDataUri "assets/images/bidestan-logo.jpg" "image/jpeg"

$stylesheetTag = '<link rel="stylesheet" href="assets/css/tel.css">'
$dataScriptTag = '<script defer src="assets/js/tel-data.js"></script>'
$appScriptTag = '<script defer src="assets/js/tel-app.js"></script>'

if (-not $html.Contains($stylesheetTag)) {
    throw "Stylesheet marker was not found in tel.html."
}
if (-not $html.Contains($dataScriptTag)) {
    throw "Data script marker was not found in tel.html."
}
if (-not $html.Contains($appScriptTag)) {
    throw "Application script marker was not found in tel.html."
}

$html = $html.Replace(
    $stylesheetTag,
    "<style>$([Environment]::NewLine)$css$([Environment]::NewLine)</style>"
)
$html = $html.Replace(
    'src="assets/images/bidestan-logo.jpg"',
    ('src="' + $logoDataUri + '"')
)
$html = $html.Replace(
    $dataScriptTag,
    "<script>$([Environment]::NewLine)$dataScript$([Environment]::NewLine)</script>"
)
$html = $html.Replace(
    $appScriptTag,
    "<script>$([Environment]::NewLine)$appScript$([Environment]::NewLine)</script>"
)

$outputDirectory = Split-Path -Parent $outputFullPath
if (-not (Test-Path -LiteralPath $outputDirectory -PathType Container)) {
    throw "Output directory does not exist: $outputDirectory"
}

[System.IO.File]::WriteAllText(
    $outputFullPath,
    $html,
    [System.Text.UTF8Encoding]::new($false)
)

Write-Output "Standalone file created: $outputFullPath"
