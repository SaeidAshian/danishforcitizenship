import type { ChoiceQuestion, PracticeDay, ReadingQuestion } from './types'

const technique = (rows: [string, [string, string, string], number, string][]): ChoiceQuestion[] =>
  rows.map(([prompt, options, answer, explanation]) => ({ prompt, options, answer, explanation }))

const spelling = (rows: [string, [string, string, string], number, string][]): ChoiceQuestion[] =>
  rows.map(([prompt, options, answer, explanation]) => ({ prompt, options, answer, explanation }))

const mc = (prompt: string, options: [string, string, string], answer: number, explanation: string, accepted?: string[]): ReadingQuestion =>
  ({ prompt, options, answer, explanation, kind: 'multiple', accepted })

const short = (prompt: string, options: [string, string, string], answer: number, explanation: string, accepted: string[]): ReadingQuestion =>
  ({ prompt, options, answer, explanation, kind: 'short', accepted })

const passages = [
`Kære borger i Højby Kommune. Kommunen har indført nye tider for aflevering af papir og emballage på genbrugspladsen. Fra mandag den 2. marts skal pladsen være åben mandag til fredag fra kl. 14.00 til 18.00. I weekenden er den åben lørdag og søndag fra kl. 09.00 til 16.00. Store møbler kan kun afleveres efter forudgående booking på kommunens hjemmeside eller ved telefonisk henvendelse i åbningstiden. Hvis du kommer uden aftale, kan personalet ikke altid modtage møblerne. Medbring billed-ID og bevis for boligadresse i kommunen. Afleveringen er gratis for privatpersoner, men erhvervsvirksomheder betaler en afgift. Kommunen beder borgerne sortere affald hjemme, før de kommer til pladsen. Det gør transport og genanvendelse nemmere og giver mindre ventetid. Håndværksaffald, farligt affald og batterier skal afleveres i de særlige områder. Spørg personalet, hvis du er i tvivl. Du kan finde åbningstider, kort og regler på kommunens hjemmeside. Bemærk, at pladsen er lukket på helligdage og ved frostvejr, hvis sikkerheden ikke kan sikres. Hvis du har spørgsmål om en særlig affaldstype, kan du ringe til kommunen før besøget. Personalet kan forklare, hvor tingene skal lægges, men kan ikke transportere tungt affald for borgerne. Nogle dage kan der være ekstra ventetid i slutningen af måneden. Kommunen opfordrer derfor til at komme uden for spidsbelastningen, hvis det er muligt. Hjælpemidler til funktionsevnebegrænsede borgere er tilgængelige ved indgangen.`,
`Bybussen nr. 18 får en ny rute fra næste uge. Bussens køreplan ændres, fordi kommunen bygger en ny cykelsti ved stationsvej. Bus nr. 18 kører derfor ikke længere forbi biblioteket på torsdag og fredag. Passagerer kan i stedet stå af ved Rådhusparken og gå 600 meter til biblioteket. Skolen Senderup har sendt en besked til elevernes forældre om, at de fleste morgenture stadig kan ske som normalt. Om aftenen kan bussen være forsinket, når vejarbejdet er stort. Rejseplanen oplyser, hvilken afstigning der er mest praktisk. Busdriften vender tilbage til den gamle rute, når vejarbejdet er afsluttet. Datoen for det er ikke fastlagt endnu. Chaufførerne kan ikke give individuel vejledning ved hver stoppested. Hvis du har svært ved at finde en ny rute, kan du kontakte buskundeservice. Selskabet anbefaler, at ældre og passagerer med hjælpemidler planlægger rejsen hjemmefra. Den nye stoppestedsplan er sat op ved Rådhusparken og ved stationsvej. Selskabet har også lagt en papirudgave ved biblioteket og på kommunens portal. Passagerer bør kontrollere afgangstidspunktet samme dag, fordi vejarbejdet kan ændre trafikken. Hvis en bus er udgået, står det normalt i Rejseplanen. Personalet svarer ikke på tekniske spørgsmål om vejarbejdet, men kan hjælpe med planlagte stoppesteder. Nogle forbindelser kan have færre afgange end sædvanligt i de to aftentimer. Det er derfor en god idé at give ekstra tid til forbindelser. Hvis du har en fast aftale, kan du overveje at tage en tidligere bus eller en alternativ rute.`,
`Til alle medarbejdere i Køkkenafdelingen. På torsdag afholdes en ekstra sikkerhedsbriefing kl. 08.30 i mødelokalet. Briefingen starter, før den normale morgenpligt begynder. Alle medarbejdere skal være til stede, også dem der normalt starter senere. Dagen tidligere har der været problemer med en ny opvaskemaskine. Maskinen skal repareres i morgen, men den må ikke bruges før en tekniker har godkendt den. Indtil da må rengøring kun foregå i håndvaske og i den nummererede opvaskebalje. Må ikke bruges: maskinens hovedafbryder, gummikvasken ved vinduet og hylden ved teknikerrummet. Chefen har givet frokostpersonalet lov til at flytte pausen, så ingen står alene i køkkenet. Skriv navne på arbejdsplanen, hvis du har en samtale eller en lægeaftale den dag. Hvis du bliver syg, skal du ringe til din teamleder inden kl. 07.30. Arbejdet fortsætter normalt efter briefingen. Teamlederen vil tage nye opgaver op i slutningen af mødet. Alle medarbejdere skal følge skiltningen omkring maskinen og rapportere enhver usædvanlig lyd eller varme. Hvis en medarbejder opdager en risiko, skal situationen meldes inden arbejdet fortsætter. Briefingen er en del af de almindelige sikkerhedsforanstaltninger. Efter briefingen skal holdene kontrollere sine arbejdslister sammen. Alle ændringer skal noteres med initialer og klokkeslæt. Ledelsen sender en opdateret liste, hvis maskinen godkendes senere.`,
`København får en ny udlånsordning for haveværktøj. Ordningen åbner i bibliotekets sydlige afdeling på mandag. Borgere kan låne græstrimmere, slædehammer og andet værktøj uden at betale de høje priser for et nyt købsindlæg. Biblioteket har købt 40 stykker værktøj sammen med to lokale foreninger. Alle låntagere skal vise sundhedsforsikring eller ID og underskrive en sikkerhedserklæring. Værktøjet lånes i syv dage og skal rengøres før tilbagelevering. Hvis en ting er beskadiget, må låntageren ikke skjule det. Medarbejderne registrerer alle skader og fortæller låntageren om mulige gebyrer. Ordningen er gratis for borgere over 18 år, men der er 50 kroner i gebyr for forsent afleveret udstyr. Biblioteket giver en kort introduktion ved afhentning. I første måned er der begrænset antal lånemuligheder i weekenden. For at bruge en græstrimmer skal låntageren også vise, at introduktionen er gennemført. Reservér værktøj i god tid, især hvis du skal bruge det i en bestemt weekend. Reservationer kan ændres, men låntageren skal selv afbestille via lånerkontoen. Farlige maskiner udlåses kun til personer, som opfylder sikkerhedsreglerne. Biblioteket anbefaler transport i lukket bil eller trailer, når værktøjet er stort eller beskidt. Sikkerhedshandsker og beskyttelsesbriller kan lånes efter eget behov. Låntageren er ansvarlig for at bruge udstyret forsvarligt og må ikke låne det videre.`,
`Søvnproblemer kan påvirke både arbejde og fritid. Sundhedspersonalet anbefaler en fast vågningstid, også i weekenden. Det kan hjælpe kroppen med at finde en naturlig rytme. Undgå store måltider, kaffe og energidrikke sent på dagen. Brug ikke mobilen i sengen, og skru ned for lyset en time før sengetid. Hvis du har været vågen i mere end 20 minutter, kan du stå op og lave noget roligt i svag belysning. Gå ikke tilbage i sengen, før du føler dig træt igen. Regelmæssig motion om dagen kan forbedre søvnen, men kraftig træning lige før sengetid kan gøre det sværere at falde i søvn. Søvnløshed i flere uger, stærk dags søvning eller vedvarende snorken bør diskuteres med egen læge. Hjemmepludren er ikke en erstatning for lægekontakt. Prøv at holde sovekammeret roligt, mørkt og køligt. Hvis støj er et problem, kan ørepropper eller hvid støj hjælpe nogle mennesker. Ingen metode virker for alle, så ændringer kan være nødvendige at prøve i små perioder. Hold en kort notat om sengetid, vågentid og dagsenergi, hvis du planlægger at tale med en sundhedsprofessionel. Alkohol kan gøre en person døsigere i starten, men forstyrre resten af natten. Medicin skal kun ændres efter rådgivning. Hvis søvnproblemer går ud over sikkerhed i trafikken eller på arbejdet, bør du søge hjælp hurtigere.`,
`Borgerservice holder lukket mandag på grund af teknisk vedligeholdelse. Kommunikationerne kommer ikke til at virke i den periode. Borgere kan i stedet bestille førtidige ældreparkeringsbånd via kommunen. Når systemet er tilbage, modtager du en besked. I dagene før lukningen blev der sendt en påmindelse til alle, der har aftaler mandag. Alle aftaler flyttes automatisk til næste ledige tidspunkt. Hvis du ikke kan komme, skal du aflyse senest to dage før. For akutte spørgsmål kan du ringe til kommunens telefoniske vagt fra kl. 08.00 til 12.00. Husk at nummeret ikke kan besvare komplekse sagsyder. Du kan sende dokumenter digitalt, hvis du har sikker login. Hvis du mangler digital løsning, kan du bede om papirformular ved hotline eller i receptionen. Folk, der allerede har fået en fysisk besøgstid, skal følge den normale procedure. Borgere, der kun har brug for en formular, kan bestille den med post. Det kan tage flere arbejdsdage, før dokumentet modtages. Akutte lægehenvisninger og livstruende situationer bør ikke sendes gennem Borgerservice. Brug i stedet sundhedsfaglig eller nødpligtig service. Borgere bør medbringe deres eget aftalenummer, når de kommer igen. Telefonnummer og adresse bør kontrolleres på kommunens officielle side, fordi fejloplysninger kan ændres. Medarbejdere kan ikke altid give svar samme dag for komplekse spørgsmål.`,
`Mange borgere mener, at den nye togetsstation bør have en mere central placering. Indlæggets forfatter oplever, at stationen nu ligger langt fra gågaden og busserne. Det betyder, at ældre og familier med børn må gå længere. Forfatteren forstår behovet for plads til parkeringsarealer, men mener at kommunen har undervurderet trafiktrykket. Andre borgere siger, at den nye placering var den eneste mulige på grund af naturbeskyttelse. Debatten bør derfor handle om transportmuligheder frem for skyld. Forfatteren foreslår en bedre busrute, lys langs gangstien og et overblik ved stationen. Kommunen kan ikke love gratis parkering, men vil undersøge midlertidige løsninger. Hvis man vil byde ind i debatten, skal man skrive kort og sagligt til debatredaktionen. Redaktionens svar kan tage flere uger. Et godt debatindlæg bør adskille fakta fra personlig oplevelse. Borgere kan for eksempel henvise til buskøreplaner, målinger eller kommunale planer. Det er mindre konstruktivt kun at beskylde andre grupper. Hvis et forslag kan testes, bør forfatteren forklare, hvordan kommunen kan måle effekten. Diskussionen om stationen vil sandsynligvis fortsætte, efter de første data foreligger. Redaktionen opfordrer også til at tage højde for modargumenter. Det kan være relevant at spørge, om miljøhensyn eller sikkerhed begrænser andre placeringer. Et konstruktivt svar foreslår en afvejning og en måde at kontrollere resultatet på.`,
]

