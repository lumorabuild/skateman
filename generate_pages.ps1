# Generate gallery album pages
$basePath = "C:\Users\kevin\.copaw\workspaces\default\skateman_archive"

function Build-Header {
    return @"
<!DOCTYPE html>
<html lang="en-US">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
    <title>$($args[0]) Gallery – Skateman Ltd.</title>
    <link rel="shortcut icon" href="../assets/images/LOGO.png" type="image/x-icon">
    <link rel="apple-touch-icon" href="../assets/images/LOGO.png">
    <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body>
    <header class="main_header">
        <div class="header_wrapper">
            <div class="logo">
                <a href="../index.html">
                    <img src="../assets/images/LOGO.png" alt="Skateman Ltd.">
                </a>
            </div>
            <nav id="main-nav">
                <ul class="menu">
                    <li><a href="../index.html">Home</a></li>
                    <li class="current-menu-item"><a href="../gallery.html">Gallery</a></li>
                    <li><a href="../stories.html">Storys</a></li>
                    <li><a href="../about.html">About</a></li>
                    <li><a href="https://gofund.me/de75a775" target="_blank">Donate Now</a></li>
                </ul>
            </nav>
            <div class="socials">
                <ul class="socials_list">
                    <li><a href="https://www.facebook.com/skateman.ca" target="_blank" class="ico_social_facebook">Facebook</a></li>
                    <li><a href="https://www.pinterest.ca/kevinebra/" target="_blank" class="ico_social_pinterest">Pinterest</a></li>
                    <li><a href="https://twitter.com/skatemanca" target="_blank" class="ico_social_twitter">Twitter</a></li>
                    <li><a href="https://www.instagram.com/kevin.ebra/" target="_blank" class="ico_social_instagram">Instagram</a></li>
                    <li><a href="https://skatemanca.tumblr.com/" target="_blank" class="ico_social_tumblr">Tumblr</a></li>
                    <li><a href="https://flickr.com/photos/38443316@N02/" target="_blank" class="ico_social_flickr">Flickr</a></li>
                    <li><a href="https://www.youtube.com/c/SkatemanTv/" target="_blank" class="ico_social_youtube">YouTube</a></li>
                    <li><a href="https://vimeo.com/skatemanca" target="_blank" class="ico_social_vimeo">Vimeo</a></li>
                    <li><a href="https://www.linkedin.com/company/skateman-ltd/" target="_blank" class="ico_social_linked">LinkedIn</a></li>
                </ul>
                <span class="phone">+1 604 600 7474</span>
            </div>
            <button class="mobile-toggle" id="mobile-toggle" aria-label="Toggle navigation">
                <span></span><span></span><span></span>
            </button>
        </div>
    </header>
"@
}

function Build-Footer {
    return @"
    <footer class="main_footer">
        <p class="copyright">&copy; 2026 Skateman Ltd. All rights reserved.</p>
    </footer>
    <script src="../assets/js/main.js"></script>
</body>
</html>
"@
}

function Build-GalleryPage {
    param($AlbumName, $Count, $Folder)
    
    $header = Build-Header $AlbumName
    
    $content = @"
    <div class="page-content">
        <a href="../gallery.html" class="album-back-link">&larr; Back to Gallery</a>
        <h1 class="page-title">$AlbumName Gallery</h1>
        <p style="margin-bottom:25px; font-size:14px; color:#7e7f81;">$Count pictures</p>
        
        <div class="gallery-dense" id="gallery-grid">
"@

    for ($i = 1; $i -le $Count; $i++) {
        if ($AlbumName -eq "Iran") {
            $ext = "jpeg"
        } else {
            $ext = "jpg"
        }
        $content += "            <div class=`"gallery-item`" onclick=`"openLightbox($($i-1))`"><img src=`"../assets/images/$Folder/${Folder}_$i.$ext`" alt=`"$AlbumName Photo $i`"><span class=`"item-num`">$i</span></div>`n"
    }
    
    $content += @"
        </div>
    </div>

    <!-- Lightbox -->
    <div class="lightbox" id="lightbox">
        <button class="lb-close" onclick="closeLightbox()">&times;</button>
        <div class="lb-nav">
            <button onclick="prevImage()">&lsaquo;</button>
            <button onclick="nextImage()">&rsaquo;</button>
        </div>
        <img id="lb-image" src="" alt="Gallery Image">
        <span class="lb-counter" id="lb-counter"></span>
    </div>
"@
    
    # Build image array for lightbox
    $imgArray = "["
    for ($i = 1; $i -le $Count; $i++) {
        if ($AlbumName -eq "Iran") {
            $imgArray += "'../assets/images/$Folder/${Folder}_$i.jpeg'"
        } else {
            $imgArray += "'../assets/images/$Folder/${Folder}_$i.jpg'"
        }
        if ($i -lt $Count) { $imgArray += "," }
    }
    $imgArray += "]"
    
    $script = @"
<script>
var images = $imgArray;
var currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    document.getElementById('lb-image').src = images[currentIndex];
    document.getElementById('lb-counter').textContent = (currentIndex + 1) + ' / ' + images.length;
    document.getElementById('lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
}

function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    document.getElementById('lb-image').src = images[currentIndex];
    document.getElementById('lb-counter').textContent = (currentIndex + 1) + ' / ' + images.length;
}

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    document.getElementById('lb-image').src = images[currentIndex];
    document.getElementById('lb-counter').textContent = (currentIndex + 1) + ' / ' + images.length;
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (document.getElementById('lightbox').classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'ArrowRight') nextImage();
    }
});
</script>
"@

    $footer = Build-Footer
    
    return $header + $content + $script + $footer
}

# Generate Canada gallery
Set-Content -Path "$basePath\gallery\canada.html" -Value (Build-GalleryPage -AlbumName "Canada" -Count 28 -Folder "canada")
Write-Host "✓ Created gallery/canada.html" -ForegroundColor Green

# Generate Turkey gallery
Set-Content -Path "$basePath\gallery\turkey.html" -Value (Build-GalleryPage -AlbumName "Turkey" -Count 21 -Folder "turkey")
Write-Host "✓ Created gallery/turkey.html" -ForegroundColor Green

# Generate Iran gallery
Set-Content -Path "$basePath\gallery\iran.html" -Value (Build-GalleryPage -AlbumName "Iran" -Count 7 -Folder "iran")
Write-Host "✓ Created gallery/iran.html" -ForegroundColor Green

Write-Host "=== All gallery pages generated ===" -ForegroundColor Cyan
