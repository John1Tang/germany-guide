#!/usr/bin/env node
'use strict';
/**
 * Rewrite only conversations.C1 and conversations.C2 for all 35 places.
 * Does not touch A1–B2, app.js, css, or index.html.
 */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const DATA_PATH = '/workspace/germany-guide/js/data.js';
const REVIEW_PATH = '/tmp/dialogue-review-c.txt';

const L = (who, de, en) => ({ who, de, en });
const V = (de, en) => ({ de, en });
const C = (title, titleEn, lines, vocab) => ({ title, titleEn, lines, vocab });

/** @type {Record<string, {C1: object, C2: object}>} */
const PACKS = {};
function add(id, pack) {
  if (!pack.C1 || !pack.C2) throw new Error('missing C1/C2 for ' + id);
  if (pack.C1.lines.length < 6 || pack.C1.lines.length > 10) throw new Error(id + ' C1 lines');
  if (pack.C2.lines.length < 6 || pack.C2.lines.length > 10) throw new Error(id + ' C2 lines');
  PACKS[id] = pack;
}

// ===================== STATES =====================

add('DE-BW', {
  C1: C('Spätzle bestellen und den Schwarzwald planen', 'Ordering spaetzle and planning the Black Forest', [
    L('Gast', 'Ich hätte gern Käsespätzle – aber sagen Sie ehrlich: lohnt sich die Portion für zwei?', 'I would like cheese spaetzle – but tell me honestly: is the portion enough for two?'),
    L('Kellnerin', 'Bei uns ja. Die Spätzle kommen frisch aus der Presse, und der Käse ist kräftig.', 'Here yes. The spaetzle come fresh from the press, and the cheese is strong.'),
    L('Gast', 'Wir haben nur einen Tag. Schwarzwald oder Heidelberg – was ist realistischer mit Kind?', 'We only have one day. Black Forest or Heidelberg – what is more realistic with a child?'),
    L('Kellnerin', 'Heidelberg ist kürzer und klarer zu Fuß. Der Schwarzwald braucht Auto und Geduld.', 'Heidelberg is shorter and clearer on foot. The Black Forest needs a car and patience.'),
    L('Gast', 'Und Maultaschen zum Mitnehmen für unterwegs?', 'And maultaschen to take away for the road?'),
    L('Kellnerin', 'Gern, in Brühe oder gebraten. Fürs Auto eher gebraten, sonst wird es nass.', 'Gladly, in broth or pan-fried. For the car rather pan-fried, otherwise it gets wet.'),
    L('Gast', 'Gut. Dann Heidelberg heute und Spätzle jetzt – das reicht als Plan.', 'Good. Then Heidelberg today and spaetzle now – that is enough of a plan.'),
    L('Kellnerin', 'Genau so machen es viele Familien aus dem Südwesten auch.', 'That is exactly how many families from the southwest do it too.')
  ], [V('die Presse', 'spaetzle press'), V('kräftig', 'strong / robust'), V('realistisch', 'realistic'), V('zum Mitnehmen', 'to take away'), V('gebraten', 'pan-fried')]),
  C2: C('Zwischen Museum und Weinberg in Stuttgart', 'Between museum and vineyard in Stuttgart', [
    L('Besucherin', 'Nach dem Mercedes-Benz Museum fühlt sich die Stadt plötzlich sehr technisch an. Wo finde ich wieder Alltag?', 'After the Mercedes-Benz Museum the city suddenly feels very technical. Where do I find everyday life again?'),
    L('Passant', 'Gehen Sie Richtung Weinberge über den Talkessel. Dort riechen Sie Erde statt Auspuff.', 'Head toward the vineyards above the basin. There you smell soil instead of exhaust.'),
    L('Besucherin', 'Lohnt sich das Porsche Museum noch am selben Tag, oder wird das zu viel Blech?', 'Is the Porsche Museum still worth it on the same day, or does that become too much metal?'),
    L('Passant', 'Wenn Sie Technik wirklich mögen, ja. Sonst lieber Wilhelma oder ein Schwabenwirt mit Linsen und Spätzle.', 'If you really like technology, yes. Otherwise rather Wilhelma or a Swabian inn with lentils and spaetzle.'),
    L('Besucherin', 'Ich dachte, Stuttgart sei nur Autostadt. Die Steigungen überraschen mich.', 'I thought Stuttgart was only a car city. The slopes surprise me.'),
    L('Passant', 'Genau. Wer nur die Museen abfährt, verpasst, dass hier Leute bergauf zur Arbeit laufen.', 'Exactly. Anyone who only drives the museums misses that people here walk uphill to work.'),
    L('Besucherin', 'Dann streiche ich das zweite Museum und laufe erstmal nach oben.', 'Then I will drop the second museum and walk uphill first.'),
    L('Passant', 'Nehmen Sie Wasser mit. Die Aussicht entschädigt, der Anstieg nicht von allein.', 'Take water with you. The view makes up for it; the climb does not do that by itself.')
  ], [V('der Talkessel', 'basin / bowl (of a city)'), V('der Auspuff', 'exhaust'), V('abfahren', 'to drive through / tick off by car'), V('bergauf', 'uphill'), V('entschädigen', 'to make up for / compensate')])
});

add('DE-BY', {
  C1: C('Neuschwanstein mit knapper Zeit', 'Neuschwanstein with little time', [
    L('Touristin', 'Wir wollen Neuschwanstein sehen, haben aber nur einen Nachmittag. Online-Tickets sind ausverkauft.', 'We want to see Neuschwanstein but only have one afternoon. Online tickets are sold out.'),
    L('Mitarbeiter', 'Ohne Zeitfenster kommen Sie kaum in die Innenräume. Den Hof und die Aussicht schaffen Sie trotzdem.', 'Without a time slot you hardly get into the interior. You can still manage the courtyard and the view.'),
    L('Touristin', 'Ist Rothenburg am selben Tag noch sinnvoll, oder wird das Stress?', 'Is Rothenburg still sensible on the same day, or does that become stressful?'),
    L('Mitarbeiter', 'Stress. Rothenburg braucht Ruhe und Abendlicht. Heute lieber Füssen und die Schlucht.', 'Stress. Rothenburg needs calm and evening light. Today better Füssen and the gorge.'),
    L('Touristin', 'Unser Kind wird ungeduldig. Gibt es unterwegs etwas Warmes außer Souvenirbrezn?', 'Our child is getting impatient. Is there anything warm along the way besides souvenir pretzels?'),
    L('Mitarbeiter', 'In Hohenschwangau gibt es einfache Gasthäuser mit Weißwurst bis mittags – danach eher Schweinernes.', 'In Hohenschwangau there are simple inns with Weisswurst until midday – after that rather pork dishes.'),
    L('Touristin', 'Also: Schloss von außen, kurzer Spaziergang, warm essen, Rothenburg verschieben.', 'So: castle from outside, short walk, eat something warm, postpone Rothenburg.'),
    L('Mitarbeiter', 'Das ist der vernünftige Plan. Die Zugspitze lassen Sie bei dem Zeitdruck sowieso weg.', 'That is the sensible plan. Skip the Zugspitze anyway with that time pressure.')
  ], [V('das Zeitfenster', 'time slot'), V('die Innenräume', 'interior rooms'), V('ungeduldig', 'impatient'), V('verschieben', 'to postpone'), V('der Zeitdruck', 'time pressure')]),
  C2: C('Bayern jenseits von Schloss und Maß', 'Bavaria beyond castle and stein', [
    L('Reisende', 'Ich kenne Bayern vor allem von Neuschwanstein und Oktoberfest-Fotos. Was halten Einheimische davon?', 'I know Bavaria mainly from Neuschwanstein and Oktoberfest photos. What do locals make of that?'),
    L('Wirt', 'Beides gehört dazu, aber es ist nicht der Alltag. Alltag ist früher Feierabend, Dialekt und ernst genommene Brezn.', 'Both belong to it, but that is not everyday life. Everyday life is an early end to the workday, dialect, and pretzels taken seriously.'),
    L('Reisende', 'Würden Sie Obatzda einem Gast empfehlen, der starken Käse nicht mag?', 'Would you recommend Obatzda to a guest who does not like strong cheese?'),
    L('Wirt', 'Eher nicht. Dann besser milde Weißwurst mit süßem Senf – und erklären, dass man die Haut nicht mitisst.', 'Rather not. Then better mild Weisswurst with sweet mustard – and explain that you do not eat the skin.'),
    L('Reisende', 'Für einen zweiten Besuch: Alpen oder fränkische Altstadt?', 'For a second visit: Alps or a Franconian old town?'),
    L('Wirt', 'Wenn Sie Wandern mögen, Alpen. Wenn Sie Geschichte und Wein wollen, Franken. Beides in einem Wochenende ist unehrlich.', 'If you like hiking, the Alps. If you want history and wine, Franconia. Doing both in one weekend is dishonest.'),
    L('Reisende', 'Unehrlich – das ist ein hartes Wort für einen Reiseplan.', 'Dishonest – that is a harsh word for a travel plan.'),
    L('Wirt', 'Hart, aber hilfreich. Wer hetzt, sieht nur Fassaden und vergisst den Senf auf dem Teller.', 'Harsh, but helpful. Anyone who rushes only sees façades and forgets the mustard on the plate.')
  ], [V('der Feierabend', 'end of the workday'), V('mild', 'mild'), V('die Haut', 'skin (of a sausage)'), V('unehrlich', 'dishonest'), V('hetzen', 'to rush')])
});

add('DE-BE', {
  C1: C('Currywurst und Ticketchaos am Imbiss', 'Currywurst and ticket chaos at the snack stand', [
    L('Kunde', 'Eine Currywurst scharf, dazu Pommes. Und eine kurze Frage: lohnt die Museumsinsel-Karte für nur zwei Museen?', 'One currywurst hot, plus fries. And a quick question: is the Museum Island ticket worth it for only two museums?'),
    L('Verkäuferin', 'Wenn Sie Pergamon und Neues Museum meinen – ja. Sonst Einzelkarten.', 'If you mean the Pergamon and the Neues Museum – yes. Otherwise single tickets.'),
    L('Kunde', 'Pergamon ist doch teilweise geschlossen, oder?', 'The Pergamon is partly closed, though, right?'),
    L('Verkäuferin', 'Stimmt, Teile sind ausgelagert. Prüfen Sie vorher online, sonst stehen Sie vor Absperrband.', 'True, parts are relocated. Check online beforehand, otherwise you will stand in front of barrier tape.'),
    L('Kunde', 'Mein Deutsch ist okay, aber die Durchsagen in der U-Bahn verstehe ich nur halb.', 'My German is okay, but I only half understand the announcements on the U-Bahn.'),
    L('Verkäuferin', 'Schauen Sie auf die Anzeigetafel. Die Linie und die Endstation reichen meist.', 'Look at the display board. The line and the terminus are usually enough.'),
    L('Kunde', 'Danke. Und die Currywurst – mit Darm oder ohne?', 'Thanks. And the currywurst – with casing or without?'),
    L('Verkäuferin', 'Ohne ist hier Standard. Mit Darm sagen Sie extra.', 'Without is standard here. With casing you say so specially.')
  ], [V('auslagern', 'to relocate / move off-site'), V('das Absperrband', 'barrier tape'), V('die Durchsage', 'announcement'), V('die Endstation', 'terminus'), V('der Darm', 'casing (sausage)')]),
  C2: C('Kiez statt Checkliste in Berlin', 'Neighbourhood instead of checklist in Berlin', [
    L('Tourist', 'Ich habe Brandenburger Tor, Reichstag und East Side Gallery hinter mir. Irgendwie fühle ich mich trotzdem leer.', 'I have the Brandenburg Gate, Reichstag and East Side Gallery behind me. Somehow I still feel empty.'),
    L('Berliner', 'Weil Sie Motive gesammelt haben, keine Nachmittage. Bleiben Sie mal in einem Kiez ohne Sehenswürdigkeitenliste.', 'Because you collected motifs, not afternoons. Stay in a neighbourhood without a sights list for once.'),
    L('Tourist', 'Zum Beispiel?', 'For example?'),
    L('Berliner', 'Prenzlauer Berg ohne Tour, oder ein Stück Spreeweg ohne Selfie-Stopp. Und essen Sie Buletten in einer Kneipe, nicht am Tor.', 'Prenzlauer Berg without a tour, or a stretch of the Spree path without a selfie stop. And eat Buletten in a pub, not at the Gate.'),
    L('Tourist', 'Die Currywurst war gut – aber fühlt sich wie Pflichtprogramm an.', 'The currywurst was good – but it feels like a required programme.'),
    L('Berliner', 'Dann war sie Pflicht. Nächstes Mal bestellen Sie, worauf Sie Lust haben, nicht worauf die Broschüre Lust hat.', 'Then it was an obligation. Next time order what you feel like, not what the brochure feels like.'),
    L('Tourist', 'Hört sich einfach an, ist aber schwer, wenn man Angst hat, etwas zu verpassen.', 'Sounds simple, but it is hard when you are afraid of missing something.'),
    L('Berliner', 'In Berlin verpasst man immer etwas. Das gehört dazu – sonst wird die Stadt nur Kulisse.', 'In Berlin you always miss something. That is part of it – otherwise the city becomes only a backdrop.'),
    L('Tourist', 'Dann streiche ich den Fernsehturm und setze mich einfach an die Spree.', 'Then I will drop the TV Tower and simply sit by the Spree.')
  ], [V('der Kiez', 'neighbourhood (Berlin)'), V('das Motiv', 'motif / photo subject'), V('das Pflichtprogramm', 'required programme'), V('verpassen', 'to miss'), V('die Kulisse', 'backdrop')])
});
add('DE-BB', {
  C1: C('Spreewald-Kahn mit Kind und Wetterzweifel', 'Spreewald boat with a child and weather doubts', [
    L('Besucherin', 'Wir wollen in den Spreewald, aber es nieselt. Fahren die Kähne trotzdem?', 'We want to go to the Spreewald, but it is drizzling. Do the boats still run?'),
    L('Mitarbeiterin', 'Meist ja, mit Plane. Bei starkem Regen entscheiden die Fahrer kurzfristig.', 'Usually yes, with a cover. In heavy rain the boatmen decide at short notice.'),
    L('Besucherin', 'Unser Kind ist zwei. Wie lange dauert eine kurze Tour, ohne dass es quengelt?', 'Our child is two. How long is a short tour without it getting fussy?'),
    L('Mitarbeiterin', 'Eine Stunde reicht. Nehmen Sie eine Banane und eine dünne Jacke mit – der Wind geht über dem Wasser.', 'An hour is enough. Take a banana and a thin jacket – the wind crosses the water.'),
    L('Besucherin', 'Und zum Essen danach – wirklich überall Gurken?', 'And to eat afterwards – really pickles everywhere?'),
    L('Mitarbeiterin', 'Gurken und Leinöl-Quark sind typisch. Für Kinder oft einfacher: Brötchen und klare Brühe.', 'Pickles and quark with linseed oil are typical. For children often simpler: rolls and clear broth.'),
    L('Besucherin', 'Sanssouci wollten wir auch noch. Geht beides an einem Tag?', 'We also wanted Sanssouci. Can we do both in one day?'),
    L('Mitarbeiterin', 'Nur mit frühem Start und Auto. Sonst heute Kahn, morgen Park – sonst hetzen Sie nur.', 'Only with an early start and a car. Otherwise boat today, park tomorrow – or you will only rush.')
  ], [V('nieseln', 'to drizzle'), V('die Plane', 'tarpaulin / cover'), V('quengeln', 'to get fussy / whine'), V('das Leinöl', 'linseed oil'), V('hetzen', 'to rush')]),
  C2: C('Brandenburg zwischen Stille und Tagesausflug', 'Brandenburg between quiet and day trip', [
    L('Reisender', 'Viele Berliner behandeln Brandenburg wie einen Hinterhof fürs Wochenende. Stört das hier?', 'Many Berliners treat Brandenburg like a backyard for the weekend. Does that bother people here?'),
    L('Parkwächterin', 'Manchmal. Die Parks brauchen Ruhe, und Autokolonnen am Sonntag helfen nicht.', 'Sometimes. The parks need quiet, and Sunday car convoys do not help.'),
    L('Reisender', 'Ich wollte eigentlich nur Cecilienhof sehen und wieder weg. Ist das zu knapp gedacht?', 'I actually only wanted to see Cecilienhof and leave again. Is that thinking too narrowly?'),
    L('Parkwächterin', 'Für die Konferenzgeschichte reicht es. Für Brandenburg nicht. Setzen Sie sich danach irgendwo ans Wasser ohne Schild.', 'For the conference history it is enough. For Brandenburg it is not. Afterwards sit somewhere by the water without a sign.'),
    L('Reisender', 'Spreewald oder Havelseen – was würden Sie bei einem ruhigen Tag wählen?', 'Spreewald or Havel lakes – which would you choose on a quiet day?'),
    L('Parkwächterin', 'Havel, wenn Sie rudern oder schwimmen wollen. Spreewald, wenn Sie zuhören wollen – dem Kahnführer und dem Schilf.', 'Havel if you want to row or swim. Spreewald if you want to listen – to the boatman and the reeds.'),
    L('Reisender', 'Zuhören als Reiseziel. Das habe ich so noch nicht formuliert.', 'Listening as a travel goal. I had not put it that way before.'),
    L('Parkwächterin', 'Dann sind Sie hier richtig. Und kaufen Sie die Gurken erst nach der Tour – sonst riechen Sie den ganzen Kahn danach.', 'Then you are in the right place. And buy the pickles only after the tour – otherwise you will smell them all through the boat.')
  ], [V('der Hinterhof', 'backyard'), V('die Autokolonne', 'car convoy'), V('knapp', 'narrow / tight'), V('das Schilf', 'reeds'), V('formulieren', 'to put into words')])
});

