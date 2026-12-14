Add-Type -AssemblyName System.Drawing

$W = 1200; $H = 630
$bmp = New-Object System.Drawing.Bitmap($W, $H)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = 'AntiAlias'
$g.TextRenderingHint = 'ClearTypeGridFit'
$g.InterpolationMode = 'HighQualityBicubic'

function New-RoundedPath([float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $r * 2
  $p.AddArc($x, $y, $d, $d, 180, 90)
  $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure()
  return $p
}

# Background gradient
$rect = New-Object System.Drawing.Rectangle(0, 0, $W, $H)
$bg = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.Color]::FromArgb(255, 6, 46, 42), [System.Drawing.Color]::FromArgb(255, 10, 59, 53), 35.0)
$g.FillRectangle($bg, $rect)

# Amber glow top-right
$amber = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(34, 240, 164, 58))
$g.FillEllipse($amber, 860, -230, 620, 620)
# Teal glow bottom-left
$tealGlow = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(46, 26, 154, 138))
$g.FillEllipse($tealGlow, -260, 330, 640, 640)

# Grid lines
$gridPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(16, 255, 255, 255), 1)
for ($x = 0; $x -le $W; $x += 48) { $g.DrawLine($gridPen, $x, 0, $x, $H) }
for ($y = 0; $y -le $H; $y += 48) { $g.DrawLine($gridPen, 0, $y, $W, $y) }

# Logo mark
$logoPath = New-RoundedPath 80 70 62 62 18
$logoBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 26, 154, 138))
$g.FillPath($logoBrush, $logoPath)
$whitePen = New-Object System.Drawing.Pen([System.Drawing.Color]::White, 3.6)
$whitePen.StartCap = 'Round'; $whitePen.EndCap = 'Round'; $whitePen.LineJoin = 'Round'
$g.DrawLines($whitePen, @(
  (New-Object System.Drawing.PointF(96, 101)),
  (New-Object System.Drawing.PointF(126, 101)),
  (New-Object System.Drawing.PointF(123, 118)),
  (New-Object System.Drawing.PointF(99, 118)),
  (New-Object System.Drawing.PointF(96, 101))
))
$g.DrawArc($whitePen, 102, 88, 18, 18, 180, 180)
$g.DrawLine($whitePen, 104, 108, 118, 108)
$g.DrawLine($whitePen, 105, 113, 115, 113)

# Brand name next to logo
$fontBrand = New-Object System.Drawing.Font("Segoe UI", 26, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$fontBrandSub = New-Object System.Drawing.Font("Segoe UI", 13, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$mutedBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 146, 178, 171))
$g.DrawString("Usaha Kita", $fontBrand, $whiteBrush, 158, 76)
$g.DrawString("KASIR & KEUANGAN OFFLINE", $fontBrandSub, $mutedBrush, 160, 110)

# Headline
$fontH1 = New-Object System.Drawing.Font("Segoe UI", 72, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$fontH1b = New-Object System.Drawing.Font("Segoe UI", 72, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString("Kelola usaha", $fontH1, $whiteBrush, 74, 196)
$accentBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 94, 214, 196))
$g.DrawString("tanpa sinyal.", $fontH1b, $accentBrush, 74, 272)

# Subheadline
$fontSub = New-Object System.Drawing.Font("Segoe UI", 24, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$softBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 185, 217, 211))
$g.DrawString("Kasir, stok, kas, dan laporan laba dalam satu aplikasi.", $fontSub, $softBrush, 78, 372)
$g.DrawString("Data tersimpan di perangkat Anda.", $fontSub, $softBrush, 78, 406)

# Chips
$fontChip = New-Object System.Drawing.Font("Segoe UI", 16, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$chipText = @("Windows 10/11", "Gratis", "100% Offline")
$x = 78
foreach ($t in $chipText) {
  $size = $g.MeasureString($t, $fontChip)
  $wChip = $size.Width + 34
  $chipPath = New-RoundedPath $x 470 $wChip 44 22
  $chipFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(30, 255, 255, 255))
  $g.FillPath($chipFill, $chipPath)
  $chipPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(70, 255, 255, 255), 1.4)
  $g.DrawPath($chipPen, $chipPath)
  $g.DrawString($t, $fontChip, $whiteBrush, $x + 17, 481)
  $x += $wChip + 12
}

# Right card shadow
$cardShadow = New-RoundedPath 706 122 424 386 28
$shadowBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(70, 0, 0, 0))
$g.FillPath($shadowBrush, $cardShadow)

# Right card
$card = New-RoundedPath 694 108 424 386 28
$cardBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 247, 251, 250))
$g.FillPath($cardBrush, $card)

# Card header
$fontCardSmall = New-Object System.Drawing.Font("Segoe UI", 13, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$fontCardLabel = New-Object System.Drawing.Font("Segoe UI", 15, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$fontCardValue = New-Object System.Drawing.Font("Segoe UI", 38, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$inkBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 37, 34))
$grayBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 125, 145, 140))
$greenBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 26, 138, 99))
$g.DrawString("PENJUALAN HARI INI", $fontCardSmall, $grayBrush, 730, 142)
$g.DrawString("Rp1.250.000", $fontCardValue, $inkBrush, 726, 166)
$g.DrawString("+18% dari kemarin", $fontCardLabel, $greenBrush, 730, 224)

# Bars
$barColors = @(160, 176, 168, 190, 182, 202, 224)
$barX = 730
for ($i = 0; $i -lt 7; $i++) {
  $barH = $barColors[$i]
  $isLast = ($i -eq 6)
  if ($isLast) {
    $c = [System.Drawing.Color]::FromArgb(255, 13, 128, 114)
  } else {
    $c = [System.Drawing.Color]::FromArgb(255, 158, 219, 210)
  }
  $b = New-Object System.Drawing.SolidBrush($c)
  $bp = New-RoundedPath $barX (424 - $barH) 38 $barH 7
  $g.FillPath($b, $bp)
  $barX += 50
}
$g.DrawLine((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 224, 235, 232), 1.5)), 728, 428, 1084, 428)

# Card footer badge
$badge = New-RoundedPath 728 448 356 34 10
$badgeBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 238, 248, 246))
$g.FillPath($badgeBrush, $badge)
$g.DrawString("Data tetap milik Anda - tanpa cloud", $fontCardSmall, $grayBrush, 744, 456)

$g.Dispose()
$out = "E:\UsahaKita-Web\assets\og-image.png"
$bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
Get-Item $out | Select-Object FullName, Length
