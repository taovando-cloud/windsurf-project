# Crear la carpeta images si no existe
$imagesFolder = ".\images"
if (-not (Test-Path -Path $imagesFolder)) {
    New-Item -ItemType Directory -Path $imagesFolder
}

# URLs de imágenes de ejemplo (reemplázalas con las que prefieras)
$imageUrls = @{
    "planta-feliz.png" = "https://cdn.pixabay.com/photo/2020/06/14/22/40/plant-5299407_1280.png"
    "fotosintesis.png" = "https://cdn.pixabay.com/photo/2020/06/15/16/18/photosynthesis-5301732_1280.png"
    "germinacion.png" = "https://cdn.pixabay.com/photo/2020/06/14/22/40/seedling-5299419_1280.png"
    "jardin-infantil.jpg" = "https://cdn.pixabay.com/photo/2016/11/30/08/48/boy-1872994_1280.jpg"
    "icono-sol.png" = "https://cdn.pixabay.com/photo/2017/01/10/03/06/sun-1968730_1280.png"
    "icono-agua.png" = "https://cdn.pixabay.com/photo/2013/07/12/19/15/water-154545_1280.png"
}

# Descargar cada imagen
foreach ($image in $imageUrls.GetEnumerator()) {
    $outputPath = Join-Path -Path $imagesFolder -ChildPath $image.Key
    Write-Host "Descargando $($image.Key)..."
    try {
        Invoke-WebRequest -Uri $image.Value -OutFile $outputPath
        Write-Host "✅ $($image.Key) descargado correctamente" -ForegroundColor Green
    } catch {
        Write-Host "❌ Error al descargar $($image.Key): $_" -ForegroundColor Red
    }
}

Write-Host "¡Descarga de imágenes completada!" -ForegroundColor Cyan