add('DE-HB', {
  C1: C('Stadtmusikanten, Schnoor und ein Regenschauer', 'Town Musicians, Schnoor and a rain shower', [
    L('Touristin', 'Entschuldigung – zum Foto bei den Stadtmusikanten stehen zwanzig Leute. Wann ist es leerer?', 'Excuse me – twenty people are waiting for a photo at the Town Musicians. When is it quieter?'),
    L('Passantin', 'Früh am Morgen oder bei Regen. Gerade jetzt lieber in den Schnoor, da ist es enger, aber wärmer.', 'Early morning or in the rain. Right now rather into the Schnoor; it is narrower, but warmer.'),
    L('Touristin', 'Unser Bus geht in zwei Stunden. Rathaus und Roland schaffen wir noch?', 'Our bus leaves in two hours. Can we still manage the town hall and Roland?'),
    L('Passantin', 'Ja, die liegen nah beieinander. Böttcherstraße nur kurz ansehen, sonst wird es eng mit der Zeit.', 'Yes, they are close together. Only glance at Böttcherstraße, otherwise time gets tight.'),
    L('Touristin', 'Zum Aufwärmen: Kohl und Pinkel – ist das jetzt Saison?', 'To warm up: kale and pinkel – is that in season now?'),
    L('Passantin', 'Traditionell eher im Winter. Sonst nehmen Sie Knipp oder einen Fischbrötchenstand an der Weser.', 'Traditionally more in winter. Otherwise take Knipp or a fish-roll stand on the Weser.'),
    L('Touristin', 'Knipp kenne ich nicht. Schmeckt das streng?', 'I do not know Knipp. Does it taste strong?'),
    L('Passantin', 'Deftig, mit Hafergrütze. Bestellen Sie eine kleine Portion und entscheiden Sie dann.', 'Hearty, with oat groats. Order a small portion and decide then.')
  ], [V('leer', 'empty / quiet (of a place)'), V('nahe beieinander', 'close together'), V('aufwärmen', 'to warm up'), V('deftig', 'hearty'), V('die Hafergrütze', 'oat groats')]),
  C2: C('Bremen nach dem Märchenfoto', 'Bremen after the fairy-tale photo', [
    L('Gast', 'Ich habe die Stadtmusikanten berührt und das Rathaus fotografiert. Was fehlt mir noch, ohne dass ich touristisch wirke?', 'I have touched the Town Musicians and photographed the town hall. What am I still missing without looking touristy?'),
    L('Wirt', 'Die Weser ohne Eile und ein Viertel, in dem niemand posiert. Der Schnoor ist hübsch, aber voll – gehen Sie danach Richtung Wallanlagen.', 'The Weser without hurry and a quarter where nobody is posing. The Schnoor is pretty but full – afterwards head toward the ramparts.'),
    L('Gast', 'Kohl und Pinkel stand auf jeder Liste. Essen Einheimische das wirklich noch?', 'Kale and pinkel was on every list. Do locals still actually eat that?'),
    L('Wirt', 'Im Winter ja, mit Stolz. Im Sommer eher Knipp oder ganz normales Mittagessen ohne Marketingnamen.', 'In winter yes, with pride. In summer rather Knipp or a completely normal lunch without a marketing name.'),
    L('Gast', 'Ich habe nur noch den Nachmittag. Universum oder lieber nichts Geplantes?', 'I only have the afternoon left. Universum or rather nothing planned?'),
    L('Wirt', 'Wenn Sie Wissenschaft mögen, Universum. Sonst lassen Sie die Stadt auf sich wirken – Bremen ist klein genug dafür.', 'If you like science, Universum. Otherwise let the city sink in – Bremen is small enough for that.'),
    L('Gast', 'Klein genug: das klingt nach einem Kompliment.', 'Small enough: that sounds like a compliment.'),
    L('Wirt', 'Ist eines. Wer Bremen hetzt, versteht nicht, warum Leute hier bleiben.', 'It is one. Anyone who rushes Bremen does not understand why people stay here.')
  ], [V('wirken', 'to come across / appear'), V('die Wallanlagen', 'ramparts / park belt'), V('der Stolz', 'pride'), V('auf sich wirken lassen', 'to let sink in'), V('hetzen', 'to rush')])
});

add('DE-HH', {
  C1: C('Fischbrötchen bei Wind und Fahrplan', 'Fish roll in the wind and with a timetable', [
    L('Kundin', 'Ein Fischbrötchen mit Matjes bitte. Sagen Sie: kommt man von hier zu Fuß zur Elbphilharmonie trocken an?', 'A fish roll with matjes please. Tell me: can you get from here to the Elbphilharmonie on foot without getting soaked?'),
    L('Verkäufer', 'Bei dem Wind eher nein. Nehmen Sie den Bus oder die Bahn bis Baumwall.', 'In this wind rather no. Take the bus or the train to Baumwall.'),
    L('Kundin', 'Miniatur Wunderland ist ausgebucht. Gibt es etwas Ähnliches ohne Warteschlange?', 'Miniatur Wunderland is fully booked. Is there something similar without a queue?'),
    L('Verkäufer', 'Nicht wirklich ähnlich. Speicherstadt zu Fuß ist ehrlich und kostenlos – und riecht nach Hafen.', 'Not really similar. Walking the Speicherstadt is honest and free – and smells of harbour.'),
    L('Kundin', 'Mein Partner will unbedingt auf die Plaza der Elphi. Lohnt die Aussicht den Preis?', 'My partner absolutely wants to go up to the Elphi plaza. Is the view worth the price?'),
    L('Verkäufer', 'Bei klarem Wetter ja. Bei dem grauen Himmel heute eher die Landungsbrücken und heißer Tee.', 'In clear weather yes. With the grey sky today rather the Landungsbrücken and hot tea.'),
    L('Kundin', 'Grauer Himmel – nett umschrieben. Dann Tee und Speicherstadt.', 'Grey sky – nicely put. Then tea and Speicherstadt.'),
    L('Verkäufer', 'Und das Brötchen sofort essen. Kalt schmeckt Matjes nur halb so gut.', 'And eat the roll right away. Cold, matjes only tastes half as good.')
  ], [V('der Matjes', 'matjes herring'), V('ausgebucht', 'fully booked'), V('unbedingt', 'absolutely'), V('die Aussicht', 'the view'), V('sofort', 'right away')]),
  C2: C('Hamburg zwischen Tide und Termin', 'Hamburg between tide and appointment', [
    L('Besucher', 'Ich habe zwei Stunden bis zum Zug. Speicherstadt oder Elbphilharmonie – was bleibt länger im Kopf?', 'I have two hours until my train. Speicherstadt or Elbphilharmonie – which stays in your head longer?'),
    L('Hamburger', 'Die Speicherstadt, wenn Sie langsam gehen. Die Elphi, wenn Sie den Kontrast von Backstein und Glas brauchen.', 'The Speicherstadt if you walk slowly. The Elphi if you need the contrast of brick and glass.'),
    L('Besucher', 'Franzbrötchen zum Mitnehmen für den Zug – zu klebrig?', 'Franzbrötchen to take on the train – too sticky?'),
    L('Hamburger', 'In Papier einpacken und nicht in die Laptop-Tasche. Der Zimt rächt sich sonst.', 'Wrap it in paper and not into the laptop bag. The cinnamon takes revenge otherwise.'),
    L('Besucher', 'Labskaus habe ich gelesen und mich gegruselt. Übertreibe ich?', 'I read about labskaus and felt uneasy. Am I overreacting?'),
    L('Hamburger', 'Äußerlich ja, geschmacklich oft nein. Bestellen Sie eine kleine Portion; wer es mag, versteht den Hafen besser.', 'In appearance yes, in taste often no. Order a small portion; anyone who likes it understands the harbour better.'),
    L('Besucher', 'Versteht den Hafen über Rote Bete und Püree. Das ist eine steile These.', 'Understands the harbour through beetroot and mash. That is a steep thesis.'),
    L('Hamburger', 'Steil, aber hier üblich. Und gehen Sie nicht erst an die Landungsbrücken, wenn Ihr Zug in zwanzig Minuten fährt.', 'Steep, but usual here. And do not only go to the Landungsbrücken when your train leaves in twenty minutes.')
  ], [V('der Zimt', 'cinnamon'), V('der Kontrast', 'contrast'), V('sich rächen', 'to take revenge'), V('sich gruseln', 'to feel uneasy / creeped out'), V('üblich', 'usual')])
});

add('DE-HE', {
  C1: C('Apfelwein bestellen und widersprechen', 'Ordering apple wine and pushing back', [
    L('Gast', 'Einen Apfelwein bitte. Aber Handkäs mit Musik – muss das sein? Der Geruch schreckt mich ab.', 'An apple wine please. But hand cheese with music – does that have to be? The smell puts me off.'),
    L('Kellner', 'Muss nicht. Nehmen Sie Grüne Soße mit Eiern und entkommen Sie dem Käse elegant.', 'Does not have to be. Take green sauce with eggs and escape the cheese elegantly.'),
    L('Gast', 'Grüne Soße im Winter – gibt es die trotzdem?', 'Green sauce in winter – do you still have it?'),
    L('Kellner', 'Frische Kräuter sind im Winter schwieriger. Manche Küchen frieren vor, ehrlich gesagt schwankt die Qualität.', 'Fresh herbs are harder in winter. Some kitchens freeze them; honestly the quality varies.'),
    L('Gast', 'Wir wollten noch in den Rheingau. Lohnt sich das ohne Weinprobe?', 'We still wanted to go to the Rheingau. Is it worth it without a wine tasting?'),
    L('Kellner', 'Ja, wegen der Landschaft. Aber ohne Probe verstehen Sie den Hang nur halb.', 'Yes, because of the landscape. But without a tasting you only half understand the slope.'),
    L('Gast', 'Dann eine Stunde Probe, keine drei. Wir haben ein Kind dabei.', 'Then one hour of tasting, not three. We have a child with us.'),
    L('Kellner', 'Klug. Und zum Apfelwein: gerührt oder ungerührt? Ungerührt ist milder für Einsteiger.', 'Smart. And for the apple wine: stirred or unstirred? Unstirred is milder for beginners.')
  ], [V('abschrecken', 'to put off'), V('entkommen', 'to escape'), V('einfrieren', 'to freeze'), V('die Weinprobe', 'wine tasting'), V('ungerührt', 'unstirred')]),
  C2: C('Hessen zwischen Bankenturm und Kneipenbank', 'Hessen between bank tower and pub bench', [
    L('Besucherin', 'In Frankfurt wirkt alles nach Geld. Gibt es in Hessen Orte, an denen das Tempo absichtlich langsamer ist?', 'In Frankfurt everything feels like money. Are there places in Hessen where the pace is deliberately slower?'),
    L('Kellnerin', 'Der Rheingau, die Märchenstraße, selbst Sachsenhausen nach Feierabend. Der Apfelwein erzwingt keine Eile.', 'The Rheingau, the Fairy Tale Road, even Sachsenhausen after work. Apple wine does not force haste.'),
    L('Besucherin', 'Bergpark Wilhelmshöhe – ist das einen eigenen Tag wert oder ein Anhang zu Kassel?', 'Bergpark Wilhelmshöhe – is that worth a day of its own or an add-on to Kassel?'),
    L('Kellnerin', 'Einen eigenen Tag, wenn die Wasserspiele laufen. Sonst riskieren Sie, nur bergauf zu keuchen.', 'A day of its own if the water features are running. Otherwise you risk only panting uphill.'),
    L('Besucherin', 'Ich mag starken Käse eigentlich. Trotzdem wirkt Handkäs mit Musik wie eine Mutprobe.', 'I actually like strong cheese. Still, hand cheese with music feels like a test of courage.'),
    L('Kellnerin', 'Ist eine. Die Zwiebel und der Essig sind Absicht, kein Unfall. Teilen Sie die Portion beim ersten Versuch.', 'It is one. The onion and vinegar are intentional, not an accident. Share the portion on the first try.'),
    L('Besucherin', 'Und wenn ich scheitere?', 'And if I fail?'),
    L('Kellnerin', 'Dann bestellen Sie Grüne Soße und gelten trotzdem als gastfreundlich behandelt – nicht als unterlegen.', 'Then order green sauce and still count as hospitably treated – not as defeated.')
  ], [V('absichtlich', 'deliberately'), V('erzwingen', 'to force'), V('keuchen', 'to pant'), V('die Mutprobe', 'test of courage'), V('unterlegen', 'defeated / inferior')])
});
add('DE-MV', {
  C1: C('Rügen bei Wind: Kreide oder Schloss?', 'Rügen in the wind: chalk or castle?', [
    L('Tourist', 'Wir wollten zu den Kreidefelsen, aber der Wind ist scharf. Ist der Weg noch zumutbar mit Kleinkind?', 'We wanted to go to the chalk cliffs, but the wind is sharp. Is the path still reasonable with a toddler?'),
    L('Mitarbeiterin', 'Der Stufenweg wird unangenehm. Bleiben Sie oben am Aussichtspunkt oder fahren Sie nach Schwerin zum Schloss.', 'The stepped path gets unpleasant. Stay up at the viewpoint or go to Schwerin to the castle.'),
    L('Tourist', 'Stralsund und Wismar an einem Tag – schaffbar?', 'Stralsund and Wismar in one day – doable?'),
    L('Mitarbeiterin', 'Nur von außen und mit Stress. Besser eine Altstadt richtig, die andere beim nächsten Besuch.', 'Only from outside and with stress. Better one old town properly, the other on the next visit.'),
    L('Tourist', 'Zum Mittag: Fischbrötchen oder etwas Warmes drinnen?', 'For lunch: fish roll or something warm indoors?'),
    L('Mitarbeiterin', 'Bei dem Wind drinnen. Sanddorntee hilft gegen die Kälte, auch wenn er säuerlich ist.', 'In this wind, indoors. Sea-buckthorn tea helps against the cold, even if it is tart.'),
    L('Tourist', 'Säuerlich ist okay. Hauptsache kein nasses Kind am Kreiderand.', 'Tart is okay. The main thing is no wet child at the chalk edge.'),
    L('Mitarbeiterin', 'Genau. Die Felsen laufen nicht weg – der Regen schon.', 'Exactly. The cliffs will not run away – the rain will.')
  ], [V('zumutbar', 'reasonable / acceptable'), V('der Aussichtspunkt', 'viewpoint'), V('schaffbar', 'doable'), V('säuerlich', 'tart / sourish'), V('der Rand', 'edge')]),
  C2: C('Ostseeküste ohne Postkartenpflicht', 'Baltic coast without postcard duty', [
    L('Wanderin', 'Ich wollte die Kreide unbedingt weiß sehen. Heute ist alles grau. Lohnt der Weg trotzdem?', 'I absolutely wanted to see the chalk white. Today everything is grey. Is the walk still worth it?'),
    L('Fährmann', 'Ja, weil Grau die Küste ehrlicher zeigt. Sonne macht Kalender, Wind macht Charakter.', 'Yes, because grey shows the coast more honestly. Sun makes a calendar; wind makes character.'),
    L('Wanderin', 'Müritz statt Ostsee – wäre das die klügere Alternative gewesen?', 'Müritz instead of the Baltic – would that have been the smarter alternative?'),
    L('Fährmann', 'Für Ruhe ja. Für Salzluft und Möwen nein. Es kommt darauf an, was Sie nach Hause tragen wollen.', 'For quiet yes. For salt air and gulls no. It depends on what you want to take home.'),
    L('Wanderin', 'Ich trage oft nur Fotos nach Hause und merke später, dass ich nichts gehört habe.', 'I often only take photos home and later notice that I heard nothing.'),
    L('Fährmann', 'Dann stellen Sie das Handy für eine Stunde weg. Der Bodden klingt anders als das offene Meer.', 'Then put the phone away for an hour. The bodden sounds different from the open sea.'),
    L('Wanderin', 'Und essen? Fischbrötchen am Steg fühlt sich klischiert an.', 'And food? A fish roll on the jetty feels clichéd.'),
    L('Fährmann', 'Klischiert und trotzdem richtig, wenn der Fisch frisch ist. Sonst Rote Grütze drinnen und fertig.', 'Clichéd and still right if the fish is fresh. Otherwise red berry pudding indoors and done.')
  ], [V('unbedingt', 'absolutely'), V('ehrlich', 'honest'), V('darauf ankommen', 'to depend on'), V('der Bodden', 'bodden (coastal lagoon)'), V('der Steg', 'jetty')])
});

add('DE-NI', {
  C1: C('Heide oder Harz – Streit um den Tagesplan', 'Heath or Harz – arguing over the day plan', [
    L('Reisende', 'Mein Mann will in den Harz, ich in die Lüneburger Heide. Wir haben ein Auto und acht Stunden.', 'My husband wants to go to the Harz, I to the Lüneburg Heath. We have a car and eight hours.'),
    L('Schäfer', 'Beides in acht Stunden ist Unsinn. Heide ist weiter und flacher, Harz steiler und kühler.', 'Both in eight hours is nonsense. The heath is wider and flatter; the Harz is steeper and cooler.'),
    L('Reisende', 'Wir haben ein Kleinkind im Buggy. Was ist praktikabler?', 'We have a toddler in a buggy. What is more practical?'),
    L('Schäfer', 'Heide, auf den Hauptwegen. Im Harz werden viele Pfade steinig.', 'Heath, on the main paths. In the Harz many trails get stony.'),
    L('Reisende', 'Herrenhäuser Gärten als Kompromiss für Hannover?', 'Herrenhausen Gardens as a compromise for Hanover?'),
    L('Schäfer', 'Schöner Kompromiss, aber kein Ersatz für Heidewind. Planen Sie die Gärten für den nächsten Nieselregen.', 'A nice compromise, but no substitute for heath wind. Save the gardens for the next drizzle.'),
    L('Reisende', 'Zum Essen danach: Grünkohl – auch im Frühjahr?', 'To eat afterwards: kale – even in spring?'),
    L('Schäfer', 'Eher Wintergericht. Jetzt besser eine solide Suppe und Heidschnucke nur, wenn sie auf der Karte steht.', 'More of a winter dish. Now better a solid soup, and heath mutton only if it is on the menu.')
  ], [V('der Unsinn', 'nonsense'), V('praktikabel', 'practical'), V('der Buggy', 'stroller'), V('der Ersatz', 'substitute'), V('die Heidschnucke', 'heath mutton / Heidschnucke sheep')]),
  C2: C('Niedersachsen in der Fläche lesen', 'Reading Lower Saxony across the land', [
    L('Besucher', 'Niedersachsen wirkt auf der Karte riesig und im Kopf unscharf. Womit soll ich anfangen, ohne mich zu verzetteln?', 'Lower Saxony looks huge on the map and fuzzy in my head. What should I start with without getting sidetracked?'),
    L('Mitarbeiter', 'Wählen Sie ein Thema: Meer, Heide oder Berg. Das Wattenmeer allein kann einen Tag füllen, wenn Sie dem Wattführer folgen.', 'Choose a theme: sea, heath or mountain. The Wadden Sea alone can fill a day if you follow the mudflat guide.'),
    L('Besucher', 'Wattwandern mit begrenzter Deutschkenntnis – riskant?', 'Mudflat hiking with limited German – risky?'),
    L('Mitarbeiter', 'Nur ohne Führung. Mit Gruppe und klaren Zeichen ist es machbar. Allein gehen Sie nicht raus.', 'Only without a guide. With a group and clear signals it is doable. Do not go out alone.'),
    L('Besucher', 'Braunschweiger Mettwurst als Souvenir – hält die im Gepäck?', 'Brunswick mettwurst as a souvenir – will it keep in luggage?'),
    L('Mitarbeiter', 'Gekühlt und dicht verpackt ja, für ein, zwei Tage. Nicht neben die Zahnbürste legen.', 'Chilled and tightly packed yes, for a day or two. Do not put it next to the toothbrush.'),
    L('Besucher', 'Ich neige dazu, zu viele Stopps einzuplanen und dann genervt anzukommen.', 'I tend to plan too many stops and then arrive annoyed.'),
    L('Mitarbeiter', 'Dann streichen Sie die Hälfte im Voraus. In Niedersachsen gewinnt, wer Entfernungen ernst nimmt.', 'Then cut half in advance. In Lower Saxony the winner is whoever takes distances seriously.')
  ], [V('unscharf', 'fuzzy / unclear'), V('sich verzetteln', 'to get sidetracked'), V('das Watt', 'mudflat'), V('machbar', 'doable'), V('genervt', 'annoyed')])
});

