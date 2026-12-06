<p align="center"><a href="https://toolavio.com/it/"><img src="assets/toolavio-mark.svg" alt="Toolavio" width="80" height="80"></a></p>

# Toolavio

[English — main](README.md) · **Italiano** · [Deutsch](README.de.md)

Converti file, organizza PDF, pulisci dati ed esegui calcoli nel browser.

**[Prova Toolavio →](https://toolavio.com/it/)** · **[Prova i 5 strumenti PDF gratuiti](https://toolavio.com/tae/?lang=it)** · **[Aggiungili al tuo sito](tae/README.it.md)**

Circa **1.000 operazioni · 12 categorie · 17 lingue dell’interfaccia**. Trova un’operazione, inserisci file o dati, esegui e scarica o copia il risultato.

## Aggiungi cinque strumenti PDF gratuiti al tuo sito

Unisci, estrai, rimuovi, ruota e riordina pagine PDF. Free5 non richiede account, identificativo del sito o autorizzazione del dominio.

```html
<div id="toolavio-free"></div>
<script src="https://toolavio.com/tae/free/embed.js" data-container="toolavio-free" data-lang="it" async></script>
```

Incolla entrambe le righe in un’area HTML personalizzato supportata, poi pubblica la pagina **HTTPS**. Il sito deve consentire script e iframe Toolavio. Gli strumenti sono ospitati da Toolavio: sul tuo sito non devi installare applicazione o database.

[Guida completa all’integrazione](tae/README.it.md) · [Esempio HTML](tae/example.html) · [Scegli lingua e strumento iniziale](https://toolavio.com/tae/?lang=it)

**Demo su un sito esterno:** [Prova Free e Premium su una pagina indipendente](https://toolavio.github.io/Toolavio/tae/example.html?lang=it&mode=premium#demo). La pagina carica i widget ufficiali Toolavio quando scegli Apri. La sua installazione Premium dedicata offre una selezione di strumenti abilitati ed è limitata all’origine della demo; non attiva strumenti sul tuo sito.

Premium è l’integrazione registrata: l’operatore deve autorizzare l’esatta origine HTTPS e abilitare gli strumenti per quel sito. Il catalogo offre ricerca, categorie abilitate e pagine di al massimo 12 risultati. I codici esistenti con `/tae/embed.js` continuano a funzionare. Premium non introduce un piano di abbonamento e non dà accesso amministrativo.

## Guarda Toolavio in uso

![Homepage Toolavio con ricerca e selezione file in inglese](assets/screenshots/toolavio-home-en.jpg)

Homepage Toolavio — schermata reale dell’interfaccia inglese.

![Cinque strumenti PDF e selezione file nella pagina pubblica Free5 in inglese](assets/screenshots/toolavio-tae-free5-en.jpg)

Free5 nella pagina pubblica Toolavio — schermata reale dell’interfaccia inglese.

## Parti da una sola operazione

- **Trova lo strumento:** cerca quello che vuoi fare oppure apri una categoria su [Toolavio](https://toolavio.com/it/).
- **Prova un campione:** segui la [guida rapida](docs/QUICK_START_IT.md) con i [file CSV e JSON inventati](examples/README.it.md).
- **Conserva il risultato:** controlla l’output, poi scaricalo o copialo. Mantieni i file originali.

## Modifica un documento in Toolavio Pro

[Scopri Pro](https://toolavio.com/pro/?lang=it) oppure [prova PDF Studio con un documento demo generato](https://toolavio.com/pro/app/?demo=1&lang=it). Applica le modifiche supportate, scegli **Crea PDF**, poi scarica e riapri il risultato. La demo non abilita l’importazione di file personali né l’accesso a pagamento. Le firme visibili non sono firme digitali qualificate.

## Versione attuale

**Toolavio 11.0.1 · Build 2.** Pubblicazione: **2026-12-06T16:29:26.811Z (UTC)**; verifica: **2026-12-06T16:29:44.500Z (UTC)**. [Aggiornamenti ufficiali](https://toolavio.com/it/updates.html) · [Versioni documentate in precedenza](docs/RELEASE_HISTORY_IT.md).

L'integrazione **TAE 0.4.2 · Build 1** ha una [pagina Aggiornamenti dedicata](https://toolavio.com/tae/updates.html?lang=it&return_lang=it) che mostra versioni dei componenti e stato di pubblicazione confermato.

Pagine degli strumenti coerenti, risposte dei pulsanti più chiare, generatori locali più sicuri e aggiornamenti offline controllati.

- Le 46 pagine esistenti e le 954 generate condividono navigazione, breadcrumb, area introduttiva, spiegazioni sulla privacy e spaziature.
- La generazione di password e frasi di accesso si ferma se la casualità sicura non è disponibile; gli alfabeti con meno di due caratteri distinti vengono rifiutati.
- Gli spazi di lavoro TAE per PDF e immagini mantengono contenuti e controlli lontani dai bordi su mobile e desktop. Il controllo versione nel footer riguarda soltanto i cinque strumenti PDF TAE Free.
- L'aggiornamento dei dispositivi Pro mostra avanzamento, completamento o un messaggio per riprovare; il limite visualizzato proviene dal servizio account.
- I pacchetti offline scaricati restano memorizzati durante l'aggiornamento dell'app. Quelli precedenti vengono indicati come non aggiornati e richiedono una sostituzione esplicita e verificata prima dell'uso con la nuova app. Se il download viene annullato o fallisce, la copia precedente resta memorizzata. Preferiti, preset e progetti locali vengono conservati.

<a id="versione-documentata-precedente--toolavio-1044-build-1"></a>
<a id="versione-documentata-precedente--toolavio-1043-build-1"></a>
<a id="versione-documentata-precedente--toolavio-1042-build-1"></a>
<a id="versione-documentata-precedente"></a>

Le sezioni delle versioni precedenti continuano nell’[archivio della documentazione](docs/RELEASE_HISTORY_IT.md).

## Guide e assistenza

[Guida rapida](docs/QUICK_START_IT.md) · [Percorsi pratici](docs/CASI_USO_IT.md) · [Funzioni](docs/GUIDA_FUNZIONI_IT.md) · [FAQ](docs/FAQ_IT.md) · [Progetto](docs/PRESENTAZIONE_IT.md) · [Roadmap](docs/ROADMAP_IT.md)

[Segnala un problema riproducibile](https://github.com/Toolavio/Toolavio/issues/new/choose) · [Supporto](SUPPORT.it.md) · [Sicurezza](SECURITY.it.md) · [Contribuisci](CONTRIBUTING.it.md)

Questo repository contiene guide pubbliche, esempi inventati e il loader d’integrazione. **L’applicazione Toolavio e i motori di elaborazione sono riservati.** Clonare il repository non installa Toolavio. Non inserire documenti privati o credenziali nelle segnalazioni pubbliche.

## Licenza MIT dei file pubblici di integrazione

La [licenza MIT](tae/LICENSE) copre soltanto questi cinque file: [`tae/embed.js`](tae/embed.js), [`tae/example.html`](tae/example.html), [`tae/README.md`](tae/README.md), [`tae/README.it.md`](tae/README.it.md) e [`tae/README.de.md`](tae/README.de.md).

L’applicazione Toolavio, i motori di elaborazione, il codice server e di amministrazione, il servizio ospitato e gli elementi del marchio sono esclusi. Le regole di accesso Free5 e delle installazioni registrate restano invariate; la licenza non attiva strumenti o abbonamenti.

<details>
<summary>Altre informazioni su strumenti, file, Pro, integrazione e privacy</summary>

## Completa un'operazione

Scegli da dove iniziare nella [homepage](https://toolavio.com/it/):

- **Cerca:** descrivi quello che vuoi fare e apri il suggerimento adatto.
- **Scegli direttamente:** apri un’azione rapida oppure una delle 12 categorie. Ogni categoria porta al proprio elenco di strumenti.
- **Parti da un file:** seleziona un file o trascinalo nell’area disponibile, poi apri uno strumento compatibile. Controlla che l’input sia presente nell’area di lavoro.

Imposta le opzioni, esegui l’operazione, controlla il risultato e scarica ciò che vuoi conservare.

[Trova uno strumento](docs/QUICK_START_IT.md)

Per una singola operazione non serve imparare il sistema dei flussi. Molti strumenti pubblici funzionano senza account.

| Cosa vuoi fare | Da dove iniziare |
| --- | --- |
| Unire o organizzare documenti | [Strumenti PDF](https://toolavio.com/it/pdf/) |
| Ridimensionare o convertire una foto | [Strumenti immagini](https://toolavio.com/it/images/) |
| Individuare differenze tra tabelle | [Confronta file CSV](https://toolavio.com/it/spreadsheet/compare-csv-files/) |
| Formattare JSON conservandone i dati | [Formattatore JSON](https://toolavio.com/it/developer/json-format/) |
| Collegare operazioni compatibili | [Toolavio Flow](https://toolavio.com/it/flow/) |
| Preparare strumenti supportati per l'uso offline | [Pacchetti offline](https://toolavio.com/it/offline/) |

Prova i [piccoli file CSV e JSON inventati](examples/README.it.md), oppure segui i [percorsi pratici](docs/CASI_USO_IT.md).

## Prosegui con il lavoro

Ricerca e Universal Drop aiutano a trovare un'operazione compatibile. Flow collega i passaggi supportati; My Toolavio raccoglie preferiti e strumenti recenti. Private Vault permette di salvare esplicitamente i contenuti supportati nello stesso browser. Condividere un flusso invia una procedura; condividere un risultato è un'azione distinta che può inviare il file.

Quando la sezione personale è visibile nella homepage, puoi scegliere sia **Recenti** sia **Preferiti**, anche se uno dei due elenchi è vuoto. I recenti dipendono dall’attivazione della cronologia.

Per salvare il primo preferito, apri uno strumento e scegli **☆ Aggiungi ai preferiti** nella sua area di lavoro. Torna nella homepage e scegli **Preferiti**. Il preferito è un collegamento allo strumento: non salva il file o il risultato.

[Leggi le otto funzionalità](docs/GUIDA_FUNZIONI_IT.md). La disponibilità dipende da operazione, formato, browser e requisiti di accesso; un controllo tecnico non certifica ogni aspetto del contenuto.

## Toolavio Pro

Pro offre un'area documenti dedicata e PDF Studio per organizzare pagine, aggiungere testo e firme visibili, annotazioni, modelli e flussi documentali supportati.

In Pro, **Accedi** apre l’accesso all’account.

In PDF Studio apporta le modifiche, scegli **Crea PDF**, quindi scarica e riapri il file preparato. La demo pubblica permette di provare il percorso, senza sbloccare un account a pagamento.

**[Scopri Pro e i piani attuali](https://toolavio.com/pro/?lang=it)** · [Apri la demo pubblica](https://toolavio.com/pro/app/?demo=1&lang=it)

La demo non concede l'accesso a pagamento. Le firme visibili non sono firme digitali qualificate. Aggiungere testo non significa riscrivere ogni testo già presente nel PDF. Controlla i rilevamenti di dati sensibili e le esportazioni importanti. Piani, requisiti dell'account e condizioni restano sul sito Toolavio.com.


## Toolavio TAE — strumenti sul tuo sito

Scegli la modalità adatta:

- **Free5:** unisci, estrai, elimina, ruota e riordina pagine PDF su qualsiasi sito HTTPS, senza account, ID sito o autorizzazione del dominio. Tutti e cinque gli strumenti restano disponibili; puoi scegliere lo strumento iniziale e la lingua del widget.
- **Installazione registrata:** l’operatore dedicato autorizza l’esatta origine HTTPS e attiva il sito. Il catalogo conta 998 voci compatibili, inclusi i cinque predefiniti. Gli altri compatibili richiedono selezione e salvataggio espliciti per quel sito; il codice Free non li sblocca. Il conteggio non certifica ogni input, browser o operazione. Fotocamera e OCR del testo fotografato sono esclusi da questo catalogo incorporato.

**[Guida d’installazione](tae/README.it.md)** · [Esempio di codice Free5](tae/example.html) · [Apri il generatore](https://toolavio.com/tae/?lang=it)

### Free5 in tre passi

1. Apri il generatore, scegli lingua e strumento iniziale e copia il codice completo.
2. Incolla contenitore e script nell’area HTML personalizzato supportata dal tuo sito. Consenti script e iframe Toolavio.
3. Pubblica la pagina HTTPS, riaprila fuori dall’editor e prova un piccolo PDF inventato. Conserva l’originale e controlla il download.

Non devi installare applicazione o database sul sito cliente. Permessi del CMS e regole di sicurezza restano necessari. Loader e guide per il cliente sono pubblici; motori, server e codice amministrativo restano privati. Un account Pro non concede accesso amministrativo e copiare il codice Free non crea pagamenti automatici.

I contenuti dei file sono elaborati localmente; caricamento delle risorse e controlli di accesso usano comunque la rete. Il pannello protetto delle statistiche Free mostra origini HTTPS dichiarate dal browser, prima/ultima attività e stime aggregate per finestre di cinque minuti, non persone o installazioni certificate. La guida spiega campi raccolti, DNT/GPC e regola dei 90 giorni di inattività. Toolavio Core resta un progetto separato: qui non è fornito un pacchetto Core installabile.

## File, privacy e uso offline

Gli strumenti che supportano l'elaborazione locale trattano i contenuti nel browser. Pagine, librerie, servizi account e autorizzazioni TAE richiedono comunque comunicazioni di rete. TAE richiede una connessione; i pacchetti offline supportati della piattaforma principale vanno preparati mentre sei online.

Conserva gli originali e controlla i risultati importanti. Lo spazio del browser non è un backup garantito. Leggi le [FAQ](docs/FAQ_IT.md), le [informazioni privacy](https://toolavio.com/it/privacy.html) e i limiti di ogni strumento.

## Guide, aggiornamenti e assistenza

[Il progetto](docs/PRESENTAZIONE_IT.md) · [Guida alle funzioni](docs/GUIDA_FUNZIONI_IT.md) · [Roadmap](docs/ROADMAP_IT.md) · [Aggiornamenti ufficiali](https://toolavio.com/it/updates.html)

[Segnala un problema riproducibile](https://github.com/Toolavio/Toolavio/issues/new/choose) usando dati inventati. Per account e questioni riservate consulta [Supporto](SUPPORT.it.md); comunica le possibili vulnerabilità privatamente seguendo [Sicurezza](SECURITY.it.md). Non pubblicare file dei clienti, credenziali o archivi del software riservato.

L'inglese è la lingua principale della documentazione; italiano e tedesco sono collegati in alto. I commit documentali non sono release dell'applicazione. Il repository non attribuisce una licenza open source al software Toolavio riservato e non modifica le licenze di terze parti.

</details>
