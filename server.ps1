$port = 8000
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Any, $port)
try {
    $listener.Start()
    Write-Host "Server successfully started on port $port."
    Write-Host "Please open http://localhost:8000/ to test locally."
} catch {
    Write-Host "Failed to start listener. Port $port might already be in use: $_"
    exit
}

# ═══ GOOGLE DRIVE SERVER CONFIG UTILITIES ═══

function Load-GDriveConfig {
    $filePath = Join-Path (Get-Location) "gdrive_config.json"
    $config = @{}
    if (Test-Path $filePath) {
        try {
            $jsonText = [System.IO.File]::ReadAllText($filePath)
            $obj = ConvertFrom-Json $jsonText
            if ($null -ne $obj) {
                foreach ($prop in $obj.psobject.Properties) {
                    $config[$prop.Name] = $prop.Value
                }
            }
        } catch {
            Write-Host "Error parsing gdrive_config.json: $_"
        }
    }
    return $config
}

function Save-GDriveConfig {
    param($config)
    $filePath = Join-Path (Get-Location) "gdrive_config.json"
    $jsonText = $config | ConvertTo-Json -Depth 100 -Compress
    [System.IO.File]::WriteAllText($filePath, $jsonText)
}

function Get-AccessToken {
    $config = Load-GDriveConfig
    if ($null -eq $config -or -not $config.refresh_token) {
        return $null
    }
    
    $now = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
    # If token is still valid for more than 5 minutes (300 seconds), reuse it
    if ($config.expiry_time -and ($config.expiry_time -gt ($now + 300))) {
        return $config.access_token
    }
    
    # Token expired, refresh it
    Write-Host "Refreshing Google Drive access token..."
    $body = @{
        client_id = $config.client_id
        client_secret = $config.client_secret
        refresh_token = $config.refresh_token
        grant_type = "refresh_token"
    }
    try {
        $res = Invoke-RestMethod -Uri "https://oauth2.googleapis.com/token" -Method Post -Body $body
        $config.access_token = $res.access_token
        $config.expiry_time = $now + $res.expires_in
        Save-GDriveConfig $config
        Write-Host "Google token successfully refreshed."
        return $config.access_token
    } catch {
        Write-Host "Error refreshing Google access token: $_"
        return $null
    }
}

function Invoke-GDriveApi {
    param(
        [string]$Uri,
        [string]$Method = "Get",
        $Headers = @{},
        $Body = $null,
        [string]$ContentType = "application/json"
    )
    
    $token = Get-AccessToken
    if (-not $token) {
        throw "Google Drive is not authenticated or token refresh failed."
    }
    
    $authHeaders = @{
        "Authorization" = "Bearer $token"
    }
    foreach ($k in $Headers.Keys) {
        $authHeaders[$k] = $Headers[$k]
    }
    
    $params = @{
        Uri = $Uri
        Method = $Method
        Headers = $authHeaders
    }
    if ($null -ne $Body) {
        $params["Body"] = $Body
        if ($ContentType) {
            $params["ContentType"] = $ContentType
        }
    }
    
    return Invoke-RestMethod @params
}

function Get-GDriveFolderId {
    $config = Load-GDriveConfig
    if ($null -eq $config -or -not $config.access_token) { return $null }
    if ($config.folder_id) { return $config.folder_id }
    
    Write-Host "Querying Google Drive parent folder..."
    $q = "name = 'Fun Moments Gallery' and mimeType = 'application/vnd.google-apps.folder' and trashed = false"
    $uri = "https://www.googleapis.com/drive/v3/files?q=$([System.Uri]::EscapeDataString($q))&fields=files(id)"
    $res = Invoke-GDriveApi -Uri $uri
    
    $folderId = $null
    if ($res.files -and $res.files.Count -gt 0) {
        $folderId = $res.files[0].id
        Write-Host "Found existing Google Drive folder: $folderId"
    } else {
        Write-Host "Creating new Google Drive folder 'Fun Moments Gallery'..."
        $body = @{
            name = "Fun Moments Gallery"
            mimeType = "application/vnd.google-apps.folder"
        } | ConvertTo-Json -Compress
        $res = Invoke-GDriveApi -Uri "https://www.googleapis.com/drive/v3/files" -Method Post -Body $body
        $folderId = $res.id
        Write-Host "Created new Google Drive folder: $folderId"
    }
    
    $config.folder_id = $folderId
    Save-GDriveConfig $config
    return $folderId
}