add('DE-NW', {
  C1: C('Dom oder Zollverein – eine klare Entscheidung', 'Cathedral or Zollverein – a clear decision', [
    L('Tourist', 'Wir streiten: Kölner Dom zuerst oder Zeche Zollverein in Essen?', 'We are arguing: Cologne Cathedral first or Zollverein Colliery in Essen?'),
    L('Passant', 'Am selben Tag beides ist sportlich. Dom ist Stadtmitte und sofort da; Zollverein braucht Anfahrt und Schuhe zum Laufen.', 'Both on the same day is ambitious. The cathedral is city centre and right there; Zollverein needs travel time and walking shoes.'),
    L('Tourist', 'Unser Teenager will Industrie, wir wollen den Domturm steigen.', 'Our teenager wants industry; we want to climb the cathedral tower.'),
    L('Passant', 'Dann Domturm heute, Zollverein morgen. Der Turm hat viele Stufen und wenig Geduld für müde Beine danach.', 'Then cathedral tower today, Zollverein tomorrow. The tower has many steps and little patience for tired legs afterwards.'),
    L('Tourist', 'In Düsseldorf wären wir näher an der Altstadt und dem Altbier…', 'In Düsseldorf we would be closer to the old town and Altbier…'),
    L('Passant', 'Andere Stadt, anderer Streit. Bleiben Sie heute bei Köln oder Essen, nicht noch eine dritte Front.', 'Different city, different argument. Stay with Cologne or Essen today, not a third front.'),
    L('Tourist', 'Zum Essen vor dem Steigen: eher leicht?', 'To eat before the climb: something light?'),
    L('Passant', 'Ja. Halve Hahn ist Brot mit Käse – gut. Himmel un Ääd danach, nicht davor.', 'Yes. Halve Hahn is bread with cheese – good. Himmel un Ääd afterwards, not before.')
  ], [V('sportlich', 'ambitious / sporty'), V('die Anfahrt', 'journey there'), V('die Stufe', 'step'), V('die Front', 'front (of an argument)'), V('leicht', 'light')]),
  C2: C('NRW zwischen Domstein und Förderturm', 'NRW between cathedral stone and winding tower', [
    L('Besucherin', 'NRW wird oft als Ballungsraum abgetan. Wo spüren Sie noch Eigenheit statt Durchgangsverkehr?', 'NRW is often dismissed as a conurbation. Where do you still feel character instead of through traffic?'),
    L('Köbes', 'In der Altstadt, wenn das Kölsch in der Stange bleibt und nicht nur auf dem Tablett rast. Und auf Zollverein, wenn die Maschinen schweigen und trotzdem sprechen.', 'In the old town when the Kölsch stays in the glass and does not only race on the tray. And at Zollverein when the machines are silent and still speak.'),
    L('Besucherin', 'Sauerbraten – Touristenessen oder Sonntagsessen?', 'Sauerbraten – tourist food or Sunday food?'),
    L('Köbes', 'Sonntagsessen, das Touristen entdeckt haben. Nehmen Sie ihn, wo die Soße nach Zeit schmeckt, nicht nach Fertigprodukt.', 'Sunday food that tourists discovered. Take it where the sauce tastes of time, not of a ready-made product.'),
    L('Besucherin', 'Ich habe Angst, den Dom nur abzuhaken und nichts mitzunehmen.', 'I am afraid of only ticking off the cathedral and taking nothing with me.'),
    L('Köbes', 'Dann gehen Sie rein, setzen sich und schauen zwanzig Minuten nach oben, ohne Foto. Der Stein braucht Zeit.', 'Then go inside, sit down and look up for twenty minutes without a photo. The stone needs time.'),
    L('Besucherin', 'Und das Hermannsdenkmal? Steht auf manchen Listen.', 'And the Hermann Monument? It is on some lists.'),
    L('Köbes', 'Für NRW-Vollständigkeit vielleicht. Für Ihren heutigen Tag eher zu weit. Lassen Sie Listen lügen.', 'For NRW completeness maybe. For your day today rather too far. Let lists lie.')
  ], [V('abtun', 'to dismiss'), V('die Eigenheit', 'character / peculiarity'), V('die Stange', 'Kölsch glass (cylindrical)'), V('abhaken', 'to tick off'), V('die Vollständigkeit', 'completeness')])
});

add('DE-RP', {
  C1: C('Weinprobe an der Mosel mit Widerspruch', 'Wine tasting on the Mosel with pushback', [
    L('Kundin', 'Ich möchte eine kurze Weinprobe – aber bitte keinen Marketingtext. Was ist heute ehrlich gut?', 'I would like a short wine tasting – but please no marketing copy. What is honestly good today?'),
    L('Winzerin', 'Ein trockener Riesling von Schiefer. Süße Ware verkaufen wir auch, aber Sie wirken wie jemand für Säure und Länge.', 'A dry Riesling from slate. We sell sweet wines too, but you seem like someone for acidity and length.'),
    L('Kundin', 'Rhein oder Mosel für den Nachmittag – wir haben kein Auto mehr.', 'Rhine or Mosel for the afternoon – we no longer have a car.'),
    L('Winzerin', 'Mit Bahn und Schiff eher Rhein um Bacharach. Moselhänge sind steiler und brauchen mehr Beine.', 'By train and boat rather the Rhine around Bacharach. Mosel slopes are steeper and need more legs.'),
    L('Kundin', 'Saumagen habe ich gelesen und Angst bekommen. Gibt es eine mildere Einstiegsportion?', 'I read about saumagen and got scared. Is there a milder starter portion?'),
    L('Winzerin', 'Ja, klein und mit Kartoffeln. Oder Dibbelabbes, wenn Sie Röstaroma mögen.', 'Yes, small and with potatoes. Or dibbelabbes if you like roasted aroma.'),
    L('Kundin', 'Porta Nigra wollten wir noch in Trier. Passt das zeitlich zu einer Probe hier?', 'We still wanted the Porta Nigra in Trier. Does that fit time-wise with a tasting here?'),
    L('Winzerin', 'Nur wenn die Probe wirklich kurz bleibt. Sonst morgen Trier – die Steine warten seit der Römerzeit.', 'Only if the tasting really stays short. Otherwise Trier tomorrow – the stones have been waiting since Roman times.')
  ], [V('der Schiefer', 'slate'), V('die Säure', 'acidity'), V('der Hang', 'slope'), V('das Röstaroma', 'roasted aroma'), V('zeitlich', 'time-wise')]),
  C2: C('Rheinland-Pfalz in Hanglage denken', 'Thinking Rhineland-Palatinate on a slope', [
    L('Gast', 'Ich kenne Riesling aus dem Supermarkt. Warum schmeckt er hier anders, obwohl die Rebsorte gleich heißt?', 'I know Riesling from the supermarket. Why does it taste different here even though the grape variety has the same name?'),
    L('Winzerin', 'Weil Hang, Schiefer und Geduld mitverkaufen. Flasche allein erzählt die Lage nicht.', 'Because slope, slate and patience are sold along with it. The bottle alone does not tell the site.'),
    L('Gast', 'Oberes Mittelrheintal ist Weltkulturerbe – fühlt sich das vor Ort nach Museum an?', 'The Upper Middle Rhine Valley is a World Heritage site – does it feel like a museum on the ground?'),
    L('Winzerin', 'An manchen Aussichtspunkten ja. In den Weinbergen nein. Gehen Sie weg vom Parkplatz, dann hören Sie Arbeit.', 'At some viewpoints yes. In the vineyards no. Walk away from the car park, then you hear work.'),
    L('Gast', 'Speyerer Dom oder Porta Nigra – wenn nur eines geht?', 'Speyer Cathedral or Porta Nigra – if only one is possible?'),
    L('Winzerin', 'Dom für sakrale Größe, Porta für römische Hartnäckigkeit. Ich würde den Dom nehmen, wenn Sie Ruhe wollen.', 'Cathedral for sacred scale, Porta for Roman stubbornness. I would take the cathedral if you want quiet.'),
    L('Gast', 'Ruhe im Dom. Und danach ein Glas, das nicht nach Souvenir schmeckt.', 'Quiet in the cathedral. And afterwards a glass that does not taste like a souvenir.'),
    L('Winzerin', 'Dann bleiben Sie bei trocken und lokal. Souvenirsüße erkennen Sie am Etikett und am Kopf danach.', 'Then stick to dry and local. Souvenir sweetness you recognise from the label and from your head afterwards.')
  ], [V('die Rebsorte', 'grape variety'), V('die Lage', 'vineyard site'), V('sakral', 'sacred'), V('die Hartnäckigkeit', 'stubbornness'), V('trocken', 'dry (wine)')])
});
add('DE-SL', {
  C1: C('Schwenker und die Völklinger Hütte', 'Schwenker and the Völklingen Ironworks', [
    L('Gast', 'Was genau ist ein Schwenker – das Fleisch oder der Grill?', 'What exactly is a schwenker – the meat or the grill?'),
    L('Wirt', 'Beides. Der Schwenker schwingt über der Glut, und das Fleisch heißt oft genauso.', 'Both. The schwenker swings over the embers, and the meat is often called the same.'),
    L('Gast', 'Dürfen Gäste einfach mitgrillen, oder ist das Familiensache?', 'May guests just join the grilling, or is that a family matter?'),
    L('Wirt', 'Eingeladen wird man. Einfach hinlaufen wirkt frech. Fragen Sie, bringen Sie ein Getränk mit.', 'You get invited. Just walking up seems cheeky. Ask, bring a drink.'),
    L('Gast', 'Wir wollten die Völklinger Hütte sehen. Wie viel Zeit brauchen wir ohne Hetze?', 'We wanted to see the Völklingen Ironworks. How much time do we need without rushing?'),
    L('Wirt', 'Drei Stunden minimum, gute Schuhe, und nicht direkt nach dem Schwenker – die Treppen sind echt.', 'Three hours minimum, good shoes, and not right after the schwenker – the stairs are real.'),
    L('Gast', 'Dibbelabbes als Alternative, falls wir kein Fleisch wollen?', 'Dibbelabbes as an alternative if we do not want meat?'),
    L('Wirt', 'Ja, kartoffelig und geröstet. Lyonnaiser liegt dazwischen – Wurstsalat mit französischem Einschlag.', 'Yes, potatoey and roasted. Lyonnaiser sits in between – sausage salad with a French touch.')
  ], [V('die Glut', 'embers'), V('frech', 'cheeky'), V('die Hetze', 'rush / hustle'), V('kartoffelig', 'potatoey'), V('der Einschlag', 'touch / influence')]),
  C2: C('Saarland an der Grenze erklären', 'Explaining Saarland at the border', [
    L('Besucherin', 'Manche sagen, das Saarland sei nur Grenze und Industrie. Was entgegnen Sie, ohne beleidigt zu klingen?', 'Some say Saarland is only border and industry. What do you reply without sounding offended?'),
    L('Ladenbesitzerin', 'Dass Grenze hier Küche bedeutet und Industrie Landschaft geformt hat. Die Saarschleife ist kein Trostpflaster, sondern Alltagspanorama.', 'That border here means cuisine and industry has shaped the landscape. The Saar loop is not a consolation prize, but an everyday panorama.'),
    L('Besucherin', 'Ludwigskirche in Saarbrücken – lohnt der Umweg, wenn die Hütte schon den Tag füllt?', 'Ludwigskirche in Saarbrücken – is the detour worth it if the Ironworks already fill the day?'),
    L('Ladenbesitzerin', 'Als Kontrast ja: Licht und Barock nach Rost und Eisen. Aber nur, wenn Sie noch Beine haben.', 'As a contrast yes: light and baroque after rust and iron. But only if you still have legs.'),
    L('Besucherin', 'Schwenker-Kultur wirkt sehr lokal. Fühlt man sich als Gast schnell fehl am Platz?', 'Schwenker culture feels very local. Do guests quickly feel out of place?'),
    L('Ladenbesitzerin', 'Nur wer belehrt statt fragt. Wer neugierig isst und zuhört, wird eingeschenkt und erklärt.', 'Only people who lecture instead of asking. Anyone who eats curiously and listens gets poured a drink and an explanation.'),
    L('Besucherin', 'Dann frage ich lieber zu viel als zu wenig.', 'Then I would rather ask too much than too little.'),
    L('Ladenbesitzerin', 'Genau. Und nehmen Sie Lyonnaiser mit Humor – der Name klingt französisch, der Teller gehört hierher.', 'Exactly. And take Lyonnaiser with humour – the name sounds French; the plate belongs here.')
  ], [V('entgegnen', 'to reply'), V('beleidigt', 'offended'), V('das Trostpflaster', 'consolation prize'), V('fehl am Platz', 'out of place'), V('neugierig', 'curious')])
});

add('DE-ST', {
  C1: C('Öffnungszeiten zwischen Wittenberg und Quedlinburg', 'Opening hours between Wittenberg and Quedlinburg', [
    L('Touristin', 'Wir wollen Lutherstadt Wittenberg und Quedlinburg. Welche Reihenfolge spart Enttäuschung bei den Öffnungszeiten?', 'We want Lutherstadt Wittenberg and Quedlinburg. Which order saves disappointment with opening hours?'),
    L('Kassiererin', 'Quedlinburg braucht Tageslicht für die Gassen. Wittenberg geht auch später, wenn die Schauseiten beleuchtet sind.', 'Quedlinburg needs daylight for the lanes. Wittenberg also works later when the show sides are lit.'),
    L('Touristin', 'Bauhaus Dessau – Montag geschlossen?', 'Bauhaus Dessau – closed on Mondays?'),
    L('Kassiererin', 'Oft ja, prüfen Sie aktuell. Viele Museen hier ruhen montags.', 'Often yes; check current times. Many museums here rest on Mondays.'),
    L('Touristin', 'Fürs Kind: Magdeburger Dom von innen zu streng?', 'For the child: Magdeburg Cathedral too austere inside?'),
    L('Kassiererin', 'Groß und kühl, aber beeindruckend. Danach lieber die Grüne Zitadelle – Farben helfen gegen Dom-Müdigkeit.', 'Large and cool, but impressive. Afterwards rather the Green Citadel – colours help against cathedral fatigue.'),
    L('Touristin', 'Baumkuchen als Mitbringsel – wo frisch und nicht nur verpackt?', 'Baumkuchen as a gift to take home – where fresh and not only packaged?'),
    L('Kassiererin', 'In Salzwedel oder guten Cafés in der Altstadt. Riechen Sie: Butter und Röstung, nicht nur Zucker.', 'In Salzwedel or good cafés in the old town. Smell: butter and roasting, not only sugar.')
  ], [V('die Enttäuschung', 'disappointment'), V('die Gasse', 'lane / alley'), V('ruhen', 'to rest / be closed'), V('streng', 'austere / severe'), V('das Mitbringsel', 'gift to take home')]),
  C2: C('Sachsen-Anhalt nicht nur als Luther-Tour', 'Saxony-Anhalt not only as Luther tourism', [
    L('Reisender', 'Wittenberg zieht wegen Luther. Bleibt für Sie persönlich noch etwas übrig, wenn die Reisegruppen weg sind?', 'Wittenberg draws people because of Luther. Is anything left for you personally when the tour groups are gone?'),
    L('Mitarbeiterin', 'Der Abend in den Gassen und die Tatsache, dass Reformation hier Alltagsspuren hinterlassen hat, nicht nur Souvenirnägel.', 'The evening in the lanes and the fact that the Reformation left everyday traces here, not only souvenir nails.'),
    L('Reisender', 'Quedlinburg wirkt wie Fachwerk zum Anfassen. Kippt das schnell ins Museumsdorf?', 'Quedlinburg feels like timber framing you can touch. Does that tip quickly into a museum village?'),
    L('Mitarbeiterin', 'Gefahr besteht. Gehen Sie früh, essen Sie dort, wo Locals sitzen, und kaufen Sie nicht jedes Herz aus Holz.', 'There is a risk. Go early, eat where locals sit, and do not buy every wooden heart.'),
    L('Reisender', 'Harzer Käse – Mutprobe oder normale Brotauflage?', 'Harz cheese – test of courage or normal bread topping?'),
    L('Mitarbeiterin', 'Beides. Klein anfangen. Der Geruch ist ehrlicher als manche Broschüre.', 'Both. Start small. The smell is more honest than some brochures.'),
    L('Reisender', 'Ich habe Dessau wegen Bauhaus auf der Liste, aber wenig Architekturkenntnis.', 'I have Dessau on the list because of Bauhaus, but little architectural knowledge.'),
    L('Mitarbeiterin', 'Dann nehmen Sie eine Führung. Allein sehen Sie Rechtecke; geführt verstehen Sie, warum sie damals radikal waren.', 'Then take a guided tour. Alone you see rectangles; guided, you understand why they were radical then.')
  ], [V('übrig bleiben', 'to be left'), V('die Spur', 'trace'), V('kippen', 'to tip'), V('die Brotauflage', 'bread topping'), V('radikal', 'radical')])
});

