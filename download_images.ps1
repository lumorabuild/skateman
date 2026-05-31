# Download all gallery images from Wayback Machine
$wb = "https://web.archive.org/web/20230605202515id_"
$base = "$wb/https://skateman.ca/wp-content/uploads/2021/08"
$baseSep = "$wb/https://skateman.ca/wp-content/uploads/2021/09"
$canadaDir = "C:\Users\kevin\.copaw\workspaces\default\skateman_archive\assets\images\canada"
$turkeyDir = "C:\Users\kevin\.copaw\workspaces\default\skateman_archive\assets\images\turkey"
$iranDir = "C:\Users\kevin\.copaw\workspaces\default\skateman_archive\assets\images\iran"

# Canada images (28)
$canada = @(
    "skateman-kevinebra-40-1521x910.jpg",
    "skateman-kevinebra-39-1365x910.jpg",
    "skateman-kevinebra-38-679x910.jpg",
    "skateman-kevinebra-37-544x910.jpg",
    "skateman-kevinebra-36-1521x910.jpg",
    "skateman-kevinebra-34-1521x910.jpg",
    "skateman-kevinebra-32-1365x910.jpg",
    "skateman-kevinebra-30-677x910.jpg",
    "skateman-kevinebra-29-1213x910.jpg",
    "skateman-kevinebra-27-1365x910.jpg",
    "skateman-kevinebra-25-1617x910.jpg",
    "skateman-kevinebra-24-1621x910.jpg",
    "skateman-kevinebra-23-1365x910.jpg",
    "skateman-kevinebra-2-1365x910.jpg",
    "skateman-kevinebra-1-1365x910.jpg",
    "skateman-kevinebra-54-1365x910.jpg",
    "skateman-kevinebra-53-1364x910.jpg",
    "skateman-kevinebra-52-scaled-1825x910.jpg",
    "skateman-kevinebra-51-1365x910.jpg",
    "skateman-kevinebra-50-1365x910.jpg",
    "skateman-kevinebra-49-1365x910.jpg",
    "skateman-kevinebra-48-1365x910.jpg",
    "skateman-kevinebra-47-1608x910.jpg",
    "skateman-kevinebra-46-1365x910.jpg",
    "skateman-kevinebra-45-1365x910.jpg",
    "skateman-kevinebra-44-1365x910.jpg",
    "skateman-kevinebra-43-1365x910.jpg",
    "skateman-kevinebra-42-1365x910.jpg"
)

# Turkey images (21)
$turkey = @(
    "531504_474606882605283_815347223_n-e1628119541501-1032x910.jpg",
    "skateman-kevinebra-3-604x910.jpg",
    "skateman-kevinebra-4-1369x910.jpg",
    "skateman-kevinebra-5-1369x910.jpg",
    "skateman-kevinebra-6-1369x910.jpg",
    "skateman-kevinebra-7-1365x910.jpg",
    "skateman-kevinebra-8-1365x910.jpg",
    "skateman-kevinebra-9-1365x910.jpg",
    "skateman-kevinebra-10-1365x910.jpg",
    "skateman-kevinebra-11-1365x910.jpg",
    "skateman-kevinebra-12-1365x910.jpg",
    "skateman-kevinebra-13-1365x910.jpg",
    "skateman-kevinebra-14-1365x910.jpg",
    "skateman-kevinebra-15-1365x910.jpg",
    "skateman-kevinebra-16-1365x910.jpg",
    "skateman-kevinebra-17-606x910.jpg",
    "skateman-kevinebra-18-1365x910.jpg",
    "skateman-kevinebra-19-606x910.jpg",
    "skateman-kevinebra-20-1365x910.jpg",
    "skateman-kevinebra-21-1371x910.jpg",
    "skateman-kevinebra-22-682x910.jpg"
)

# Iran images (7)
$iran = @(
    "6BC56CBB-ED4B-49A8-885B-710B63BC50D8-697x910.jpeg",
    "6AD7DD14-C81C-4C88-BC96-28B254E33D17-1365x910.jpeg",
    "8AE6A897-5653-4E59-9D89-EFF6175A2FBA-1365x910.jpeg",
    "0542CEF8-BA08-49E5-B738-961CF5745FFE-1365x910.jpeg",
    "CE50F064-C2F9-4429-82B4-79F5BC30E60D-1365x910.jpeg",
    "A4D0B6DA-29EB-4D7A-BB1C-C2B9276F1393-1365x910.jpeg",
    "E8D75643-9EE2-48E1-B7D0-D28EEF1EAEFE-1365x910.jpeg"
)

Write-Host "=== Downloading Canada gallery ($($canada.Count) images) ==="
$i = 0
foreach ($img in $canada) {
    $i++
    $url = "$base/$img"
    $out = "$canadaDir\canada_$i.jpg"
    try {
        Invoke-WebRequest -Uri $url -OutFile $out -ErrorAction Stop
        Write-Host "[$i/$($canada.Count)] OK - Canada #$i" -ForegroundColor Green
    } catch {
        Write-Host "[$i/$($canada.Count)] FAILED - $img" -ForegroundColor Red
    }
}

Write-Host "=== Downloading Turkey gallery ($($turkey.Count) images) ==="
$i = 0
foreach ($img in $turkey) {
    $i++
    $url = "$base/$img"
    $out = "$turkeyDir\turkey_$i.jpg"
    try {
        Invoke-WebRequest -Uri $url -OutFile $out -ErrorAction Stop
        Write-Host "[$i/$($turkey.Count)] OK - Turkey #$i" -ForegroundColor Green
    } catch {
        Write-Host "[$i/$($turkey.Count)] FAILED - $img" -ForegroundColor Red
    }
}

Write-Host "=== Downloading Iran gallery ($($iran.Count) images) ==="
$i = 0
foreach ($img in $iran) {
    $i++
    $url = "$baseSep/$img"
    $out = "$iranDir\iran_$i.jpeg"
    try {
        Invoke-WebRequest -Uri $url -OutFile $out -ErrorAction Stop
        Write-Host "[$i/$($iran.Count)] OK - Iran #$i" -ForegroundColor Green
    } catch {
        Write-Host "[$i/$($iran.Count)] FAILED - $img" -ForegroundColor Red
    }
}

Write-Host "=== Complete! ===" -ForegroundColor Cyan
