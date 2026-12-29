# JaegerCod

Questa cartella contiene i sorgenti della vetrina React con React-Bootstrap. Il workflow [JaegerCod Pages](../.github/workflows/deploy.yml) compila e pubblica il sito da `main`.

## Prima pubblicazione su marcocodd.github.io

1. Conserva `app-ads.txt` e `README.md` nella radice del repository. Il primo è già online e viene letto a ogni pubblicazione. Lo ZIP non contiene una seconda copia.
2. In [Settings → Pages](https://github.com/marcocodd/marcocodd.github.io/settings/pages), sotto **Build and deployment**, scegli **GitHub Actions** come **Source**. Il workflow è già incluso.
3. Nella scheda **Code** di [marcocodd.github.io](https://github.com/marcocodd/marcocodd.github.io) scegli il ramo `main`, poi **Add file → Upload files**. Trascina insieme le cartelle estratte `.github` e `JaegerCod` nella radice. Prima di **Commit changes** controlla che i percorsi includano `.github/workflows/deploy.yml` e `JaegerCod/package.json`.
4. Se il browser omette `.github`, carica prima `JaegerCod`. Poi, dalla radice, scegli **Add file → Create new file**, scrivi `.github/workflows/deploy.yml` e incolla il contenuto del file incluso nello ZIP. Salva su `main`.
5. Apri [Actions](https://github.com/marcocodd/marcocodd.github.io/actions), scegli **JaegerCod Pages** e verifica che **build** e **deploy** siano verdi. Per rilanciare manualmente usa **Run workflow** sul ramo `main`.

## Risultato da verificare

- [La vetrina](https://marcocodd.github.io/JaegerCod/) mostra Neon Gun Rush ed Easy Dough.
- [La pagina iniziale](https://marcocodd.github.io/) apre la vetrina. Il reindirizzamento si applica solo alla pagina iniziale.
- [Il file AdMob](https://marcocodd.github.io/app-ads.txt) deve mostrare il testo originale del repository.
- Le informative delle app rimangono nei loro repository separati.

Ogni pubblicazione sostituisce il contenuto servito da questo sito Pages. Il workflow include la vetrina, la pagina iniziale e il file AdMob. Il README alla radice rimane visibile su GitHub. Se in futuro aggiungi altre pagine alla radice, includile anche nel passaggio che prepara `_site`.

## Modifiche e sviluppo locale

Nella cartella `JaegerCod` con Node.js 22 esegui questi comandi.

```sh
npm ci
npm run dev
```

Per compilare in locale usa `npm run build` e apri `dist/index.html` oppure `Anteprima.html`. Il reindirizzamento e il file AdMob vengono assemblati dal workflow quando pubblica.

- `src/content.js` contiene testi italiani e inglesi, link e stato del gioco. Imposta `gamePublished = true` quando la scheda Google Play è pubblica.
- `src/main.jsx` contiene i componenti. `src/style.css` contiene gli stili.
- `public/media` contiene il marchio B1, immagini, font e trailer. Il componente `BrandMark` usa due aree di `splash.webp` per la testata e il fondo pagina.
- Per aggiornare il sito salva le modifiche, fai commit e push su `main`. GitHub ricrea la versione pubblica. Lascia fuori dal commit `dist` e `node_modules`.

Il font Barlow è distribuito con la [licenza OFL](public/media/OFL.txt). La build genera `licenses.txt` per le altre dipendenze.

[Guida di GitHub Pages sui workflow personalizzati](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Guida AdMob ad app-ads.txt](https://support.google.com/admob/answer/9363762?hl=it)
