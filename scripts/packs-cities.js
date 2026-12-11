'use strict';
const { L, V, C } = (() => {
  const L = (who, de, en) => ({ who, de, en });
  const V = (de, en) => ({ de, en });
  const C = (title, titleEn, lines, vocab) => ({ title, titleEn, lines, vocab });
  return { L, V, C };
})();

const cities = {};

cities.hamburg = {
  A2: C('Fragen am Hafen', 'Questions at the harbour', [
    L('Tourist', 'Entschuldigung, fährt von hier eine Barkasse durch den Hafen?', 'Excuse me, does a launch boat leave from here through the harbour?'),
    L('Verkäuferin', 'Ja, die Anlegestelle ist hundert Meter weiter, gleich hinter dem Imbiss.', 'Yes, the pier is a hundred metres further, just behind the snack stand.'),
    L('Tourist', 'Kann ich dort auch Fischbrötchen kaufen?', 'Can I also buy a fish roll there?'),
    L('Verkäuferin', 'Klar. Bei uns frisch, mit Matjes oder Bismarckhering.', 'Sure. Fresh here, with matjes or Bismarck herring.'),
    L('Tourist', 'Eins mit Matjes, bitte. Und wo liegt die Speicherstadt?', 'One with matjes, please. And where is the Speicherstadt?'),
    L('Verkäuferin', 'Gleich um die Ecke, den roten Backsteinen nach.', 'Just around the corner, follow the red brick.'),
    L('Tourist', 'Danke, das hilft!', 'Thanks, that helps!')
  ], [V('die Barkasse', 'harbour launch boat'), V('die Anlegestelle', 'pier'), V('das Fischbrötchen', 'fish roll'), V('der Matjes', 'matjes herring'), V('die Speicherstadt', 'warehouse district'), V('die Backsteine', 'bricks')]),
  B1: C('Hafenrundfahrt und Wunderland', 'Harbour tour and Miniatur Wunderland', [
    L('Tourist', 'Wir haben den Nachmittag frei. Lohnt sich zuerst die Hafenrundfahrt oder das Miniatur Wunderland?', 'We have the afternoon free. Is the harbour tour or Miniatur Wunderland better first?'),
    L('Verkäuferin', 'Bei gutem Wetter erst die Rundfahrt – draußen sieht man mehr. Das Wunderland geht auch bei Regen.', 'In good weather the tour first – outdoors you see more. The Wunderland also works in the rain.'),
    L('Tourist', 'Brauchen wir für das Wunderland Zeitfenster?', 'Do we need a time slot for the Wunderland?'),
    L('Verkäuferin', 'Am Wochenende ja, besser online buchen. Unter der Woche oft spontan.', 'At the weekend yes, better book online. On weekdays often spontaneously.'),
    L('Tourist', 'Und zum Essen danach: eher Fischbrötchen oder etwas Warmes?', 'And to eat afterwards: rather a fish roll or something warm?'),
    L('Verkäuferin', 'Fischbrötchen direkt am Wasser. Wenn Sie sitzen wollen, gibt es Imbisse mit warmen Gerichten in der Nähe.', 'Fish rolls right by the water. If you want to sit, there are stands with warm dishes nearby.'),
    L('Tourist', 'Gut, dann Rundfahrt, danach Wunderland, zwischendurch Fisch.', 'Good, then harbour tour, then Wunderland, fish in between.'),
    L('Verkäuferin', 'Klingt nach einem klassischen Hamburg-Tag.', 'Sounds like a classic Hamburg day.')
  ], [V('sich lohnen', 'to be worth it'), V('das Zeitfenster', 'time slot'), V('spontan', 'spontaneously'), V('zwischendurch', 'in between'), V('klassisch', 'classic')]),
  B2: C('Zwischen Hafenkulisse und Miniaturwelt', 'Between harbour backdrop and miniature world', [
    L('Tourist', 'Die Elbphilharmonie von außen beeindruckt mich schon. Kann man ohne Ticket wenigstens die Plaza sehen?', 'The Elbphilharmonie already impresses me from outside. Can one at least see the plaza without a ticket?'),
    L('Verkäuferin', 'Ja, die Plaza ist tagsüber öffentlich. Für Konzertsäle brauchen Sie Karten.', 'Yes, the plaza is public during the day. For the concert halls you need tickets.'),
    L('Tourist', 'Falls der Wind zu stark für die Barkasse ist – was wäre Ihre Alternative?', 'If the wind is too strong for the launch – what would be your alternative?'),
    L('Verkäuferin', 'Dann Speicherstadt zu Fuß und später Miniatur Wunderland. Dort bleibt man trocken und sieht den Hafen als Modell.', 'Then Speicherstadt on foot and later Miniatur Wunderland. There you stay dry and see the harbour as a model.'),
    L('Tourist', 'Ist das Wunderland eher etwas für Kinder, oder kommen auch Erwachsene auf ihre Kosten?', 'Is the Wunderland more for children, or do adults get their money’s worth too?'),
    L('Verkäuferin', 'Erwachsene oft noch mehr – die Technik und die Details sind der eigentliche Reiz.', 'Adults often even more – the technology and the details are the real draw.'),
    L('Tourist', 'Zum Abschluss möchten wir keinen touristischen Fischimbiss. Gibt es etwas Bodenständigeres?', 'To finish we do not want a touristy fish stand. Is there something more down-to-earth?'),
    L('Verkäuferin', 'Abseits der Hauptpromenade, Richtung Landungsbrücken-Nebengassen. Dort essen auch Hamburger.', 'Off the main promenade, toward the side streets by the Landungsbrücken. Hamburgers eat there too.'),
    L('Tourist', 'Danke, dann planen wir wetterflexibel.', 'Thanks, then we will plan weather-flexibly.')
  ], [V('die Plaza', 'plaza (Elbphilharmonie viewing deck)'), V('auf seine Kosten kommen', 'to get one’s money’s worth'), V('der Reiz', 'the draw / appeal'), V('bodenständig', 'down-to-earth'), V('abseits', 'off / away from')]),
  C1: C('Hamburg jenseits der Landungsbrücken', 'Hamburg beyond the Landungsbrücken', [
    L('Tourist', 'Viele Gäste bleiben an den Landungsbrücken kleben. Was übersehen sie dabei?', 'Many guests stick to the Landungsbrücken. What do they miss?'),
    L('Verkäuferin', 'Die ruhigeren Speicherstadt-Seiten und, dass der Hafen nicht nur Kulisse, sondern Arbeitsort ist.', 'The quieter sides of the Speicherstadt, and that the harbour is not only a backdrop but a workplace.'),
    L('Tourist', 'Das Miniatur Wunderland wird überall gelobt. Halten Sie den Hype für gerechtfertigt?', 'Miniatur Wunderland is praised everywhere. Do you think the hype is justified?'),
    L('Verkäuferin', 'Als handwerkliche Leistung ja. Als „Muss man gesehen haben“-Pflicht eher nein – es ist spielerisch, nicht heilig.', 'As a craft achievement yes. As a must-see duty rather no – it is playful, not sacred.'),
    L('Tourist', 'Und die Elbphilharmonie: Architektur-Ikone oder teures Wahrzeichen mit durchschnittlichem Alltag drumherum?', 'And the Elbphilharmonie: architectural icon or expensive landmark with an average everyday life around it?'),
    L('Verkäuferin', 'Beides. Die Form ist radikal, aber der Wert zeigt sich erst, wenn man Plaza, Hafenlicht und die Stadt darunter zusammen denkt.', 'Both. The form is radical, but its value only shows when you think plaza, harbour light and the city below together.'),
    L('Tourist', 'Wenn Sie einen Nachmittag ohne Checkliste hätten – wohin gehen Sie?', 'If you had an afternoon without a checklist – where would you go?'),
    L('Verkäuferin', 'An die Elbe bei grauem Wetter, Fischbrötchen in der Hand, und später irgendwo Kaffee, wo niemand Souvenirs verkauft.', 'To the Elbe in grey weather, fish roll in hand, and later coffee somewhere where nobody sells souvenirs.')
  ], [V('kleben bleiben an', 'to stick to'), V('gerechtfertigt', 'justified'), V('spielerisch', 'playful'), V('die Ikone', 'icon'), V('radikal', 'radical')]),
  C2: C('Den Hafen nicht nur fotografieren', 'Not only photographing the harbour', [
    L('Tourist', 'Hamburg liefert dem Besucher sofort ein fertiges Bild: Kräne, Wasser, Elbphilharmonie.', 'Hamburg immediately hands the visitor a finished image: cranes, water, Elbphilharmonie.'),
    L('Verkäuferin', 'Und genau deshalb lohnt sich der zweite Blick: Wer nur das Bild nimmt, hört die Arbeit nicht und riecht den Tidewechsel nicht.', 'And that is why the second look is worthwhile: anyone who only takes the image does not hear the work and does not smell the turning tide.'),
    L('Tourist', 'Wird die Speicherstadt manchmal zur bloßen Filmkulisse reduziert?', 'Is the Speicherstadt sometimes reduced to a mere film set?'),
    L('Verkäuferin', 'Ja, besonders abends. Tagsüber merkt man noch die Proportionen der alten Lager – und dass Schönheit hier aus Nutzen kam.', 'Yes, especially in the evening. During the day you still notice the proportions of the old warehouses – and that beauty here came from use.'),
    L('Tourist', 'Was behalten Sie von einem gelungenen Tag am Wasser?', 'What do you keep from a good day by the water?'),
    L('Verkäuferin', 'Weniger das Selfie vor der Elphi als den Moment, in dem ein Containerschiff vorbeizieht und das Gespräch kurz stockt.', 'Less the selfie in front of the Elphi than the moment a container ship passes and the conversation briefly pauses.'),
    L('Tourist', 'Und kulinarisch: Bleibt das Fischbrötchen ehrlich, oder ist es längst Pose?', 'And culinarily: does the fish roll stay honest, or has it long been a pose?'),
    L('Verkäuferin', 'Es bleibt ehrlich, wenn Sie dem Geruch folgen und nicht dem Schild mit den meisten Sprachen.', 'It stays honest if you follow the smell and not the sign with the most languages.'),
    L('Tourist', 'Dann folge ich heute dem Geruch.', 'Then today I will follow the smell.')
  ], [V('der Tidewechsel', 'turning of the tide'), V('die Filmkulisse', 'film set'), V('aus Nutzen kommen', 'to come from usefulness'), V('stocken', 'to pause / falter'), V('die Pose', 'pose')])
};

