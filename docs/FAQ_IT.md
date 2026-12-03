# Domande frequenti

[English — principale](FAQ.md) · **Italiano** · [Deutsch](FAQ_DE.md)

[Panoramica](../README.it.md) · [Guida rapida](QUICK_START_IT.md) · [Supporto](../SUPPORT.it.md)

## Dove trovo Recenti e Preferiti?

Quando la sezione personale è visibile nella homepage, puoi scegliere sia **Recenti** sia **Preferiti**, anche se uno dei due elenchi è vuoto. I recenti dipendono dall’attivazione della cronologia.

Per salvare il primo preferito, apri uno strumento e scegli **☆ Aggiungi ai preferiti** nella sua area di lavoro. Torna nella homepage e scegli **Preferiti**. Il preferito è un collegamento allo strumento: non salva il file o il risultato.

## Che cosa aprono le categorie nella homepage?

Ciascuna delle 12 schede apre direttamente la propria categoria. Scegli un’azione rapida per un’attività comune, cerca un’operazione precisa oppure seleziona un file per trovare strumenti compatibili. [Vedi categorie e primi passi](QUICK_START_IT.md).

## Come aggiorno una pagina già aperta?

Conserva gli originali e scarica prima i risultati importanti. Quando sei pronto, usa il comando di aggiornamento del sito e ricarica una vecchia pagina se necessario. Toolavio 11.0.0 conserva i pacchetti offline scaricati, ma quelli preparati per un'app precedente restano memorizzati come non aggiornati e non sono pronti per la nuova app finché non li aggiorni esplicitamente online. Se il download viene annullato o fallisce, resta la copia precedente. Lo spazio del browser conserva i propri limiti e non è un backup.

Per esempio, se il formattatore JSON segnala un JSON non valido, correggi il testo ed esegui di nuovo: input e impostazione dell’indentazione restano disponibili. Scarica il lavoro importante prima di aggiornare la pagina. Un errore di validazione non è un risultato riuscito.

## Un esempio documentato verifica il mio risultato?

No. I 203 esempi controllati confrontano input specifici con i relativi risultati attesi. Le 354 equazioni delle unità descrivono le conversioni configurate, non una calibrazione indipendente. Leggi i controlli effettivi e verifica il tuo output: la scheda tecnica e un esempio non certificano la tua operazione.

## Che cos'è Toolavio?

Una raccolta di strumenti digitali utilizzabili dal browser per documenti, immagini, testo, dati, calcoli e altre attività quotidiane. Il catalogo riunisce più operazioni nella stessa interfaccia. Non significa che sostituisca ogni applicazione professionale specializzata.

## Questo è il codice sorgente dell'applicazione?

No. Il repository contiene presentazione pubblica, guide, roadmap e moduli per le segnalazioni. Non distribuisce sorgenti applicativi, motori di elaborazione, pacchetti di deploy o documentazione tecnica interna di Toolavio. Scaricare o clonare questo repository non installa Toolavio.

## 1.000 operazioni equivalgono a 1.000 applicazioni indipendenti?

No. Toolavio utilizza componenti di elaborazione condivisi per più operazioni configurate. La domanda utile è se uno specifico strumento accetta il tuo input e produce il risultato desiderato. Leggi formati e limiti prima di elaborare dati importanti.

## I miei file vengono caricati sul server?

