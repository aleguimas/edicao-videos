#!/bin/zsh
# Verifica o que falta para o Claude usar o Chrome real (Claude in Chrome).
ok()  { print "  ✅ $1"; }
nok() { print "  ❌ $1"; falhou=1; }
falhou=0

print "Chrome para as aulas: verificação"

if pgrep -xq "Google Chrome"; then ok "Google Chrome aberto"; else nok "Google Chrome fechado: abra o Chrome"; fi

if command -v claude >/dev/null 2>&1; then
  ok "comando claude no Terminal ($(claude --version 2>/dev/null | head -1))"
else
  nok "comando claude não instalado: curl -fsSL https://claude.ai/install.sh | bash"
  vs=$(ls -d ~/.vscode/extensions/anthropic.claude-code-*/resources/native-binary/claude(N) 2>/dev/null | tail -1)
  [[ -n "$vs" ]] && print "     (cópia do VS Code disponível: $vs)"
fi

host=~/Library/Application\ Support/Google/Chrome/NativeMessagingHosts/com.anthropic.claude_code_browser_extension.json
if [[ -f "$host" ]]; then
  ok "conector Claude Code ↔ Chrome registrado"
else
  nok "conector ausente: rode 'claude --chrome' uma vez e reabra o Chrome"
fi

print ""
if (( falhou )); then
  print "Corrija os itens ❌ e abra uma conversa nova."
else
  print "Configuração ok. Se as ferramentas não aparecerem nesta conversa, abra uma conversa nova."
fi
