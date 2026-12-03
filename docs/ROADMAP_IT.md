# Roadmap pubblica

[English — principale](ROADMAP.md) · **Italiano** · [Deutsch](ROADMAP_DE.md)

[Panoramica](../README.it.md) · [Prova Toolavio](https://toolavio.com/it/) · [Casi d'uso](CASI_USO_IT.md) · [Aggiornamenti ufficiali](https://toolavio.com/it/updates.html)

Questa pagina spiega la direzione di Toolavio. Non è un impegno di rilascio, un calendario di consegna o un elenco di funzioni tutte scaricabili da questo repository.

## Disponibile attraverso il sito

La piattaforma offre un catalogo utilizzabile dal browser, ricerca, trasferimento dei file nei percorsi compatibili, Flow, controlli tecnici sui risultati, funzioni di lavoro locale, preferiti e pacchetti offline selezionati. Strumento, formato di input, browser e accesso alle funzioni determinano ciò che è disponibile in uno specifico percorso.

La homepage mostra 12 categorie distinte e schede che aprono direttamente gli strumenti. Recenti e Preferiti restano disponibili quando la sezione personale è visibile; la vista vuota dei preferiti spiega come salvare uno strumento dalla sua area di lavoro. [Segui i primi passi](QUICK_START_IT.md).

Questo elenco riassume capacità del prodotto, non certifica ogni input, browser o strumento. Il sito aggiornato e le sue note di rilascio rimangono il riferimento per le modifiche pubblicate.

## Priorità attuali del prodotto

**Semplificare le attività comuni.** Rendere l'operazione subito accessibile, ridurre le selezioni ripetute dei file e utilizzare etichette comprensibili. I workflow avanzati devono restare facoltativi.

**Aumentare la fiducia nei risultati.** Ampliare i controlli indipendenti, descrivere le trasformazioni distruttive o con perdita di informazioni e rendere chiari gli errori. Un file strutturalmente valido non dimostra che il documento sia corretto.

**Migliorare utilizzo mobile e accessibilità.** Perfezionare layout piccoli, controlli touch, navigazione da tastiera, feedback di caricamento e percorsi di download.

**Migliorare la qualità linguistica.** Mantenere coerente l'esperienza multilingua e perfezionare testi, istruzioni e limiti specifici dei formati.

## Toolavio Core — moduli autonomi previsti

L'obiettivo è estrarre componenti di elaborazione esistenti e idonei dall'interfaccia del sito, rendendoli verificabili e riutilizzabili autonomamente. Il primo ambito previsto è l'elaborazione CSV, TSV e JSON.

Prima di descriverlo come disponibile, un modulo autonomo deve avere contratti di input/output chiari, limiti documentati e test indipendenti. Qui non viene offerto un pacchetto sorgente Core né un'installazione pubblica tramite gestore di pacchetti.

## Toolavio Action Engine — integrazione attuale

**TAE 0.4.2 Build 1 / Toolavio 11.0.0 Build 2:** Free5 incorpora i cinque strumenti PDF originali in qualsiasi sito HTTPS senza account o autorizzazione del dominio. Widget e amministrazione supportano 17 lingue. I siti registrati conservano l'autorizzazione dell'esatta origine e l'attivazione; il catalogo conta 998 voci compatibili, inclusi i cinque predefiniti. Gli altri compatibili vanno scelti e salvati esplicitamente per ciascun sito. La compatibilità a catalogo non certifica ogni input o browser. Fotocamera e OCR del testo fotografato sono esclusi. La [pagina Aggiornamenti TAE](https://toolavio.com/tae/updates.html?lang=it&return_lang=it) mostra versioni dei componenti e stato di pubblicazione confermato. Il controllo versione nel footer riguarda soltanto i cinque strumenti PDF Free.

Free usa `/tae/free/embed.js`; Premium usa `/tae/premium/embed.js` con le autorizzazioni esistenti per sito registrato. Il catalogo degli strumenti abilitati offre ricerca, categorie e pagine sostitutive di al massimo 12 strumenti. I codici esistenti `/tae/embed.js` restano compatibili; fatturazione e controlli di autorizzazione non cambiano.

Parti da **copia il codice generato → incollalo in un’area HTML supportata → pubblica la pagina HTTPS**. Non serve installare applicazione o database sul sito cliente. La [guida d’integrazione](../tae/README.it.md) spiega le due modalità, i limiti e le richieste di rete. Motori e codice amministrativo restano privati.

## Cosa considereremo un progresso?

Vogliamo descrivere i progressi attraverso risultati utilizzabili, non tramite quantità di strumenti o nuovi nomi. I seguenti sono obiettivi di accettazione, non risultati già raggiunti sull'intero prodotto.

| Ambito | Risultato che vogliamo dimostrare |
| --- | --- |
| Primo utilizzo | Una persona identifica lo strumento pertinente e completa un'attività supportata senza imparare tutta la piattaforma. |
| Continuità dei file | I passaggi compatibili riutilizzano input o risultato intermedio senza download e selezioni inutili. |
| Qualità degli output | Risultati rappresentativi sono confrontati con contenuti attesi, rendendo esplicite trasformazioni e limitazioni. |
| Uso mobile | Azione principale, impostazioni, feedback e risultato rimangono utilizzabili nei layout piccoli verificati. |
| Attività ripetute | Un preset supportato può essere salvato, riaperto, compreso e utilizzato con un altro input. |
| Condivisione | Un destinatario ricostruisce una procedura supportata con i propri file, senza ricevere input privati del mittente. |
| Estrazione Core | Un modulo selezionato funziona fuori dal sito con dipendenze documentate e test riproducibili. |
| Integrazione TAE | Una pagina esterna autorizzata incorpora ed esegue un'operazione supportata senza conflitti con il sito ospitante. |

La tabella non implica percentuali fisse, date di consegna o certificazioni.

## Sequenza di sviluppo

La direzione è migliorare il prodotto e l'integrazione online, valutando separatamente un piccolo modulo dati riutilizzabile. Prima di creare copie delle stesse operazioni mantenute indipendentemente occorre dimostrare che il riutilizzo sia praticabile.

Estrarre con successo CSV/JSON non renderebbe automaticamente portabile ogni motore PDF, immagini o multimedia. Allo stesso modo, un embed riuscito su una pagina di prova non dimostrerebbe compatibilità con ogni CMS.

**Core resta un progetto di sviluppo. TAE è l’integrazione ospitata descritta sopra.** Il repository distribuisce loader e guide, non motori o applicazione privati.

## Presentazione pubblica, implementazione riservata

Software e materiali interni di sviluppo restano riservati. Questo repository serve per spiegazioni, guide e feedback sicuro, non per distribuire il Core o i sorgenti del sito.

## Aiutaci a dare priorità al lavoro utile

[Suggerisci un miglioramento](https://github.com/Toolavio/Toolavio/issues/new?template=feature_request.yml) descrivendo un'attività reale, la difficoltà incontrata e il risultato necessario. Una richiesta non implica accettazione o un rilascio pianificato.

Il feedback utile spiega dove il percorso diventa poco chiaro: scelta dello strumento, input, opzioni, interpretazione del risultato o salvataggio. Usa esempi inventati. Dettagli dell'account e problemi di sicurezza appartengono ai canali privati indicati in [Supporto](../SUPPORT.it.md) e [Sicurezza](../SECURITY.it.md).

Leggi i [Casi d'uso pratici](CASI_USO_IT.md) per gli attuali percorsi documentati. La cronologia reale del prodotto rimane sul sito ufficiale, senza essere duplicata qui.