add('DE-SN', {
  C1: C('Stollen kaufen und Sächsische Schweiz planen', 'Buying stollen and planning Saxon Switzerland', [
    L('Kundin', 'Ich suche echten Dresdner Stollen – nicht die trockene Supermarktvariante. Woran erkenne ich Qualität?', 'I am looking for real Dresden stollen – not the dry supermarket version. How do I recognise quality?'),
    L('Verkäuferin', 'Am Gewicht, am Buttergeruch und am Siegel. Zu leicht und zu hell ist oft enttäuschend.', 'By weight, butter smell and the seal. Too light and too pale is often disappointing.'),
    L('Kundin', 'Wir wollen morgen in die Sächsische Schweiz. Mit Kind und ohne Klettererfahrung – welche Tour?', 'We want to go to Saxon Switzerland tomorrow. With a child and no climbing experience – which tour?'),
    L('Verkäuferin', 'Bastei und kurze Wege auf befestigten Pfaden. Schrammsteine nur mit guten Schuhen und Erfahrung.', 'Bastei and short routes on paved paths. Schrammsteine only with good shoes and experience.'),
    L('Kundin', 'Zwinger und Semperoper am selben Vormittag?', 'Zwinger and Semperoper on the same morning?'),
    L('Verkäuferin', 'Zwinger ja, Semperoper eher Führung oder Abendvorstellung – sonst sehen Sie nur die Fassade.', 'Zwinger yes; Semperoper rather a tour or evening performance – otherwise you only see the façade.'),
    L('Kundin', 'Eierschecke zum Kaffee jetzt – zu schwer vor der Wanderung?', 'Eierschecke with coffee now – too heavy before the hike?'),
    L('Verkäuferin', 'Ein Stück teilen. Quarkkäulchen sind leichter, wenn Sie noch laufen wollen.', 'Share one piece. Quarkkäulchen are lighter if you still want to walk.')
  ], [V('das Siegel', 'seal / quality mark'), V('befestigt', 'paved / surfaced'), V('die Führung', 'guided tour'), V('die Fassade', 'façade'), V('teilen', 'to share')]),
  C2: C('Sachsen zwischen Puderzucker und Sandstein', 'Saxony between icing sugar and sandstone', [
    L('Gast', 'Dresden wird oft als barocke Schönheit verkauft. Wo wird die Geschichte sperriger?', 'Dresden is often sold as baroque beauty. Where does the history get more awkward?'),
    L('Kellner', 'Sobald Sie hinter die rekonstruierten Fassaden fragen – und in der Sächsischen Schweiz, wo Stein und Zeit ohne Goldrahmen auskommen.', 'As soon as you ask behind the reconstructed façades – and in Saxon Switzerland, where stone and time manage without a gold frame.'),
    L('Gast', 'Stollen im Sommer essen – lokal peinlich?', 'Eating stollen in summer – locally embarrassing?'),
    L('Kellner', 'Nicht peinlich, nur untypisch. Frischer ist er in der Saison; trotzdem verkaufen wir ihn, weil Gäste danach fragen.', 'Not embarrassing, just atypical. It is fresher in season; still we sell it because guests ask for it.'),
    L('Gast', 'Ich schwanke zwischen Frauenkirche innen und einem langen Elbspaziergang.', 'I am torn between the Frauenkirche inside and a long walk along the Elbe.'),
    L('Kellner', 'Bei klarem Licht beides nacheinander. Bei Regen die Kirche und danach Eierschecke ohne schlechtes Gewissen.', 'In clear light both one after the other. In rain the church and then eierschecke with a clear conscience.'),
    L('Gast', 'Schlechtes Gewissen wegen Kuchen. Das ist ein luxuriöses Problem.', 'A guilty conscience over cake. That is a luxurious problem.'),
    L('Kellner', 'In Sachsen ein klassisches. Und nehmen Sie Quarkkäulchen ernst – sie wirken simpel und sind Handarbeit.', 'In Saxony a classic one. And take quarkkäulchen seriously – they look simple and are handmade.')
  ], [V('sperrig', 'awkward / unwieldy'), V('rekonstruieren', 'to reconstruct'), V('untypisch', 'atypical'), V('schwanken', 'to waver'), V('das schlechte Gewissen', 'guilty conscience')])
});

add('DE-SH', {
  C1: C('Sylt-Plan und Lübecker Marzipan', 'Sylt plan and Lübeck marzipan', [
    L('Reisende', 'Ist Sylt an einem Tag ab Hamburg sinnvoll, oder nur Stress und Sand?', 'Is Sylt sensible in one day from Hamburg, or only stress and sand?'),
    L('Verkäufer', 'Meist Stress. Bahn plus Ort braucht Zeit. Lieber Lübeck heute und Nordsee mit Übernachtung.', 'Usually stress. Train plus town needs time. Better Lübeck today and the North Sea with an overnight stay.'),
    L('Reisende', 'Holstentor und Altstadt – wie lange einplanen ohne Hetze?', 'Holstentor and old town – how long to plan without rushing?'),
    L('Verkäufer', 'Drei Stunden Minimum, plus Café. Marzipan zum Mitnehmen am Ende, sonst schmilzt es in der Tasche beim Laufen.', 'Three hours minimum, plus café. Marzipan to take away at the end, otherwise it melts in your bag while walking.'),
    L('Reisende', 'Wattenmeer-Führung: brauchen wir Gummistiefel oder reichen feste Schuhe?', 'Wadden Sea tour: do we need rubber boots or are sturdy shoes enough?'),
    L('Verkäufer', 'Oft Stiefel oder die Ausrüstung vom Anbieter. Fragen Sie vorher – der Schlick verzeiht keine Turnschuhe.', 'Often boots or gear from the provider. Ask beforehand – the mud forgives no trainers.'),
    L('Reisende', 'Friesischer Tee mit Rum – auch für jemanden, der nicht trinkt?', 'Frisian tea with rum – also for someone who does not drink?'),
    L('Verkäufer', 'Tee ohne Rum, mit Kluntje und Sahne. Der Rum ist Option, kein Zwang.', 'Tea without rum, with rock sugar and cream. The rum is an option, not a requirement.')
  ], [V('sinnvoll', 'sensible'), V('schmelzen', 'to melt'), V('der Schlick', 'mud / silt'), V('verzeihen', 'to forgive'), V('der Zwang', 'requirement / compulsion')]),
  C2: C('Schleswig-Holstein zwischen Wind und Backstein', 'Schleswig-Holstein between wind and brick', [
    L('Besucher', 'Ich dachte, hier sei alles Strand. Lübeck hat mich mit Backstein und Gassen überrascht.', 'I thought everything here was beach. Lübeck surprised me with brick and lanes.'),
    L('Passantin', 'Das Land hat zwei Gesichter: Küste und Hansestädte. Wer nur Sylt sucht, verpasst Holstentor und Teezeremonie.', 'The state has two faces: coast and Hanseatic towns. Anyone who only looks for Sylt misses the Holstentor and the tea ceremony.'),
    L('Besucher', 'Rote Grütze zum Nachtisch nach Fisch – lokal stimmig oder Touristenkombi?', 'Red berry pudding for dessert after fish – locally coherent or a tourist combo?'),
    L('Passantin', 'Stimmt, wenn beides frisch ist. Die Kombi auf Speisekarten ist manchmal Faulheit, manchmal Tradition.', 'It works if both are fresh. The combo on menus is sometimes laziness, sometimes tradition.'),
    L('Besucher', 'Ich habe Angst vor dem Wind auf dem Deich mit Kind.', 'I am afraid of the wind on the dike with a child.'),
    L('Passantin', 'Zu Recht bei Sturm. Bei mäßigem Wind Jacke, Mütze, kurze Runde. Der Deich erzieht zur Demut.', 'Rightly so in a storm. In moderate wind jacket, hat, short round. The dike teaches humility.'),
    L('Besucher', 'Demut durch Wetter. Das nehme ich mit.', 'Humility through weather. I will take that with me.'),
    L('Passantin', 'Und Marzipan erst nach dem Spaziergang kaufen. Sonst wird es Argument und Klebestelle zugleich.', 'And buy marzipan only after the walk. Otherwise it becomes both an argument and a sticky patch.')
  ], [V('verpassen', 'to miss'), V('stimmig', 'coherent / fitting'), V('der Deich', 'dike'), V('die Demut', 'humility'), V('die Klebestelle', 'sticky patch')])
});

add('DE-TH', {
  C1: C('Bratwurst vom Stand und Wartburg-Tickets', 'Bratwurst from the stand and Wartburg tickets', [
    L('Kunde', 'Eine Thüringer Rostbratwurst bitte – mit Senf. Ist die Haut knackig, wenn sie länger liegt?', 'One Thuringian roasted bratwurst please – with mustard. Does the skin stay crisp if it sits longer?'),
    L('Verkäufer', 'Frisch vom Rost ja. Bei uns legen wir nicht lange. Senf mittig, nicht als See.', 'Fresh from the grill yes. We do not let them sit long. Mustard in the middle, not as a lake.'),
    L('Kunde', 'Wartburg: brauchen wir Zeitfenster, und geht das mit Kinderwagen?', 'Wartburg: do we need a time slot, and does it work with a pram?'),
    L('Verkäufer', 'Zeitfenster oft sinnvoll. Kinderwagen nur teilweise – Treppen und Schotter. Tragehilfe einplanen.', 'Time slots often make sense. Prams only partly – stairs and gravel. Plan a carrier.'),
    L('Kunde', 'Weimar und Erfurt an einem Tag?', 'Weimar and Erfurt in one day?'),
    L('Verkäufer', 'Machbar, aber oberflächlich. Erfurt für Brücke und Dom, Weimar für Klassik – lieber trennen.', 'Doable, but superficial. Erfurt for bridge and cathedral, Weimar for the classical period – better separate them.'),
    L('Kunde', 'Klöße zu Hause nachkochen – zu ambitioniert für Anfänger?', 'Cooking dumplings at home – too ambitious for beginners?'),
    L('Verkäufer', 'Ja. Hier essen und das Rezept später in Ruhe lesen. Roh und gekocht mischen ist Übungssache.', 'Yes. Eat them here and read the recipe later in peace. Mixing raw and cooked is a matter of practice.')
  ], [V('knackig', 'crisp / crunchy'), V('der Rost', 'grill grate'), V('der Schotter', 'gravel'), V('oberflächlich', 'superficial'), V('ambitioniert', 'ambitious')]),
  C2: C('Thüringen zwischen Rost, Senf und Fachwerk', 'Thuringia between grill, mustard and timber framing', [
    L('Touristin', 'Die Rostbratwurst ist überall Symbol. Wann wird sie zur Ausrede, nichts anderes zu sehen?', 'The roasted bratwurst is a symbol everywhere. When does it become an excuse to see nothing else?'),
    L('Wirt', 'Wenn sie der einzige Satz in der Reiseerzählung bleibt. Danach müssen Wartburg, Weimar oder der Wald kommen.', 'When it remains the only sentence in the travel story. After that Wartburg, Weimar or the forest have to follow.'),
    L('Touristin', 'Krämerbrücke in Erfurt – wohnen da wirklich noch Leute, oder ist das nur Ladenzeile?', 'Krämerbrücke in Erfurt – do people still really live there, or is it only a row of shops?'),
    L('Wirt', 'Es wird gewohnt und verkauft. Respektieren Sie Haustüren; nicht jede Treppe ist Ausstellung.', 'People live and sell there. Respect front doors; not every staircase is an exhibition.'),
    L('Touristin', 'Rostbrätel statt Wurst – lohnt der Wechsel?', 'Rostbrätel instead of sausage – is the switch worth it?'),
    L('Wirt', 'Wenn Sie Fleisch mögen, ja. Marinade und Knochen geben mehr Charakter als manche hastige Wurst.', 'If you like meat, yes. Marinade and bone give more character than some hasty sausages.'),
    L('Touristin', 'Ich habe wenig Zeit und zu viele Klischees im Kopf.', 'I have little time and too many clichés in my head.'),
    L('Wirt', 'Dann eine Bratwurst, eine Stunde Domplatz, eine Stunde Waldweg. Mehr Ehrlichkeit als fünf Schlösser im Galopp.', 'Then one bratwurst, one hour on Cathedral Square, one hour on a forest path. More honesty than five castles at a gallop.')
  ], [V('die Ausrede', 'excuse'), V('respektieren', 'to respect'), V('die Marinade', 'marinade'), V('hastig', 'hasty'), V('der Galopp', 'gallop')])
});
// ===================== CITIES =====================

add('berlin', {
  C1: C('U-Bahn-Verwechslung und Museumsinsel mit Kind', 'U-Bahn mix-up and Museum Island with a child', [
    L('Touristin', 'Ich wollte zur Museumsinsel und stehe am Alexanderplatz. Bin ich falsch, oder nur zu früh ausgestiegen?', 'I wanted Museum Island and I am at Alexanderplatz. Am I wrong, or did I only get off too early?'),
    L('Berliner', 'Zu früh ist übertrieben – Sie sind nah. Gehen Sie Richtung Fernsehturm und dann zur Spree, oder eine Station weiter.', 'Too early is overstated – you are close. Walk toward the TV Tower and then to the Spree, or one more stop.'),
    L('Touristin', 'Mit Kind: welches Museum zuerst, ohne dass alle quengeln?', 'With a child: which museum first without everyone getting fussy?'),
    L('Berliner', 'Neues Museum oft spannender für Kinder als reine Gemälde. Und vorher etwas essen – Hunger macht keine Kulturliebe.', 'The Neues Museum is often more exciting for children than pure paintings. And eat beforehand – hunger does not create a love of culture.'),
    L('Touristin', 'Reichstagskuppel heute Nachmittag – noch frei?', 'Reichstag dome this afternoon – still free?'),
    L('Berliner', 'Wahrscheinlich ausgebucht. Ohne Online-Anmeldung stehen Sie nur vor dem Zaun.', 'Probably fully booked. Without online registration you will only stand in front of the fence.'),
    L('Touristin', 'Dann Bulette jetzt und Insel danach. Currywurst halten wir für später.', 'Then a bulette now and the island afterwards. We will save currywurst for later.'),
    L('Berliner', 'Solider Plan. Und achten Sie auf die Linienfarbe – Berlin verzeiht Orientierungsfehler, aber nicht endlos.', 'Solid plan. And watch the line colour – Berlin forgives orientation mistakes, but not endlessly.')
  ], [V('aussteigen', 'to get off'), V('quengeln', 'to get fussy'), V('die Anmeldung', 'registration'), V('der Zaun', 'fence'), V('solide', 'solid')]),
  C2: C('Berlin nach der Pflichtstrecke', 'Berlin after the required route', [
    L('Besucher', 'Tor, Kuppelblick von außen, East Side Gallery – erledigt. Warum fühlt sich das trotzdem nach Anfang an?', 'Gate, dome view from outside, East Side Gallery – done. Why does that still feel like a beginning?'),
    L('Berlinerin', 'Weil Sie die Stadt bisher nur entlang der Broschüre gelesen haben. Jetzt fehlt ein Nachmittag ohne Zielpunkt.', 'Because so far you have only read the city along the brochure. Now an afternoon without a destination is missing.'),
    L('Besucher', 'Ohne Zielpunkt werde ich unruhig. Ich brauche wenigstens eine Richtung.', 'Without a destination I get restless. I at least need a direction.'),
    L('Berlinerin', 'Dann Spree entlang, irgendwann abbiegen, in eine Kneipe mit Buletten. Richtung reicht; Checkliste nicht.', 'Then along the Spree, turn off at some point, into a pub with buletten. Direction is enough; checklist is not.'),
    L('Besucher', 'Die Mauerreste wirken auf Fotos dramatischer als vor Ort.', 'The wall remnants look more dramatic in photos than on site.'),
    L('Berlinerin', 'Vor Ort sind sie Alltag und Mahnung zugleich. Drama ist die falsche Erwartung; Genauigkeit ist besser.', 'On site they are everyday life and a warning at once. Drama is the wrong expectation; precision is better.'),
    L('Besucher', 'Genauigkeit statt Drama. Das hilft gegen Enttäuschung.', 'Precision instead of drama. That helps against disappointment.'),
    L('Berlinerin', 'Und gegen schlechte Selfies. Berlin verzeiht Pose, aber belohnt Aufmerksamkeit.', 'And against bad selfies. Berlin forgives posing, but rewards attention.')
  ], [V('erledigt', 'done'), V('unruhig', 'restless'), V('abbiegen', 'to turn off'), V('die Mahnung', 'warning / reminder'), V('belohnen', 'to reward')])
});

add('hamburg', {
  C1: C('Wunderland ausgebucht – Alternativen am Hafen', 'Wunderland fully booked – harbour alternatives', [
    L('Vater', 'Miniatur Wunderland ist heute voll. Was machen wir mit einem Kind, das Züge erwartet hat?', 'Miniatur Wunderland is full today. What do we do with a child who expected trains?'),
    L('Mitarbeiterin', 'Speicherstadt zu Fuß und die Bahnen an den Landungsbrücken. Nicht dasselbe, aber echt und bewegt.', 'Walk the Speicherstadt and the trains at the Landungsbrücken. Not the same, but real and moving.'),
    L('Vater', 'Elbphilharmonie Plaza – schaffen wir das vor dem Regen?', 'Elbphilharmonie plaza – can we manage that before the rain?'),
    L('Mitarbeiterin', 'Wenn Sie jetzt starten und Tickets online haben. Sonst wird die Schlange nass und übellaunig.', 'If you start now and have tickets online. Otherwise the queue gets wet and bad-tempered.'),
    L('Vater', 'Fischmarkt ist nur sonntags früh, richtig?', 'The fish market is only early on Sundays, right?'),
    L('Mitarbeiterin', 'Richtig. Unter der Woche Fischbrötchen an den Buden, ohne Marktschreierei.', 'Right. On weekdays fish rolls at the stalls, without market shouting.'),
    L('Vater', 'Dann Plaza, Speicherstadt, Franzbrötchen. Wunderland verschieben wir.', 'Then plaza, Speicherstadt, franzbrötchen. We will postpone Wunderland.'),
    L('Mitarbeiterin', 'Gute Entscheidung. Buchen Sie Wunderland für einen Wochentagmorgen – weniger Gedränge.', 'Good decision. Book Wunderland for a weekday morning – less crowding.')
  ], [V('voll', 'full'), V('übellaunig', 'bad-tempered'), V('die Marktschreierei', 'market shouting'), V('verschieben', 'to postpone'), V('das Gedränge', 'crowding')]),
  C2: C('Hamburg in Schichten statt in Postkarten', 'Hamburg in layers instead of postcards', [
    L('Besucherin', 'Ich habe die Elphi von innen und außen gesehen. Trotzdem fehlt mir der Hafen als Arbeitsort, nicht als Motiv.', 'I have seen the Elphi from inside and outside. Still I miss the harbour as a workplace, not as a motif.'),
    L('Hamburger', 'Dann gehen Sie an die Kaikante außerhalb der Hauptfotostellen und lesen die Schiffsnamen statt der Infotafeln.', 'Then go to the quay edge away from the main photo spots and read the ship names instead of the info boards.'),
    L('Besucherin', 'Labskaus habe ich aus Höflichkeit bestellt und war überrascht, dass es mir schmeckt.', 'I ordered labskaus out of politeness and was surprised that I liked it.'),
    L('Hamburger', 'Höflichkeit ist ein schlechter Bestellgrund, Neugier ein guter. Sie haben Glück gehabt.', 'Politeness is a bad reason to order; curiosity is a good one. You were lucky.'),
    L('Besucherin', 'Wie erklären Hamburger den ständigen Wind, ohne zu klagen?', 'How do people from Hamburg explain the constant wind without complaining?'),
    L('Hamburger', 'Wir klagen trotzdem. Aber wir nennen ihn Wetter, nicht Schicksal – und ziehen die Jacke zu.', 'We complain anyway. But we call it weather, not fate – and zip the jacket.'),
    L('Besucherin', 'Und Franzbrötchen zum Abschied – klebrig, aber unvermeidlich?', 'And franzbrötchen as a goodbye – sticky but unavoidable?'),
    L('Hamburger', 'Unvermeidlich nur, wenn Sie wollen. Sonst ein trockenes Brötchen und ein letzter Blick aufs Wasser ohne Filter.', 'Unavoidable only if you want. Otherwise a dry roll and a last look at the water without a filter.')
  ], [V('die Schicht', 'layer'), V('die Kaikante', 'quay edge'), V('die Höflichkeit', 'politeness'), V('klagen', 'to complain'), V('unvermeidlich', 'unavoidable')])
});

