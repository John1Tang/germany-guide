#!/usr/bin/env node
'use strict';
const fs = require('fs');
const vm = require('vm');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('/workspace/germany-guide/js/data.js', 'utf8'), ctx);
const DATA = ctx.window.GG_DATA;

const L = (who, de, en) => ({ who, de, en });
const V = (de, en) => ({ de, en });
const C = (title, titleEn, lines, vocab) => ({ title, titleEn, lines, vocab });

/** All unique A2–C2 packs keyed by place id */
const PACKS = {};

function add(id, pack) { PACKS[id] = pack; }

// ========== BERLIN (keep individuality, fix C1 grammar) ==========
add('berlin', {
  A2: C('Fahrkarten und Museumsinsel', 'Tickets and Museum Island', [
    L('Touristin', 'Entschuldigung, wo bekomme ich Tickets für die Museumsinsel?', 'Excuse me, where can I get tickets for Museum Island?'),
    L('Berliner', 'Am besten online oder an der Kasse vor dem Museum.', 'Best online or at the ticket desk in front of the museum.'),
    L('Touristin', 'Sind die Museen heute lange geöffnet?', 'Are the museums open late today?'),
    L('Berliner', 'Die meisten bis 18 Uhr, manche bis 20 Uhr.', 'Most until 6 p.m., some until 8 p.m.'),
    L('Touristin', 'Und danach gibt es in der Nähe Currywurst?', 'And after that is there currywurst nearby?'),
    L('Berliner', 'Ja, Richtung Alexanderplatz finden Sie viele Imbisse.', 'Yes, toward Alexanderplatz you will find many snack stands.'),
    L('Touristin', 'Perfekt, danke!', 'Perfect, thanks!')
  ], [V('das Ticket', 'ticket'), V('die Kasse', 'ticket desk'), V('geöffnet', 'open'), V('in der Nähe', 'nearby'), V('der Imbiss', 'snack stand'), V('Richtung …', 'toward …')]),
  B1: C('Ein Tag zwischen Tor und Spree', 'A day between the Gate and the Spree', [
    L('Touristin', 'Wir wollen das Brandenburger Tor sehen und später zur East Side Gallery. Ist das an einem Tag realistisch?', 'We want to see the Brandenburg Gate and later the East Side Gallery. Is that realistic in one day?'),
    L('Berliner', 'Ja, wenn Sie die U-Bahn nutzen. Zwischen den Orten liegen ein paar Stationen.', 'Yes, if you use the U-Bahn. There are a few stops between the places.'),
    L('Touristin', 'Sollten wir vorher den Reichstag buchen?', 'Should we book the Reichstag beforehand?'),
    L('Berliner', 'Unbedingt. Ohne Anmeldung kommen Sie nicht in die Kuppel.', 'Absolutely. Without registration you will not get into the dome.'),
    L('Touristin', 'Zum Mittagessen dachten wir an Buletten. Wo schmecken die am besten?', 'For lunch we were thinking of Buletten. Where do they taste best?'),
    L('Berliner', 'In kleinen Kneipen in Mitte oder Prenzlauer Berg, nicht direkt am Tor.', 'In small pubs in Mitte or Prenzlauer Berg, not right at the Gate.'),
    L('Touristin', 'Gut, dann buchen wir jetzt und essen später etwas ruhiger.', 'Good, then we will book now and eat somewhere quieter later.'),
    L('Berliner', 'So halten es viele Berliner auch.', 'That is what many Berliners do too.')
  ], [V('realistisch', 'realistic'), V('die U-Bahn nutzen', 'to use the subway'), V('unbedingt', 'absolutely'), V('die Kneipe', 'pub'), V('etwas ruhiger', 'somewhere quieter'), V('So halten es …', 'That is how … do it')]),
  B2: C('Berlin jenseits der Postkarte', 'Berlin beyond the postcard', [
    L('Touristin', 'Jeder kennt das Brandenburger Tor. Was würden Sie darüber hinaus für einen zweiten Besuch vorschlagen?', 'Everyone knows the Brandenburg Gate. What would you suggest beyond that for a second visit?'),
    L('Berliner', 'Die Museumsinsel in Ruhe, oder die East Side Gallery am frühen Morgen, bevor die Reisegruppen kommen.', 'Museum Island at a leisurely pace, or the East Side Gallery early in the morning before the tour groups arrive.'),
    L('Touristin', 'Ist der Fernsehturm die Zeit und den Preis wert, wenn man die Stadt schon vom Reichstag gesehen hat?', 'Is the TV Tower worth the time and price if you have already seen the city from the Reichstag?'),
    L('Berliner', 'Nur bedingt. Die Aussicht ist breiter, aber die Warteschlange kann länger sein als der Gewinn.', 'Only to a limited extent. The view is wider, but the queue can be longer than the payoff.'),
    L('Touristin', 'Angenommen, es regnet: Wohin würden Sie ausweichen?', 'Suppose it rains: where would you go instead?'),
    L('Berliner', 'In eines der Museen oder in ein Café in Mitte. Berlin funktioniert auch bei Regen erstaunlich gut.', 'Into one of the museums or a café in Mitte. Berlin works surprisingly well in the rain too.'),
    L('Touristin', 'Kulinarisch suchen wir etwas typisch Berlinerisches, aber nicht die touristische Currywurst-Falle.', 'Culinarily we are looking for something typically Berlin, but not the tourist currywurst trap.'),
    L('Berliner', 'Dann eher Buletten oder eine solide Kantine. Die besten Portionen stehen selten direkt an der Sehenswürdigkeit.', 'Then rather Buletten or a solid canteen. The best portions rarely stand right next to the sight.'),
    L('Touristin', 'Das klingt nach einem Plan mit Reserve und Charakter.', 'That sounds like a plan with a backup and some character.')
  ], [V('darüber hinaus', 'beyond that'), V('in Ruhe', 'at a leisurely pace'), V('nur bedingt', 'only to a limited extent'), V('die Warteschlange', 'the queue'), V('ausweichen', 'to go instead'), V('die Falle', 'trap'), V('solide', 'solid / reliable')]),
  C1: C('Was Berlin erzählt – und was nicht', 'What Berlin tells – and what it does not', [
    L('Touristin', 'Berlin verkauft sich oft als Stadt der großen Symbole. Bleibt da noch Raum für das Unauffällige?', 'Berlin often sells itself as a city of grand symbols. Is there still room for the inconspicuous?'),
    L('Berliner', 'Mehr als man denkt. Hinter dem Brandenburger Tor und dem Reichstag liegen Kieze, in denen der Alltag leiser, aber ehrlicher spricht.', 'More than you think. Behind the Brandenburg Gate and the Reichstag lie neighbourhoods where everyday life speaks more quietly, but more honestly.'),
    L('Touristin', 'Viele Gäste wollen Museumsinsel, East Side Gallery und Fernsehturm abhaken. Was geht dabei verloren?', 'Many guests want to tick off Museum Island, the East Side Gallery and the TV Tower. What is lost in the process?'),
    L('Berliner', 'Das Tempo. Wer hetzt, sieht Fassaden. Wer bleibt, merkt, dass Wiedervereinigung und Gegenwart hier nicht nur auf Tafeln stehen.', 'The pace. Anyone who rushes sees façades. Anyone who stays notices that reunification and the present are not only on plaques here.'),
    L('Touristin', 'Würden Sie Currywurst noch als ernsthafte Empfehlung aussprechen, oder ist dieses Ritual erschöpft?', 'Would you still seriously recommend currywurst, or is that ritual exhausted?'),
    L('Berliner', 'Als Einstieg ja, als alleinige Definition von Berlin nein. Buletten und unspektakuläre Imbisse erzählen oft mehr.', 'As an introduction yes, as the sole definition of Berlin no. Buletten and unspectacular snack bars often tell more.'),
    L('Touristin', 'Wenn Sie einen Nachmittag ohne feste Liste gestalten: wohin lassen Sie sich treiben?', 'If you shape an afternoon without a fixed list: where do you let yourself drift?'),
    L('Berliner', 'Entlang der Spree, dann ein Museum ohne Fotopflicht, später irgendwo etwas Warmes teilen. Genau das hält Berlin aus der bloßen Kulisse heraus.', 'Along the Spree, then a museum without a photo obligation, later share something warm somewhere. Exactly that keeps Berlin from being only a backdrop.')
  ], [V('sich verkaufen als', 'to sell oneself as'), V('unauffällig', 'inconspicuous'), V('der Kiez', 'neighbourhood (Berlin)'), V('abhaken', 'to tick off'), V('hetzen', 'to rush'), V('erschöpft', 'exhausted'), V('sich treiben lassen', 'to let oneself drift')]),
  C2: C('Berlin lesen lernen', 'Learning to read Berlin', [
    L('Touristin', 'Man landet in Berlin und meint, die Stadt in fünf Motiven zu besitzen – Tor, Kuppel, Mauerrest, Turm, Currywurst.', 'You land in Berlin and think you own the city in five motifs – gate, dome, wall remnant, tower, currywurst.'),
    L('Berliner', 'Und merkt bald, dass Besitz die falsche Metapher ist. Berlin lässt sich eher abtasten: Schicht für Schicht, Widerspruch für Widerspruch.', 'And soon notices that possession is the wrong metaphor. Berlin is more something you feel out: layer by layer, contradiction by contradiction.'),
    L('Touristin', 'Die East Side Gallery etwa – Kunst oder Gedenkort, Souvenirwand oder ernsthafter Kommentar?', 'The East Side Gallery, for example – art or memorial, souvenir wall or serious commentary?'),
    L('Berliner', 'Alles zugleich, und genau darin liegt die Spannung. Wer nur das Selfie sucht, glättet eine Geschichte, die absichtlich sperrig bleibt.', 'All at once, and that is exactly where the tension lies. Anyone who only wants the selfie smooths a story that deliberately stays awkward.'),
    L('Touristin', 'Gibt es eine Tageszeit, in der die Stadt ihre Pose ablegt?', 'Is there a time of day when the city drops its pose?'),
    L('Berliner', 'Sehr früh am Pariser Platz, oder spät in einem Kiez, wo niemand mehr erklärt, sondern nur noch lebt.', 'Very early on Pariser Platz, or late in a neighbourhood where nobody is explaining anymore, only living.'),
    L('Touristin', 'Und das Essen? Bleibt die Currywurst ein Klischee mit Kultstatus oder eine ehrliche Hungerlösung?', 'And the food? Does currywurst remain a cliché with cult status or an honest answer to hunger?'),
    L('Berliner', 'Beides. Die kluge Reise lässt das Klischee zu – und sucht danach die unaufgeregte Bulette um die Ecke.', 'Both. The smart journey allows the cliché – and afterwards looks for the unfussy Bulette around the corner.'),
    L('Touristin', 'Dann streiche ich heute zwei Punkte von der Liste und setze einen Spaziergang darauf.', 'Then today I will cross two items off the list and put a walk on it.')
  ], [V('abtasten', 'to feel out / probe'), V('der Widerspruch', 'contradiction'), V('zugleich', 'at the same time'), V('sperrig', 'awkward / unwieldy'), V('die Pose ablegen', 'to drop the pose'), V('der Kultstatus', 'cult status'), V('zulassen', 'to allow')])
});

module.exports = { PACKS, L, V, C, add, DATA };
console.log('base berlin ok', Object.keys(PACKS).length);
