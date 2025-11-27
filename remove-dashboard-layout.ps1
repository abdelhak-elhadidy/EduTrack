# Script to remove DashboardLayout wrapper from all page files

$files = Get-ChildItem -Path "app\(dashboard)" -Recurse -Filter "*.tsx" | Where-Object { $_.Name -eq "page.tsx" }

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    
    # Skip if file doesn't contain DashboardLayout
    if ($content -notmatch "DashboardLayout") {
        continue
    }
    
    Write-Host "Processing: $($file.FullName)"
    
    # Remove the import statement for DashboardLayout
    $content = $content -replace 'import\s+\{\s*DashboardLayout\s*\}\s+from\s+"@/components/layout/dashboard-layout"\r?\n', ''
    
    # Remove the const sidebarItems declaration
    $content = $content -replace 'const\s+(admin|teacher|student|parent)SidebarItems\s*=\s*\[[^\]]*\]\r?\n\r?\n', ''
    
    # Remove <DashboardLayout ...> opening tag
    $content = $content -replace '<DashboardLayout\s+sidebarItems=\{[^}]+\}\s+title="[^"]+"\>\r?\n\s*', ''
    
    # Remove </DashboardLayout> closing tag and adjust indentation
    $content = $content -replace '\s*</DashboardLayout>\r?\n(\s*\)\r?\n\})', '$1'
    
    # Save the file
    Set-Content -Path $file.FullName -Value $content -NoNewline
    
    Write-Host "  ✓ Updated"
}

Write-Host ""
Write-Host "Done! Updated files."