const readingQuestions: ReadingQuestion[][] = [
[
mc('Hvad skal borger medbringe til genbrugspladsen?', ['Billed-ID og bevis for boligadresse', 'Kun en kvittering', 'Betaling i kontanter'], 0, 'The passage says to bring photo ID and proof of address.'),
mc('Hvornår er pladsen åben i weekenden?', ['Kl. 09.00–16.00', 'Kl. 14.00–18.00', 'Kl. 08.00–12.00'], 0, 'The weekend opening time is 09:00–16:00.'),
short('Hvad skal borgerne gøre, før de kommer til pladsen?', ['Sortere affald hjemme', 'Ring til kommunen', 'Betale en afgift'], 0, 'The passage recommends sorting waste at home.', ['sortere affald hjemme', 'sortere affaldet hjemme']),
mc('Hvornår kan store møbler afleveres?', ['Efter forudgående booking', 'Når som helst', 'Kun på søndage'], 0, 'Large furniture requires booking.'),
mc('Hvor finder man åbningstider og regler?', ['På kommunens hjemmeside', 'Hos politiet', 'I lokalavisen'], 0, 'The passage refers to the municipal website.')
],
[
mc('Hvorfor ændres rute nr. 18?', ['Der bygges en cykelsti', 'Der er manglende buschauffører', 'Bussen går helt ned'], 0, 'The text says road work and a cycle path cause the change.'),
mc('Hvor kan passagerer stå af for at gå til biblioteket?', ['Rådhusparken', 'Stationen', 'Skolen Senderup'], 0, 'Passengers can get off at Rådhusparken.'),
short('Hvornår vender ruten tilbage?', ['Når vejarbejdet er afsluttet', 'I næste uge', 'På søndag'], 0, 'The route returns when road work is finished.', ['når vejarbejdet er afsluttet']),
mc('Hvem kan passagerer kontakte ved behov?', ['Buskundeservice', 'Biblioteket', 'Skolen'], 0, 'The passage directs passengers to bus customer service.'),
mc('Hvor lang er gåturen fra Rådhusparken?', ['600 meter', '60 meter', '6 kilometer'], 0, 'It says 600 metres.')
],
[
mc('Hvornår afholdes briefing?', ['Torsdag kl. 08.30', 'Mandag kl. 14.00', 'Fredag kl. 10.00'], 0, 'The briefing is Thursday at 08:30.'),
mc('Hvad må ikke bruges efter opvaskemaskinens problemer?', ['Maskinens hovedafbryder og udpegede områder', 'Køkkenets alle vaske', 'Computerne'], 0, 'The notice prohibits several listed places and the main switch.'),
short('Hvornår skal syge medarbejdere ringe?', ['Før kl. 07.30', 'Efter frokost', 'Før næste uge'], 0, 'The notice says to call before 07:30.', ['inden kl. 07.30', 'før kl. 07.30']),
mc('Hvem skal deltage i briefingen?', ['Alle medarbejdere', 'Kun morgenholdet', 'Kun ledelsen'], 0, 'All employees must attend.'),
mc('Hvor skal navne skrives ved aftaler?', ['På arbejdsplanen', 'På døren', 'I avisen'], 0, 'Names should be written on the work schedule.')
],
[
mc('Hvor åbner låneordningen?', ['I bibliotekets sydlige afdeling', 'På rådhuset', 'I en forening'], 0, 'It opens in the south section of the library.'),
mc('Hvor længe kan værktøjet lånes?', ['Syv dage', 'Tre dage', 'En måned'], 0, 'The loan period is seven days.'),
short('Hvad skal låntageren gøre med beskadiget værktøj?', ['Melde det og ikke skjule det', 'Kaste det væk', 'Lade det stå hos naboen'], 0, 'Damage must be reported.', ['melde det', 'ikke skjule det']),
mc('Hvor meget koster et for sent lån?', ['50 kroner', '500 kroner', 'Det er gratis'], 0, 'The late fee is 50 kroner.'),
mc('Hvor mange lånemuligheder er der i første måned i weekenden?', ['Begrænset antal', 'Ubegrænset antal', 'Ingen'], 0, 'The passage says capacity is limited.')
],
[
mc('Hvad anbefales for at skabe søvnrytme?', ['Fast vågningstid', 'Ingen fysisk aktivitet', 'Mere kaffe'], 0, 'A fixed waking time is recommended.'),
mc('Hvornår kan man stå op efter vågenhed?', ['Efter mere end 20 minutter', 'Første minut', 'Efter fem timer'], 0, 'The text suggests standing up after more than 20 minutes.'),
short('Hvad bør man gøre ved vedvarende problemer?', ['Tale med egen læge', 'Købe en energidrik', 'Gå tidligere i gang på mobilen'], 0, 'Persistent problems should be discussed with a doctor.', ['tale med egen læge', 'snakke med egen læge']),
mc('Hvad kan kraftig træning lige før sengetid gøre?', ['Gøre det sværere at falde i søvn', 'Altid forbedre søvnen', 'Fjerne behovet for søvn'], 0, 'The text says intense exercise can make sleep harder.'),
mc('Hvad må man ikke bruge i sengen?', ['Mobilen', 'En bog', 'Et tæppe'], 0, 'The advice says not to use the mobile in bed.')
],
[
mc('Hvorfor er Borgerservice lukket mandag?', ['Teknisk vedligeholdelse', 'Helligdag', 'Lærereforløb'], 0, 'It is closed for technical maintenance.'),
mc('Hvordan flyttes aftaler mandag?', ['Automatisk til næste ledige tidspunkt', 'De slettes', 'Borger skal selv booke'], 0, 'Appointments are moved automatically.'),
short('Hvornår kan telefonvagten svare?', ['Kl. 08.00–12.00', 'Kl. 12.00–18.00', 'Hele natten'], 0, 'The hotline is open 08:00–12:00.', ['kl. 08.00–12.00', '08.00-12.00']),
mc('Hvordan kan borger sende dokumenter digitalt?', ['Med sikker login', 'Kun på postkort', 'Via en ukendt person'], 0, 'Documents can be sent digitally with secure login.'),
mc('Hvad bør borger gøre ved kompleks sag?', ['Brug passende kontaktkanal eller vent på svar', 'Ring flere gange uden at lytte', 'Send krav uden identitet'], 0, 'The hotline cannot handle complex cases.')
],
[
mc('Hvad mener indlæggets forfatter om stationens placering?', ['Den er for langt fra gågaden', 'Den er perfekt', 'Den bør flyttes til havnen'], 0, 'The writer says it is far from the pedestrian street.'),
mc('Hvilket forslag nævner forfatteren?', ['Bedre busrute og lys', 'En ny motorvej', 'Flere parkeringshuse'], 0, 'The writer suggests a better bus route and light.'),
short('Hvad bør debatten handle om?', ['Transportmuligheder frem for skyld', 'Hvem der skal klandres', 'Hvor mange træer der er'], 0, 'The writer says debate should focus on transport options.', ['transportmuligheder', 'transportmuligheder frem for skyld']),
mc('Hvorfor kan placeringen være nødvendig?', ['På grund af naturbeskyttelse', 'På grund af manglende busser', 'På grund af festplaner'], 0, 'Others say nature protection limited options.'),
mc('Hvordan kan man byde ind i debatten?', ['Skrive kort og sagligt til debatredaktionen', 'Møde op uden aftale', 'Stå ved stationen'], 0, 'The passage tells readers to write briefly and calmly.')
],
]

