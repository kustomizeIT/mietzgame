const noop=()=>{};
const ctxStub=new Proxy({},{get:(t,k)=>{if(k==='createLinearGradient')return()=>({addColorStop:noop});return typeof k==='string'?noop:undefined;},set:()=>true});
const elStub=()=>({classList:{add:noop,remove:noop,toggle:noop},style:{},addEventListener:noop,textContent:'',innerHTML:'',appendChild:noop,remove:noop,getContext:()=>ctxStub,width:0,height:0});
const elements={};
global.document={body:{appendChild:()=>{},remove:()=>{}},getElementById:id=>elements[id]||(elements[id]=elStub()),createElement:()=>elStub(),querySelectorAll:()=>[]};
global.window=global;
global.innerWidth=900;global.innerHeight=1600;global.devicePixelRatio=1;
global.addEventListener=noop;
global.matchMedia=()=>({matches:false});
global.Image=class{set src(v){this.complete=true;this.naturalWidth=220;}};
global.requestAnimationFrame=noop;
global.Audio = class { constructor(src){ this.src = src; this.loop = false; this.volume = 1; this.paused = true; } play(){ this.paused = false; return Promise.resolve(); } pause(){ this.paused = true; } };
global.localStorage = { _d: {}, getItem(k) { return this._d[k] || null; }, setItem(k, v) { this._d[k] = String(v); } };

