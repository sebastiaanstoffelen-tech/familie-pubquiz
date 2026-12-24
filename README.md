# Familie Pubquiz

Open index.html om direct op één scherm te spelen. Vul één tot acht namen in. Lege velden tellen niet mee. De timer kun je bij de start uitzetten.

## Online zetten

1. Maak via https://github.com/new een persoonlijke repository aan, bijvoorbeeld familie-pubquiz.
2. Upload de uitgepakte bestanden via **uploading an existing file** of **Add file → Upload files**. Zorg dat index.html rechtstreeks in de hoofdmap staat. Bevestig met **Commit changes**.
3. Meld je met GitHub aan op https://vercel.com/new en importeer de repository met het gratis Hobby-abonnement voor persoonlijk gebruik.
4. Kies zo nodig **Other** als framework. Laat de standaardinstellingen staan. Klik op **Deploy** en open de productie-URL die eindigt op .vercel.app.

## Samen spelen

Kies **Eigen telefoons**, vul je naam in en klik op **Kamer maken**. Kopieer de uitnodigingslink uit de wachtkamer en deel die met je familie. Wacht tot alle namen zichtbaar zijn en klik op **Start Quiz**. De spelleider doet mee en klikt na elke uitslag door.

De kamer en scores bestaan alleen zolang de spelleider de pagina openhoudt. Ververs deze niet en voorkom dat het scherm vergrendelt. Gebruik bij voorkeur een laptop voor de spelleider. Een gast kan vanuit hetzelfde tabblad opnieuw verbinden. Deel de link alleen met medespelers.

Voor eigen telefoons is internet nodig. PeerJS Cloud brengt de browsers met elkaar in contact. Sommige netwerken blokkeren directe WebRTC-verbindingen. Probeer dan dezelfde gewone wifi zonder gastisolatie of speel samen op één scherm.

## Inhoud aanpassen

In vragen.js staat per regel één vraag met vier opties en de juiste letter. Houd de volgorde van drie blokken van tien vragen aan. Na een wijziging in GitHub publiceert Vercel de nieuwe versie automatisch.

Dit statische project gebruikt PeerJS 1.5.5 (MIT) en Fraunces 900 (SIL Open Font License). De licenties staan bij de bestanden. Er zijn geen installatiecommando’s, API-sleutels of database nodig.
