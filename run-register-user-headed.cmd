@echo off
cd /d "%~dp0"
call npx.cmd playwright test tests/ui/M01-new-account-registration.spec.ts --headed
pause
