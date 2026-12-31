@echo off
setlocal
cd /d "%~dp0"
set "REPO=%USERPROFILE%\Documents\GitHub\nextwave-web-design"
if not exist "%REPO%\package.json" (
  echo Default NextWave repository was not found.
  set /p "REPO=Enter the full path to your existing nextwave-web-design folder: "
)
echo.
echo Existing website repository:
echo %REPO%
echo.
echo This checks the existing Astro project, adds the product page and
echo read-only demo, and updates its Software menu and listing.
echo No Git commit, push, deployment, or private PC app will be added.
echo.
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js was not found. Use Claude Code to merge the payload.
  pause
  exit /b 1
)
node "%~dp0apply-update.mjs" "%REPO%" --check
if errorlevel 1 (
  echo No changes were made.
  pause
  exit /b 1
)
choice /C YN /N /M "Install the update into this existing website? [Y/N] "
if errorlevel 2 (
  echo Cancelled.
  pause
  exit /b 0
)
node "%~dp0apply-update.mjs" "%REPO%"
if errorlevel 1 (
  echo The update stopped. Review the error above.
  pause
  exit /b 1
)
echo.
echo Open GitHub Desktop and inspect the changed files.
echo Build the site locally before committing and pushing.
pause
