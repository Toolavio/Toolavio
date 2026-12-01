# Toolavio Action Engine — guida all'integrazione nel sito

**Toolavio 10.4.0 Build 1 / TAE 0.3.0 Build 1. Pubblicazione: 2026-12-01T02:55:53.922Z (UTC).** Consulta gli [Aggiornamenti ufficiali](https://toolavio.com/it/updates.html).

[English — main](README.md) · **Italiano** · [Deutsch](README.de.md)

[Apri Toolavio TAE](https://toolavio.com/tae/?lang=it) oppure il [catalogo principale Toolavio](https://toolavio.com/it/). Questa guida per il gestore del sito spiega il codice pubblico; non distribuisce applicazione privata, motori di elaborazione o account amministrativi.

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

## Copia il codice gratuito

1. Apri il [generatore di codice TAE](https://toolavio.com/tae/?lang=it), scegli lingua del widget e strumento iniziale e copia il codice completo.
2. Incolla contenitore e script nell’area HTML personalizzato supportata dal tuo sito. Consenti script e iframe Toolavio.
3. Pubblica la pagina HTTPS, riaprila fuori dall’editor e prova un piccolo PDF inventato. Conserva l’originale e controlla il download.

Non devi installare l’applicazione o configurare un database per il cliente. Free5 richiede una pagina HTTPS che consenta script e iframe Toolavio. Gli altri strumenti compatibili richiedono un’installazione registrata e una selezione esplicita per sito.

```html
<div id="toolavio-free"></div>
<script src="https://toolavio.com/tae/embed.js" data-mode="free" data-container="toolavio-free" data-lang="it" async></script>
```

- `data-mode="free"` seleziona Free5. Non aggiungere identificativi del sito o credenziali amministrative.
- `data-container` deve coincidere con l'ID del contenitore. Per più widget usa ID distinti e corrispondenti.
- `data-lang` supporta `en`, `de`, `it`, `es`, `fr`, `pt`, `nl`, `pl`, `tr`, `ru`, `ja`, `zh`, `ar`, `hi`, `id`, `ko`, `sq`; un valore non supportato usa l'inglese.
- `data-tool` è facoltativo e ammette i cinque identificativi della tabella. Cambia soltanto lo strumento iniziale: **tutti e cinque restano disponibili**. Se omesso, apre Unisci PDF.

Il generatore si trova sulla pagina pubblica Toolavio, non nel widget del cliente. Se la copia automatica non è disponibile, il codice viene selezionato per copiarlo manualmente. Inserisci lo script effettivo nella pagina, non HTML convertito in testo, un file `file:` o un'anteprima di chat.

## Strumenti aggiuntivi: installazione registrata

Il catalogo registrato contiene **1.000 voci, di cui 998 indicate come compatibili con il runtime incorporato**. I cinque strumenti PDF originali sono inclusi nei 998 e restano gli unici predefiniti. Gli altri strumenti compatibili devono essere scelti e salvati esplicitamente per ciascun sito dall'operatore Toolavio dedicato. La compatibilità del catalogo non certifica indipendentemente ogni funzione, documento, browser o lingua. Acquisizione dalla fotocamera e OCR del testo fotografato sono esclusi da questo aggiornamento incorporato.

Chiedi all'operatore di autorizzare l'esatta origine HTTPS e attivare l'installazione registrata. Non serve una verifica DNS di proprietà: è una concessione esplicita di accesso. Protocollo, nome host o porta differenti identificano un'origine diversa; `www` non è incluso automaticamente. Un account Toolavio Pro non dà accesso amministrativo.

Usa il codice registrato fornito dall'operatore. Il segnaposto seguente non è un identificativo attivo:

```html
<div id="toolavio-action"></div>
<script src="https://toolavio.com/tae/embed.js" data-container="toolavio-action" data-site-id="REPLACE_WITH_SITE_ID_FROM_OPERATOR" data-lang="it" async></script>
```

`data-site-id` è un identificativo pubblico dell'installazione, non una password. Senza `data-mode="free"`, il codice usa l'installazione registrata e solo gli strumenti abilitati. Un eventuale `data-tool` deve identificare uno strumento abilitato. Codice registrato e Free5 sono distinti: un'installazione registrata rifiutata o eliminata non passa automaticamente a Free5 e il codice gratuito non sblocca gli strumenti aggiuntivi.

L'operatore può fornire istruzioni con **Prepara email**: una bozza da controllare e inviare manualmente con la propria app, con alternativa di copia. Toolavio non invia automaticamente il messaggio. Sospensione, scadenza, modifiche agli strumenti o **Elimina sito** hanno effetto sul codice registrato ai successivi controlli. L'eliminazione rimuove installazione e origini, conservando cliente e registro attività. Questi controlli non revocano la modalità pubblica Free5 separata e non cancellano i file scaricati.

## HTTPS, CMS e politica di sicurezza

La pagina ospitante deve usare HTTPS e consentire script e iframe da `https://toolavio.com`. Nella Content Security Policy esistente, permetti quell'origine nelle direttive pertinenti `script-src` e `frame-src`, senza sostituire la politica del sito con una senza restrizioni. L'iframe applica la propria politica a risorse, Worker locali e moduli di elaborazione. Mantieni la sandbox del loader e non incorporare il pannello amministrativo.

Permessi del CMS, consensi e page builder possono rimuovere script o richiedere l'area prevista per il codice personalizzato. Controlla la pagina salvata e pubblicata, non soltanto l'anteprima dell'editor. Non viene certificata una compatibilità universale con WordPress, Shopify o dispositivi fisici. Per un widget rimosso dinamicamente, invia `tae:destroy` al contenitore prima di rimuoverlo, liberando i listener del loader.

## Utilizzo, privacy e limiti

Scegli lo strumento → seleziona l'input → imposta l'operazione → esegui → controlla → scarica. Modificare pagine, ordine o rotazione invalida il precedente risultato PDF nativo. Il riutilizzo dei file dipende dallo strumento e dal formato richiesto. Dove presente, Annulla interrompe il lavoro attivo; verifica indipendentemente il risultato prima di usarlo.

Per i **cinque strumenti PDF nativi** i limiti sono **10 file, 64 MiB complessivi e 300 pagine**. Gli altri strumenti del catalogo hanno formati e limiti propri: questi limiti PDF non valgono per tutto il catalogo. PDF corrotti e cifratura, moduli interattivi o permessi di firma rilevati possono causare un rifiuto. Il rilevamento non è una verifica universale delle firme e non garantisce di preservare ogni segnalibro, allegato, annotazione, metadato o struttura PDF speciale.

Le cinque operazioni PDF elaborano contenuti, nomi e risultati localmente, senza caricarli per l'elaborazione. Il browser richiede comunque loader, iframe, librerie e configurazione/autorizzazione tecnica a Toolavio. In un embed le richieste includono l'origine HTTPS della pagina ospitante e l'eventuale identificativo dello strumento; la modalità registrata usa anche l'ID pubblico del sito. Toolavio e il suo hosting ricevono normali metadati di connessione. I messaggi verso la pagina ospitante riguardano disponibilità e dimensioni, non contenuti PDF. Non affermare che nessun dato sia trasmesso.

Le richieste del widget Free possono contribuire alle statistiche di Toolavio per sito: origine HTTPS dichiarata dal browser, prima e ultima attività e conteggi stimati deduplicati in finestre di cinque minuti. Non identificano persone né certificano installazioni. Questi contatori non memorizzano dati dei file, indirizzi IP dei visitatori o identificatori di cookie; DNT e GPC vengono rispettati. Le origini inattive da 90 giorni sono escluse dalle statistiche, con pulizia tecnica progressiva durante i controlli. La raccolta inizia con l’aggiornamento ospitato, senza ricostruire lo storico. Un guasto al database o alla raccolta non blocca le cinque operazioni gratuite.

TAE richiede una connessione Internet ed è separato dai pacchetti offline della piattaforma principale. Restano applicabili servizi e informativa del sito ospitante. Leggi le [informazioni privacy](https://toolavio.com/it/privacy.html).

## Problemi e assistenza

1. Per Free5 verifica HTTPS, `data-mode="free"`, contenitore corrispondente e assenza di `data-site-id`.
2. Per il codice registrato verifica con l'operatore origine autorizzata, installazione attiva, scadenza e strumenti abilitati.
3. Controlla connessione, politica per script/iframe e filtri CMS, poi riprova. Non rimuovere i controlli di accesso o cambiare modalità per mascherare un rifiuto dell'installazione registrata.
4. Per un PDF rifiutato leggi il motivo specifico e prova un piccolo PDF inventato. Riapri i file scaricati e controlla numero di pagine, ordine, contenuto e rotazioni.

Contatta l'operatore oppure [contact@toolavio.com](mailto:contact@toolavio.com) indicando URL pubblico, modalità e passaggi senza dati riservati. Includi l'ID pubblico solo per la modalità registrata. Non pubblicare credenziali, documenti dei clienti o archivi software privati. Un utilizzo autonomo riuscito non certifica l'integrazione del singolo cliente.