"use strict";
const LEVELS = [
["                                                                                                                                                                          ",
"                                                                                                                                                                          ",
"                                                                                                                                                                          ",
"                                                                                                                                                                          ",
"                                                                                                                                                                          ",
"                                                            ff                                                                                                            ",
"                         ff                                                              ff         ff                    f                                               ",
"                               ff                          ===                                                                        ff             ff            ff     ",
"         fff            ===                 ff                   ff                fff  ===        ===               ff  ===                                              ",
"                              ====                                      fff                            f                             ===   f        ===           ===     ",
"      Q ====   Q           Q               ===                  ===           Q   ====             Q                ===                                              Q    ",
"   fff                                                                  m                             ===                                 ===                             ",
"  P         e               e               e                 e                 e                 e                 e               e               e                 G   ",
"###################   #############    #############    #############       #############    #############    #############    #############    #############   ##########",
"###################   #############    #############    #############       #############    #############    #############    #############    #############   ##########"],
["                                                                                                                                                                                                        ",
"                                                                                                                                                                                                        ",
"                                                                                                                                                                                                        ",
"                                                                                                                                                                                                        ",
"                                                                                                                                                                                                        ",
"                           f                              f                               f                                f                              f                                f            ",
"                                         f                             f                                f                             f                               f                                 ",
"          f          f    ===                         f  ===                          f  ====                         f   ===                        f   ===                         f    ===           ",
"          ===                       f   ====   f              f       ===   f                    f     ===   f                   f   ===   f                    f    ===   f                    f       ",
"                    ====                             ===                             ===                             ===                            ===                             ====                ",
"     ====               Q          ===   Q    ===         Q  ===  m       Q===            Q     ===      Q  ===          Q      ===     Q ===           Q      ===        ===            Q     ===      ",
"      ff                       m                                                                                 m                              m                                                       ",
"  P            e                      e                     e                         e                   e                              e                              e                   B        G  ",
"###############   ############   ###############   ##############   ############   #############   #############   ############   #############   #############   #############   ######################",
"###############   ############   ###############   ##############   ############   #############   #############   ############   #############   #############   #############   ######################"]
];
let LEVEL = LEVELS[0];
let curLevel = 0;
const THEMES = [
  { sky1: "#dff2e7", sky2: "#b8e4cf", grassTop: "#8CC9A5", grassTopD: "#6FAE8A", grassLite: "#a7dbbf", hill1: "rgba(140,201,165,.45)", hill2: "rgba(92,225,230,.35)", cloud: "rgba(255,255,255,.8)" },
  { sky1: "#c7d4ea", sky2: "#7f93b8", grassTop: "#8CC9A5", grassTopD: "#5e8f78", grassLite: "#7db99a", hill1: "rgba(90,110,150,.4)", hill2: "rgba(120,140,180,.35)", cloud: "rgba(255,255,255,.25)" }
];
const QUIZ = [{"id":"F01","diff":"Leicht","kracher":false,"q":"Was ist ein großes Sprachmodell (LLM) im Kern?","opts":["Eine Datenbank mit vorgefertigten Antworten","Ein Programm, das Text als Fortsetzung vorhersagt, basierend auf Wahrscheinlichkeiten aus Trainingsdaten","Eine Suchmaschine, die das Internet in Echtzeit durchsucht","Ein System, das ausschließlich Texte übersetzt"],"a":"Ein Programm, das Text als Fortsetzung vorhersagt, basierend auf Wahrscheinlichkeiten aus Trainingsdaten","expl":"Ein LLM berechnet für jedes Textstück, welches folgende Worte wahrscheinlich sind. Es speichert keine Antworten als Einträge, sondern Muster."},{"id":"F02","diff":"Leicht","kracher":true,"q":"Was ist eine Halluzination im Kontext von KI?","opts":["Das Modell stürzt bei bestimmten Fragen ab","Das Modell weigert sich zu antworten","Das Modell erzeugt falsche, aber sehr überzeugend klingende Aussagen","Das Modell wiederholt die Frage des Nutzers endlos"],"a":"Das Modell erzeugt falsche, aber sehr überzeugend klingende Aussagen","expl":"Halluzinationen entstehen, weil das Modell plausible Fortsetzungen generiert, nicht Wahrheit prüft. Falsche Fakten können dabei absolut glaubwürdig wirken."},{"id":"F03","diff":"Leicht","kracher":false,"q":"Was ist ein Prompt?","opts":["Die Eingabe oder Anweisung, die man einem KI-Modell gibt","Die Antwort des KI-Modells","Der Speicherort der Trainingsdaten","Die Rechenleistung, die für die Anfrage nötig ist"],"a":"Die Eingabe oder Anweisung, die man einem KI-Modell gibt","expl":"Der Prompt ist die Nutzeroberfläche zum Modell."},{"id":"F04","diff":"Leicht","kracher":true,"q":"Was beeinflusst die Qualität einer KI-Antwort oft mehr als die Wahl des Modells?","opts":["Der Preis des Modells","Die Qualität des Prompts: klare Aufgabe, klares Ziel, klare Regeln","Die Farbe der Benutzeroberfläche","Die Anzahl der Nutzer des Tools"],"a":"Die Qualität des Prompts: klare Aufgabe, klares Ziel, klare Regeln","expl":"Wer klar sagt, was er will, bekommt, was er braucht. Die KI fordert Klarheit zurück."},{"id":"F05","diff":"Leicht","kracher":false,"q":"Was sind Token bei Sprachmodellen?","opts":["Ein Zahlungsmittel für API-Nutzung","Sicherheitszertifikate der Anbieter","Kleine Textabschnitte, in die Sprache zerlegt wird und die das Modell verarbeitet","Die Anzahl der Netzwerkschichten"],"a":"Kleine Textabschnitte, in die Sprache zerlegt wird und die das Modell verarbeitet","expl":"Modelle arbeiten nicht mit ganzen Sätzen, sondern mit Token (Wörter oder Wortteile). Auch die Abrechnung läuft über Token."},{"id":"F06","diff":"Leicht","kracher":true,"q":"Ein Sprachmodell wurde vor zwei Jahren trainiert und hat keinen Internetzugriff. Was weiß es über gestern?","opts":["Nichts. Ohne aktuelle Quellen endet sein Wissen am Trainingsstichtag","Alles, denn es lernt aus jedem Gespräch weiter","Die Wahrheit, denn Trainingsdaten sind immer aktuell","Es kann es erraten, da Modelle Muster kennen"],"a":"Nichts. Ohne aktuelle Quellen endet sein Wissen am Trainingsstichtag","expl":"Aktualität erfordert Zusatzmechanismen wie Websuche. Nicht jeder Chatbot, der aktuell wirkt, hat sie wirklich."},{"id":"F07","diff":"Mittel","kracher":false,"q":"Warum gibt eine KI bei identischer Frage manchmal unterschiedliche Antworten?","opts":["Das passiert nicht, die Ausgabe ist immer identisch","Weil das Modell sich bei jedem Gespräch neu trainiert","Weil die Server unterschiedlich konfiguriert sind","Weil die Ausgabe stochastisch ist: das Modell wählt aus Wahrscheinlichkeiten, und Einstellungen wie die Temperatur beeinflussen die Auswahl"],"a":"Weil die Ausgabe stochastisch ist: das Modell wählt aus Wahrscheinlichkeiten, und Einstellungen wie die Temperatur beeinflussen die Auswahl","expl":"Bei jedem Wort wird aus Wahrscheinlichkeiten gewählt. Mehr Variation kann bedeuten: kreativer, aber auch fehleranfälliger."},{"id":"F08","diff":"Leicht","kracher":false,"q":"Was macht generative KI anders als klassische Software?","opts":["Sie ist immer genauer","Sie benötigt keine Trainingsdaten","Sie arbeitet nur mit Zahlen","Sie erzeugt neue Inhalte wie Text, Bilder, Audio oder Code, statt nur zu sortieren oder vorherzusagen"],"a":"Sie erzeugt neue Inhalte wie Text, Bilder, Audio oder Code, statt nur zu sortieren oder vorherzusagen","expl":"Klassische Software folgt festen Regeln. Generative KI erschafft Inhalte, die vorher so nicht existierten."},{"id":"F09","diff":"Leicht","kracher":false,"q":"Was bedeutet maschinelles Lernen (im einfachsten Sinne)?","opts":["Ein Programm wird für jeden Einzelfall explizit programmiert","Ein System lernt Muster aus Beispieldaten, statt nur fest einprogrammierte Regeln zu befolgen","Ein System kopiert Daten aus dem Internet","Ein Mensch lernt mit Hilfe eines Computers"],"a":"Ein System lernt Muster aus Beispieldaten, statt nur fest einprogrammierte Regeln zu befolgen","expl":"Deshalb hängt die Qualität einer KI stark von ihren Trainingsdaten ab."},{"id":"F10","diff":"Leicht","kracher":true,"q":"Was ist der Unterschied zwischen einem Chat und einem Agenten?","opts":["Keiner, beides dasselbe","Ein Chat ist immer besser als ein Agent","Ein Chat antwortet, wenn man fragt — ein Agent arbeitet von allein, zum Beispiel nach Zeitplan oder Ereignis","Ein Agent braucht keine Anweisungen"],"a":"Ein Chat antwortet, wenn man fragt — ein Agent arbeitet von allein, zum Beispiel nach Zeitplan oder Ereignis","expl":"Chat ≠ Arbeitsplatz. Ein Chat antwortet — ein Agent arbeitet. Für Spielereien reicht der Chat, für Arbeit nicht.  ---  ## Kategorie 2: Skills, Sessions und Agenten (F11 bis F20)"},{"id":"F11","diff":"Leicht","kracher":false,"q":"Was ist ein Skill im KI-Kontext?","opts":["Das Handbuch, in dem steht, was der Agent tun soll, wie und mit welchen Regeln","Die Rechenleistung des Servers","Eine verdiente Auszeichnung im Computerspiel","Der Chatverlauf mit dem Modell"],"a":"Das Handbuch, in dem steht, was der Agent tun soll, wie und mit welchen Regeln","expl":"Ein Skill ist eine einfache Textdatei: lesbar, korrigierbar, bleibt dauerhaft. Gold wert und nachvollziehbar."},{"id":"F12","diff":"Leicht","kracher":false,"q":"Was ist eine Session?","opts":["Der Schreibtisch, an dem der Agent arbeitet — und der am Ende abgeräumt wird","Ein Speicher, der für immer erhalten bleibt","Das Handbuch des Agenten","Ein Linden-Dollar in virtuellen Spielen"],"a":"Der Schreibtisch, an dem der Agent arbeitet — und der am Ende abgeräumt wird","expl":"Was nicht im Handbuch (Skill) steht, ist mit der Session oder dem Chat weg. Kein Zugriff auf deine Dateien, kein Gedächtnis, keine Wiederholung von selbst."},{"id":"F13","diff":"Leicht","kracher":false,"q":"Was ist ein Agent im KI-Kontext?","opts":["Ein Virus, das sich selbst verbreitet","Eine App, die nur Termine verwaltet","Der Hersteller des Modells","Der Mitarbeiter: liest das Handbuch (Skill) und legt los"],"a":"Der Mitarbeiter: liest das Handbuch (Skill) und legt los","expl":"Der Agent braucht klare Anweisungen — wie ein guter Werksstudent. Wer ihn an die Hand nimmt, bekommt einen zuverlässigen Partner."},{"id":"F14","diff":"Mittel","kracher":true,"q":"Davids erster Verkaufs-Agent (28 Artikel) funktionierte super — und starb dann. Was war die Kernursache?","opts":["Das Modell war defekt","Zu viel Wissen lag nur in der Session; der Skill war unvollständig dokumentiert — als die Session starb, war das Projekt weg","Es gab zu viele Anzeigen","Die KI hat geleernt"],"a":"Zu viel Wissen lag nur in der Session; der Skill war unvollständig dokumentiert — als die Session starb, war das Projekt weg","expl":"Session ≠ Skill. Der Schreibtisch wurde abgeräumt, das Handbuch war unvollständig. Ab da gilt: saubere Projektstruktur, mehrere Skills, Workflow-Doku."},{"id":"F15","diff":"Mittel","kracher":false,"q":"Wann gehört eine Erklärung ins Handbuch (Skill)?","opts":["Erst nach der zehnten Wiederholung","Nie, der Agent merkt es sich von selbst","Wenn du etwas zum zweiten Mal erklärst","Nur wenn der Chef es verlangt"],"a":"Wenn du etwas zum zweiten Mal erklärst","expl":"Die Regel aus dem Booklet: Wenn du etwas zum zweiten Mal erklärst — ab ins Handbuch. Danach prüfen, was der Agent gemacht hat."},{"id":"F16","diff":"Mittel","kracher":false,"q":"Wie strukturiert man Skills für ein Projekt richtig?","opts":["Alles in eine einzige Datei","Ein Thema pro Skill, plus Workflow-Doku, die auch eine neue Session versteht","Gar nicht dokumentieren, das lernen die Agenten selbst","Ein Skill pro Kalenderwoche"],"a":"Ein Thema pro Skill, plus Workflow-Doku, die auch eine neue Session versteht","expl":"Ein Projekt, mehrere Skills. Plus Regeln und Grenzen: Was darf der Agent — und was nicht?"},{"id":"F17","diff":"Leicht","kracher":false,"q":"Was macht eine gute Update-Kultur beim Skill aus?","opts":["Den Skill korrigieren, wenn man etwas lernt — er lebt","Skills nach dem ersten Aufsetzen nie wieder anfassen","Jeden Tag komplett neu schreiben","Updates darf nur der Anbieter machen"],"a":"Den Skill korrigieren, wenn man etwas lernt — er lebt","expl":"Dokumentation ist deine Versicherung gegen den Stromausfall."},{"id":"F18","diff":"Mittel","kracher":true,"q":"Du machst eine Aufgabe zum dritten Mal genauso wie die letzten beiden Male (eintragen, sortieren, weiterschicken). Was sagt dir das Booklet?","opts":["Das ist kein Job mehr, das ist ein Skript — Kandidat für einen Agenten","Beim dritten Mal wird es von selbst einfacher","Man soll solche Aufgaben dem Praktikanten geben","Wiederholung ist gut fürs Gedächtnis"],"a":"Das ist kein Job mehr, das ist ein Skript — Kandidat für einen Agenten","expl":"Der Automatisierungs-Trigger sitzt in dir, nicht in der Technik. Die Frage ist nicht \"Kann KI das?\", sondern \"Wiederhole ich das schon zum dritten Mal?\""},{"id":"F19","diff":"Leicht","kracher":false,"q":"Was gehört in ein gutes Agenten-Handbuch hinein?","opts":["Nur das Firmenlogo","Klare Aufgabe, Ziel, Schritte, Regeln und Grenzen — und was der Agent NICHT darf","Möglichst lange Texte, damit es vollständig wirkt","Nur die Kontaktdaten des Anbieters"],"a":"Klare Aufgabe, Ziel, Schritte, Regeln und Grenzen — und was der Agent NICHT darf","expl":"Regeln und Grenzen sind Teil der Doku. Wer klare Anweisungen gibt, bekommt einen zuverlässigen Partner."},{"id":"F20","diff":"Mittel","kracher":false,"q":"Was ist RAG (Retrieval-Augmented Generation) praktisch erklärt?","opts":["Der Agent holt vor der Antwort passende Dokumente aus einer freigegebenen Wissensquelle und antwortet aus diesen echten Quellen","Eine Methode, mit der Modelle billiger werden","Ein Musikgenre","Ein Verfahren, mit dem die KI Texte wahllos aus dem Internet abschreibt"],"a":"Der Agent holt vor der Antwort passende Dokumente aus einer freigegebenen Wissensquelle und antwortet aus diesen echten Quellen","expl":"Vorteil: aktuellere, belegbare Antworten und weniger Halluzinationen bei firmeninternem Wissen. Die Antwort bleibt nachprüfbar.  ---  ## Kategorie 3: Modelle und Kosten (F21 bis F27)"},{"id":"F21","diff":"Leicht","kracher":true,"q":"Es gibt hundert KI-Modelle, alle \"können alles\". Was ist die richtige Denkweise?","opts":["Das teuerste Modell ist immer das beste","Das neueste Modell gewinnt immer","Es gibt nicht DAS beste Modell — es gibt das passende für den Job","Am besten benutzt man nur eines für alles"],"a":"Es gibt nicht DAS beste Modell — es gibt das passende für den Job","expl":"KI-Modelle sind wie Flexscheiben im Baumarkt: alle rund, alle anders — trennen, schleifen, polieren. Der Fliesenleger schwört auf die Diamantscheibe, der Metallbauer auf die passende Edelstahl-Scheibe."},{"id":"F22","diff":"Leicht","kracher":false,"q":"Wofür sind kleine, günstige KI-Modelle praktisch?","opts":["Für gar nichts, kleine Modelle sind nutzlos","Nur für Übersetzungen","Für kleine Aufgaben — schnell und billig","Ausschließlich für Spielkonsolen"],"a":"Für kleine Aufgaben — schnell und billig","expl":"Kleine Modelle für kleine Jobs — wie die grobe Scheibe für die Vorarbeit."},{"id":"F23","diff":"Leicht","kracher":false,"q":"Wann braucht man teilweise das große, teure Modell?","opts":["Für anspruchsvolle Aufgaben, bei denen kleine Modelle zwar Tokens fressen, aber nicht vorankommen","Für jede Kleinigkeit, sonst wird es nichts","Niemals","Nur wenn der Chef zuschaut"],"a":"Für anspruchsvolle Aufgaben, bei denen kleine Modelle zwar Tokens fressen, aber nicht vorankommen","expl":"Diamantscheiben für Diamant-Aufgaben. Beim Kleinanzeigen-Projekt hat der Wechsel zum größeren Modell die Kosten gesenkt — obwohl es teurer war."},{"id":"F24","diff":"Mittel","kracher":true,"q":"Wodurch kann ein teureres Modell am Ende günstiger sein als ein billiges?","opts":["Durch Sonderangebote","Wenn das kleine Modell lange \"nachdenkt\" und Credits/Tokens verbrennt, ohne voranzukommen — das starke Modell schafft es in kürzerer Zeit","Teurere Modelle sind immer günstiger","Durch Sammelrabatte bei Facebook-Freunden"],"a":"Wenn das kleine Modell lange \"nachdenkt\" und Credits/Tokens verbrennt, ohne voranzukommen — das starke Modell schafft es in kürzerer Zeit","expl":"Qualität hat ihren Preis — aber nicht jeder Job braucht die Diamantscheibe."},{"id":"F25","diff":"Mittel","kracher":false,"q":"Was ist ein möglicher Hybrid-Ansatz beim KI-Bauen?","opts":["Schwere Vorarbeit beim günstigen Anbieter, Feinschliff mit dem stärkeren Modell","Immer nur das billigste Modell für alles","Abwechselnd zufällig Modelle wählen","Modell nur nach dem Namen aussuchen"],"a":"Schwere Vorarbeit beim günstigen Anbieter, Feinschliff mit dem stärkeren Modell","expl":"Schwere Aufgaben beim günstigen Anbieter, Ergebnisse zurück in die Session mit dem teureren Modell — dort macht der Agent den Feinschliff in kürzerer Zeit durch mehr Power."},{"id":"F26","diff":"Mittel","kracher":false,"q":"Was ist die Kostenfalle bei Microsoft-Copilot-Plänen mit Credits?","opts":["Credits sind unbegrenzt","Copilot ist kostenlos","Credits verfallen nie, man kann sie sammeln","Credits sind relativ teuer, und gerade beim Skill- und Agenten-Bauen ist man schnell durch"],"a":"Credits sind relativ teuer, und gerade beim Skill- und Agenten-Bauen ist man schnell durch","expl":"Die beste Integration nützt nichts, wenn die Credits beim Bauen verbrennen. Luxus kostet — im Blick behalten."},{"id":"F27","diff":"Mittel","kracher":false,"q":"Was ist OpenRouter im Baumarkt-Bild des Booklets?","opts":["Ein E-Mail-Anbieter","Die Regal-Übersicht: Modelle wie Trennscheiben vergleichen und pro Session wählen — du siehst, was du fürs Geld bekommst","Ein Werkzeughersteller","Ein Versicherungsbüro"],"a":"Die Regal-Übersicht: Modelle wie Trennscheiben vergleichen und pro Session wählen — du siehst, was du fürs Geld bekommst","expl":"Im Regal vergleichst du, welche Scheibe für welchen Job die richtige ist — genauso vergleichst du Modelle pro Session.  ---  ## Kategorie 4: Datenschutz praktisch (F28 bis F35)"},{"id":"F28","diff":"Mittel","kracher":true,"q":"Mitarbeiter sollen Bewerbungsunterlagen oder Kundendaten in einen privaten, kostenlosen Chatbot kippen. Was gilt?","opts":["Unproblematisch, das Tool ist ja kostenlos","Riskant: die AGB solcher Tools erlauben oft eine Nutzung der Eingaben fürs Training. Firmen brauchen geprüfte, freigegebene Tools mit klaren Regeln","Unproblematisch, wenn die Daten verschlüsselt sind","Legal, solange niemand es merkt"],"a":"Riskant: die AGB solcher Tools erlauben oft eine Nutzung der Eingaben fürs Training. Firmen brauchen geprüfte, freigegebene Tools mit klaren Regeln","expl":"Der klassische Fall für eine interne KI-Richtlinie: private Tools für private Zwecke, Business-Tools mit Vertrag und Trainingsausschluss für Firmen- und personenbezogene Daten."},{"id":"F29","diff":"Mittel","kracher":true,"q":"Ein Anbieter wirbt mit \"Server in der EU — datenschutzkonform\". Reicht das?","opts":["Ja, EU-Server bedeuten automatisch Datenschutz","Ja, weil US-Anbieter in der EU nicht US-Gesetzen folgen","Ja, wenn der Anbieter das schriftlich verspricht","Nicht automatisch: bei US-Anbietern greifen US-Zugriffsgesetze auch auf EU-gehostete Daten. Der Datenpfad zählt, nicht der Serverstandort"],"a":"Nicht automatisch: bei US-Anbietern greifen US-Zugriffsgesetze auch auf EU-gehostete Daten. Der Datenpfad zählt, nicht der Serverstandort","expl":"EU-Hosting ≠ Datenschutz-Endsieg. Wer den Server nicht kontrolliert, kontrolliert nicht die Daten."},{"id":"F30","diff":"Mittel","kracher":true,"q":"Was ist die sauberste Lösung beim Umgang mit sensiblen Daten und KI?","opts":["Sensible Daten einfach nie verwenden, KI verbieten","Immer alles ins Ausland geben, dort ist es schneller","Anonymisierung vor dem Hosting: die sensiblen Daten verlassen deinen Kontext nie","Sensible Daten mit einem Passwort schützen und dann hochladen"],"a":"Anonymisierung vor dem Hosting: die sensiblen Daten verlassen deinen Kontext nie","expl":"Anonymisierung schlägt Hosting (zum Beispiel mit einem Anonymisierungs-Dienst wie anymize.ai oder lokalen Modellen): sensible Daten verlassen den Kontext nie."},{"id":"F31","diff":"Mittel","kracher":false,"q":"Wer entscheidet am Ende, wenn KI Vorschläge macht (z.B. Bewerbungen vorsortiert)?","opts":["Der Mensch bleibt der Entscheider — die KI legt nur vor, sortiert vor, macht Vorschläge","Die KI entscheidet selbst, das ist ja der Sinn","Der KI-Anbieter entscheidet","Zufall"],"a":"Der Mensch bleibt der Entscheider — die KI legt nur vor, sortiert vor, macht Vorschläge","expl":"KI macht die Vorarbeit, der Mensch entscheidet — das ist auch der Kern einer datenschutzfreundlichen Automatisierung."},{"id":"F32","diff":"Leicht","kracher":false,"q":"Darf ein Chef einfach abwarten, bis die IT von sich aus KI einführt?","opts":["Management ist dafür da, Technologie mitzuentwickeln — nicht abzuwarten","Ja, das ist nicht Chefsache","Nur die IT darf Entscheidungen treffen","KI gehört nicht in Unternehmen"],"a":"Management ist dafür da, Technologie mitzuentwickeln — nicht abzuwarten","expl":"Der Weg: Workshop → sich wiederholende Prozesse finden → kleinen Proof of Concept finanzieren → fühlen → freigeben."},{"id":"F33","diff":"Mittel","kracher":false,"q":"Was macht KI mit einem Job, der 2 Stunden Routine pro Tag enthält (z.B. Rechnungsprüfung Position für Position)?","opts":["Sie nimmt dem Menschen den Job","Sie macht die Routine noch langsamer","Sie nimmt dem Menschen die Routine — Vorprüfung übernimmt ein Agent, der Mensch sieht nur noch, was auffällt, und entscheidet","Sie ersetzt die gesamte Abteilung"],"a":"Sie nimmt dem Menschen die Routine — Vorprüfung übernimmt ein Agent, der Mensch sieht nur noch, was auffällt, und entscheidet","expl":"KI ersetzt nicht den Menschen — sie nimmt ihm den langweiligsten Teil des Jobs."},{"id":"F34","diff":"Mittel","kracher":false,"q":"Woran erkennt man einen sicheren KI-Einsatz im Betrieb?","opts":["An der Größe des Servers","An klaren Regeln: DSGVO-konforme Tools, Anonymisierung wo nötig, klare Tabelle wer darf mit welchen Daten was — und Schulung des Teams","Am Preis der Lizenz","Am Markennamen des Modells"],"a":"An klaren Regeln: DSGVO-konforme Tools, Anonymisierung wo nötig, klare Tabelle wer darf mit welchen Daten was — und Schulung des Teams","expl":"Unsicherheit entsteht nicht durch KI — sie entsteht, wenn niemand geregelt hat, wie sie benutzt wird. Ein guter Prozess macht sie sicher."},{"id":"F35","diff":"Leicht","kracher":false,"q":"Was war die Antwort des Booklets auf \"Und was mache ich dann noch?\" aus der Buchhaltung?","opts":["Die Kollegin wurde ersetzt","Die Kollegin prüft heute nur noch, was auffällt, und entscheidet — den langweiligsten Teil ihrer Arbeit macht der Agent als Vorprüfung","Sie arbeitet jetzt mehr als vorher","Das Unternehmen hat auf KI verzichtet"],"a":"Die Kollegin prüft heute nur noch, was auffällt, und entscheidet — den langweiligsten Teil ihrer Arbeit macht der Agent als Vorprüfung","expl":"2 Stunden Routine pro Tag wurden ersetzt. Ihre Zeit gehört heute den wichtigen Fällen.  ---  ## Kategorie 5: Beruf und Alltag (F36 bis F50)"},{"id":"F36","diff":"Mittel","kracher":true,"q":"Ersetzt KI die Mitarbeiter?","opts":["Ja, Schritt für Schritt","Nur in der Buchhaltung","Nein — die eigentliche Konkurrenz sitzt neben dir: Menschen, die KI können. KI nimmt dem Menschen die Routine","Nur in großen Konzernen"],"a":"Nein — die eigentliche Konkurrenz sitzt neben dir: Menschen, die KI können. KI nimmt dem Menschen die Routine","expl":"Wer heute lernt, Agenten zu bauen und zu führen, wird zum Menschen, den man braucht, wenn KI im Haus ist."},{"id":"F37","diff":"Mittel","kracher":true,"q":"\"Ich bin kein Technik-Mensch, KI ist zu kompliziert für mich.\" Was antwortet das Booklet?","opts":["Stimmt, KI ist nur für Spezialisten","Man braucht ein Informatikstudium","KI wird erst in 10 Jahren einfach","Kompliziert war nie die Technik — kompliziert war nur der Artikel in der Zeitung. In einer Stunde kann ein erster Workflow stehen, ohne Code, ohne Studium"],"a":"Kompliziert war nie die Technik — kompliziert war nur der Artikel in der Zeitung. In einer Stunde kann ein erster Workflow stehen, ohne Code, ohne Studium","expl":"Der Geschäftsführer, der seine Rechnungen selbst tippte, hatte nach einem 1-Stunden-Workshop seinen ersten Workflow — heute spart sein Team rund 10 Stunden pro Woche."},{"id":"F38","diff":"Mittel","kracher":false,"q":"Was ist Prompting im Bild des Booklets?","opts":["Ein Wirrwarr aus Zauberworten","Programmieren in Python","Das Kopieren fremder Texte","Führung auf Augenhöhe: klare Aufgabe, Ziel, Schritte, Tools — wie einem guten Werksstudenten erklären"],"a":"Führung auf Augenhöhe: klare Aufgabe, Ziel, Schritte, Tools — wie einem guten Werksstudenten erklären","expl":"Genau das ist Prompting. Keine Magie — Führung."},{"id":"F39","diff":"Mittel","kracher":false,"q":"Wer kann Agenten gut führen?","opts":["Wer Menschen führen kann — denn die KI verlangt dieselbe Klarheit: Ziel, Schritte, Regeln","Nur Programmierer","Nur junge Menschen","Nur die IT-Abteilung"],"a":"Wer Menschen führen kann — denn die KI verlangt dieselbe Klarheit: Ziel, Schritte, Regeln","expl":"Wer Menschen führen kann, kann Agenten führen — und wird nicht arbeitslos."},{"id":"F40","diff":"Mittel","kracher":true,"q":"Ein Ingenieur bekommt KI-generierte Fachdokumente von Leuten, die den Inhalt fachlich nicht beurteilen können. Was ist die Erkenntnis daraus?","opts":["KI macht jeden zum Experten","KI vervielfältigt Kompetenz — und fehlende Kompetenz genauso. Fachliche Freigaben bleiben bei Menschen mit Fachwissen","Der Ingenieur soll alles ungeprüft absegnen","KI-Dokumente sind immer korrekt"],"a":"KI vervielfältigt Kompetenz — und fehlende Kompetenz genauso. Fachliche Freigaben bleiben bei Menschen mit Fachwissen","expl":"Rolle bleibt Rolle: KI macht niemanden zum Experten — sie macht jeden zum schnellen Schreiber."},{"id":"F41","diff":"Leicht","kracher":false,"q":"Was sagte das Booklet über die Person, die die letzten 20 Jahre Digitalisierung \"verpasst\" hat?","opts":["Sie hat einen riesigen Nachteil","Sie sollte erst einmal Excel lernen","Sie kann KI nie verstehen","Sie hat keinen Nachteil — KI ist nicht Digitalisierung 2.0, sondern zurück zu einfachen Texten und klaren Abläufen. Es fängt gerade erst an"],"a":"Sie hat keinen Nachteil — KI ist nicht Digitalisierung 2.0, sondern zurück zu einfachen Texten und klaren Abläufen. Es fängt gerade erst an","expl":"Das Wissen der letzten 20 Jahre (Datenbanken, PHP, Excel-Drill) ist für agentische KI kein Muss: Der Agent schreibt heute schlichte Markdown-Dateien. Back to the roots."},{"id":"F42","diff":"Mittel","kracher":true,"q":"Anruf von der vermeintlichen Nummer des Geschäftsführers, exakt seine Stimme: dringende Überweisung in Minuten. Was tun?","opts":["Sofort überweisen, die Stimme stimmt ja","Nicht auf die Forderung hin handeln — Identität über einen zweiten, unabhängigen Kanal verifizieren, denn Stimmklonen ist mit wenigen Sekunden Audio möglich","Auflegen und nichts weiter tun","Bei kleinen Beträgen besteht kein Risiko"],"a":"Nicht auf die Forderung hin handeln — Identität über einen zweiten, unabhängigen Kanal verifizieren, denn Stimmklonen ist mit wenigen Sekunden Audio möglich","expl":"Stimm-KI-Betrug ist ein Standard-Muster geworden. Verteidigung: feste Verifizierungswege und Vier-Augen-Prinzip bei Zahlungen."},{"id":"F43","diff":"Mittel","kracher":false,"q":"Müssen KI-generierte Inhalte (Deepfakes, KI-Bilder) in der EU gekennzeichnet werden?","opts":["Ja, KI-Inhalte und Deepfakes müssen als solche erkennbar gekennzeichnet werden — niemand soll ohne sein Wissen mit KI interagieren","Nein, wer es erkennt, hat Glück","Nur wenn es um Musik geht","Nur außerhalb der EU"],"a":"Ja, KI-Inhalte und Deepfakes müssen als solche erkennbar gekennzeichnet werden — niemand soll ohne sein Wissen mit KI interagieren","expl":"Zusätzlich bleiben Bild- und Persönlichkeitsrechte der abgebildeten Personen unberührt — auch wenn ein Modell den Inhalt erzeugt hat."},{"id":"F44","diff":"Mittel","kracher":true,"q":"Wer haftet, wenn ein Unternehmen eine KI-generierte Analyse mit Fehler ungeprüft in eine Entscheidung übernimmt?","opts":["Der KI-Anbieter, denn das Modell hat den Fehler gemacht","Der Algorithmus selbst","Das Unternehmen bzw. die Verantwortlichen, die das Ergebnis ungeprüft übernommen haben — ein Modellfehler entbindet nicht von der Prüfungspflicht","Der Hardware-Hersteller"],"a":"Das Unternehmen bzw. die Verantwortlichen, die das Ergebnis ungeprüft übernommen haben — ein Modellfehler entbindet nicht von der Prüfungspflicht","expl":"KI ist ein Werkzeug, kein Verantwortungsträger. Prüfung, Freigabe und Haftung bleiben beim Menschen."},{"id":"F45","diff":"Leicht","kracher":false,"q":"Was ist der beste Weg, KI im Unternehmen zu starten?","opts":["Alles auf einmal automatisieren","Erst ein Jahr Zertifikate sammeln","Drei Schritte: ein Problem aussuchen → ein Tool testen → Ergebnisse prüfen und anpassen","Warten, bis die Konkurrenz es vormacht"],"a":"Drei Schritte: ein Problem aussuchen → ein Tool testen → Ergebnisse prüfen und anpassen","expl":"KI in 3 Schritten, aus dem Booklet. Ein Problem, ein Tool, prüfen — KI lernt mit dir."},{"id":"F46","diff":"Leicht","kracher":false,"q":"Wie ist die grundsätzliche Haltung des Autors und des Buches zum KI-Lernen?","opts":["MACHEN, STATT ZUHÖREN — ausprobieren, Levels schaffen","Abwarten, bis die Technik perfekt ist","Nur lesen, nie anwenden","KI anderen überlassen, das ist professioneller"],"a":"MACHEN, STATT ZUHÖREN — ausprobieren, Levels schaffen","expl":"Zwei Stunden an einem Agenten knabbern und am Ende läuft es — das fühlt sich an wie ein geschafftes Level. Genau wie in diesem Spiel hier."},{"id":"F47","diff":"Mittel","kracher":true,"q":"Wird das KI-Wissen aus dem Jahr des Buches in einem Jahr veraltet sein?","opts":["Ja, deshalb alles verwerfen","Nur die Rechtsthemen bleiben gelten","Das Buch ist nur für 2026 gültig","Nein: Werkzeuge ändern sich, aber die Grundprinzipien — klare Anweisungen, Handbücher, Regeln, Agenten führen — bleiben. Wer jetzt lernt, kann auch eingreifen, wenn's hakt"],"a":"Nein: Werkzeuge ändern sich, aber die Grundprinzipien — klare Anweisungen, Handbücher, Regeln, Agenten führen — bleiben. Wer jetzt lernt, kann auch eingreifen, wenn's hakt","expl":"Die Zukunft kommt. Wer sie versteht, nutzt sie. Wer nicht, wird von ihr genutzt."},{"id":"F48","diff":"Leicht","kracher":false,"q":"Was war die KI-Lösung bei der E-Mail-Flut im Buch (8000 E-Mails)?","opts":["Ein Zufall","Manuelle Sortierung am Wochenende","Das Postfach wurde gelöscht","Ein Agent übernahm die inhaltliche Prüfung und legte Ordner nach Kategorie an — der Posteingang war leer und alles sortiert"],"a":"Ein Agent übernahm die inhaltliche Prüfung und legte Ordner nach Kategorie an — der Posteingang war leer und alles sortiert","expl":"Anwendungsfall aus der Werkstatt: Der Agent arbeitet zuverlässiger als mancher Kollege."},{"id":"F49","diff":"Leicht","kracher":false,"q":"Was ist die Vermutung des Buches über die nahe Zukunft?","opts":["KI verschwindet wieder","Das Smartphone bekommt den eingebauten Agenten: lokale Modelle, genug Power — der Assistent lernt dein Leben kennen","KI läuft nur in Rechenzentren der 2010er","Computer verschwinden komplett"],"a":"Das Smartphone bekommt den eingebauten Agenten: lokale Modelle, genug Power — der Assistent lernt dein Leben kennen","expl":"Klingt bequem, ist es auch. Wer jetzt lernt, versteht, was da passiert — und hat heute schon Ergebnisse."},{"id":"F50","diff":"Mittel","kracher":true,"q":"Darf man eine KI-Ausarbeitung einfach 1:1 veröffentlichen und dafür Urheberrechtsschutz beanspruchen (EU)?","opts":["Ja, jedes Werk ist automatisch geschützt","Ja, das Modell ist der Urheber","Nein — ohne wesentliche eigene menschliche Gestaltung entsteht in der EU kein Urheberrechtsschutz. Wer KI-Output 1:1 übernimmt, hat kein exklusives Recht gegen Nachahmer","Nur bei Bildern"],"a":"Nein — ohne wesentliche eigene menschliche Gestaltung entsteht in der EU kein Urheberrechtsschutz. Wer KI-Output 1:1 übernimmt, hat kein exklusives Recht gegen Nachahmer","expl":"Urheber ist nach EU-Verständnis nur der Mensch. Bei maßgeblicher menschlicher Gestaltung kann der menschliche Anteil geschützt sein.  ---  ## Prüfhinweise für die redaktionelle Durchsicht (Stand 24.11.2026)  1. Aus der ersten Fassung übernommen (teils vereinfacht): F01, F02, F03, F05, F06 (=alte F10), F07 (=alte F20), F08, F09, F42 (=alte F46), F43 (=alte F47), F44 (=alte F48), F50 (=alte F49). Alle übrigen Fragen sind neu, abgeleitet aus dem Booklet \"MEIN JAHR MIT KI\". 2. Alle Booklet-Fragen sind wörtlich oder sinngemäß aus \"MEIN JAHR MIT KI\" abgeleitet und damit für Booklet-Leser und Podcast-Hörer leicht beantwortbar. 3. Verteilung der korrekten Antworten ist absichtlich gemischt (etwa 14x A, 14x B, 12x C, 10x D). Bei Änderungen darauf achten, dass keine deutlich bevorzugte Position entsteht. 4. Entfernte Themen der ersten Fassung (AI Act Details, FLOPs, FISA/Transfer-Prüfungen, EuGH-Urteile, Modellgewichte): bei Bedarf als separater \"Expert-Level\" ab F51 denkbar, für das Spiel aber bewusst nicht vorgesehen."}];
const TILE = 48;
const ROWS = 15;
let COLS = LEVEL[0].length;
const GREEN = "#8CC9A5", GREEN_D = "#6fae8a", PINK = "#FF66C4", BLUE = "#5CE1E6", NAVY = "#282E3B";
const VIEW_H = 720;

