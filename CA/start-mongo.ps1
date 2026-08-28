# Inicia um MongoDB local standalone (nao precisa de admin), como replica set de 1 no,
# que e o que o Prisma exige mesmo para uso local.
#
# Binarios e dados ficam FORA da pasta do OneDrive (%LOCALAPPDATA%) de proposito:
# o OneDrive sincroniza e tranca arquivos do WiredTiger enquanto o mongod escreve
# neles, o que corrompe o banco e causa erro "DBPathInUse" ao iniciar noutra maquina.
# Ver GUIA-MONGODB.md na raiz da pasta CA para detalhes.
$dataPath = "$env:LOCALAPPDATA\scaa-mongodata"
if (-not (Test-Path $dataPath)) {
    New-Item -ItemType Directory -Path $dataPath | Out-Null
}

$mongod = "$env:LOCALAPPDATA\mongodb-portable\mongodb-win32-x86_64-windows-8.3.8\bin\mongod.exe"
$mongosh = "$env:LOCALAPPDATA\mongodb-portable\mongosh-2.8.3-win32-x64\bin\mongosh.exe"

if (-not (Test-Path $mongod)) {
    Write-Error "mongod.exe nao encontrado em $mongod. Siga a secao 'Maquina nova, do zero' do GUIA-MONGODB.md primeiro."
    exit 1
}

Write-Host "Iniciando mongod (dbpath=$dataPath, port=27017, replSet=rs0)..."
Start-Process -FilePath $mongod -ArgumentList @(
    "--dbpath", $dataPath,
    "--port", "27017",
    "--bind_ip", "127.0.0.1",
    "--replSet", "rs0",
    "--logpath", "$dataPath\mongod.log"
) -WindowStyle Hidden

Write-Host "Aguardando o servidor subir..."
Start-Sleep -Seconds 3

& $mongosh --quiet --eval "try { rs.status() } catch (e) { rs.initiate() }" mongodb://127.0.0.1:27017

Write-Host "MongoDB pronto em mongodb://127.0.0.1:27017/scaa"
