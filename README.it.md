<p align="center"><a href="https://toolavio.com/it/"><img src="assets/toolavio-mark.svg" alt="Toolavio" width="80" height="80"></a></p>

# Toolavio

[English — main](README.md) · **Italiano** · [Deutsch](README.de.md)

Converti file, organizza documenti, pulisci dati ed esegui calcoli nel browser. Toolavio riunisce circa **1.000 operazioni, 12 categorie e 17 lingue dell'interfaccia** in una piattaforma.

**[Apri Toolavio →](https://toolavio.com/it/)** · [Guida iniziale](docs/QUICK_START_IT.md) · [Prova i file di esempio](examples/README.it.md)

Questo repository pubblico contiene guide, esempi inventati e un loader d'integrazione. **L'applicazione e i motori di elaborazione sono riservati.** Clonare il repository non installa Toolavio.

## Versione attuale

**Toolavio 10.4.5 · Build 1 e TAE 0.3.2 · Build 1. Pubblicazione: 2026-12-02T02:48:14.118Z (UTC).** [Leggi le note ufficiali](https://toolavio.com/it/updates.html).

Errori più chiari, ricerca più pertinente e conversioni dei dati più sicure.

- I nomi normalizzati delle colonne CSV restano univoci anche quando contengono già un suffisso numerico.
- L’appiattimento JSON conserva gli oggetti vuoti; l’appiattimento e la ricostruzione degli oggetti annidati rifiutano i percorsi in conflitto. Le conversioni JSON in CSV o XLSX si fermano se i numeri perderebbero precisione.
- I campi non validi indicano il limite pertinente e ricevono il focus. Modifica e reimpostazione rimuovono l’associazione con l’errore.
- Migliorato il riconoscimento delle richieste comuni e dei refusi nella ricerca degli strumenti.
- I documenti demo Pro vengono generati nella lingua scelta. La creazione di una pagina vuota la aggiunge alla demo senza abilitare l’importazione di file personali.
- Precisato nei metadati offline il primo caricamento delle risorse richiesto dagli strumenti PDF e immagini originali.
- Durante l’aggiornamento dei piè di pagina nelle pagine generate, la pagina precedente viene sostituita soltanto quando la nuova è stata scritta completamente.
- Il pannello privacy occupa meno spazio sugli schermi piccoli. Scelte, consensi e dimensioni del testo restano invariati; le etichette dei pulsanti vanno a capo senza sovrapporsi.

Dopo l’aggiornamento, riscarica i pacchetti offline che utilizzi. Preferiti, preset e progetti locali vengono conservati.

## Versione documentata precedente · Toolavio 10.4.4 Build 1

**Toolavio 10.4.4 · Build 1 e TAE 0.3.2 · Build 1. Pubblicazione: 2026-12-01T22:20:05.115Z (UTC).** [Leggi le note ufficiali](https://toolavio.com/it/updates.html).

PDF Studio mantiene elementi aggiunti e aree da oscurare nella posizione scelta durante l’esportazione di pagine ruotate o ritagliate; le firme visibili sulle pagine PDF mantengono le proporzioni. Rinominare una chiave JSON con lo stesso nome conserva i dati, mentre un nome già assegnato a un’altra chiave produce un errore chiaro. Trasformazioni e confronti si fermano quando un numero perderebbe precisione, anziché arrotondarlo silenziosamente; la formattazione JSON conserva il testo originale dei numeri. Il confronto distingue array e oggetti e i nuovi messaggi spiegano come proseguire nella lingua scelta. È stata inoltre ripulita la struttura delle aree di lavoro PDF e immagini.

Dopo l’aggiornamento, riscarica i pacchetti offline che utilizzi. Preferiti, preset e progetti locali vengono conservati.

## Versione documentata precedente · Toolavio 10.4.3 Build 1

**Toolavio 10.4.3 · Build 1 e TAE 0.3.2 · Build 1. Pubblicazione: 2026-12-01T19:18:39.542Z (UTC).** [Leggi le note ufficiali](https://toolavio.com/it/updates.html).

Le spiegazioni degli strumenti e i messaggi sulla privacy sono più leggibili. Il simbolo e il nome Toolavio sono centrati sopra la sezione che descrive lo scopo dello strumento. Il footer mantiene i collegamenti esistenti in tre gruppi e Pro mostra testi di aiuto più leggibili nelle modalità chiara e scura già disponibili.

Dopo l’aggiornamento, riscarica i pacchetti offline che utilizzi. Preferiti, preset e progetti locali vengono conservati.

## Versione documentata precedente · Toolavio 10.4.2 Build 1

**Toolavio 10.4.2 · Build 1 e TAE 0.3.2 · Build 1. Pubblicazione: 2026-12-01T16:58:36.496Z (UTC).** [Leggi le note ufficiali](https://toolavio.com/it/updates.html).

La homepage presenta un collegamento diretto distinto per ciascuna delle 12 categorie e schede degli strumenti più chiare. Quando è visibile la sezione personale, Recenti e Preferiti restano entrambi disponibili, con le istruzioni per aggiungere il primo preferito. Pagine e aree di lavoro hanno uno stile più uniforme e Pro usa il comando Accedi. Free5 conserva gli stessi cinque strumenti PDF, lo stesso codice di integrazione e le 17 lingue.

Le pagine selezionate conservano anche **203 esempi controllati con i rispettivi motori** e **354 equazioni ricavate dalle conversioni di unità configurate**. Questi controlli riguardano input dichiarati e relazioni configurate: non certificano ogni operazione né calibrano indipendentemente le conversioni. Salva i risultati importanti prima di aggiornare una pagina già aperta.

Dopo l’aggiornamento, riscarica i pacchetti offline che utilizzi. Preferiti, preset e progetti locali vengono conservati.

## Versione documentata precedente

**Toolavio 10.4.1 · Build 2 e TAE 0.3.1 · Build 2. Pubblicazione: 2026-12-01T10:22:59.013Z (UTC).** [Leggi le note ufficiali](https://toolavio.com/it/updates.html).

L’aggiornamento rende più chiaro come trovare e completare le attività comuni: azioni rapide separate dalle funzioni avanzate facoltative, moduli e risultati più comprensibili e un passaggio esplicito per creare e scaricare il PDF in Studio. Corregge inoltre validazione degli input, conversioni di testo e date, ricerca e risorse nella cache. Free5 resta composto da cinque strumenti PDF pubblici; gli altri compatibili richiedono una scelta esplicita per sito registrato.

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
