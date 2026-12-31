import type { VocabularyCard } from '../types'

// 70 cards: 10 per day for days 1-7, tied to each day's passage and writing task.
// Forms are written in the word field: nouns (plural, definite plural),
// verbs (present, past, perfect), adjectives (-t form, -e form).
export const fvu4Vocabulary: VocabularyCard[] = [
  // Day 1 — Beskeder i hverdagen (vaskeri og naboer)
  { id:'v01', word:'beboer (beboere, beboerne)', article:'en', english:'resident', example:'Beboerne i opgangen har fået en besked om vaskeriet.', difficulty:'beginner' },
  { id:'v02', word:'nøglebrik (nøglebrikker, nøglebrikkerne)', article:'en', english:'key fob', example:'Hold din nøglebrik op foran skærmen, når du kommer.', difficulty:'beginner' },
  { id:'v03', word:'husleje (huslejen)', article:'en', english:'rent', example:'Pengene bliver trukket sammen med huslejen.', difficulty:'beginner' },
  { id:'v04', word:'afbestille (afbestiller, afbestilte, har afbestilt)', english:'to cancel a booking', example:'Du skal afbestille din tid mindst to timer før.', difficulty:'beginner' },
  { id:'v05', word:'overtage (overtager, overtog, har overtaget)', english:'to take over', example:'En anden beboer må overtage tiden efter 20 minutter.', difficulty:'intermediate' },
  { id:'v06', word:'vicevært (viceværter, viceværterne)', article:'en', english:'caretaker', example:'Viceværten står klar i vaskeriet og kan hjælpe dig.', difficulty:'beginner' },
  { id:'v07', word:'støj (støjen)', article:'en', english:'noise', example:'Der vil være en del støj i opgangen i næste uge.', difficulty:'beginner' },
  { id:'v08', word:'håndværker (håndværkere, håndværkerne)', article:'en', english:'tradesperson / workman', example:'Håndværkerne arbejder fra kl. 8 til kl. 16.', difficulty:'beginner' },
  { id:'v09', word:'tålmodighed (tålmodigheden)', article:'en', english:'patience', example:'Tak for jeres tålmodighed, mens arbejdet står på.', difficulty:'intermediate' },
  { id:'v10', word:'undskylde (undskylder, undskyldte, har undskyldt) for', english:'to apologise for', example:'Jeg undskylder for støjen og for ulejligheden.', difficulty:'beginner' },

  // Day 2 — Kommunal information (børneinstitutioner)
  { id:'v11', word:'åbningstid (åbningstider, åbningstiderne)', article:'en', english:'opening hours', example:'De nye åbningstider står på kommunens hjemmeside.', difficulty:'beginner' },
  { id:'v12', word:'indskrivning (indskrivninger, indskrivningerne)', article:'en', english:'enrolment / registration', example:'Forældre kan stille spørgsmål om indskrivning af nye børn.', difficulty:'intermediate' },
  { id:'v13', word:'tolk (tolke, tolkene)', article:'en', english:'interpreter', example:'Hvis du har brug for tolk, skal du bestille en tolk i god tid.', difficulty:'beginner' },
  { id:'v14', word:'tilmelding (tilmeldinger, tilmeldingerne)', article:'en', english:'registration / sign-up', example:'En tilmelding hjælper kommunen med at planlægge stole og tolk.', difficulty:'beginner' },
  { id:'v15', word:'beslutning (beslutninger, beslutningerne) — træffe en beslutning', article:'en', english:'decision — to make a decision', example:'Kommunen har truffet en beslutning om de nye åbningstider.', difficulty:'intermediate' },
  { id:'v16', word:'offentliggøre (offentliggør, offentliggjorde, har offentliggjort)', english:'to publish / announce officially', example:'Kommunen offentliggør den endelige beslutning på hjemmesiden.', difficulty:'intermediate' },
  { id:'v17', word:'nødvendig (nødvendigt, nødvendige) — det er nødvendigt', english:'necessary — it is necessary', example:'Det er nødvendigt at bestille tolk fem arbejdsdage før mødet.', difficulty:'beginner' },
  { id:'v18', word:'mulighed (muligheder, mulighederne) for at + verbum', article:'en', english:'opportunity / possibility to do something', example:'Der er mulighed for at tale med en medarbejder efter mødet.', difficulty:'intermediate' },
  { id:'v19', word:'påvirke (påvirker, påvirkede, har påvirket)', english:'to affect / influence', example:'Ændringen kan påvirke familiernes hverdag.', difficulty:'intermediate' },
  { id:'v20', word:'overgangsordning (overgangsordninger, overgangsordningerne)', article:'en', english:'transition arrangement', example:'Familierne kan få en overgangsordning i de første måneder.', difficulty:'advanced' },

  // Day 3 — Nyhedsartikel (cykelsti)
  { id:'v21', word:'forbindelse (forbindelser, forbindelserne)', article:'en', english:'connection / link', example:'Stien skaber en sikker forbindelse til skolen og stationen.', difficulty:'intermediate' },
  { id:'v22', word:'sikkerhed (sikkerheden)', article:'en', english:'safety / security', example:'En sikker sti giver større sikkerhed for børnene.', difficulty:'beginner' },
  { id:'v23', word:'indgang (indgange, indgangene)', article:'en', english:'entrance', example:'Der mangler lys ved den østlige indgang til stien.', difficulty:'beginner' },
  { id:'v24', word:'belysning (belysningen)', article:'en', english:'lighting', example:'Kommunen skal undersøge belysningen ved indgangen.', difficulty:'intermediate' },
  { id:'v25', word:'miljø (miljøer, miljøerne)', article:'et', english:'environment', example:'Stien går gennem et naturområde, så miljøet skal beskyttes.', difficulty:'beginner' },
  { id:'v26', word:'fordel (fordele, fordelene)', article:'en', english:'advantage', example:'En fordel ved cykelstien er, at børn kan cykle sikkert.', difficulty:'beginner' },
  { id:'v27', word:'ulempe (ulemper, ulemperne)', article:'en', english:'disadvantage', example:'En ulempe er, at nogle parkeringspladser forsvinder.', difficulty:'beginner' },
  { id:'v28', word:'forbedre (forbedrer, forbedrede, har forbedret)', english:'to improve', example:'Kommunen vil forbedre lysforholdene på stien.', difficulty:'intermediate' },
  { id:'v29', word:'undgå (undgår, undgik, har undgået)', english:'to avoid', example:'Børnene kan nu undgå den farlige vej langs hovedvejen.', difficulty:'intermediate' },
  { id:'v30', word:'foreslå (foreslår, foreslog, har foreslået)', english:'to suggest / propose', example:'Miljøgruppen foreslår flere planter langs stien.', difficulty:'intermediate' },

  // Day 4 — Arbejdskommunikation (skader på udstyr)
  { id:'v31', word:'medarbejder (medarbejdere, medarbejderne)', article:'en', english:'employee', example:'Alle medarbejdere skal kende den nye rutine.', difficulty:'beginner' },
  { id:'v32', word:'skade (skader, skaderne)', article:'en', english:'damage / injury', example:'Skaden skal skrives i journalen samme dag.', difficulty:'beginner' },
  { id:'v33', word:'mærkat (mærkater, mærkaterne)', article:'et', english:'label / tag', example:'Sæt et rødt mærkat på maskinen, hvis den er i stykker.', difficulty:'intermediate' },
  { id:'v34', word:'journal (journaler, journalerne)', article:'en', english:'log / record', example:'Teamlederen kontrollerer journalen inden arbejdsdagens slutning.', difficulty:'intermediate' },
  { id:'v35', word:'godkende (godkender, godkendte, har godkendt)', english:'to approve', example:'Maskinen må først bruges igen, når teknikeren har godkendt den.', difficulty:'intermediate' },
  { id:'v36', word:'beskadiget (beskadiget, beskadigede)', english:'damaged', example:'En beskadiget maskine må ikke bruges.', difficulty:'intermediate' },
  { id:'v37', word:'ansvarlig (ansvarligt, ansvarlige) for', english:'responsible for', example:'Teamlederen er ansvarlig for at kontrollere journalen.', difficulty:'intermediate' },
  { id:'v38', word:'sikre (sikrer, sikrede, har sikret), at …', english:'to ensure that …', example:'Ledelsen vil sikre, at alle medarbejdere kender rutinen.', difficulty:'intermediate' },
  { id:'v39', word:'ændre (ændrer, ændrede, har ændret)', english:'to change', example:'Virksomheden ændrer rutinen fra næste uge.', difficulty:'beginner' },
  { id:'v40', word:'rutine (rutiner, rutinerne)', article:'en', english:'routine / procedure', example:'Den nye rutine blev indført efter tre uheld.', difficulty:'beginner' },

  // Day 5 — Hverdagsinformation (bibliotekets låneordning)
  { id:'v41', word:'låneordning (låneordninger, låneordningerne)', article:'en', english:'lending scheme', example:'Biblioteket åbner en ny låneordning for køkkenudstyr.', difficulty:'intermediate' },
  { id:'v42', word:'låntager (låntagere, låntagerne)', article:'en', english:'borrower', example:'Låntageren skal vise billed-ID og underskrive en aftale.', difficulty:'intermediate' },
  { id:'v43', word:'gebyr (gebyrer, gebyrerne)', article:'et', english:'fee / charge', example:'Forsinket tilbagelevering giver et gebyr på 25 kroner om dagen.', difficulty:'beginner' },
  { id:'v44', word:'forlænge (forlænger, forlængede, har forlænget)', english:'to extend (a loan, a deadline)', example:'Kan jeg forlænge lånet med tre dage?', difficulty:'intermediate' },
  { id:'v45', word:'tilbagelevering (tilbageleveringen)', article:'en', english:'return (of a borrowed item)', example:'Ved tilbagelevering kontrollerer biblioteket udstyret.', difficulty:'intermediate' },
  { id:'v46', word:'vejledning (vejledninger, vejledningerne)', article:'en', english:'instructions / guidance', example:'Læs vejledningen, før du bruger udstyret første gang.', difficulty:'beginner' },
  { id:'v47', word:'reservere (reserverer, reserverede, har reserveret)', english:'to reserve / book', example:'Udstyret kan ikke forlænges, hvis det er reserveret af en anden.', difficulty:'beginner' },
  { id:'v48', word:'aftale (aftaler, aftalerne)', article:'en', english:'agreement / appointment', example:'Du skal underskrive en låneaftale, når du henter udstyret.', difficulty:'beginner' },
  { id:'v49', word:'bevis (beviser, beviserne)', article:'et', english:'proof / evidence', example:'Medbring bevis for din adresse, når du henter udstyret.', difficulty:'beginner' },
  { id:'v50', word:'gyldig (gyldigt, gyldige)', english:'valid', example:'Dit billed-ID skal være gyldigt, og licensen er gyldig i et år.', difficulty:'intermediate' },

  // Day 6 — Offentlig bekendtgørelse (parkering, ansøgning og klage)
  { id:'v51', word:'ansøgning (ansøgninger, ansøgningerne)', article:'en', english:'application', example:'Ansøgningen kan udfyldes på kommunens hjemmeside.', difficulty:'intermediate' },
  { id:'v52', word:'indgive (indgiver, indgav, har indgivet)', english:'to submit / hand in (an application, a complaint)', example:'Klagen skal indgives senest 14 dage efter bøden.', difficulty:'advanced' },
  { id:'v53', word:'frist (frister, fristerne)', article:'en', english:'deadline', example:'Fristen for fornyelse er den 15. juni.', difficulty:'beginner' },
  { id:'v54', word:'overholde (overholder, overholdt, har overholdt)', english:'to meet / comply with (a deadline, a rule)', example:'Det er vigtigt at overholde fristen, ellers mister du licensen.', difficulty:'intermediate' },
  { id:'v55', word:'betingelse (betingelser, betingelserne)', article:'en', english:'condition / requirement', example:'En betingelse for licensen er, at bilen er registreret på adressen.', difficulty:'intermediate' },
  { id:'v56', word:'afgørelse (afgørelser, afgørelserne)', article:'en', english:'official decision / ruling', example:'Kommunen sender en afgørelse om din klage inden fire uger.', difficulty:'advanced' },
  { id:'v57', word:'krav (krav, kravene)', article:'et', english:'requirement / demand', example:'Der er et krav om gyldig licens i hele området.', difficulty:'intermediate' },
  { id:'v58', word:'licens (licenser, licenserne)', article:'en', english:'licence / permit', example:'Licensen gælder kun for én bil og kun i boligområdet.', difficulty:'beginner' },
  { id:'v59', word:'klage (klager, klagerne) — klage over', article:'en', english:'complaint — to complain about', example:'Du kan klage over bøden, hvis du havde en gyldig licens.', difficulty:'intermediate' },
  { id:'v60', word:'begrundelse (begrundelser, begrundelserne)', article:'en', english:'reasoning / justification', example:'Klagen skal indeholde nummerplade, dato og en begrundelse.', difficulty:'intermediate' },

  // Day 7 — Debatindlæg (argumentation og bindeord)
  { id:'v61', word:'påstand (påstande, påstandene)', article:'en', english:'claim / assertion', example:'Hans påstand er, at cykelstien bliver for dyr.', difficulty:'advanced' },
  { id:'v62', word:'argument (argumenter, argumenterne)', article:'et', english:'argument / reason', example:'Et stærkt argument er, at stien giver børn en sikker skolevej.', difficulty:'intermediate' },
  { id:'v63', word:'modargument (modargumenter, modargumenterne)', article:'et', english:'counterargument', example:'Et godt debatindlæg svarer også på et modargument.', difficulty:'advanced' },
  { id:'v64', word:'derfor', english:'therefore (verb comes right after: Derfor tager jeg …)', example:'Det regner. Derfor tager jeg bussen i dag.', difficulty:'beginner' },
  { id:'v65', word:'desuden', english:'moreover / besides (verb comes right after: Desuden mindsker den …)', example:'Stien hjælper børnene. Desuden mindsker den støj i området.', difficulty:'intermediate' },
  { id:'v66', word:'imidlertid', english:'however (verb comes right after at sentence start)', example:'Cykelstien er dyr. Den kan imidlertid give større sikkerhed.', difficulty:'advanced' },
  { id:'v67', word:'selvom', english:'although / even though', example:'Selvom vejbaner er nødvendige, bør kommunen også tænke på klimaet.', difficulty:'intermediate' },
  { id:'v68', word:'på grund af', english:'because of', example:'De handlende er bekymrede på grund af de færre parkeringspladser.', difficulty:'beginner' },
  { id:'v69', word:'konklusion (konklusioner, konklusionerne)', article:'en', english:'conclusion', example:'Til sidst kommer forfatterens konklusion.', difficulty:'intermediate' },
  { id:'v70', word:'høring (høringer, høringerne)', article:'en', english:'public consultation / hearing', example:'Borgere kan skrive kommentarer til høringen på hjemmesiden.', difficulty:'advanced' },
]

const vocabularyById = new Map(fvu4Vocabulary.map(card => [card.id, card]))

const dayVocabularyIds: Record<number, string[]> = {
  1: ['v01','v02','v03','v04','v05','v06','v07','v08','v09','v10'],
  2: ['v11','v12','v13','v14','v15','v16','v17','v18','v19','v20'],
  3: ['v21','v22','v23','v24','v25','v26','v27','v28','v29','v30'],
  4: ['v31','v32','v33','v34','v35','v36','v37','v38','v39','v40'],
  5: ['v41','v42','v43','v44','v45','v46','v47','v48','v49','v50'],
  6: ['v51','v52','v53','v54','v55','v56','v57','v58','v59','v60'],
  7: ['v61','v62','v63','v64','v65','v66','v67','v68','v69','v70'],
}

export function getFvu4VocabularyForDay(day: number): VocabularyCard[] {
  return (dayVocabularyIds[day] || []).map(id => vocabularyById.get(id)).filter((card): card is VocabularyCard => Boolean(card))
}