if (typeof CanvasRenderingContext2D !== "undefined" && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    const rr = Array.isArray(r) ? r[0] : r;
    this.moveTo(x + rr, y);
    this.arcTo(x + w, y, x + w, y + h, rr);
    this.arcTo(x + w, y + h, x, y + h, rr);
    this.arcTo(x, y + h, x, y, rr);
    this.arcTo(x, y, x + w, y, rr);
    this.closePath();
  };
}

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const SHEET_META = {"run_1":{"ox":48,"oy":79,"w":383,"h":312,"sw":220,"sh":179,"sx":0.5744125326370757},"run_2":{"ox":49,"oy":75,"w":384,"h":316,"sw":220,"sh":181,"sx":0.5729166666666666},"run_3":{"ox":55,"oy":76,"w":381,"h":294,"sw":220,"sh":170,"sx":0.5774278215223098},"run_4":{"ox":61,"oy":86,"w":377,"h":286,"sw":220,"sh":167,"sx":0.583554376657825},"run_5":{"ox":62,"oy":93,"w":376,"h":298,"sw":220,"sh":174,"sx":0.5851063829787234},"run_6":{"ox":59,"oy":89,"w":377,"h":302,"sw":220,"sh":176,"sx":0.583554376657825},"run_7":{"ox":55,"oy":79,"w":378,"h":301,"sw":220,"sh":175,"sx":0.582010582010582},"run_8":{"ox":51,"oy":78,"w":380,"h":303,"sw":220,"sh":175,"sx":0.5789473684210527},"jump_1":{"ox":57,"oy":28,"w":345,"h":362,"sw":220,"sh":231,"sx":0.6376811594202898},"jump_2":{"ox":80,"oy":47,"w":334,"h":331,"sw":220,"sh":218,"sx":0.6586826347305389},"jump_3":{"ox":60,"oy":63,"w":371,"h":302,"sw":220,"sh":179,"sx":0.5929919137466307},"land_1":{"ox":116,"oy":79,"w":326,"h":311,"sw":220,"sh":210,"sx":0.6748466257668712},"land_2":{"ox":76,"oy":127,"w":373,"h":264,"sw":220,"sh":156,"sx":0.5898123324396782},"land_3":{"ox":96,"oy":86,"w":339,"h":305,"sw":220,"sh":198,"sx":0.6489675516224189},"sit_1":{"ox":70,"oy":28,"w":319,"h":363,"sw":220,"sh":250,"sx":0.6896551724137931},"sit_2":{"ox":70,"oy":27,"w":321,"h":364,"sw":220,"sh":249,"sx":0.6853582554517134},"sit_3":{"ox":70,"oy":27,"w":316,"h":364,"sw":220,"sh":253,"sx":0.6962025316455697},"lick_1":{"ox":70,"oy":25,"w":321,"h":366,"sw":220,"sh":251,"sx":0.6853582554517134},"lick_2":{"ox":70,"oy":23,"w":331,"h":368,"sw":220,"sh":245,"sx":0.6646525679758308},"lick_3":{"ox":70,"oy":24,"w":323,"h":367,"sw":220,"sh":250,"sx":0.6811145510835913},"sleep_1":{"ox":67,"oy":159,"w":344,"h":232,"sw":220,"sh":148,"sx":0.6395348837209303},"sleep_2":{"ox":68,"oy":159,"w":343,"h":232,"sw":220,"sh":149,"sx":0.641399416909621},"sleep_3":{"ox":66,"oy":159,"w":345,"h":232,"sw":220,"sh":148,"sx":0.6376811594202898}};
const SHEET_SRC = {"run_1":"data:image/png;base64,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","run_2":"data:image/png;base64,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","run_3":"data:image/png;base64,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","run_4":"data:image/png;base64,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","run_5":"data:image/png;base64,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","run_6":"data:image/png;base64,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","run_7":"data:image/png;base64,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","run_8":"data:image/png;base64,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","jump_1":"data:image/png;base64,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","jump_2":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANwAAADaCAMAAAD63dyuAAAAwFBMVEUAAAD+/v6MyaSV0q2ExZ7L5tam1bm13MT///+MyaSLyKKLyKOLyKOLyaN//3+LyKN/f3/a7eKqqqqNyKZ///+q/6oA/wBVqqoCAgJ/v39/v72QypsA//+94MuQ1Kpy6Kze8OXX19eho6J/upqPvJlVW1chICA0NTRVqlWcva5+wplwn5+c5M1/qn9fi3EAAP8PFRIAf391rIuJxZ///wA/Pz8zZjNVVVVMaldFY1F/1H+Dv5uQ0Kn/AAAAAAAAAADnQu4wAAAAQHRSTlMA//39/v///wHPLo9ObwKvAv8DFQIDAQP+BAQNAf8OBf///woO/v7+AxD/BQwG/QGoAv1FAQQFA3WaBkCkAQAAWtIUWAAAElVJREFUeNrtXQl34zYOpilRpGRdli07PnJNMkfmaLfb7r37///WkiAlU5YVSxTFxPPK176ZOBnHnwACIPABROjP5W6txfq5IB3ScrcvmP7SZrfd5NeOi7G02NZf3T8tl8unbzXCImXXKkdW7uRfyiiKk2SeZaFcWZbNkzhawje3q+sDlm8K8ccyiudZiDH2YGGs/TXM5vGSi7VcsWtCthXA0F2cZBILPr/EN7Ik4j9apNcCbSOARQkXWA3L56uBq/6a/0iW7Dm8a5BeyT/kSzwPNYH52AvoLSEPi5laD4RQGuAjPiG+4q2Fkq42RbFZrdKO55zzTxgJZEo8/JNT8jDrWAsSYInQw3NuXt5UN0vt77szRi7nny6eV8ro44AsZpcWoRW8ZPeGwuPCehamLxR2/Jk/51Px8b0WZVJoXBPpZWAVPmVEwwjlb+TYc/S/JPSqFYKR22nwcoaW8wpaf2QSXqCEh9DqbeS2zHSTzo1c/CTEt67FlgA0oY2zwYuAcnrZnXgj59iKu8w79VJhIoKM7UE4Ko5dvhwsZkaLVqq5cw4uRXPARoiycr604XOhnWy1RrEUmyk08a4eKETkXHZrtASpHD9JbeSy+A6hb3O518hszAp8ia50C26HEv5cvRM9UvB4iCFVls5GLgqauXRsVV6EVvrkrJGro0cyG72IRHfInWolErJpf5gHWsVQvjezsQBdxjbvAdxRfHRmZ1Gx7xKnsUohwPldekduyczaElYFxy7R7c/uuWkWbLu9wwMst5Z8W1En4BYYFHPl0IdH+NQVTLbEtsMRc3YAOkgn7gbcTLjUOXKnlwzMpZtNB/4AL92hy0WI4mjTORddAZvOlV4SH0SXO5PcMuTPc+EIXQAG01kALaNLV3pJRBDmLsDcONVL4clxtHaYywzd2UvQy7k7vfwHHOkCdyaFx2Ds4M6kiJMNcaiXMdq6S8nOPWchmIjBuF7m7oKUyNJ5u7fo7lymLuf2dx0hokbSpZcHZ/ZyZd0bUA+KW1AvOf3eLeiluzPrCs7j1KK59+tyXTtRIRNhruwl+oJie6KD0F/VgRYUgC5Osbu0lwjtRXl7YckaYvpwkmcib2gv+W8SAeatJWykLUpykm4IHeb4tijm4AI7AchZRSWn8aW7TVeKTWcB3OL8ziXNlymce7ZOPZ0Fcxl0bFzSsJlCvBn64oxjdG/FWpLOBHXQeHeZSnGUBSvAFYyPLgMfd+srbfyc58wZ7CzlnV/R7AbuWzjUpY4cAeRRHiyYytc0dqHL0QuvLANG2+AeP3769EFJlZxuOicWJbWUuwzazuTzDV8fWiobuCz42Mk6t8F9ENhuPkE+1j9xBnMn9Ia1rXqB15K+Avd4KrmFyKRsGHNhTywd59qSezxKrqn3otr+HxfcDajR2TiIB+36+Udtz2l6//jhl796nguLYq26es4VfPz8+YNyBeRoQm8+89d/+T59SeSwfrUuPiz6In3cBMf2OHv8dPNP9Lfpg2Zw4VYSW928Dv3Mwc0Ml9zNzV+uKj1EO3lUDaFKG+oE3MZiWbzzfRrf4BoJ61/o76e2zXYRoRSncEtZS25SaMeJh5za0JuPc27L9P0xAc+htJViUCjouVeb7h1E95GfxrUYpRQZozi2nDhaWa2KnyNUBSeK8fj500fu53BUuwKgbyyTkAecX94xOOAJkdMEincalD0KOmCFDBjV8X+xIOgyZB+cxTKI52ONDQ0dBsGsDY7/1L2I/VIpNIzD+B5Z9+q2wYnklsBHKZX55tZ7f+ChtJDcSspsGWcYZ0CKn8DPJbbLxlQ2+chSSDvV+3jzGY6r9wqZZFSnU1DeJgAn+kECUdAM6Ln3fbz5COAUsizmp9ZiNVGEIsDdzhyuTx8AXAYsf+Hr0nyyCMUlQUpuOkJUFxMQ/CfM8Ukn7hDcgsjaXSgah/LJhFblvuxFKBdxie462T/IAxS0mTpHBIGzC3CUb23/q/SCokYXpy89D2XmZjR3xScFiamSqyASRb3iyA3kIlLD9DRDe1uH1QtBdXDslZQlusvmn3H8BfRmp6YWRaQZFi7NJRSxii89tAqJ8AWiTjPD880h/V7LOPcoPzL0rNoSvfDFDJ3kMgQuwUmtZBfldhd6dc9iZIRujZ5cMS5F5/VCUkpDMQahfO3zstW9bAJTsvthNO/BGUOdfK2b5r35EvIlRZmvO30U9C0GFbfF7JRe2Ew0vOrDgyA49pCG8ySSDLezMypkuVd9LArlSpM4LXXLBAZzgkPZnpclkTj5sPJ0A7K13pO5AI7AzsykZJY4NgPMyfMyTmAagppR0XJQoJQzC+Bcii6AD6qWGD0SChWNonPVXqJRV+bGFIHQmasD4xAdtoilWyWKvQCYpc2tonNARxgURY9yJDrZ36mOA4e0ULstivJmTKgLDv7N1nD0D2OiGOLkUEf9drMSK3YtU6lT5j25S01PfqlkXBI3Shm3Q+bDqvFSWmplNSobQsccfDInigkKhjaHS89aP4bhsUS4NI+wgwhT9q3mv12sZGssQuizQOWYxJ/U8omzYDCloceQhlJPWnkguHE1hNUfwvhO6g+CvhZ9DY6A6HSjcRnbcnJ3EPj9N09WN/URC92S6/XLxN4AevznaPdrD8F9C+vnLNlG43KbG7nnJpbbHOU9uM1rdH8EJxJlSbMGO9zRTdyLpbD1MnprtGyAG9uGsK0GoywI9fAkPgAIpL32TgPc7XhwshziBbJDxfopVWHr6awa4Mh4tVS2Uq0pYi6x33rbvPw4ycQCuJztw2M2xrKZhAfG/XBvbKzlCsaV7xiKAF1Wg3ugAbFlSsB3rweYt6MTB0L0v0cy/A7oR5RE+ypilVOyAksqGQ47sIB5q/IeVgY6yJPwEpgV1QiisUOx1MA2jm07zHZrgXMw6jBXG6l0VbK9AlVP4zQfZ1bPEMueBz74lc5Hu7U0vGhdfC+y1jBVs5CsmpHohcn90K53ZQBqxeZHwJGUt7QUm/Yp0WaoYkPdfODIfAUtXhpwZwq98gR6PWbkASvTKg1VAxOjLInSzUE0Da9W60zQggzGyhZgLo8HOvNJfawEhY5EKUybPqofwnqmV3js1tiw4RMy+1CSMR/oobPJ+6xzYcfKKMmOwHCDGyMtnu8Fr00BE6X8ANejgcV7gOfOt4Zed38MJoT2hHeDPR3bCgv7HCUhxrXI2tNHad0WLUhBlBCyUIvI8b/1t/X3EA3h4Q79ZmgBsuZZPFoPKhwf4KkutSG/uHP4aOA3RjXrqznFGcYEa9mg2DBwKvQsCh3YNy9ltpeDmU+32XnDfjqPGuNTXEGT6yXTVmtDcFEzuYeXPUV3EGOZFbKz26wD4G3Qkp76mqMiXeUcI4vCGNPKFwHu2yoJo/jvjjIbNL5YmA7YaHKJ7fdq1oSr071h2kNzBqAD0cVaAVulYgB6LTOLQx47zt+Gnbf5qV56lxruVkJFhG08DqyftDwgO28Lc3uplwvC/WskOLHTBAW8GTxOiW5MznEHuQGvUS/otLwMZrvj1iUDvreYVi8NMwTs1xdtrBWEgXddFLeNhHbWjJNJwUWGvK2iMRtJjunbdbD6ll3QpiQkyrCwNAzBltqTJ51TW7nY4k5oU5au5BgGQ4uyaYgukBEma5/an7PXoE0oO3EWezI0KV9YpGfB4Uzfui6iRL+Hr2ObTnbeiE1XEaS0VFOrJLK6oJKTyk54ushULxlkdOrKk6qNazt4vUUJ7rOmYRABmdk4pVo0S0+BNL670+/3WYuJ3HhinpdL81AflYcluuJYXca912Qxijk4iDBrxQR/gKskqCLk9VtTlFUXkJczz1wpxSO6UVE3H6g26d5rMYkvGANunS4bBBmi7nXYMLRKsyHYpvAHI8FVuuc1ag/iupjvjaLb24hOgEvHVDEk6e7oqeS+mz9p7O6ey5tGcvsx8zNkAH00CFXdKBmIzb7oYPac4IketqYj2tYM6hdHdAtIh+PBy7rBJCqrvkfm930ps6h9tsDHRmsScPyjzeOq6ciIR3KCjhhhs81Eof7xnqYYrQ/GJjNsWBXJjxi8LHsDEQ4G9V10242h3Sxb6Ij/9nopLbAq143weJtTdNQInFW95M9X7RSquCg7Y4cg2RaYNCprb2kvqfawPZlZNXV5K/SkX16F337TNZQBsiBLlhsHYk9wMJezgPDbOwPSyNjLzKox04lV9/zxp7XA78HTBVoOg8hKsjEZKF+hOJTCC8yw2e5eJRq60WSgrWj0HLHsE0pFsCTfVfaqjiGp8X8bh545OvvJ9aDSdslXHsWXOTC0T7D3fsDNKhdjg4ytrn19L2qp7viyIzlVr5p77wYcKOai6vEbP7nsPk28d2Et6zCMVMn18eN4VNOYAbjZZOAebF30lQ/JWE6dmgVwt5LdsLIwv5mhO/weDnS65CTX2cIArAP6kXlvfipogJOzNKwM3maG5nKksSSd1pIEeARx48RcIjNzOc6hBV7ngRzCZkvT9FIzizJmyxHP97szKbL4b2d42ZoVJhGm8Xh42YhAO3Yc18oRNLeuNLQjwVWNCF3Bl08pJIhyO9jM9JKYC60zdJNFCGz1klUmG7WmFlyNrOufQ+5bsgq/2xu6XQ7Xy8HWkepk9LMblsijqrzK0t4Ey3KoXg49EFBPTZbDYdjJ9lCBAYSVK4tXZ6zRoCBlGBWlavqACZVxp9xV1U+1iFucc58OqqwOwVZtNI8LLYnkzDfcWQips9+xxVtP8iEmpf999qS6g83zwnl04A8RYqFFV+qLHDOYkcUbt7f9Q7C+ciO01kaujmIK3qboHq2lReLAsgiX9q6XGHCoC3oiq9UxSwSybSrSbV03YnqnPASr1/Hk/UTXq4lMyEzfaPxYVeTSKsfn6+nEb1jgbj6oIbi8D6Ghh0rWMsPVKKv0WMHPlUMl5yQXNOJnLyzsXZ5RXDSYr7e5nJPZD5H5XTW5g8l5dCen33GzhNquLk9fFd1laLrMuHEUW2bH2qFecjY0JVJdq14Yiu3ex1PRi6jeBIYvdV2dsfocmSRcnKtrs53cd60kBYXX8FeNFXxn8ZLVTcV7WxD9jlAO7LYHMnxEBjJbvfYQvTPbFyxxo7oa2by/TNGLFBGWyNUrBtH22RLKY+xy0foU3a2vglaY1SFOCJHNG7dZfkpRuRjr32q1PWn10a7HVCT5e5Rjo6QRXMpLe2RDu82bQPLzz/SVqoVfd1J72R1Cf/SbSJ+il6yeW0G/esfjHBXXGJDZJBcirhTNoWfXTt17Jo3b06q/8dpJdAuROdfnrREpOAptrJavDGToJfR698pBJCG0CipOrBximit3DjaECIDk2KZ3K8kadq8BEbt9D8/U7wWvVi089AJpHhZX8Z54n68aOMmS8sLc/p0LOdrJYmuPgGRWHc4MAgp2r9x5UN1qRnVypIejKa7f4c+Lbzyv8nEdN5k3wBGjqxmZCqOpusMSSLswP5b/H0bT3Ni83qCXuG579L/ii+CgZY0NzgzspDtXBwIIlu/vkizEYZg8T3YBqdg8cdbj/Ca3TCDHbK4Mfo/ioAWESMKXOD/cQyAw4WWB6T16Di8mXxfgE9VkPJPtr9y5apuHcV+bLYSlU94VyNDvPXjaVJRBAZvpjJWinugu3uQ7jFZi6bT3BOay2exSqFKbNnOKXQ4bwBMrQU5ui1VzOC65unrQfLY3L6aJY00UJ4nRHBuzKKzPVNxAwzbGtKXF0Yw5WJsed47W8YQ3/za2JJNuV+Uud4Otut3xtXk0wRGbI3Wytg4MAsyHVxjJR2xlflXYUL6Owu5CFdGKUfMrE5uqjHRFJ2qMEngnkaG6PnCqS7LdWLxQrT+BjCiz5/T6sKHDVvZCkrPmX47VkyfKa0TH2N2ZWlqj2A+5gCvcc6gey+S1EwsnSe/iOtHF7dRwo3h46w/NLrwndO0h6bKhyDvOAg3316mYLJXJIpDUg5Y6Db4GetI7v0rRVaVy2duqHwUejsWY67SXqCaoBNod5lTlPIiALAedXim4auIB9WoKA5VgF4DwqiWHWMWcgsQilhYSeD5gRYOrBofYQfJihJh8/0EdCCj1cdXJe60GRYbQattRyWTQO/zltUBXKzh05FfIqKs+gFNC8RVHKFrSoS78nDbMX7GtVAeEVHH6qKqjRvNqDp+VZqK3XWt2pzMW4zrXHsbXGXo1TSYqK2F5ooF7JUaxJkn09BNgg/SWEtYcOPFlbWx+hrXm/0UyLbxRQfVmk6/RT7LK6qSAfsqVbzYpQ38uN+v/EGIWpa2os1QAAAAASUVORK5CYII=","jump_3":"data:image/png;base64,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","land_1":"data:image/png;base64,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","land_2":"data:image/png;base64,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","land_3":"data:image/png;base64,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","sit_1":"data:image/png;base64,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","sit_2":"data:image/png;base64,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","sit_3":"data:image/png;base64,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","lick_1":"data:image/png;base64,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","lick_2":"data:image/png;base64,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","lick_3":"data:image/png;base64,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","sleep_1":"data:image/png;base64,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","sleep_2":"data:image/png;base64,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","sleep_3":"data:image/png;base64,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"};
const SHEET = {};
for (const k in SHEET_SRC) { SHEET[k] = new Image(); SHEET[k].src = SHEET_SRC[k]; }
const CAT_S = 64 / 351;
const ANCHOR_X = 260, GROUND_Y = 385;
const FUR_TARGETS = { g: [152, 155, 162], o: [248, 178, 112] };
let furSel = "w";
try { furSel = localStorage.getItem("kustomizeFur") || "w"; } catch (e) {}
const tintedCache = {};
function tintImg(name) {
  const base = SHEET[name];
  if (!base || !base.complete || !base.naturalWidth) return null;
  const t = FUR_TARGETS[furSel];
  if (!t) return null;
  const c = document.createElement("canvas");
  c.width = base.naturalWidth; c.height = base.naturalHeight;
  const x = c.getContext("2d");
  x.drawImage(base, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height);
  const px = d.data;
  for (let i = 0; i < px.length; i += 4) {
    const r = px[i], g = px[i + 1], b = px[i + 2], a = px[i + 3];
    if (a < 10) continue;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    if (mx - mn < 42 && mx > 105 && !(g > r + 25 && g > b + 25)) {
      px[i] = Math.round(r * 0.42 + t[0] * 0.58);
      px[i + 1] = Math.round(g * 0.42 + t[1] * 0.58);
      px[i + 2] = Math.round(b * 0.42 + t[2] * 0.58);
    }
  }
  x.putImageData(d, 0, 0);
  return c;
}
function furImg(name) {
  if (furSel === "w") return SHEET[name];
  if (!tintedCache[name]) {
    const c = tintImg(name);
    if (c) tintedCache[name] = c;
    else return SHEET[name];
  }
  return tintedCache[name];
}
const sheetOk = () => SHEET["run_1"].complete && SHEET["run_1"].naturalWidth;

let scale = 1, viewW = 1280, worldOffY = 0;
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(innerWidth * dpr);
  canvas.height = Math.round(innerHeight * dpr);
  scale = Math.min(canvas.height / VIEW_H, canvas.width / 560);
  viewW = canvas.width / scale;
  worldOffY = Math.max(0, canvas.height / scale - VIEW_H);
}
addEventListener("resize", resize);
resize();

