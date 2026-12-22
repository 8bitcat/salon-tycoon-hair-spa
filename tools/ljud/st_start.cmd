@echo off
rem Salon Tycoon: Hair & Spa: ljudkedjan fristående (överlever att Claude-sessionen slutar).
rem   tools\ljud\st_start.cmd gpu:<nr>   (ställ dig först i kön: jobb.mjs ny --ko gpu ...)
rem jobb.mjs kor väntar på turen i kön, skickar hjärtslag, har stoppvakt och tar bort raden när kedjan är klar.
rem Efter grafikkortet: st_valj.py auto (val, kodning till spel\audio\, manifest, README, kontroll), utan grafikkort,
rem commit görs för hand efter kontroll (st_commit.sh).
set MT=%~dp0
set MT=%MT:~0,-1%
set MTS=%MT:\=/%
cd /d D:\GamesProjects\ai-ljud
set PYTHONIOENCODING=utf-8
set LOGG=%MT%\ut\kedja.log
if not exist %MT%\ut mkdir %MT%\ut
for /f "tokens=2 delims=:" %%a in ("%1") do set MT_KO_NR=%%a
echo %date% %time% st_start.cmd %1 (rad %MT_KO_NR%) >> %LOGG%
"C:\Program Files\nodejs\node.exe" D:\GamesProjects\kontrolltorn\app\jobb\jobb.mjs kor %1 --utan-heavy --agare "salon-tycoon-hair-spa" --vakta %MT%\ut -- "C:\Program Files\Git\bin\bash.exe" "%MTS%/st_kedja.sh" >> %LOGG% 2>&1
set RC=%errorlevel%
echo %date% %time% kor slut, kod %RC% >> %LOGG%
if not "%RC%"=="0" goto slut
D:\GamesProjects\ai-ljud\venv-ace\Scripts\python.exe -u %MT%\st_valj.py auto > %MT%\ut\valj.log 2>&1
echo %date% %time% VALJ KLAR, kod %errorlevel% >> %LOGG%
rem commit görs för hand efter kontroll (st_commit.sh)
:slut
echo %date% %time% st_start.cmd SLUT >> %LOGG%
