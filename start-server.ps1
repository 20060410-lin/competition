# 名画改造计划 - 启动服务器
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "          名画改造计划 - 本地开发服务器" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# 检查Node.js是否可用
try {
    $nodeVersion = node --version 2>$null
    if ($nodeVersion) {
        Write-Host "检测到Node.js: $nodeVersion" -ForegroundColor Green
        Write-Host "正在使用Node.js启动HTTP服务器..." -ForegroundColor Yellow
        Write-Host ""
        Write-Host "服务器启动后，请在浏览器中访问: http://localhost:8080" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "按 Ctrl+C 停止服务器" -ForegroundColor Gray
        Write-Host ""
        
        # 使用Node.js的http-server
        # 首先尝试全局安装的http-server
        try {
            npx http-server -p 8080 -c-1
        } catch {
            Write-Host "无法使用npx http-server，尝试使用Python..." -ForegroundColor Yellow
            $pythonVersion = python --version 2>$null
            if ($pythonVersion) {
                Write-Host "检测到Python: $pythonVersion" -ForegroundColor Green
                python -m http.server 8080
            } else {
                Write-Host "未找到Python，使用PowerShell内置HTTP服务器..." -ForegroundColor Yellow
                # 使用PowerShell的简单HTTP服务器
                $listener = New-Object System.Net.HttpListener
                $listener.Prefixes.Add("http://localhost:8080/")
                $listener.Start()
                Write-Host "PowerShell HTTP服务器已启动: http://localhost:8080" -ForegroundColor Green
                
                while ($listener.IsListening) {
                    $context = $listener.GetContext()
                    $request = $context.Request
                    $response = $context.Response
                    
                    $path = $request.Url.LocalPath
                    if ($path -eq "/") {
                        $path = "/index.html"
                    }
                    
                    $filePath = Join-Path $PSScriptRoot $path.TrimStart("/")
                    
                    if (Test-Path $filePath) {
                        $content = [System.IO.File]::ReadAllBytes($filePath)
                        $extension = [System.IO.Path]::GetExtension($filePath)
                        
                        switch ($extension) {
                            ".html" { $response.ContentType = "text/html; charset=utf-8" }
                            ".css" { $response.ContentType = "text/css; charset=utf-8" }
                            ".js" { $response.ContentType = "application/javascript; charset=utf-8" }
                            ".png" { $response.ContentType = "image/png" }
                            ".jpg" { $response.ContentType = "image/jpeg" }
                            ".gif" { $response.ContentType = "image/gif" }
                            ".svg" { $response.ContentType = "image/svg+xml" }
                            default { $response.ContentType = "application/octet-stream" }
                        }
                        
                        $response.ContentLength64 = $content.Length
                        $response.OutputStream.Write($content, 0, $content.Length)
                    } else {
                        $response.StatusCode = 404
                        $response.Close()
                        continue
                    }
                    
                    $response.Close()
                }
            }
        }
    } else {
        throw "Node.js not found"
    }
} catch {
    Write-Host ""
    Write-Host "未检测到Node.js或Python，请安装其中之一" -ForegroundColor Red
    Write-Host ""
    Write-Host "Node.js下载: https://nodejs.org/" -ForegroundColor Yellow
    Write-Host "Python下载: https://www.python.org/downloads/" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "或者您可以直接在浏览器中打开 index.html 文件" -ForegroundColor Cyan
    Write-Host ""
    
    # 尝试直接打开文件
    $indexPath = Join-Path $PSScriptRoot "index.html"
    if (Test-Path $indexPath) {
        Start-Process $indexPath
    }
}