const solidAt = (c, r) => r >= 0 && r < ROWS && c >= 0 && c < COLS && LEVEL[r][c] === "#";
const platAt = (c, r) => r >= 0 && r < ROWS && c >= 0 && c < COLS && LEVEL[r][c] === "=";

let fishes = [], enemies = [], movers = [], goal = null, spawn = { x: 100, y: 100 };
let floats = [], sparks = [], bonus = 0;
let quizPool = [], quizQ = null, quizMap = [], quizT = 0, quizRight = 0, quizTotal = 0;
let runTime = 0, lastTimeStr = "";
let boss = null;
let checkpoints = [];
function parseLevel() {
  fishes = []; enemies = []; movers = []; goal = null; boss = null; checkpoints = [];
  COLS = LEVEL[0].length;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const ch = LEVEL[r][c];
    if (ch === "f") fishes.push({ x: c * TILE + TILE / 2, y: r * TILE + TILE / 2, taken: false, t: Math.random() * 6 });
    else if (ch === "e") enemies.push({ x: c * TILE, y: r * TILE + TILE - 42, w: 46, h: 42, vx: -95, dead: 0, sq: 0, home: c * TILE });
    else if (ch === "m") movers.push({ x: c * TILE - TILE, y: r * TILE, w: TILE * 3, h: 22, dir: 1, min: c * TILE - TILE - 3 * TILE, max: c * TILE - TILE + 3 * TILE, dx: 0 });
    else if (ch === "Q") checkpoints.push({ x: c * TILE + TILE / 2, y: r * TILE + TILE / 2, taken: false, t: Math.random() * 6 });
    else if (ch === "B") boss = { x: c * TILE, y: (r + 1) * TILE - 116, w: 118, h: 116, hp: 3, vx: -42, stun: 0, gone: false, home: c * TILE, t: 0 };
    else if (ch === "P") spawn = { x: c * TILE, y: (r + 1) * TILE - 64 };
    else if (ch === "G") goal = { x: c * TILE, y: r * TILE };
  }
}
parseLevel();

