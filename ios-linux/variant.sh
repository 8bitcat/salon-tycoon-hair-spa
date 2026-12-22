# Varianten för bygget i WSL (kopierat från heroes-tycoon/ios-linux 2026-12-20, som kom från mobilfabriken).
# Salon Tycoon: Hair & Spa har bara en variant.
#   . ios-linux/variant.sh [salong]     sätter VARIANT APPNAMN BUNDLE APPID NAMN SCHEMA
# APPNAMN = SwiftPM-produkten (körbara filen, modulen, ~/xt/<APPNAMN>, ~/xt/ut-<APPNAMN>/<APPNAMN>.ipa).
# APPID = appens Apple ID i App Store Connect.
VARIANT=${1:-salong}
case "$VARIANT" in
  salong) APPNAMN=SalonTycoon; BUNDLE=io.eightbitcat.salontycoonhairspa; APPID=6850642197; NAMN="Salon Tycoon: Hair & Spa"; SCHEMA=salontycoon ;;
  *) echo "okänd variant «$VARIANT» (salong)" >&2; return 1 2>/dev/null || exit 1 ;;
esac
export VARIANT APPNAMN BUNDLE APPID NAMN SCHEMA
