# Plano do vídeo: módulo de Prospecção do Simplí CRM

Base: manual "Manual do Módulo de Prospecção — Simplí CRM" (https://claude.ai/artifact/V99MLLM9KTu24goy31gUcT).
Roteiro fala a fala: `agentic-office/edicao/scripts/falas-prospeccao.json`, aguardando validação.
Capturas de referência (29 telas, conta da Simplí, 04/12/2026): `simpli-crm/referencia/prospeccao/`, fora do git. Nenhuma captura entra no vídeo.

## 1. Formato

| Item | Definição |
|---|---|
| Padrão | 1920x1080, 30 fps, YouTube |
| Apresentadora | Ana, a Assistente de IA da Simplí |
| Voz | Thalita, `+4%`, legenda palavra a palavra, cliques sincronizados com a fala |
| Trilha | `trilha.mp3` a 7% |
| Telas | Recriadas em React, fiéis ao sistema, com dados fictícios da Loja Modelo |
| Duração estimada | Cerca de 8 min (1.270 palavras a 158 por minuto) |

## 2. Caso fictício

O mesmo do vídeo de apresentação do CRM, para a série conversar.

| Item | Valor |
|---|---|
| Empresa | Loja Modelo, materiais de construção |
| Site | Site da Loja Modelo, domínios `lojamodelo.com.br, loja.lojamodelo.com.br` |
| Lead | Marcos, reformando o banheiro |
| Popup | "Orçamento banheiro"; template Imagem + formulário; título "Vai reformar o banheiro? Receba seu orçamento em 24 horas"; botão "Quero meu orçamento" |
| Ação do botão | Capturar formulário e abrir o WhatsApp; mensagem "Olá! Sou {nome} e quero um orçamento para o meu banheiro." |
| Campos | Nome (obrig.), WhatsApp (obrig.), E-mail |
| Regras | Ao rolar 50% da página; páginas `/banheiro/*`; não exibir em `/obrigado, /checkout/*`; uma vez por visitante |
| Destino | Funil Vendas, etapa Novo Lead, tag "Popup banheiro" |
| Formulários detectados | "Fale conosco" (contato) e "Peça seu orçamento" (página de orçamento) |
| Métricas | A definir na preparação dos dados (visitantes, leads, meta, conversão coerentes entre si) |
| SDR | Conversas da Ana, links enviados, reuniões com 3 ou 4 pessoas fictícias |

## 3. Capítulos e telas

| Bloco | Falas | Telas (referência) |
|---|---|---|
| Abertura | abertura-1, 2 | Site da loja sem popup (28), visitante saindo |
| Visão geral | visao-1 a 3 | Menu com Prospecção, as cinco abas (01) |
| 1. Sites e script | cap1-1 a 4 | Novo site (24), Instalar: HTML (22) e GTM (23), lista de sites (21) |
| 2. Criar o popup | cap2-1 a 8 | Popups (09), editor: topo e conteúdo (15, 10), ação do botão (11), campos e gatilho (12), páginas e frequência (13), destino (14) |
| 3. Testar | cap3-1, 2 | Site com popup no computador (27) e no celular (29), WhatsApp abrindo (recriado) |
| 4. Formulários | cap4-1 a 3 | Novo formulário com código (17, 18), Detectados no site (19, 20) |
| 5. Para onde vai o lead | cap5-1, 2 | Card do Marcos no Kanban (25, 26) com histórico "Lead capturado via Prospecção" (recriado) |
| 6. Métricas | cap6-1 a 4 | Métricas do site (05), meta (06), desempenho e tabelas (02 a 04), aviso amarelo (recriado) |
| 7. SDR | cap7-1, 2 | SDR (07, 08) com tabela de reuniões (recriada) |
| Fechamento | fechamento-1, 2 | Recapitulação da jornada do Marcos e chamada |

## 4. Recriado sem captura exata

- Prévia do template Barra inferior.
- Código do formulário depois de salvar (a captura mostra só o aviso de "salve para gerar").
- Histórico do card com "Lead capturado via Prospecção", nome do popup e tag.
- Aviso amarelo "envios não viraram lead" nas Métricas.
- Tabela de reuniões agendadas no SDR.
- Conversa do WhatsApp abrindo com a mensagem pronta.

## 5. Texto de tela a trocar na recriação

- Menu: retirar Diagnóstico e BOT piloto, como no vídeo do CRM.
- Chaves de site (`pr_...`) e script: usar uma chave fictícia.
- Nada de nomes, telefones ou e-mails reais das capturas.

## 6. Pronúncia a testar antes da voz final

Popup (`póp-âp`), Kanban (`Cã-ban`), SDR (`ésse dê érre`), script, head, Google Tag Manager, Admin, tag. O teste de sotaque não pega esses erros, então é preciso ouvir.