function Get-GDriveMetadataFileId {
    param($folderId)
    $config = Load-GDriveConfig
    if ($null -eq $config -or -not $config.access_token) { return $null }
    if ($config.metadata_file_id) { return $config.metadata_file_id }
    
    Write-Host "Querying Google Drive metadata.json..."
    $q = "name = 'metadata.json' and '$folderId' in parents and trashed = false"
    $uri = "https://www.googleapis.com/drive/v3/files?q=$([System.Uri]::EscapeDataString($q))&fields=files(id)"
    $res = Invoke-GDriveApi -Uri $uri
    
    if ($res.files -and $res.files.Count -gt 0) {
        $fileId = $res.files[0].id
        $config.metadata_file_id = $fileId
        Save-GDriveConfig $config
        Write-Host "Found existing metadata.json: $fileId"
        return $fileId
    }
    return $null
}

function Send-Response {
    param(
        $Stream,
        [string]$Status,
        [string]$ContentType,
        [string]$Body
    )
    $bodyBytes = [System.Text.Encoding]::UTF8.GetBytes($Body)
    $header = "HTTP/1.1 $Status`r`nContent-Type: $ContentType`r`nContent-Length: $($bodyBytes.Length)`r`nConnection: close`r`n`r`n"
    $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
    $Stream.Write($headerBytes, 0, $headerBytes.Length)
    $Stream.Write($bodyBytes, 0, $bodyBytes.Length)
}

# ═══ MAIN TCP LISTENER LOOP ═══