const player = {
  x: 0, y: 0, w: 52, h: 64, vx: 0, vy: 0, onGround: false, face: 1,
  invuln: 0, ride: null, coyote: 0, jumpBuf: 0, anim: 0,
  idleTime: 0, blink: 0, nextBlink: 2, landT: 0, wasSleep: false, dust: []
};
let state = "start", lives = 3, score = 0, camX = 0, time = 0, confetti = [];
let selLevel = 0, comboN = 0, comboT = 0, deathsThisRun = 0, levelTime = 0, deathsLevel = 0;
let totals = { score: 0, bonus: 0, qR: 0, qT: 0, fish: 0 };

function resetPlayer() {
  player.x = spawn.x; player.y = spawn.y; player.vx = 0; player.vy = 0;
  player.invuln = 1.2; player.ride = null; player.onGround = false;
  camX = Math.max(0, player.x - viewW * 0.4);
}
function startGame(lv) {
  curLevel = (lv === 1) ? 1 : 0;
  if (curLevel === 0) totals = { score: 0, bonus: 0, qR: 0, qT: 0, fish: 0 };
  LEVEL = LEVELS[curLevel];
  parseLevel(); lives = 3; score = 0; time = 0; confetti = [];
  floats = []; sparks = []; bonus = 0; lastTimeStr = ""; deathsThisRun = 0; deathsLevel = 0; comboN = 0; comboT = 0; levelTime = 0;
  const buckets = { Leicht: [], Mittel: [], Schwer: [] };
  for (const q of QUIZ) buckets[q.diff].push(q);
  for (const k in buckets) buckets[k].sort(() => Math.random() - 0.5);
  const order = ["Leicht", "Mittel", "Schwer"];
  quizPool = [];
  for (let i = 0; quizPool.length < QUIZ.length; i++) {
    const b = buckets[order[i % 3]];
    if (b.length) quizPool.push(b.shift());
  }
  quizRight = 0; quizTotal = 0;
  resetPlayer();
  document.getElementById("startOverlay").classList.add("hidden");
  document.getElementById("winOverlay").classList.add("hidden");
  document.getElementById("overOverlay").classList.add("hidden");
  document.getElementById("hud").classList.remove("hidden");
  if (isTouch) document.getElementById("ctrl").style.display = "flex";
  state = "play";
  updateHud();
  if (musicOn) bgmPlay();
}

function updateHud() {
  const h = document.getElementById("hearts");
  h.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const s = document.createElement("span");
    s.className = "heart" + (i < lives ? "" : " off");
    s.textContent = "\u2665";
    h.appendChild(s);
  }
  document.getElementById("fishCount").textContent = score + "/" + fishes.length;
  document.getElementById("bonusCount").textContent = bonus;
}

const input = { left: false, right: false, jump: false };
addEventListener("keydown", e => {
  if (["ArrowLeft", "a", "A"].includes(e.key)) input.left = true;
  if (["ArrowRight", "d", "D"].includes(e.key)) input.right = true;
  if ([" ", "ArrowUp", "w", "W"].includes(e.key)) { input.jump = true; player.jumpBuf = 0.12; e.preventDefault(); }
  if (e.key === "Enter" && state !== "play") startGame();
});
addEventListener("keyup", e => {
  if (["ArrowLeft", "a", "A"].includes(e.key)) input.left = false;
  if (["ArrowRight", "d", "D"].includes(e.key)) input.right = false;
  if ([" ", "ArrowUp", "w", "W"].includes(e.key)) input.jump = false;
});

const isTouch = matchMedia("(pointer: coarse)").matches;
function bindBtn(id, key) {
  const el = document.getElementById(id);
  const on = e => { e.preventDefault(); input[key] = true; if (key === "jump") player.jumpBuf = 0.12; el.classList.add("on"); };
  const off = e => { e.preventDefault(); input[key] = false; el.classList.remove("on"); };
  el.addEventListener("pointerdown", on);
  el.addEventListener("pointerup", off);
  el.addEventListener("pointercancel", off);
  el.addEventListener("pointerleave", off);
}
bindBtn("leftBtn", "left"); bindBtn("rightBtn", "right"); bindBtn("jumpBtn", "jump");

var startOverride = -1;
try {
  var mo = /level=(1|2)/.exec(String(location.search || ""));
  if (mo) startOverride = parseInt(mo[1], 10) - 1;
} catch (e) {}
if (startOverride === 0 || startOverride === 1) {
  document.getElementById("startBtn").textContent = startOverride === 1 ? "Los geht\u2019s \u2013 direkt im Serverraum!" : "Los geht\u2019s!";
  if (startOverride === 1) {
    var hintEl = document.createElement("p");
    hintEl.style.cssText = "margin:6px 0 0; font-size:13px; color:#282E3B;";
    hintEl.textContent = "\u{1F527} Test-Modus: Level 1 (Wiese) wird \u00fcbersprungen.";
    document.getElementById("startBtn").parentNode.insertBefore(hintEl, document.getElementById("startBtn").nextSibling);
  }
}
document.getElementById("startBtn").addEventListener("click", () => startGame(startOverride === 1 ? 1 : undefined));
document.getElementById("nextLevelBtn").addEventListener("click", () => {
  totals.score += score;
  totals.bonus += bonus;
  totals.qR += quizRight;
  totals.qT += quizTotal;
  totals.fish += score;
  startGame(1);
});
document.getElementById("winRestart").addEventListener("click", () => startGame());
document.getElementById("overRestart").addEventListener("click", () => startGame());

function spawnDust(n, big) {
  for (let i = 0; i < n; i++) player.dust.push({
    x: player.x + player.w / 2 + (Math.random() - 0.5) * 30,
    y: player.y + player.h - 2, vx: (Math.random() - 0.5) * (big ? 160 : 60),
    vy: -Math.random() * (big ? 90 : 40), r: (big ? 4 : 2.5) + Math.random() * 3, a: 1
  });
}

const AC = window.AudioContext || window.webkitAudioContext;
let audio = null;
function beep(freq, dur, type, vol, slide) {
  try {
    if (!audio) audio = new AC();
    if (audio.state === "suspended") audio.resume();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type || "square"; o.frequency.value = freq;
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, audio.currentTime + dur);
    g.gain.value = vol || 0.08;
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
    o.connect(g); g.connect(audio.destination);
    o.start(); o.stop(audio.currentTime + dur);
  } catch (e) {}
}
const sJump = () => beep(320, 0.18, "square", 0.06, 560);
const sFish = () => { beep(760, 0.1, "sine", 0.09); setTimeout(() => beep(1020, 0.14, "sine", 0.09), 70); };
const sHurt = () => beep(300, 0.3, "sawtooth", 0.08, 90);
const sStomp = () => beep(200, 0.15, "square", 0.08, 420);
const sWin = () => { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, 0.22, "sine", 0.1), i * 130)); };

const bgm = new Audio("bgm.mp3");
bgm.loop = true;
bgm.volume = 0.15;
let musicOn = true;
function bgmPlay() {
  try {
    const pr = bgm.play();
    if (pr && pr.catch) pr.catch(() => {});
  } catch (e) {}
}

