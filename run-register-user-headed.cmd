@echo off
cd /d "%~dp0"
call npx.cmd playwright test tests/test-case-1-register-user.spec.ts --headed
pause