add('munich', {
  C1: C('Viktualienmarkt und Streit um Alter Peter', 'Viktualienmarkt and an argument about Alter Peter', [
    L('Besucherin', 'Am Viktualienmarkt: Weißwurst nach elf – ist das wirklich ein Verbrechen?', 'At the Viktualienmarkt: Weisswurst after eleven – is that really a crime?'),
    L('Verkäuferin', 'Kein Verbrechen, aber Tradition. Frisch sind sie morgens. Nachmittags eher Obatzda und Brezn.', 'Not a crime, but tradition. They are fresh in the morning. In the afternoon rather Obatzda and pretzels.'),
    L('Besucherin', 'Mein Partner will auf den Alten Peter steigen, ich lieber in den Englischen Garten. Wir haben zwei Stunden.', 'My partner wants to climb Alter Peter; I prefer the English Garden. We have two hours.'),
    L('Verkäuferin', 'Alter Peter ist schnell und hat Aussicht. Der Garten schluckt Zeit. Bei nur zwei Stunden Turm, dann Park am nächsten Tag.', 'Alter Peter is quick and has a view. The garden swallows time. With only two hours the tower, then the park the next day.'),
    L('Besucherin', 'Nymphenburg schafft man ohne Rad, oder?', 'You can manage Nymphenburg without a bike, right?'),
    L('Verkäuferin', 'Ja, mit Tram. Aber nicht zwischen Markt und Turm dazwischenschieben.', 'Yes, by tram. But do not squeeze it in between market and tower.'),
    L('Besucherin', 'Also: Brezn jetzt, Peter danach, Garten morgen. Schweinshaxe heute Abend?', 'So: pretzel now, Peter afterwards, garden tomorrow. Pork knuckle this evening?'),
    L('Verkäuferin', 'Wenn Sie Hunger haben. Sonst reicht Obatzda – die Haxe ist ein Statement.', 'If you are hungry. Otherwise Obatzda is enough – the knuckle is a statement.')
  ], [V('das Verbrechen', 'crime'), V('schlucken', 'to swallow'), V('dazwischenschieben', 'to squeeze in between'), V('die Aussicht', 'view'), V('das Statement', 'statement')]),
  C2: C('München jenseits von Maß und Marienplatz', 'Munich beyond stein and Marienplatz', [
    L('Tourist', 'Marienplatz war voll und laut. Wo atmet die Stadt noch, ohne dass ich sofort ein Ticket brauche?', 'Marienplatz was full and loud. Where does the city still breathe without me needing a ticket right away?'),
    L('Münchner', 'Englischer Garten weg von der Hauptwiese, oder Nymphenburg am späten Nachmittag. Und Viktualienmarkt, wenn Sie wirklich einkaufen, nicht nur filmen.', 'English Garden away from the main meadow, or Nymphenburg late afternoon. And Viktualienmarkt when you really shop, not only film.'),
    L('Tourist', 'Obatzda war kräftiger als erwartet. War das Absicht der Küche oder mein unerfahrener Gaumen?', 'Obatzda was stronger than expected. Was that the kitchen’s intention or my inexperienced palate?'),
    L('Münchner', 'Absicht. Camembert und Gewürz sollen zupfen. Zum zweiten Mal milder bestellen oder mit Brezn teilen.', 'Intention. Camembert and spice are meant to tug. Order milder the second time or share with a pretzel.'),
    L('Tourist', 'Frauenkirche innen versus Alter Peter steigen – was nimmt man mit?', 'Frauenkirche inside versus climbing Alter Peter – what do you take away?'),
    L('Münchner', 'Frauenkirche: Raum und Stille. Alter Peter: Stadtplan von oben. Beides ist München; keines ersetzt das andere.', 'Frauenkirche: space and quiet. Alter Peter: city map from above. Both are Munich; neither replaces the other.'),
    L('Tourist', 'Ich will nicht nur Festzeltassoziationen nach Hause tragen.', 'I do not want to take only festival-tent associations home.'),
    L('Münchner', 'Dann notieren Sie Märkte, Parks und ein Mittagessen ohne Maß. Das Festzelt findet Sie schon von allein, wenn es Zeit ist.', 'Then note markets, parks and a lunch without a stein. The festival tent will find you on its own when it is time.')
  ], [V('atmen', 'to breathe'), V('die Hauptwiese', 'main meadow'), V('der Gaumen', 'palate'), V('zupfen', 'to tug / pluck'), V('ersetzen', 'to replace')])
});

add('cologne', {
  C1: C('Kölsch bestellen und Domturm-Zeiten', 'Ordering Kölsch and cathedral tower times', [
    L('Gast', 'Ein Kölsch bitte – und sagen Sie mir, wann der Domturm heute schließt. Wir wollen noch hoch.', 'One Kölsch please – and tell me when the cathedral tower closes today. We still want to go up.'),
    L('Köbes', 'Turm oft bis zum frühen Abend, aber letzte Einlässe früher. Prüfen Sie an der Kasse, sonst stehen Sie mit leeren Beinen da.', 'Tower often until early evening, but last admissions earlier. Check at the desk, otherwise you will stand there with tired legs and nothing.'),
    L('Gast', 'Kommt das nächste Kölsch von allein, oder muss ich winken?', 'Does the next Kölsch come on its own, or do I have to wave?'),
    L('Köbes', 'Bei uns kommt die nächste Stange, bis Sie den Deckel aufs Glas legen. Winken brauchen Sie eher zum Zahlen.', 'Here the next stick comes until you put the coaster on the glass. Waving is more for paying.'),
    L('Gast', 'Halve Hahn – das ist doch kein Hahn, oder?', 'Halve Hahn – that is not actually a rooster, is it?'),
    L('Köbes', 'Nein, Roggenbrötchen mit Käse. Enttäuschung gehört zur Einführung.', 'No, rye roll with cheese. Disappointment is part of the introduction.'),
    L('Gast', 'Schokoladenmuseum mit Kind vor oder nach dem Dom?', 'Chocolate Museum with a child before or after the cathedral?'),
    L('Köbes', 'Nach dem Turm. Zucker und Treppen in falscher Reihenfolge enden in Protest.', 'After the tower. Sugar and stairs in the wrong order end in protest.')
  ], [V('der Einlass', 'admission'), V('die Stange', 'Kölsch glass'), V('der Deckel', 'coaster (lit. lid)'), V('die Enttäuschung', 'disappointment'), V('der Protest', 'protest')]),
  C2: C('Köln zwischen Treppen und Deckel', 'Cologne between stairs and coaster', [
    L('Besucherin', 'Der Dom erdrückt fast die Altstadt. Wie leben Kölner mit so viel Stein vor der Nase?', 'The cathedral almost crushes the old town. How do people from Cologne live with so much stone in front of their noses?'),
    L('Köbes', 'Wir nutzen ihn als Treffpunkt und Beschwerdegrund zugleich. Ohne Dom wären wir auch Köln, aber anders laut.', 'We use it as a meeting point and a reason to complain at once. Without the cathedral we would still be Cologne, but loud differently.'),
    L('Besucherin', 'Himmel un Ääd – klingt poetisch, ist aber Blutwurst und Kartoffeln. Stört Sie die Romantik der Speisekarte?', 'Himmel un Ääd – sounds poetic, but is blood sausage and potatoes. Does the romance of the menu bother you?'),
    L('Köbes', 'Nein. Namen dürfen schmeicheln, solange der Teller ehrlich bleibt.', 'No. Names may flatter as long as the plate stays honest.'),
    L('Besucherin', 'Hohenzollernbrücke mit Schlössern – süß oder zugemüllt?', 'Hohenzollern Bridge with padlocks – sweet or littered?'),
    L('Köbes', 'Beides. Für Paare Ritual, für die Brücke Gewicht. Gehen Sie trotzdem rüber – der Blick zurück auf den Dom lohnt.', 'Both. For couples a ritual, for the bridge weight. Still walk across – the view back to the cathedral is worth it.'),
    L('Besucherin', 'Ich lege den Deckel jetzt aufs Glas. Reicht das als Verabschiedung?', 'I am putting the coaster on the glass now. Is that enough as a goodbye?'),
    L('Köbes', 'Als Bestellstopp ja. Als Verabschiedung sagen Sie trotzdem tschüss – wir sind nicht nur Service.', 'As a stop to ordering yes. As a goodbye you still say bye – we are not only service.')
  ], [V('erdrücken', 'to crush'), V('der Beschwerdegrund', 'reason to complain'), V('schmeicheln', 'to flatter'), V('das Vorhängeschloss', 'padlock'), V('die Verabschiedung', 'goodbye')])
});

add('frankfurt', {
  C1: C('Grüne Soße mittags und Main-Tower-Streit', 'Green sauce at lunch and Main Tower argument', [
    L('Gast', 'Grüne Soße mit Eiern bitte. Mein Kollege will danach unbedingt auf den Main Tower – ich eher ans Museumsufer.', 'Green sauce with eggs please. My colleague afterwards absolutely wants the Main Tower – I prefer the Museum Embankment.'),
    L('Kellnerin', 'Bei klarem Wetter Tower kurz, dann Museen. Bei Dunst lohnt der Turm wenig – dann direkt an den Main.', 'In clear weather tower briefly, then museums. In haze the tower is hardly worth it – then straight to the Main.'),
    L('Gast', 'Handkäs steht auf der Karte. Riecht der so streng wie alle sagen?', 'Hand cheese is on the menu. Does it smell as strong as everyone says?'),
    L('Kellnerin', 'Ja. Teilen Sie eine Portion. Apfelwein dazu mildert, löscht aber den Charakter nicht.', 'Yes. Share a portion. Apple wine with it softens it, but does not erase the character.'),
    L('Gast', 'Römerberg ist voll. Gibt es eine ruhigere Seite der Altstadt?', 'Römerberg is full. Is there a quieter side of the old town?'),
    L('Kellnerin', 'Richtung Dom und Gassen dahinter. Und Sachsenhausen für Apfelwein am Abend, nicht mittags im Stress.', 'Toward the cathedral and lanes behind. And Sachsenhausen for apple wine in the evening, not at midday under stress.'),
    L('Gast', 'Also: Soße jetzt, Dom kurz, Tower nur bei Sicht, Museen danach.', 'So: sauce now, cathedral briefly, tower only if visibility is good, museums afterwards.'),
    L('Kellnerin', 'Genau. Und den Apfelwein nicht auf nüchternen Magen in Mengen.', 'Exactly. And do not drink the apple wine in quantity on an empty stomach.')
  ], [V('der Dunst', 'haze'), V('mildern', 'to soften'), V('löschen', 'to erase / extinguish'), V('die Sicht', 'visibility'), V('nüchtern', 'on an empty stomach')]),
  C2: C('Frankfurt zwischen Skyline und Schoppen', 'Frankfurt between skyline and apple-wine glass', [
    L('Besucher', 'Die Skyline suggeriert New York Light. Wo beginnt für Sie das hessische Frankfurt?', 'The skyline suggests New York light. Where does Hessian Frankfurt begin for you?'),
    L('Kellner', 'Spätestens beim Schoppen in Sachsenhausen und bei Grüner Soße, die nach Kräutern schmeckt, nicht nach Trend.', 'At the latest with a glass of apple wine in Sachsenhausen and with green sauce that tastes of herbs, not of trend.'),
    L('Besucher', 'Museumsufer – an einem Nachmittag machbar oder nur katalogartig?', 'Museum Embankment – doable in one afternoon or only catalogue-like?'),
    L('Kellner', 'Ein Museum in Ruhe schlägt drei im Galopp. Wählen Sie nach Interesse, nicht nach Vollständigkeit.', 'One museum at leisure beats three at a gallop. Choose by interest, not by completeness.'),
    L('Besucher', 'Ich arbeite mit Banken und will privat nicht wieder in denselben Türmen landen.', 'I work with banks and privately do not want to end up in the same towers again.'),
    L('Kellner', 'Dann Mainufer ohne Panorama-Zwang und ein Gericht, das Sie nicht in der Kantine bekommen.', 'Then Main embankment without panorama pressure and a dish you do not get in the canteen.'),
    L('Besucher', 'Grüne Soße ist genau so ein Gericht.', 'Green sauce is exactly such a dish.'),
    L('Kellner', 'Dann sind Sie schon mittendrin – auch wenn draußen noch Hochhäuser stehen.', 'Then you are already in the middle of it – even if high-rises are still standing outside.')
  ], [V('suggerieren', 'to suggest'), V('der Schoppen', 'glass of apple wine'), V('katalogartig', 'catalogue-like'), V('der Zwang', 'pressure / compulsion'), V('mittendrin', 'in the middle of it')])
});
add('dresden', {
  C1: C('Semperoper-Karten und Timing an der Elbe', 'Semperoper tickets and timing on the Elbe', [
    L('Touristin', 'Gibt es heute noch Führungen durch die Semperoper, oder nur Abendkarten?', 'Are there still tours of the Semperoper today, or only evening tickets?'),
    L('Mitarbeiter', 'Führungen oft tagsüber, aber begrenzt. Abendkarten hängen vom Stück ab – fragen Sie an der Abendkasse.', 'Tours often during the day, but limited. Evening tickets depend on the piece – ask at the evening box office.'),
    L('Touristin', 'Frauenkirche vor oder nach dem Zwinger? Wir haben ein Kleinkind dabei.', 'Frauenkirche before or after the Zwinger? We have a toddler with us.'),
    L('Mitarbeiter', 'Frauenkirche zuerst, solange Ruhe da ist. Zwinger danach zum Laufenlassen – mehr Platz.', 'Frauenkirche first while it is still quiet. Zwinger afterwards for letting them run – more space.'),
    L('Touristin', 'Brühlsche Terrasse bei Wind – zu offen für den Kinderwagen?', 'Brühl’s Terrace in the wind – too exposed for the pram?'),
    L('Mitarbeiter', 'Jacke und kurze Runde. Bei Böen lieber Fürstenzug ansehen und in ein Café.', 'Jacket and a short round. In gusts rather see the Procession of Princes and go into a café.'),
    L('Touristin', 'Stollen jetzt im Café – oder als Mitnahme für später?', 'Stollen in the café now – or to take away for later?'),
    L('Mitarbeiter', 'Jetzt ein Stück teilen, Rest mitnehmen. So bleibt die Laune und der Zucker unter Kontrolle.', 'Share a piece now, take the rest away. That keeps the mood and the sugar under control.')
  ], [V('begrenzt', 'limited'), V('das Stück', 'piece / play'), V('die Böe', 'gust'), V('die Mitnahme', 'taking away'), V('die Laune', 'mood')]),
  C2: C('Dresden in hellen Steinen und dunklen Fragen', 'Dresden in bright stone and dark questions', [
    L('Gast', 'Die rekonstruierten Fassaden sind schön. Wann sollte man aufhören zu klatschen und anzufangen zu fragen?', 'The reconstructed façades are beautiful. When should one stop clapping and start asking?'),
    L('Kellnerin', 'Sobald die Schönheit allein die Geschichte ersetzt. Fragen Sie nach Zerstörung und Aufbau – die Antworten sind hier nicht peinlich, nur nötig.', 'As soon as beauty alone replaces history. Ask about destruction and rebuilding – the answers are not embarrassing here, only necessary.'),
    L('Gast', 'Eierschecke nach dem Zwinger fühlt sich beinahe Pflicht an.', 'Eierschecke after the Zwinger almost feels mandatory.'),
    L('Kellnerin', 'Pflicht nur, wenn Sie wollen. Sonst Quarkkäulchen oder gar nichts Süßes – Dresden ist mehr als Zucker.', 'Mandatory only if you want. Otherwise quarkkäulchen or no sweets at all – Dresden is more than sugar.'),
    L('Gast', 'Sächsische Schweiz morgen: brauche ich Wanderstiefel oder reichen feste Sneaker?', 'Saxon Switzerland tomorrow: do I need hiking boots or are sturdy sneakers enough?'),
    L('Kellnerin', 'Für Bastei-Wege oft Sneaker. Für schärfere Grate Stiefel. Überschätzen Sie nicht die Form Ihrer Alltagssohle.', 'For Bastei paths often sneakers. For sharper ridges boots. Do not overestimate the shape of your everyday sole.'),
    L('Gast', 'Dann Bastei ohne Heldentour und heute Abend nur Elbe gucken.', 'Then Bastei without a hero tour and this evening only watching the Elbe.'),
    L('Kellnerin', 'Das klingt nach einem Plan, der die Stadt ernst nimmt.', 'That sounds like a plan that takes the city seriously.')
  ], [V('klatschen', 'to clap'), V('ersetzen', 'to replace'), V('der Grat', 'ridge'), V('überschätzen', 'to overestimate'), V('die Sohle', 'sole')])
});