const techRows: [string, [string,string,string], number,string][] = [
['Hvad betyder det, at en tekst er et “officielt brev”?', ['Det kommer fra en myndighed', 'Det er altid en reklame', 'Det er en privat dagbog'],0,'It comes from an authority and has a clear purpose.'],
['Hvad skal du finde først i en længere tekst?', ['Tekstens hovedbudskab', 'Hvert småord', 'Navnet på forfatteren altid'],0,'Find the main message before details.'],
['Et oplysninger i teksten svarer på...', ['Hvem, hvad, hvornår eller hvor', 'Kun forfatterens følelser', 'Kun billedtekster'],0,'Information answers basic questions.'],
['Når du er i tvivl om et ord, kan du...', ['Bruge konteksten', 'Springe teksten over', 'Gætte uden at læse'],0,'Surrounding words give context.'],
['Hvad er en overskrift god til?', ['At forudsige tekstens emne', 'At skjule emnet', 'At gøre teksten længere'],0,'A headline prepares the reader.'],
['Hvad er en signaltekst som “derfor”?', ['Et ord der viser en følge', 'Et navn', 'En by'],0,'“Derfor” signals a result.'],
['Hvad er forskellen på hovedpunkt og detalje?', ['Hovedpunktet er vigtigere', 'De er altid ens', 'Detaljen er overskriften'],0,'A main point matters more than an example.'],
['Når teksten har datoer, skal du...', ['Sammenligne dem nøje', 'Ignorere dem', 'Sige de er billeder'],0,'Dates are important for deadlines and events.'],
['Hvorfor kan en liste være nyttig?', ['Den gør oplysninger lette at finde', 'Den skjuler fakta', 'Den gør teksten uforståelig'],0,'Lists organize information clearly.'],
['Hvad gør du efter at have læst svaret?', ['Kontrollerer det i teksten', 'Sletter teksten', 'Skifter emne'],0,'Check answers against the text.'],
]

