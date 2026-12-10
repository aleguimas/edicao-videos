#!/bin/zsh
# Converte os originais HDR (HLG, 4K) da SB Plast em cópias SDR para a edição:
# tour inteiro em 1920x1080 e trechos do treinamento em 2560x1440 (folga para aproximar).
# Tonemap mobius depois de reduzir a resolução (bem mais rápido). Áudio sem ganho aqui.
cd "$(dirname "$0")/.."
M="edicao/public/midia"; mkdir -p "$M"
tm() { echo "scale=$1,zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p"; }
conv() { # origem inicio duracao escala saida crf
  [ -f "$5" ] && { echo "já existe: $5"; return; }
  npx remotion ffmpeg -v error -y -hwaccel videotoolbox -ss $2 -t $3 -i "$1" -vf "$(tm $4)" -r 30 \
    -c:v libx264 -crf $6 -preset fast -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$5.tmp.mp4" && mv "$5.tmp.mp4" "$5"
  echo "pronto: $5"
}
conv IMG_0706.MOV 0 702 1920:1080 "$M/tour.mp4" 16
# trechos do treinamento: início (s) e duração (s); nome = tr-<início>.mp4
for par in 20:1000 1350:120 1570:60 1840:170 2090:270 2475:45 2570:160 3870:170 4330:55 4540:140 6090:35; do
  ini=${par%%:*}; dur=${par##*:}
  conv IMG_0708.MOV $ini $dur 2560:1440 "$M/tr-$ini.mp4" 17
done
echo "### MIDIA PRONTA"
