# Script to remove DashboardLayout wrapper from all page files

$files = Get-ChildItem -Path "app\(dashboard)" -Recurse -Filter "*.tsx" | Where-Object { $_.Name -eq "page.tsx" }

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    
    if ($content -notmatch "DashboardLayout") {
        continue
    }
    
    Write-Host "Processing: $($file.FullName)"
    
    $content = $content -replace 'import\s+\{\s*DashboardLayout\s*\}\s+from\s+"@/components/layout/dashboard-layout"\r?\n', ''
    $content = $content -replace 'const\s+(admin|teacher|student|parent)SidebarItems\s*=\s*\[[^\]]*\]\r?\n\r?\n', ''
    $content = $content -replace '<DashboardLayout\s+sidebarItems=\{[^}]+\}\s+title="[^"]+"\>\r?\n\s*', ''
    $content = $content -replace '\s*</DashboardLayout>\r?\n(\s*\)\r?\n\})', '$1'
    
    Set-Content -Path $file.FullName -Value $content -NoNewline
    
    Write-Host "Updated successfully"
}

Write-Host "Done processing files"