cities.munich = {
  A2: C('Auf dem Viktualienmarkt einkaufen', 'Shopping at the Viktualienmarkt', [
    L('Kunde', 'Guten Tag! Haben Sie frische Brezn?', 'Hello! Do you have fresh pretzels?'),
    L('Verkäuferin', 'Ja, gerade aus dem Ofen. Groß oder klein?', 'Yes, just out of the oven. Large or small?'),
    L('Kunde', 'Eine große, bitte. Und wo bekomme ich Weißwurst?', 'One large one, please. And where can I get Weisswurst?'),
    L('Verkäuferin', 'Zwei Stände weiter, bei der Metzgerei mit dem blauen Schild.', 'Two stalls further, at the butcher with the blue sign.'),
    L('Kunde', 'Kann man die Weißwurst hier auch mit süßem Senf essen?', 'Can one also eat the Weisswurst here with sweet mustard?'),
    L('Verkäuferin', 'Natürlich, Senf liegt dort aus. Guten Appetit!', 'Of course, mustard is there. Enjoy your meal!'),
    L('Kunde', 'Danke schön!', 'Thank you!')
  ], [V('die Brezn', 'pretzel (Bavarian)'), V('aus dem Ofen', 'out of the oven'), V('die Metzgerei', 'butcher’s shop'), V('die Weißwurst', 'white sausage'), V('süßer Senf', 'sweet mustard'), V('ausliegen', 'to be laid out / available')]),
  B1: C('Markt, Kirche und Biergarten', 'Market, church and beer garden', [
    L('Kunde', 'Wir waren schon am Marienplatz. Empfehlen Sie danach die Frauenkirche oder lieber den Englischen Garten?', 'We have already been to Marienplatz. After that do you recommend the Frauenkirche or rather the English Garden?'),
    L('Verkäuferin', 'Wenn Sie noch Kraft haben: kurz in die Frauenkirche, dann in den Garten. Der Weg ist angenehm.', 'If you still have energy: briefly into the Frauenkirche, then into the garden. The walk is pleasant.'),
    L('Kunde', 'Ist der Biergarten am Chinesischen Turm heute voll?', 'Is the beer garden at the Chinese Tower full today?'),
    L('Verkäuferin', 'Am Nachmittag meist ja. Gehen Sie früher oder nehmen Sie eine Brezn mit und setzen sich auf die Wiese.', 'In the afternoon usually yes. Go earlier or take a pretzel with you and sit on the meadow.'),
    L('Kunde', 'Dürfen wir eigene Brezn in den Biergarten mitbringen?', 'May we bring our own pretzels into the beer garden?'),
    L('Verkäuferin', 'Im Englischen Garten ist das üblich. Essen vom Markt ist willkommen, Getränke kaufen Sie vor Ort.', 'In the English Garden that is usual. Food from the market is welcome; you buy drinks on site.'),
    L('Kunde', 'Prima. Dann noch eine Brezn für unterwegs.', 'Great. Then one more pretzel for the road.'),
    L('Verkäuferin', 'Gern. Schönen Tag in München!', 'Gladly. Have a nice day in Munich!')
  ], [V('die Kraft haben', 'to have energy'), V('angenehm', 'pleasant'), V('üblich', 'usual / customary'), V('vor Ort', 'on site'), V('für unterwegs', 'for the road')]),
  B2: C('München zwischen Marktlärm und Parkruhe', 'Munich between market noise and park calm', [
    L('Kunde', 'Der Viktualienmarkt ist lebendig, aber laut. Gibt es in der Nähe eine ruhigere Ecke zum Essen?', 'The Viktualienmarkt is lively but loud. Is there a quieter corner nearby to eat?'),
    L('Verkäuferin', 'Hinter dem Peterskircherl oder Richtung Gärtnerplatz wird es leiser. Oder Sie gehen gleich in den Englischen Garten.', 'Behind the Peterskirche or toward Gärtnerplatz it gets quieter. Or you go straight into the English Garden.'),
    L('Kunde', 'Lohnt sich die Frauenkirche noch, wenn wir die Türme schon vom Marienplatz gesehen haben?', 'Is the Frauenkirche still worth it if we have already seen the towers from Marienplatz?'),
    L('Verkäuferin', 'Innen schon – der Raum wirkt schlichter, als die Postkarten versprechen, aber eindrucksvoll.', 'Inside yes – the space feels plainer than the postcards suggest, but impressive.'),
    L('Kunde', 'Angenommen, es fängt an zu regnen: Bleiben wir am Markt unter den Schirmen oder flüchten wir ins Café?', 'Suppose it starts to rain: do we stay at the market under the umbrellas or escape into a café?'),
    L('Verkäuferin', 'Kurz unter den Schirmen ist charmant. Bei Dauerregen eher Café – und Weißwurst gibt es auch drinnen.', 'Briefly under the umbrellas is charming. In steady rain rather a café – and Weisswurst is available indoors too.'),
    L('Kunde', 'Wir möchten keine touristische Schweinshaxe. Was essen Münchner mittags wirklich?', 'We do not want a touristy pork knuckle. What do Munich people really eat at lunch?'),
    L('Verkäuferin', 'Oft etwas Leichtes vom Markt, eine Brezn, manchmal Leberkäs. Die große Haxe ist eher Abendprogramm.', 'Often something light from the market, a pretzel, sometimes Leberkäs. The big knuckle is more of an evening programme.'),
    L('Kunde', 'Danke, das klingt vernünftiger.', 'Thanks, that sounds more reasonable.')
  ], [V('lebendig', 'lively'), V('schlicht', 'plain / simple'), V('flüchten', 'to escape'), V('Dauerregen', 'steady rain'), V('vernünftig', 'reasonable')]),
  C1: C('München ohne Festzeltblick', 'Munich without a festival-tent view', [
    L('Kunde', 'Von außen wirkt München oft wie Festzelt plus Barock. Was sehen Einheimische zuerst?', 'From outside Munich often looks like festival tent plus baroque. What do locals see first?'),
    L('Verkäuferin', 'Den Alltag dazwischen: Märkte, Parks, und dass der Englische Garten kein „Must-see“ ist, sondern echte Pause.', 'The everyday in between: markets, parks, and that the English Garden is not a must-see but a real break.'),
    L('Kunde', 'Der Englische Garten wird in Führern als Sehenswürdigkeit geführt. Ist das nicht irreführend?', 'Guidebooks list the English Garden as a sight. Is that not misleading?'),
    L('Verkäuferin', 'Ein bisschen. Es ist eine Landschaft zum Gehen und Liegen, keine Fassade zum Abhaken. Gerade deshalb bleibt er ehrlich.', 'A little. It is a landscape for walking and lying down, not a façade to tick off. That is exactly why it stays honest.'),
    L('Kunde', 'Und die Weißwurst – Ritual mit Uhrzeit oder nur Klischee für Gäste?', 'And Weisswurst – a ritual with a clock time, or only a cliché for guests?'),
    L('Verkäuferin', 'Beides. Vormittags hat sie Tradition; nachmittags bestellen sie vor allem Besuchende. Eine frische Brezn braucht keine Uhr.', 'Both. In the morning it has tradition; in the afternoon mostly visitors order it. A fresh pretzel needs no clock.'),
    L('Kunde', 'Wenn Sie einen freien Nachmittag ohne Liste hätten?', 'If you had a free afternoon without a list?'),
    L('Verkäuferin', 'Marktbummel ohne Ziel, dann Wiese im Garten, und erst danach entscheiden, ob überhaupt noch ein Museum drin ist.', 'A market stroll without a goal, then meadow in the garden, and only then decide whether a museum still fits.')
  ], [V('das Festzelt', 'festival tent'), V('irreführend', 'misleading'), V('abhaken', 'to tick off'), V('die Tradition', 'tradition'), V('der Bummel', 'stroll')]),
  C2: C('Den Markt als Stadt lesen', 'Reading the market as the city', [
    L('Kunde', 'Am Viktualienmarkt kauft man nicht nur ein – man bekommt Münchens Tempo in kleinen Stücken.', 'At the Viktualienmarkt you do not only shop – you get Munich’s pace in small pieces.'),
    L('Verkäuferin', 'Genau. Wer nur Souvenirsenf sucht, verpasst die Gespräche und die Reihenfolge, in der der Morgen hier abläuft.', 'Exactly. Anyone who only looks for souvenir mustard misses the conversations and the order in which the morning unfolds here.'),
    L('Kunde', 'Manche behandeln die Frauenkirche wie ein Logo. Stört Sie das?', 'Some treat the Frauenkirche like a logo. Does that bother you?'),
    L('Verkäuferin', 'Nur wenn daraus die ganze Stadt wird. Die Türme sind Orientierung – nicht die Definition von München.', 'Only when that becomes the whole city. The towers are orientation – not the definition of Munich.'),
    L('Kunde', 'Bleibt die Brezn Alltagsding oder ist sie zur Requisite geworden?', 'Has the pretzel stayed an everyday thing, or has it become a prop?'),
    L('Verkäuferin', 'Bei uns bleibt sie Alltagsding. Die Requisite beginnt dort, wo der Preis nur noch fürs Foto kalkuliert ist.', 'With us it stays an everyday thing. The prop begins where the price is calculated only for the photo.'),
    L('Kunde', 'Was behalten Sie von einem guten Markttag?', 'What do you keep from a good market day?'),
    L('Verkäuferin', 'Den Geruch nach frischer Brezn und das Gefühl, dass München auch ohne Festzug atmet.', 'The smell of fresh pretzel and the feeling that Munich also breathes without a parade.'),
    L('Kunde', 'Dann kaufe ich heute ohne Festzug.', 'Then today I will buy without a parade.')
  ], [V('ablaufen', 'to unfold / proceed'), V('die Orientierung', 'orientation'), V('die Requisite', 'prop'), V('kalkulieren', 'to calculate'), V('der Festzug', 'parade')])
};