while ($true) {
    $client = $null
    try {
        $client = $listener.AcceptTcpClient()
        $stream = $client.GetStream()
        
        # Read request headers (up to double CRLF)
        $headersData = [System.Collections.Generic.List[byte]]::new()
        $foundEnd = $false
        while (-not $foundEnd) {
            $b = $stream.ReadByte()
            if ($b -eq -1) { break }
            $headersData.Add($b)
            $len = $headersData.Count
            if ($len -ge 4 -and $headersData[$len-4] -eq 13 -and $headersData[$len-3] -eq 10 -and $headersData[$len-2] -eq 13 -and $headersData[$len-1] -eq 10) {
                $foundEnd = $true
            }
            if ($len -gt 8192) { break } # Safety limit for headers
        }
        
        if ($headersData.Count -eq 0) {
            $client.Close()
            continue
        }
        
        $headersText = [System.Text.Encoding]::UTF8.GetString($headersData.ToArray())
        
        # Parse Request Line
        $method = ""
        $urlPath = ""
        $queryString = ""
        if ($headersText -match '^([A-Z]+)\s+([^\s\?]+)(?:\?([^\s]+))?\s+HTTP') {
            $method = $Matches[1]
            $urlPath = $Matches[2]
            $queryString = $Matches[3]
        }
        
        # Decode URL path
        $urlPath = [System.Uri]::UnescapeDataString($urlPath)
        if ($urlPath -eq "/") {
            $urlPath = "/index.html"
        }
        
        # Parse Query Params
        $queryParams = @{}
        if ($queryString) {
            foreach ($part in $queryString.Split('&')) {
                $kv = $part.Split('=')
                if ($kv.Length -eq 2) {
                    $queryParams[$kv[0]] = [System.Uri]::UnescapeDataString($kv[1])
                }
            }
        }
        
        # Parse Headers
        $headers = @{}
        foreach ($line in $headersText.Split("`r`n")) {
            if ($line -match '^([^:]+):\s*(.*)$') {
                $headers[$Matches[1].ToLower()] = $Matches[2].Trim()
            }
        }
        
        # Read Body (if any)
        $contentLength = 0
        if ($headers.ContainsKey("content-length")) {
            [int]::TryParse($headers["content-length"], [ref]$contentLength)
        }
        
        $bodyBytes = [byte[]]::new(0)
        if ($contentLength -gt 0) {
            $bodyBytes = [byte[]]::new($contentLength)
            $readAccumulator = 0
            while ($readAccumulator -lt $contentLength) {
                $read = $stream.Read($bodyBytes, $readAccumulator, $contentLength - $readAccumulator)
                if ($read -le 0) { break }
                $readAccumulator += $read
            }
        }
        
        # ROUTE INCOMING REQUESTS
        
        # ─── API: Google Drive Status ───
        if ($urlPath -eq "/api/gdrive/status") {
            $config = Load-GDriveConfig
            $response = @{
                connected = ($null -ne $config -and [bool]$config.refresh_token)
            }
            if ($response.connected) {
                try {
                    $folderId = Get-GDriveFolderId
                    $response["folderId"] = $folderId
                } catch {
                    $response["connected"] = $false
                    $response["error"] = $_.ToString()
                }
            }
            $body = $response | ConvertTo-Json -Compress
            Send-Response $stream "200 OK" "application/json" $body
        }
        
        # ─── API: Google Drive Setup ───
        elseif ($urlPath -eq "/api/gdrive/setup" -and $method -eq "POST") {
            $bodyText = [System.Text.Encoding]::UTF8.GetString($bodyBytes)
            $json = ConvertFrom-Json $bodyText
            
            $config = Load-GDriveConfig
            if ($null -eq $config) { $config = @{} }
            $config.client_id = $json.clientId
            $config.client_secret = $json.clientSecret
            Save-GDriveConfig $config
            
            Send-Response $stream "200 OK" "application/json" '{"success":true}'
        }
        
        # ─── API: Google Drive Connect (Redirect to OAuth Consent) ───
        elseif ($urlPath -eq "/api/gdrive/connect") {
            $config = Load-GDriveConfig
            if ($null -eq $config -or -not $config.client_id) {
                Send-Response $stream "400 Bad Request" "text/plain" "Client ID not configured."
                $client.Close()
                continue
            }
            
            $scope = "https://www.googleapis.com/auth/drive.file"
            $redirectUri = "http://localhost:8000/api/gdrive/callback"
            $authUrl = "https://accounts.google.com/o/oauth2/v2/auth?client_id=$($config.client_id)&redirect_uri=$([System.Uri]::EscapeDataString($redirectUri))&response_type=code&scope=$([System.Uri]::EscapeDataString($scope))&access_type=offline&prompt=consent"
            
            # HTTP 302 Redirect
            $header = "HTTP/1.1 302 Found`r`nLocation: $authUrl`r`nContent-Length: 0`r`nConnection: close`r`n`r`n"
            $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
            $stream.Write($headerBytes, 0, $headerBytes.Length)
        }
        
        # ─── API: Google Drive Callback (Token Exchange) ───
        elseif ($urlPath -eq "/api/gdrive/callback") {
            $code = $queryParams["code"]
            if (-not $code) {
                Send-Response $stream "400 Bad Request" "text/plain" "Missing code parameter."
                $client.Close()
                continue
            }
            
            $config = Load-GDriveConfig
            $now = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
            $body = @{
                client_id = $config.client_id
                client_secret = $config.client_secret
                code = $code
                grant_type = "authorization_code"
                redirect_uri = "http://localhost:8000/api/gdrive/callback"
            }
            
            try {
                $res = Invoke-RestMethod -Uri "https://oauth2.googleapis.com/token" -Method Post -Body $body
                $config.access_token = $res.access_token
                $config.refresh_token = $res.refresh_token
                $config.expiry_time = $now + $res.expires_in
                
                # Clear cached folder IDs just in case they re-connected a different account
                $config.folder_id = $null
                $config.metadata_file_id = $null
                Save-GDriveConfig $config
                
                # Setup folder immediately
                $folderId = Get-GDriveFolderId
                
                $html = @"
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Google Drive Connected</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: #07080a;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
      margin: 0;
      -webkit-font-smoothing: antialiased;
    }
    .card {
      text-align: center;
      background: rgba(255,255,255,0.03);
      padding: 40px;
      border-radius: 16px;
      border: 1px solid rgba(255,255,255,0.08);
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
      max-width: 400px;
      width: 90%;
    }
    .icon {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: rgba(52, 199, 89, 0.1);
      border: 2px solid #34c759;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 20px auto;
    }
    h2 { color: #34c759; margin: 0 0 10px 0; font-size: 1.4rem; font-weight: 700; letter-spacing: -0.02em; }
    p { margin: 0 0 24px 0; font-size: 0.88rem; color: #8e8e93; line-height: 1.4; }
    .footer { margin: 0; font-size: 0.78rem; color: #636366; }
  </style>
</head>
<body>
  <div class="card">
    <div class="icon">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#34c759" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </div>
    <h2>Google Drive Connected!</h2>
    <p>Your shared cloud database has been successfully configured and is ready to sync.</p>
    <p class="footer">This tab will close automatically...</p>
  </div>
  <script>
    setTimeout(() => {
      if (window.opener) {
        window.opener.postMessage("gdrive-connected", "*");
        window.close();
      } else {
        window.location.href = "/";
      }
    }, 2000);
  </script>
</body>
</html>
"@
                Send-Response $stream "200 OK" "text/html; charset=utf-8" $html
            } catch {
                Send-Response $stream "500 Internal Server Error" "text/plain" "Failed to exchange authorization code: $_"
            }
        }
        
        # ─── API: Google Drive Sync Metadata ───
        elseif ($urlPath -eq "/api/gdrive/sync" -and $method -eq "POST") {
            try {
                $folderId = Get-GDriveFolderId
                if (-not $folderId) {
                    Send-Response $stream "401 Unauthorized" "application/json" '{"error":"Not connected"}'
                    $client.Close()
                    continue
                }
                
                $metadataFileId = Get-GDriveMetadataFileId $folderId
                
                $bodyText = [System.Text.Encoding]::UTF8.GetString($bodyBytes)
                $clientData = ConvertFrom-Json $bodyText
                
                # Read remote metadata
                $cloudData = $null
                if ($metadataFileId) {
                    try {
                        $cloudDataText = Invoke-GDriveApi -Uri "https://www.googleapis.com/drive/v3/files/$metadataFileId?alt=media"
                        if ($cloudDataText -is [string]) {
                            $cloudData = ConvertFrom-Json $cloudDataText
                        } else {
                            $cloudData = $cloudDataText
                        }
                    } catch {
                        Write-Host "Error reading remote metadata: $_"
                    }
                }
                
                # Reconcile local and cloud metadata
                $mergedData = @{
                    media = @()
                    albums = @{}
                }
                
                $localMedia = @()
                if ($clientData.media) { $localMedia = $clientData.media }
                
                $cloudMedia = @()
                if ($cloudData -and $cloudData.media) { $cloudMedia = $cloudData.media }
                
                $mediaDict = @{}
                foreach ($item in $cloudMedia) {
                    $mediaDict[$item.id] = $item
                }
                
                foreach ($item in $localMedia) {
                    if ($mediaDict.ContainsKey($item.id)) {
                        $cloudItem = $mediaDict[$item.id]
                        if (-not $item.gdriveFileId -and $cloudItem.gdriveFileId) {
                            $item.gdriveFileId = $cloudItem.gdriveFileId
                            $item.blobKey = $cloudItem.gdriveFileId
                        }
                        $mediaDict[$item.id] = $item
                    } else {
                        $mediaDict[$item.id] = $item
                    }
                }
                $mergedData.media = $mediaDict.Values | Sort-Object -Property createdAt -Descending
                
                $localAlbums = @{}
                if ($clientData.albums) { $localAlbums = $clientData.albums }
                
                $cloudAlbums = @{}
                if ($cloudData -and $cloudData.albums) { $cloudAlbums = $cloudData.albums }
                
                $albumKeys = @()
                if ($cloudAlbums.psobject) { $albumKeys += $cloudAlbums.psobject.Properties.Name }
                if ($localAlbums.psobject) { $albumKeys += $localAlbums.psobject.Properties.Name }
                $albumKeys = $albumKeys | Select-Object -Unique
                
                foreach ($key in $albumKeys) {
                    $cAlbum = $null
                    if ($cloudAlbums.psobject -and $cloudAlbums.psobject.Properties[$key]) { $cAlbum = $cloudAlbums.$key }
                    $lAlbum = $null
                    if ($localAlbums.psobject -and $localAlbums.psobject.Properties[$key]) { $lAlbum = $localAlbums.$key }
                    
                    if ($cAlbum -and $lAlbum) {
                        $ids = @()
                        if ($cAlbum.mediaIds) { $ids += $cAlbum.mediaIds }
                        if ($lAlbum.mediaIds) { $ids += $lAlbum.mediaIds }
                        $ids = $ids | Select-Object -Unique
                        
                        $mergedData.albums[$key] = @{
                            name = $lAlbum.name
                            mediaIds = $ids
                        }
                    } elseif ($cAlbum) {
                        $mergedData.albums[$key] = $cAlbum
                    } else {
                        $mergedData.albums[$key] = $lAlbum
                    }
                }
                
                $mergedJson = $mergedData | ConvertTo-Json -Depth 100 -Compress
                $mergedBlob = [System.Text.Encoding]::UTF8.GetBytes($mergedJson)
                
                if ($metadataFileId) {
                    $uri = "https://www.googleapis.com/upload/drive/v3/files/$metadataFileId?uploadType=media"
                    $res = Invoke-GDriveApi -Uri $uri -Method Patch -Body $mergedBlob -ContentType "application/json"
                } else {
                    $boundary = "----SyncMetadataBoundary"
                    $metadataPart = @{
                        name = "metadata.json"
                        mimeType = "application/json"
                        parents = @($folderId)
                    } | ConvertTo-Json -Compress
                    
                    $headerPart = "`r`n--$boundary`r`nContent-Type: application/json; charset=UTF-8`r`n`r`n$metadataPart`r`n--$boundary`r`nContent-Type: application/json`r`nContent-Transfer-Encoding: binary`r`n`r`n"
                    $footerPart = "`r`n--$boundary--`r`n"
                    
                    $hBytes = [System.Text.Encoding]::UTF8.GetBytes($headerPart)
                    $fBytes = [System.Text.Encoding]::UTF8.GetBytes($footerPart)
                    
                    $postData = [byte[]]::new($hBytes.Length + $mergedBlob.Length + $fBytes.Length)
                    [System.Buffer]::BlockCopy($hBytes, 0, $postData, 0, $hBytes.Length)
                    [System.Buffer]::BlockCopy($mergedBlob, 0, $postData, $hBytes.Length, $mergedBlob.Length)
                    [System.Buffer]::BlockCopy($fBytes, 0, $postData, $hBytes.Length + $mergedBlob.Length, $fBytes.Length)
                    
                    $res = Invoke-GDriveApi -Uri "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart" -Method Post -Body $postData -ContentType "multipart/related; boundary=$boundary"
                    
                    $config = Load-GDriveConfig
                    $config.metadata_file_id = $res.id
                    Save-GDriveConfig $config
                }
                
                Send-Response $stream "200 OK" "application/json" $mergedJson
            } catch {
                Write-Host "Error during metadata sync: $_"
                Send-Response $stream "500 Internal Server Error" "application/json" '{"error":"Sync failed"}'
            }
        }
        
        # ─── API: Google Drive Upload File ───
        elseif ($urlPath -eq "/api/gdrive/upload" -and $method -eq "POST") {
            try {
                $folderId = Get-GDriveFolderId
                if (-not $folderId) {
                    Send-Response $stream "401 Unauthorized" "application/json" '{"error":"Not connected"}'
                    $client.Close()
                    continue
                }
                
                $fileName = [System.Uri]::UnescapeDataString($headers["x-file-name"])
                $mimeType = $headers["x-mime-type"]
                if (-not $fileName -or -not $mimeType) {
                    Send-Response $stream "400 Bad Request" "application/json" '{"error":"Missing x-file-name or x-mime-type headers"}'
                    $client.Close()
                    continue
                }
                
                Write-Host "Uploading file proxy to GDrive: $fileName ($mimeType), length: $($bodyBytes.Length) bytes"
                
                $boundary = "----UploadFileBoundary"
                $metadataPart = @{
                    name = $fileName
                    mimeType = $mimeType
                    parents = @($folderId)
                } | ConvertTo-Json -Compress
                
                $headerPart = "`r`n--$boundary`r`nContent-Type: application/json; charset=UTF-8`r`n`r`n$metadataPart`r`n--$boundary`r`nContent-Type: $mimeType`r`nContent-Transfer-Encoding: binary`r`n`r`n"
                $footerPart = "`r`n--$boundary--`r`n"
                
                $hBytes = [System.Text.Encoding]::UTF8.GetBytes($headerPart)
                $fBytes = [System.Text.Encoding]::UTF8.GetBytes($footerPart)
                
                $postData = [byte[]]::new($hBytes.Length + $bodyBytes.Length + $fBytes.Length)
                [System.Buffer]::BlockCopy($hBytes, 0, $postData, 0, $hBytes.Length)
                [System.Buffer]::BlockCopy($bodyBytes, 0, $postData, $hBytes.Length, $bodyBytes.Length)
                [System.Buffer]::BlockCopy($fBytes, 0, $postData, $hBytes.Length + $bodyBytes.Length, $fBytes.Length)
                
                $res = Invoke-GDriveApi -Uri "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart" -Method Post -Body $postData -ContentType "multipart/related; boundary=$boundary"
                Send-Response $stream "200 OK" "application/json" ($res | ConvertTo-Json -Compress)
            } catch {
                Write-Host "Error during file upload proxy: $_"
                Send-Response $stream "500 Internal Server Error" "application/json" '{"error":"Upload proxy failed"}'
            }
        }
        
        # ─── API: Google Drive Download File ───
        elseif ($urlPath -eq "/api/gdrive/download" -and $method -eq "GET") {
            $fileId = $queryParams["fileId"]
            if (-not $fileId) {
                Send-Response $stream "400 Bad Request" "text/plain" "Missing fileId parameter"
                $client.Close()
                continue
            }
            
            try {
                $token = Get-AccessToken
                if (-not $token) {
                    Send-Response $stream "401 Unauthorized" "text/plain" "Not connected"
                    $client.Close()
                    continue
                }
                
                Write-Host "Downloading file proxy from GDrive: $fileId"
                $gUri = "https://www.googleapis.com/drive/v3/files/$fileId?alt=media"
                $gHeaders = @{ "Authorization" = "Bearer $token" }
                
                $webRes = Invoke-WebRequest -Uri $gUri -Headers $gHeaders -Method Get
                $fileBytes = $webRes.Content
                $gMime = $webRes.Headers["Content-Type"]
                if (-not $gMime) { $gMime = "application/octet-stream" }
                
                # Send HTTP response
                $header = "HTTP/1.1 200 OK`r`nContent-Type: $gMime`r`nContent-Length: $($fileBytes.Length)`r`nConnection: close`r`n`r`n"
                $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
                $stream.Write($headerBytes, 0, $headerBytes.Length)
                $stream.Write($fileBytes, 0, $fileBytes.Length)
            } catch {
                Write-Host "Error during file download proxy: $_"
                Send-Response $stream "500 Internal Server Error" "text/plain" "Download proxy failed: $_"
            }
        }
        
        # ─── API: Google Drive Disconnect ───
        elseif ($urlPath -eq "/api/gdrive/disconnect" -and $method -eq "POST") {
            $filePath = Join-Path (Get-Location) "gdrive_config.json"
            if (Test-Path $filePath) {
                Remove-Item $filePath -Force
            }
            Send-Response $stream "200 OK" "application/json" '{"success":true}'
        }
        
        # ─── STATIC FILES HANDLER ───
        else {
            # Safer path translation: trim leading slashes and replace slash with backslash
            $relative = $urlPath.TrimStart('/').Replace('/', '\')
            $filePath = Join-Path (Get-Location) $relative
            
            if (Test-Path $filePath -PathType Leaf) {
                $fileBytes = [System.IO.File]::ReadAllBytes($filePath)
                $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
                $mime = switch ($ext) {
                    ".html" { "text/html; charset=utf-8" }
                    ".css" { "text/css" }
                    ".js" { "application/javascript" }
                    ".png" { "image/png" }
                    ".jpg" { "image/jpeg" }
                    ".jpeg" { "image/jpeg" }
                    ".mp4" { "video/mp4" }
                    default { "application/octet-stream" }
                }
                
                # Send HTTP 200 OK headers
                $header = "HTTP/1.1 200 OK`r`nContent-Type: $mime`r`nContent-Length: $($fileBytes.Length)`r`nConnection: close`r`n`r`n"
                $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
                $stream.Write($headerBytes, 0, $headerBytes.Length)
                
                # Send File content
                $stream.Write($fileBytes, 0, $fileBytes.Length)
            } else {
                # HTTP 404
                $body = "404 Not Found: $urlPath"
                $bodyBytes = [System.Text.Encoding]::UTF8.GetBytes($body)
                $header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain`r`nContent-Length: $($bodyBytes.Length)`r`nConnection: close`r`n`r`n"
                $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
                $stream.Write($headerBytes, 0, $headerBytes.Length)
                $stream.Write($bodyBytes, 0, $bodyBytes.Length)
            }
        }
        
        $client.Close()
    } catch {
        Write-Host "Error processing request: $_"
        if ($null -ne $client) { $client.Close() }
    }
}
