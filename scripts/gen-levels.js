#!/usr/bin/env node
'use strict';
const fs = require('fs');
const vm = require('vm');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('/workspace/germany-guide/js/data.js', 'utf8'), ctx);
const DATA = ctx.window.GG_DATA;

function S(name, en) { return { name: name || 'die Stadt', en: en || 'the city' }; }
function pick(arr, i) { return arr && arr.length ? arr[i % arr.length] : null; }

function conv(title, titleEn, lines, vocab) {
  return { title, titleEn, lines, vocab };
}
function L(who, de, en) { return { who, de, en }; }
function V(de, en) { return { de, en }; }

function speakersFor(place, a1) {
  const who = (a1 && a1.lines) ? [...new Set(a1.lines.map(l => l.who))] : [];
  let a = who[0] || 'Touristin';
  let b = who[1] || 'Passant';
  // Prefer role pairs that fit dialogue
  return { a, b };
}

function placeBits(p) {
  const sight0 = pick(p.sights, 0) || S('die Altstadt', 'the old town');
  const sight1 = pick(p.sights, 1) || sight0;
  const sight2 = pick(p.sights, 2) || sight1;
  const food0 = pick(p.food, 0) || S('eine Spezialität', 'a local speciality');
  const food1 = pick(p.food, 1) || food0;
  const name = p.name;
  const nameEn = p.nameEn || p.name;
  return { sight0, sight1, sight2, food0, food1, name, nameEn };
}

