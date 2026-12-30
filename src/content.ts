import { fvu4Vocabulary } from './data/vocabulary'
import { day1Replacement } from './data/day1-replacement'
import { remainingPracticeDays } from './data/days2-7'
import type { ChoiceQuestion, PracticeDay, ReadingQuestion } from './types'

const q = (
  id: string,
  category: 'reading' | 'technique' | 'spelling',
  prompt: string,
  options: [string, string, string],
  answer: number,
  explanation: string,
  tags: string[],
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner',
): ChoiceQuestion => ({
  id, moduleId: 'fvu-trin-4', category, day: 1, difficulty, tags, prompt, options, answer, explanation,
})

const reading = (
  id: string,
  prompt: string,
  options: [string, string, string],
  answer: number,
  explanation: string,
  kind: 'multiple' | 'short',
  accepted?: string[],
): ReadingQuestion => ({
  ...q(id, 'reading', prompt, options, answer, explanation, ['læseforståelse', 'officielt-brev'], 'beginner'),
  kind,
  accepted,
})

const passage = `Kære borger i Højby Kommune. Kommunen har indført nye tider for aflevering af papir og emballage på genbrugspladsen. Fra mandag den 2. marts skal pladsen være åben mandag til fredag fra kl. 14.00 til 18.00. I weekenden er den åben lørdag og søndag fra kl. 09.00 til 16.00. Store møbler kan kun afleveres efter forudgående booking på kommunens hjemmeside eller ved telefonisk henvendelse i åbningstiden. Hvis du kommer uden aftale, kan personalet ikke altid modtage møblerne. Medbring billed-ID og bevis for boligadresse i kommunen. Afleveringen er gratis for privatpersoner, men erhvervsvirksomheder betaler en afgift. Kommunen beder borgerne sortere affald hjemme, før de kommer til pladsen. Det gør transport og genanvendelse nemmere og giver mindre ventetid. Håndværksaffald, farligt affald og batterier skal afleveres i de særlige områder. Spørg personalet, hvis du er i tvivl. Du kan finde åbningstider, kort og regler på kommunens hjemmeside. Bemærk, at pladsen er lukket på helligdage og ved frostvejr, hvis sikkerheden ikke kan sikres. Hvis du har spørgsmål om en særlig affaldstype, kan du ringe til kommunen før besøget. Personalet kan forklare, hvor tingene skal lægges, men kan ikke transportere tungt affald for borgerne. Nogle dage kan der være ekstra ventetid i slutningen af måneden. Kommunen opfordrer derfor til at komme uden for spidsbelastningen, hvis det er muligt. Hjælpemidler til funktionsevnebegrænsede borgere er tilgængelige ved indgangen.`

const readingQuestions: ReadingQuestion[] = [
  reading('fvu4-d1-r01', 'Hvad skal en borger medbringe til genbrugspladsen?', ['Billed-ID og boligadresse', 'Kun en kvittering', 'Kontant betaling'], 0, 'Teksten siger billed-ID og bevis for boligadresse.', 'multiple'),
  reading('fvu4-d1-r02', 'Hvornår er pladsen åben i weekenden?', ['Kl. 09.00–16.00', 'Kl. 14.00–18.00', 'Kl. 08.00–12.00'], 0, 'Weekendens åbningstid er kl. 09.00–16.00.', 'multiple'),
  reading('fvu4-d1-r03', 'Hvad skal borgerne gøre, før de kommer til pladsen?', ['Sortere affald hjemme', 'Ring til kommunen', 'Betale en afgift'], 0, 'Teksten opfordrer til at sortere affald hjemme.', 'short', ['sortere affald hjemme', 'sortere affaldet hjemme', 'sortere affald hjemme før besøget']),
  reading('fvu4-d1-r04', 'Hvad skal man gøre med store møbler?', ['Booke på forhånd', 'Aflever dem uden aftale', 'Bring dem kun om søndagen'], 0, 'Store møbler kræver forudgående booking.', 'short', ['booke på forhånd', 'bestille en tid på forhånd', 'booke en tid på forhånd', 'forudgående booking']),
  reading('fvu4-d1-r05', 'Hvor finder man åbningstider og regler?', ['Kommunens hjemmeside', 'Hos politiet', 'I lokalavisen'], 0, 'Teksten henviser til kommunens hjemmeside.', 'multiple'),
]

