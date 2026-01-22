$root = "c:\home services platform\microservices"

Write-Host "1. Starting Config Server (Port 8888)..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\config-server'; mvn spring-boot:run"
Write-Host "Waiting 15 seconds for Config Server to initialize..."
Start-Sleep -Seconds 15

Write-Host "2. Starting Eureka Server (Port 8761)..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\eureka-server'; mvn spring-boot:run"
Write-Host "Waiting 15 seconds for Eureka Server to initialize..."
Start-Sleep -Seconds 15

Write-Host "3. Starting API Gateway (Port 8080)..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\api-gateway'; mvn spring-boot:run"

Write-Host "4. Starting User Service (Port 8081)..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\user-service'; mvn spring-boot:run"

Write-Host "5. Starting Professional Service (Port 8082)..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\professional-service'; mvn spring-boot:run"

Write-Host "6. Starting Issue Service (Port 8083)..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\issue-service'; mvn spring-boot:run"

Write-Host "All services launched! Please check the new terminal windows."
Write-Host "Monitor Eureka Dashboard at http://localhost:8761"
