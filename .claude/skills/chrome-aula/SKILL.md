---
name: chrome-aula
description: Prepara, valida e usa o Chrome real (extensão Claude in Chrome) para abrir sites durante as aulas e gravações. Use quando pedirem para abrir um site no Chrome, testar o acesso ao navegador antes de uma aula, ou quando as ferramentas mcp__claude-in-chrome__* não aparecerem. Não é o Chrome headless do Remotion.
---

# Chrome para as aulas

Nas aulas, o Claude abre os sites no **Chrome real** do usuário, já com as contas dele conectadas, usando a extensão Claude in Chrome (ferramentas `mcp__claude-in-chrome__*`).

Não confunda com o Chrome headless do Remotion, em `~/.local/remotion`. Ele só renderiza vídeo e não navega em sites.

## 1. Verificar se as ferramentas estão disponíveis

Carregue tudo numa única chamada:

```
ToolSearch "select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__read_page,mcp__claude-in-chrome__tabs_close_mcp"
```

- **Se as ferramentas carregarem:** siga para o passo 3.
- **Se não carregarem:** rode `zsh .claude/skills/chrome-aula/verificar.sh` e siga o passo 2 conforme o resultado. Não adianta tentar de novo na mesma conversa: as ferramentas só existem numa sessão que já começou com o Chrome conectado.

## 2. Corrigir a configuração

O script mostra o que falta. Explique ao usuário em linguagem simples e peça que ele faça a parte dele:

| Problema | Como resolver (o usuário faz) |
|---|---|
| `claude` não existe no Terminal (`command not found`) | `curl -fsSL https://claude.ai/install.sh \| bash`, depois fechar e abrir o Terminal |
| Extensão não instalada ou sem login | Instalar a extensão "Claude" pela Chrome Web Store e entrar com a mesma conta do Claude Code |
| Conector ausente (`com.anthropic.claude_code_browser_extension.json`) | Rodar `claude --chrome` uma vez. Para usar a cópia do VS Code sem instalar: `~/.vscode/extensions/anthropic.claude-code-<versão>-darwin-arm64/resources/native-binary/claude --chrome` |
| Tudo certo, mas sem ferramentas nesta conversa | Abrir uma **conversa nova** (VS Code ou `claude --chrome` no Terminal) |
| Chrome não responde depois de configurar | Fechar e abrir o Chrome |

## 3. Usar o navegador

1. Chame `tabs_context_mcp` com `createIfEmpty: true` e veja as abas que existem.
2. Trabalhe numa aba do grupo do Claude ou numa aba nova (`tabs_create_mcp`). Só use uma aba do usuário se ele pedir.
3. Use `navigate` para ir ao site e depois um `screenshot` (`scale: 0.5`) para confirmar que a página carregou. Para ler o conteúdo, use `get_page_text`.
4. Se o Chrome pedir permissão para o site, peça ao usuário que permita. Nunca tente contornar.
5. Não digite senhas, códigos nem dados de pagamento. Login fica sempre com o usuário.
6. Deixe aberta a aba que o usuário pediu para ver e feche as abas auxiliares.

**Teste padrão antes da aula:** abrir `https://www.youtube.com`, tirar um screenshot e confirmar a página inicial com a conta dele. Esse teste foi validado em 30/11/2026.

## 4. Privacidade na gravação

- O YouTube, o Gmail e a página de nova aba mostram o nome, o e-mail e as inscrições do usuário. Antes de gravar, sugira usar um perfil do Chrome só para a aula. Se não houver, avise que esses trechos vão precisar de recorte ou desfoque na edição (padrão do curso).
- Login nunca aparece na tela: na edição, esses trechos ficam com a câmera cheia.