const technique: ChoiceQuestion[] = [
  q('fvu4-d1-t01', 'technique', 'Først skal du finde tekstens ___.', ['hovedbudskab', 'småord', 'fødselsdag'], 0, 'Hovedbudskabet giver et hurtigt overblik.', ['læseteknik', 'hovedbudskab'], 'beginner'),
  q('fvu4-d1-t02', 'technique', 'Overskriften hjælper dig med at forudsige tekstens ___.', ['emne', 'stavefejl', 'betydning'], 0, 'Overskriften giver en forventning om tekstens emne.', ['læseteknik', 'overskrift'], 'beginner'),
  q('fvu4-d1-t03', 'technique', 'Signalordet “derfor” viser en ___.', ['følge', 'person', 'adresse'], 0, '“Derfor” viser, at noget er en følge af noget andet.', ['læseteknik', 'signalord'], 'beginner'),
  q('fvu4-d1-t04', 'technique', 'Når et ord er ukendt, kan du læse hele ___.', ['sætningen', 'teksten over', 'ordet'], 0, 'Sætningen giver ofte nok kontekst til at forstå ordet.', ['læseteknik', 'kontekst'], 'beginner'),
  q('fvu4-d1-t05', 'technique', 'Hovedpunktet er vigtigere end en ___.', ['detalje', 'overskrift', 'følelse'], 0, 'Hovedpunktet bærer teksten; detaljer understøtter det.', ['læseteknik', 'detalje'], 'beginner'),
  q('fvu4-d1-t06', 'technique', 'Datoer hjælper dig med at forstå ___.', ['tidsforhold', 'bogstaver', 'emner'], 0, 'Datoer viser, hvornår oplysninger gælder.', ['læseteknik', 'dato'], 'intermediate'),
  q('fvu4-d1-t07', 'technique', 'Afsenderen er den, der ___ beskeden.', ['sender', 'modtager', 'skriver overskriften'], 0, 'Afsenderen sender beskeden eller informationen.', ['læseteknik', 'afsender'], 'beginner'),
  q('fvu4-d1-t08', 'technique', 'En liste gør oplysninger lette at ___.', ['finde', 'skjule', 'ændre'], 0, 'Lister organiserer oplysninger i tydelige punkter.', ['læseteknik', 'liste'], 'beginner'),
  q('fvu4-d1-t09', 'technique', 'Efter du har fundet svaret, skal du ___ det i teksten.', ['kontrollere', 'slette', 'ændre'], 0, 'Kontrol i teksten sikrer, at svaret passer til oplysningerne.', ['læseteknik', 'kontrol'], 'beginner'),
  q('fvu4-d1-t10', 'technique', 'En officiel tekst kommer fra en myndighed eller ___.', ['institution', 'privat dagbog', 'sociale medier'], 0, 'En officiel tekst kommer fra en myndighed eller institution.', ['læseteknik', 'officiel-tekst'], 'intermediate'),
]

