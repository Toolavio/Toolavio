# Toolavio Action Engine — guida d'integrazione PDF

[English — main](README.md) · **Italiano** · [Deutsch](README.de.md)

Incorpora cinque strumenti PDF in un sito autorizzato. [Apri l'area TAE online](https://toolavio.com/tae/?lang=it), oppure usa il [catalogo principale Toolavio](https://toolavio.com/it/).

Il servizio online è disponibile. L'incorporamento richiede comunque un'installazione configurata, autorizzata dall’operatore e attiva per l'esatta origine del sito. La guida è rivolta al gestore del sito che riceve il codice. Non fornisce motori PDF, applicazione amministrativa o pacchetto self-hosted. Le release effettive sono negli [Aggiornamenti Toolavio](https://toolavio.com/it/updates.html); questa documentazione non è una release software.

## Versione del modulo e accesso

Questa guida riguarda **TAE 0.2.0 · Build 1** con **Toolavio 10.3.0 · Build 1**. Il collegamento agli Aggiornamenti ufficiali riportato sopra documenta le modifiche pubblicate.

Il footer della piattaforma collega TAE e TAE Admin. TAE Admin richiede un accesso protetto separato per l'operatore dedicato; un account Toolavio Pro non concede l'amministrazione TAE. Il gestore del sito che riceve il codice generato non ha bisogno di quell'accesso amministrativo. L'interfaccia TAE supporta inglese, italiano e tedesco e mostra la versione del modulo separatamente da quella della piattaforma.

## Strumenti supportati

| Strumento | Risultato | `data-tool` facoltativo |
| --- | --- | --- |
| Unisci PDF | Un PDF con i documenti nell'ordine scelto. | `merge-pdf` |
| Estrai pagine | Un PDF contenente le pagine selezionate. | `extract-pdf` |
| Elimina pagine | Un PDF senza le pagine indicate. | `remove-pdf` |
| Ruota pagine | Un PDF con le rotazioni impostate. | `rotate-pdf` |
| Riordina pagine | Un PDF con l'ordine specificato. | `reorder-pdf` |

Le operazioni manipolano le pagine PDF senza convertirle in immagini. Compressione, OCR, oscuramento, conversioni di immagini e riscrittura del testo esistente non fanno parte di questo ambito TAE. La piattaforma principale conserva il proprio catalogo più ampio.

## Prima dell'integrazione

Chiedi all’operatore Toolavio dedicato di abilitare gli strumenti e autorizzare e attivare esplicitamente l’installazione per l’esatta origine HTTPS. Il nuovo flusso non richiede modifiche DNS o una prova automatica di proprietà. L’operatore è responsabile della concessione: aggiungere un indirizzo non lo approva automaticamente. Protocollo, nome host o porta differenti identificano un'origine diversa. La variante con `www` non è inclusa automaticamente.

Dopo l'attivazione l'operatore fornisce il codice generato. Il gestore del sito non deve ricevere una password amministrativa per incorporare gli strumenti. Per l'accesso all'installazione contatta chi ha fornito il codice oppure [contact@toolavio.com](mailto:contact@toolavio.com).

Le autorizzazioni precedenti non ancora scadute restano valide fino alla data registrata. Gli indirizzi scaduti o in attesa non ricevono accesso automatico. Le nuove autorizzazioni dell’operatore non hanno una scadenza separata di verifica del dominio, ma l’operatore può impostare una scadenza facoltativa dell’installazione.

Puoi usare **Prova senza dominio** aprendo l’area TAE online collegata sopra. Offre i cinque strumenti PDF già disponibili su Toolavio, senza creare un’installazione o autorizzare l’incorporamento su un altro sito.

L’operatore può usare **Prepara email** per consegnare istruzioni e snippet pubblico completo. È una bozza controllata e inviata manualmente dalla sua app email; per messaggi lunghi è disponibile la copia. Toolavio non invia automaticamente il messaggio e non chiede di inserirvi credenziali amministrative.

## Inserisci il codice generato

Posiziona contenitore e script dove vuoi mostrare gli strumenti. Usa il codice fornito per la tua installazione. Il segnaposto seguente non è un identificativo attivo:

```html
<div id="toolavio-action"></div>
<script
  src="https://toolavio.com/tae/embed.js"
  data-container="toolavio-action"
  data-site-id="REPLACE_WITH_SITE_ID_FROM_OPERATOR"
  data-lang="it"
  data-tool="merge-pdf"
  async>
</script>
```

- `data-container` indica il contenitore esistente. Assegna un ID distinto a ogni istanza.
- `data-site-id` è l'**identificativo pubblico** dell'installazione, non una password. Non autorizza altre origini.
- `data-lang` supporta `en`, `it` e `de`; la lingua predefinita è l'inglese.
- `data-tool` è facoltativo. Seleziona uno strumento abilitato della tabella; non abilita quelli esclusi.

Servi la pagina tramite HTTPS, non come `file:` o anteprima di una chat. Prima di elaborare file il codice richiede un'installazione autorizzata. Non modificare il loader pubblico per aggirare un rifiuto di accesso.

Se il sito usa Content Security Policy, consenti l'origine Toolavio per script e iframe all'interno della politica esistente. Non sostituirla con una politica senza restrizioni. CMS, sistemi di consenso e page builder possono richiedere configurazioni aggiuntive. Non viene promessa compatibilità universale con WordPress o Shopify.

## Usa l'area incorporata

Scegli strumento → seleziona i PDF → imposta pagine o rotazione → esegui → controlla → scarica.

Passando tra operazioni compatibili puoi riutilizzare i file selezionati. Conserva gli originali e controlla le esportazioni importanti. Quando l'interfaccia lo offre, Annulla interrompe un lavoro attivo; i file già scaricati restano sotto il tuo controllo.

## File, richieste e limiti

Contenuti PDF, nomi dei file e risultati sono elaborati localmente: l'operazione PDF e i messaggi del loader verso la pagina ospitante non li inviano a Toolavio. Il browser richiede invece script, librerie, iframe e autorizzazioni dell'installazione. TAE richiede quindi una connessione ed è separato dai pacchetti offline della piattaforma principale. Restano applicabili anche servizi e informativa del sito ospitante.

Limiti: **10 file, 64 MiB complessivi e 300 pagine**. File corrotti e documenti con cifratura, moduli interattivi o permessi di firma rilevati possono essere rifiutati. Il rilevamento non equivale alla verifica crittografica universale delle firme. Non è garantita la conservazione di segnalibri, allegati, annotazioni, metadati, firme e ogni struttura PDF speciale. I controlli tecnici non sostituiscono la verifica del contenuto e dell'aspetto.

## Se gli strumenti non si aprono

1. Controlla che la pagina usi l'esatta origine HTTPS autorizzata e l'identificativo generato.
2. Chiedi all'operatore se l'installazione è attiva e lo strumento abilitato.
3. Verifica connessione e politica per script e iframe, poi riprova l'inizializzazione.
4. Se un PDF viene rifiutato, leggi il motivo e prova un piccolo PDF inventato prima di inviare una segnalazione.

Sospensioni e modifiche degli strumenti hanno effetto ai successivi controlli di accesso. L’operatore può anche usare **Elimina sito**, confermando installazione e indirizzi. Vengono rimossi definitivamente configurazione e origini autorizzate, conservando cliente e registro attività; il vecchio codice viene rifiutato ai successivi controlli. Annulla non modifica nulla. Queste azioni non cancellano file già scaricati. L'autorizzazione del dominio non è DRM e l'identificativo pubblico non è un segreto.

Il loader verifica origine del messaggio, finestra iframe e canale dell'istanza per gli eventi di disponibilità e dimensionamento. Non espone contenuti PDF tramite quel protocollo. Se l'applicazione rimuove dinamicamente un embed, invia `tae:destroy` al contenitore prima di rimuoverlo per liberare i listener del loader.

## Ambito e assistenza

La guida descrive i cinque strumenti pubblicati. Non certifica ogni PDF, browser, dispositivo fisico o CMS del cliente. Un'operazione autonoma riuscita non dimostra che un sito specifico sia configurato correttamente: verifica separatamente quell'integrazione con documenti inventati.

Leggi le [informazioni privacy](https://toolavio.com/it/privacy.html) e gli [aggiornamenti ufficiali](https://toolavio.com/it/updates.html). Per domande riservate sull'installazione contatta l'operatore o [contact@toolavio.com](mailto:contact@toolavio.com). Non pubblicare credenziali, documenti dei clienti o archivi software riservati. Il loader pubblico non attribuisce diritti sui motori privati Toolavio.
