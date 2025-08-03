Write-Host "Recreating Lambda function zip files..." -ForegroundColor Green

# Function to recreate zip for a Lambda function
function Recreate-Zip {
    param([string]$FunctionName)
    
    Write-Host "Processing $FunctionName..." -ForegroundColor Yellow
    
    # Navigate to function directory
    Set-Location "LambdaFunctionsWithLayer\$FunctionName"
    
    # Remove existing zip
    if (Test-Path "$FunctionName.zip") {
        Remove-Item "$FunctionName.zip" -Force
        Write-Host "Removed old $FunctionName.zip" -ForegroundColor Gray
    }
    
    # Install dependencies
    Write-Host "Installing dependencies..." -ForegroundColor Cyan
    npm install
    
    # Create new zip
    Write-Host "Creating $FunctionName.zip..." -ForegroundColor Cyan
    Compress-Archive -Path "index.mjs", "node_modules" -DestinationPath "$FunctionName.zip" -Force
    
    Write-Host "$FunctionName.zip created successfully!" -ForegroundColor Green
    
    # Go back to root
    Set-Location "..\.."
}

# Recreate all zips
$functions = @("get", "post", "update", "delete")

foreach ($function in $functions) {
    Recreate-Zip -FunctionName $function
}

Write-Host "All zip files recreated successfully!" -ForegroundColor Green 