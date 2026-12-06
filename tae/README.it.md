# Toolavio Action Engine — guida all'integrazione nel sito

**Toolavio 11.0.1 Build 2 / TAE 0.4.2 Build 1. Pubblicazione: 2026-12-06T16:29:26.811Z (UTC); verifica: 2026-12-06T16:29:44.500Z (UTC).** Vedi [Aggiornamenti Toolavio](https://toolavio.com/it/updates.html) e [Aggiornamenti TAE](https://toolavio.com/tae/updates.html?lang=it&return_lang=it).

Free e Premium hanno codici di incorporamento separati. Free conserva i cinque strumenti PDF; Premium mostra solo quelli abilitati per il sito registrato, con ricerca, categorie abilitate e al massimo 12 risultati per pagina. I codici esistenti continuano a funzionare.

Premium affianca il navigatore degli strumenti allo spazio di lavoro sugli schermi ampi. Sugli schermi piccoli, l’elenco si può richiudere e lo strumento in uso resta visibile. Selezionare di nuovo lo strumento in uso conserva dati inseriti, opzioni e risultato. La scelta dello strumento, i controlli dei file e la lingua restano disattivati finché il widget non è pronto.

TAE 0.4.2 aggiunge una pagina Aggiornamenti dedicata. In Free5, il controllo versione nel footer mostra avanzamento e risultato soltanto per i cinque strumenti PDF gratuiti; non certifica il catalogo registrato. L'aggiornamento dei dispositivi dell'account Pro mostra avanzamento, completamento o un messaggio per riprovare ed è separato dal widget incorporato.

[English — main](README.md) · **Italiano** · [Deutsch](README.de.md)

[Apri Toolavio TAE](https://toolavio.com/tae/?lang=it) oppure il [catalogo principale Toolavio](https://toolavio.com/it/). Questa guida per il gestore del sito spiega il codice pubblico; non distribuisce applicazione privata, motori di elaborazione o account amministrativi.

[Usa subito i cinque strumenti](#use-now) · [Aggiungili al tuo sito](#copy-installation) · [Richiedi altri strumenti](#additional-tools)

**Demo su un sito esterno:** [Prova Free e Premium su una pagina indipendente](https://toolavio.github.io/Toolavio/tae/example.html?lang=it&mode=premium#demo). La pagina carica i widget ufficiali Toolavio quando scegli Apri. La sua installazione Premium dedicata offre una selezione di strumenti abilitati ed è limitata all’origine della demo; non attiva strumenti sul tuo sito.

<a id="use-now"></a>
## Usa subito i cinque strumenti

1. Apri [Toolavio TAE](https://toolavio.com/tae/?lang=it) e scegli una delle cinque operazioni PDF elencate sotto. Non serve un account.
2. Seleziona i PDF e imposta pagine, ordine o rotazione richiesti dall’operazione. Per Unisci PDF seleziona almeno due file.
3. Premi il pulsante principale dell’operazione, controlla il risultato e scegli **Scarica PDF**. Riapri il file scaricato e controlla le pagine. Gli originali non cambiano.

Ricerca e categoria sono facoltative: i cinque strumenti Free restano subito disponibili. Nel widget incorporato, **Torna a Toolavio** apre una nuova scheda e lascia aperto il widget attuale. Non crea un account e non attiva strumenti aggiuntivi.

## Cinque strumenti PDF gratuiti

La modalità Free5 incorpora tutti i cinque strumenti PDF originali in qualsiasi sito HTTPS, senza account Toolavio, registrazione del sito o autorizzazione del dominio.

| Strumento | Risultato | Primo strumento facoltativo, `data-tool` |
| --- | --- | --- |
| Unisci PDF | Un PDF con i documenti nell'ordine scelto. | `merge-pdf` |
| Estrai pagine | Un PDF con le pagine selezionate, nell'ordine indicato. | `extract-pdf` |
| Elimina pagine | Un PDF senza le pagine indicate. | `remove-pdf` |
| Ruota pagine | Un PDF con le rotazioni impostate. | `rotate-pdf` |
| Riordina pagine | Un PDF nell'ordine specificato. | `reorder-pdf` |

Queste cinque operazioni modificano le pagine senza convertirle in immagini e non aggiungono filigrane ai PDF. Conserva gli originali e controlla il risultato.

<a id="copy-installation"></a>
## Copia il codice gratuito

1. **Copia.** Apri il [generatore di codice TAE](https://toolavio.com/tae/?lang=it), scegli lingua del widget e strumento iniziale e copia il codice completo.
2. **Incolla.** Inserisci contenitore e script nell’area HTML personalizzato supportata dal CMS. Usa un blocco che esegua JavaScript, non un blocco di testo, Markdown o visualizzazione del codice. Nella pagina salvata devono restare sia il `<div>` sia lo `<script>`. Consenti script e iframe Toolavio.
3. **Pubblica e prova.** Salva o pubblica la pagina HTTPS, riaprila fuori dall’editor e prova un piccolo PDF inventato. Conserva l’originale e controlla il download.

Non devi installare l’applicazione o configurare un database per il cliente. Free5 richiede una pagina HTTPS che consenta script e iframe Toolavio. Gli altri strumenti compatibili richiedono un’installazione registrata e una selezione esplicita per sito.

```html
<div id="toolavio-free"></div>
<script src="https://toolavio.com/tae/free/embed.js" data-container="toolavio-free" data-lang="it" async></script>
```

- `/tae/free/embed.js` mantiene il widget limitato ai cinque PDF Free. Non aggiungere identificativi del sito o credenziali amministrative. Il codice esistente `/tae/embed.js` con `data-mode="free"` rimane compatibile.
- `data-container` deve coincidere con l'ID del contenitore. Per più widget usa ID distinti e corrispondenti.
- `data-lang` supporta `en`, `de`, `it`, `es`, `fr`, `pt`, `nl`, `pl`, `tr`, `ru`, `ja`, `zh`, `ar`, `hi`, `id`, `ko`, `sq`; un valore non supportato usa l'inglese.
- `data-tool` è facoltativo e ammette i cinque identificativi della tabella. Cambia soltanto lo strumento iniziale: **tutti e cinque restano disponibili**. Se omesso, apre Unisci PDF.

Il generatore si trova sulla pagina pubblica Toolavio, non nel widget del cliente. Se la copia automatica non è disponibile, il codice viene selezionato per copiarlo manualmente. Inserisci lo script effettivo nella pagina, non HTML convertito in testo, un file `file:` o un'anteprima di chat.

<a id="additional-tools"></a>
## Premium: installazione registrata

1. **Richiedi l’attivazione.** Chiedi all’operatore Toolavio di autorizzare l’esatta origine HTTPS e abilitare gli strumenti per il sito.
2. **Copia.** Usa il codice Premium completo fornito dall’operatore, incluso l’identificativo pubblico del sito.
3. **Incolla, pubblica e prova.** Inserisci entrambe le righe nell’area HTML supportata, pubblica la pagina HTTPS e prova fuori dall’editor con dati inventati.

Il catalogo registrato contiene **1.000 voci, di cui 998 indicate come compatibili con il runtime incorporato**. I cinque strumenti PDF originali sono inclusi nei 998 e restano gli unici predefiniti. Gli altri strumenti compatibili devono essere scelti e salvati esplicitamente per ciascun sito dall'operatore Toolavio dedicato. La compatibilità del catalogo non certifica indipendentemente ogni funzione, documento, browser o lingua. Acquisizione dalla fotocamera e OCR del testo fotografato sono esclusi da questo aggiornamento incorporato.

Compaiono soltanto gli strumenti abilitati per questo sito. Ricerca e categorie filtrano questi strumenti. Ogni pagina contiene al massimo 12 risultati; cambiare pagina sostituisce l’elenco senza allungarlo. Strumento selezionato e file restano disponibili e la navigazione non modifica i permessi.

Chiedi all'operatore di autorizzare l'esatta origine HTTPS e attivare l'installazione registrata. Non serve una verifica DNS di proprietà: è una concessione esplicita di accesso. Protocollo, nome host o porta differenti identificano un'origine diversa; `www` non è incluso automaticamente. Un account Toolavio Pro non dà accesso amministrativo.

Usa il codice registrato fornito dall'operatore. Il segnaposto seguente non è un identificativo attivo:

```html
<div id="toolavio-action"></div>
<script src="https://toolavio.com/tae/premium/embed.js" data-container="toolavio-action" data-site-id="REPLACE_WITH_SITE_ID_FROM_OPERATOR" data-lang="it" async></script>
```

`data-site-id` è un identificativo pubblico dell’installazione, non una password. `/tae/premium/embed.js` richiede un’installazione registrata e usa solo i suoi strumenti abilitati: non impostare `data-mode="free"`. Un eventuale `data-tool` deve identificare uno strumento abilitato. Un’installazione registrata rifiutata o eliminata non passa automaticamente a Free. I codici esistenti `/tae/embed.js` restano compatibili nella loro modalità Free o registrata valida. Sono codici di integrazione separati, non un nuovo piano di abbonamento.

L'operatore può fornire istruzioni con **Prepara email**: una bozza da controllare e inviare manualmente con la propria app, con alternativa di copia. Toolavio non invia automaticamente il messaggio. Sospensione, scadenza, modifiche agli strumenti o **Elimina sito** hanno effetto sul codice registrato ai successivi controlli. L'eliminazione rimuove installazione e origini, conservando cliente e registro attività. Questi controlli non revocano la modalità pubblica Free5 separata e non cancellano i file scaricati.

## HTTPS, CMS e politica di sicurezza

La pagina ospitante deve usare HTTPS e consentire script e iframe da `https://toolavio.com`. Nella Content Security Policy esistente, permetti quell'origine nelle direttive pertinenti `script-src` e `frame-src`, senza sostituire la politica del sito con una senza restrizioni. L'iframe applica la propria politica a risorse, Worker locali e moduli di elaborazione. Mantieni la sandbox del loader e non incorporare il pannello amministrativo.

Permessi del CMS, consensi e page builder possono rimuovere script o richiedere l'area prevista per il codice personalizzato. Controlla la pagina salvata e pubblicata, non soltanto l'anteprima dell'editor. Non viene certificata una compatibilità universale con WordPress, Shopify o dispositivi fisici. Per un widget rimosso dinamicamente, invia `tae:destroy` al contenitore prima di rimuoverlo, liberando i listener del loader.

Se il CMS rimuove lo script o non consente JavaScript in quell’area, usa la funzione prevista per il codice personalizzato oppure chiedi al gestore del sito. Se il loader non viene eseguito, non può mostrare un proprio messaggio di errore. In alternativa puoi aggiungere un normale collegamento: [Apri gli strumenti PDF gratuiti su Toolavio](https://toolavio.com/tae/?lang=it). Il collegamento apre Toolavio, senza incorporare il widget.

## Utilizzo, privacy e limiti

Scegli lo strumento → seleziona l'input → imposta l'operazione → esegui → controlla → scarica. Modificare pagine, ordine o rotazione invalida il precedente risultato PDF nativo. Il riutilizzo dei file dipende dallo strumento e dal formato richiesto. Dove presente, Annulla interrompe il lavoro attivo; verifica indipendentemente il risultato prima di usarlo.

Per i **cinque strumenti PDF nativi** i limiti sono **10 file, 64 MiB complessivi e 300 pagine**. Gli altri strumenti del catalogo hanno formati e limiti propri: questi limiti PDF non valgono per tutto il catalogo. PDF corrotti e cifratura, moduli interattivi o permessi di firma rilevati possono causare un rifiuto. Il rilevamento non è una verifica universale delle firme e non garantisce di preservare ogni segnalibro, allegato, annotazione, metadato o struttura PDF speciale.

Le cinque operazioni PDF elaborano contenuti, nomi e risultati localmente, senza caricarli per l'elaborazione. Il browser richiede comunque loader, iframe, librerie e configurazione/autorizzazione tecnica a Toolavio. In un embed le richieste includono l'origine HTTPS della pagina ospitante e l'eventuale identificativo dello strumento; la modalità registrata usa anche l'ID pubblico del sito. Toolavio e il suo hosting ricevono normali metadati di connessione. I messaggi verso la pagina ospitante riguardano disponibilità e dimensioni, non contenuti PDF. Non affermare che nessun dato sia trasmesso.

Le richieste del widget Free possono contribuire alle statistiche di Toolavio per sito: origine HTTPS dichiarata dal browser, prima e ultima attività e conteggi stimati deduplicati in finestre di cinque minuti. Non identificano persone né certificano installazioni. Questi contatori non memorizzano dati dei file, indirizzi IP dei visitatori o identificatori di cookie; DNT e GPC vengono rispettati. Le origini inattive da 90 giorni sono escluse dalle statistiche, con pulizia tecnica progressiva durante i controlli. L’attività precedente all’introduzione del contatore non viene ricostruita. Un guasto al database o alla raccolta non blocca le cinque operazioni gratuite.

TAE richiede una connessione Internet ed è separato dai pacchetti offline della piattaforma principale. Restano applicabili servizi e informativa del sito ospitante. Leggi le [informazioni privacy](https://toolavio.com/it/privacy.html).

## Problemi e assistenza

1. Per Free verifica HTTPS, `/tae/free/embed.js`, contenitore corrispondente e assenza di `data-site-id`. I codici Free generici esistenti richiedono ancora `data-mode="free"`.
2. Per il codice registrato verifica con l'operatore origine autorizzata, installazione attiva, scadenza e strumenti abilitati.
3. Controlla connessione, politica per script/iframe e filtri CMS, poi riprova. Non rimuovere i controlli di accesso o cambiare modalità per mascherare un rifiuto dell'installazione registrata.
4. Per un PDF rifiutato leggi il motivo specifico e prova un piccolo PDF inventato. Riapri i file scaricati e controlla numero di pagine, ordine, contenuto e rotazioni.

Contatta l'operatore oppure [contact@toolavio.com](mailto:contact@toolavio.com) indicando URL pubblico, modalità e passaggi senza dati riservati. Includi il codice pubblico d’integrazione effettivamente salvato dal CMS, il browser/dispositivo e il messaggio visibile o una schermata. Non includere password, collegamenti di accesso o documenti dei clienti. Includi l'ID pubblico solo per la modalità registrata. Non pubblicare credenziali, documenti dei clienti o archivi software privati. Un utilizzo autonomo riuscito non certifica l'integrazione del singolo cliente.

## Licenza dei file pubblici di integrazione

La [licenza MIT](LICENSE) si applica soltanto a questi cinque file pubblici di integrazione: `embed.js`, `example.html`, `README.md`, `README.it.md` e `README.de.md`. Consente riuso, modifica e redistribuzione commerciale, conservando gli avvisi richiesti.

Non riguarda l’applicazione privata Toolavio, i motori di elaborazione, il codice server o di amministrazione, il servizio ospitato, i componenti di terzi o gli elementi del marchio esterni a questi cinque file. Non concede accesso al servizio, attivazioni o diritti di abbonamento e non implica approvazione all’uso del marchio. Le regole di accesso Free5 e delle installazioni registrate restano invariate.