add('leipzig', {
  C1: C('Thomaskirche-Konzert und Zoo mit Kind', 'St Thomas Church concert and zoo with a child', [
    L('Mutter', 'Gibt es heute noch Karten für ein Motettenkonzert in der Thomaskirche?', 'Are there still tickets today for a motet concert in St Thomas Church?'),
    L('Mitarbeiterin', 'Manchmal an der Tür, oft besser online. Mit Kleinkind wird es eng – Konzerte brauchen Stille.', 'Sometimes at the door, often better online. With a toddler it gets tight – concerts need quiet.'),
    L('Mutter', 'Dann eher Zoo Leipzig heute und Kirche morgen früh ohne Druck.', 'Then rather Leipzig Zoo today and the church tomorrow morning without pressure.'),
    L('Mitarbeiterin', 'Klug. Der Zoo ist groß – planen Sie Pausen und denselben Ausgang, den Sie kennen.', 'Smart. The zoo is large – plan breaks and the same exit you know.'),
    L('Mutter', 'Völkerschlachtdenkmal: zu viel Treppen für den Kinderwagen?', 'Monument to the Battle of the Nations: too many stairs for the pram?'),
    L('Mitarbeiterin', 'Ja, außen viel Steigung. Kurz von unten ansehen oder ohne Wagen.', 'Yes, a lot of incline outside. View it briefly from below or go without the pram.'),
    L('Mutter', 'Leipziger Allerlei – finden wir das mittags noch in der Innenstadt?', 'Leipziger Allerlei – can we still find that at midday in the centre?'),
    L('Mitarbeiterin', 'In manchen traditionellen Gaststätten. Sonst Gose probieren und Gemüse der Saison – Allerlei ist nicht überall.', 'In some traditional inns. Otherwise try Gose and seasonal vegetables – Allerlei is not everywhere.')
  ], [V('die Motette', 'motet'), V('die Stille', 'quiet / silence'), V('die Steigung', 'incline'), V('die Gaststätte', 'inn / restaurant'), V('die Saison', 'season')]),
  C2: C('Leipzig zwischen Noten und jüngerer Geschichte', 'Leipzig between notes and more recent history', [
    L('Besucher', 'Bach und Thomaskirche sind klar. Wo spürt man die jüngere Geschichte, ohne in ein Museum zu müssen?', 'Bach and St Thomas are clear. Where do you feel the more recent history without having to go into a museum?'),
    L('Passant', 'In den Höfen, in ehemaligen Industrievierteln und in Gesprächen über 1989 – Leipzig erzählt das oft ungefragt.', 'In the courtyards, in former industrial districts and in conversations about 1989 – Leipzig often tells that unasked.'),
    L('Besucher', 'Leipziger Lerche sieht aus wie ein Gebäck mit Geschichte. Ist das noch Alltag oder nur Name?', 'Leipziger Lerche looks like a pastry with history. Is that still everyday or only a name?'),
    L('Passant', 'Meist Name und Konditorei. Der Vogel steckt nicht drin – das sollten Sie wissen, bevor Sie enttäuscht sind.', 'Mostly name and pastry shop. The bird is not inside – you should know that before you are disappointed.'),
    L('Besucher', 'Gose schmeckt sauer. Soll ich weittrinken oder wechseln?', 'Gose tastes sour. Should I keep drinking or switch?'),
    L('Passant', 'Ein Glas verstehen, dann entscheiden. Wechseln ist erlaubt; Leipzig zwingt niemanden zur Heldentat am Tresen.', 'Understand one glass, then decide. Switching is allowed; Leipzig forces no one into a heroic deed at the bar.'),
    L('Besucher', 'Markt und Altes Rathaus wirkten heute wie Durchgangsstation.', 'Market and Old Town Hall felt like a transit stop today.'),
    L('Passant', 'Weil Sie hetzten. Setzen Sie sich morgen früh hin, bevor die Touren starten – dann atmet der Platz.', 'Because you were rushing. Sit down tomorrow morning before the tours start – then the square breathes.')
  ], [V('ungefragt', 'unasked'), V('die Konditorei', 'pastry shop'), V('die Heldentat', 'heroic deed'), V('der Tresen', 'bar counter'), V('hetzen', 'to rush')])
});

add('stuttgart', {
  C1: C('Mercedes oder Porsche – Ticketentscheidung', 'Mercedes or Porsche – ticket decision', [
    L('Kunde', 'Wir haben Zeit für ein Autmuseum. Mercedes-Benz oder Porsche – was ist besser mit Teenagern?', 'We have time for one car museum. Mercedes-Benz or Porsche – which is better with teenagers?'),
    L('Kassiererin', 'Beide stark. Porsche oft kompakter und emotionaler; Mercedes breiter in der Geschichte. Teenager mögen oft Porsche zuerst.', 'Both strong. Porsche often more compact and more emotional; Mercedes broader in history. Teenagers often like Porsche first.'),
    L('Kunde', 'Online-Tickets ausverkauft bis 14 Uhr. Lohnt Anstehen?', 'Online tickets sold out until 2 p.m. Is queueing worth it?'),
    L('Kassiererin', 'Tageskasse hat manchmal Kontingente. Sonst Wilhelma oder Schlossplatz und Museum morgen früh.', 'The same-day desk sometimes has allocations. Otherwise Wilhelma or Schlossplatz and the museum tomorrow morning.'),
    L('Kunde', 'Maultaschen in Brühe vor dem Museum – zu riskant wegen Verschütten?', 'Maultaschen in broth before the museum – too risky because of spilling?'),
    L('Kassiererin', 'Eher gebraten essen oder danach. Brühe und Ausstellungsmood vertragen sich schlecht.', 'Rather eat them pan-fried or afterwards. Broth and exhibition mood go poorly together.'),
    L('Kunde', 'Fernsehturm danach noch?', 'TV Tower afterwards as well?'),
    L('Kassiererin', 'Nur bei klarer Sicht und Restenergie. Sonst genügt der Blick vom Talkesselrand.', 'Only with clear visibility and leftover energy. Otherwise the view from the rim of the basin is enough.')
  ], [V('kompakt', 'compact'), V('das Kontingent', 'allocation / quota'), V('verschütten', 'to spill'), V('sich vertragen', 'to go well together'), V('die Restenergie', 'leftover energy')]),
  C2: C('Stuttgart als Talkessel, nicht nur Autostadt', 'Stuttgart as a basin, not only a car city', [
    L('Besucherin', 'Nach zwei Stunden Technikgeschichte will ich Menschen und Steigung, nicht noch mehr Lack.', 'After two hours of technology history I want people and slopes, not even more paint.'),
    L('Passant', 'Dann hoch in die Weinberge. Stuttgart erklärt sich von oben besser als aus der Tiefgarage.', 'Then up into the vineyards. Stuttgart explains itself better from above than from the underground garage.'),
    L('Besucherin', 'Linsen mit Spätzle – zu deftig vor dem Laufen?', 'Lentils with spaetzle – too hearty before walking?'),
    L('Passant', 'Eine normale Portion ist okay. Die große Portion wie zu Hause besser danach.', 'A normal portion is okay. The large portion like at home better afterwards.'),
    L('Besucherin', 'Wirkt Stuttgart auf Sie als Stadt, die sich für Autos entschuldigt oder dafür rühmt?', 'Does Stuttgart strike you as a city that apologises for cars or boasts about them?'),
    L('Passant', 'Beides, je nach Gespräch. Die ehrliche Version zeigt Museen und trotzdem Fahrradwege und Stau.', 'Both, depending on the conversation. The honest version shows museums and still bike lanes and traffic jams.'),
    L('Besucherin', 'Dann Museen als Kapitel, nicht als ganze Biografie.', 'Then museums as a chapter, not as the whole biography.'),
    L('Passant', 'Genau. Und Käsespätzle gönnen Sie sich, ohne sie als Schwabenpflicht zu verbuchen.', 'Exactly. And treat yourself to cheese spaetzle without booking them as a Swabian duty.')
  ], [V('der Lack', 'paint / lacquer'), V('die Tiefgarage', 'underground garage'), V('deftig', 'hearty'), V('sich rühmen', 'to boast'), V('verbuchen', 'to book / record as')])
});

add('bremen', {
  C1: C('Regentag ohne Marktplatz-Pose', 'Rainy day without market-square posing', [
    L('Tourist', 'Es regnet in Strömen. Stadtmusikanten-Foto entfällt – wohin mit zwei Stunden drinnen?', 'It is pouring. Town Musicians photo is off – where to go with two hours indoors?'),
    L('Passantin', 'Universum Bremen, oder Museen am Dom. Schnoor nur mit Schirm – die Gassen werden glatt.', 'Universum Bremen, or museums by the cathedral. Schnoor only with an umbrella – the lanes get slippery.'),
    L('Tourist', 'Rathausführung bei Regen – finden die trotzdem statt?', 'Town hall tour in the rain – do they still take place?'),
    L('Passantin', 'Drinnen ja. Online prüfen; Gruppengröße ist begrenzt.', 'Indoors yes. Check online; group size is limited.'),
    L('Tourist', 'Warm essen: Kohl und Pinkel oder etwas Leichtes?', 'Eat something warm: kale and pinkel or something light?'),
    L('Passantin', 'Bei dem Wetter Kohl, wenn Saison ist. Sonst Suppe und Knipp in kleiner Portion.', 'In this weather kale if it is in season. Otherwise soup and knipp in a small portion.'),
    L('Tourist', 'Weserufer danach – nur wenn es aufklart?', 'Weser embankment afterwards – only if it clears?'),
    L('Passantin', 'Oder kurz mit fester Jacke. Bremen ohne Wasser fühlt sich unvollständig an.', 'Or briefly with a sturdy jacket. Bremen without water feels incomplete.')
  ], [V('in Strömen', 'in streams / pouring'), V('entfallen', 'to be cancelled / omitted'), V('glatt', 'slippery'), V('aufklaren', 'to clear up'), V('unvollständig', 'incomplete')]),
  C2: C('Bremen klein halten und genau hinsehen', 'Keeping Bremen small and looking closely', [
    L('Reisende', 'Bremen wirkt überschaubar. Ist das ein Vorteil oder unterschätzen Gäste die Stadt?', 'Bremen seems manageable. Is that an advantage or do guests underestimate the city?'),
    L('Wirt', 'Vorteil, wenn Sie zuhören. Unterschätzung, wenn Sie nach dem Märchenfoto abreisen.', 'An advantage if you listen. Underestimation if you leave after the fairy-tale photo.'),
    L('Reisende', 'Böttcherstraße fand ich eigentümlich – zwischen Kunst und Kulisse.', 'I found Böttcherstraße peculiar – between art and backdrop.'),
    L('Wirt', 'Das darf sie. Lassen Sie die Uneindeutigkeit stehen und gehen Sie weiter zur Weser.', 'It is allowed to be. Leave the ambiguity as it is and walk on to the Weser.'),
    L('Reisende', 'Knipp habe ich probiert. Hafergrütze überrascht mehr als der Fleischanteil.', 'I tried knipp. The oat groats surprise more than the meat content.'),
    L('Wirt', 'Deshalb erklären wir ihn. Überraschung ist hier Teil der Gastfreundschaft.', 'That is why we explain it. Surprise is part of hospitality here.'),
    L('Reisende', 'Morgen früh vor dem Bus nochmals zum Roland?', 'Tomorrow morning before the bus back to Roland again?'),
    L('Wirt', 'Früh ist er allein. Das Foto wird dann weniger Wettbewerb und mehr Begegnung.', 'Early he is alone. The photo then becomes less competition and more encounter.')
  ], [V('überschaubar', 'manageable'), V('unterschätzen', 'to underestimate'), V('eigentümlich', 'peculiar'), V('die Uneindeutigkeit', 'ambiguity'), V('die Begegnung', 'encounter')])
});

add('nuremberg', {
  C1: C('Lebkuchen kaufen und Kaiserburg-Öffnung', 'Buying gingerbread and Kaiserburg opening times', [
    L('Kundin', 'Ich will Lebkuchen, die nach Nürnberg schmecken, nicht nach Flughafen. Worauf achten?', 'I want gingerbread that tastes of Nuremberg, not of the airport. What should I watch for?'),
    L('Verkäuferin', 'Auf Elasche und Frische. Zu hart und zu stark parfümiert meiden. Elisenlebkuchen sind oft die feineren.', 'For the seal and freshness. Avoid ones that are too hard and too heavily perfumed. Elisenlebkuchen are often the finer ones.'),
    L('Kundin', 'Kaiserburg heute bis wann? Wir kommen erst nach dem Mittagessen.', 'Kaiserburg until when today? We are only coming after lunch.'),
    L('Verkäuferin', 'Nachmittag geht meist. Letzter Einlass früher als Schließung – nicht auf die Minute planen.', 'Afternoon usually works. Last admission is earlier than closing – do not plan to the minute.'),
    L('Kundin', 'Christkindlesmarkt nur im Winter, klar. Gibt es außerhalb trotzdem Bratwurst vom Rost?', 'Christkindlesmarkt only in winter, obviously. Is there still grilled bratwurst outside that season?'),
    L('Verkäuferin', 'Ja, in der Altstadt an Imbissen. Drei im Weggla sind die kleine Portion – nicht wundern.', 'Yes, at snack stands in the old town. Three in a roll are the small portion – do not be surprised.'),
    L('Kundin', 'Dürer-Haus mit Teenager, der wenig Kunst mag?', 'Dürer House with a teenager who does not like art much?'),
    L('Verkäuferin', 'Kurz und mit Geschichte drumherum. Sonst Burg und Stadtmauer – Bewegung hilft mehr als Zwang.', 'Briefly and with the story around it. Otherwise castle and city wall – movement helps more than compulsion.')
  ], [V('achten auf', 'to watch for'), V('parfümiert', 'perfumed'), V('der Einlass', 'admission'), V('das Weggla', 'roll (Nuremberg)'), V('der Zwang', 'compulsion')]),
  C2: C('Nürnberg zwischen Rost, Lebkuchen und Stein', 'Nuremberg between grill, gingerbread and stone', [
    L('Besucher', 'Die Altstadt ist wiederaufgebaut und trotzdem schwer von Geschichte. Wie balancieren Einheimische das?', 'The old town is rebuilt and still heavy with history. How do locals balance that?'),
    L('Wirt', 'Indem sie beides benennen: Märkte und Museen, Bratwurst und Prozesse. Verdrängen funktioniert hier schlecht.', 'By naming both: markets and museums, bratwurst and trials. Suppression works poorly here.'),
    L('Besucher', 'Schäufele sieht aus nach Sonntag. Zu viel für einen Reisemittag?', 'Schäufele looks like a Sunday dish. Too much for a travel lunch?'),
    L('Wirt', 'Für viele ja. Teilen oder abends essen. Mittags reichen die drei Würstchen mit Senf.', 'For many yes. Share or eat in the evening. At midday the three sausages with mustard are enough.'),
    L('Besucher', 'Ich habe Angst, nur den weihnachtlichen Teil von Nürnberg zu kennen, obwohl Sommer ist.', 'I am afraid of only knowing the Christmas part of Nuremberg even though it is summer.'),
    L('Wirt', 'Dann Burg, Mauern und ein Museum zur Stadtgeschichte. Lebkuchen dürfen trotzdem mit – sie sind nicht nur Dezember.', 'Then castle, walls and a museum on city history. Gingerbread may still come along – they are not only December.'),
    L('Besucher', 'Also Stein zuerst, Zucker als Fußnote.', 'So stone first, sugar as a footnote.'),
    L('Wirt', 'Fußnote mit Geschmack. Das ist eine akzeptable Hierarchie.', 'A footnote with flavour. That is an acceptable hierarchy.')
  ], [V('wiederaufbauen', 'to rebuild'), V('balancieren', 'to balance'), V('verdrängen', 'to suppress / repress'), V('die Fußnote', 'footnote'), V('die Hierarchie', 'hierarchy')])
});
add('duesseldorf', {
  C1: C('Altstadt-Altbier und MedienHafen-Gegenwind', 'Old-town Altbier and MedienHafen pushback', [
    L('Gast', 'Ein Altbier bitte. Mein Freund will danach nur Königsallee – ich den MedienHafen. Was ist ehrlicher Düsseldorf?', 'An Altbier please. My friend afterwards only wants Königsallee – I want the MedienHafen. What is more honest Düsseldorf?'),
    L('Kellner', 'Beides gehört dazu. KA für Schaufenster, Hafen für neue Fassaden. Die Altstadt dazwischen hält den Charakter.', 'Both belong. KA for shop windows, harbour for new façades. The old town in between holds the character.'),
    L('Gast', 'Senfrostbraten – scharf genug, dass ich Wasser brauche?', 'Mustard roast – sharp enough that I will need water?'),
    L('Kellner', 'Kräftig, nicht brutal. Bier passt besser als Wasser-Panik.', 'Strong, not brutal. Beer fits better than water panic.'),
    L('Gast', 'Rheinuferpromenade bei dem Wind – lohnt die Jacke?', 'Rhine promenade in this wind – is the jacket worth it?'),
    L('Kellner', 'Ja. Kurzer Weg, großer Horizont. Rheinturm nur, wenn Sie Höhe sammeln wollen.', 'Yes. Short walk, big horizon. Rhine Tower only if you want to collect height.'),
    L('Gast', 'Also: Bier und Braten, Promenade, dann entscheidet das Wetter zwischen KA und Hafen.', 'So: beer and roast, promenade, then the weather decides between KA and harbour.'),
    L('Kellner', 'Und lassen Sie sich in der Altstadt nicht von der nächsten Kneipe hetzen – eine gute reicht.', 'And do not let the next pub in the old town rush you – one good one is enough.')
  ], [V('das Schaufenster', 'shop window'), V('brutal', 'brutal'), V('der Horizont', 'horizon'), V('die Höhe', 'height'), V('hetzen', 'to rush')]),
  C2: C('Düsseldorf zwischen Schaufenster und Rhein', 'Düsseldorf between shop window and Rhine', [
    L('Besucherin', 'Königsallee wirkt wie eine Bühne. Wo endet die Aufführung und beginnt die Stadt zum Wohnen?', 'Königsallee feels like a stage. Where does the performance end and the city for living begin?'),
    L('Kellnerin', 'Spätestens am Rhein, oder in Vierteln abseits der Boutiquen. Wer nur Einkaufstüten misst, kennt Düsseldorf nicht.', 'At the latest by the Rhine, or in districts away from the boutiques. Anyone who only measures shopping bags does not know Düsseldorf.'),
    L('Besucherin', 'Altbier habe ich unterschätzt – es wirkt schwerer als ein Kölsch.', 'I underestimated Altbier – it feels heavier than a Kölsch.'),
    L('Kellnerin', 'Deshalb kleinere Schlucke und kein Wettbewerb mit der Nachbartabelle. Düsseldorf trinkt mit Haltung, nicht mit Stoppuhr.', 'That is why smaller sips and no competition with the neighbouring table. Düsseldorf drinks with posture, not with a stopwatch.'),
    L('Besucherin', 'MedienHafen fotografiert sich leicht. Bleibt danach mehr als Architekturglanz?', 'MedienHafen is easy to photograph. Is there more left afterwards than architectural shine?'),
    L('Kellnerin', 'Wenn Sie die alten Hafenreste mitdenken und nicht nur die neuen Spiegelungen. Kontrast ist hier Absicht.', 'If you also think of the old harbour remnants and not only the new reflections. Contrast is intentional here.'),
    L('Besucherin', 'Dann gehe ich bewusst ohne Shoppingliste an den Rhein.', 'Then I will deliberately go to the Rhine without a shopping list.'),
    L('Kellnerin', 'Nehmen Sie nur die Jacke mit. Der Wind schreibt die bessere Liste.', 'Just take the jacket. The wind writes the better list.')
  ], [V('die Aufführung', 'performance'), V('abseits', 'away from'), V('der Schluck', 'sip'), V('die Haltung', 'posture / attitude'), V('die Spiegelung', 'reflection')])
});

