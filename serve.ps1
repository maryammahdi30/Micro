param(
  [int]$Port = 8080
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

$listener = New-Object System.Net.HttpListener
$url = "http://localhost:$Port/"
$listener.Prefixes.Add($url)
try {
  $listener.Start()
} catch {
  $Port = 8085
  $listener = New-Object System.Net.HttpListener
  $url = "http://localhost:$Port/"
  $listener.Prefixes.Add($url)
  $listener.Start()
}

Write-Host "Serving HC-SR04 Interactive Deck at $url" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop." -ForegroundColor Gray

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".ico"  = "image/x-icon"
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $reqPath = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
    if ($reqPath -eq "/" -or $reqPath -eq "") { $reqPath = "/index.html" }

    $safeRel = $reqPath.TrimStart("/").Replace("/", [IO.Path]::DirectorySeparatorChar)
    $fullPath = [IO.Path]::GetFullPath((Join-Path $root $safeRel))

    if (-not $fullPath.StartsWith($root, [StringComparison]::OrdinalIgnoreCase)) {
      $ctx.Response.StatusCode = 403
      $ctx.Response.Close()
      continue
    }

    if (Test-Path $fullPath -PathType Leaf) {
      $ext = [IO.Path]::GetExtension($fullPath).ToLowerInvariant()
      $contentType = $mimeTypes[$ext]
      if (-not $contentType) { $contentType = "application/octet-stream" }
      $bytes = [IO.File]::ReadAllBytes($fullPath)
      $ctx.Response.ContentType = $contentType
      $ctx.Response.ContentLength64 = $bytes.Length
      $ctx.Response.AddHeader("Cache-Control", "no-store")
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $ctx.Response.StatusCode = 404
      $msg = [Text.Encoding]::UTF8.GetBytes("404 Not Found")
      $ctx.Response.OutputStream.Write($msg, 0, $msg.Length)
    }
    $ctx.Response.Close()
  }
} finally {
  $listener.Stop()
}