/** Build higher-level dialogues for one place. A1 is kept as-is elsewhere. */
function buildLevels(meta, a1) {
  const { a, b } = speakersFor(meta, a1);
  const x = placeBits(meta);
  const n = x.name;
  const nEn = x.nameEn;
  const s0 = x.sight0.name, s0e = x.sight0.en;
  const s1 = x.sight1.name, s1e = x.sight1.en;
  const s2 = x.sight2.name, s2e = x.sight2.en;
  const f0 = x.food0.name, f0e = x.food0.en;
  const f1 = x.food1.name, f1e = x.food1.en;

  const A2 = conv(
    `Noch Fragen zu ${n}`,
    `More questions about ${nEn}`,
    [
      L(a, `Guten Tag! Wir waren gerade bei ${s0}. War das interessant?`, `Hello! We were just at ${s0e}. Was that interesting?`),
      L(b, `Ja, sehr! Viele Leute machen dort Fotos.`, `Yes, very! A lot of people take photos there.`),
      L(a, `Können Sie uns noch ${s1} empfehlen?`, `Can you also recommend ${s1e} to us?`),
      L(b, `Natürlich. Gehen Sie am Nachmittag hin, dann ist es ruhiger.`, `Of course. Go in the afternoon, then it is quieter.`),
      L(a, `Und zum Essen? Gibt es hier ${f0}?`, `And for food? Is there ${f0e} here?`),
      L(b, `Ja, gleich um die Ecke. Die Portionen sind groß.`, `Yes, just around the corner. The portions are large.`),
      L(a, `Super, danke für den Tipp!`, `Great, thanks for the tip!`)
    ],
    [
      V('empfehlen', 'to recommend'),
      V('interessant', 'interesting'),
      V('am Nachmittag', 'in the afternoon'),
      V('ruhiger', 'quieter'),
      V('um die Ecke', 'around the corner'),
      V('die Portion', 'portion'),
      V('der Tipp', 'tip')
    ]
  );

  const B1 = conv(
    `Einen halben Tag in ${n} planen`,
    `Planning half a day in ${nEn}`,
    [
      L(a, `Wir haben nur einen halben Tag in ${n}. Was sollten wir zuerst ansehen?`, `We only have half a day in ${nEn}. What should we see first?`),
      L(b, `Ich würde mit ${s0} beginnen, weil es zentral liegt und man von dort gut weiterkommt.`, `I would start with ${s0e}, because it is central and from there it is easy to continue.`),
      L(a, `Haben wir danach genug Zeit für ${s1}?`, `Will we have enough time afterwards for ${s1e}?`),
      L(b, `Ja, wenn Sie nicht zu lange bleiben. Viele Gäste kombinieren beides an einem Vormittag.`, `Yes, if you do not stay too long. Many guests combine both in one morning.`),
      L(a, `Wir möchten auch etwas Typisches essen. Ist ${f0} eine gute Wahl?`, `We also want to eat something typical. Is ${f0e} a good choice?`),
      L(b, `Auf jeden Fall. Danach können Sie noch einen Kaffee trinken und ${f1} probieren.`, `Definitely. After that you can have a coffee and try ${f1e}.`),
      L(a, `Klingt gut. Wir starten also bei ${s0} und schauen dann, wie viel Zeit bleibt.`, `Sounds good. So we will start at ${s0e} and then see how much time is left.`),
      L(b, `Genau so würde ich es machen. Viel Spaß!`, `That is exactly how I would do it. Have fun!`)
    ],
    [
      V('planen', 'to plan'),
      V('zuerst', 'first'),
      V('zentral liegen', 'to be centrally located'),
      V('genug Zeit haben', 'to have enough time'),
      V('kombinieren', 'to combine'),
      V('auf jeden Fall', 'definitely'),
      V('probieren', 'to try'),
      V('Viel Spaß!', 'Have fun!')
    ]
  );

  const B2 = conv(
    `Zwischen ${s0} und ${s1} abwägen`,
    `Weighing ${s0e} against ${s1e}`,
    [
      L(a, `Ich bin hin- und hergerissen: Sollen wir eher ${s0} oder ${s1} ausführlicher besuchen?`, `I am torn: should we visit ${s0e} or ${s1e} in more detail?`),
      L(b, `Das hängt davon ab, was Sie suchen. ${s0} wirkt oft spektakulärer auf Fotos, während ${s1} ruhiger und persönlicher wirkt.`, `That depends on what you are looking for. ${s0e} often looks more spectacular in photos, while ${s1e} feels quieter and more personal.`),
      L(a, `Wenn das Wetter mitspielt, wären wir gerne länger draußen. Gibt es da einen Unterschied?`, `If the weather cooperates, we would like to stay outdoors longer. Is there a difference there?`),
      L(b, `Ja. Bei ${s1} sind Sie mehr unter freiem Himmel. Bei schlechtem Wetter wäre ${s0} die sicherere Wahl.`, `Yes. At ${s1e} you are more out in the open. In bad weather ${s0e} would be the safer choice.`),
      L(a, `Angenommen, wir entscheiden uns für ${s0}: Könnten wir später noch ${s2} kurz ansehen?`, `Assuming we choose ${s0e}: could we still briefly see ${s2e} later?`),
      L(b, `Das wäre machbar, sofern Sie pünktlich starten und nicht jede Ausstellung lesen.`, `That would be doable, provided you start on time and do not read every exhibit.`),
      L(a, `Zum Abschluss würden wir gerne ${f0} essen – am besten dort, wo die Einheimischen hingehen.`, `To finish we would like to eat ${f0e} – preferably where the locals go.`),
      L(b, `Dann fragen Sie nach einer kleinen Gaststätte in der Nähe. Die großen Plätze sind oft teurer und touristischer.`, `Then ask for a small inn nearby. The big squares are often more expensive and more touristy.`),
      L(a, `Danke, das hilft mir bei der Entscheidung.`, `Thanks, that helps me decide.`)
    ],
    [
      V('hin- und hergerissen sein', 'to be torn / undecided'),
      V('ausführlicher', 'in more detail'),
      V('davon abhängen', 'to depend on that'),
      V('unter freiem Himmel', 'outdoors / in the open air'),
      V('angenommen', 'assuming / suppose'),
      V('sofern', 'provided that'),
      V('die Einheimischen', 'the locals'),
      V('touristischer', 'more touristy')
    ]
  );

  const C1 = conv(
    `Ein ehrlicher Eindruck von ${n}`,
    `An honest impression of ${nEn}`,
    [
      L(a, `Ehrlich gesagt wirkt ${n} auf den ersten Blick überwältigend. Was würden Sie jemandem raten, der nur zwei Tage hat?`, `Frankly, ${nEn} feels overwhelming at first glance. What would you advise someone who only has two days?`),
      L(b, `Nicht alles abhaken wollen. Konzentrieren Sie sich auf zwei, drei Orte – etwa ${s0} und ${s1} – und lassen Sie dazwischen Zeit zum Durchatmen.`, `Do not try to tick everything off. Focus on two or three places – for example ${s0e} and ${s1e} – and leave time to breathe in between.`),
      L(a, `Viele Reiseführer loben ${s2} in den höchsten Tönen. Halten Sie das für übertrieben?`, `Many guidebooks praise ${s2e} to the skies. Do you think that is overstated?`),
      L(b, `Es kommt darauf an. Architektonisch ist es beeindruckend, aber an Wochenenden kann der Andrang die Atmosphäre verwässern.`, `It depends. Architecturally it is impressive, but on weekends the crowds can dilute the atmosphere.`),
      L(a, `Gibt es eine lokale Spezialität, die oft unterschätzt wird – jenseits von ${f0}?`, `Is there a local speciality that is often underestimated – beyond ${f0e}?`),
      L(b, `${f1} zum Beispiel. Die kennt man außerhalb der Region weniger, obwohl sie zur Alltagsküche gehört.`, `${f1e}, for example. Outside the region fewer people know it, even though it belongs to everyday cooking.`),
      L(a, `Wenn Sie einen Nachmittag ohne starren Plan gestalten müssten, wohin würden Sie treiben lassen?`, `If you had to shape an afternoon without a rigid plan, where would you let yourself drift?`),
      L(b, `Richtung ${s1}, dann in ein Café und später irgendwo ${f0} teilen. Genau diese Mischung aus Sehenswürdigkeit und Alltäglichem macht ${n} für mich aus.`, `Toward ${s1e}, then into a café and later share ${f0e} somewhere. Exactly that mix of sightseeing and the everyday is what ${nEn} means to me.`)
    ],
    [
      V('überwältigend', 'overwhelming'),
      V('abhaken', 'to tick off (a checklist)'),
      V('in den höchsten Tönen loben', 'to praise highly'),
      V('der Andrang', 'the crowds / rush'),
      V('unterschätzt', 'underestimated'),
      V('die Alltagsküche', 'everyday cooking'),
      V('starren Plan', 'rigid plan'),
      V('sich treiben lassen', 'to drift / go with the flow')
    ]
  );

  const C2 = conv(
    `Zwischen Erwartung und Alltag in ${n}`,
    `Between expectation and everyday life in ${nEn}`,
    [
      L(a, `Man kommt nach ${n} mit einem Kopf voller Postkartenmotive – ${s0}, ${s1} – und merkt erst vor Ort, wie sehr der Alltag dazwischenfunkelt.`, `You arrive in ${nEn} with a head full of postcard motifs – ${s0e}, ${s1e} – and only notice on the spot how much everyday life sparkles in between.`),
      L(b, `Genau das reizt mich. Die großen Kulissen sind wichtig, aber erst der Weg zur Arbeit, der Geruch von ${f0} und ein kurzer Plausch an der Ecke machen den Ort greifbar.`, `That is exactly what appeals to me. The grand backdrops matter, but only the way to work, the smell of ${f0e} and a brief chat on the corner make the place tangible.`),
      L(a, `Würden Sie sagen, ${s2} wird manchmal zur Kulisse reduziert, obwohl dahinter eine eigene Geschichte steckt?`, `Would you say ${s2e} is sometimes reduced to a backdrop, even though there is a story of its own behind it?`),
      L(b, `Leider ja. Wer nur den Schnappschuss sucht, verpasst die leiseren Zwischentöne – und die erklären oft mehr als jede Hochglanzbroschüre.`, `Unfortunately yes. Anyone who only wants the snapshot misses the quieter undertones – and those often explain more than any glossy brochure.`),
      L(a, `Gibt es einen Moment am Tag, in dem ${n} für Sie am unverstelltesten wirkt?`, `Is there a moment in the day when ${nEn} feels most unvarnished to you?`),
      L(b, `Früh am Morgen, bevor die Reisegruppen da sind. Dann wirken selbst bekannte Plätze wie ${s0} beinahe vertraulich.`, `Early in the morning, before the tour groups are there. Then even well-known places like ${s0e} feel almost intimate.`),
      L(a, `Und kulinarisch: Bleibt ${f1} eine ehrliche Alltagsfreude oder ist es längst zum Mitbringsel verkommen?`, `And culinarily: does ${f1e} remain an honest everyday pleasure, or has it long since degenerated into a souvenir?`),
      L(b, `Beides existiert nebeneinander. Wer genau hinschaut, findet noch die unaufgeregte Variante – und die lohnt sich mehr als jede Inszenierung.`, `Both exist side by side. Anyone who looks closely still finds the unfussy version – and that is worth more than any staging.`),
      L(a, `Dann lasse ich heute die Liste kürzer und die Sinne offener.`, `Then today I will keep the list shorter and the senses more open.`)
    ],
    [
      V('dazwischenfunkeln', 'to sparkle / shine in between'),
      V('der Plausch', 'chat (informal)'),
      V('greifbar', 'tangible'),
      V('die Zwischentöne', 'undertones / subtle nuances'),
      V('unverstellt', 'unvarnished / unpretentious'),
      V('vertraulich', 'intimate / familiar'),
      V('verkommen zu', 'to degenerate into'),
      V('unaufgeregt', 'unfussy / calm'),
      V('die Inszenierung', 'staging / spectacle')
    ]
  );

  // Light place-specific title tweaks for variety
  if (/Biergarten|Brauhaus|Restaurant|Gast|Apfelwein|Weinprobe|Wurst|Markt|Bäckerei|Konditorei/i.test(a1.title)) {
    A2.title = `Noch etwas essen in ${n}`;
    A2.titleEn = `Something more to eat in ${nEn}`;
    B1.title = `Essen und Sehenswürdigkeiten in ${n} verbinden`;
    B1.titleEn = `Combining food and sights in ${nEn}`;
  } else if (/Museum|Kirche|Schloss|Dom|Tor|Park|Hafen|Strand|Heide|Brücke|Zitadelle|Schnoor|Römerberg/i.test(a1.title)) {
    A2.title = `Orientierung bei ${s0}`;
    A2.titleEn = `Getting oriented at ${s0e}`;
  }

  return { A2, B1, B2, C1, C2 };
}