add('hanover', {
  C1: C('Herrenhäuser Gärten bei wechselhaftem Wetter', 'Herrenhausen Gardens in changeable weather', [
    L('Touristin', 'Die Herrenhäuser Gärten – bei dem Wolkenwechsel noch sinnvoll, oder werden wir nur nass?', 'Herrenhausen Gardens – still sensible with these changing clouds, or will we only get wet?'),
    L('Mitarbeiter', 'Nehmen Sie Schirm und gehen Sie abschnittsweise. Bei Schauern ins Café oder Gewächshaus ausweichen.', 'Take an umbrella and go section by section. In showers duck into the café or greenhouse.'),
    L('Touristin', 'Maschsee danach mit Kind – zu weit zum Laufen?', 'Maschsee afterwards with a child – too far to walk?'),
    L('Mitarbeiter', 'Mit Bahn oder Bus besser. Zu Fuß nur, wenn die Beine noch mitmachen.', 'Better by train or bus. On foot only if the legs still cooperate.'),
    L('Touristin', 'Roter Faden auf dem Boden – folgen wir dem blind?', 'Red thread on the ground – do we follow it blindly?'),
    L('Mitarbeiter', 'Als Orientierung ja, als Zwang nein. Überspringen Sie Stationen, wenn das Kind müde ist.', 'As orientation yes, as compulsion no. Skip stations if the child is tired.'),
    L('Touristin', 'Lüttje Lage habe ich gelesen – zwei Gläser zugleich?', 'I read about Lüttje Lage – two glasses at once?'),
    L('Mitarbeiter', 'Ja, Bier und Korn. Übungssache; Anfänger stürzen leicht. Kleiner Schluck reicht zur Erklärung.', 'Yes, beer and schnapps. A matter of practice; beginners spill easily. A small sip is enough for the explanation.')
  ], [V('wechselhaft', 'changeable'), V('abschnittsweise', 'section by section'), V('ausweichen', 'to duck into / avoid'), V('mitmachen', 'to cooperate'), V('stürzen', 'to spill / tip over')]),
  C2: C('Hannover jenseits von Umsteigen und Messe', 'Hanover beyond changing trains and trade fair', [
    L('Reisender', 'Viele kennen Hannover nur vom Bahnhofwechsel. Was entgegnet man, ohne beleidigt zu wirken?', 'Many know Hanover only from changing trains. What do you reply without seeming offended?'),
    L('Passantin', 'Dass Umsteigen kein Charakterurteil ist. Wer aussteigt, findet Gärten, Maschsee und eine Altstadt ohne Dauerposieren.', 'That changing trains is not a character judgment. Anyone who gets off finds gardens, Maschsee and an old town without constant posing.'),
    L('Reisender', 'Neues Rathaus mit Kuppelaufzug – Touristenfalle oder fairer Überblick?', 'New Town Hall with dome lift – tourist trap or fair overview?'),
    L('Passantin', 'Fairer Überblick, wenn das Wetter mitspielt. Bei Nebel sparen Sie das Geld und gehen in die Herrenhäuser.', 'Fair overview if the weather cooperates. In fog save the money and go to Herrenhausen.'),
    L('Reisender', 'Grünkohl mit Bregenwurst – nur Winter?', 'Kale with bregenwurst – only winter?'),
    L('Passantin', 'Klassisch ja. Außerhalb der Saison wirken erzwungene Kohlgerichte oft traurig.', 'Classically yes. Out of season, forced kale dishes often seem sad.'),
    L('Reisender', 'Dann Gärten heute und Bahnhof morgen ohne schlechtes Gewissen.', 'Then gardens today and the station tomorrow with a clear conscience.'),
    L('Passantin', 'Genau. Hannover verdient Aussteigen, nicht nur Durchreichen des Gepäcks.', 'Exactly. Hanover deserves getting off, not only handing luggage through.')
  ], [V('das Charakterurteil', 'character judgment'), V('mitspielen', 'to cooperate'), V('erzwungen', 'forced'), V('das schlechte Gewissen', 'guilty conscience'), V('durchreichen', 'to hand through')])
});

add('potsdam', {
  C1: C('Sanssouci-Andrang und Cecilienhof als Ausweich', 'Sanssouci crowds and Cecilienhof as alternative', [
    L('Besucherin', 'Sanssouci ist voll. Können wir Cecilienhof zuerst machen und den Park später, wenn es leerer wird?', 'Sanssouci is full. Can we do Cecilienhof first and the park later when it gets emptier?'),
    L('Parkwächterin', 'Ja. Cecilienhof ist überschaubarer. Sanssouci-Terrassen gegen Abend oft angenehmer.', 'Yes. Cecilienhof is more manageable. Sanssouci terraces are often nicer toward evening.'),
    L('Besucherin', 'Neues Palais noch am selben Tag – Übermut?', 'New Palace still on the same day – overambitious?'),
    L('Parkwächterin', 'Mit gutem Schuhwerk und Pause vielleicht. Sonst von außen und Fotos, innen morgen.', 'With good footwear and a break maybe. Otherwise from outside and photos; inside tomorrow.'),
    L('Besucherin', 'Holländisches Viertel zum Kaffee – touristisch überlaufen?', 'Dutch Quarter for coffee – overrun by tourists?'),
    L('Parkwächterin', 'Mittags ja. Früh oder später nachmittag besser. Die Fassaden bleiben gleich.', 'At midday yes. Early or later afternoon better. The façades stay the same.'),
    L('Besucherin', 'Kind im Buggy: welche Wege im Park sind am glattesten?', 'Child in a buggy: which paths in the park are the smoothest?'),
    L('Parkwächterin', 'Die Hauptachsen. Seitenwege werden sandig und anstrengend für die Räder.', 'The main axes. Side paths get sandy and hard on the wheels.')
  ], [V('der Andrang', 'crowds / rush'), V('überschaubar', 'manageable'), V('der Übermut', 'overambition / high spirits'), V('überlaufen', 'overrun'), V('die Hauptachse', 'main axis')]),
  C2: C('Potsdam nicht im Galopp durch den Park', 'Potsdam not through the park at a gallop', [
    L('Tourist', 'Ich habe Sanssouci in einer Stunde „gemacht“. Jetzt ärgere ich mich über mich selbst.', 'I “did” Sanssouci in an hour. Now I am angry at myself.'),
    L('Parkwächterin', 'Zu Recht. Der Park bestraft Eile mit Erinnerungslücken. Gehen Sie nochmals hinein und setzen sich irgendwo hin, ohne fotografieren zu müssen.', 'Rightly so. The park punishes haste with memory gaps. Go in again and sit down somewhere without having to take photos.'),
    L('Tourist', 'Cecilienhof war ruhiger und hat mich mehr beschäftigt als erwartet.', 'Cecilienhof was quieter and occupied me more than expected.'),
    L('Parkwächterin', 'Weil Geschichte dort nicht nur ornamental ist. Lassen Sie beides nebeneinander stehen: Rokoko und Konferenz.', 'Because history there is not only ornamental. Let both stand side by side: rococo and conference.'),
    L('Tourist', 'Spargel aus Beelitz – lohnt ein Umweg nur zum Essen?', 'Asparagus from Beelitz – is a detour only to eat worth it?'),
    L('Parkwächterin', 'In der Saison ja. Außerhalb essen Sie Gurken aus dem Spreewald und ärgern sich nicht über holzige Stangen.', 'In season yes. Out of season eat pickles from the Spreewald and do not get angry about woody spears.'),
    L('Tourist', 'Dann heute sitzen, morgen Palais – ohne Stoppuhr.', 'Then sit today, palace tomorrow – without a stopwatch.'),
    L('Parkwächterin', 'Das ist die königlichste Entscheidung, die Sie treffen können.', 'That is the most royal decision you can make.')
  ], [V('bestrafen', 'to punish'), V('die Erinnerungslücke', 'memory gap'), V('ornamental', 'ornamental'), V('holzige', 'woody'), V('die Stoppuhr', 'stopwatch')])
});

add('mainz', {
  C1: C('Spundekäs, Fastnacht und Domplatz', 'Spundekäs, carnival and cathedral square', [
    L('Gast', 'Einen Spundekäs und ein Glas Wein bitte. Fastnacht hier – ist das nur Februar, oder spürt man das Jahr über?', 'A spundekäs and a glass of wine please. Carnival here – is that only February, or do you feel it all year?'),
    L('Kellnerin', 'Höhepunkt im Februar, aber Narren und Rot-Weiß-Blau tauchen früher auf. Außerhalb der Tage ist Mainz ruhiger und klarer.', 'Peak in February, but fools and red-white-blue appear earlier. Outside those days Mainz is quieter and clearer.'),
    L('Gast', 'Gutenberg-Museum mit Teenager ohne Buchinteresse?', 'Gutenberg Museum with a teenager with no interest in books?'),
    L('Kellnerin', 'Kurz und mit Druckvorführung, wenn möglich. Sonst Dom und Augustinerstraße zum Bummeln.', 'Briefly and with a printing demonstration if possible. Otherwise cathedral and Augustinerstraße for strolling.'),
    L('Gast', 'Handkäs statt Spundekäs – noch strenger?', 'Hand cheese instead of spundekäs – even stronger?'),
    L('Kellnerin', 'Anders streng. Spundekäs ist cremig-würzig; Handkäs ist direkter. Beginnen Sie cremig.', 'Strict differently. Spundekäs is creamy-spicy; hand cheese is more direct. Start creamy.'),
    L('Gast', 'Rheinhessen-Wein zum Mitnehmen – trockenen Riesling?', 'Rheinhessen wine to take away – dry Riesling?'),
    L('Kellnerin', 'Ja, lokal und trocken. Süße Mitbringsel schmecken oft nach Flughafen.', 'Yes, local and dry. Sweet takeaways often taste of the airport.')
  ], [V('der Höhepunkt', 'peak'), V('der Narr', 'fool (carnival)'), V('die Druckvorführung', 'printing demonstration'), V('bummeln', 'to stroll'), V('cremig', 'creamy')]),
  C2: C('Mainz zwischen Letter, Dom und Becher', 'Mainz between letter, cathedral and cup', [
    L('Besucher', 'Gutenberg macht Mainz berühmt. Spüren Einheimische den Druck, immer Druckgeschichte erzählen zu müssen?', 'Gutenberg makes Mainz famous. Do locals feel pressure always having to tell printing history?'),
    L('Winzerin', 'Manchmal. Deshalb wechseln wir gern zu Wein, Dom und Fastnacht – ohne die Letter zu verleugnen.', 'Sometimes. That is why we gladly switch to wine, cathedral and carnival – without denying the letter.'),
    L('Besucher', 'Augustinerstraße war laut und voll. Gibt es eine Stunde, in der sie atmet?', 'Augustinerstraße was loud and full. Is there an hour when it breathes?'),
    L('Winzerin', 'Vormittag. Abends ist sie Bühne. Beides okay, wenn Sie es erwarten.', 'Morning. In the evening it is a stage. Both okay if you expect it.'),
    L('Besucher', 'Ich habe Spundekäs geliebt und Handkäs gefürchtet. Ist das feige?', 'I loved spundekäs and feared hand cheese. Is that cowardly?'),
    L('Winzerin', 'Nein, das ist Dosierung. Mut ohne Gaumenfreude ist nur Theater.', 'No, that is dosage. Courage without palate pleasure is only theatre.'),
    L('Besucher', 'Dann Dom in Ruhe und ein zweites Glas ohne Pflichtprogramm.', 'Then cathedral in peace and a second glass without a required programme.'),
    L('Winzerin', 'So bleibt Mainz im Kopf – nicht nur im Souvenirbeutel.', 'That is how Mainz stays in your head – not only in the souvenir bag.')
  ], [V('verleugnen', 'to deny'), V('die Bühne', 'stage'), V('feige', 'cowardly'), V('die Dosierung', 'dosage'), V('die Gaumenfreude', 'palate pleasure')])
});

add('saarbruecken', {
  C1: C('Völklinger Hütte planen und Dibbelabbes testen', 'Planning Völklingen Ironworks and trying dibbelabbes', [
    L('Gast', 'Wie früh müssen wir zur Völklinger Hütte, um ohne Menschenmassen zu laufen?', 'How early do we need to get to the Völklingen Ironworks to walk without crowds?'),
    L('Kellner', 'Zur Öffnung. Mittags werden Führungsgruppen dichter. Gute Schuhe sind wichtiger als frühes Instagram.', 'At opening. At midday tour groups get denser. Good shoes matter more than early Instagram.'),
    L('Gast', 'Dibbelabbes – Kartoffelpuffer-ähnlich?', 'Dibbelabbes – similar to potato pancakes?'),
    L('Kellner', 'Verwandt, aber oft als Pfanne gedacht, herzhafter und mit Speckvariante. Probieren schlägt Vergleichen.', 'Related, but often conceived as a pan dish, heartier and with a bacon variant. Trying beats comparing.'),
    L('Gast', 'Ludwigskirche noch am selben Tag nach der Hütte?', 'Ludwigskirche still on the same day after the Ironworks?'),
    L('Kellner', 'Nur wenn die Beine mitmachen. Sonst Schloss und Alt-Saarbrücken kurz, Kirche morgen.', 'Only if the legs cooperate. Otherwise castle and Alt-Saarbrücken briefly, church tomorrow.'),
    L('Gast', 'Lyonnaiser als leichtere Alternative?', 'Lyonnaiser as a lighter alternative?'),
    L('Kellner', 'Leichter als Schwenker, ja. Immer noch deftiger Salat – teilen ist erlaubt.', 'Lighter than schwenker, yes. Still a hearty salad – sharing is allowed.')
  ], [V('die Menschenmasse', 'crowd'), V('dicht', 'dense'), V('herzhaft', 'hearty'), V('verwandt', 'related'), V('mitmachen', 'to cooperate')]),
  C2: C('Saarbrücken mit Grenzgeschmack', 'Saarbrücken with a border taste', [
    L('Besucherin', 'Französische Einflüsse auf der Karte – Marketing oder echter Alltag?', 'French influences on the menu – marketing or real everyday life?'),
    L('Ladenbesitzerin', 'Alltag. Grenze heißt hier mitkochen, nicht nur mitfotografieren.', 'Everyday life. Border here means cooking along, not only photographing along.'),
    L('Besucherin', 'Nach der Hütte war ich müde und beeindruckt zugleich. Brauche ich noch mehr Industrie?', 'After the Ironworks I was tired and impressed at once. Do I need even more industry?'),
    L('Ladenbesitzerin', 'Nein. Jetzt Stadt und Fluss. Industrie ohne Pause wird zur Kulisse aus Rost.', 'No. Now town and river. Industry without a break becomes a backdrop of rust.'),
    L('Besucherin', 'Gefillde kenne ich nicht. Risiko?', 'I do not know gefillde. Risk?'),
    L('Ladenbesitzerin', 'Kartoffelteigtaschen mit Füllung – überschaubares Risiko, hoher Trostfaktor.', 'Potato dough pockets with filling – manageable risk, high comfort factor.'),
    L('Besucherin', 'Dann Gefillde und ein Abend ohne weiteres Denkmal.', 'Then gefillde and an evening without another monument.'),
    L('Ladenbesitzerin', 'Perfekt. Denkmäler wirken besser, wenn der Magen nicht mitdiskutiert.', 'Perfect. Monuments work better when the stomach is not arguing along.')
  ], [V('der Einfluss', 'influence'), V('mitkochen', 'to cook along'), V('zugleich', 'at once'), V('der Trostfaktor', 'comfort factor'), V('mitdiskutieren', 'to argue along')])
});
add('magdeburg', {
  C1: C('Dom oder Grüne Zitadelle – Farbenstreit', 'Cathedral or Green Citadel – colour argument', [
    L('Tourist', 'Mein Partner will nur den Dom, ich die Grüne Zitadelle. Wir haben drei Stunden.', 'My partner only wants the cathedral; I want the Green Citadel. We have three hours.'),
    L('Passantin', 'Beides geht, wenn Sie nicht in jeder Ecke verweilen. Dom zuerst für Kühle und Höhe, danach Farbe zum Ausgleich.', 'Both work if you do not linger in every corner. Cathedral first for coolness and height, then colour for balance.'),
    L('Tourist', 'Jahrtausendturm im Elbauenpark – noch dazu?', 'Millennium Tower in Elbauenpark – that as well?'),
    L('Passantin', 'Nur mit Extrafahrt. Heute eher weglassen, sonst hetzen Sie nur.', 'Only with an extra trip. Better leave it out today, otherwise you will only rush.'),
    L('Tourist', 'Baumkuchen als Mitbringsel – hier frisch?', 'Baumkuchen as a gift – fresh here?'),
    L('Passantin', 'In guten Cafés ja. Nicht die härteste Packung vom Bahnhof nehmen.', 'In good cafés yes. Do not take the hardest pack from the station.'),
    L('Tourist', 'Bötel mit Lehm und Stroh – das klingt nach Baustelle. Was ist das?', 'Bötel with clay and straw – that sounds like a building site. What is it?'),
    L('Passantin', 'Kasseler mit Kartoffelpüree und Sauerkraut – der Name ist lokal, der Teller vertraut. Probieren lohnt.', 'Smoked pork loin with mashed potato and sauerkraut – the name is local, the plate familiar. Trying is worth it.')
  ], [V('verweilen', 'to linger'), V('der Ausgleich', 'balance'), V('weglassen', 'to leave out'), V('das Mitbringsel', 'gift to take'), V('vertraut', 'familiar')]),
  C2: C('Magdeburg zwischen Gotik und Buntheit', 'Magdeburg between Gothic and colourfulness', [
    L('Besucherin', 'Der Dom ist streng. Die Grüne Zitadelle ist verspielt. Wirkt die Stadt dadurch uneinig?', 'The cathedral is austere. The Green Citadel is playful. Does the city seem divided because of that?'),
    L('Kellner', 'Eher ehrlich. Magdeburg zeigt Bruch und Neuanfang nebeneinander – ohne alles glattzubügeln.', 'Rather honest. Magdeburg shows rupture and new beginning side by side – without ironing everything smooth.'),
    L('Besucherin', 'Magdeburger Reiter – kurz ansehen oder Kontextmuseum nötig?', 'Magdeburg Rider – quick look or is a context museum needed?'),
    L('Kellner', 'Kurz ansehen reicht für den ersten Besuch. Kontext können Sie nachlesen, wenn das Interesse bleibt.', 'A quick look is enough for the first visit. You can read up on context if interest remains.'),
    L('Besucherin', 'Ich neige dazu, bunte Architektur zu unterschätzen und Steine zu überschätzen.', 'I tend to underestimate colourful architecture and overestimate stone.'),
    L('Kellner', 'Dann lassen Sie sich von der Zitadelle korrigieren. Farbe kann ernst sein.', 'Then let the Citadel correct you. Colour can be serious.'),
    L('Besucherin', 'Und danach Bötel, ohne den Namen zu übersetzen zu versuchen.', 'And afterwards bötel, without trying to translate the name.'),
    L('Kellner', 'Beste Strategie. Manche Gerichte erklärt der Löffel besser als das Wörterbuch.', 'Best strategy. Some dishes the spoon explains better than the dictionary.')
  ], [V('verspielt', 'playful'), V('uneinig', 'divided / in disagreement'), V('glattbügeln', 'to iron smooth'), V('nachlesen', 'to read up'), V('korrigieren', 'to correct')])
});