function collideX(e, dx) {
  e.x += dx;
  const top = Math.floor(e.y / TILE), bot = Math.floor((e.y + e.h - 1) / TILE);
  if (dx > 0) {
    const c = Math.floor((e.x + e.w - 1) / TILE);
    for (let r = top; r <= bot; r++) if (solidAt(c, r)) { e.x = c * TILE - e.w; e.vx = 0; return true; }
  } else if (dx < 0) {
    const c = Math.floor(e.x / TILE);
    for (let r = top; r <= bot; r++) if (solidAt(c, r)) { e.x = (c + 1) * TILE; e.vx = 0; return true; }
  }
  return false;
}
function collideY(e, dy) {
  const prevBottom = e.y + e.h;
  e.y += dy;
  const left = Math.floor(e.x / TILE), right = Math.floor((e.x + e.w - 1) / TILE);
  if (dy > 0) {
    const r = Math.floor((e.y + e.h) / TILE);
    for (let c = left; c <= right; c++) {
      if (solidAt(c, r) || (platAt(c, r) && prevBottom <= r * TILE + 10)) {
        e.y = r * TILE - e.h; e.vy = 0; e.onGround = true; return true;
      }
    }
    for (const m of movers) {
      if (e.x + e.w > m.x + 4 && e.x < m.x + m.w - 4 && prevBottom <= m.y + 10 && e.y + e.h >= m.y) {
        e.y = m.y - e.h; e.vy = 0; e.onGround = true; e.ride = m; return true;
      }
    }
  } else if (dy < 0) {
    const r = Math.floor(e.y / TILE);
    for (let c = left; c <= right; c++) if (solidAt(c, r)) { e.y = (r + 1) * TILE; e.vy = 0; return true; }
  }
  return false;
}

function loseLife(respawn) {
  deathsThisRun++;
  if (player.invuln > 0 && !respawn) return;
  lives--; sHurt(); updateHud();
  if (lives <= 0) {
    state = "over";
    document.getElementById("overOverlay").classList.remove("hidden");
    document.getElementById("ctrl").style.display = "none";
  } else if (respawn) resetPlayer();
  else { player.invuln = 2; player.vy = -420; player.vx = 0; }
}

function update(dt) {
  time += dt;
  if (state === "quiz") {
    quizT -= dt;
    const fill = document.getElementById("qtimerFill");
    fill.style.width = Math.max(0, quizT / 25 * 100) + "%";
    fill.classList.toggle("low", quizT < 5);
    document.getElementById("qsec").textContent = Math.max(0, Math.ceil(quizT));
    if (quizT <= 0) resolveQuiz(-1);
    return;
  }
  for (const m of movers) {
    m.dx = m.dir * 110 * dt;
    m.x += m.dx;
    if (m.x < m.min) { m.x = m.min; m.dir = 1; }
    if (m.x > m.max) { m.x = m.max; m.dir = -1; }
  }
  if (state !== "play") return;

  if (player.ride) { player.x += player.ride.dx; player.ride = null; }

  const accel = 2400, maxV = 400;
  if (input.left) { player.vx -= accel * dt; player.face = -1; }
  if (input.right) { player.vx += accel * dt; player.face = 1; }
  if (!input.left && !input.right) player.vx *= Math.pow(0.0001, dt);
  player.vx = Math.max(-maxV, Math.min(maxV, player.vx));

  player.vy += 2600 * dt;
  player.vy = Math.min(player.vy, 1500);

  player.coyote = player.onGround ? 0.1 : Math.max(0, player.coyote - dt);
  player.jumpBuf = Math.max(0, player.jumpBuf - dt);
  if (player.jumpBuf > 0 && player.coyote > 0) {
    player.vy = -1000; player.jumpBuf = 0; player.coyote = 0; player.onGround = false; sJump();
  }
  if (!input.jump && player.vy < -500) player.vy = -500;

  if (comboT > 0) { comboT -= dt; if (comboT <= 0) comboN = 0; }
  runTime += dt;
  levelTime += dt;
  const mm = Math.floor(runTime / 60), ss = Math.floor(runTime % 60);
  const tStr = mm + ":" + (ss < 10 ? "0" : "") + ss;
  if (tStr !== lastTimeStr) {
    document.getElementById("runTime").textContent = tStr;
    lastTimeStr = tStr;
  }

  const moving = Math.abs(player.vx) > 40;
  if (moving || !player.onGround) player.idleTime = 0; else player.idleTime += dt;
  const sleeping = player.idleTime > 10;
  if (player.wasSleep && !sleeping && player.onGround) { player.vy = -420; sJump(); }
  player.wasSleep = sleeping;
  player.nextBlink -= dt;
  if (player.nextBlink <= 0) { player.blink = 0.12; player.nextBlink = 2 + Math.random() * 3.5; }
  player.blink = Math.max(0, player.blink - dt);
  for (const d of player.dust) { d.x += d.vx * dt; d.y += d.vy * dt; d.a -= dt * 2.5; }
  player.dust = player.dust.filter(d => d.a > 0);

  const wasAir = !player.onGround, pv = player.vy;
  player.onGround = false;
  collideX(player, player.vx * dt);
  collideY(player, player.vy * dt);
  if (wasAir && player.onGround) {
    player.landT = 0.22;
    if (pv > 400) spawnDust(7, true);
  }
  player.landT = Math.max(0, player.landT - dt);
  if (moving && player.onGround && Math.random() < dt * 5) spawnDust(1, false);
  player.invuln = Math.max(0, player.invuln - dt);
  player.anim += Math.abs(player.vx) * dt * 0.05;

  if (player.x < 0) { player.x = 0; player.vx = 0; }
  if (player.y > ROWS * TILE + 300) loseLife(true);

  const pRect = { x: player.x + 6, y: player.y + 4, w: player.w - 12, h: player.h - 6 };
  for (const cp of checkpoints) {
    cp.t += dt;
    if (!cp.taken && state === "play" && Math.abs((player.x + player.w / 2) - cp.x) < 42 && Math.abs((player.y + player.h / 2) - cp.y) < 46) {
      cp.taken = true;
      openQuiz();
    }
  }
  for (const f of fishes) {
    if (!f.taken && Math.abs((player.x + player.w / 2) - f.x) < 40 && Math.abs((player.y + player.h / 2) - f.y) < 44) {
      f.taken = true; score++;
        if (comboT > 0) comboN++; else comboN = 1;
        comboT = 2.6;
        if (comboN >= 3) {
          bonus += comboN - 2;
          floats.push({ x: player.x + player.w / 2, y: player.y - 18 - (comboN - 3) * 4, t: 0, combo: comboN });
          if (comboN >= 5) unlockAch("combo");
        } sFish(); updateHud();
    }
  }
  for (const f of floats) f.t += dt;
  floats = floats.filter(f => f.t < 1);
  for (const s of sparks) { s.t += dt; s.x += s.vx * dt; s.y += s.vy * dt; s.rot += dt * 6; }
  sparks = sparks.filter(s => s.t < 0.6);

  for (const e of enemies) {
    if (e.gone) continue;
    if (e.ko) {
      e.koT += dt; e.vy += 2600 * dt;
      e.x += e.vx * dt; e.y += e.vy * dt;
      e.rot += e.spin * dt;
      if (e.koT > 1.4) e.gone = true;
      continue;
    }
    if (e.dead > 0) { e.dead -= dt; continue; }
    e.vy = (e.vy || 0) + 2600 * dt;
    e.onGround = false;
    collideX(e, e.vx * dt);
    collideY(e, e.vy * dt);
    const aheadC = Math.floor((e.x + (e.vx > 0 ? e.w + 4 : -4)) / TILE);
    const footR = Math.floor((e.y + e.h + 6) / TILE);
    if (!solidAt(aheadC, footR) && !platAt(aheadC, footR) && e.onGround) e.vx *= -1;
    if (e.x < 0) { e.x = 0; e.vx = Math.abs(e.vx); }
    if (e.x < e.home - 3.5 * TILE) { e.x = e.home - 3.5 * TILE; e.vx = Math.abs(e.vx); }
    if (e.x > e.home + 3.5 * TILE) { e.x = e.home + 3.5 * TILE; e.vx = -Math.abs(e.vx); }

    if (pRect.x < e.x + e.w && pRect.x + pRect.w > e.x && pRect.y < e.y + e.h && pRect.y + pRect.h > e.y) {
      if (player.vy > 150 && player.y + player.h - e.y < 40) {
        e.ko = true; e.koT = 0; e.rot = 0;
        e.vy = -560; e.vx = (Math.random() < 0.5 ? -1 : 1) * 150;
        e.spin = (Math.random() < 0.5 ? -1 : 1) * 9;
        player.vy = -620; sStomp();
        bonus++;
        floats.push({ x: e.x + e.w / 2, y: e.y - 8, t: 0 });
        for (let i = 0; i < 6; i++) sparks.push({
          x: e.x + e.w / 2, y: e.y + e.h / 2,
          vx: (Math.random() - 0.5) * 300, vy: (Math.random() - 0.7) * 260,
          t: 0, rot: Math.random() * 6,
          c: [GREEN, PINK, BLUE, "#fff"][Math.floor(Math.random() * 4)]
        });
        updateHud();
      } else loseLife(false);
    }
  }

  if (boss && !boss.gone) {
    boss.t += dt;
    if (boss.stun > 0) boss.stun -= dt;
    else {
      boss.x += boss.vx * dt;
      if (boss.x < boss.home - 90) { boss.x = boss.home - 90; boss.vx = Math.abs(boss.vx); }
      if (boss.x > boss.home + 90) { boss.x = boss.home + 90; boss.vx = -Math.abs(boss.vx); }
    }
    if (pRect.x < boss.x + boss.w && pRect.x + pRect.w > boss.x && pRect.y < boss.y + boss.h && pRect.y + pRect.h > boss.y) {
      if (player.vy > 150 && player.y + player.h - boss.y < 46 && boss.stun <= 0) {
        boss.hp--;
        boss.stun = 1.1;
        player.vy = -680; sStomp();
        for (let i = 0; i < 10; i++) sparks.push({
          x: boss.x + boss.w / 2, y: boss.y + 20,
          vx: (Math.random() - 0.5) * 360, vy: (Math.random() - 0.8) * 300,
          t: 0, rot: Math.random() * 6,
          c: [GREEN, PINK, BLUE, "#fff"][Math.floor(Math.random() * 4)]
        });
        if (boss.hp <= 0) {
          boss.gone = true; bonus += 10;
          floats.push({ x: boss.x + boss.w / 2, y: boss.y - 12, t: 0 });
          for (let i = 0; i < 22; i++) sparks.push({
            x: boss.x + boss.w / 2, y: boss.y + boss.h / 2,
            vx: (Math.random() - 0.5) * 520, vy: (Math.random() - 0.9) * 420,
            t: 0, rot: Math.random() * 6,
            c: [GREEN, PINK, BLUE, "#fff", NAVY][Math.floor(Math.random() * 5)]
          });
          unlockAch("boss");
        }
        updateHud();
      } else if (boss.stun <= 0) loseLife(false);
    }
  }

  if (goal && player.x + player.w > goal.x + 8 && player.x < goal.x + TILE * 1.5 &&
      player.y + player.h > goal.y - TILE * 2) {
    state = "win";
    const tM = Math.floor(levelTime / 60), tS = Math.floor(levelTime % 60);
    const tStr = tM + ":" + (tS < 10 ? "0" : "") + tS;
    const MEDALS = curLevel === 1 ? [110, 160, 220] : [75, 120, 180];
    const medal = levelTime < MEDALS[0] ? "\u{1F947} Gold" : levelTime < MEDALS[1] ? "\u{1F948} Silber" : levelTime < MEDALS[2] ? "\u{1F949} Bronze" : "\u{1F3C3} Finisher";
    const fishPct = fishes.length ? score / fishes.length : 1;
    const totScore = totals.score + totals.bonus + score + bonus;
    let tagesform;
    if (fishPct >= 1 && deathsLevel === 0) tagesform = "\u{1F3C6} Katzenstark! Perfekte Tagesform!";
    else if (fishPct >= 0.7 && deathsLevel <= 1) tagesform = "\u{1F60A} Starke Tagesform!";
    else tagesform = "\u{1F634} Da geht noch mehr \u2013 Nickerchen einlegen und nochmal!";
    if (score === fishes.length && fishes.length > 0) unlockAch("fish");
    if (deathsLevel === 0) unlockAch("flawless");
    if (quizTotal >= 3 && quizRight === quizTotal) unlockAch("quiz");
    if (curLevel === 0 && levelTime < 90) unlockAch("speed");
    const isCheckpoint = (curLevel === 0);
    const tM2 = Math.floor(runTime / 60), tS2 = Math.floor(runTime % 60);
    const totStr = tM2 + ":" + (tS2 < 10 ? "0" : "") + tS2;
    if (isCheckpoint) {
      document.getElementById("winTitle").innerHTML = "\u{1F3C1} Level 1 geschafft!";
      document.getElementById("winText").innerHTML =
        "Kustomize hat das K&ouml;rbchen der Wiese erreicht!<br><b>" + score + " von " + fishes.length + " Fischen</b> gesammelt." +
        (quizTotal > 0 ? "<br><b>Quiz: " + quizRight + " von " + quizTotal + " Fragen</b> richtig" : "") +
        "<br><b>Zeit: " + tStr + "</b> &middot; <b>" + (score + bonus) + " Punkte</b> &middot; " + medal +
        "<br><span style=\"font-size:15px\">" + tagesform + "</span>";
      document.getElementById("hsEntry").style.display = "none";
      document.getElementById("hsList").innerHTML = "Deine Punkte werden im Serverraum weitergesammelt!";
      document.getElementById("winRestart").style.display = "none";
      document.getElementById("nextLevelBtn").style.display = "inline-block";
      document.getElementById("winOverlay").classList.remove("hidden");
    } else {
      document.getElementById("winTitle").innerHTML = "\u{1F3C6} Miau! Alles geschafft!";
      document.getElementById("winText").innerHTML =
        "Kustomize hat den Serverraum besiegt und das K&ouml;rbchen erreicht!<br><b>Dieses Level: " + score + " von " + fishes.length + " Fischen</b> gesammelt." +
        (quizTotal > 0 ? "<br><b>Quiz: " + quizRight + " von " + quizTotal + " Fragen</b> richtig" : "") +
        "<br><b>Punkte gesamt: " + totScore + "</b> &middot; <b>Zeit gesamt: " + totStr + "</b> &middot; " +
        "\u{1F512} Serverraum-Zeit: " + tStr + " " + medal +
        "<br><span style=\"font-size:15px\">" + tagesform + "</span>";
      const hsNow = getHS();
      const qualifies = hsNow.length < 10 || totScore > hsNow[hsNow.length - 1].score;
      document.getElementById("hsEntry").style.display = qualifies ? "block" : "none";
      document.getElementById("hsName").value = "";
      document.getElementById("winRestart").style.display = "inline-block";
      document.getElementById("nextLevelBtn").style.display = "none";
      renderHSList();
      document.getElementById("winOverlay").classList.remove("hidden");
    }
    document.getElementById("ctrl").style.display = "none";
    sWin();
    for (let i = 0; i < 80; i++) confetti.push({
      x: player.x, y: player.y, vx: (Math.random() - 0.5) * 500, vy: -Math.random() * 600 - 100,
      c: [GREEN, PINK, BLUE, "#fff"][Math.floor(Math.random() * 4)], r: Math.random() * 6, a: Math.random() * 6
    });
  }
  for (const c of confetti) { c.vy += 900 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.a += dt * 8; }

  const target = Math.max(0, Math.min(player.x - viewW * 0.42, COLS * TILE - viewW));
  camX += (target - camX) * Math.min(1, dt * 6);
}

