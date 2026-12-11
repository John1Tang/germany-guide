'use strict';
const L=(who,de,en)=>({who,de,en});
const V=(de,en)=>({de,en});
const C=(title,titleEn,lines,vocab)=>({title,titleEn,lines,vocab});
const cities={};

cities.dresden={
A2:C('Vor der Frauenkirche', 'In front of the Frauenkirche', [
L('Tourist','Entschuldigung, ist der Eintritt in die Frauenkirche kostenlos?','Excuse me, is entry to the Frauenkirche free?'),
L('Mitarbeiterin','Ja, der Gottesdienstraum ist frei. Für die Kuppel zahlen Sie extra.','Yes, the worship space is free. For the dome you pay extra.'),
L('Tourist','Kann man heute noch auf die Kuppel?','Can one still go up to the dome today?'),
L('Mitarbeiterin','Bis zum frühen Abend, wenn das Wetter mitspielt. Karten innen.','Until early evening if the weather cooperates. Tickets inside.'),
L('Tourist','Und Stollen gibt es hier in der Nähe?','And is there Stollen nearby?'),
L('Mitarbeiterin','In der Altstadt an mehreren Bäckereien – besonders zur Weihnachtszeit.','In the old town at several bakeries – especially around Christmas.'),
L('Tourist','Danke für die Info!','Thanks for the info!')
],[V('der Eintritt','entry / admission'),V('kostenlos','free of charge'),V('die Kuppel','dome'),V('mitspielen','to cooperate'),V('der Stollen','Stollen cake')]),
B1:C('Altstadt, Kuppel und Elbe', 'Old town, dome and Elbe', [
L('Tourist','Wir möchten die Frauenkirche und den Fürstenzug sehen. Reicht ein Vormittag?','We want to see the Frauenkirche and the Procession of Princes. Is one morning enough?'),
L('Mitarbeiterin','Ja. Die Kirche zuerst, dann ist der Fürstenzug nur wenige Minuten entfernt.','Yes. The church first, then the Procession of Princes is only a few minutes away.'),
L('Tourist','Sollten wir die Kuppel steigen, wenn wir Höhenangst haben?','Should we climb the dome if we are afraid of heights?'),
L('Mitarbeiterin','Nur wenn Sie sich sicher fühlen. Die Aussicht auf die Elbe ist schön, aber kein Muss.','Only if you feel safe. The view of the Elbe is lovely, but not a must.'),
L('Tourist','Zum Mittag: eher Sauerbraten oder etwas Leichtes?','For lunch: rather Sauerbraten or something light?'),
L('Mitarbeiterin','Sauerbraten ist herzhaft. Bei wenig Zeit nehmen viele einen einfachen Imbiss an der Elbe.','Sauerbraten is hearty. With little time many take a simple snack by the Elbe.'),
L('Tourist','Dann Kirche, Fürstenzug und ein leichter Imbiss.','Then church, Procession of Princes and a light snack.'),
L('Mitarbeiterin','So bleibt der Tag angenehm.','That way the day stays pleasant.')
],[V('reichen','to be enough'),V('die Höhenangst','fear of heights'),V('herzhaft','hearty'),V('angenehm','pleasant'),V('der Fürstenzug','Procession of Princes')]),
B2:C('Wiederaufgebaute Steine', 'Rebuilt stones', [
L('Tourist','Die Frauenkirche wirkt neu und alt zugleich. Wie erklären Sie das Gästen?','The Frauenkirche looks new and old at once. How do you explain that to guests?'),
L('Mitarbeiterin','Die dunklen Steine sind original, die hellen neu. Die Narben gehören zur Geschichte.','The dark stones are original, the light ones new. The scars belong to the history.'),
L('Tourist','Lohnt der Fürstenzug noch, wenn man Porzellanmalerei nicht besonders mag?','Is the Procession of Princes still worth it if one does not especially like porcelain painting?'),
L('Mitarbeiterin','Ja, als Stadtgeschichte in Bildern – nicht nur als Kunsthandwerk.','Yes, as city history in pictures – not only as craft.'),
L('Tourist','Angenommen, es regnet stark: Kuppel oder Museum?','Suppose it rains hard: dome or museum?'),
L('Mitarbeiterin','Dann lieber drinnen in der Kirche oder ein Museum. Die Kuppel bei Sturm streichen wir.','Then rather inside the church or a museum. We skip the dome in a storm.'),
L('Tourist','Gibt es Stollen auch außerhalb der Weihnachtszeit in guter Qualität?','Is there good-quality Stollen outside the Christmas season too?'),
L('Mitarbeiterin','Ja, in spezialisierten Bäckereien. Er schmeckt dann weniger nach Event, mehr nach Alltag.','Yes, in specialised bakeries. Then it tastes less like an event, more like everyday life.'),
L('Tourist','Das klingt ehrlich – danke.','That sounds honest – thanks.')
],[V('zugleich','at once'),V('die Narbe','scar'),V('das Kunsthandwerk','craft'),V('streichen','to skip / cancel'),V('spezialisiert','specialised')]),
C1:C('Dresden ohne Schaukelpferd-Blick', 'Dresden without a rocking-horse view', [
L('Tourist','Postkarten zeigen immer Elbflorenz. Was fehlt auf diesen Bildern?','Postcards always show Florence on the Elbe. What is missing from those pictures?'),
L('Mitarbeiterin','Die Brüche. Wer nur barocke Pracht sucht, übersieht, dass vieles bewusst wiederaufgebaut wurde.','The ruptures. Anyone who only looks for baroque splendour overlooks that much was deliberately rebuilt.'),
L('Tourist','Wird die Frauenkirche manchmal zur bloßen Kulisse für Selfies?','Does the Frauenkirche sometimes become a mere backdrop for selfies?'),
L('Mitarbeiterin','Leider ja. Dabei ist sie ein Ort der Stille – wenn man den Vorplatz rechtzeitig verlässt.','Unfortunately yes. Yet it is a place of quiet – if you leave the forecourt in time.'),
L('Tourist','Was streichen Sie vom klassischen Pflichtprogramm?','What do you cut from the classic mandatory programme?'),
L('Mitarbeiterin','Das dritte Panoramafoto von der Brühlschen Terrasse. Lieber einmal bewusst in der Kirche sitzen.','The third panorama photo from the Brühl Terrace. Better sit in the church once, deliberately.'),
L('Tourist','Und Sauerbraten – Alltag oder Festessen für Gäste?','And Sauerbraten – everyday food or a feast for guests?'),
L('Mitarbeiterin','Eher Gasthausklassiker. Alltag kann auch eine einfache Suppe an der Elbe sein.','More of a tavern classic. Everyday life can also be a simple soup by the Elbe.')
],[V('der Bruch','rupture / break'),V('bewusst','deliberately'),V('der Vorplatz','forecourt'),V('das Pflichtprogramm','mandatory programme'),V('der Klassiker','classic')]),
C2:C('Geschichte in hellen und dunklen Steinen', 'History in light and dark stones', [
L('Tourist','In Dresden merkt man schnell, dass Schönheit hier Argument und Narbe zugleich ist.','In Dresden you quickly notice that beauty here is argument and scar at once.'),
L('Mitarbeiterin','Ja. Die Frauenkirche erzählt das ohne Broschüre – wer die Steinfarben liest, braucht weniger Erklärung.','Yes. The Frauenkirche tells that without a brochure – anyone who reads the stone colours needs less explanation.'),
L('Tourist','Kann der Fürstenzug heute noch mehr sein als ein langes Foto?','Can the Procession of Princes still be more than a long photo today?'),
L('Mitarbeiterin','Wenn man stehen bleibt und Namen sucht, ja. Wer vorbeigeht, sieht nur Länge.','If you stop and look for names, yes. Anyone who walks past only sees length.'),
L('Tourist','Was behalten Sie von einem ruhigen Tag in der Altstadt?','What do you keep from a quiet day in the old town?'),
L('Mitarbeiterin','Den Moment, in dem der Chorprobe-Klang aus der Kirche kommt und der Platz kurz ernst wird.','The moment choir-practice sound comes from the church and the square briefly turns serious.'),
L('Tourist','Dann gehe ich heute langsamer an den Steinen entlang.','Then today I will walk more slowly along the stones.'),
L('Mitarbeiterin','Langsam ist hier die höflichere Geschwindigkeit.','Slow is the more polite speed here.'),
L('Tourist','Auf die höflichere Geschwindigkeit.','To the more polite speed.')
],[V('das Argument','argument'),V('die Broschüre','brochure'),V('vorbeigehen','to walk past'),V('die Chorprobe','choir practice'),V('höflich','polite')])
};

