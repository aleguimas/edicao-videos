# Prepara a mídia dos cortes 9:16 da palestra a partir de public/video/palestra.mp4
# (16:9; tempo do arquivo = tempo do original - 325). O recorte vertical é feito no Remotion
# (câmera que segue o Guimas); aqui só monta os trechos na ordem do roteiro, com:
#  - ganho LINEAR por trecho para -15,5 LUFS e pico <= -1,5 dBTP (trechos < 6 s usam o ganho
#    médio do corte, porque a medição fica instável em trecho curto);
#  - rampa de 0,1 s nas pontas de cada trecho (sem clique na emenda);
#  - trilha do corte (música diferente por corte) normalizada, com fade-out.
# Uso (na raiz): python3 palestra/cortes/preparar-cortes.py [id ...]
import json
import os
import re
import subprocess
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTE = f"{RAIZ}/public/video/palestra.mp4"
ORIGEM = 325.0
SAIDA = f"{RAIZ}/public/cortes"
MUSICAS = os.path.join(os.path.dirname(RAIZ), "musicas")
ALVO, PICO = -15.5, -1.5
CHAMADA_S = 2.5


def ffmpeg(*args: str) -> str:
    r = subprocess.run(["nice", "-n", "10", "npx", "remotion", "ffmpeg", "-hide_banner", *args], capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(r.stderr[-2000:])
    return r.stderr


def medir(arquivo: str, ini: float, dur: float) -> tuple[float, float]:
    log = ffmpeg("-ss", f"{ini}", "-t", f"{dur}", "-i", arquivo, "-vn", "-af", "loudnorm=print_format=json", "-f", "null", "-")
    j = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", log).group(0))
    return float(j["input_i"]), float(j["input_tp"])


cortes = json.load(open(f"{RAIZ}/cortes/cortes.json"))
pedidos = sys.argv[1:]
os.makedirs(SAIDA, exist_ok=True)
for c in cortes:
    if pedidos and c["id"] not in pedidos:
        continue
    nome = f"corte{c['id']}"
    medidas = []
    for a, b in c["trechos"]:
        medidas.append(medir(FONTE, a - ORIGEM, b - a))
    longos = [ALVO - i for (i, _), (a, b) in zip(medidas, c["trechos"]) if b - a >= 6]
    medio = sum(longos) / len(longos)
    entradas: list[str] = []
    filtro = ""
    t = 0.0
    for k, ((a, b), (i, tp)) in enumerate(zip(c["trechos"], medidas)):
        dur = b - a
        ganho = (ALVO - i) if dur >= 6 else medio
        ganho = min(ganho, PICO - tp)
        g = 10 ** (ganho / 20)
        print(f"{nome} trecho {k + 1}: {a:.2f}–{b:.2f} → {t:.2f}–{t + dur:.2f} s  {i:.1f} LUFS, pico {tp:.1f} → ganho {ganho:+.1f} dB")
        t += dur
        entradas += ["-ss", f"{a - ORIGEM:.3f}", "-t", f"{dur:.3f}", "-i", FONTE]
        rampa = f"volume={g:.4f}*min(1\\,t/0.1)*min(1\\,({dur:.3f}-t)/0.1):eval=frame"
        filtro += f"[{k}:v:0]format=yuv420p[v{k}];[{k}:a:0]asetpts=PTS-STARTPTS,aresample=48000,{rampa}[a{k}];"
    n = len(c["trechos"])
    filtro += "".join(f"[v{k}][a{k}]" for k in range(n)) + f"concat=n={n}:v=1:a=1[v][a]"
    saida = f"{SAIDA}/{nome}.mp4"
    ffmpeg("-v", "error", "-y", *entradas, "-filter_complex", filtro, "-map", "[v]", "-map", "[a]", "-r", "30",
           "-c:v", "libx264", "-crf", "15", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k",
           "-movflags", "+faststart", saida)
    i, tp = medir(saida, 0, 9999)
    print(f"{saida}: {t:.2f} s, {i:.1f} LUFS, pico {tp:.1f} dBTP")

    musica, inicio = c["musica"]
    dur = t + CHAMADA_S + 0.5
    log = ffmpeg("-ss", f"{inicio}", "-t", f"{dur}", "-i", f"{MUSICAS}/{musica}", "-vn", "-af", "loudnorm=print_format=json", "-f", "null", "-")
    j = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", log).group(0))
    gm = min(ALVO - float(j["input_i"]), PICO - float(j["input_tp"]))
    fade = f"volume='if(gt(t,{dur - 1.5:.2f}),max(0,({dur:.2f}-t)/1.5),1)':eval=frame"
    ffmpeg("-v", "error", "-y", "-ss", f"{inicio}", "-t", f"{dur}", "-i", f"{MUSICAS}/{musica}", "-vn",
           "-af", f"volume={gm:.2f}dB,{fade},aresample=48000", "-c:a", "pcm_s16le", f"{SAIDA}/trilha-{nome}.wav")
    print(f"trilha-{nome}.wav: {musica} a partir de {inicio} s, ganho {gm:+.1f} dB")