const spelling: ChoiceQuestion[] = [
  q('fvu4-d1-s01', 'spelling', 'Vælg den rigtige stavemåde.', ['aflevering', 'aflevring', 'aflevereing'], 0, '“Aflevering” skrives med v og er korrekt.', ['stavning', 'aflevering'], 'beginner'),
  q('fvu4-d1-s02', 'spelling', 'Vælg den rigtige sammensætning.', ['genbrugsplads', 'genbrugs plads', 'genbrugspladse'], 0, '“Genbrugsplads” er ét ord.', ['stavning', 'sammensætning'], 'beginner'),
  q('fvu4-d1-s03', 'spelling', 'Hvilken -ende form passer i “De ___ medarbejdere kan hjælpe”?', ['arbejdende', 'arbejdede', 'arbeidenede'], 0, '“Arbejdende” er den korrekte -ende form.', ['stavning', '-ende'], 'intermediate'),
  q('fvu4-d1-s04', 'spelling', 'Vælg den rigtige stavemåde.', ['afdeling', 'afdelning', 'afdelingen'], 0, '“Afdeling” skrives med d.', ['stavning', 'd/t'], 'beginner'),
  q('fvu4-d1-s05', 'spelling', 'Hvilket ord har dobbelt konsonant?', ['middag', 'midag', 'mittag'], 0, '“Middag” har dobbelt d.', ['stavning', 'dobbelt-konsonant'], 'beginner'),
  q('fvu4-d1-s06', 'spelling', 'Vælg den rigtige bestemt form.', ['hjemmesiden', 'hjemmeside', 'hjemmesider'], 0, '“Hjemmesiden” er bestemt form ental.', ['stavning', 'bøjning'], 'beginner'),
  q('fvu4-d1-s07', 'spelling', 'Vælg den rigtige sammensætning.', ['afhentningssted', 'afhentnings sted', 'afhentingssted'], 0, '“Afhentningssted” er ét ord med dobbelt n.', ['stavning', 'sammensætning'], 'intermediate'),
  q('fvu4-d1-s08', 'spelling', 'Vælg den rigtige fremmedstavning.', ['chauffør', 'chaufør', 'chaufføre'], 0, '“Chauffør” følger den danske stavning af dette fremmedord.', ['stavning', 'fremmedstavning'], 'intermediate'),
  q('fvu4-d1-s09', 'spelling', 'Vælg den rigtige sætning.', ['Vi sender beskeden klokken otte.', 'Vi sender beskeden klokken åtte.', 'Vi sender beskeden klokken ottte.'], 0, '“Klokken otte” er korrekt.', ['stavning', 'talord'], 'beginner'),
  q('fvu4-d1-s10', 'spelling', 'Vælg den rigtige stavemåde.', ['information', 'informasjon', 'informationn'], 0, '“Information” skrives med t og kun ét n i slutningen.', ['stavning', 'fremmedstavning'], 'intermediate'),
]

const modelAnswer = `Kære Kommune

Jeg skriver, fordi jeg ikke kan finde kvitteringen for affald, som jeg afleverede på genbrugspladsen den 12. marts. Jeg har brug for en kopi, fordi jeg skal sende den videre til mit forsikringsselskab. Jeg husker datoen, klokkeslættet og mit besøg ved aflevering. Jeg kan også beskrive, hvilken type affald jeg afleverede.

Jeg har vedlagt mit billed-ID og mine kontaktoplysninger. Kan I hjælpe mig med at finde besøget i jeres system og sende en kopi af kvitteringen? Hvis systemet ikke kan finde den, vil jeg gerne høre, hvad I ellers kan gøre. Jeg kan sende flere oplysninger, hvis det er nødvendigt.

Jeg håber, I kan svare senest den 30. marts. Hvis I har brug for en adresse eller en anden dokumentation, kan I kontakte mig på telefon eller e-mail.

Med venlig hilsen
[Dit navn]`

const day1: PracticeDay = {
  id: 'fvu4-day1',
  moduleId: 'fvu-trin-4',
  day: 1,
  title: 'Officielt brev',
  level: 'Grundlæggende',
  textType: 'Officielt brev',
  passage,
  readingQuestions,
  technique,
  spelling,
  prep: {
    purpose: 'Anmode kommunen om hjælp og en kopi af en kvittering.',
    recipient: 'Kommunens sagsbehandler',
    points: ['Situation', 'Hvad der mangler', 'Hvad du ønsker', 'Frist'],
    structure: ['Hilsen', 'Kort problem', 'Ønske', 'Begrundelse', 'Afslutning'],
    example: 'Jeg mangler kvitteringen fra mit besøg på genbrugspladsen.',
    planningNotes: 'Modtager: kommunens sagsbehandler. Formål: få en kopi. Hovedpunkter: dato og tidspunkt, type affald, kontaktoplysninger, ønsket svar senest den 30. marts.',
  },
  writingPrompt: 'Du har mistet en kvittering for affald, som du afleverede på genbrugspladsen. Skriv til kommunen og bed om hjælp. Forklar situationen, hvad du mangler, og hvad du ønsker kommunen gør.',
  modelAnswer,
  criteria: ['Besvarer prompten', 'Bruger passende tone', 'Giver relevante detaljer', 'Har klar struktur', 'Holder 120-150 ord'],
  vocabulary: fvu4Vocabulary,
}

export const practiceDays: PracticeDay[] = [day1Replacement, ...remainingPracticeDays]
