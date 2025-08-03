# PowerShell script to create zip files for Lambda functions
# Run this script from the root directory (AWS_SERVERLESS)

Write-Host "Creating Lambda function zip files..." -ForegroundColor Green

# Function to create zip for a Lambda function
function Create-LambdaZip {
    param(
        [string]$FunctionName
    )
    
    Write-Host "Creating zip for $FunctionName..." -ForegroundColor Yellow
    
    # Navigate to function directory
    Set-Location "LambdaFunctionsWithLayer\$FunctionName"
    
    # Remove existing zip if it exists
    if (Test-Path "$FunctionName.zip") {
        Remove-Item "$FunctionName.zip" -Force
        Write-Host "Removed existing $FunctionName.zip" -ForegroundColor Gray
    }
    
    # Install dependencies if node_modules doesn't exist
    if (-not (Test-Path "node_modules")) {
        Write-Host "Installing dependencies for $FunctionName..." -ForegroundColor Cyan
        npm install
    }
    
    # Create zip file with index.mjs and node_modules
    Write-Host "Creating zip file for $FunctionName..." -ForegroundColor Cyan
    Compress-Archive -Path "index.mjs", "node_modules" -DestinationPath "$FunctionName.zip" -Force
    
    Write-Host "$FunctionName.zip created successfully!" -ForegroundColor Green
    
    # Go back to root
    Set-Location "..\.."
}

# Create zips for all functions
$functions = @("get", "post", "update", "delete")

foreach ($function in $functions) {
    Create-LambdaZip -FunctionName $function
}

Write-Host "All Lambda function zip files created successfully!" -ForegroundColor Green
Write-Host "You can now upload these zip files to AWS Lambda:" -ForegroundColor Cyan
Write-Host "- get.zip" -ForegroundColor White
Write-Host "- post.zip" -ForegroundColor White
Write-Host "- update.zip" -ForegroundColor White
Write-Host "- delete.zip" -ForegroundColor White 