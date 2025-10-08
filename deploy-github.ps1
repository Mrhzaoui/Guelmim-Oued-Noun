# 🚀 Script de Déploiement GitHub - Guelmim Investor Day 2025
# Ce script automatise la mise en ligne sur GitHub

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  GUELMIM INVESTOR DAY 2025" -ForegroundColor Yellow
Write-Host "  Déploiement sur GitHub Pages" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Vérifier si Git est installé
try {
    $gitVersion = git --version
    Write-Host "✅ Git détecté: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ ERREUR: Git n'est pas installé!" -ForegroundColor Red
    Write-Host "   Téléchargez Git: https://git-scm.com/download/win" -ForegroundColor Yellow
    Read-Host "Appuyez sur Entrée pour quitter"
    exit
}

Write-Host ""

# Vérifier si c'est déjà un repo Git
$isGitRepo = Test-Path ".git"

if (-not $isGitRepo) {
    Write-Host "📦 Initialisation du repository Git..." -ForegroundColor Yellow
    git init
    Write-Host "✅ Repository Git initialisé" -ForegroundColor Green
    Write-Host ""
    
    # Demander l'URL du repository
    Write-Host "🔗 Configuration du repository GitHub" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "   1. Allez sur https://github.com" -ForegroundColor White
    Write-Host "   2. Cliquez sur 'New Repository'" -ForegroundColor White
    Write-Host "   3. Nommez-le: guelmim-investor-day" -ForegroundColor White
    Write-Host "   4. NE cochez PAS: Add README, .gitignore" -ForegroundColor White
    Write-Host "   5. Cliquez 'Create Repository'" -ForegroundColor White
    Write-Host ""
    
    $repoUrl = Read-Host "Entrez l'URL de votre repository GitHub (ex: https://github.com/username/guelmim-investor-day.git)"
    
    if ($repoUrl -eq "") {
        Write-Host "❌ URL vide. Abandon." -ForegroundColor Red
        Read-Host "Appuyez sur Entrée pour quitter"
        exit
    }
    
    Write-Host ""
    Write-Host "🔗 Liaison au repository distant..." -ForegroundColor Yellow
    git remote add origin $repoUrl
    Write-Host "✅ Repository distant configuré" -ForegroundColor Green
} else {
    Write-Host "✅ Repository Git existant détecté" -ForegroundColor Green
    
    # Vérifier si origin existe
    $hasOrigin = git remote get-url origin 2>$null
    if (-not $hasOrigin) {
        Write-Host "⚠️  Pas de remote 'origin' configuré" -ForegroundColor Yellow
        $repoUrl = Read-Host "Entrez l'URL de votre repository GitHub"
        git remote add origin $repoUrl
        Write-Host "✅ Origin configuré" -ForegroundColor Green
    } else {
        Write-Host "   Remote: $hasOrigin" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "📝 Vérification des fichiers..." -ForegroundColor Yellow
$status = git status --short
if ($status) {
    Write-Host "   Fichiers modifiés détectés:" -ForegroundColor Gray
    git status --short | ForEach-Object { Write-Host "   $_" -ForegroundColor Gray }
} else {
    Write-Host "   Aucune modification détectée" -ForegroundColor Gray
}

Write-Host ""
$commitMessage = Read-Host "Message du commit (ou Entrée pour message par défaut)"

if ($commitMessage -eq "") {
    $date = Get-Date -Format "yyyy-MM-dd HH:mm"
    $commitMessage = "✨ Mise à jour du site - $date"
}

Write-Host ""
Write-Host "📦 Ajout des fichiers..." -ForegroundColor Yellow
git add .

Write-Host "💾 Création du commit..." -ForegroundColor Yellow
git commit -m $commitMessage

# Vérifier si la branche main existe
$currentBranch = git branch --show-current
if ($currentBranch -ne "main") {
    Write-Host "🔄 Renommage de la branche en 'main'..." -ForegroundColor Yellow
    git branch -M main
}

Write-Host ""
Write-Host "🚀 Envoi sur GitHub..." -ForegroundColor Yellow
Write-Host "   (Cela peut prendre quelques secondes...)" -ForegroundColor Gray

try {
    git push -u origin main 2>&1 | Out-Null
    Write-Host "✅ Code poussé sur GitHub avec succès!" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Tentative de push..." -ForegroundColor Yellow
    git push --set-upstream origin main
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ✅ DÉPLOIEMENT RÉUSSI!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Extraire le username et repo name de l'URL
$remoteUrl = git remote get-url origin
if ($remoteUrl -match "github\.com[:/](.+?)/(.+?)(\.git)?$") {
    $username = $Matches[1]
    $reponame = $Matches[2]
    $siteUrl = "https://$username.github.io/$reponame/"
    
    Write-Host "🌐 Votre site sera disponible sur:" -ForegroundColor Yellow
    Write-Host "   $siteUrl" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "⏰ Attendez 1-2 minutes pour le déploiement automatique" -ForegroundColor Yellow
    Write-Host ""
    
    $openSite = Read-Host "Voulez-vous activer GitHub Pages maintenant? (o/n)"
    if ($openSite -eq "o") {
        $settingsUrl = "https://github.com/$username/$reponame/settings/pages"
        Start-Process $settingsUrl
        Write-Host ""
        Write-Host "📋 Dans la page qui s'ouvre:" -ForegroundColor Yellow
        Write-Host "   1. Source: Deploy from a branch" -ForegroundColor White
        Write-Host "   2. Branch: main" -ForegroundColor White
        Write-Host "   3. Folder: / (root)" -ForegroundColor White
        Write-Host "   4. Cliquez 'Save'" -ForegroundColor White
    }
}

Write-Host ""
Write-Host "📚 Documentation complète dans:" -ForegroundColor Cyan
Write-Host "   - GITHUB-DEPLOYMENT.md" -ForegroundColor White
Write-Host "   - README.md" -ForegroundColor White
Write-Host ""

Read-Host "Appuyez sur Entrée pour terminer"
