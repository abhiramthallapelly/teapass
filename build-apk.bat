@echo off
echo ========================================================
echo       TeaPass Android APK Auto-Builder
echo ========================================================
echo.

set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"
set "PATH=%JAVA_HOME%\bin;%PATH%"

cd /d "%~dp0frontend"

echo [1/3] Building production web assets (Vite)...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Vite build failed!
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo [2/3] Syncing assets with Capacitor Android...
call .\node_modules\.bin\cap.cmd copy android
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Capacitor copy failed!
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo [3/3] Compiling Android APK with Gradle...
cd android
call .\gradlew.bat assembleDebug
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Gradle build failed!
    pause
    exit /b %ERRORLEVEL%
)

copy /y "%~dp0frontend\android\app\build\outputs\apk\debug\app-debug.apk" "%~dp0TeaPass-Customer.apk" >nul

echo.
echo ========================================================
echo  BUILD SUCCESSFUL!
echo.
echo  Output APK:
echo    %~dp0TeaPass-Customer.apk
echo.
echo  You can copy this file to any Android phone or install
echo  via ADB: adb install "%~dp0TeaPass-Customer.apk"
echo ========================================================
pause