add('kiel', {
  C1: C('Kiellinie bei Wind und Kieler-Woche-Timing', 'Kiellinie in the wind and Kiel Week timing', [
    L('Reisende', 'Ist die Kiellinie heute bei dem Wind noch angenehm, oder nur für Regenjacken-Fans?', 'Is the Kiellinie still pleasant today in this wind, or only for rain-jacket fans?'),
    L('Passant', 'Mit fester Jacke ja. Ohne wird es ein Kampf gegen die Kapuze. Kurze Abschnitte einplanen.', 'With a sturdy jacket yes. Without it becomes a fight against the hood. Plan short sections.'),
    L('Reisende', 'Kieler Woche – lohnt eine Reise extra, oder ist die Stadt ohne Festival besser?', 'Kiel Week – worth a special trip, or is the city better without the festival?'),
    L('Passant', 'Extra nur wenn Sie Gedränge mögen. Ohne Woche sehen Sie Hafen und Alltag klarer.', 'Special trip only if you like crowds. Without the week you see harbour and everyday life more clearly.'),
    L('Reisende', 'Laboe Marine-Ehrenmal mit Bus – wie lange einplanen?', 'Laboe Naval Memorial by bus – how long to plan?'),
    L('Passant', 'Hin und zurück plus Ausstellung: eher Halbtag als Kurztrip.', 'There and back plus exhibition: more half a day than a short trip.'),
    L('Reisende', 'Kieler Sprotten zum Mitnehmen – riechen die im Gepäck?', 'Kiel sprats to take away – do they smell in the luggage?'),
    L('Passant', 'Ja. Dicht verpacken oder gleich essen. Fischbrötchen ist die unkompliziertere Variante.', 'Yes. Pack tightly or eat right away. Fish roll is the less complicated variant.')
  ], [V('angenehm', 'pleasant'), V('die Kapuze', 'hood'), V('das Gedränge', 'crowds'), V('der Halbtag', 'half day'), V('dicht', 'tightly')]),
  C2: C('Kiel als Arbeitsküste, nicht nur Postkarte', 'Kiel as a working coast, not only a postcard', [
    L('Besucher', 'Viele Fotos zeigen Segel und Sonne. Heute sehe ich Fähren und Grautöne. Ist das die ehrlichere Version?', 'Many photos show sails and sun. Today I see ferries and shades of grey. Is that the more honest version?'),
    L('Mitarbeiterin', 'Oft ja. Kiel ist Hafenstadt mit Terminen, nicht nur Kulisse für Regatten.', 'Often yes. Kiel is a harbour city with appointments, not only a backdrop for regattas.'),
    L('Besucher', 'Rote Grütze nach Sprotten – lokal üblich oder Speisekartenfantasie?', 'Red berry pudding after sprats – locally usual or menu fantasy?'),
    L('Mitarbeiterin', 'Beides kommt vor. Frisch und nacheinander ist besser als alles auf einem Touristenteller.', 'Both occur. Fresh and one after the other is better than everything on one tourist plate.'),
    L('Besucher', 'Ich wollte Holstenstraße bummeln, aber der Wind drängt zum Wasser zurück.', 'I wanted to stroll Holstenstraße, but the wind pushes me back to the water.'),
    L('Mitarbeiterin', 'Dann folgen Sie dem Wind. Einkaufen kann warten; die Förde nicht immer.', 'Then follow the wind. Shopping can wait; the firth cannot always.'),
    L('Besucher', 'Förde – ich lerne das Wort erst.', 'Firth – I am only learning the word now.'),
    L('Mitarbeiterin', 'Gut. Wer Förde sagt statt nur „Meer“, ist schon einen Satz näher an Kiel.', 'Good. Anyone who says firth instead of only “sea” is already one sentence closer to Kiel.')
  ], [V('der Grauton', 'shade of grey'), V('die Regatta', 'regatta'), V('üblich', 'usual'), V('drängen', 'to push / urge'), V('die Förde', 'firth / fjord-like inlet')])
});

add('erfurt', {
  C1: C('Krämerbrücke mit Kind und Domplatz-Pause', 'Krämerbrücke with a child and Domplatz break', [
    L('Vater', 'Auf der Krämerbrücke wird es eng mit dem Kinderwagen. Wann ist weniger los?', 'On the Krämerbrücke it gets tight with the pram. When is it less busy?'),
    L('Ladenbesitzerin', 'Früh am Morgen oder gegen Abend. Mittags lieber Domplatz zum Toben und danach kurz über die Brücke.', 'Early morning or toward evening. At midday rather Domplatz for running around and then briefly across the bridge.'),
    L('Vater', 'Zitadelle Petersberg – zu viel Steigung für heute?', 'Petersberg Citadel – too much incline for today?'),
    L('Ladenbesitzerin', 'Mit müdem Kind ja. Aussicht lohnt, aber nur mit Restenergie und Snack.', 'With a tired child yes. The view is worth it, but only with leftover energy and a snack.'),
    L('Vater', 'Thüringer Rostbratwurst jetzt oder nach dem Dom?', 'Thuringian roasted bratwurst now or after the cathedral?'),
    L('Ladenbesitzerin', 'Jetzt, solange der Rost heiß ist. Im Dom riechen Senf und Rauch sonst die ganze Andacht.', 'Now while the grill is hot. Otherwise mustard and smoke will scent the whole devotion in the cathedral.'),
    L('Vater', 'Klöße am Abend – zu schwer nach dem Laufen?', 'Dumplings in the evening – too heavy after walking?'),
    L('Ladenbesitzerin', 'Eine Portion teilen. Zu zweit voll essen endet oft in früher Nacht.', 'Share one portion. Eating a full one each often ends in an early night.')
  ], [V('eng', 'tight / narrow'), V('toben', 'to run around / romp'), V('die Restenergie', 'leftover energy'), V('die Andacht', 'devotion / quiet service'), V('zu zweit', 'as a pair')]),
  C2: C('Erfurt: wohnen über dem Fluss, nicht nur fotografieren', 'Erfurt: living over the river, not only photographing', [
    L('Besucherin', 'Die Krämerbrücke ist schön – und voller Objektive. Wie behält man Respekt vor den Leuten, die dort wohnen?', 'The Krämerbrücke is beautiful – and full of lenses. How do you keep respect for the people who live there?'),
    L('Passant', 'Nicht in Fenster leuchten, keine Türen als Kulisse benutzen, und kaufen statt nur zoomen.', 'Do not shine lights into windows, do not use doors as a backdrop, and buy instead of only zooming.'),
    L('Besucherin', 'Dom und Severi zusammen wirken mächtig. Braucht man eine Führung?', 'Cathedral and Severi together look powerful. Do you need a guided tour?'),
    L('Passant', 'Für Architekturdetails ja. Für den ersten Eindruck reichen Platz, Stufen und Zeit zum Hinsetzen.', 'For architectural details yes. For the first impression square, steps and time to sit are enough.'),
    L('Besucherin', 'Ich habe Bratwurst gegessen und mich gefragt, ob das zu vorhersehbar war.', 'I ate bratwurst and wondered whether that was too predictable.'),
    L('Passant', 'Vorhersehbar und trotzdem richtig, wenn sie vom Rost kommt. Abwechslung kann morgen Klöße heißen.', 'Predictable and still right if it comes from the grill. Variety can be called dumplings tomorrow.'),
    L('Besucherin', 'Dann heute Brücke mit Rücksicht und Domplatz ohne Checkliste.', 'Then today bridge with consideration and Domplatz without a checklist.'),
    L('Passant', 'So bleibt Erfurt Stadt und wird nicht nur Motiv.', 'That way Erfurt stays a city and does not become only a motif.')
  ], [V('das Objektiv', 'lens'), V('leuchten', 'to shine a light'), V('mächtig', 'powerful'), V('vorhersehbar', 'predictable'), V('die Rücksicht', 'consideration')])
});

add('schwerin', {
  C1: C('Schlossführung oder Garten – Zeitdruck am See', 'Castle tour or garden – time pressure by the lake', [
    L('Touristin', 'Wir haben neunzig Minuten. Schloss innen oder Schlossgarten und See – was zuerst?', 'We have ninety minutes. Castle inside or castle garden and lake – what first?'),
    L('Mitarbeiter', 'Bei Sonne Garten und Pfaffenteich. Bei Regen innen. Beides in neunzig Minuten wird flach.', 'In sun garden and Pfaffenteich. In rain inside. Both in ninety minutes becomes shallow.'),
    L('Touristin', 'Schweriner Dom noch dazwischen?', 'Schwerin Cathedral in between as well?'),
    L('Mitarbeiter', 'Nur von außen kurz. Der Turm braucht extra Zeit und gute Beine.', 'Only briefly from outside. The tower needs extra time and good legs.'),
    L('Touristin', 'Zum Mittag Fischbrötchen am Wasser – trotz Wind?', 'For lunch a fish roll by the water – despite the wind?'),
    L('Mitarbeiter', 'Mit Jacke ja. Sonst Rippenbraten drinnen, wenn Sie Wärme wollen.', 'With a jacket yes. Otherwise rib roast indoors if you want warmth.'),
    L('Touristin', 'Also: Garten jetzt, Schlossfoto, Domfassade, essen – Innenräume streichen wir.', 'So: garden now, castle photo, cathedral façade, eat – we will drop the interiors.'),
    L('Mitarbeiter', 'Guter Schnitt. Das Schloss sieht vom Garten aus ohnehin überzeugend aus.', 'Good cut. The castle looks convincing from the garden anyway.')
  ], [V('flach', 'shallow / flat'), V('extra', 'extra'), V('trotz', 'despite'), V('streichen', 'to drop / cut'), V('überzeugend', 'convincing')]),
  C2: C('Schwerin: Märchenschloss und Arbeitsalltag am Wasser', 'Schwerin: fairy-tale castle and everyday work by the water', [
    L('Gast', 'Das Schloss sieht aus wie aus einem Bilderbuch. Wann kippt der Eindruck ins Klischee?', 'The castle looks like something from a picture book. When does the impression tip into cliché?'),
    L('Kellnerin', 'Wenn Sie nur Gold und Türmchen sammeln und den See als Hintergrund ignorieren. Schwerin arbeitet am Wasser, nicht nur posiert.', 'When you only collect gold and little towers and ignore the lake as background. Schwerin works on the water, not only poses.'),
    L('Gast', 'Mecklenburger Rippenbraten nach dem Spaziergang – zu deftig?', 'Mecklenburg rib roast after the walk – too hearty?'),
    L('Kellnerin', 'Nach Wind und Weg oft genau richtig. Teilen ist trotzdem keine Schande.', 'After wind and path often exactly right. Sharing is still no shame.'),
    L('Gast', 'Ich habe wenig Zeit und Angst, nur das Schloss abzuhaken.', 'I have little time and am afraid of only ticking off the castle.'),
    L('Kellnerin', 'Dann lassen Sie bewusst zehn Minuten am Pfaffenteich ohne Foto. Das rettet den Besuch vor einer reinen Liste zum Abhaken.', 'Then deliberately leave ten minutes at the Pfaffenteich without a photo. That saves the visit from a pure list to tick off.'),
    L('Gast', 'Zehn Minuten ohne Auftrag. Das versuche ich.', 'Ten minutes without a brief. I will try that.'),
    L('Kellnerin', 'Und essen Sie den Fisch, bevor er kalt wird – Märchen warten, Frittierfett nicht.', 'And eat the fish before it gets cold – fairy tales wait; frying fat does not.')
  ], [V('das Bilderbuch', 'picture book'), V('kippen', 'to tip'), V('die Schande', 'shame'), V('abhaken', 'to tick off'), V('das Frittierfett', 'frying fat')])
});

// ===================== APPLY + VALIDATE =====================

const STATE_IDS = [
  'DE-BW','DE-BY','DE-BE','DE-BB','DE-HB','DE-HH','DE-HE','DE-MV',
  'DE-NI','DE-NW','DE-RP','DE-SL','DE-ST','DE-SN','DE-SH','DE-TH'
];
const CITY_IDS = [
  'berlin','hamburg','munich','cologne','frankfurt','dresden','leipzig',
  'stuttgart','bremen','nuremberg','duesseldorf','hanover','potsdam','mainz',
  'saarbruecken','magdeburg','kiel','erfurt','schwerin'
];

function main() {
  const missing = [...STATE_IDS, ...CITY_IDS].filter(id => !PACKS[id]);
  if (missing.length) throw new Error('missing packs: ' + missing.join(','));
  if (Object.keys(PACKS).length !== 35) throw new Error('expected 35 packs, got ' + Object.keys(PACKS).length);

  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(DATA_PATH, 'utf8'), ctx);
  const DATA = ctx.window.GG_DATA;

  // Snapshot A1 before change
  const a1Before = {};
  for (const id of STATE_IDS) a1Before['S:'+id] = JSON.stringify(DATA.states[id].conversations.A1);
  for (const id of CITY_IDS) a1Before['C:'+id] = JSON.stringify(DATA.cities[id].conversations.A1);

  for (const id of STATE_IDS) {
    DATA.states[id].conversations.C1 = PACKS[id].C1;
    DATA.states[id].conversations.C2 = PACKS[id].C2;
  }
  for (const id of CITY_IDS) {
    DATA.cities[id].conversations.C1 = PACKS[id].C1;
    DATA.cities[id].conversations.C2 = PACKS[id].C2;
  }

  const header = `/* Germany Guide – content data (states & cities).
   All sights and dishes are well-known, established associations.
   Dialogues are original German written for this site (levels A1–C2). */
(function () {
  'use strict';

`;
  const footer = `
  window.GG_DATA = { states: STATES, cities: CITIES };
})();
`;
  const body =
    '  var STATES = ' + JSON.stringify(DATA.states, null, 2).replace(/\n/g, '\n  ') + ';\n\n' +
    '  var CITIES = ' + JSON.stringify(DATA.cities, null, 2).replace(/\n/g, '\n  ') + ';\n';
  fs.writeFileSync(DATA_PATH, header + body + footer);

  // Re-load and validate
  const ctx2 = { window: {} };
  vm.createContext(ctx2);
  vm.runInContext(fs.readFileSync(DATA_PATH, 'utf8'), ctx2);
  const D = ctx2.window.GG_DATA;

  let places = 0;
  const levelCounts = {A1:0,A2:0,B1:0,B2:0,C1:0,C2:0};
  const linesByLevel = {C1:[], C2:[]};
  let review = '';
  const awkward = [];

  function checkPlace(type, id, obj) {
    places++;
    const conv = obj.conversations;
    for (const lvl of Object.keys(levelCounts)) {
      if (!conv[lvl]) throw new Error(id + ' missing ' + lvl);
      levelCounts[lvl]++;
      const c = conv[lvl];
      if (!c.title || !c.titleEn || !Array.isArray(c.lines) || !Array.isArray(c.vocab)) {
        throw new Error(id + ' ' + lvl + ' shape');
      }
      for (const line of c.lines) {
        if (!line.who || !line.de || !line.en) throw new Error(id + ' ' + lvl + ' line incomplete');
      }
    }
    // A1 unchanged
    const key = (type === 'state' ? 'S:' : 'C:') + id;
    if (JSON.stringify(conv.A1) !== a1Before[key]) throw new Error('A1 changed for ' + id);

    for (const lvl of ['C1','C2']) {
      const c = conv[lvl];
      review += `\n========== ${type.toUpperCase()} ${id} ${obj.name} ==========\n`;
      review += `[${lvl}] ${c.title} / ${c.titleEn}\n`;
      for (const line of c.lines) {
        review += `  ${line.who}: ${line.de}\n      EN: ${line.en}\n`;
        linesByLevel[lvl].push({ id, de: line.de });
        // crude awkward flags
        if (/Kulisse heraus|Sternenfilter|Schaukelpferd|Postkartenwein/.test(line.de)) {
          awkward.push(id + ' ' + lvl + ': ' + line.de);
        }
        if (/\bHamburgers\b/.test(line.en)) awkward.push(id + ' ' + lvl + ' EN hamburgers: ' + line.en);
      }
      review += '  VOCAB: ' + c.vocab.map(v => v.de + ' = ' + v.en).join('; ') + '\n';
    }
  }

  for (const id of STATE_IDS) checkPlace('state', id, D.states[id]);
  for (const id of CITY_IDS) checkPlace('city', id, D.cities[id]);

  if (places !== 35) throw new Error('places ' + places);
  for (const lvl of Object.keys(levelCounts)) {
    if (levelCounts[lvl] !== 35) throw new Error(lvl + ' count ' + levelCounts[lvl]);
  }

  function findDupes(level) {
    const map = new Map();
    for (const {id, de} of linesByLevel[level]) {
      const words = de.trim().split(/\s+/);
      if (words.length < 8) continue;
      const norm = de.trim();
      if (!map.has(norm)) map.set(norm, []);
      map.get(norm).push(id);
    }
    const dupes = [];
    for (const [de, ids] of map) {
      const uniq = [...new Set(ids)];
      if (uniq.length > 1) dupes.push({ de, ids: uniq });
    }
    return dupes;
  }

  const dupC1 = findDupes('C1');
  const dupC2 = findDupes('C2');

  function countPhrase(level, re) {
    let n = 0;
    const hitIds = new Set();
    for (const {id, de} of linesByLevel[level]) {
      if (re.test(de)) hitIds.add(id);
    }
    return hitIds.size;
  }

  const c1Streichen = countPhrase('C1', /Was streichen Sie/);
  const c1Viele = countPhrase('C1', /Viele (Gäste )?kommen nur wegen/);
  const c1KulisseQ = countPhrase('C1', /Wird .+ zur Kulisse/);
  const c2Bleibt = countPhrase('C2', /Was bleibt von/);
  const c2DannHeute = countPhrase('C2', /Dann heute/);
  const c2AufToast = countPhrase('C2', /^Auf .+!|Auf .+!$|\bAuf [A-ZÄÖÜ][^.]{0,40}!/);

  fs.writeFileSync(REVIEW_PATH, review);

  const report = {
    places,
    levelCounts,
    dupC1: dupC1.length,
    dupC2: dupC2.length,
    dupC1Samples: dupC1.slice(0,5),
    dupC2Samples: dupC2.slice(0,5),
    c1Streichen,
    c1Viele,
    c1KulisseQ,
    c2Bleibt,
    c2DannHeute,
    c2AufToast,
    awkward,
    reviewPath: REVIEW_PATH,
    packs: Object.keys(PACKS).length
  };
  console.log(JSON.stringify(report, null, 2));
  if (dupC1.length || dupC2.length) {
    console.error('DUPLICATE LINES FOUND');
    process.exitCode = 2;
  }
  if (c1Streichen > 3 || c2Bleibt > 3) {
    console.error('SKELETON PHRASE LIMIT EXCEEDED');
    process.exitCode = 3;
  }
}

main();