// --- custom overrides for a few flagship places to raise variety ---
function berlinOverrides(bits, a, b) {
  const { sight0: s0, sight1: s1, sight2: s2, food0: f0, food1: f1, name: n, nameEn: nEn } = bits;
  return {
    A2: conv('Fahrkarten und Museumsinsel', 'Tickets and Museum Island', [
      L(a, 'Entschuldigung, wo bekomme ich Tickets für die Museumsinsel?', 'Excuse me, where can I get tickets for Museum Island?'),
      L(b, 'Am besten online oder an der Kasse vor dem Museum.', 'Best online or at the ticket desk in front of the museum.'),
      L(a, 'Sind die Museen heute lange geöffnet?', 'Are the museums open late today?'),
      L(b, 'Die meisten bis 18 Uhr, manche bis 20 Uhr.', 'Most until 6 p.m., some until 8 p.m.'),
      L(a, 'Und danach gibt es in der Nähe Currywurst?', 'And after that is there currywurst nearby?'),
      L(b, 'Ja, Richtung Alexanderplatz finden Sie viele Imbisse.', 'Yes, toward Alexanderplatz you will find many snack stands.'),
      L(a, 'Perfekt, danke!', 'Perfect, thanks!')
    ], [V('das Ticket', 'ticket'), V('die Kasse', 'ticket desk / checkout'), V('geöffnet', 'open'), V('in der Nähe', 'nearby'), V('der Imbiss', 'snack stand'), V('Richtung …', 'toward …')]),
    B1: conv('Ein Tag zwischen Tor und Spree', 'A day between the Gate and the Spree', [
      L(a, 'Wir wollen das Brandenburger Tor sehen und später zur East Side Gallery. Ist das an einem Tag realistisch?', 'We want to see the Brandenburg Gate and later the East Side Gallery. Is that realistic in one day?'),
      L(b, 'Ja, wenn Sie die U-Bahn nutzen. Zwischen den Orten liegen ein paar Stationen.', 'Yes, if you use the U-Bahn. There are a few stops between the places.'),
      L(a, 'Sollten wir vorher den Reichstag buchen?', 'Should we book the Reichstag beforehand?'),
      L(b, 'Unbedingt. Ohne Anmeldung kommen Sie nicht in die Kuppel.', 'Absolutely. Without registration you will not get into the dome.'),
      L(a, 'Zum Mittagessen dachten wir an Buletten. Wo schmecken die am besten?', 'For lunch we were thinking of Buletten. Where do they taste best?'),
      L(b, 'In kleinen Kneipen in Mitte oder Prenzlauer Berg, nicht direkt am Tor.', 'In small pubs in Mitte or Prenzlauer Berg, not right at the Gate.'),
      L(a, 'Gut, dann buchen wir jetzt und essen später etwas ruhiger.', 'Good, then we will book now and eat somewhere quieter later.'),
      L(b, 'So halten es viele Berliner auch.', 'That is what many Berliners do too.')
    ], [V('realistisch', 'realistic'), V('die U-Bahn nutzen', 'to use the subway'), V('unbedingt', 'absolutely'), V('die Kneipe', 'pub'), V('etwas ruhiger', 'somewhere quieter'), V('So halten es …', 'That is how … do it')]),
    B2: conv('Berlin jenseits der Postkarte', 'Berlin beyond the postcard', [
      L(a, 'Jeder kennt das Brandenburger Tor. Was würden Sie darüber hinaus für einen zweiten Besuch vorschlagen?', 'Everyone knows the Brandenburg Gate. What would you suggest beyond that for a second visit?'),
      L(b, 'Die Museumsinsel in Ruhe, oder die East Side Gallery am frühen Morgen, bevor die Reisegruppen kommen.', 'Museum Island at a leisurely pace, or the East Side Gallery early in the morning before the tour groups arrive.'),
      L(a, 'Ist der Fernsehturm die Zeit und den Preis wert, wenn man die Stadt schon vom Reichstag gesehen hat?', 'Is the TV Tower worth the time and price if you have already seen the city from the Reichstag?'),
      L(b, 'Nur bedingt. Die Aussicht ist breiter, aber die Warteschlange kann länger sein als der Gewinn.', 'Only to a limited extent. The view is wider, but the queue can be longer than the payoff.'),
      L(a, 'Angenommen, es regnet: Wohin würden Sie ausweichen?', 'Suppose it rains: where would you go instead?'),
      L(b, 'In eines der Museen oder in ein Café in Mitte. Berlin funktioniert auch bei Regen erstaunlich gut.', 'Into one of the museums or a café in Mitte. Berlin works surprisingly well in the rain too.'),
      L(a, 'Kulinarisch suchen wir etwas typisch Berlinerisches, aber nicht die touristische Currywurst-Falle.', 'Culinarily we are looking for something typically Berlin, but not the tourist currywurst trap.'),
      L(b, 'Dann eher Buletten oder eine solide Kantine. Die besten Portionen stehen selten direkt an der Sehenswürdigkeit.', 'Then rather Buletten or a solid canteen. The best portions rarely stand right next to the sight.'),
      L(a, 'Das klingt nach einem Plan mit Reserve und Charakter.', 'That sounds like a plan with a backup and some character.')
    ], [V('darüber hinaus', 'beyond that'), V('in Ruhe', 'at a leisurely pace'), V('nur bedingt', 'only to a limited extent'), V('die Warteschlange', 'the queue'), V('ausweichen', 'to go instead / divert'), V('die Falle', 'trap'), V('solide', 'solid / reliable')]),
    C1: conv('Was Berlin erzählt – und was nicht', 'What Berlin tells – and what it does not', [
      L(a, 'Berlin verkauft sich oft als Stadt der großen Symbole. Bleibt da noch Raum für das Unauffällige?', 'Berlin often sells itself as a city of grand symbols. Is there still room for the inconspicuous?'),
      L(b, 'Mehr als man denkt. Hinter dem Brandenburger Tor und dem Reichstag liegen Kieze, in denen der Alltag leiser, aber ehrlicher spricht.', 'More than you think. Behind the Brandenburg Gate and the Reichstag lie neighbourhoods where everyday life speaks more quietly, but more honestly.'),
      L(a, 'Viele Gäste abhaken Museumsinsel, East Side Gallery, Fernsehturm. Was geht dabei verloren?', 'Many guests tick off Museum Island, East Side Gallery, TV Tower. What is lost in the process?'),
      L(b, 'Das Tempo. Wer hetzt, sieht Fassaden. Wer bleibt, merkt, dass Wiedervereinigung und Gegenwart hier nicht nur auf Tafeln stehen.', 'The pace. Anyone who rushes sees façades. Anyone who stays notices that reunification and the present are not only on plaques here.'),
      L(a, 'Würden Sie Currywurst noch als ernsthafte Empfehlung aussprechen, oder ist das Ritual erschöpft?', 'Would you still seriously recommend currywurst, or is that ritual exhausted?'),
      L(b, 'Als Einstieg ja, als alleinige Definition von Berlin nein. Buletten und unspektakuläre Imbisse erzählen oft mehr.', 'As an introduction yes, as the sole definition of Berlin no. Buletten and unspectacular snack bars often tell more.'),
      L(a, 'Wenn Sie einen Nachmittag ohne feste Liste gestalten: wohin treiben Sie sich?', 'If you shape an afternoon without a checklist: where do you drift?'),
      L(b, 'Entlang der Spree, dann ein Museum ohne Fotopflicht, später irgendwo teilen, was warm und unaufgeregt ist. Genau das hält Berlin aus der Kulisse heraus.', 'Along the Spree, then a museum without a photo obligation, later share something warm and unfussy somewhere. Exactly that keeps Berlin from being only a backdrop.')
    ], [V('sich verkaufen als', 'to sell oneself as'), V('unauffällig', 'inconspicuous'), V('der Kiez', 'neighbourhood (Berlin)'), V('hetzen', 'to rush'), V('erschöpft', 'exhausted'), V('die Fotopflicht', 'obligation to take photos'), V('aus der Kulisse heraushalten', 'to keep from being only a backdrop')]),
    C2: conv('Berlin lesen lernen', 'Learning to read Berlin', [
      L(a, 'Man landet in Berlin und meint, die Stadt in fünf Motiven zu besitzen – Tor, Kuppel, Mauerrest, Turm, Currywurst.', 'You land in Berlin and think you own the city in five motifs – gate, dome, wall remnant, tower, currywurst.'),
      L(b, 'Und merkt bald, dass Besitz die falsche Metapher ist. Berlin lässt sich eher abtasten: Schicht für Schicht, Widerspruch für Widerspruch.', 'And soon notices that possession is the wrong metaphor. Berlin is more something you feel out: layer by layer, contradiction by contradiction.'),
      L(a, 'Die East Side Gallery etwa – Kunst oder Gedenkort, Souvenirwand oder ernsthafter Kommentar?', 'The East Side Gallery, for example – art or memorial, souvenir wall or serious commentary?'),
      L(b, 'Alles zugleich, und genau darin liegt die Spannung. Wer nur das Selfie sucht, glättet eine Geschichte, die absichtlich sperrig bleibt.', 'All at once, and that is exactly where the tension lies. Anyone who only wants the selfie smooths a story that deliberately stays awkward.'),
      L(a, 'Gibt es eine Tageszeit, in der die Stadt ihre Pose ablegt?', 'Is there a time of day when the city drops its pose?'),
      L(b, 'Sehr früh am Pariser Platz, oder spät in einem Kiez, wo niemand mehr erklärt, sondern nur noch lebt.', 'Very early on Pariser Platz, or late in a neighbourhood where nobody is explaining anymore, only living.'),
      L(a, 'Und das Essen? Bleibt die Currywurst ein Klischee mit Kultstatus oder eine ehrliche Hungerlösung?', 'And the food? Does currywurst remain a cliché with cult status or an honest answer to hunger?'),
      L(b, 'Beides. Die kluge Reise lässt das Klischee zu – und sucht danach die unaufgeregte Bulette um die Ecke.', 'Both. The smart journey allows the cliché – and afterwards looks for the unfussy Bulette around the corner.'),
      L(a, 'Dann streiche ich heute zwei Punkte von der Liste und setze einen Spaziergang darauf.', 'Then today I will cross two items off the list and put a walk on it.')
    ], [V('abtasten', 'to feel out / probe'), V('der Widerspruch', 'contradiction'), V('zugleich', 'at the same time'), V('sperrig', 'awkward / unwieldy'), V('die Pose ablegen', 'to drop the pose'), V('der Kultstatus', 'cult status'), V('zulassen', 'to allow / permit')])
  };
}

