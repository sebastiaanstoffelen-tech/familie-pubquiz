// Per rij staan de vraag, A t/m D, de juiste letter en de toelichting voor na de vraag.
const rondes = ['Algemene kennis', 'Muziek & film', 'Nederland & Noord-Brabant', 'Wereld & geschiedenis', 'Breinbrekers'];
const vragenPerRonde = 10;
const vragen = [
  // 1. Algemene kennis
  ['Wat is het scheikundige symbool voor wolfraam?', 'Wo', 'Wf', 'W', 'Tu', 'C', 'Wolfraam heeft één letter als symbool. In het Engels heet dit metaal tungsten.'],
  ['Je ziet in een recept dat je een roux moet maken. Welke twee ingrediënten gebruik je voor een klassieke witte roux?', 'Boter en bloem', 'Melk en maïzena', 'Room en eidooier', 'Boter en melk', 'A', 'Je gaart de bloem kort in de boter. Voeg je daarna melk toe, dan kun je er bechamelsaus van maken.'],
  ['Wie schreef onder het pseudoniem George Orwell de romans 1984 en Animal Farm?', 'Aldous Huxley', 'Herbert George Wells', 'Graham Greene', 'Eric Arthur Blair', 'D', 'Eric Arthur Blair koos de schrijversnaam George Orwell. Aldous Huxley schreef Brave New World.'],
  ['Welke planeet heeft meer tijd nodig voor één draai om haar as dan voor een rondje om de zon?', 'Mercurius', 'Venus', 'Mars', 'Neptunus', 'B', 'Venus draait in ongeveer 243 aardse dagen om haar as en in 225 dagen om de zon.'],
  ['Wat meet je met een hygrometer?', 'Luchtdruk', 'Luchtvochtigheid', 'Windsnelheid', 'Luchtdichtheid', 'B', 'De hygrometer meet de vochtigheid. Voor luchtdruk gebruik je een barometer.'],
  ['Bij welke sport hoort de term flèche als naam voor een snelle aanval waarbij je de tegenstander voorbij kunt lopen?', 'Judo', 'Hockey', 'Badminton', 'Schermen', 'D', 'Flèche is Frans voor pijl. De schermer schiet naar voren en kruist daarbij de benen.'],
  ['Welke van deze noten of pitten hoort in een klassieke pesto alla genovese?', 'Pijnboompit', 'Walnoot', 'Hazelnoot', 'Amandel', 'A', 'Pijnboompitten gaan samen met onder meer basilicum, knoflook, kaas en olijfolie de vijzel in.'],
  ['Hoe heet de stijlfiguur in de uitdrukking “oorverdovende stilte”?', 'Eufemisme', 'Pleonasme', 'Oxymoron', 'Alliteratie', 'C', 'Een oxymoron verbindt twee begrippen die elkaar op het eerste gezicht tegenspreken.'],
  ['Welk van deze dieren is genetisch het nauwst verwant aan de walvis?', 'Zeehond', 'Haai', 'Zeekoe', 'Nijlpaard', 'D', 'Nijlpaarden zijn de naaste nog levende verwanten van de walvisachtigen buiten die groep zelf.'],
  ['Welk Romeins getal staat voor 944?', 'CMXLIV', 'CMLXIV', 'CMXIV', 'DCCCCXLVI', 'A', 'CM is 900, XL is 40 en IV is 4. De volgorde van de letters bepaalt of je optelt of aftrekt.'],

  // 2. Muziek & film
  ['Op welk Beatles-album verscheen Eleanor Rigby in 1966?', 'Rubber Soul', 'Revolver', 'Abbey Road', 'Help!', 'B', 'Het nummer verscheen ook op een single met Yellow Submarine. Je hoort een dubbel strijkkwartet.'],
  ['Welke acteur won een Oscar voor de rol van de jonge Vito Corleone in The Godfather Part II?', 'Al Pacino', 'Marlon Brando', 'Robert Duvall', 'Robert De Niro', 'D', 'De Niro speelde de jonge Vito in de terugblikken. Brando speelde de oudere Vito in de eerste film.'],
  ['In welke stad won Teach-In in 1975 het Eurovisiesongfestival met Ding-a-dong?', 'Stockholm', 'Londen', 'Dublin', 'Den Haag', 'A', 'Na de Nederlandse overwinning in Stockholm mocht Den Haag het festival in 1976 organiseren.'],
  ['Welke regisseur maakte zowel de thriller Se7en als de film The Social Network?', 'Christopher Nolan', 'Martin Scorsese', 'David Fincher', 'Danny Boyle', 'C', 'Fincher regisseerde ook Fight Club en Gone Girl.'],
  ['Welke band bracht in 1977 het album Rumours uit, met daarop Dreams en The Chain?', 'Eagles', 'Supertramp', 'Fleetwood Mac', 'Dire Straits', 'C', 'Ook Go Your Own Way staat op Rumours. Stevie Nicks zingt de lead op Dreams.'],
  ['Welke film won in 2020 als eerste grotendeels niet-Engelstalige film de Oscar voor beste film?', 'Parasite', 'Roma', 'Amélie', 'La vita è bella', 'A', 'De Zuid-Koreaanse film van Bong Joon-ho won die avond vier Oscars.'],
  ['Op welk Queen-album staat Somebody to Love?', 'Jazz', 'News of the World', 'A Night at the Opera', 'A Day at the Races', 'D', 'Somebody to Love was de eerste single van A Day at the Races. Bohemian Rhapsody staat op A Night at the Opera.'],
  ['Wie componeerde de filmmuziek van zowel The Lion King uit 1994 als Inception?', 'John Williams', 'Hans Zimmer', 'Danny Elfman', 'Howard Shore', 'B', 'Zimmer schreef de instrumentale filmmuziek. Elton John en Tim Rice maakten de liedjes voor The Lion King.'],
  ['Welke Nederlandse band scoorde internationaal met de hit Venus uit 1969?', 'Shocking Blue', 'Earth & Fire', 'Golden Earring', 'Focus', 'A', 'Mariska Veres zong de oorspronkelijke hit. Bananarama maakte er in de jaren tachtig opnieuw een hit van.'],
  ['In welke film heet het hotel waar de familie Torrance de winter doorbrengt het Overlook Hotel?', 'Psycho', 'Misery', 'The Shining', 'The Sixth Sense', 'C', 'Jack Torrance gaat er werken als winterbeheerder. In Psycho draait het om het Bates Motel.'],

  // 3. Nederland & Noord-Brabant
  ['In welke Brabantse plaats schilderde Vincent van Gogh in 1885 De aardappeleters?', 'Zundert', 'Etten', 'Tilburg', 'Nuenen', 'D', 'Van Gogh werd geboren in Zundert en schilderde dit boerengezin in Nuenen.'],
  ['Met welke list heroverden de troepen van prins Maurits in 1590 het kasteel van Breda?', 'Een vermomde trouwstoet', 'Soldaten in een turfschip', 'Een tunnel onder de gracht', 'Valse overgavebrieven', 'B', 'De soldaten zaten verborgen onder de lading turf. Het schip kon zo het kasteel binnenvaren.'],
  ['Welke Nederlandse stormvloedkering heeft 62 beweegbare schuiven tussen 65 pijlers?', 'Oosterscheldekering', 'Maeslantkering', 'Haringvlietsluizen', 'Hollandsche IJsselkering', 'A', 'De schuiven staan meestal open. Zo blijven eb en vloed in de Oosterschelde behouden.'],
  ['Welke Brabantse stad heet tijdens carnaval Krabbegat?', 'Roosendaal', 'Breda', 'Bergen op Zoom', 'Helmond', 'C', 'In Bergen op Zoom vieren ze Vastenavend. De inwoners heten dan Krabben.'],
  ['Wie schilderde Het puttertje, dat in het Mauritshuis hangt?', 'Johannes Vermeer', 'Frans Hals', 'Pieter de Hooch', 'Carel Fabritius', 'D', 'Fabritius schilderde het vogeltje in 1654. Een puttertje is een distelvink.'],
  ['Welke twee rivieren komen bij het centrum van Den Bosch samen en stromen verder als de Dieze?', 'Aa en Dommel', 'Mark en Aa', 'Dommel en Donge', 'Mark en Dintel', 'A', 'De Aa en de Dommel komen bij de Citadel samen. De Dieze loopt vervolgens richting de Maas.'],
  ['In welke provincie ligt het voormalige eiland Schokland tegenwoordig?', 'Overijssel', 'Friesland', 'Flevoland', 'Noord-Holland', 'C', 'Door de drooglegging van de Noordoostpolder kwam Schokland op het droge te liggen.'],
  ['Welke architect werkte aan de ontwerpen van zowel het Rijksmuseum als Amsterdam Centraal?', 'Hendrik Berlage', 'Pierre Cuypers', 'Willem Dudok', 'Gerrit Rietveld', 'B', 'Cuypers ontwierp het Rijksmuseum en werkte met A.L. van Gendt aan het stationsgebouw.'],
  ['Waar stond de A van het Eindhovense DAF voor voordat het bedrijf auto’s ging produceren?', 'Aandrijving', 'Aanhangwagen', 'Assemblage', 'Achteras', 'B', 'De A stond aanvankelijk voor Aanhangwagen. Later werd dat Automobiel.'],
  ['In welk jaar sloten verschillende gewesten de Unie van Utrecht tegen het Spaanse gezag?', '1568', '1581', '1648', '1579', 'D', 'De Unie van Utrecht kwam in 1579 tot stand. Het Plakkaat van Verlatinghe volgde in 1581.'],

  // 4. Wereld & geschiedenis
  ['Welk van deze landen heeft geen kust aan de Kaspische Zee?', 'Azerbeidzjan', 'Turkmenistan', 'Oezbekistan', 'Kazachstan', 'C', 'Ook Rusland en Iran grenzen aan de Kaspische Zee. Oezbekistan grenst wel aan het Aralmeer.'],
  ['Welke stad was vóór Brasília de hoofdstad van Brazilië?', 'Rio de Janeiro', 'São Paulo', 'Salvador', 'Recife', 'A', 'In 1960 verhuisde de hoofdstad van Rio naar het speciaal daarvoor gebouwde Brasília.'],
  ['Welke gebeurtenis vond het eerst plaats?', 'De val van de Berlijnse Muur', 'De kernramp in Tsjernobyl', 'De vrijlating van Nelson Mandela', 'De ontbinding van de Sovjet-Unie', 'B', 'Tsjernobyl was in 1986. De andere gebeurtenissen volgden in 1989, 1990 en 1991.'],
  ['Welke zeestraat scheidt het Aziatische en Europese deel van Istanbul?', 'Straat van Hormuz', 'Straat van Gibraltar', 'Dardanellen', 'Bosporus', 'D', 'De Bosporus verbindt de Zwarte Zee met de Zee van Marmara. De Dardanellen liggen verder naar het zuidwesten.'],
  ['Welke beschaving bouwde de stad Machu Picchu hoog in de Andes?', 'Maya’s', 'Azteken', 'Inca’s', 'Olmeken', 'C', 'De Inca’s bouwden Machu Picchu in de vijftiende eeuw in het huidige Peru.'],
  ['In welk huidig land werd Napoleon in 1815 bij Waterloo verslagen?', 'Frankrijk', 'België', 'Nederland', 'Luxemburg', 'B', 'Waterloo ligt ten zuiden van Brussel. In 1815 maakte het gebied deel uit van het Verenigd Koninkrijk der Nederlanden.'],
  ['Welke van deze vier hoofdsteden ligt het verst naar het noorden?', 'Oslo', 'Helsinki', 'Stockholm', 'Reykjavík', 'D', 'Reykjavík ligt rond 64 graden noorderbreedte. De andere drie liggen rond 59 of 60 graden.'],
  ['Welke rivier stroomt door zowel Wenen en Bratislava als Boedapest en Belgrado?', 'Donau', 'Elbe', 'Rijn', 'Dnjepr', 'A', 'Vanaf Wenen passeert de Donau deze vier hoofdsteden in de volgorde uit de vraag.'],
  ['Naar welk huidig land reis je voor de ruïnes van de historische stad Petra?', 'Libanon', 'Egypte', 'Jordanië', 'Syrië', 'C', 'Petra was een belangrijke stad van de Nabateeërs. Veel gevels zijn uit roze zandsteen gehouwen.'],
  ['Welke ontdekkingsreiziger bereikte in 1498 vanuit Portugal via Kaap de Goede Hoop de kust van India?', 'Bartolomeu Dias', 'Vasco da Gama', 'Ferdinand Magellaan', 'Amerigo Vespucci', 'B', 'Dias rondde de kaap al eerder. Da Gama voer verder naar Calicut, het huidige Kozhikode.'],

  // 5. Breinbrekers
  ['Een fles met kurk kost € 2,20. De fles kost € 2 meer dan de kurk. Wat kost de kurk?', '€ 0,20', '€ 0,05', '€ 0,15', '€ 0,10', 'D', 'De fles kost € 2,10 en de kurk € 0,10. Het verschil is precies € 2.'],
  ['Hoe groot is de kleinste hoek tussen de wijzers van een gewone klok om 15.30 uur?', '75 graden', '90 graden', '60 graden', '105 graden', 'A', 'De kleine wijzer staat halverwege de 3 en de 4. De afstand tot de 6 is dus 2,5 keer 30 graden.'],
  ['Twaalf familieleden geven elkaar bij aankomst allemaal precies één keer de hand. Hoeveel handdrukken zijn dat?', '72', '132', '66', '60', 'C', 'Iedereen schudt elf handen. Met 12 × 11 tel je ieder paar dubbel, dus deel je 132 door 2.'],
  ['Je gooit twee gewone eerlijke dobbelstenen. Hoe groot is de kans dat de som precies 8 is?', '1 op 6', '5 op 36', '1 op 9', '7 op 36', 'B', 'Van de 36 mogelijke worpen zijn er vijf goed. Dat zijn 2+6, 3+5, 4+4, 5+3 en 6+2.'],
  ['Een trui wordt 20% duurder en daarna 20% goedkoper. Wat betaal je vergeleken met de oorspronkelijke prijs?', 'Evenveel', '2% minder', '4% meer', '4% minder', 'D', 'Neem € 100 als beginprijs. Na de stijging betaal je € 120 en daarna gaat er € 24 af.'],
  ['Een vijver is op dag 30 helemaal bedekt met kroos. Elke dag verdubbelt het bedekte oppervlak. Wanneer was een achtste bedekt?', 'Dag 26', 'Dag 28', 'Dag 27', 'Dag 23', 'C', 'Reken terug vanaf dag 30. Op dag 29 was de helft bedekt, op dag 28 een kwart en op dag 27 een achtste.'],
  ['Je rijdt 60 km met 60 km/u en dezelfde afstand terug met 120 km/u. Hoe snel reed je gemiddeld zonder pauzes?', '80 km/u', '90 km/u', '75 km/u', '85 km/u', 'A', 'Je legt 120 km af in anderhalf uur. De langzame heenrit telt in tijd dubbel zo zwaar mee.'],
  ['Een boek heeft pagina’s 1 tot en met 100. Hoe vaak staat het cijfer 9 in alle paginanummers samen?', '19 keer', '20 keer', '18 keer', '21 keer', 'B', 'Tien nummers eindigen op 9 en tien nummers beginnen met een 9 op de tientallenplek. Bij 99 tel je beide negens.'],
  ['Vijf machines maken in vijf minuten samen vijf identieke mokken. Hoe lang doen twintig van zulke machines over veertig mokken?', '40 minuten', '5 minuten', '20 minuten', '10 minuten', 'D', 'Elke machine maakt één mok per vijf minuten. Voor veertig mokken moeten twintig machines elk twee mokken maken.'],
  ['Een vader is nu vier keer zo oud als zijn dochter. Over twintig jaar is hij twee keer zo oud als zij. Hoe oud is de dochter nu?', '10 jaar', '8 jaar', '12 jaar', '15 jaar', 'A', 'Ze zijn nu 10 en 40. Over twintig jaar zijn ze 30 en 60.']
];
