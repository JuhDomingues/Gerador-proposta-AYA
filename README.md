# Gerador de Propostas AYA by SEIDOR

Sistema web para geração de propostas comerciais personalizadas da plataforma AYA - Agentes de IA conectados.

## 📋 Sobre o Projeto

O Gerador de Propostas AYA é uma aplicação web desenvolvida em React que permite criar propostas comerciais profissionais e personalizadas para clientes interessados na plataforma de agentes de inteligência artificial da SEIDOR.

### Funcionalidades

- ✅ Configuração personalizada de propostas
- ✅ Seleção de pacotes AYA (1000, 5000, 10000 créditos ou Custom)
- ✅ Escolha de volume de documentos para treinamento
- ✅ Cálculo automático de investimentos
- ✅ Geração de PDF para impressão (com cores preservadas)
- ✅ Interface responsiva e moderna
- ✅ Cache offline com Service Worker

## 🖨️ Imprimindo Propostas com Cores

A aplicação está configurada para imprimir com **cores completas**. Para garantir que as cores sejam impressas corretamente:

### Google Chrome / Edge
1. Clique em "Exportar PDF" ou use `Ctrl+P` (Windows) / `Cmd+P` (Mac)
2. No diálogo de impressão, clique em **"Mais configurações"**
3. Em **"Opções"**, marque a opção **"Gráficos de fundo"** ou **"Background graphics"**
4. Clique em "Salvar" ou "Imprimir"

### Firefox
1. Clique em "Exportar PDF" ou use `Ctrl+P` / `Cmd+P`
2. Clique em **"Mais configurações"**
3. Marque **"Imprimir planos de fundo"** ou **"Print backgrounds"**
4. Clique em "Salvar" ou "Imprimir"

### Safari
1. Clique em "Exportar PDF" ou use `Cmd+P`
2. Clique em **"Mostrar Detalhes"**
3. Marque **"Imprimir planos de fundo"**
4. Clique em "PDF" > "Salvar como PDF"

### 💡 Dica Importante
Se as cores ainda não aparecerem, verifique se:
- A opção "Economizar tinta" está **desativada** na impressora
- O modo de impressão está em **"Colorido"** e não "Preto e Branco"
- As configurações de "Qualidade" estão em "Alta" ou "Normal"

## 🚀 Deploy em Produção

### Opção 1: Hospedagem Estática (Recomendado)

A aplicação é 100% estática e pode ser hospedada em qualquer serviço de hospedagem web:

#### **Vercel** (Recomendado - Gratuito)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Fazer deploy
vercel --prod
```

#### **Netlify** (Gratuito)
```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Fazer deploy
netlify deploy --prod --dir .
```

#### **GitHub Pages** (Gratuito)
1. Criar repositório no GitHub
2. Fazer push do código
3. Ir em Settings > Pages
4. Selecionar branch main como fonte
5. Salvar

#### **AWS S3 + CloudFront**
```bash
# Configurar AWS CLI
aws configure

# Criar bucket S3
aws s3 mb s3://aya-proposta-generator

# Fazer upload dos arquivos
aws s3 sync . s3://aya-proposta-generator --exclude ".git/*"

# Configurar bucket para hospedagem web
aws s3 website s3://aya-proposta-generator --index-document index.html
```

### Opção 2: Servidor Web Tradicional

#### **Apache**
```apache
# .htaccess
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

#### **Nginx**
```nginx
server {
    listen 80;
    server_name seu-dominio.com;
    root /var/www/aya-proposta;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache para assets estáticos
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Opção 3: Docker

```dockerfile
# Dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
# Build da imagem
docker build -t aya-proposta .

# Executar container
docker run -d -p 80:80 aya-proposta
```

## 📁 Estrutura de Arquivos

```
Gerador de proposa AYA/
├── index.html              # HTML principal com meta tags SEO
├── app.js                  # Aplicação React
├── styles.css              # Estilos customizados
├── service-worker.js       # Service Worker para cache
├── README.md              # Este arquivo
└── gerador-proposta-aya.html  # Arquivo original (pode ser removido)
```

## 🔧 Configuração

### Variáveis de Preço

Os valores dos pacotes podem ser editados em `app.js`:

```javascript
const pacotesAYA = {
    aya1000: {
        nome: "AYA 1000",
        creditos: 1000,
        conversas: 100,
        valor: 212.47,
        custobeneficio: 2
    },
    // ...
};

const tabelaDocumentos = {
    base: {
        nome: "Pacote Base",
        arquivos: "Até 500 arquivos / 1 GB",
        valor: 2500
    },
    // ...
};
```

### Meta Tags SEO

Edite as meta tags em `index.html` para personalizar:
- Título da página
- Descrição
- Open Graph tags
- Twitter cards
- URLs de imagens

## 🌐 Domínio Personalizado

### Cloudflare (Recomendado)
1. Adicionar domínio no Cloudflare
2. Configurar DNS apontando para o serviço de hospedagem
3. Ativar HTTPS automático
4. Configurar regras de cache

### Namecheap / GoDaddy
1. Comprar domínio
2. Adicionar registro A ou CNAME apontando para IP/URL do servidor
3. Aguardar propagação DNS (até 48h)

## 🔒 HTTPS / SSL

A maioria dos serviços modernos (Vercel, Netlify, Cloudflare Pages) fornecem SSL gratuito automaticamente.

Para servidores próprios, use **Let's Encrypt**:
```bash
# Instalar Certbot
sudo apt install certbot python3-certbot-nginx

# Obter certificado
sudo certbot --nginx -d seu-dominio.com
```

## 📊 Monitoramento

### Google Analytics
Adicione no `<head>` do `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🎨 Customização de Cores

As cores da SEIDOR estão definidas em `styles.css`:
```css
.gradient-bg {
    background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #60a5fa 100%);
}

.seidor-blue {
    background: #1e3a8a;
}

.seidor-cyan {
    background: #06b6d4;
}
```

## 🐛 Troubleshooting

### Service Worker não funciona
- Certifique-se de que está usando HTTPS (exceto localhost)
- Limpe o cache do navegador
- Verifique o console do navegador para erros

### Babel não compila
- Verifique se o script está com `type="text/babel"`
- Confirme que o Babel Standalone está carregado

### Estilos não aparecem
- Verifique se o Tailwind CSS está carregando corretamente
- Confirme que o arquivo `styles.css` está no mesmo diretório

## 📱 PWA (Progressive Web App)

Para tornar a aplicação instalável como PWA, adicione um arquivo `manifest.json`:

```json
{
  "name": "Gerador de Propostas AYA",
  "short_name": "AYA Propostas",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#1e3a8a",
  "theme_color": "#1e3a8a",
  "description": "Gerador de propostas AYA by SEIDOR",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

Adicione no `<head>` do HTML:
```html
<link rel="manifest" href="/manifest.json">
```

## 📞 Suporte

Para dúvidas ou suporte técnico:
- Website: [seidor.com](https://seidor.com)
- LinkedIn: [/seidorbrasil](https://linkedin.com/company/seidorbrasil)
- Instagram: [@seidorbrasil](https://instagram.com/seidorbrasil)

---

**Desenvolvido com ❤️ pela equipe SEIDOR Brasil**