function bavariaOverrides(bits, a, b) {
  const { sight0: s0, sight1: s1, food0: f0, food1: f1, name: n, nameEn: nEn } = bits;
  return {
    A2: conv('Im Biergarten nachfragen', 'Asking in the beer garden', [
      L(a, 'Entschuldigung, ist der Biergarten noch geöffnet?', 'Excuse me, is the beer garden still open?'),
      L(b, 'Ja, bis spät am Abend. Setzen Sie sich ruhig.', 'Yes, until late in the evening. Please take a seat.'),
      L(a, 'Können wir Schweinshaxe und Brezn bestellen?', 'Can we order pork knuckle and a pretzel?'),
      L(b, 'Natürlich. Und zu trinken? Ein Maß Bier?', 'Of course. And to drink? A Maß of beer?'),
      L(a, 'Eine Maß und ein Radler, bitte.', 'One Maß and one shandy, please.'),
      L(b, 'Kommt sofort. Die Haxe braucht etwas länger.', 'Coming right away. The knuckle takes a little longer.'),
      L(a, 'Kein Problem, wir haben Zeit.', 'No problem, we have time.')
    ], [V('der Biergarten', 'beer garden'), V('die Schweinshaxe', 'pork knuckle'), V('die Brezn', 'pretzel (Bavarian)'), V('das Maß', 'liter mug of beer'), V('das Radler', 'beer-lemonade shandy'), V('etwas länger brauchen', 'to take a little longer')]),
    B1: conv('Schloss und Biergarten an einem Tag', 'Castle and beer garden in one day', [
      L(a, 'Wir möchten Neuschwanstein sehen und abends noch in einen Biergarten. Schaffen wir das?', 'We want to see Neuschwanstein and still go to a beer garden in the evening. Can we manage that?'),
      L(b, 'Ja, wenn Sie früh starten. Für das Schloss brauchen Sie oft ein Zeitfenster.', 'Yes, if you start early. For the castle you often need a time slot.'),
      L(a, 'Sollten wir die Zugspitze auf denselben Tag legen?', 'Should we put the Zugspitze on the same day?'),
      L(b, 'Besser nicht. Das wäre stressig. Lassen Sie die Berge für einen zweiten Tag.', 'Better not. That would be stressful. Leave the mountains for a second day.'),
      L(a, 'Zum Essen: Ist die Haxe sehr reichhaltig?', 'About food: is the knuckle very rich?'),
      L(b, 'Ja. Viele teilen sie oder nehmen vorher nur eine Brezn.', 'Yes. Many people share it or only have a pretzel beforehand.'),
      L(a, 'Gut, dann buchen wir das Schloss und halten den Abend locker.', 'Good, then we will book the castle and keep the evening relaxed.'),
      L(b, 'Genau so macht Bayern Spaß.', 'That is exactly how Bavaria is fun.')
    ], [V('schaffen', 'to manage / make it'), V('das Zeitfenster', 'time slot'), V('stressig', 'stressful'), V('reichhaltig', 'rich (food)'), V('teilen', 'to share'), V('locker halten', 'to keep relaxed')]),
    B2: conv('Märchenschloss oder Bergpanorama', 'Fairy-tale castle or mountain panorama', [
      L(a, 'Wir können nicht beides ausführlich machen: Neuschwanstein oder Zugspitze – wofür würden Sie sich entscheiden?', 'We cannot do both in depth: Neuschwanstein or Zugspitze – which would you choose?'),
      L(b, 'Wenn Sie Architektur und Geschichte suchen, das Schloss. Wenn Sie Weite und Luft wollen, den Berg.', 'If you want architecture and history, the castle. If you want expanse and air, the mountain.'),
      L(a, 'Bei wechselhaftem Wetter wäre das Schloss die sicherere Karte, oder?', 'In changeable weather the castle would be the safer bet, right?'),
      L(b, 'Richtig. Auf der Zugspitze verdirbt ein Wolkenmeer schnell die Sicht, während man das Schloss innen besichtigen kann.', 'Right. On the Zugspitze a sea of clouds quickly spoils the view, while the castle has a guided interior.'),
      L(a, 'Angenommen, wir wählen Neuschwanstein: Lohnt sich danach noch Rothenburg am selben Tag?', 'Assuming we choose Neuschwanstein: is Rothenburg still worth it the same day?'),
      L(b, 'Nur wenn Sie spät ankommen und die Altstadt bei Nacht mögen. Sonst wird es gehetzt.', 'Only if you arrive late and like the old town at night. Otherwise it becomes rushed.'),
      L(a, 'Zum Abschluss wollen wir Weißwurst und Brezn, aber bitte ohne Touristenfalle.', 'To finish we want Weisswurst and pretzel, but please without a tourist trap.'),
      L(b, 'Fragen Sie nach einem Wirtshaus abseits der Schlossstraße. Dort schmeckt es ehrlicher.', 'Ask for an inn off the castle road. It tastes more honest there.'),
      L(a, 'Danke – dann entscheiden wir uns für Tiefe statt Menge.', 'Thanks – then we will choose depth over quantity.')
    ], [V('ausführlich', 'in depth'), V('die Weite', 'expanse'), V('wechselhaft', 'changeable'), V('die sicherere Karte', 'the safer bet'), V('gehetzt', 'rushed'), V('abseits', 'off / away from'), V('Tiefe statt Menge', 'depth instead of quantity')]),
    C1: conv('Bayern zwischen Klischee und Landschaft', 'Bavaria between cliché and landscape', [
      L(a, 'Biergarten, Schloss, Brezn – Bayern kommt oft als fertiges Bild daher. Was fehlt in diesem Bild?', 'Beer garden, castle, pretzel – Bavaria often arrives as a finished picture. What is missing from that picture?'),
      L(b, 'Die Stille zwischen den Motiven. Wer nur Neuschwanstein abhakt, verpasst die Zugspitze bei klarem Licht und die Langsamkeit eines echten Biergartens.', 'The quiet between the motifs. Anyone who only ticks off Neuschwanstein misses the Zugspitze in clear light and the slowness of a real beer garden.'),
      L(a, 'Ist das Märchenschloss inzwischen eher Marke als Ort?', 'Has the fairy-tale castle become more of a brand than a place by now?'),
      L(b, 'Es ist beides. Die Fassade ist weltberühmt, aber die Führung erzählt immer noch von Ludwig II. und einem sehr eigenen Traum.', 'It is both. The façade is world-famous, but the tour still tells of Ludwig II and a very particular dream.'),
      L(a, 'Kulinarisch: Bleibt die Schweinshaxe Pflichtprogramm oder darf man sie respektvoll auslassen?', 'Culinarily: is pork knuckle mandatory, or may one respectfully skip it?'),
      L(b, 'Man darf. Weißwurst am Vormittag oder Käsespätzle können ehrlicher sein als eine überladene Haxe am Abend.', 'One may. Weisswurst in the morning or cheese spaetzle can be more honest than an overloaded knuckle in the evening.'),
      L(a, 'Wie gestalten Sie selbst einen Tag, ohne die To-do-Liste zu diktieren?', 'How do you yourself shape a day without letting the checklist dictate?'),
      L(b, 'Ein Ziel mit Substanz – Schloss oder Berg – und danach Zeit, in der nichts geplant ist außer Hunger und Gespräch.', 'One destination with substance – castle or mountain – and afterwards time in which nothing is planned except hunger and conversation.')
    ], [V('fertig daherkommen', 'to arrive ready-made'), V('abhaken', 'to tick off'), V('die Marke', 'brand'), V('das Pflichtprogramm', 'mandatory programme'), V('auslassen', 'to skip'), V('überladen', 'overloaded'), V('diktieren', 'to dictate')]),
    C2: conv('Bayern nicht nur besichtigen', 'Not only sightseeing Bavaria', [
      L(a, 'Man fährt nach Bayern und meint, das Programm sei bereits geschrieben: Schloss, Gipfel, Maß.', 'You go to Bavaria and think the programme is already written: castle, summit, Maß.'),
      L(b, 'Und genau deshalb lohnt sich der Mut zur Lücke. Wer eine Sehenswürdigkeit streicht, gewinnt oft den Ort zurück.', 'And that is exactly why the courage to leave a gap is worthwhile. Anyone who crosses off a sight often wins the place back.'),
      L(a, 'Neuschwanstein wirkt manchmal wie eine Bühne, auf der man selbst zur Figur wird. Stört Sie das?', 'Neuschwanstein sometimes feels like a stage on which you yourself become a figure. Does that bother you?'),
      L(b, 'Nur wenn man dabei stehen bleibt. Sobald man die Warteschlange hinter sich lässt und die Landschaft wieder wahrnimmt, wird aus der Bühne wieder ein Tal.', 'Only if you stop there. As soon as you leave the queue behind and notice the landscape again, the stage becomes a valley once more.'),
      L(a, 'Und der Biergarten – Ritual der Gemütlichkeit oder sorgfältig gepflegte Erwartung?', 'And the beer garden – ritual of cosiness or carefully maintained expectation?'),
      L(b, 'Beides, je nach Tisch. Unter der Kastanie mit einer Brezn kann es noch immer ungestellt sein; an der Hauptgasse wird es schnell zur Aufführung.', 'Both, depending on the table. Under the chestnut with a pretzel it can still be unforced; on the main lane it quickly becomes a performance.'),
      L(a, 'Was behalten Sie von einem gelungenen Tag in Bayern?', 'What do you keep from a successful day in Bavaria?'),
      L(b, 'Weniger das Foto vom Schloss als die Temperatur der Luft nach dem Abstieg – und den ersten Bissen, der nicht fürs Bild, sondern für den Hunger da war.', 'Less the photo of the castle than the temperature of the air after the descent – and the first bite that was there for hunger, not for the picture.'),
      L(a, 'Dann streiche ich heute die dritte Station und setze die Kastanie auf den Plan.', 'Then today I will cross off the third stop and put the chestnut tree on the plan.')
    ], [V('der Mut zur Lücke', 'the courage to leave a gap'), V('streichen', 'to cross off'), V('ungestellt', 'unforced / natural'), V('die Aufführung', 'performance'), V('gelungen', 'successful'), V('der Abstieg', 'the descent'), V('der Bissen', 'bite')]
    )
  };
}

