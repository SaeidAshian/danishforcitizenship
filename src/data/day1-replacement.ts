import type { ChoiceQuestion, PracticeDay, ReadingQuestion } from '../types'
import { getFvu4VocabularyForDay } from './vocabulary'

const moduleId = 'fvu-trin-4'

const reading = (id:string,prompt:string,options:[string,string,string],answer:number,explanation:string,kind:'multiple'|'short'='multiple',accepted?:string[]):ReadingQuestion =>
  ({ id, moduleId, category:'reading', day:1, difficulty:'beginner', tags:['læseforståelse'], prompt, options, answer, explanation, kind, accepted })

const choice = (id:string,category:'technique'|'spelling',prompt:string,options:[string,string,string],answer:number,explanation:string,tags:string[]):ChoiceQuestion =>
  ({ id,moduleId,category,day:1,difficulty:'beginner',tags,prompt,options,answer,explanation })

const readingQuestions: ReadingQuestion[] = [
  reading('fvu4-d1-r01','Hvad er nyt fra den 1. marts?',['Man skal booke tid digitalt.','Vaskeriet flytter til en anden bygning.','Det bliver gratis at vaske.'],0,'“Fremover booker du på beboernes hjemmeside eller på skærmen.” Fremover means from now on.'),
  reading('fvu4-d1-r02','Din tid begynder kl. 10.00, men du er ikke kommet. Hvornår må en anden overtage tiden?',['Efter kl. 10.20.','Med det samme kl. 10.00.','Først kl. 13.00.'],0,'The rule is 20 minutes after your time starts. 13.00 is when the three hours end.'),
  reading('fvu4-d1-r03','Du afbestiller din tid én time før. Hvad sker der?',['Du skal betale 25 kr.','Det er gratis.','Du mister din nøglebrik.'],0,'It is only free “mindst to timer før”. Ellers means otherwise; one hour is too late.'),
  reading('fvu4-d1-r04','Hvordan betaler man for at vaske?',['Sammen med huslejen.','Med mønter i maskinen.','Kontant på kontoret.'],0,'“Pengene bliver trukket sammen med huslejen.” You do not use coins any more.','short',['husleje','sammen med huslejen','betaler sammen med huslejen']),
  reading('fvu4-d1-r05','Hvem kan hjælpe dig med det nye system?',['Viceværten i vaskeriet.','Boligforeningens formand.','En medarbejder på kontoret.'],0,'Look under “Brug for hjælp?”. En vicevært is a caretaker. Står klar means is ready to help.','short',['vicevært','viceværten','viceværten kan hjælpe','viceværten i vaskeriet']),
]

const technique: ChoiceQuestion[] = [
  choice('fvu4-d1-t01','technique','Kan du ___ mig nummeret på din læge?',['sende','sænke','sinke'],0,'Sende = send. Sænke = lower. Sinke = delay.',['læseteknik','similar-words']),
  choice('fvu4-d1-t02','technique','Jeg har ___ min pung på bordet.',['lagt','lavt','ligget'],0,'Lægge, har lagt = put something down. Lavt = low. Har ligget = has been lying.',['læseteknik','similar-words']),
  choice('fvu4-d1-t03','technique','Der er meget ___ på vejene mellem kl. 7 og 9.',['trafik','taktik','teknik'],0,'Trafik = traffic. Taktik = tactics. Teknik = technique.',['læseteknik','similar-words']),
  choice('fvu4-d1-t04','technique','Min bror er ___ end mig. Han er 40, og jeg er 32.',['ældre','ældste','elsker'],0,'Ældre end = older than. Ældste = oldest. Elsker = loves.',['læseteknik','similar-words']),
  choice('fvu4-d1-t05','technique','Vil du ___ døren efter dig? Det trækker.',['lukke','lokke','lykke'],0,'Lukke = close. Lokke = tempt. Lykke = happiness.',['læseteknik','similar-words']),
  choice('fvu4-d1-t06','technique','Jeg kan ikke komme i morgen, ___ jeg skal til tandlæge.',['fordi','derfor','selvom'],0,'Fordi gives the reason. Derfor gives the result. Selvom = although.',['læseteknik','linking-words']),
  choice('fvu4-d1-t07','technique','Kommunen har sendt dig et brev. Du skal ___ på det inden fredag.',['svare','spare','sværge'],0,'Svare på et brev = answer a letter. Spare = save money. Sværge = swear.',['læseteknik','similar-words']),
  choice('fvu4-d1-t08','technique','Vi skal ___ flybilletterne i god tid.',['bestille','bestå','beskytte'],0,'Bestille = order or book. Bestå = pass an exam. Beskytte = protect.',['læseteknik','similar-words']),
  choice('fvu4-d1-t09','technique','Børnene skal have ___ på, når de cykler.',['hjelm','hjemme','hjul'],0,'Hjelm = helmet. Hjemme = at home. Hjul = wheel.',['læseteknik','similar-words']),
  choice('fvu4-d1-t10','technique','Det er ___ at parkere foran porten.',['forbudt','forbundet','forbedret'],0,'Forbudt = not allowed. Forbundet = connected. Forbedret = improved.',['læseteknik','similar-words']),
]