const allTech = [
  technique(techRows),
  technique([
    ['Hvad hjælper en overskrift med?', ['At forstå emnet', 'At finde stavefejl', 'At ændre betydning'], 0, 'A headline identifies the topic.'],
    ['Hvad betyder “imidlertid”?', ['At modstille noget', 'At være sikker', 'At gentage'], 0, '“Imidlertid” introduces contrast.'],
    ['Hvad er en afsender?', ['Den der sender beskeden', 'Den der modtager den', 'Tekstens titel'], 0, 'The sender sends the message.'],
    ['Hvorfor ser man på datoen i en artikel?', ['For at forstå aktualitet', 'For at tælle ord', 'For at finde en overskrift'], 0, 'Date shows when information was published.'],
    ['Hvad er en modtager?', ['Den beskeden er til', 'Den der skrev overskriften', 'En journalist'], 0, 'The recipient receives the message.'],
    ['Et ord som “fordi” viser ofte...', ['En årsag', 'En titel', 'Et navn'], 0, '“Fordi” introduces a reason.'],
    ['Hvad er en konklusion?', ['Tekstens afsluttende vurdering', 'Første sætning altid', 'En overskrift'], 0, 'A conclusion closes the argument.'],
    ['Hvorfor sammenligner man to kilder?', ['For at kontrollere oplysninger', 'For at gøre teksten længere', 'For at undgå læsning'], 0, 'Comparing sources checks information.'],
    ['Hvad betyder “på grund af”?', ['På grund af en årsag', 'Efter en handling', 'Uden årsag'], 0, 'It introduces a reason.'],
    ['Hvad gør du ved ukendt ord?', ['Læser hele sætningen', 'Springer altid over', 'Sletter ordet'], 0, 'The sentence gives clues.'],
  ]),
  technique([
    ['Hvad er en overskrift i en nyhedsartikel?', ['Et kort signal om indhold', 'Artiklens sidste punkt', 'En kommentar'], 0, 'A headline tells what the article is about.'],
    ['Hvad viser et tal i en tekst ofte?', ['Et konkret faktum', 'At teksten er usikker', 'At teksten er digt'], 0, 'Numbers often represent data or facts.'],
    ['Hvad er en kildehenvisning?', ['Information om hvor oplysninger kommer fra', 'Tekstens overskrift', 'Forfatterens navn'], 0, 'It identifies the origin of information.'],
    ['Hvorfor læser man først overskriften?', ['For at danne forventning', 'For at undgå teksten', 'For at tælle bogstaver'], 0, 'The headline gives context.'],
    ['Hvad er en indledning?', ['Det første overblik', 'Slutningen', 'En liste'], 0, 'An introduction gives the opening overview.'],
    ['Hvad betyder “efterfølgende”?', ['Som sker senere', 'Som sker før', 'Som aldrig sker'], 0, 'It means later.'],
    ['Hvad gør man med en uvedkommende detalje?', ['Skelner den fra hovedbudskabet', 'Sætter den i overskriften', 'Laver den om'], 0, 'Separate details from the main point.'],
    ['Hvad er en årsagssætning?', ['En sætning der forklarer hvorfor', 'En sætning med tal', 'En overskrift'], 0, 'It explains why.'],
    ['Hvorfor er kronologi vigtigt?', ['Det viser rækkefølgen', 'Det gør ord sværere', 'Det ændrer emnet'], 0, 'Chronology shows sequence.'],
    ['Hvad gør du ved modstridende oplysninger?', ['Kontrollerer kilder', 'Gætter straks', 'Skifter tekst'], 0, 'Check sources when facts conflict.'],
  ]),
  technique([
    ['Hvad er en arbejdsopgave?', ['En besked om hvad der skal gøres', 'En privat invitation', 'En nyhedsoverskrift'], 0, 'It tells a worker what to do.'],
    ['Hvad kan en frist vise?', ['Hvornår opgaven skal være færdig', 'Hvor opgaven blev skrevet', 'Hvem der læste den'], 0, 'A deadline states when work is due.'],
    ['Hvad er en ansvarlig?', ['Den der har ansvaret', 'Den der altid skriver teksten', 'Modtagerens chef'], 0, 'The responsible person owns the task.'],
    ['Hvad betyder “pågældende”?', ['Den eller det der omtales', 'Næste uge', 'En ukendt person'], 0, 'It refers to a stated person or thing.'],
    ['Hvorfor er en punktliste nyttig på arbejdet?', ['Den deler opgaven i trin', 'Den skjuler ansvar', 'Den gør det forbudt at spørge'], 0, 'Lists break tasks into steps.'],
    ['Hvad betyder “senest”?', ['Ikke senere end tidspunktet', 'Første gang', 'Uden tidsgrænse'], 0, 'It sets the latest possible time.'],
    ['Hvad er en forudsætning?', ['Noget der må være klart først', 'Tekstens afslutning', 'En overskrift'], 0, 'A prerequisite must exist before action.'],
    ['Hvad gør du ved en uklar opgave?', ['Spørger en ansvarlig', 'Gætter og fortsætter', 'Ignorerer beskeden'], 0, 'Ask when instructions are unclear.'],
    ['Hvad er en status?', ['Oplysning om hvor opgaven er', 'Navnet på alle kolleger', 'En frist alene'], 0, 'Status tells the current stage.'],
    ['Hvad er god arbejdskommunikation?', ['Kort, tydelig og konkret', 'Lang og uklar', 'Kun følelser'], 0, 'Clear workplace communication is concise and concrete.'],
  ]),
  technique([
    ['Hvad er en offentlig information?', ['Oplysning fra en myndighed eller institution', 'Kun privat sms', 'En fiktiv historie'], 0, 'It comes from an authority or institution.'],
    ['Hvad viser en adresse i en opskrift?', ['Hvor handlingen skal foregå', 'Hvornår teksten blev skrevet', 'Hvem der modtog den'], 0, 'An address identifies a place.'],
    ['Hvad er et krav?', ['Noget man skal opfylde', 'Noget man må vælge', 'En anbefaling'], 0, 'A requirement must be met.'],
    ['Hvad betyder “forbehold”?', ['En betingelse eller undtagelse', 'Et sikkert resultat', 'En overskrift'], 0, 'A reservation is an exception or condition.'],
    ['Hvad er et åbningstidsopslag?', ['Oplysning om hvornår stedet er åbent', 'En menu', 'En karakter'], 0, 'It tells opening hours.'],
    ['Hvorfor er en undtagelse vigtig?', ['Den ændrer den almindelige regel', 'Den gentager overskriften', 'Den er altid uvedkommende'], 0, 'An exception changes the general rule.'],
    ['Hvad betyder “automatisk”?', ['Uden manuelt arbejde hver gang', 'Kun på papir', 'Kun med tilladelse'], 0, 'Automatic work happens without repeated manual action.'],
    ['Hvad gør du ved en procedure?', ['Følger rækkefølgen', 'Springer midten over', 'Ændrer alle trin'], 0, 'Follow procedures in order.'],
    ['Hvad er en kontaktmulighed?', ['En måde at få svar på', 'Tekstens overskrift', 'Et fravær'], 0, 'A contact method gives access to help.'],
    ['Hvorfor skal man kontrollere datoer?', ['Så man ikke bruger forældede oplysninger', 'For at tælle ord', 'For at ændre teksten'], 0, 'Dates show whether information is current.'],
  ]),
  technique([
    ['Hvad er en risikoadvarsel?', ['En besked om mulig skade', 'En god nyhed', 'En menu'], 0, 'It warns of possible harm.'],
    ['Hvad gør en anbefaling?', ['Foreslår en handling', 'Fastlægger en lov', 'Viser altid sandheden'], 0, 'A recommendation suggests action.'],
    ['Hvad betyder “vedvarende”?', ['Som fortsætter', 'Som er afsluttet', 'Som aldrig starter'], 0, 'It continues over time.'],
    ['Hvorfor kan en sundhedstekst have undtagelser?', ['Fordi mennesker kan have forskellige behov', 'Fordi teksten er reklame', 'Fordi der ikke er fakta'], 0, 'People can have different needs.'],
    ['Hvad er en kontakt til egen læge?', ['Et sted at få individuel faglig vurdering', 'En garant for behandling', 'En avis'], 0, 'A GP provides individual medical assessment.'],
    ['Hvad er et symptom?', ['Et tegn på en mulig tilstand', 'En behandling', 'En diagnose'], 0, 'A symptom is a sign.'],
    ['Hvad betyder “undgå”?', ['Holde sig væk fra', 'Gøre mere af', 'Glemme'], 0, 'Avoid means stay away from.'],
    ['Hvorfor læser man instruktioner før handling?', ['For at forstå sikkerhed og rækkefølge', 'For at bruge mere tid', 'For at vælge tilfældigt'], 0, 'Instructions explain safety and sequence.'],
    ['Hvad er en hverdagsanbefaling?', ['Et praktisk råd til dagligdagen', 'En lov alene', 'En akademisk teori'], 0, 'It is practical everyday advice.'],
    ['Hvad gør du ved tvetydig sundhedsinformation?', ['Søger kvalificeret hjælp', 'Gætter kraftigt', 'Undlader al handling'], 0, 'Seek qualified help for unclear medical information.'],
  ]),
  technique([
    ['Hvad er en argumenterende tekst?', ['En tekst der giver holdning og begrundelser', 'Kun en liste', 'En sætning uden mening'], 0, 'It presents a position and reasons.'],
    ['Hvad er en påstand?', ['Det forfatteren mener', 'Et bevist tal altid', 'Overskriften'], 0, 'A claim is the author’s position.'],
    ['Hvad er et eksempel i en argumentation?', ['En konkret støtte for påstanden', 'Et nyt emne', 'En overskrift'], 0, 'Examples support claims.'],
    ['Hvad er en modargument?', ['Et synspunkt imod hovedpåstanden', 'En gentagelse', 'En overskrift'], 0, 'A counterargument opposes the claim.'],
    ['Hvorfor spørger man “hvem er afsender”?', ['For at vurdere synspunkt og formål', 'For at ændre teksten', 'For at finde stavefejl'], 0, 'Sender helps assess viewpoint and purpose.'],
    ['Hvad er en faglig begrundelse?', ['En begrundelse med relevant information', 'En følelse alene', 'En slogan'], 0, 'It uses relevant facts or expertise.'],
    ['Hvad betyder neutralt synspunkt?', ['Søger at vise flere sider', 'Har kun en holdning', 'Har ingen tekst'], 0, 'Neutral presentation considers sides.'],
    ['Hvad er en appel?', ['Et forsøg på at påvirke læseren', 'Et spørgsmål altid', 'En dato'], 0, 'An appeal tries to influence readers.'],
    ['Hvorfor skelner man mening og faktum?', ['Fordi de kræver forskellig dokumentation', 'Fordi de er ens', 'Fordi fakta er usynlige'], 0, 'Facts and opinions need different support.'],
    ['Hvad gør du ved et svagt argument?', ['Kontrollerer begrundelse og dokumentation', 'Accepterer det straks', 'Ignorerer teksten'], 0, 'Check reasoning and evidence.'],
  ]),
]

