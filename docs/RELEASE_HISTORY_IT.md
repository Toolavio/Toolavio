# Versioni Toolavio documentate in precedenza

[English — main](RELEASE_HISTORY.md) · **Italiano** · [Deutsch](RELEASE_HISTORY_DE.md)

Questa pagina conserva i testi delle versioni precedentemente mostrati nel README principale, con le date originali. È l’archivio di quella documentazione, non un secondo changelog del prodotto aggiornato in modo indipendente. La [pagina Aggiornamenti ufficiale](https://toolavio.com/it/updates.html) resta il riferimento delle modifiche pubblicate.

[Torna al progetto](../README.it.md)

**Versione al momento dell’archiviazione:** Toolavio 11.0.0 · Build 2, pubblicata il 2026-12-03T16:32:37.959Z e verificata il 2026-12-03T16:32:57.483Z (UTC). Le sezioni seguenti conservano le versioni precedenti; la pagina Aggiornamenti ufficiale resta il riferimento.

## Toolavio 10.5.3 · Build 1

**Pubblicazione: 2026-12-03T04:49:11.035Z (UTC); verifica: 2026-12-03T04:49:29.404Z (UTC).** Esportazioni dei fogli di calcolo, strumenti di testo e calcoli più affidabili.

- Corretta la visualizzazione delle date nei fogli e i nomi duplicati negli archivi ZIP. Divisione ed estrazione si fermano quando i riferimenti delle formule non possono essere conservati in sicurezza.
- La formattazione SQL e CSS conserva i testi tra virgolette. I controlli rifiutano con maggiore chiarezza valori non validi e strutture XML/YAML non supportate.
- Corretti gli arrotondamenti nel conteggio di piastrelle e carta da parati e migliorati medie e distanze con numeri molto grandi o molto piccoli.
- I nuovi errori di validazione e di elaborazione dei file sono mostrati nella lingua selezionata.

## Toolavio 10.5.2 · Build 1

**Pubblicazione: 2026-12-02T23:44:50.689Z (UTC); verifica: 2026-12-02T23:45:08.775Z (UTC).** Ricerche sulle foto più pertinenti, spiegazioni delle conversioni più chiare e un accesso più semplice alla demo Pro.

- Le ricerche sulla riduzione delle foto mostrano con maggiore pertinenza gli strumenti per ridimensionare e comprimere le immagini.
- Le conversioni di unità spiegano il calcolo con maggiore chiarezza e le descrizioni dei risultati delle tabelle usano formulazioni più naturali.
- La demo Pro e l'apertura dei documenti precedono i prezzi, con indicazioni più chiare su accesso, download e originali invariati.
- Le statistiche pubbliche sui risultati delle ricerche e sull'apertura degli spazi di lavoro rispettano il consenso alle analisi, senza inviare testo cercato o contenuto dei documenti.

## Toolavio 10.5.1 · Build 2 / TAE 0.4.1 · Build 2

**Toolavio 10.5.1 · Build 2 / TAE 0.4.1 · Build 2.** Pubblicazione: **2026-12-02T19:17:25.512Z (UTC)**. [Aggiornamenti ufficiali](https://toolavio.com/it/updates.html)

Spazio di lavoro Premium più chiaro e scelta degli strumenti più semplice.

- Premium affianca il navigatore degli strumenti allo spazio di lavoro sugli schermi ampi. Sugli schermi piccoli, l’elenco si può richiudere e lo strumento in uso resta visibile.
- La scelta degli strumenti include brevi descrizioni. Ricerca e filtri per categoria si possono azzerare; le pagine restano limitate a 12 strumenti.
- Selezionare di nuovo lo strumento in uso conserva dati inseriti, opzioni e risultato.
- I cinque strumenti Free e le regole di autorizzazione dei siti restano invariati.
- La scelta dello strumento, i controlli dei file e la lingua restano disattivati finché il widget non è pronto.

Dopo l’aggiornamento, riscarica i pacchetti offline che utilizzi. Preferiti, preset e progetti locali vengono conservati.

## Toolavio 10.5.0 · Build 1 / TAE 0.4.0 · Build 1

**Toolavio 10.5.0 · Build 1 / TAE 0.4.0 · Build 1.** Pubblicazione: **2026-12-02T08:59:05.329Z (UTC)**. [Aggiornamenti ufficiali](https://toolavio.com/it/updates.html).

Codici Free e Premium separati e catalogo Premium compatto: ricerca, categorie abilitate e al massimo 12 strumenti per pagina. I codici esistenti funzionano ancora; fatturazione e controlli di autorizzazione restano invariati. Dopo l’aggiornamento, riscarica i pacchetti offline che utilizzi. Preferiti, preset e progetti locali vengono conservati.

<a id="versione-attuale"></a>
## Versione documentata precedente · Toolavio 10.4.5 Build 1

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