const spelling: ChoiceQuestion[] = [
  choice('fvu4-d1-s01','spelling','Du må ikke ___ din nøgle.',['glemme','gleme','glæmme'],0,'The e is short, so the m is double: glemme.',['stavning','double-consonants']),
  choice('fvu4-d1-s02','spelling','___ på vores vej er meget gamle.',['Husene','Husende','Husne'],0,'Husene = the houses. -ene means “the” + plural.',['stavning','ene-ende']),
  choice('fvu4-d1-s03','spelling','Han glemte sin ___ i bussen.',['madpakke','mad pakke','madpake'],0,'Mad + pakke = one word. Keep the double k from pakke.',['stavning','compound-words']),
  choice('fvu4-d1-s04','spelling','Skriv din ___ og dit postnummer.',['adresse','addresse','adrese'],0,'Danish adresse has one d and double s. English has double d.',['stavning','foreign-patterns']),
  choice('fvu4-d1-s05','spelling','Hun ___ i København.',['bor','bo','bår'],0,'At bo, hun bor. In the present tense the verb ends in -r.',['stavning','common-mistakes']),
  choice('fvu4-d1-s06','spelling','Min datter har fået mange nye ___ i klassen.',['venner','vener','vænner'],0,'En ven, flere venner: double n. Vænner comes from vænne sig til = get used to.',['stavning','double-consonants']),
  choice('fvu4-d1-s07','spelling','Filmen var både sjov og ___.',['spændende','spændene','spænnende'],0,'Spændende = exciting. It ends in -ende and keeps the silent d in spænd-ende.',['stavning','ene-ende']),
  choice('fvu4-d1-s08','spelling','Læg brevet i ___.',['postkassen','post kassen','postekassen'],0,'Post + kasse = one word, with no extra letter.',['stavning','compound-words']),
  choice('fvu4-d1-s09','spelling','Jeg er begyndt på et ___ i regnskab.',['kursus','cursus','kurssus'],0,'Danish writes k here, and there is only one s in the middle: kursus.',['stavning','foreign-patterns']),
  choice('fvu4-d1-s10','spelling','Jeg ved ikke, ___ han arbejder.',['hvor','vor','hvår'],0,'The h is silent, but you must write it: hvor, hvad, hvem, hvornår.',['stavning','common-mistakes']),
]

export const day1Replacement: PracticeDay = {
  id:'fvu4-day1',
  moduleId,
  day:1,
  title:'Beskeder i hverdagen',
  level:'Grundlæggende',
  textType:'Hverdagsinformation',
  passage:`Fra mandag den 1. marts 2027 skal du booke tid i vaskeriet på en ny måde. Den gamle tavle bliver taget ned. Fremover booker du på beboernes hjemmeside eller på skærmen ved døren til vaskeriet.

Sådan gør du

1. Log ind med dit lejlighedsnummer og den kode, du får i din postkasse inden den 20. februar.
2. Vælg dag, tid og maskine. Du kan booke op til 14 dage frem.
3. Hold din nøglebrik op foran skærmen, når du kommer. Så starter din tid.

Regler

Hver lejlighed kan højst have to bookede tider ad gangen. En tid varer tre timer. Hvis du ikke er kommet senest 20 minutter efter, at din tid er begyndt, må en anden beboer overtage den.

Kan du ikke bruge din tid, skal du afbestille den. Det er gratis, hvis du gør det mindst to timer før. Ellers koster det 25 kr., som bliver lagt oven i din næste husleje.

Priser

Det koster 18 kr. at vaske og 8 kr. at bruge tørretumbleren i en halv time. Pengene bliver trukket sammen med huslejen, så du skal ikke længere bruge mønter.

Brug for hjælp?

Vi ved, at det kan være svært at lære et nyt system. Derfor står viceværten klar i vaskeriet onsdag den 24. og torsdag den 25. februar kl. 16-18. Her kan du prøve systemet og stille spørgsmål.

Har du mistet din nøglebrik, kan du købe en ny på kontoret for 100 kr.

Venlig hilsen
Boligforeningen Skovkanten`,
  readingQuestions,
  technique,
  spelling,
  prep:{
    purpose:'Fortælle om støjen og undskylde.',
    recipient:'Naboerne i opgangen',
    points:['Hvad skal ske?','Hvornår?','Undskyld og hjælp','Kontakt'],
    structure:['Nyhed','Detaljer','Undskyld','Kontakt'],
    example:'Jeg bor på anden sal til venstre, og i næste uge får jeg nyt køkken.',
    planningNotes:'Start med nyheden, derefter detaljerne. Sig undskyld, når læseren ved hvad det drejer sig om. Slut med, hvordan naboerne kan kontakte dig.',
  },
  writingPrompt:'Du får nyt køkken, og håndværkerne larmer i en uge. Skriv en besked til dine naboer. Fortæl, hvad der skal ske, og hvornår. Undskyld for støjen, og fortæl, hvad du gør for at hjælpe. Skriv, hvordan naboerne kan kontakte dig.',
  modelAnswer:`Kære naboer

Jeg bor på anden sal til venstre, og i næste uge får jeg nyt køkken. Derfor vil der desværre være en del støj i opgangen.

Håndværkerne arbejder fra mandag den 11. januar til fredag den 15. januar. De begynder kl. 8 og slutter senest kl. 16. Det larmer mest om mandagen, for der river de det gamle køkken ned. De andre dage bliver det mere roligt.

Jeg er ked af, at det giver problemer for jer. Jeg har bedt håndværkerne om at holde pause mellem kl. 12 og 13, så små børn kan sove til middag. De gør også trappen ren hver dag, før de går hjem.

Hvis I har spørgsmål, er I velkomne til at banke på min dør efter kl. 17. I kan også ringe eller skrive til mig på 12 34 56 78.

Tak for jeres tålmodighed.

Venlig hilsen
Leila Karimi, 2. tv.`,
  criteria:['Fortæller hvad der sker, hvor og hvornår','Undskylder og fortæller hvad der gøres for at hjælpe','Skriver hvordan naboerne kan kontakte mig','Har klar struktur','Holder 120-150 ord'],
  vocabulary:getFvu4VocabularyForDay(1),
}
