PILOTGUI — PÁGINA DE DOWNLOAD

Arquivos:
- index.html: página de entrega.
- styles.css: identidade visual e layout responsivo.
- config.js: links dos instaladores.
- script.js: ativa os botões de download.
- assets/pilotgui-icon.png: ícone da marca.

CONFIGURAR OS LINKS
1. Abra config.js.
2. Cole a URL HTTPS direta do instalador Windows em "windows".
3. Cole a URL HTTPS direta do instalador macOS em "mac".
4. Salve e publique a pasta inteira em uma hospedagem estática.

Exemplo:
window.PILOTGUI_DOWNLOADS = {
  windows: "https://seu-dominio.com/PilotGUI-Setup.exe",
  mac: "https://seu-dominio.com/PilotGUI.dmg"
};

IMPORTANTE
- Os links ainda estão vazios; os botões só funcionarão depois de configurá-los.
- Use URLs diretas dos arquivos, não links para páginas de visualização.
- Esta página não valida compras nem protege os links por conta própria. Configure o redirecionamento/controle de acesso pela Kiwify ou por um backend antes de distribuir como conteúdo exclusivo.
- A página é independente do aplicativo desktop PilotGUI.