const allSpelling = [
  spelling([
    ['På kommunen står der: “Du skal ___ senest 2. marts.” Hvilket ord passer?', ['aflevere', 'aflever', 'aflævere'], 0, 'In this sentence, use the infinitive “aflevere”.'],
    ['Hvilken sammensætning bruges om stedet, hvor affald kan afleveres?', ['genbrugsplads', 'genbrugs plads', 'genbrugspladsen'], 0, 'The normal compound is “genbrugsplads”; the definite form is “genbrugspladsen”.'],
    ['Hvilken form passer i: “De ___ medarbejdere kan hjælpe”?', ['arbejdende', 'arbejdede', 'arbeidenede'], 0, '“Arbejdende” is the -ende form used here.'],
    ['Vælg den rigtige stavemåde i borgermeddelelsen.', ['Afdeling', 'Afdelning', 'Afdelingen'], 0, '“Afdeling” is written with d; “afdelingen” is the definite form.'],
    ['Hvilket ord i beskeden har dobbelt konsonant?', ['information', 'middag', 'åbent'], 1, '“Middag” is written with double d.'],
    ['Hvilken bestemt flertalsform passer: “Åbningstiderne står på kommunens ___.”', ['hjemmeside', 'hjemmesider', 'hjemmesiden'], 2, 'Here “hjemmesiden” is the correct definite singular form.'],
    ['Hvilken sammensætning passer i en besked om et stort møbel?', ['afhentningssted', 'afhentnings sted', 'afhentingssted'], 0, '“Afhentningssted” is written as one compound with the double n from “afhentning”.'],
    ['Hvilket ord er stavet korrekt i en officiel besked?', ['chauffør', 'chaufør', 'chaufføre'], 0, '“Chauffør” follows the Danish spelling of this foreign word.'],
    ['Hvilken sætning er skrevet korrekt i en sms fra kommunen?', ['Vi sender beskeden klokken otte.', 'Vi sender beskeden klokken åtte.', 'Vi sender beskeden klokken ottte.'], 0, 'The time is “otte” and the word is “klokken”, with k.'],
    ['Vælg den rigtige stavemåde i formularen.', ['information', 'informasjon', 'informationn'], 0, 'In Danish, this word is written “information”.'],
  ]),
  spelling([
    ['Vælg rigtigt: bus...?', ['kørsel', 'kørsels', 'kørssel'], 0, '“Kørsel” is correct.'],
    ['Vælg den rigtige sammensætning.', ['stationsvej', 'station vej', 'stasjonsvej'], 0, '“Stationsvej” is the compound.'],
    ['Hvilken form passer i “den ... cykelsti”?', ['nævnte', 'nævnede', 'nævndte'], 0, '“Nævnte” is correct.'],
    ['Vælg den korrekte stavemåde.', ['forsinket', 'forsinkket', 'forsinked'], 0, 'Use “forsinket”.'],
    ['Hvilket ord har dobbelt konsonant?', ['rute', 'chauffør', 'stoppested'], 2, '“Stoppested” has double p.'],
    ['Vælg korrekt flertal.', ['bussene', 'busene', 'busserne'], 0, '“Bussene” is correct.'],
    ['Vælg den rigtige fremmedstavning.', ['chauffør', 'chaufør', 'sjauffør'], 0, '“Chauffør” uses the Danish foreign pattern.'],
    ['Vælg den korrekte sammensætning.', ['køreplan', 'køre plan', 'kjøreplan'], 0, '“Køreplan” is one word.'],
    ['Vælg ordet uden almindelig stavfejl.', ['efterfølgende', 'efterfølgenede', 'efterføllgende'], 0, 'Use “efterfølgende”.'],
    ['Vælg den rigtige stavemåde.', ['information', 'informasion', 'imformation'], 0, '“Information” is correct.'],
  ]),
  spelling([
    ['Vælg rigtigt.', ['opvaskemaskine', 'opvaske maskine', 'opvaskemaksine'], 0, 'The compound is “opvaskemaskine”.'],
    ['Vælg den korrekte sammensætning.', ['morgenpligt', 'morgen pligt', 'morganpligt'], 0, '“Morgenpligt” is one word.'],
    ['Hvilken -ende form er korrekt?', ['arbejdende', 'arbejdede', 'arbejdente'], 0, 'Use “arbejdende”.'],
    ['Vælg den korrekte stavemåde.', ['tekniker', 'teknikker', 'teknikerre'], 0, '“Tekniker” is correct.'],
    ['Hvilket ord har dobbelt konsonant?', ['arbejde', 'middag', 'maskine'], 1, '“Middag” has double d.'],
    ['Vælg korrekt flertal.', ['maskinerne', 'maskinene', 'maskiner'], 0, '“Maskinerne” is correct.'],
    ['Vælg rigtigt.', ['reception', 'reseption', 'receptionn'], 0, '“Reception” follows foreign pattern.'],
    ['Vælg den korrekte sammensætning.', ['arbejdsplan', 'arbejds plan', 'arbejdplan'], 0, 'The compound is “arbejdsplan” in this context.'],
    ['Vælg ordet uden almindelig fejl.', ['hovedafbryder', 'hovedavbryder', 'hovedaf bryder'], 0, '“Hovedafbryder” is correct.'],
    ['Vælg korrekt stavemåde.', ['gummikvask', 'gummi vask', 'gummikvaske'], 0, 'This compound is “gummikvask” where used.'],
  ]),
  spelling([
    ['Vælg rigtigt.', ['værktøj', 'værktøi', 'væktøj'], 0, 'Use “værktøj” with øj.'],
    ['Vælg den korrekte sammensætning.', ['låneordning', 'låne ordning', 'låneording'], 0, 'The compound is “låneordning”.'],
    ['Hvilken -ende form er korrekt?', ['beskadigede', 'beskadigende', 'beskadigene'], 1, '“Beskadigende” is the -ende form.'],
    ['Vælg den korrekte stavemåde.', ['sikkerhedserklæring', 'sikkerheds erklæring', 'sikkerhets erklæring'], 0, 'The compound is “sikkerhedserklæring”.'],
    ['Hvilket ord har dobbelt konsonant?', ['bibliotek', 'udstyr', 'græstrimmere'], 2, '“Græstrimmere” has double r.'],
    ['Vælg korrekt flertal.', ['låntagere', 'låntagerne', 'låntager'], 0, '“Låntagere” is correct plural.'],
    ['Vælg rigtigt.', ['entreprise', 'entreprize', 'enterprisse'], 0, '“Entreprise” follows foreign spelling.'],
    ['Vælg den korrekte sammensætning.', ['sikkerhedsforsikring', 'sikkerheds forsikring', 'sikkerhedforsikring'], 0, 'The compound is “sikkerhedsforsikring”.'],
    ['Vælg ordet uden almindelig fejl.', ['medbring', 'medbringe', 'medbrinng'], 0, '“Medbring” is correct imperative.'],
    ['Vælg korrekt stavemåde.', ['begrænset', 'begrænsett', 'begrænst'], 0, '“Begrænset” is correct.'],
  ]),
  spelling([
    ['Vælg rigtigt.', ['søvnløshed', 'søvnløshet', 'søvn løshed'], 0, 'The compound is “søvnløshed”.'],
    ['Vælg den korrekte sammensætning.', ['energydrik', 'energi drik', 'energi-drik'], 0, 'The compound is “energydrik”.'],
    ['Hvilken -ende form er korrekt?', ['vedvarende', 'vedvarrent', 'vedvarente'], 0, '“Vedvarende” is correct.'],
    ['Vælg den korrekte stavemåde.', ['sundhedspersonale', 'sundhedspersonel', 'sundhets personale'], 0, '“Sundhedspersonale” is correct.'],
    ['Hvilket ord har dobbelt konsonant?', ['søvn', 'middag', 'seng'], 1, '“Middag” has double d.'],
    ['Vælg korrekt flertal.', ['lægerne', 'lægeerne', 'lægene'], 0, '“Lægerne” is correct.'],
    ['Vælg rigtigt.', ['træning', 'trænning', 'træningg'], 0, '“Træning” is correct.'],
    ['Vælg den korrekte sammensætning.', ['sengetid', 'senge tid', 'sengitid'], 0, 'The compound is “sengetid”.'],
    ['Vælg ordet uden almindelig fejl.', ['anbefaler', 'anbefalder', 'anbefalere'], 0, 'Use “anbefaler” in this context.'],
    ['Vælg korrekt stavemåde.', ['daglig', 'dagligg', 'daggli'], 0, '“Daglig” is correct.'],
  ]),
  spelling([
    ['Vælg rigtigt.', ['Borgerservice', 'Borger service', 'Borgersevice'], 0, 'The institutional name is one compound.'],
    ['Vælg den korrekte stavemåde.', ['telefonisk', 'telefonsk', 'telefonnisk'], 0, '“Telefonisk” is correct.'],
    ['Hvilken -ende form er korrekt?', ['vedligeholdelse', 'vedligeholdende', 'vedligeholdnede'], 1, 'Use “vedligeholdende” when describing ongoing work.'],
    ['Vælg den korrekte stavemåde.', ['kommunikation', 'kommunikasjon', 'komunikation'], 0, '“Kommunikation” is correct.'],
    ['Hvilket ord har dobbelt konsonant?', ['aftale', 'lukket', 'dokument'], 1, '“Lukket” has double k.'],
    ['Vælg korrekt flertal.', ['dokumenterne', 'dokumentne', 'dokumentsne'], 0, '“Dokumenterne” is correct.'],
    ['Vælg rigtigt.', ['digital', 'digitalt', 'digitalle'], 0, 'Use “digital” with matching gender.'],
    ['Vælg den korrekte sammensætning.', ['hotline', 'hot line', 'hotlinee'], 0, '“Hotline” is used as one word.'],
    ['Vælg ordet uden almindelig fejl.', ['aflyse', 'aflysse', 'afluse'], 0, '“Aflyse” is correct.'],
    ['Vælg korrekt stavemåde.', ['papirformular', 'papir formular', 'papirformulær'], 0, 'The compound is “papirformular”.'],
  ]),
  spelling([
    ['Vælg rigtigt.', ['station', 'stasjon', 'stationn'], 0, '“Station” follows Danish foreign pattern.'],
    ['Vælg den korrekte sammensætning.', ['busrute', 'bus rute', 'busruteen'], 0, '“Busrute” is one word.'],
    ['Hvilken -ende form er korrekt?', ['debatterende', 'debattende', 'debaterende'], 0, '“Debatterende” is correct.'],
    ['Vælg den korrekte stavemåde.', ['naturbeskyttelse', 'naturbeskytelse', 'natur beskyttelse'], 0, 'The compound is “naturbeskyttelse”.'],
    ['Hvilket ord har dobbelt konsonant?', ['gågade', 'station', 'togbilletter'], 2, '“Togbilletter” has double l.'],
    ['Vælg korrekt flertal.', ['argumenterne', 'arguementerne', 'argumentene'], 0, '“Argumenterne” is correct.'],
    ['Vælg rigtigt.', ['redaktion', 'redaksjon', 'redaktionn'], 0, '“Redaktion” is correct.'],
    ['Vælg den korrekte sammensætning.', ['gangsti', 'gang sti', 'gansti'], 0, 'The compound is “gangsti”.'],
    ['Vælg ordet uden almindelig fejl.', ['midlertidig', 'midtligtidig', 'midlertidi'], 0, '“Midlertidig” is correct.'],
    ['Vælg korrekt stavemåde.', ['bekymring', 'bekymmering', 'bejimring'], 0, '“Bekymring” is correct.'],
  ]),
]

