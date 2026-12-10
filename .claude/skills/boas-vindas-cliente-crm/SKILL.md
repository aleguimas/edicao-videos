---
name: boas-vindas-cliente-crm
description: Monta o vídeo 16:9 de boas-vindas da Ana para um cliente novo do Simplí CRM (como acessar, instalar no celular, FAQ, Bot Piloto, Contatos e CRM com a ficha do cliente), a partir do modelo aprovado da Nava Barbearia. Use quando pedirem um vídeo de boas-vindas, onboarding ou apresentação do CRM para um novo cliente, ou "fazer igual ao vídeo da Nava".
---

# Vídeo de boas-vindas para cliente do Simplí CRM

Modelo aprovado em 03/12/2026: `nava-barbearia/` (composição `BoasVindasNava`, 16:9, cerca de 2:57).
Entregue em `nava-barbearia/out/BoasVindasNava.mp4`. Antes de editar, carregue as skills `padrao-edicao-video` e
`remotion-best-practices`.

## Roteiro (não mude a ordem sem o usuário pedir)

1. **Abertura:** a Ana se apresenta ao cliente pelo nome e mostra os 5 passos.
2. **Acesso:** o endereço crm.simpli.ia.br, o login de gestor e o tour do menu, com os itens contornados em verde.
   Contatos, Bot Piloto e CRM ficam em cima; FAQ fica embaixo, perto de Configurações.
3. **No celular:** como instalar na tela inicial. No Android, pelo Chrome (⋮ › Adicionar à tela inicial / Instalar app).
   No iPhone, pelo Safari (Compartilhar › Adicionar à Tela de Início). Fecha com "o ícone aparece na tela inicial".
4. **FAQ:** é dela que a IA tira as respostas. No fim de cada resposta aparece a origem (Trinks/ERP ou Simplí).
   **Ênfase obrigatória:** item que veio do ERP não se edita no CRM, porque a atualização sobrescreve e a
   alteração se perde; ele deve ser corrigido direto no ERP. Item da Simplí o gestor edita no próprio CRM.
5. **Bot Piloto:** conversa de teste; nada chega aos clientes. Escrever como cliente no WhatsApp; dá para
   mandar áudio (**não** falar de foto). Testar à vontade com as perguntas do dia a dia e usar a lixeira para
   recomeçar. **Não** citar guia de testes.
6. **Contatos e CRM:**
   - Contatos: total por unidade.
   - CRM: classificação automática (novo, ativo, recorrente, VIP, em risco, inativo).
   - Mouse no ⓘ do card mostra a regra. Os critérios são personalizáveis pela Simplí e definidos a partir de
     um estudo da base atual do cliente.
   - Ficha de um cliente recorrente: ritmo de retorno, linha do tempo, atendimentos realizados e serviços.
   - Os dados vêm do ERP duas vezes por dia, e assim a IA reconhece o cliente no WhatsApp.
7. **Fim:** "testem à vontade e nos passem os ajustes necessários", depois as logos do cliente e do Simplí CRM e
   "BONS TESTES!". **Não** pedir para marcar resultado em guia.

## Passo a passo para um cliente novo

1. Copie a pasta inteira: `cp -R nava-barbearia <cliente>`, sem `out/`. Nunca rode `npm i` na pasta; a
   instalação é única, na raiz.
2. Troque o logo em `public/midia/` (o original fica em `logos/`) e renomeie a composição em `src/Root.tsx`.
3. Veja a conta real do cliente pelo login Master no Chrome (skill `chrome-aula`), **só leitura**. Tire de lá:
   - o menu da empresa;
   - os números de contatos por unidade;
   - os cards do CRM com contagens e regras de cada classificação (texto do ⓘ);
   - as perguntas da FAQ e as unidades.
4. Atualize `src/Telas.tsx`: menu, FAQ (perguntas e respostas e a origem de cada uma), contatos, cartões do
   CRM e ficha. **Nomes de clientes sempre fictícios.** Não invente descrições que o guia ou a conta não têm.
5. Reescreva `scripts/falas.json` trocando nome da empresa, unidades, números e ERP, e gere a voz a partir da
   pasta do cliente:
   ```bash
   ~/.local/edge-tts-venv/bin/python -I "../manuais simplí/agentic-office/edicao/scripts/gerar-voz.py" scripts/falas.json public/voz src/voz.json
   ```
   O script só regenera as falas que mudaram. Para forçar uma fala, apague o mp3 dela.
6. Valide o sotaque a partir da raiz:
   ```bash
   MODELO_WHISPER="$PWD/node_modules/@huggingface/transformers/.cache/whisper-large-v3-turbo_timestamped-v1" node "manuais simplí/agentic-office/edicao/scripts/validar-sotaque.mjs" <cliente>/public/voz <cliente>/src/voz.json
   ```
7. Mostre no Studio (`npm run studio -- <cliente>`) e só renderize quando o usuário aprovar.

## Pronúncia da Thalita (voz pt-BR-ThalitaMultilingualNeural, +4%)

Escreva a grafia de síntese no texto e a grafia da legenda em `grafias`. Formato: `{"síntese": "legenda"}`.

- **Bot Piloto** → `Bóti piloto`, com `grafias: {"Bóti": "Bot", "piloto": "Piloto"}`. "Pilôto" e outras
  grafias com acento soam erradas. Use "piloto" minúsculo, como o usuário escolheu.
- "abram" sai "Abrão": use "entrem". Evite "cliquem".
- Frases curtas e soltas saem com sotaque americano: junte à frase anterior.
- O Whisper não distingue "ó" de "ô". Na dúvida, gere amostras numeradas em `out/amostras-*` e deixe o usuário
  escolher de ouvido.

## Montagem e áudio

- Timeline justa (`montar()` em `BoasVindas.tsx`): cada cena termina 6 quadros após a última palavra e a cartela
  de capítulo tem 36 quadros. Isso evita "gaps" de áudio.
- O final do vídeo segue o padrão: só ganho linear para pico de -1,5 dBTP. O mix chega a cerca de -16,7 LUFS.
  Para -15,5 LUFS é preciso um limitador leve; **ofereça, não aplique sem pedir**.
- Versões novas viram `-v2`, `-v3`… e nunca sobrescrevem o MP4 entregue.