cities.leipzig={
A2:C('Im Café am Markt', 'In a café on the market square', [
L('Gast','Einen Kaffee bitte – und haben Sie Leipziger Allerlei?','A coffee please – and do you have Leipziger Allerlei?'),
L('Kellnerin','Als Mittagsgericht ja, nicht als Snack zum Kaffee.','As a lunch dish yes, not as a snack with coffee.'),
L('Gast','Dann später. Wo ist die Thomaskirche von hier?','Then later. Where is the Thomaskirche from here?'),
L('Kellnerin','Zwei Straßen weiter. Sie sehen den Turm schon vom Markt.','Two streets further. You can already see the tower from the market.'),
L('Gast','Kann man dort etwas über Bach erfahren?','Can one learn something about Bach there?'),
L('Kellnerin','Ja, innen und im Bach-Museum nebenan.','Yes, inside and in the Bach Museum next door.'),
L('Gast','Super, danke!','Great, thanks!')
],[V('das Mittagsgericht','lunch dish'),V('der Turm','tower'),V('etwas erfahren über','to learn something about'),V('nebenan','next door'),V('Leipziger Allerlei','Leipzig mixed vegetables dish')]),
B1:C('Bach, Völkerschlachtdenkmal und Kaffee', 'Bach, Battle of Nations monument and coffee', [
L('Gast','Wir haben nur einen Tag. Thomaskirche und Völkerschlachtdenkmal – schaffen wir beides?','We only have one day. Thomaskirche and the Battle of Nations monument – can we manage both?'),
L('Kellnerin','Ja, aber das Denkmal braucht Zeit und Weg. Morgens Kirche, nachmittags Denkmal.','Yes, but the monument needs time and travel. Church in the morning, monument in the afternoon.'),
L('Gast','Gibt es eine Bahn oder Bus direkt hin?','Is there a tram or bus directly there?'),
L('Kellnerin','Mit der Straßenbahn gut erreichbar. Zu Fuß ist es weit.','Easy to reach by tram. On foot it is far.'),
L('Gast','Zum Essen: Allerlei oder lieber etwas Einfaches vor dem Denkmal?','For food: Allerlei or rather something simple before the monument?'),
L('Kellnerin','Allerlei hier in Ruhe. Am Denkmal eher Imbiss.','Allerlei here at leisure. At the monument rather a snack.'),
L('Gast','Dann so. Noch einen Kaffee, bitte.','Then like that. Another coffee, please.'),
L('Kellnerin','Kommt sofort.','Coming right away.')
],[V('schaffen','to manage'),V('erreichbar','reachable'),V('in Ruhe','at leisure'),V('die Straßenbahn','tram'),V('weit','far')]),
B2:C('Zwischen Kantaten und Monument', 'Between cantatas and monument', [
L('Gast','Die Thomaskirche ist stiller als erwartet. Ist das typisch?','The Thomaskirche is quieter than expected. Is that typical?'),
L('Kellnerin','Tagsüber oft ja – außer zu Konzerten. Leipzig zeigt Musik nicht immer laut.','During the day often yes – except at concerts. Leipzig does not always show music loudly.'),
L('Gast','Wirkt das Völkerschlachtdenkmal auf Dauer erdrückend?','Does the Battle of Nations monument feel oppressive in the long run?'),
L('Kellnerin','Von innen schon monumental. Viele gehen danach bewusst zurück in die Innenstadt.','Inside it is quite monumental. Many deliberately go back to the centre afterwards.'),
L('Gast','Angenommen, es regnet: Streichen wir das Denkmal?','Suppose it rains: do we cancel the monument?'),
L('Kellnerin','Nicht unbedingt – innen bleibt man trocken. Nur der Weg drumherum wird ungemütlich.','Not necessarily – inside you stay dry. Only the walk around it gets unpleasant.'),
L('Gast','Gibt es ein Leipziger Gericht, das keine Touristenfalle ist?','Is there a Leipzig dish that is not a tourist trap?'),
L('Kellnerin','Allerlei in einem normalen Lokal, nicht am lautesten Platz. Oder einfach gutes Brot und Kaffee.','Allerlei in an ordinary place, not on the loudest square. Or simply good bread and coffee.'),
L('Gast','Brot und Kaffee klingt heute richtig.','Bread and coffee sounds right today.')
],[V('typisch','typical'),V('erdrückend','oppressive'),V('monumental','monumental'),V('unbedingt','necessarily'),V('ungemütlich','unpleasant')]),
C1:C('Leipzig jenseits der Notenständer', 'Leipzig beyond the music stands', [
L('Gast','Leipzig wird oft auf Bach verkürzt. Was geht dabei verloren?','Leipzig is often reduced to Bach. What is lost then?'),
L('Kellnerin','Die politische und buchhändlerische Seite – und dass die Stadt auch ohne Kantate atmet.','The political and bookselling side – and that the city also breathes without a cantata.'),
L('Gast','Ist das Völkerschlachtdenkmal noch Erinnerungsort oder schon Ausflugsziel?','Is the Battle of Nations monument still a place of remembrance or already an outing destination?'),
L('Kellnerin','Beides. Wer nur die Treppe zählt, verpasst die Inschriften und die Stille dazwischen.','Both. Anyone who only counts the steps misses the inscriptions and the quiet in between.'),
L('Gast','Was würden Sie auf einer eiligen Tour streichen?','What would you cut on a rushed tour?'),
L('Kellnerin','Das dritte Café am Markt. Lieber einmal länger in der Thomaskirche sitzen.','The third café on the market. Better sit longer in the Thomaskirche once.'),
L('Gast','Und Allerlei – Tradition oder Nischenessen?','And Allerlei – tradition or niche dish?'),
L('Kellnerin','Tradition mit Gemüseernst. Es ist nicht spektakulär – und gerade deshalb lokal.','Tradition with vegetable seriousness. It is not spectacular – and that is exactly why it is local.')
],[V('verkürzen auf','to reduce to'),V('der Erinnerungsort','place of remembrance'),V('die Inschrift','inscription'),V('eilig','rushed'),V('spektakulär','spectacular')]),
C2:C('Musik als Haltung, nicht als Souvenir', 'Music as an attitude, not a souvenir', [
L('Gast','In Leipzig liegt Bach wie ein Teppich unter den Straßen – man tritt dauernd darauf.','In Leipzig Bach lies like a carpet under the streets – you keep stepping on it.'),
L('Kellnerin','Und trotzdem darf man ihn nicht als Pflicht-Souvenir behandeln. Manchmal reicht ein geöffnetes Kirchenfenster.','And still you must not treat him as a mandatory souvenir. Sometimes an open church window is enough.'),
L('Gast','Das Denkmal dagegen schreit förmlich nach Größe. Wie hält man dagegen Maß?','The monument, by contrast, practically shouts for grandeur. How do you keep proportion?'),
L('Kellnerin','Indem man danach wieder Menschenmaß sucht: enge Gassen, ein Café, ein Gespräch ohne Podest.','By looking for human scale afterwards: narrow alleys, a café, a conversation without a pedestal.'),
L('Gast','Was bleibt von einem Tag, der nicht nur abgehakt wurde?','What remains of a day that was not only ticked off?'),
L('Kellnerin','Ein Satz aus einer Kantate im Ohr und der Geschmack von zu starkem Kaffee am Markt.','A line from a cantata in the ear and the taste of coffee that is too strong on the market.'),
L('Gast','Dann lasse ich heute Platz für den zu starken Kaffee.','Then today I will leave room for the coffee that is too strong.'),
L('Kellnerin','Das ist sehr leipzigerisch.','That is very Leipzig.'),
L('Gast','Auf das Leipzigerische.','To that Leipzig quality.')
],[V('der Teppich','carpet'),V('das Maß halten','to keep proportion'),V('das Menschenmaß','human scale'),V('das Podest','pedestal'),V('abgehakt','ticked off')])
};

module.exports={cities};
console.log('c2', Object.keys(cities));