const titles = ['Officielt brev', 'Nyhedsartikel', 'Arbejdsbesked', 'Kommunal information', 'Sundhed i hverdagen', 'Offentlig meddelelse', 'Opinionstekst']
const prepTexts = [
  { purpose:'Anmode kommunen om en bestemt løsning.', recipient:'Kommunens sagsbehandler', points:['Situation','Ønske','Begrundelse','Frist'], structure:['Hilsen','Kort problem','Ønske','Begrundelse','Afslutning'], example:'Hjælp mig til at forstå reglerne.' },
  { purpose:'Skrive en klar besked om en ændring.', recipient:'Kollega eller leder', points:['Hvad ændres','Hvornår','Hvad modtageren skal gøre'], structure:['Emne','Relevant baggrund','Handling','Kontakt'], example:'Emne: ny tidsplan fra næste uge.' },
  { purpose:'Beskrive en problemstilling på jobbet.', recipient:'Teamleder', points:['Hændelse','Konsekvens','Forslag'], structure:['Kort indledning','Kendsgerning','Ønske','Afslutning'], example:'Maskinen fungerede ikke efter morgenkontrollen.' },
  { purpose:'Finde og håndtere praktisk kommunal information.', recipient:'Borger eller sagsbehandler', points:['Krav','Frist','Dokumenter'], structure:['Indledning','Oplysninger','Handling','Kontakt'], example:'Jeg skal forberede ID og dokumentation.' },
  { purpose:'Planlægge praktisk sundhedskommunikation.', recipient:'Egen læge', points:['Problem','Varighed','Symptomer'], structure:['Åbning','Beskrivelse','Spørgsmål','Afslutning'], example:'Problemet er opstået de sidste tre uger.' },
  { purpose:'Reagere på en offentlig ændring.', recipient:'Myndighed eller avis', points:['Ændring','Konsekvens','Forslag'], structure:['Kort indledning','Fakta','Holdning','Handling'], example:'Meldingen påvirker mine transportmuligheder.' },
  { purpose:'Argumentere for eller imod en løsning.', recipient:'Debatredaktion', points:['Påstand','Begrundelse','Eksempel','Modargument'], structure:['Påstand','Begrundelse','Modargument','Konklusion'], example:'Jeg støtter forslaget, fordi det gør transport lettere.' },
]