console.log('cities partial', Object.keys(cities));

cities.cologne = {
  A2: C('Im Brauhaus bestellen', 'Ordering in a Cologne brewery pub', [
    L('Gast', 'Einen schönen guten Tag! Ein Kölsch bitte.', 'Good day! One Kölsch please.'),
    L('Köbes', 'Kommt sofort. Möchten Sie etwas essen dazu?', 'Coming right away. Would you like something to eat with it?'),
    L('Gast', 'Was ist kölsche Kaviar genau?', 'What exactly is kölsche Kaviar?'),
    L('Köbes', 'Blutwurst mit Zwiebeln auf Röggelchen – klingt edel, ist bodenständig.', 'Blood sausage with onions on a rye roll – sounds fancy, is down-to-earth.'),
    L('Gast', 'Dann das, bitte. Und noch ein Kölsch, wenn das Glas leer ist?', 'Then that, please. And another Kölsch when the glass is empty?'),
    L('Köbes', 'Machen wir. Bei uns kommt das von allein, bis Sie den Deckel aufs Glas legen.', 'Will do. Here it comes by itself until you put the coaster on the glass.'),
    L('Gast', 'Gut zu wissen, danke!', 'Good to know, thanks!')
  ], [V('das Kölsch', 'Cologne beer'), V('kölsche Kaviar', 'blood sausage on rye roll'), V('das Röggelchen', 'rye roll'), V('der Deckel', 'coaster'), V('von allein', 'by itself')]),
  B1: C('Dom und Brauhaus am selben Tag', 'Cathedral and brewery pub on the same day', [
    L('Gast', 'Wir waren gerade am Dom. Kann man danach ruhig noch essen, oder ist das zu viel?', 'We were just at the cathedral. Can we still eat afterwards at ease, or is that too much?'),
    L('Köbes', 'Ruhig essen. Der Dom bleibt stehen – und hungrig wandert es sich schlecht.', 'Eat at ease. The cathedral will still be there – and it is hard to walk hungry.'),
    L('Gast', 'Wie weit ist es zur Hohenzollernbrücke zu Fuß?', 'How far is it to the Hohenzollern Bridge on foot?'),
    L('Köbes', 'Zehn Minuten. Viele hängen ein Liebesschloss an und gehen dann weiter den Rhein entlang.', 'Ten minutes. Many attach a love lock and then continue along the Rhine.'),
    L('Gast', 'Essen Sie selbst eher Himmel un Ääd oder Halve Hahn?', 'Do you yourself eat Himmel un Ääd or Halve Hahn more often?'),
    L('Köbes', 'Mittag oft Halve Hahn – schnell. Himmel un Ääd eher, wenn man Zeit hat.', 'At lunch often Halve Hahn – quick. Himmel un Ääd more when you have time.'),
    L('Gast', 'Dann Halve Hahn für mich und später die Brücke.', 'Then Halve Hahn for me and later the bridge.'),
    L('Köbes', 'Gute Reihenfolge für Köln.', 'A good order for Cologne.')
  ], [V('ruhig', 'at ease / calmly'), V('zu Fuß', 'on foot'), V('das Liebesschloss', 'love lock'), V('Himmel un Ääd', 'black pudding with mashed potato and apple'), V('Halve Hahn', 'cheese roll (Cologne)')]),
  B2: C('Zwischen Domplatte und Tresen', 'Between cathedral square and the bar', [
    L('Gast', 'Vor dem Dom ist es voll. Gibt es einen Moment am Tag, in dem die Platte atmet?', 'In front of the cathedral it is crowded. Is there a moment in the day when the square breathes?'),
    L('Köbes', 'Früh am Morgen oder spät abends. Mittags gehört sie den Reisegruppen.', 'Early morning or late evening. At midday it belongs to the tour groups.'),
    L('Gast', 'Sollte man den Dominnenraum noch besuchen, wenn man die Türme schon von außen kennt?', 'Should one still visit the cathedral interior if one already knows the towers from outside?'),
    L('Köbes', 'Ja. Außen ist Postkarte, innen wird der Stein ernst.', 'Yes. Outside is postcard; inside the stone turns serious.'),
    L('Gast', 'Angenommen, wir wollen kein typisches „Touristen-Kölsch“-Foto – wo sitzt man unauffälliger?', 'Suppose we do not want a typical tourist-Kölsch photo – where does one sit more inconspicuously?'),
    L('Köbes', 'Nicht in der ersten Reihe zur Domplatte. Ein paar Gassen weiter wird das Brauhaus lokaler.', 'Not in the front row facing the square. A few alleys further the brewery pub gets more local.'),
    L('Gast', 'Ist kölsche Kaviar wirklich Alltagsessen oder eher Gesprächsstoff für Gäste?', 'Is kölsche Kaviar really everyday food or more a talking point for guests?'),
    L('Köbes', 'Beides. Kölner bestellen ihn ohne Ironie – Gäste oft mit Fragezeichen in den Augen.', 'Both. Cologne people order it without irony – guests often with a question mark in their eyes.'),
    L('Gast', 'Dann bestelle ich ohne Fragezeichen.', 'Then I will order without a question mark.')
  ], [V('die Domplatte', 'cathedral square'), V('unauffällig', 'inconspicuous'), V('die Gasse', 'alley'), V('die Ironie', 'irony'), V('der Gesprächsstoff', 'talking point')]),
  C1: C('Köln zwischen Stein und Stange', 'Cologne between stone and beer glass', [
    L('Gast', 'Der Dom dominiert alles. Wie verhindert man, dass der Rest der Stadt zur Fußnote wird?', 'The cathedral dominates everything. How do you stop the rest of the city becoming a footnote?'),
    L('Köbes', 'Indem man nach dem Dom bewusst abbiegt – in Brauhäuser, an den Rhein, in Viertel ohne Souvenirläden.', 'By deliberately turning off after the cathedral – into brewery pubs, to the Rhine, into districts without souvenir shops.'),
    L('Gast', 'Viele beschreiben Köln als „rheinisch fröhlich“. Ist das Charakter oder Marke?', 'Many describe Cologne as “Rhenish cheerful”. Is that character or branding?'),
    L('Köbes', 'Charakter, der zur Marke wurde. Hinter dem Spruch steckt echte Direktheit – und manchmal auch Lärm.', 'Character that became a brand. Behind the saying there is real directness – and sometimes noise too.'),
    L('Gast', 'Was würden Sie Gästen vom Pflichtprogramm streichen?', 'What would you cut from guests’ mandatory programme?'),
    L('Köbes', 'Das dritte Selfie vor dem Dom. Lieber eine Stange Kölsch und ein Gespräch, das nicht auf der Karte steht.', 'The third selfie in front of the cathedral. Better a glass of Kölsch and a conversation that is not on the map.'),
    L('Gast', 'Und das Essen? Wo endet der Spaß und beginnt die Pose?', 'And the food? Where does the fun end and the pose begin?'),
    L('Köbes', 'Wenn der Preis nur noch fürs Foto kalkuliert ist. Bei uns soll der Hunger gewinnen, nicht die Kamera.', 'When the price is calculated only for the photo. Here hunger should win, not the camera.')
  ], [V('die Fußnote', 'footnote'), V('bewusst', 'deliberately'), V('die Direktheit', 'directness'), V('das Pflichtprogramm', 'mandatory programme'), V('die Stange', 'Kölsch glass')]),
  C2: C('Nach dem Dom noch Stadt sein', 'Still being a city after the cathedral', [
    L('Gast', 'Man kommt nach Köln und wird vom Dom förmlich eingesammelt.', 'You arrive in Cologne and are practically collected by the cathedral.'),
    L('Köbes', 'Stimmt. Die Kunst ist, sich danach wieder freizugeben – an den Rhein, an den Tresen, in den Alltagston.', 'True. The art is to release yourself afterwards – to the Rhine, to the bar, into the everyday tone.'),
    L('Gast', 'Wirkt die Hohenzollernbrücke mit ihren Schlössern inzwischen wie ein erzwungenes Ritual?', 'Does the Hohenzollern Bridge with its locks feel like a forced ritual by now?'),
    L('Köbes', 'Für manche ja. Für andere bleibt es privat. Zwang entsteht erst, wenn man es „machen muss“.', 'For some yes. For others it stays private. Force only appears when you “have to” do it.'),
    L('Gast', 'Was hält Köln zusammen, wenn der Dom im Nebel verschwindet?', 'What holds Cologne together when the cathedral disappears in fog?'),
    L('Köbes', 'Die Stimmen in den Brauhäusern und die Art, fremde Leute duzen zu wollen, bevor man sie kennt.', 'The voices in the brewery pubs and the urge to address strangers informally before you know them.'),
    L('Gast', 'Dann lerne ich heute erst den Dom und danach den Ton.', 'Then today I will learn the cathedral first and the tone afterwards.'),
    L('Köbes', 'In dieser Reihenfolge überlebt man Köln am besten.', 'In that order you survive Cologne best.'),
    L('Gast', 'Auf das Überleben – und auf ein Kölsch.', 'To surviving – and to a Kölsch.')
  ], [V('förmlich', 'practically / virtually'), V('sich freigeben', 'to release oneself'), V('erzwungen', 'forced'), V('duzen', 'to address as du'), V('in dieser Reihenfolge', 'in that order')])
};