function setFur(f) {
  furSel = f;
  for (const k in tintedCache) delete tintedCache[k];
  try { localStorage.setItem("kustomizeFur", f); } catch (e) {}
  document.getElementById("furW").style.boxShadow = f === "w" ? "0 0 0 3px #FF66C4" : "none";
  document.getElementById("furG").style.boxShadow = f === "g" ? "0 0 0 3px #FF66C4" : "none";
  document.getElementById("furO").style.boxShadow = f === "o" ? "0 0 0 3px #FF66C4" : "none";
}
document.getElementById("furW").addEventListener("click", () => setFur("w"));
document.getElementById("furG").addEventListener("click", () => setFur("g"));
document.getElementById("furO").addEventListener("click", () => setFur("o"));
let lastMusicTap = 0;
function onMusicTap() {
  const t = Date.now();
  if (t - lastMusicTap < 350) return;
  lastMusicTap = t;
  musicOn = !musicOn;
  document.getElementById("musicBtn").innerHTML = musicOn ? "\u{1F50A}" : "\u{1F507}";
  if (musicOn) bgmPlay();
  else bgm.pause();
}
document.getElementById("musicBtn").addEventListener("pointerdown", onMusicTap);
document.getElementById("musicBtn").addEventListener("click", onMusicTap);

const ACH = [
  { id: "fish", icon: "\u{1F41F}", name: "Fisch-Fest", desc: "Alle Fische eines Levels gesammelt" },
  { id: "flawless", icon: "\u{1F3C5}", name: "Unantastbar", desc: "Ziel ohne Lebenverlust erreicht" },
  { id: "quiz", icon: "\u{1F393}", name: "KI-Profi", desc: "3+ Quizfragen gestellt \u2013 alle richtig" },
  { id: "speed", icon: "\u26A1", name: "Blitzkatze", desc: "Wiese in unter 90 Sekunden" },
  { id: "boss", icon: "\u{1F5A5}\uFE0F", name: "Legacy besiegt", desc: "Den Endgegner im Serverraum besiegt" },
  { id: "combo", icon: "\u2B50", name: "Kombo-Katze", desc: "5er-Fisch-Kombo geschafft" }
];
function getAch() {
  try { return JSON.parse(localStorage.getItem("kustomizeACH") || "[]"); } catch (e) { return []; }
}
function unlockAch(id) {
  const a = getAch();
  if (a.includes(id)) return;
  a.push(id);
  try { localStorage.setItem("kustomizeACH", JSON.stringify(a)); } catch (e) {}
  const def = ACH.find(x => x.id === id);
  if (def) toastAch(def.icon + " Erfolgt freigeschaltet: " + def.name + " \u2013 " + def.desc);
  renderAch();
}
function toastAch(msg) {
  const box = document.createElement("div");
  box.style.cssText = "position:fixed;top:12px;left:50%;transform:translateX(-50%);background:#282E3B;color:#fff;padding:12px 20px;border-radius:14px;z-index:98;font-size:14px;box-shadow:0 6px 20px rgba(0,0,0,.3);transition:opacity .5s;max-width:90%;text-align:center;";
  box.textContent = msg;
  document.body.appendChild(box);
  setTimeout(() => { box.style.opacity = "0"; }, 3200);
  setTimeout(() => { box.remove(); }, 3800);
}
function renderAch() {
  const el = document.getElementById("achList");
  if (!el) return;
  const got = getAch();
  el.innerHTML = ACH.map(a => '<span style="white-space:nowrap;' + (got.includes(a.id) ? "" : "opacity:.45;") + '">' + a.icon + " " + a.name + "</span>").join(" &nbsp; ");
}

function hsKey() { return "kustomizeHS" + (curLevel === 1 ? "_L2" : ""); }
function getHS() {
  try { return JSON.parse(localStorage.getItem(hsKey()) || "[]"); } catch (e) { return []; }
}
function saveHS(name) {
  const hs = getHS();
  hs.push({ name: name, score: totals.score + totals.bonus + score + bonus, time: Math.round(runTime * 10) / 10, fish: totals.fish + score, quiz: totals.qR + quizRight, d: new Date().toISOString().slice(0, 10) });

  hs.sort((a, b) => b.score - a.score || a.time - b.time);
  try { localStorage.setItem(hsKey(), JSON.stringify(hs.slice(0, 10))); } catch (e) {}
}
function renderHSList() {
  const hs = getHS();
  const el = document.getElementById("hsList");
  if (!hs.length) { el.innerHTML = ""; return; }
  let html = "<b>Highscores (auf diesem Ger\u00e4t):</b><br>";
  hs.forEach((h, i) => {
    const m = Math.floor(h.time / 60), s = Math.floor(h.time % 60);
    html += (i + 1) + ". " + h.name + " &ndash; <b>" + h.score + " Punkte</b> (" + m + ":" + (s < 10 ? "0" : "") + s + ")<br>";
  });
  el.innerHTML = html;
}
document.getElementById("hsSave").addEventListener("click", () => {
  const name = document.getElementById("hsName").value.trim() || "Anonym";
  saveHS(name);
  document.getElementById("hsEntry").style.display = "none";
  renderHSList();
});

function openQuiz() {
  quizQ = quizPool.shift();
  if (!quizQ) return;
  const wrong = quizQ.opts.filter(o => o !== quizQ.a).sort(() => Math.random() - 0.5).slice(0, 2);
  quizMap = [quizQ.a, wrong[0], wrong[1] || "..."].sort(() => Math.random() - 0.5);
  if (new Set(quizMap).size !== 3) quizMap = [quizQ.a, wrong[0] || "...", wrong[1] || "Keine weiteren Optionen"];
  document.getElementById("qcat").textContent = "KI-Frage \u00b7 " + quizQ.diff + (quizQ.kracher ? " \u00b7 Kracher" : "");
  document.getElementById("qcat").className = "qbadge " + quizQ.diff.toLowerCase();
  document.getElementById("qtext").textContent = quizQ.q;
  const wrap = document.getElementById("qopts");
  wrap.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const btn = document.createElement("button");
    btn.className = "qopt";
    btn.innerHTML = '<span class="letter">' + "ABC"[i] + "</span>" + quizMap[i];
    btn.addEventListener("click", () => resolveQuiz(i));
    wrap.appendChild(btn);
  }
  const fb = document.getElementById("qfeedback");
  fb.className = ""; fb.innerHTML = "";
  document.getElementById("quizBtn").style.display = "none";
  document.getElementById("quizOverlay").classList.remove("hidden");
  document.getElementById("ctrl").style.display = "none";
  quizT = 25;
  state = "quiz";
}
function resolveQuiz(choice) {
  if (state !== "quiz" || quizT <= -1) return;
  quizT = -2;
  quizTotal++;
  const correct = quizMap[choice] === quizQ.a;
  const btns = document.querySelectorAll("#qopts .qopt");
  btns.forEach((btn, i) => {
    if (quizMap[i] === quizQ.a) btn.classList.add("good");
    else if (i === choice) btn.classList.add("bad");
    else btn.classList.add("dim");
  });
  const fb = document.getElementById("qfeedback");
  if (correct) {
    quizRight++;
    bonus += 5;
    updateHud();
    sFish();
    fb.className = "ok";
    fb.innerHTML = "<b>Richtig! +5 Bonuspunkte</b>" + (quizQ.expl ? "<br>" + quizQ.expl : "");
  } else {
    sHurt();
    fb.className = "no";
    fb.innerHTML = "<b>" + (choice === -1 ? "Zeit abgelaufen!" : "Leider falsch.") + "</b>" + (quizQ.expl ? "<br>" + quizQ.expl : "");
  }
  document.getElementById("quizBtn").style.display = "inline-block";
}
function closeQuiz() {
  document.getElementById("quizOverlay").classList.add("hidden");
  if (isTouch) document.getElementById("ctrl").style.display = "flex";
  state = "play";
  last = performance.now();
}
document.getElementById("quizBtn").addEventListener("click", () => { if (state === "quiz" && quizT <= -1) closeQuiz(); });
addEventListener("keydown", e => {
  if (state === "quiz") {
    if (["1", "2", "3"].includes(e.key)) resolveQuiz(parseInt(e.key) - 1);
    if (e.key === "Enter" && quizT <= -1) closeQuiz();
  }
});

function drawFish(x, y, s, col) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(x - 11 * s, y);
  ctx.lineTo(x - 5 * s, y - 7 * s);
  ctx.lineTo(x + 6 * s, y - 7 * s);
  ctx.lineTo(x + 12 * s, y);
  ctx.lineTo(x + 6 * s, y + 7 * s);
  ctx.lineTo(x - 5 * s, y + 7 * s);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 12 * s, y); ctx.lineTo(x + 18 * s, y - 6 * s); ctx.lineTo(x + 18 * s, y + 6 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = NAVY;
  ctx.beginPath(); ctx.arc(x - 4 * s, y - 1 * s, 1.6 * s, 0, 7); ctx.fill();
}

function drawEnemy(e) {
  if (e.gone) return;
  const sq = e.ko ? 1 : (e.dead > 0 ? 1 - e.dead * 1.4 : 1);
  const h = e.h * Math.max(0.15, sq);
  ctx.save();
  ctx.translate(e.x + e.w / 2, e.y + e.h);
  if (e.ko) {
    ctx.rotate(e.rot);
    ctx.translate(0, -e.h / 2);
    const sh = Math.max(0.1, 1 - e.koT * 0.5);
    ctx.scale(sh, sh);
    ctx.translate(0, e.h / 2);
  }
  ctx.scale(1, Math.max(0.15, sq));
  ctx.fillStyle = BLUE;
  ctx.beginPath();
  ctx.roundRect(-e.w / 2, -h, e.w, h, [16, 16, 6, 6]);
  ctx.fill();
  ctx.fillStyle = "#3ec5cb";
  ctx.fillRect(-e.w / 2 + 4, -10, e.w - 8, 10);
  ctx.fillStyle = "#fff";
  const ex = e.vx > 0 ? 4 : -4;
  ctx.beginPath(); ctx.arc(-10 + ex, -h + 14, 7, 0, 7); ctx.arc(10 + ex, -h + 14, 7, 0, 7); ctx.fill();
  ctx.fillStyle = NAVY;
  if (e.ko) {
    ctx.strokeStyle = NAVY;
    ctx.lineWidth = 2.5;
    for (const exx of [-10 + ex, 10 + ex]) {
      ctx.beginPath();
      ctx.moveTo(exx - 3.5, -h + 10.5); ctx.lineTo(exx + 3.5, -h + 17.5);
      ctx.moveTo(exx + 3.5, -h + 10.5); ctx.lineTo(exx - 3.5, -h + 17.5);
      ctx.stroke();
    }
  } else {
    const look = e.vx > 0 ? 2.5 : -2.5;
    ctx.beginPath(); ctx.arc(-10 + ex + look, -h + 14, 3, 0, 7); ctx.arc(10 + ex + look, -h + 14, 3, 0, 7); ctx.fill();
  }
  ctx.strokeStyle = PINK; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -h); ctx.lineTo(0, -h - 10); ctx.stroke();
  ctx.fillStyle = PINK;
  ctx.beginPath(); ctx.arc(0, -h - 12, 4, 0, 7); ctx.fill();
  ctx.restore();
}