const prompts = [
  'Du har mistet en kvittering for afleveret affald. Skriv til kommunen og bed om hjælp. Forklar situationen, hvad du mangler, og hvad du ønsker kommunen gør.',
  'Du har fået ændret din arbejdstid. Skriv en kort professionel besked til din teamleder, hvor du bekræfter ændringen og spørger om én oplysning.',
  'Du oplevede en sikkerhedsrisiko på dit arbejde. Skriv en besked til din leder. Beskriv situationen neutralt og foreslå en handling.',
  'Du vil låne værktøj fra biblioteket, men kan ikke deltage i introduktionen. Skriv til biblioteket og spørg, hvilke muligheder der findes.',
  'Du har haft søvnproblemer i fire uger. Skriv en besked til din egen læges lægesekretariat og bed om en tid.',
  'Borgerservice flytter en aftale. Skriv en kort besked til kommunen, hvis du ikke kan komme til det nye tidspunkt, og bed om et alternativ.',
  'Skriv et debatindlæg på 120-150 ord om, hvor ny infrastruktur bør placeres i din by eller kommune. Argumentér og tag højde for et modargument.',
]

const models = [
  'Kære Kommune\n\nJeg skriver, fordi jeg ikke kan finde kvitteringen for affald, som jeg afleverede på genbrugspladsen den 12. marts. Jeg har brug for en kopi, fordi jeg skal sende den videre til mit forsikringsselskab. Jeg husker datoen og mit besøg ved aflevering. Jeg har vedlagt mit billed-ID og mine kontaktoplysninger. Kan I hjælpe mig med at finde ordningen og sende en kopi? Jeg håber på svar senest den 30. marts.\n\nMed venlig hilsen\n[Dit navn]',
  'Hej [navn]\n\nJeg har modtaget beskeden om ændringen af min arbejdstid fra næste mandag. Jeg vil gerne bekræfte, at jeg forstår den nye starttid på kl. 08.30. Jeg mangler stadig at vide, om frokostpausen ændres den dag. Må du sende mig den opdaterede plan?\n\nMed venlig hilsen\n[Dit navn]',
  'Hej [navn]\n\nI går opstod der en sikkerhedsrisiko ved den nye opvaskemaskine. Maskinen blev kort anvendt, selv om den endnu ikke var godkendt. Situationen blev stoppet, og ingen blev skadet. Jeg mener, at maskinen bør mærkes tydeligt og først bruges efter teknikerens godkendelse. Jeg kan tage mødet med teamet, hvis det hjælper.\n\nMed venlig hilsen\n[Dit navn]',
  'Kære bibliotek\n\nJeg vil gerne låne værktøj i den nye ordning. Jeg kan desværre ikke deltage i den planlagte introduktion, fordi jeg arbejder den dag. Kan jeg få en individuel introduktion eller se en digital vejledning, før jeg låner? Jeg kan låne udstyret efter kl. 16.00 på en hverdag. Jeg vil høre, hvilke muligheder I har.\n\nMed venlig hilsen\n[Dit navn]',
  'Hej\n\nJeg har haft problemer med at falde i søvn i fire uger. Problemet sker næsten hver nat, og jeg føler mig meget træt om dagen. Jeg har prøvet en fast sengetid og mindre skærmtid. Jeg vil gerne bede om en lægetid for at få vejledning. Er der ledige tider i næste uge?\n\nMed venlig hilsen\n[Dit navn]',
  'Kære Borgerservice\n\nJeg har fået besked om, at min aftale er flyttet til næste tirsdag kl. 10.00. Jeg kan desværre ikke komme, fordi jeg skal på arbejde på det tidspunkt. Kan I flytte aftalen til en sen eftermiddag eller en dag i næste uge, hvor jeg er fri? Jeg kan sende dokumentation, hvis det er nødvendigt.\n\nMed venlig hilsen\n[Dit navn]',
  'Ny infrastruktur bør placeres, så den virker for flest borgere. Jeg mener, at en togstation bør ligge tæt på gågaden og byens busser. Det gør stationen lettere at bruge for ældre, børn og personer med handicap. En central placering kan også øge antallet af passagerer. Modstanden kan handle om natur og parkering, som er vigtige hensyn. Kommunen kan dog begrænse naturpåvirkningen og forbedre gangveje og busforbindelser. Jeg mener derfor, at en kortere gangafstand er mere vigtig end en kortere byggevej. Beslutningen bør bygge på trafikundersøgelser og høringer med både nærområdet og offentlig transport.',
]

export const practiceDays: PracticeDay[] = passages.map((passage, i) => ({
  day: i + 1,
  title: titles[i],
  level: ['Grundlæggende', 'Grundlæggende', 'Mellem', 'Mellem', 'Mellem', 'Avanceret', 'Avanceret'][i],
  textType: titles[i],
  passage,
  readingQuestions: readingQuestions[i],
  technique: allTech[i],
  spelling: allSpelling[i],
  prep: prepTexts[i],
  writingPrompt: prompts[i],
  modelAnswer: models[i],
  criteria: ['Besvarer prompten', 'Bruger passende tone', 'Giver relevante detaljer', 'Har klar struktur', 'Holder 120-150 ord'],
  vocabulary: [
    { word: ['afgift','rute','briefing','låneordning','søvnrytme','vedligeholdelse','placering'][i], meaning: 'Central word in today’s text.' },
    { word: ['aflevering','forstoppet','sikkerhedsrisiko','sikkerhedserklæring','vedvarende','automatisk','argument'][i], meaning: 'A useful word for this text type.' },
  ],
}))
