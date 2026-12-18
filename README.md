# Site para Nathali Belinski 🌸

Site estático feito em **HTML, CSS e JavaScript puros**, pronto para abrir direto no navegador e rodar normalmente no **GitHub Pages**.

---

## 1. Onde colocar as fotos

Coloque as suas fotos dentro da pasta **`assets/fotos/`** com os nomes:

- `assets/fotos/foto-1.jpg`
- `assets/fotos/foto-2.jpg`
- `assets/fotos/foto-3.jpg`
- `assets/fotos/foto-4.jpg`
- `assets/fotos/foto-5.jpg`
- `assets/fotos/foto-6.jpg`

> **Dica:** Se alguma foto tiver extensão `.png` ou `.jpeg`, ou outro nome, basta ajustar o caminho em `index.html` dentro da seção `<!-- SEÇÃO 2: GALERIA DE FOTOS -->` (onde também dá para editar as legendas dentro de `<figcaption>`).

---

## 2. Onde colocar a música de fundo

Para tocar **"De Todos os Loucos do Mundo"** automaticamente quando ela clicar em **"Sim, quero ouvir"**:

1. Baixe/converta a música em formato `.mp3`.
2. Salve dentro da pasta **`assets/audio/`** com o nome exato:
   ```
   assets/audio/musica.mp3
   ```

*(Os navegadores bloqueiam som automático antes de um clique; por isso a música inicia exatamente no instante em que ela clica em **"Sim, quero ouvir"** na tela inicial!)*

---

## 3. Como publicar no GitHub e mandar só o link pra ela

**Sim, funciona 100% normal no GitHub Pages!** Como o site usa caminhos relativos (`./styles.css`, `./script.js`, `./assets/...`), basta subir tudo para um repositório e ativar o Pages:

1. Crie um repositório **público** no GitHub (ex.: `para-nathali`).
2. Envie todos os arquivos e pastas deste diretório (`index.html`, `styles.css`, `script.js` e a pasta `assets/`).
3. No repositório no GitHub, vá em **Settings** → **Pages** (menu lateral esquerdo).
4. Em **Build and deployment** → **Source**, deixe **Deploy from a branch**.
5. Em **Branch**, selecione `main` (ou `master`) e pasta `/ (root)`, depois clique em **Save**.
6. Aguarde cerca de 1 a 2 minutos e atualize a página: o GitHub vai mostrar o link pronto, parecido com:
   ```
   https://seu-usuario.github.io/para-nathali/
   ```
7. Agora é só copiar esse link e mandar pra ela! Funciona tanto no celular quanto no computador.
