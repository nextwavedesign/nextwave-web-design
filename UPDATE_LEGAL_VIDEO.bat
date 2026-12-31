@echo off
setlocal
cd /d "%~dp0"
set "REPO=%USERPROFILE%\Documents\GitHub\nextwave-web-design"
if not exist "%REPO%\package.json" (
  echo Existing repo not found in the default location.
  set /p "REPO=Enter the full path of nextwave-web-design: "
)
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js was not found. Use Claude Code to merge the update instead.
  pause
  exit /b 1
)
node "%~dp0apply-video-update.mjs" "%REPO%" --check
if errorlevel 1 (
  echo No changes were made.
  pause
  exit /b 1
)
choice /C YN /N /M "Install the video update? [Y/N] "
if errorlevel 2 exit /b 0
node "%~dp0apply-video-update.mjs" "%REPO%"
if errorlevel 1 (
  echo Update stopped. Review the error above.
  pause
  exit /b 1
)
echo Open GitHub Desktop. Review the changes, then build, commit and push.
pause