cities.frankfurt = {
  A2: C('Auf dem Römerberg nach dem Weg', 'Asking the way on the Römerberg', [
    L('Touristin', 'Entschuldigung, ist das der Römer dort mit den Treppen?', 'Excuse me, is that the Römer over there with the steps?'),
    L('Passant', 'Ja, genau, das Rathaus. Die Fassade ist berühmt.', 'Yes, exactly, the city hall. The façade is famous.'),
    L('Touristin', 'Und wo ist die Alte Oper von hier?', 'And where is the Alte Oper from here?'),
    L('Passant', 'Richtung Hauptwache, dann weiter. Etwa fünfzehn Minuten zu Fuß.', 'Toward Hauptwache, then on. About fifteen minutes on foot.'),
    L('Touristin', 'Kann man hier auch Apfelwein trinken?', 'Can one also drink apple wine here?'),
    L('Passant', 'Ja, in Sachsenhausen über die Brücke – dort ist Apfelwein typisch.', 'Yes, in Sachsenhausen across the bridge – apple wine is typical there.'),
    L('Touristin', 'Vielen Dank!', 'Thank you very much!')
  ], [V('das Rathaus', 'city hall'), V('die Fassade', 'façade'), V('zu Fuß', 'on foot'), V('der Apfelwein', 'apple wine'), V('über die Brücke', 'across the bridge')]),
  B1: C('Skyline, Römer und Ebbelwoi', 'Skyline, Römer and apple wine', [
    L('Touristin', 'Wir haben den Römerberg gesehen. Lohnt sich danach noch der Main Tower?', 'We have seen the Römerberg. Is the Main Tower still worth it afterwards?'),
    L('Passant', 'Wenn Sie Skyline mögen, ja. Oben ist die Aussicht klarer als vom Boden.', 'If you like the skyline, yes. Up top the view is clearer than from the ground.'),
    L('Touristin', 'Ist die Eintrittskarte teuer?', 'Is the admission ticket expensive?'),
    L('Passant', 'Nicht billig, aber für den Überblick okay. Alternativ kostenlos über eine Brücke auf den Main schauen.', 'Not cheap, but okay for the overview. Alternatively look at the Main from a bridge for free.'),
    L('Touristin', 'Am Abend möchten wir Apfelwein. Sachsenhausen oder Innenstadt?', 'In the evening we want apple wine. Sachsenhausen or city centre?'),
    L('Passant', 'Sachsenhausen. In der Innenstadt ist es touristischer.', 'Sachsenhausen. In the centre it is more touristy.'),
    L('Touristin', 'Passt. Dann Tower jetzt und Ebbelwoi später.', 'Fine. Then Tower now and apple wine later.'),
    L('Passant', 'Gute Mischung aus Frankfurt.', 'A good mix of Frankfurt.')
  ], [V('die Aussicht', 'the view'), V('der Überblick', 'overview'), V('touristischer', 'more touristy'), V('die Mischung', 'mix'), V('Ebbelwoi', 'apple wine (Hessian)')]),
  B2: C('Fachwerk vor den Türmen', 'Half-timbering in front of the towers', [
    L('Touristin', 'Der Kontrast zwischen Römerberg und Hochhäusern ist heftig. Wirkt das auf Sie unecht?', 'The contrast between Römerberg and high-rises is intense. Does it feel fake to you?'),
    L('Passant', 'Am Anfang ja. Mit der Zeit wird er zur Identität: Bankstadt und Apfelwein in einer Blickachse.', 'At first yes. Over time it becomes identity: banking city and apple wine in one line of sight.'),
    L('Touristin', 'Sollten wir den Kaiserdom noch innen ansehen, oder reicht die Außenansicht?', 'Should we still see the imperial cathedral inside, or is the exterior enough?'),
    L('Passant', 'Innen lohnt kurz – ruhiger als der Römerberg, und man versteht die Altstadt besser.', 'Inside is briefly worth it – quieter than the Römerberg, and you understand the old town better.'),
    L('Touristin', 'Angenommen, wir haben nur zwei Stunden: Dom, Römer, Main – in welcher Reihenfolge?', 'Suppose we only have two hours: cathedral, Römer, Main – in which order?'),
    L('Passant', 'Römerberg zuerst, Dom daneben, dann zum Main. Der Tower braucht extra Zeit.', 'Römerberg first, cathedral next to it, then to the Main. The Tower needs extra time.'),
    L('Touristin', 'Zum Essen eher Handkäs oder etwas Schnelles am Fluss?', 'To eat: rather Handkäs or something quick by the river?'),
    L('Passant', 'Handkäs in Sachsenhausen, wenn Sie mutig sind. Am Fluss eher Imbiss.', 'Handkäs in Sachsenhausen if you are brave. By the river rather a snack.'),
    L('Touristin', 'Mutig sind wir – danke!', 'We are brave – thanks!')
  ], [V('heftig', 'intense'), V('die Identität', 'identity'), V('die Blickachse', 'line of sight'), V('mutig', 'brave'), V('der Handkäs', 'hand cheese')]),
  C1: C('Frankfurt ohne Bankerblick allein', 'Frankfurt not only through a banker’s eyes', [
    L('Touristin', 'Viele Gäste sehen nur Glas und Geld. Was halten Einheimische dagegen?', 'Many guests see only glass and money. What do locals set against that?'),
    L('Passant', 'Den Römerberg, den Main am Abend und die Apfelweinlokale, in denen Titel egal sind.', 'The Römerberg, the Main in the evening and the apple-wine pubs where titles do not matter.'),
    L('Touristin', 'Ist die rekonstruierte Altstadt gelungen oder eine Kulisse?', 'Is the reconstructed old town a success or a set?'),
    L('Passant', 'Beides. Sie ist gemacht, aber sie funktioniert als Treffpunkt – und das zählt im Alltag.', 'Both. It is made, but it works as a meeting place – and that counts in everyday life.'),
    L('Touristin', 'Würden Sie den Main Tower streichen, wenn die Zeit knapp ist?', 'Would you drop the Main Tower if time is short?'),
    L('Passant', 'Ja. Eine Brücke und ein Apfelwein erklären Frankfurt oft besser als die Aussichtsplattform.', 'Yes. A bridge and an apple wine often explain Frankfurt better than the viewing platform.'),
    L('Touristin', 'Und Handkäs mit Musik – Pflicht oder Mutprobe?', 'And Handkäs mit Musik – duty or test of courage?'),
    L('Passant', 'Mutprobe mit Tradition. Wer ihn mag, versteht einen Teil Hessens; wer nicht, darf ehrlich nein sagen.', 'A test of courage with tradition. Anyone who likes it understands part of Hesse; anyone who does not may honestly say no.')
  ], [V('dagegenhalten', 'to set against / counter'), V('rekonstruiert', 'reconstructed'), V('knapp', 'short / tight'), V('die Mutprobe', 'test of courage'), V('ehrlich', 'honestly')]),
  C2: C('Skyline und Kneipenlicht zusammen denken', 'Thinking skyline and pub light together', [
    L('Touristin', 'Frankfurt zeigt dem Ankömmling zuerst Macht aus Glas.', 'Frankfurt first shows the arrival power made of glass.'),
    L('Passant', 'Und versteckt den Widerspruch nicht: Zwei Straßen weiter riecht es nach Apfelwein und Essig.', 'And it does not hide the contradiction: two streets further it smells of apple wine and vinegar.'),
    L('Touristin', 'Kann man die Stadt fair sehen, ohne den Bankenturm zu besteigen?', 'Can one see the city fairly without climbing the bank tower?'),
    L('Passant', 'Sogar besser. Vom Main aus werden die Türme Teil der Landschaft, nicht ihr Herr.', 'Even better. From the Main the towers become part of the landscape, not its master.'),
    L('Touristin', 'Was bleibt von einem gelungenen Abend in Sachsenhausen?', 'What remains of a successful evening in Sachsenhausen?'),
    L('Passant', 'Raue Stimmen, ein gerippter Krug und das Gefühl, dass Frankfurt auch ohne Börse auskommt.', 'Rough voices, a ribbed jug and the feeling that Frankfurt also manages without the stock exchange.'),
    L('Touristin', 'Dann lasse ich den Tower links liegen.', 'Then I will leave the Tower aside.'),
    L('Passant', 'Links liegen lassen ist hier oft die klügere Route.', 'Leaving things aside is often the wiser route here.'),
    L('Touristin', 'Auf die klügere Route.', 'To the wiser route.')
  ], [V('der Ankömmling', 'arrival / newcomer'), V('der Widerspruch', 'contradiction'), V('besteigen', 'to climb'), V('gerippt', 'ribbed'), V('links liegen lassen', 'to leave aside')])
};

module.exports = { cities, L, V, C };