function drawCheckpoint(cp) {
  const bob = Math.sin(cp.t * 2.2) * 7;
  const x = cp.x, y = cp.y + bob;
  ctx.globalAlpha = cp.taken ? 0.28 : 1;
  ctx.fillStyle = cp.taken ? "#9aa3ad" : "#fff";
  ctx.strokeStyle = cp.taken ? "#b7bcc4" : GREEN;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, 24, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = cp.taken ? "#7d858e" : NAVY;
  ctx.font = "bold 30px Verdana, sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(cp.taken ? "\u2713" : "?", x, y + 2);
  if (!cp.taken) {
    ctx.strokeStyle = "rgba(255,102,196,.75)";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, 32 + Math.sin(cp.t * 3) * 3, 0, 7); ctx.stroke();
    ctx.fillStyle = PINK;
    ctx.beginPath(); ctx.arc(x + 18, y - 24, 3, 0, 7); ctx.arc(x - 20, y + 16, 2.5, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.textBaseline = "alphabetic";
}

function drawBoss() {
  const b = boss;
  ctx.save();
  const wob = Math.sin(b.t * 3) * 0.03;
  ctx.translate(b.x + b.w / 2, b.y + b.h);
  ctx.rotate(wob);
  ctx.translate(-b.w / 2, -b.h);
  const flash = b.stun > 0 && Math.floor(b.stun * 12) % 2 === 0;
  ctx.fillStyle = flash ? "#fff" : NAVY;
  ctx.strokeStyle = GREEN;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(0, 10, b.w, b.h - 10, [14, 14, 6, 6]); ctx.fill(); ctx.stroke();
  ctx.fillStyle = flash ? "#fff" : "#1d2431";
  ctx.beginPath(); ctx.roundRect(10, 22, b.w - 20, 44, 8); ctx.fill();
  if (!flash) {
    ctx.fillStyle = GREEN;
    for (let i = 0; i < 3; i++) {
      const lw = 34 + Math.sin(b.t * 4 + i) * 10;
      ctx.globalAlpha = 0.5 + (i % 2) * 0.3;
      ctx.fillRect(18, 30 + i * 12, lw, 5);
    }
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = "#fff";
  ctx.beginPath(); ctx.arc(30, 84, 10, 0, 7); ctx.arc(b.w - 30, 84, 10, 0, 7); ctx.fill();
  ctx.fillStyle = NAVY;
  const eo = b.vx > 0 ? 3 : -3;
  ctx.beginPath(); ctx.arc(30 + eo, 84, 4.5, 0, 7); ctx.arc(b.w - 30 + eo, 84, 4.5, 0, 7); ctx.fill();
  ctx.strokeStyle = GREEN;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(30, 82, 13, Math.PI * 1.15, Math.PI * 1.85); ctx.arc(b.w - 30, 82, 13, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(b.w / 2, 10); ctx.lineTo(b.w / 2, -14); ctx.stroke();
  ctx.fillStyle = b.hp > 0 ? PINK : "#999";
  ctx.beginPath(); ctx.arc(b.w / 2, -18, 5, 0, 7); ctx.fill();
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i < b.hp ? "#ff5b5b" : "#3a4356";
    ctx.beginPath(); ctx.arc(24 + i * 14, b.h - 16, 5, 0, 7); ctx.fill();
  }
  ctx.fillStyle = "#333a4b";
  ctx.fillRect(18, b.h - 34, b.w - 36, 6);
  ctx.restore();
}

function drawGoal() {
  const gx = goal.x, gy = goal.y;
  ctx.fillStyle = NAVY;
  ctx.fillRect(gx + 30, gy - TILE * 2.2, 6, TILE * 2.2);
  ctx.fillStyle = PINK;
  ctx.beginPath();
  ctx.moveTo(gx + 36, gy - TILE * 2.2);
  ctx.lineTo(gx + 36 + 52, gy - TILE * 2.2 + 16);
  ctx.lineTo(gx + 36, gy - TILE * 2.2 + 32);
  ctx.closePath(); ctx.fill();
  const bob = Math.sin(time * 3) * 4;
  drawFish(gx + 24, gy - TILE * 2.6 + bob, 1.1, BLUE);
  ctx.fillStyle = GREEN;
  ctx.beginPath();
  ctx.roundRect(gx - 6, gy + TILE - 26, TILE + 20, 26, [4, 4, 12, 12]);
  ctx.fill();
  ctx.fillStyle = GREEN_D;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(gx + 4 + i * 16, gy + TILE - 26, 5, 0, 7); ctx.fill(); }
}

function draw() {
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const TH = THEMES[curLevel];
  const sky = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  sky.addColorStop(0, TH.sky1);
  sky.addColorStop(1, TH.sky2);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, viewW, VIEW_H + worldOffY);

  ctx.fillStyle = TH.cloud;
  for (let i = 0; i < 8; i++) {
    const cx = (i * 380 - camX * 0.25) % (viewW + 400) - 100;
    const cy = 70 + (i % 3) * 90;
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, 7); ctx.arc(cx + 32, cy + 8, 26, 0, 7); ctx.arc(cx - 30, cy + 10, 24, 0, 7);
    ctx.fill();
  }
  const baseY = worldOffY + VIEW_H;
  ctx.fillStyle = TH.hill1;
  for (let i = 0; i < 10; i++) {
    const hx = (i * 520 - camX * 0.5) % (viewW + 700) - 200;
    ctx.beginPath();
    ctx.arc(hx, baseY - 60, 190, Math.PI, 0);
    ctx.arc(hx + 260, baseY - 60, 130, Math.PI, 0);
    ctx.fill();
  }
  ctx.fillStyle = TH.hill2;
  for (let i = 0; i < 10; i++) {
    const hx = (i * 520 + 260 - camX * 0.5) % (viewW + 700) - 200;
    ctx.beginPath();
    ctx.arc(hx, baseY - 55, 120, Math.PI, 0);
    ctx.fill();
  }

  ctx.save();
  ctx.translate(-camX, worldOffY);

  const c0 = Math.max(0, Math.floor(camX / TILE) - 1);
  const c1 = Math.min(COLS - 1, Math.ceil((camX + viewW) / TILE) + 1);
  for (let r = 0; r < ROWS; r++) for (let c = c0; c <= c1; c++) {
    const ch = LEVEL[r][c];
    const x = c * TILE, y = r * TILE;
    if (ch === "#") {
      const top = !solidAt(c, r - 1);
      ctx.fillStyle = top ? TH.grassTop : NAVY;
      ctx.fillRect(x, y, TILE, TILE);
      if (top) {
        ctx.fillStyle = TH.grassTopD;
        ctx.fillRect(x, y + TILE - 12, TILE, 12);
        ctx.fillStyle = TH.grassLite;
        ctx.fillRect(x + 6, y + 8, 8, 6); ctx.fillRect(x + 26, y + 16, 10, 7);
      } else {
        ctx.fillStyle = "#333b4b";
        ctx.fillRect(x + 8, y + 10, 10, 8); ctx.fillRect(x + 28, y + 28, 8, 6);
      }
    } else if (ch === "=") {
      ctx.fillStyle = BLUE;
      ctx.beginPath(); ctx.roundRect(x, y + 4, TILE, 20, 8); ctx.fill();
      ctx.fillStyle = "#8feef2";
      ctx.beginPath(); ctx.arc(x + 12, y + 9, 3.5, 0, 7); ctx.arc(x + 30, y + 9, 3.5, 0, 7); ctx.fill();
    }
  }

  for (const m of movers) {
    ctx.fillStyle = PINK;
    ctx.beginPath(); ctx.roundRect(m.x, m.y, m.w, m.h, 10); ctx.fill();
    ctx.fillStyle = "#ffa1dc";
    ctx.beginPath(); ctx.arc(m.x + 14, m.y + 6, 3.5, 0, 7); ctx.arc(m.x + m.w / 2, m.y + 6, 3.5, 0, 7); ctx.arc(m.x + m.w - 14, m.y + 6, 3.5, 0, 7); ctx.fill();
  }

  for (const f of fishes) {
    if (f.taken) continue;
    f.t += 0.05;
    drawFish(f.x, f.y + Math.sin(f.t) * 5, 1, PINK);
  }

  for (const e of enemies) if (!e.gone && (e.ko || e.dead <= 0 || e.dead > 0.2)) drawEnemy(e);

  for (const s of sparks) {
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.rot);
    ctx.fillStyle = s.c;
    const a = Math.max(0, 1 - s.t / 0.6);
    ctx.globalAlpha = a;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.moveTo(0, 0); ctx.lineTo(2, 6); ctx.lineTo(-2, 6);
    }
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  for (const f of floats) {
    ctx.globalAlpha = Math.max(0, 1 - f.t);
    ctx.fillStyle = PINK;
    ctx.font = "bold 26px Verdana, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(f.combo ? "\u2b50 Kombi \u00d7" + f.combo : "+1", f.x, f.y - f.t * 50);
    ctx.globalAlpha = 1;
  }

  for (const cp of checkpoints) drawCheckpoint(cp);
  if (boss && !boss.gone) drawBoss();
  if (goal) drawGoal();

  for (const d of player.dust) {
    ctx.fillStyle = "rgba(255,255,255," + Math.max(0, d.a) * 0.8 + ")";
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill();
  }
  drawCat();

  for (const c of confetti) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.a);
    ctx.fillStyle = c.c;
    ctx.fillRect(-c.r, -c.r / 2, c.r * 2, c.r);
    ctx.restore();
  }
  ctx.restore();
}

function drawCat() {
  const p = player;
  if (p.invuln > 0 && Math.floor(time * 14) % 2 === 0) return;
  const moving = Math.abs(p.vx) > 40;
  let frame;
  if (!p.onGround) {
    if (p.vy < -600) frame = "jump_1";
    else if (p.vy < -100) frame = "jump_2";
    else if (p.vy > 150) frame = "land_1";
    else frame = "jump_3";
  } else if (p.landT > 0) {
    frame = p.landT > 0.08 ? "land_2" : "land_3";
  } else if (moving) {
    frame = "run_" + (Math.floor(p.anim / 2) % 8 + 1);
  } else if (p.idleTime > 10) {
    frame = "sleep_" + (Math.floor(time * 1.5) % 3 + 1);
  } else if (p.idleTime > 4) {
    frame = "lick_" + (Math.floor(time * 3) % 3 + 1);
  } else {
    frame = "sit_" + (Math.floor(time * 2) % 3 + 1);
  }

  ctx.save();
  ctx.translate(p.x + p.w / 2, p.y + p.h);
  if (p.face === -1) ctx.scale(-1, 1);
  const img = furImg(frame);
  const M = SHEET_META[frame];
  const imgOk = img && M && (img.naturalWidth !== undefined ? (img.complete && img.naturalWidth > 0) : img.width > 0);
  if (imgOk) {
    ctx.drawImage(img, (M.ox - ANCHOR_X) * CAT_S, (M.oy - GROUND_Y) * CAT_S, M.w * CAT_S, M.h * CAT_S);
  } else {
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = GREEN;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(0, -32, 20, 30, 0, 0, 7); ctx.fill(); ctx.stroke();
  }
  if (frame.indexOf("sleep") === 0) {
    ctx.fillStyle = NAVY;
    for (let i = 0; i < 3; i++) {
      const zt = ((time * 0.8) + i * 0.33) % 1;
      ctx.globalAlpha = Math.max(0, 1 - zt) * 0.8;
      ctx.font = "bold " + Math.round(10 + i * 5 + zt * 4) + "px Verdana, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Z", (30 + i * 8 + zt * 8) * CAT_S, (-205 - i * 12 - zt * 12) * CAT_S);
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

let last = performance.now();
let loopBroken = false;
function loop(now) {
  try {
    const dt = Math.min(1 / 30, (now - last) / 1000);
    last = now;
    update(dt);
    draw();
    setFur(furSel);
renderAch();

  } catch (e) {
    if (!loopBroken) {
      loopBroken = true;
      const box = document.createElement("div");
      box.style.cssText = "position:fixed;top:10px;left:10px;right:10px;background:#fde9f5;color:#8a2b66;padding:12px;border-radius:12px;z-index:99;font-size:13px;";
      box.textContent = "Ups, ein Fehler ist aufgetreten: " + e.message;
      document.body.appendChild(box);
    }
  }
}
setFur(furSel);
renderAch();
requestAnimationFrame(loop);
// ===== Quiz-Tests: Checkpoints statt Roboter-Zwang =====
startGame(); lives = 99;
console.log('Checkpoints L1 vorhanden:', checkpoints.length >= 5 ? 'PASS (' + checkpoints.length + ')' : 'FAIL');
const diffs = quizPool.slice(0, 6).map(q => q.diff[0]);
console.log('Balance L/M-Rotation:', JSON.stringify(diffs) === JSON.stringify(['L','M','L','M','L','M']) ? 'PASS (' + diffs.join(',') + ')' : 'PRUEFEN (' + diffs.join(',') + ')');
const ids = quizPool.map(q => q.id);
console.log('Pool 50 eindeutig:', new Set(ids).size === 50 ? 'PASS' : 'FAIL');

// Roboter-Sprung: KEIN Quiz mehr
const e1 = enemies[0];
player.x = e1.x; player.y = e1.y - 150; player.vx = 0; player.vy = 0; player.onGround = false; player.invuln = 0;
for (let i = 0; i < 200; i++) { update(1/60); if (e1.ko) break; }
console.log('Roboter KO ohne Quiz:', e1.ko && state === 'play' ? 'PASS' : 'FAIL (state=' + state + ')');

// Checkpoint 1: Sprung in die Kugel -> Quiz
const cp1 = checkpoints[0];
player.x = cp1.x - player.w / 2; player.y = cp1.y - player.h / 2; player.vx = 0; player.vy = 0; player.invuln = 0;
for (let i = 0; i < 10; i++) update(1/60);
console.log('Checkpoint oeffnet Quiz:', state === 'quiz' ? 'PASS' : 'FAIL');
console.log('Kugel verbraucht:', cp1.taken ? 'PASS' : 'FAIL');
console.log('quizMap 3 eindeutige Optionen:', quizMap.length === 3 && new Set(quizMap).size === 3 ? 'PASS' : 'FAIL (doppelte!)');
console.log('quizMap enthaelt Antwort:', quizMap.includes(quizQ.a) ? 'PASS' : 'FAIL');
console.log('Countdown 25s:', quizT > 24 ? 'PASS (' + quizT.toFixed(1) + ')' : 'FAIL');
const ci = quizMap.indexOf(quizQ.a);
resolveQuiz(ci);
console.log('Richtig = 6 Punkte (1+5):', bonus === 6 ? 'PASS' : 'FAIL (' + bonus + ')');
closeQuiz();
console.log('state play:', state === 'play' ? 'PASS' : 'FAIL');
console.log('Timer laeuft:', runTime > 0 ? 'PASS' : 'FAIL');
saveHS('Testkatze');
console.log('Highscore:', getHS().length === 1 && getHS()[0].name === 'Testkatze' ? 'PASS' : 'FAIL');

// Checkpoint 2: Timeout zaehlt
const cp2 = checkpoints[1];
player.x = cp2.x - player.w / 2; player.y = cp2.y - player.h / 2; player.vx = 0; player.vy = 0; player.invuln = 0;
for (let i = 0; i < 10; i++) update(1/60);
console.log('Zweiter Checkpoint oeffnet Quiz:', state === 'quiz' ? 'PASS' : 'FAIL');
quizT = 0.01; for (let k = 0; k < 3; k++) update(1/60);
console.log('Timeout gezaehlt:', quizTotal === 2 && quizRight === 1 ? 'PASS' : 'FAIL');
closeQuiz();
console.log('Musik-Objekt da:', typeof bgm !== 'undefined' && bgm.loop === true && bgm.volume === 0.15 ? 'PASS' : 'FAIL');
// REGRESSION: Gerenderte Optionen duerfen nie 'undefined' sein
startGame(); lives = 99;
const cp3 = checkpoints[2];
player.x = cp3.x - player.w / 2; player.y = cp3.y - player.h / 2; player.vx = 0; player.vy = 0; player.invuln = 0;
for (let i = 0; i < 10; i++) update(1/60);
console.log('Dritter Checkpoint:', state === 'quiz' ? 'PASS' : 'FAIL');
console.log('Alle 3 Optionen sind Texte:', quizMap.every(o => typeof o === 'string' && o.length > 0) ? 'PASS' : 'FAIL');
console.log('Optionen stammen aus der Frage:', quizMap.every(o => quizQ.opts.includes(o)) ? 'PASS' : 'FAIL');
closeQuiz();
