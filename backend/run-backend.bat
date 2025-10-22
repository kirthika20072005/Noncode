@echo off
echo Setting up SkillForge Backend...
set JAVA_HOME=C:\Program Files\Java\jdk-17
set PATH=%JAVA_HOME%\bin;%PATH%

echo Java Home: %JAVA_HOME%
echo Java Version:
java -version

echo.
echo Starting SkillForge Backend Server...
echo Backend will be available at: http://localhost:8080/api
echo.

mvnw.cmd spring-boot:run

pause