function buildForPlace(meta, a1) {
  const sp = speakersFor(meta, a1);
  const bits = placeBits(meta);
  let extra = buildLevels(meta, a1);
  if (meta.id === 'berlin') extra = Object.assign(extra, berlinOverrides(bits, sp.a, sp.b));
  if (meta.id === 'DE-BY') extra = Object.assign(extra, bavariaOverrides(bits, sp.a, sp.b));
  return extra;
}

const places = [];
for (const [id, s] of Object.entries(DATA.states)) {
  places.push({
    kind: 'state', id,
    name: s.name, nameEn: s.nameEn,
    sights: s.sights, food: s.food,
    a1: s.conversation
  });
}
for (const [id, c] of Object.entries(DATA.cities)) {
  places.push({
    kind: 'city', id,
    name: c.name, nameEn: c.nameEn,
    sights: c.sights, food: c.food,
    a1: c.conversation
  });
}

const out = { states: {}, cities: {} };
for (const p of places) {
  const levels = buildForPlace(p, p.a1);
  const bucket = p.kind === 'state' ? out.states : out.cities;
  bucket[p.id] = levels;
}

fs.writeFileSync('/workspace/germany-guide/scripts/levels-a2-c2.json', JSON.stringify(out));
console.log('wrote levels', Object.keys(out.states).length, Object.keys(out.cities).length);
// sanity
const b = out.cities.berlin;
console.log('berlin A2', b.A2.title, b.A2.lines.length, b.A2.vocab.length);
console.log('berlin C2', b.C2.title, b.C2.lines[0].de.slice(0, 60));
const by = out.states['DE-BY'];
console.log('BY C1', by.C1.title, by.C1.lines.length);