Gli strumenti che supportano l'elaborazione locale trattano gli input nel browser, anziché inviarne i contenuti a Toolavio per quell'operazione. Il sito utilizza comunque connessioni di rete per pagine, risorse e servizi come l'accesso all'account. Elaborazione locale non significa assenza assoluta di attività di rete. Consulta il singolo strumento e la [pagina Privacy ufficiale](https://toolavio.com/it/privacy.html).

## Lo spazio locale conserva i miei file per sempre?

No. Progetti e risultati salvati esplicitamente in locale dipendono dallo spazio del browser corrente. Scadenza, navigazione privata, limiti di archiviazione o cancellazione dei dati del sito possono rimuoverli. Lo spazio locale non è sincronizzazione cloud né backup garantito. Conserva gli originali e scarica i risultati che vuoi mantenere.

## Serve un account?

Molti strumenti pubblici sono disponibili senza accesso. Le funzioni legate all'account e a Pro hanno requisiti propri. Verifica disponibilità e condizioni commerciali sul sito aggiornato: questo repository non duplica prezzi o regole di accesso.

## Posso usare Toolavio sul telefono o installarlo?

Toolavio è progettato per browser desktop e mobili. Installazione della web app e condivisione dei file dipendono da browser e sistema operativo. Segui le istruzioni della [pagina Offline](https://toolavio.com/it/offline/). Questo repository non distribuisce installer di app native e non dichiara supporto universale delle piattaforme.

## Funziona tutto offline?

No. Prepara online i pacchetti supportati e verifica gli strumenti che vuoi usare. In Toolavio 11.0.0 i pacchetti precedenti restano memorizzati, ma devono essere aggiornati esplicitamente prima dell'uso con la nuova app; soltanto un download completo e verificato sostituisce la copia precedente. Le risorse più grandi possono richiedere un download separato. I servizi account e le operazioni dipendenti dalla rete restano separati dagli strumenti locali.

## Cosa dimostra un controllo del risultato superato?

Soltanto le verifiche effettivamente eseguite, per esempio la sintassi JSON valida o un formato immagine leggibile. Non certifica universalmente significato, fedeltà visiva, accuratezza OCR, validità legale o idoneità per decisioni professionali. Controlla personalmente i risultati importanti.

## Posso combinare strumenti e condividere la procedura?

[Flow](https://toolavio.com/it/flow/) collega operazioni compatibili. Un flusso condiviso è una configurazione riutilizzabile: i destinatari forniscono i propri input. Condividere il collegamento pubblico di uno strumento è diverso dal condividere esplicitamente un file generato.

## Toolavio Core e Toolavio Action Engine sono installabili?

Toolavio Core resta un progetto di sviluppo separato; qui non è offerto un pacchetto Core installabile. TAE è un’integrazione ospitata, non un’applicazione da installare sul tuo server.

**TAE 0.4.2 Build 1 / Toolavio 11.0.0 Build 2:** Free5 incorpora i cinque strumenti PDF originali in qualsiasi sito HTTPS senza account o autorizzazione del dominio. Widget e amministrazione supportano 17 lingue. I siti registrati conservano l'autorizzazione dell'esatta origine e l'attivazione; il catalogo conta 998 voci compatibili, inclusi i cinque predefiniti. Gli altri compatibili vanno scelti e salvati esplicitamente per ciascun sito. La compatibilità a catalogo non certifica ogni input o browser. Fotocamera e OCR del testo fotografato sono esclusi. La [pagina Aggiornamenti TAE](https://toolavio.com/tae/updates.html?lang=it&return_lang=it) mostra versioni dei componenti e stato di pubblicazione confermato. Il controllo versione nel footer riguarda soltanto i cinque strumenti PDF Free.

Free usa `/tae/free/embed.js`; Premium usa `/tae/premium/embed.js` con le autorizzazioni esistenti per sito registrato. Il catalogo degli strumenti abilitati offre ricerca, categorie e pagine sostitutive di al massimo 12 strumenti. I codici esistenti `/tae/embed.js` restano compatibili; fatturazione e controlli di autorizzazione non cambiano.

Parti da **copia il codice generato → incollalo in un’area HTML supportata → pubblica la pagina HTTPS**. Non serve installare applicazione o database sul sito cliente. La [guida d’integrazione](../tae/README.it.md) spiega le due modalità, i limiti e le richieste di rete. Motori e codice amministrativo restano privati.

## Dove segnalo un problema?

Usa i [moduli pubblici](https://github.com/Toolavio/Toolavio/issues/new/choose) per problemi riproducibili e suggerimenti privi di dati riservati. Per questioni dell'account contatta il [supporto](../SUPPORT.it.md). Le possibili vulnerabilità vanno segnalate in privato seguendo [SECURITY.it.md](../SECURITY.it.md), non in una issue pubblica.

## Dove trovo le note di rilascio aggiornate?

Sulla [pagina Aggiornamenti ufficiale](https://toolavio.com/it/updates.html). Il sito è il riferimento della cronologia del prodotto; i commit di questo repository descrivono modifiche alla documentazione pubblica, non release del software.
