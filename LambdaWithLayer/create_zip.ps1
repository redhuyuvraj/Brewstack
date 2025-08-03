Write-Host "Creating zip for layer"
Compress-Archive -Path "nodejs" -DestinationPath "layer.zip" -Force

Write-Host "Creating zip for GET Function"
Set-Location "LambdaFunctionsWithLayer/get"
Compress-Archive -Path "index.mjs" -DestinationPath "get.zip" -Force
Move-Item "get.zip" "../../" -Force
Set-Location "../../"

Write-Host "Creating zip for POST Function"
Set-Location "LambdaFunctionsWithLayer/post"
Compress-Archive -Path "index.mjs" -DestinationPath "post.zip" -Force
Move-Item "post.zip" "../../" -Force
Set-Location "../../"

Write-Host "Creating zip for UPDATE Function"
Set-Location "LambdaFunctionsWithLayer/update"
Compress-Archive -Path "index.mjs" -DestinationPath "update.zip" -Force
Move-Item "update.zip" "../../" -Force
Set-Location "../../"

Write-Host "Creating zip for DELETE Function"
Set-Location "LambdaFunctionsWithLayer/delete"
Compress-Archive -Path "index.mjs" -DestinationPath "delete.zip" -Force
Move-Item "delete.zip" "../../" -Force
Set-Location "../../"

Write-Host "Success!" 