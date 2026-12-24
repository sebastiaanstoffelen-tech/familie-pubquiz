// Per rij staan de vraag, A t/m D en de letter van het juiste antwoord.
const rondes = ['Algemene kennis', 'Muziek & Film', 'Nederland & Noord-Brabant'];
const vragen = [
  ['Welke planeet staat bekend als de rode planeet?', 'Venus', 'Mars', 'Jupiter', 'Mercurius', 'B'],
  ['Wat is het grootste dier dat nu op aarde leeft?', 'Afrikaanse olifant', 'Walvishaai', 'Giraffe', 'Blauwe vinvis', 'D'],
  ['Je maakt guacamole. Welke vrucht prak je als basis?', 'Avocado', 'Mango', 'Limoen', 'Tomaat', 'A'],
  ['Hoeveel ogen staan er in totaal op een gewone dobbelsteen?', '18', '20', '21', '24', 'C'],
  ['In welke stad kun je de Mona Lisa in het Louvre bewonderen?', 'Rome', 'Parijs', 'Madrid', 'Wenen', 'B'],
  ['Welk schaakstuk springt in een L-vorm over andere stukken heen?', 'Het paard', 'De loper', 'De toren', 'De dame', 'A'],
  ['Welke kleur krijg je als je rood en groen licht in gelijke sterkte mengt op een zwart scherm?', 'Paars', 'Bruin', 'Blauw', 'Geel', 'D'],
  ['Welk land heeft een esdoornblad op zijn vlag?', 'Japan', 'Zwitserland', 'Canada', 'Australië', 'C'],
  ['Hoe heet de angst voor spinnen?', 'Claustrofobie', 'Arachnofobie', 'Hoogtevrees', 'Agorafobie', 'B'],
  ['Je haalt tijdens een hardloopwedstrijd de nummer twee in. Op welke plek lig je dan?', 'Eerste', 'Derde', 'Tweede', 'Vierde', 'C'],

  ['Welke band maakte de hit Bohemian Rhapsody?', 'Queen', 'ABBA', 'The Beatles', 'The Rolling Stones', 'A'],
  ['Hoe heet de cowboy in de films van Toy Story?', 'Buzz', 'Rex', 'Andy', 'Woody', 'D'],
  ['Wie zong de hit Het is een nacht… (Levensecht)?', 'André Hazes', 'Marco Borsato', 'Guus Meeuwis', 'René Froger', 'C'],
  ['Met welke auto reizen Marty en Doc door de tijd in Back to the Future?', 'Een Ferrari', 'Een DeLorean', 'Een Porsche', 'Een Mustang', 'B'],
  ['Uit welk land komt de popgroep ABBA?', 'Noorwegen', 'Denemarken', 'Finland', 'Zweden', 'D'],
  ['Wie speelde Jack naast Kate Winslet in Titanic?', 'Leonardo DiCaprio', 'Brad Pitt', 'Tom Cruise', 'Matt Damon', 'A'],
  ['Bij welke hit hoort het beroemde dansje met de armen in de vorm van vier letters?', 'Macarena', 'Y.M.C.A.', 'Gangnam Style', 'The Twist', 'B'],
  ['Welke film gaat over een arts die met dieren kan praten?', 'Minoes', 'Kruimeltje', 'Ja zuster, nee zuster', 'Dokter Dolittle', 'D'],
  ['Welke zangeres bracht het album 21 uit, met daarop Rolling in the Deep?', 'Beyoncé', 'Rihanna', 'Adele', 'Lady Gaga', 'C'],
  ['In welke film hoor je het lied Hakuna Matata?', 'The Lion King', 'Aladdin', 'Frozen', 'Tarzan', 'A'],

  ['Wat is de hoofdstad van Noord-Brabant?', 'Breda', 'Eindhoven', 'Tilburg', '’s-Hertogenbosch', 'D'],
  ['Welke stad heet tijdens carnaval Lampegat?', 'Helmond', 'Eindhoven', 'Breda', 'Oss', 'B'],
  ['Hoe heet de zee die door de aanleg van de Afsluitdijk het IJsselmeer werd?', 'Zuiderzee', 'Waddenzee', 'Noordzee', 'Oostzee', 'A'],
  ['In welke Brabantse plaats ligt de Efteling?', 'Waalwijk', 'Oisterwijk', 'Kaatsheuvel', 'Vught', 'C'],
  ['Wat zit er traditioneel in een Bossche bol onder de laag chocolade?', 'Banketbakkersroom', 'Slagroom', 'Amandelspijs', 'Kersenjam', 'B'],
  ['Welke schilder werd geboren in het Brabantse Zundert?', 'Rembrandt van Rijn', 'Piet Mondriaan', 'Johannes Vermeer', 'Vincent van Gogh', 'D'],
  ['Welke Nederlandse provincie is als laatste ontstaan?', 'Flevoland', 'Zeeland', 'Drenthe', 'Limburg', 'A'],
  ['Welke rivier stroomt langs de Brabantse vestingstad Grave?', 'De Waal', 'De Rijn', 'De Maas', 'De Dommel', 'C'],
  ['Welk bedrijf begon in 1891 in Eindhoven met het maken van gloeilampen?', 'DAF', 'Philips', 'ASML', 'Vanderlande', 'B'],
  ['In welke stad begint én eindigt de Friese Elfstedentocht op de schaats?', 'Sneek', 'Dokkum', 'Harlingen', 'Leeuwarden', 'D']
];
