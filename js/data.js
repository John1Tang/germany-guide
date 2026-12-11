/* Germany Guide – content data (states & cities).
   All sights and dishes are well-known, established associations.
   Dialogues are original German written for this site (levels A1–C2). */
(function () {
  'use strict';

  var STATES = {
    "DE-BW": {
      "name": "Baden-Württemberg",
      "nameEn": "Baden-Württemberg",
      "capital": "Stuttgart",
      "tagline": "The southwest: Black Forest, Swabian cooking and car museums.",
      "taglineDe": "Der Südwesten: Schwarzwald, schwäbische Küche und Automuseen.",
      "sights": [
        {
          "name": "Heidelberger Schloss",
          "en": "Heidelberg Castle",
          "img": "images/sights/heidelberger-schloss.jpg",
          "note": "Romantic castle ruins above the old town of Heidelberg, with the famous big wine barrel in the cellar.",
          "noteDe": "Romantische Schlossruine über der Altstadt von Heidelberg, mit dem berühmten großen Weinfass im Keller."
        },
        {
          "name": "Schwarzwald",
          "en": "Black Forest",
          "img": "images/sights/schwarzwald.jpg",
          "note": "Forested mountains in the west, known for hiking, cuckoo clocks and the cake named after it.",
          "noteDe": "Bewaldete Berge im Westen, bekannt für Wandern, Kuckucksuhren und die Torte, die danach benannt ist."
        },
        {
          "name": "Bodensee",
          "en": "Lake Constance",
          "img": "images/sights/bodensee.jpg",
          "note": "Large lake in the south, shared with Switzerland and Austria; the flower island Mainau is a favourite.",
          "noteDe": "Großer See im Süden, geteilt mit der Schweiz und Österreich; die Blumeninsel Mainau ist ein beliebtes Ziel."
        },
        {
          "name": "Mercedes-Benz Museum & Porsche Museum",
          "en": "Stuttgart",
          "img": "images/sights/mercedes-benz-museum-and-porsche-museum.jpg",
          "note": "Two car museums in Stuttgart, the state capital.",
          "noteDe": "Zwei Automuseen in Stuttgart, der Landeshauptstadt."
        }
      ],
      "food": [
        {
          "name": "Maultaschen",
          "en": "Swabian pasta pockets",
          "img": "images/food/maultaschen.jpg",
          "note": "Square pasta parcels filled with minced meat, spinach and onions; served in broth or fried with egg.",
          "noteDe": "Eckige Teigtaschen, gefüllt mit Hackfleisch, Spinat und Zwiebeln; in der Brühe oder mit Ei gebraten."
        },
        {
          "name": "Spätzle & Käsespätzle",
          "en": "egg noodles",
          "img": "images/food/spaetzle-and-kaesespaetzle.jpg",
          "note": "Soft hand-scraped egg noodles; Käsespätzle is layered with cheese and fried onions.",
          "noteDe": "Weiche, handgeschabte Eiernudeln; Käsespätzle sind mit Käse und Röstzwiebeln geschichtet."
        },
        {
          "name": "Schwarzwälder Kirschtorte",
          "en": "Black Forest cake",
          "img": "images/food/schwarzwaelder-kirschtorte.jpg",
          "note": "Chocolate sponge with cherries, cream and kirsch.",
          "noteDe": "Schokoladenbiskuit mit Kirschen, Sahne und Kirschwasser."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Im Restaurant in Stuttgart",
          "titleEn": "At a restaurant in Stuttgart",
          "lines": [
            {
              "who": "Kellner",
              "de": "Guten Abend! Was möchten Sie essen?",
              "en": "Good evening! What would you like to eat?"
            },
            {
              "who": "Gast",
              "de": "Ich hätte gern die Maultaschen, bitte.",
              "en": "I would like the Maultaschen, please."
            },
            {
              "who": "Kellner",
              "de": "In der Brühe oder geschmelzt?",
              "en": "In broth, or pan-fried with onions?"
            },
            {
              "who": "Gast",
              "de": "Geschmelzt, bitte. Und ein Mineralwasser.",
              "en": "Pan-fried, please. And a mineral water."
            },
            {
              "who": "Kellner",
              "de": "Sehr gern. Kommt sofort!",
              "en": "With pleasure. Coming right up!"
            },
            {
              "who": "Gast",
              "de": "Danke schön!",
              "en": "Thank you very much!"
            }
          ],
          "vocab": [
            {
              "de": "der Kellner / die Kellnerin",
              "en": "waiter / waitress"
            },
            {
              "de": "Ich hätte gern …",
              "en": "I would like …"
            },
            {
              "de": "die Brühe",
              "en": "broth"
            },
            {
              "de": "geschmelzt",
              "en": "pan-fried with fried onions"
            },
            {
              "de": "das Mineralwasser",
              "en": "mineral water"
            },
            {
              "de": "Guten Appetit!",
              "en": "Enjoy your meal!"
            }
          ]
        },
        "A2": {
          "title": "Im Restaurant in Stuttgart nachfragen",
          "titleEn": "Asking in a Stuttgart restaurant",
          "lines": [
            {
              "who": "Gast",
              "de": "Entschuldigung, was sind Maultaschen genau?",
              "en": "Excuse me, what exactly are Maultaschen?"
            },
            {
              "who": "Kellner",
              "de": "Teigtaschen mit Fleisch und Spinat – in der Brühe oder gebraten.",
              "en": "Pasta pockets with meat and spinach – in broth or fried."
            },
            {
              "who": "Gast",
              "de": "Dann gebraten, bitte. Und Spätzle dazu?",
              "en": "Then fried, please. And spaetzle with them?"
            },
            {
              "who": "Kellner",
              "de": "Gern. Möchten Sie noch ein Wasser?",
              "en": "Gladly. Would you like water as well?"
            },
            {
              "who": "Gast",
              "de": "Ja, still. Kann man von hier leicht zum Schlossgarten?",
              "en": "Yes, still. Can one easily get to the palace garden from here?"
            },
            {
              "who": "Kellner",
              "de": "Zehn Minuten zu Fuß. Nach dem Essen ideal.",
              "en": "Ten minutes on foot. Ideal after the meal."
            },
            {
              "who": "Gast",
              "de": "Perfekt, danke.",
              "en": "Perfect, thanks."
            }
          ],
          "vocab": [
            {
              "de": "die Teigtasche",
              "en": "pasta pocket"
            },
            {
              "de": "die Brühe",
              "en": "broth"
            },
            {
              "de": "still",
              "en": "still (water)"
            },
            {
              "de": "zu Fuß",
              "en": "on foot"
            },
            {
              "de": "ideal",
              "en": "ideal"
            }
          ]
        },
        "B1": {
          "title": "Schwarzwald, Schloss und Schwabenessen",
          "titleEn": "Black Forest, palace and Swabian food",
          "lines": [
            {
              "who": "Gast",
              "de": "Wir fahren morgen in den Schwarzwald. Was essen wir heute Abend besser hier?",
              "en": "We are going to the Black Forest tomorrow. What should we eat here this evening?"
            },
            {
              "who": "Kellner",
              "de": "Maultaschen oder Zwiebelrostbraten – wandern geht danach schwerer.",
              "en": "Maultaschen or roast beef with onions – hiking afterwards is harder."
            },
            {
              "who": "Gast",
              "de": "Ist Heidelberg von Stuttgart aus ein guter Tagesausflug?",
              "en": "Is Heidelberg a good day trip from Stuttgart?"
            },
            {
              "who": "Kellner",
              "de": "Ja, mit Zug machbar. Früher Start hilft.",
              "en": "Yes, doable by train. An early start helps."
            },
            {
              "who": "Gast",
              "de": "Und das Mercedes-Museum – Vormittag oder Nachmittag?",
              "en": "And the Mercedes Museum – morning or afternoon?"
            },
            {
              "who": "Kellner",
              "de": "Vormittag, wenn Sie Ruhe wollen. Nachmittags voller.",
              "en": "Morning if you want quiet. More crowded in the afternoon."
            },
            {
              "who": "Gast",
              "de": "Dann morgen Schwarzwald, heute Maultaschen.",
              "en": "Then Black Forest tomorrow, Maultaschen today."
            },
            {
              "who": "Kellner",
              "de": "Sehr schwäbisch geplant.",
              "en": "Very Swabian planning."
            }
          ],
          "vocab": [
            {
              "de": "der Tagesausflug",
              "en": "day trip"
            },
            {
              "de": "machbar",
              "en": "doable"
            },
            {
              "de": "voller",
              "en": "more crowded"
            },
            {
              "de": "die Ruhe",
              "en": "quiet"
            },
            {
              "de": "planen",
              "en": "to plan"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Autostadt und Weinberg",
          "titleEn": "Between car city and vineyard",
          "lines": [
            {
              "who": "Gast",
              "de": "Stuttgart wirkt technisch. Wo wird Baden-Württemberg gemütlicher?",
              "en": "Stuttgart feels technical. Where does Baden-Württemberg get cosier?"
            },
            {
              "who": "Kellner",
              "de": "Im Gasthaus und an den Weinbergen – nicht im Showroom.",
              "en": "In the inn and at the vineyards – not in the showroom."
            },
            {
              "who": "Gast",
              "de": "Sollten wir Neuschwanstein von hier aus planen oder eher Freiburg?",
              "en": "Should we plan Neuschwanstein from here or rather Freiburg?"
            },
            {
              "who": "Kellner",
              "de": "Neuschwanstein ist weit. Für Baden-Württemberg eher Schwarzwald oder Heidelberg.",
              "en": "Neuschwanstein is far. For Baden-Württemberg rather the Black Forest or Heidelberg."
            },
            {
              "who": "Gast",
              "de": "Angenommen, wir wollen keine schwere Kost: Was statt Maultaschen?",
              "en": "Suppose we do not want heavy food: what instead of Maultaschen?"
            },
            {
              "who": "Kellner",
              "de": "Eine kleine Brotzeit mit Käse und Wein. Leicht und lokal.",
              "en": "A small snack with cheese and wine. Light and local."
            },
            {
              "who": "Gast",
              "de": "Wo sitzen Einheimische ohne Museumstouristen?",
              "en": "Where do locals sit without museum tourists?"
            },
            {
              "who": "Kellner",
              "de": "In Nebenstraßen, wo Spätzle nicht als Selfie-Gericht gilt.",
              "en": "In side streets where spaetzle does not count as a selfie dish."
            },
            {
              "who": "Gast",
              "de": "Nebenstraßen – verstanden.",
              "en": "Side streets – understood."
            }
          ],
          "vocab": [
            {
              "de": "gemütlich",
              "en": "cosy"
            },
            {
              "de": "weit",
              "en": "far"
            },
            {
              "de": "die Kost",
              "en": "food / fare"
            },
            {
              "de": "die Brotzeit",
              "en": "snack"
            },
            {
              "de": "gelten als",
              "en": "to count as"
            }
          ]
        },
        "C1": {
          "title": "Spätzle bestellen und den Schwarzwald planen",
          "titleEn": "Ordering spaetzle and planning the Black Forest",
          "lines": [
            {
              "who": "Gast",
              "de": "Ich hätte gern Käsespätzle – aber sagen Sie ehrlich: lohnt sich die Portion für zwei?",
              "en": "I would like cheese spaetzle – but tell me honestly: is the portion enough for two?"
            },
            {
              "who": "Kellnerin",
              "de": "Bei uns ja. Die Spätzle kommen frisch aus der Presse, und der Käse ist kräftig.",
              "en": "Here yes. The spaetzle come fresh from the press, and the cheese is strong."
            },
            {
              "who": "Gast",
              "de": "Wir haben nur einen Tag. Schwarzwald oder Heidelberg – was ist realistischer mit Kind?",
              "en": "We only have one day. Black Forest or Heidelberg – what is more realistic with a child?"
            },
            {
              "who": "Kellnerin",
              "de": "Heidelberg ist kürzer und klarer zu Fuß. Der Schwarzwald braucht Auto und Geduld.",
              "en": "Heidelberg is shorter and clearer on foot. The Black Forest needs a car and patience."
            },
            {
              "who": "Gast",
              "de": "Und Maultaschen zum Mitnehmen für unterwegs?",
              "en": "And maultaschen to take away for the road?"
            },
            {
              "who": "Kellnerin",
              "de": "Gern, in Brühe oder gebraten. Fürs Auto eher gebraten, sonst wird es nass.",
              "en": "Gladly, in broth or pan-fried. For the car rather pan-fried, otherwise it gets wet."
            },
            {
              "who": "Gast",
              "de": "Gut. Dann Heidelberg heute und Spätzle jetzt – das reicht als Plan.",
              "en": "Good. Then Heidelberg today and spaetzle now – that is enough of a plan."
            },
            {
              "who": "Kellnerin",
              "de": "Genau so machen es viele Familien aus dem Südwesten auch.",
              "en": "That is exactly how many families from the southwest do it too."
            }
          ],
          "vocab": [
            {
              "de": "die Presse",
              "en": "spaetzle press"
            },
            {
              "de": "kräftig",
              "en": "strong / robust"
            },
            {
              "de": "realistisch",
              "en": "realistic"
            },
            {
              "de": "zum Mitnehmen",
              "en": "to take away"
            },
            {
              "de": "gebraten",
              "en": "pan-fried"
            }
          ]
        },
        "C2": {
          "title": "Zwischen Museum und Weinberg in Stuttgart",
          "titleEn": "Between museum and vineyard in Stuttgart",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Nach dem Mercedes-Benz Museum fühlt sich die Stadt plötzlich sehr technisch an. Wo finde ich wieder Alltag?",
              "en": "After the Mercedes-Benz Museum the city suddenly feels very technical. Where do I find everyday life again?"
            },
            {
              "who": "Passant",
              "de": "Gehen Sie Richtung Weinberge über den Talkessel. Dort riechen Sie Erde statt Auspuff.",
              "en": "Head toward the vineyards above the basin. There you smell soil instead of exhaust."
            },
            {
              "who": "Besucherin",
              "de": "Lohnt sich das Porsche Museum noch am selben Tag, oder wird das zu viel Blech?",
              "en": "Is the Porsche Museum still worth it on the same day, or does that become too much metal?"
            },
            {
              "who": "Passant",
              "de": "Wenn Sie Technik wirklich mögen, ja. Sonst lieber Wilhelma oder ein Schwabenwirt mit Linsen und Spätzle.",
              "en": "If you really like technology, yes. Otherwise rather Wilhelma or a Swabian inn with lentils and spaetzle."
            },
            {
              "who": "Besucherin",
              "de": "Ich dachte, Stuttgart sei nur Autostadt. Die Steigungen überraschen mich.",
              "en": "I thought Stuttgart was only a car city. The slopes surprise me."
            },
            {
              "who": "Passant",
              "de": "Genau. Wer nur die Museen abfährt, verpasst, dass hier Leute bergauf zur Arbeit laufen.",
              "en": "Exactly. Anyone who only drives the museums misses that people here walk uphill to work."
            },
            {
              "who": "Besucherin",
              "de": "Dann streiche ich das zweite Museum und laufe erstmal nach oben.",
              "en": "Then I will drop the second museum and walk uphill first."
            },
            {
              "who": "Passant",
              "de": "Nehmen Sie Wasser mit. Die Aussicht entschädigt, der Anstieg nicht von allein.",
              "en": "Take water with you. The view makes up for it; the climb does not do that by itself."
            }
          ],
          "vocab": [
            {
              "de": "der Talkessel",
              "en": "basin / bowl (of a city)"
            },
            {
              "de": "der Auspuff",
              "en": "exhaust"
            },
            {
              "de": "abfahren",
              "en": "to drive through / tick off by car"
            },
            {
              "de": "bergauf",
              "en": "uphill"
            },
            {
              "de": "entschädigen",
              "en": "to make up for / compensate"
            }
          ]
        }
      }
    },
    "DE-BY": {
      "name": "Bayern",
      "nameEn": "Bavaria",
      "capital": "München (Munich)",
      "tagline": "The largest state: Alps, fairy-tale castles and beer gardens.",
      "taglineDe": "Das größte Bundesland: Alpen, Märchenschlösser und Biergärten.",
      "sights": [
        {
          "name": "Schloss Neuschwanstein",
          "en": "Neuschwanstein Castle",
          "img": "images/sights/schloss-neuschwanstein.jpg",
          "note": "King Ludwig II’s fairy-tale castle near Füssen in the Allgäu Alps.",
          "noteDe": "Das Märchenschloss von König Ludwig II. bei Füssen in den Allgäuer Alpen."
        },
        {
          "name": "Zugspitze",
          "en": "Zugspitze",
          "img": "images/sights/zugspitze.jpg",
          "note": "Germany’s highest mountain (2,962 m), on the Austrian border.",
          "noteDe": "Deutschlands höchster Berg (2.962 m), an der Grenze zu Österreich."
        },
        {
          "name": "Rothenburg ob der Tauber",
          "en": "Rothenburg",
          "img": "images/sights/rothenburg-ob-der-tauber.jpg",
          "note": "Medieval walled town on the Romantic Road, with the Käthe-Wohlfahrt Christmas shop.",
          "noteDe": "Mittelalterliche ummauerte Stadt an der Romantischen Straße, mit dem Weihnachtsgeschäft Käthe Wohlfahrt."
        },
        {
          "name": "München",
          "en": "Munich",
          "img": "images/sights/muenchen.jpg",
          "note": "The state capital, home of Oktoberfest, Marienplatz and the English Garden.",
          "noteDe": "Die Landeshauptstadt, Heimat von Oktoberfest, Marienplatz und Englischem Garten."
        }
      ],
      "food": [
        {
          "name": "Weißwurst",
          "en": "white veal sausage",
          "img": "images/food/weisswurst.jpg",
          "note": "Mild veal sausage, traditionally eaten before noon with sweet mustard and a pretzel.",
          "noteDe": "Milde Kalbswurst, traditionell vor zwölf Uhr mit süßem Senf und einer Brezn gegessen."
        },
        {
          "name": "Brezn",
          "en": "pretzel",
          "img": "images/food/brezn.jpg",
          "note": "The Bavarian pretzel with its dark, glossy crust and coarse salt.",
          "noteDe": "Die bayerische Brezn mit dunkler, glänzender Kruste und grobem Salz."
        },
        {
          "name": "Obatzda",
          "en": "cheese spread",
          "img": "images/food/obatzda.jpg",
          "note": "Creamy spread of Camembert, butter, paprika and onion, a beer-garden classic.",
          "noteDe": "Cremiger Aufstrich aus Camembert, Butter, Paprika und Zwiebel, ein Klassiker im Biergarten."
        },
        {
          "name": "Schweinshaxe",
          "en": "pork knuckle",
          "img": "images/food/schweinshaxe.jpg",
          "note": "Roasted pork knuckle with crispy skin, served with dumplings and beer.",
          "noteDe": "Gebratene Schweinshaxe mit knuspriger Haut, mit Knödeln und Bier."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Im Biergarten",
          "titleEn": "In a beer garden",
          "lines": [
            {
              "who": "Kellnerin",
              "de": "Grüß Gott! Was darf ich Ihnen bringen?",
              "en": "Hello! What can I bring you?"
            },
            {
              "who": "Gast",
              "de": "Zwei Weißwürste mit einer Brezn, bitte.",
              "en": "Two Weißwurst with a pretzel, please."
            },
            {
              "who": "Kellnerin",
              "de": "Und zu trinken?",
              "en": "And to drink?"
            },
            {
              "who": "Gast",
              "de": "Eine Apfelschorle, bitte.",
              "en": "An apple spritzer, please."
            },
            {
              "who": "Kellnerin",
              "de": "Gern. Kommt sofort!",
              "en": "Sure. Coming right up!"
            },
            {
              "who": "Gast",
              "de": "Danke schön!",
              "en": "Thank you very much!"
            }
          ],
          "vocab": [
            {
              "de": "Grüß Gott!",
              "en": "Hello! (southern German greeting)"
            },
            {
              "de": "der Biergarten",
              "en": "beer garden"
            },
            {
              "de": "die Brezn",
              "en": "pretzel (Bavarian word)"
            },
            {
              "de": "die Apfelschorle",
              "en": "apple juice mixed with sparkling water"
            },
            {
              "de": "Kommt sofort!",
              "en": "Coming right up!"
            },
            {
              "de": "zu trinken",
              "en": "to drink"
            }
          ]
        },
        "A2": {
          "title": "Im Biergarten nachfragen",
          "titleEn": "Asking in the beer garden",
          "lines": [
            {
              "who": "Gast",
              "de": "Entschuldigung, ist der Biergarten noch geöffnet?",
              "en": "Excuse me, is the beer garden still open?"
            },
            {
              "who": "Kellnerin",
              "de": "Ja, bis spät. Setzen Sie sich ruhig.",
              "en": "Yes, until late. Please take a seat."
            },
            {
              "who": "Gast",
              "de": "Eine Schweinshaxe und eine Brezn, bitte.",
              "en": "One pork knuckle and one pretzel, please."
            },
            {
              "who": "Kellnerin",
              "de": "Und zu trinken? Ein Maß?",
              "en": "And to drink? A Maß?"
            },
            {
              "who": "Gast",
              "de": "Eine Maß und ein Radler.",
              "en": "One Maß and one shandy."
            },
            {
              "who": "Kellnerin",
              "de": "Die Haxe braucht etwas länger.",
              "en": "The knuckle takes a little longer."
            },
            {
              "who": "Gast",
              "de": "Kein Problem, wir haben Zeit.",
              "en": "No problem, we have time."
            }
          ],
          "vocab": [
            {
              "de": "der Biergarten",
              "en": "beer garden"
            },
            {
              "de": "die Schweinshaxe",
              "en": "pork knuckle"
            },
            {
              "de": "die Brezn",
              "en": "pretzel"
            },
            {
              "de": "das Maß",
              "en": "liter beer mug"
            },
            {
              "de": "das Radler",
              "en": "shandy"
            }
          ]
        },
        "B1": {
          "title": "Schloss und Biergarten an einem Tag",
          "titleEn": "Castle and beer garden in one day",
          "lines": [
            {
              "who": "Gast",
              "de": "Wir möchten Neuschwanstein sehen und abends noch in einen Biergarten. Schaffen wir das?",
              "en": "We want to see Neuschwanstein and still go to a beer garden in the evening. Can we manage that?"
            },
            {
              "who": "Kellnerin",
              "de": "Ja, wenn Sie früh starten. Für das Schloss brauchen Sie oft ein Zeitfenster.",
              "en": "Yes if you start early. For the castle you often need a time slot."
            },
            {
              "who": "Gast",
              "de": "Sollten wir die Zugspitze auf denselben Tag legen?",
              "en": "Should we put the Zugspitze on the same day?"
            },
            {
              "who": "Kellnerin",
              "de": "Besser nicht. Das wäre stressig. Berge für einen zweiten Tag.",
              "en": "Better not. That would be stressful. Mountains for a second day."
            },
            {
              "who": "Gast",
              "de": "Ist die Haxe sehr reichhaltig?",
              "en": "Is the knuckle very rich?"
            },
            {
              "who": "Kellnerin",
              "de": "Ja. Viele teilen sie oder nehmen vorher nur eine Brezn.",
              "en": "Yes. Many share it or only have a pretzel beforehand."
            },
            {
              "who": "Gast",
              "de": "Dann teilen wir und halten den Abend locker.",
              "en": "Then we will share and keep the evening relaxed."
            },
            {
              "who": "Kellnerin",
              "de": "Genau so macht Bayern Spaß.",
              "en": "That is exactly how Bavaria is fun."
            }
          ],
          "vocab": [
            {
              "de": "schaffen",
              "en": "to manage"
            },
            {
              "de": "das Zeitfenster",
              "en": "time slot"
            },
            {
              "de": "stressig",
              "en": "stressful"
            },
            {
              "de": "reichhaltig",
              "en": "rich"
            },
            {
              "de": "locker",
              "en": "relaxed"
            }
          ]
        },
        "B2": {
          "title": "Märchenschloss oder Bergpanorama",
          "titleEn": "Fairy-tale castle or mountain panorama",
          "lines": [
            {
              "who": "Gast",
              "de": "Wir können nicht beides ausführlich machen: Neuschwanstein oder Zugspitze – wofür würden Sie sich entscheiden?",
              "en": "We cannot do both in depth: Neuschwanstein or Zugspitze – which would you choose?"
            },
            {
              "who": "Kellnerin",
              "de": "Für Architektur das Schloss. Für Weite und Luft den Berg.",
              "en": "For architecture the castle. For expanse and air the mountain."
            },
            {
              "who": "Gast",
              "de": "Bei wechselhaftem Wetter wäre das Schloss sicherer, oder?",
              "en": "In changeable weather the castle would be safer, right?"
            },
            {
              "who": "Kellnerin",
              "de": "Richtig. Auf dem Berg verdirbt ein Wolkenmeer schnell die Sicht.",
              "en": "Right. On the mountain a sea of clouds quickly spoils the view."
            },
            {
              "who": "Gast",
              "de": "Angenommen, wir wählen Neuschwanstein: Lohnt Rothenburg noch am selben Tag?",
              "en": "Assuming we choose Neuschwanstein: is Rothenburg still worth it the same day?"
            },
            {
              "who": "Kellnerin",
              "de": "Nur wenn Sie spät ankommen und Nacht mögen. Sonst wird es gehetzt.",
              "en": "Only if you arrive late and like the night. Otherwise it becomes rushed."
            },
            {
              "who": "Gast",
              "de": "Wir wollen Weißwurst und Brezn ohne Touristenfalle.",
              "en": "We want Weisswurst and pretzel without a tourist trap."
            },
            {
              "who": "Kellnerin",
              "de": "Fragen Sie nach einem Wirtshaus abseits der Schlossstraße.",
              "en": "Ask for an inn off the castle road."
            },
            {
              "who": "Gast",
              "de": "Danke – Tiefe statt Menge.",
              "en": "Thanks – depth instead of quantity."
            }
          ],
          "vocab": [
            {
              "de": "ausführlich",
              "en": "in depth"
            },
            {
              "de": "wechselhaft",
              "en": "changeable"
            },
            {
              "de": "verderben",
              "en": "to spoil"
            },
            {
              "de": "gehetzt",
              "en": "rushed"
            },
            {
              "de": "abseits",
              "en": "off"
            }
          ]
        },
        "C1": {
          "title": "Neuschwanstein mit knapper Zeit",
          "titleEn": "Neuschwanstein with little time",
          "lines": [
            {
              "who": "Touristin",
              "de": "Wir wollen Neuschwanstein sehen, haben aber nur einen Nachmittag. Online-Tickets sind ausverkauft.",
              "en": "We want to see Neuschwanstein but only have one afternoon. Online tickets are sold out."
            },
            {
              "who": "Mitarbeiter",
              "de": "Ohne Zeitfenster kommen Sie kaum in die Innenräume. Den Hof und die Aussicht schaffen Sie trotzdem.",
              "en": "Without a time slot you hardly get into the interior. You can still manage the courtyard and the view."
            },
            {
              "who": "Touristin",
              "de": "Ist Rothenburg am selben Tag noch sinnvoll, oder wird das Stress?",
              "en": "Is Rothenburg still sensible on the same day, or does that become stressful?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Stress. Rothenburg braucht Ruhe und Abendlicht. Heute lieber Füssen und die Schlucht.",
              "en": "Stress. Rothenburg needs calm and evening light. Today better Füssen and the gorge."
            },
            {
              "who": "Touristin",
              "de": "Unser Kind wird ungeduldig. Gibt es unterwegs etwas Warmes außer Souvenirbrezn?",
              "en": "Our child is getting impatient. Is there anything warm along the way besides souvenir pretzels?"
            },
            {
              "who": "Mitarbeiter",
              "de": "In Hohenschwangau gibt es einfache Gasthäuser mit Weißwurst bis mittags – danach eher Schweinernes.",
              "en": "In Hohenschwangau there are simple inns with Weisswurst until midday – after that rather pork dishes."
            },
            {
              "who": "Touristin",
              "de": "Also: Schloss von außen, kurzer Spaziergang, warm essen, Rothenburg verschieben.",
              "en": "So: castle from outside, short walk, eat something warm, postpone Rothenburg."
            },
            {
              "who": "Mitarbeiter",
              "de": "Das ist der vernünftige Plan. Die Zugspitze lassen Sie bei dem Zeitdruck sowieso weg.",
              "en": "That is the sensible plan. Skip the Zugspitze anyway with that time pressure."
            }
          ],
          "vocab": [
            {
              "de": "das Zeitfenster",
              "en": "time slot"
            },
            {
              "de": "die Innenräume",
              "en": "interior rooms"
            },
            {
              "de": "ungeduldig",
              "en": "impatient"
            },
            {
              "de": "verschieben",
              "en": "to postpone"
            },
            {
              "de": "der Zeitdruck",
              "en": "time pressure"
            }
          ]
        },
        "C2": {
          "title": "Bayern jenseits von Schloss und Maß",
          "titleEn": "Bavaria beyond castle and stein",
          "lines": [
            {
              "who": "Reisende",
              "de": "Ich kenne Bayern vor allem von Neuschwanstein und Oktoberfest-Fotos. Was halten Einheimische davon?",
              "en": "I know Bavaria mainly from Neuschwanstein and Oktoberfest photos. What do locals make of that?"
            },
            {
              "who": "Wirt",
              "de": "Beides gehört dazu, aber es ist nicht der Alltag. Alltag ist früher Feierabend, Dialekt und ernst genommene Brezn.",
              "en": "Both belong to it, but that is not everyday life. Everyday life is an early end to the workday, dialect, and pretzels taken seriously."
            },
            {
              "who": "Reisende",
              "de": "Würden Sie Obatzda einem Gast empfehlen, der starken Käse nicht mag?",
              "en": "Would you recommend Obatzda to a guest who does not like strong cheese?"
            },
            {
              "who": "Wirt",
              "de": "Eher nicht. Dann besser milde Weißwurst mit süßem Senf – und erklären, dass man die Haut nicht mitisst.",
              "en": "Rather not. Then better mild Weisswurst with sweet mustard – and explain that you do not eat the skin."
            },
            {
              "who": "Reisende",
              "de": "Für einen zweiten Besuch: Alpen oder fränkische Altstadt?",
              "en": "For a second visit: Alps or a Franconian old town?"
            },
            {
              "who": "Wirt",
              "de": "Wenn Sie Wandern mögen, Alpen. Wenn Sie Geschichte und Wein wollen, Franken. Beides in einem Wochenende ist unehrlich.",
              "en": "If you like hiking, the Alps. If you want history and wine, Franconia. Doing both in one weekend is dishonest."
            },
            {
              "who": "Reisende",
              "de": "Unehrlich – das ist ein hartes Wort für einen Reiseplan.",
              "en": "Dishonest – that is a harsh word for a travel plan."
            },
            {
              "who": "Wirt",
              "de": "Hart, aber hilfreich. Wer hetzt, sieht nur Fassaden und vergisst den Senf auf dem Teller.",
              "en": "Harsh, but helpful. Anyone who rushes only sees façades and forgets the mustard on the plate."
            }
          ],
          "vocab": [
            {
              "de": "der Feierabend",
              "en": "end of the workday"
            },
            {
              "de": "mild",
              "en": "mild"
            },
            {
              "de": "die Haut",
              "en": "skin (of a sausage)"
            },
            {
              "de": "unehrlich",
              "en": "dishonest"
            },
            {
              "de": "hetzen",
              "en": "to rush"
            }
          ]
        }
      }
    },
    "DE-BE": {
      "name": "Berlin",
      "nameEn": "Berlin",
      "capital": "Berlin (Stadtstaat · city-state)",
      "tagline": "The capital and a city-state: history, museums and street food.",
      "taglineDe": "Die Hauptstadt und ein Stadtstaat: Geschichte, Museen und Straßenessen.",
      "sights": [
        {
          "name": "Brandenburger Tor",
          "en": "Brandenburg Gate",
          "img": "images/sights/brandenburger-tor.jpg",
          "note": "Berlin’s most famous landmark and a symbol of German reunification.",
          "noteDe": "Berlins berühmtestes Wahrzeichen und ein Symbol der deutschen Wiedervereinigung."
        },
        {
          "name": "Reichstagsgebäude",
          "en": "Reichstag Building",
          "img": "images/sights/reichstagsgebaeude.jpg",
          "note": "Seat of the German parliament (Bundestag), with a glass dome visitors can walk up.",
          "noteDe": "Sitz des Deutschen Bundestages, mit einer Glaskuppel, die Besucher hinaufgehen können."
        },
        {
          "name": "Museumsinsel",
          "en": "Museum Island",
          "img": "images/sights/museumsinsel.jpg",
          "note": "UNESCO-listed island in the Spree with five museums, including the Pergamon Museum.",
          "noteDe": "UNESCO-Welterbe: Insel in der Spree mit fünf Museen, darunter dem Pergamonmuseum."
        },
        {
          "name": "East Side Gallery",
          "en": "East Side Gallery",
          "img": "images/sights/east-side-gallery.jpg",
          "note": "The longest surviving stretch of the Berlin Wall, painted by artists.",
          "noteDe": "Das längste erhaltene Stück der Berliner Mauer, von Künstlern bemalt."
        }
      ],
      "food": [
        {
          "name": "Currywurst",
          "en": "currywurst",
          "img": "images/food/currywurst.jpg",
          "note": "Sliced pork sausage with curry ketchup and curry powder, usually with chips. Invented in Berlin in 1949.",
          "noteDe": "Geschnittene Schweinswurst mit Curryketchup und Currypulver, meist mit Pommes. 1949 in Berlin erfunden."
        },
        {
          "name": "Berliner Pfannkuchen",
          "en": "jam doughnut",
          "img": "images/food/berliner-pfannkuchen.jpg",
          "note": "Jam-filled doughnut; in Berlin a doughnut is called “Pfannkuchen”.",
          "noteDe": "Mit Marmelade gefüllter Krapfen; in Berlin heißt ein Berliner „Pfannkuchen“."
        },
        {
          "name": "Döner Kebab",
          "en": "döner kebab",
          "img": "images/food/doener-kebab.jpg",
          "note": "The döner sandwich in bread became popular across Germany from West Berlin.",
          "noteDe": "Das Döner-Sandwich im Brot wurde von West-Berlin aus in ganz Deutschland bekannt."
        }
      ],
      "conversations": {
        "A1": {
          "title": "An der Currywurst-Bude",
          "titleEn": "At a currywurst stand",
          "lines": [
            {
              "who": "Verkäufer",
              "de": "Hallo! Was bekommen Sie?",
              "en": "Hello! What can I get you?"
            },
            {
              "who": "Kundin",
              "de": "Eine Currywurst mit Pommes, bitte.",
              "en": "One currywurst with chips, please."
            },
            {
              "who": "Verkäufer",
              "de": "Mit Darm oder ohne Darm?",
              "en": "With casing or without casing?"
            },
            {
              "who": "Kundin",
              "de": "Ohne Darm, bitte. Und eine Cola.",
              "en": "Without casing, please. And a cola."
            },
            {
              "who": "Verkäufer",
              "de": "Gern. Sonst noch etwas?",
              "en": "Sure. Anything else?"
            },
            {
              "who": "Kundin",
              "de": "Nein, danke. Das ist alles.",
              "en": "No, thanks. That’s all."
            }
          ],
          "vocab": [
            {
              "de": "die Bude",
              "en": "snack stand / kiosk"
            },
            {
              "de": "die Pommes",
              "en": "chips / fries"
            },
            {
              "de": "der Darm",
              "en": "casing (of a sausage)"
            },
            {
              "de": "Was bekommen Sie?",
              "en": "What can I get you?"
            },
            {
              "de": "Sonst noch etwas?",
              "en": "Anything else?"
            },
            {
              "de": "Das ist alles.",
              "en": "That’s all."
            }
          ]
        },
        "A2": {
          "title": "An der Currywurst-Bude",
          "titleEn": "At the currywurst stand",
          "lines": [
            {
              "who": "Kundin",
              "de": "Eine Currywurst ohne Darm, bitte.",
              "en": "One currywurst without skin, please."
            },
            {
              "who": "Verkäufer",
              "de": "Scharf oder mild?",
              "en": "Hot or mild?"
            },
            {
              "who": "Kundin",
              "de": "Mittel. Und Pommes dazu?",
              "en": "Medium. And chips with it?"
            },
            {
              "who": "Verkäufer",
              "de": "Klar. Rot-weiß?",
              "en": "Sure. Red-white ketchup-mayo?"
            },
            {
              "who": "Kundin",
              "de": "Nur Ketchup. Kann man hier auch sitzen?",
              "en": "Ketchup only. Can one also sit here?"
            },
            {
              "who": "Verkäufer",
              "de": "Zwei Stehtische – oder mitnehmen in den Park.",
              "en": "Two high tables – or take away into the park."
            },
            {
              "who": "Kundin",
              "de": "Stehtisch reicht. Danke!",
              "en": "A high table is enough. Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "ohne Darm",
              "en": "without skin"
            },
            {
              "de": "scharf",
              "en": "hot / spicy"
            },
            {
              "de": "die Pommes",
              "en": "chips / fries"
            },
            {
              "de": "mitnehmen",
              "en": "to take away"
            },
            {
              "de": "der Stehtisch",
              "en": "high table"
            }
          ]
        },
        "B1": {
          "title": "Imbiss, Tor und Kuppel",
          "titleEn": "Snack stand, gate and dome",
          "lines": [
            {
              "who": "Kundin",
              "de": "Wir waren am Brandenburger Tor. Ist Currywurst danach eine gute Idee?",
              "en": "We were at the Brandenburg Gate. Is currywurst a good idea afterwards?"
            },
            {
              "who": "Verkäufer",
              "de": "Die beste. Hunger nach Sightseeing ist unser Geschäftsmodell.",
              "en": "The best. Hunger after sightseeing is our business model."
            },
            {
              "who": "Kundin",
              "de": "Sollte man den Reichstag vorher buchen?",
              "en": "Should one book the Reichstag beforehand?"
            },
            {
              "who": "Verkäufer",
              "de": "Unbedingt. Ohne Anmeldung keine Kuppel.",
              "en": "Absolutely. Without registration no dome."
            },
            {
              "who": "Kundin",
              "de": "Gibt es Buletten auch bei Ihnen?",
              "en": "Do you also have Buletten?"
            },
            {
              "who": "Verkäufer",
              "de": "Nein, nur Wurst. Buletten zwei Straßen weiter.",
              "en": "No, only sausage. Buletten two streets further."
            },
            {
              "who": "Kundin",
              "de": "Dann heute Wurst, morgen Bulette.",
              "en": "Then sausage today, Bulette tomorrow."
            },
            {
              "who": "Verkäufer",
              "de": "Solide Berliner Planung.",
              "en": "Solid Berlin planning."
            }
          ],
          "vocab": [
            {
              "de": "das Geschäftsmodell",
              "en": "business model"
            },
            {
              "de": "unbedingt",
              "en": "absolutely"
            },
            {
              "de": "die Anmeldung",
              "en": "registration"
            },
            {
              "de": "solide",
              "en": "solid"
            },
            {
              "de": "die Planung",
              "en": "planning"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Soße und Symbolen",
          "titleEn": "Between sauce and symbols",
          "lines": [
            {
              "who": "Kundin",
              "de": "Berliner Symbole sind groß. Hilft Currywurst gegen den Überschwang?",
              "en": "Berlin symbols are big. Does currywurst help against the excess?"
            },
            {
              "who": "Verkäufer",
              "de": "Ja. Die Soße holt einen zurück auf den Boden der Tatsache.",
              "en": "Yes. The sauce brings you back down to earth."
            },
            {
              "who": "Kundin",
              "de": "Ist „ohne Darm“ wirklich die Berliner Art?",
              "en": "Is “without skin” really the Berlin way?"
            },
            {
              "who": "Verkäufer",
              "de": "Für viele ja. Mit Darm auch okay – wir streiten gern.",
              "en": "For many yes. With skin also fine – we like to argue."
            },
            {
              "who": "Kundin",
              "de": "Angenommen, es regnet auf den Stehtisch?",
              "en": "Suppose it rains on the high table?"
            },
            {
              "who": "Verkäufer",
              "de": "Schirm auf oder mitnehmen. Der Park verzeiht Soße.",
              "en": "Umbrella up or take away. The park forgives sauce."
            },
            {
              "who": "Kundin",
              "de": "Wo essen Berliner ohne Touristenpreis?",
              "en": "Where do Berliners eat without tourist prices?"
            },
            {
              "who": "Verkäufer",
              "de": "Nicht direkt am Tor – eine Station weiter mit der U-Bahn.",
              "en": "Not right at the Gate – one U-Bahn stop further."
            },
            {
              "who": "Kundin",
              "de": "Eine Station weiter – klar.",
              "en": "One stop further – clear."
            }
          ],
          "vocab": [
            {
              "de": "der Überschwang",
              "en": "excess"
            },
            {
              "de": "die Tatsache",
              "en": "fact"
            },
            {
              "de": "streiten",
              "en": "to argue"
            },
            {
              "de": "verzeihen",
              "en": "to forgive"
            },
            {
              "de": "der Preis",
              "en": "price"
            }
          ]
        },
        "C1": {
          "title": "Currywurst und Ticketchaos am Imbiss",
          "titleEn": "Currywurst and ticket chaos at the snack stand",
          "lines": [
            {
              "who": "Kunde",
              "de": "Eine Currywurst scharf, dazu Pommes. Und eine kurze Frage: lohnt die Museumsinsel-Karte für nur zwei Museen?",
              "en": "One currywurst hot, plus fries. And a quick question: is the Museum Island ticket worth it for only two museums?"
            },
            {
              "who": "Verkäuferin",
              "de": "Wenn Sie Pergamon und Neues Museum meinen – ja. Sonst Einzelkarten.",
              "en": "If you mean the Pergamon and the Neues Museum – yes. Otherwise single tickets."
            },
            {
              "who": "Kunde",
              "de": "Pergamon ist doch teilweise geschlossen, oder?",
              "en": "The Pergamon is partly closed, though, right?"
            },
            {
              "who": "Verkäuferin",
              "de": "Stimmt, Teile sind ausgelagert. Prüfen Sie vorher online, sonst stehen Sie vor Absperrband.",
              "en": "True, parts are relocated. Check online beforehand, otherwise you will stand in front of barrier tape."
            },
            {
              "who": "Kunde",
              "de": "Mein Deutsch ist okay, aber die Durchsagen in der U-Bahn verstehe ich nur halb.",
              "en": "My German is okay, but I only half understand the announcements on the U-Bahn."
            },
            {
              "who": "Verkäuferin",
              "de": "Schauen Sie auf die Anzeigetafel. Die Linie und die Endstation reichen meist.",
              "en": "Look at the display board. The line and the terminus are usually enough."
            },
            {
              "who": "Kunde",
              "de": "Danke. Und die Currywurst – mit Darm oder ohne?",
              "en": "Thanks. And the currywurst – with casing or without?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ohne ist hier Standard. Mit Darm sagen Sie extra.",
              "en": "Without is standard here. With casing you say so specially."
            }
          ],
          "vocab": [
            {
              "de": "auslagern",
              "en": "to relocate / move off-site"
            },
            {
              "de": "das Absperrband",
              "en": "barrier tape"
            },
            {
              "de": "die Durchsage",
              "en": "announcement"
            },
            {
              "de": "die Endstation",
              "en": "terminus"
            },
            {
              "de": "der Darm",
              "en": "casing (sausage)"
            }
          ]
        },
        "C2": {
          "title": "Kiez statt Checkliste in Berlin",
          "titleEn": "Neighbourhood instead of checklist in Berlin",
          "lines": [
            {
              "who": "Tourist",
              "de": "Ich habe Brandenburger Tor, Reichstag und East Side Gallery hinter mir. Irgendwie fühle ich mich trotzdem leer.",
              "en": "I have the Brandenburg Gate, Reichstag and East Side Gallery behind me. Somehow I still feel empty."
            },
            {
              "who": "Berliner",
              "de": "Weil Sie Motive gesammelt haben, keine Nachmittage. Bleiben Sie mal in einem Kiez ohne Sehenswürdigkeitenliste.",
              "en": "Because you collected motifs, not afternoons. Stay in a neighbourhood without a sights list for once."
            },
            {
              "who": "Tourist",
              "de": "Zum Beispiel?",
              "en": "For example?"
            },
            {
              "who": "Berliner",
              "de": "Prenzlauer Berg ohne Tour, oder ein Stück Spreeweg ohne Selfie-Stopp. Und essen Sie Buletten in einer Kneipe, nicht am Tor.",
              "en": "Prenzlauer Berg without a tour, or a stretch of the Spree path without a selfie stop. And eat Buletten in a pub, not at the Gate."
            },
            {
              "who": "Tourist",
              "de": "Die Currywurst war gut – aber fühlt sich wie Pflichtprogramm an.",
              "en": "The currywurst was good – but it feels like a required programme."
            },
            {
              "who": "Berliner",
              "de": "Dann war sie Pflicht. Nächstes Mal bestellen Sie, worauf Sie Lust haben, nicht worauf die Broschüre Lust hat.",
              "en": "Then it was an obligation. Next time order what you feel like, not what the brochure feels like."
            },
            {
              "who": "Tourist",
              "de": "Hört sich einfach an, ist aber schwer, wenn man Angst hat, etwas zu verpassen.",
              "en": "Sounds simple, but it is hard when you are afraid of missing something."
            },
            {
              "who": "Berliner",
              "de": "In Berlin verpasst man immer etwas. Das gehört dazu – sonst wird die Stadt nur Kulisse.",
              "en": "In Berlin you always miss something. That is part of it – otherwise the city becomes only a backdrop."
            },
            {
              "who": "Tourist",
              "de": "Dann streiche ich den Fernsehturm und setze mich einfach an die Spree.",
              "en": "Then I will drop the TV Tower and simply sit by the Spree."
            }
          ],
          "vocab": [
            {
              "de": "der Kiez",
              "en": "neighbourhood (Berlin)"
            },
            {
              "de": "das Motiv",
              "en": "motif / photo subject"
            },
            {
              "de": "das Pflichtprogramm",
              "en": "required programme"
            },
            {
              "de": "verpassen",
              "en": "to miss"
            },
            {
              "de": "die Kulisse",
              "en": "backdrop"
            }
          ]
        }
      }
    },
    "DE-BB": {
      "name": "Brandenburg",
      "nameEn": "Brandenburg",
      "capital": "Potsdam",
      "tagline": "Surrounds Berlin: Prussian palaces, lakes and the Spreewald.",
      "taglineDe": "Rund um Berlin: preußische Schlösser, Seen und der Spreewald.",
      "sights": [
        {
          "name": "Park Sanssouci",
          "en": "Sanssouci Park, Potsdam",
          "img": "images/sights/park-sanssouci.jpg",
          "note": "UNESCO-listed palace and park of Frederick the Great.",
          "noteDe": "UNESCO-Welterbe: Schloss und Park von Friedrich dem Großen."
        },
        {
          "name": "Spreewald",
          "en": "Spree Forest",
          "img": "images/sights/spreewald.jpg",
          "note": "Biosphere reserve of canals and villages southeast of Berlin, explored by punt boat (Kahn).",
          "noteDe": "Biosphärenreservat mit Kanälen und Dörfern südöstlich von Berlin, erkundet mit dem Kahn."
        },
        {
          "name": "Schloss Cecilienhof",
          "en": "Cecilienhof Palace",
          "img": "images/sights/schloss-cecilienhof.jpg",
          "note": "Country house in Potsdam where the 1945 Potsdam Conference took place.",
          "noteDe": "Landhaus in Potsdam, in dem 1945 die Potsdamer Konferenz stattfand."
        },
        {
          "name": "Filmpark Babelsberg",
          "en": "Babelsberg film studios",
          "img": "images/sights/filmpark-babelsberg.jpg",
          "note": "Theme park at one of Europe’s oldest large film studio sites, in Potsdam.",
          "noteDe": "Themenpark auf dem Gelände eines der ältesten großen Filmstudios Europas, in Potsdam."
        }
      ],
      "food": [
        {
          "name": "Spreewälder Gurken",
          "en": "Spreewald gherkins",
          "img": "images/food/spreewaelder-gurken.jpg",
          "note": "Pickled gherkins from the Spreewald, a protected regional speciality.",
          "noteDe": "Eingelegte Gurken aus dem Spreewald, eine geschützte regionale Spezialität."
        },
        {
          "name": "Spreewälder Leinöl",
          "en": "Spreewald linseed oil",
          "img": "images/food/spreewaelder-leinoel.jpg",
          "note": "Linseed oil eaten with potatoes and quark – a simple regional classic.",
          "noteDe": "Leinöl zu Kartoffeln und Quark – ein einfacher regionaler Klassiker."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Eine Kahnfahrt im Spreewald",
          "titleEn": "A punt-boat trip in the Spreewald",
          "lines": [
            {
              "who": "Touristin",
              "de": "Guten Tag! Wann fährt das nächste Boot?",
              "en": "Hello! When does the next boat leave?"
            },
            {
              "who": "Fährmann",
              "de": "In zehn Minuten. Wie viele Personen?",
              "en": "In ten minutes. How many people?"
            },
            {
              "who": "Touristin",
              "de": "Drei Personen: meine Frau, unsere Tochter und ich.",
              "en": "Three people: my wife, our daughter and me."
            },
            {
              "who": "Fährmann",
              "de": "Die Fahrt dauert zwei Stunden.",
              "en": "The trip takes two hours."
            },
            {
              "who": "Touristin",
              "de": "Gut, drei Tickets, bitte.",
              "en": "Good, three tickets, please."
            },
            {
              "who": "Fährmann",
              "de": "Gern. Willkommen im Spreewald!",
              "en": "Sure. Welcome to the Spreewald!"
            }
          ],
          "vocab": [
            {
              "de": "der Kahn",
              "en": "punt boat (flat Spreewald boat)"
            },
            {
              "de": "das Boot",
              "en": "boat"
            },
            {
              "de": "Wie viele Personen?",
              "en": "How many people?"
            },
            {
              "de": "die Fahrt",
              "en": "trip / ride"
            },
            {
              "de": "dauern",
              "en": "to last / take (time)"
            },
            {
              "de": "das Ticket",
              "en": "ticket"
            }
          ]
        },
        "A2": {
          "title": "Vor der Kahnfahrt im Spreewald",
          "titleEn": "Before a Spreewald boat trip",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung, wann fährt der nächste Kahn?",
              "en": "Excuse me, when does the next boat leave?"
            },
            {
              "who": "Fährmann",
              "de": "In zwanzig Minuten. Tickets hier bei mir.",
              "en": "In twenty minutes. Tickets with me here."
            },
            {
              "who": "Touristin",
              "de": "Ist die Tour auch bei Wind okay?",
              "en": "Is the tour okay in wind too?"
            },
            {
              "who": "Fährmann",
              "de": "Leichter Wind ja. Bei Sturm fallen Touren aus.",
              "en": "Light wind yes. In storms tours are cancelled."
            },
            {
              "who": "Touristin",
              "de": "Kann man Spreewaldgurken an Bord essen?",
              "en": "Can one eat Spreewald gherkins on board?"
            },
            {
              "who": "Fährmann",
              "de": "Besser vorher oder nachher – auf dem Kahn ist es eng.",
              "en": "Better before or after – on the boat it is tight."
            },
            {
              "who": "Touristin",
              "de": "Dann kaufe ich danach welche. Danke!",
              "en": "Then I will buy some afterwards. Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "der Kahn",
              "en": "punt / flat boat"
            },
            {
              "de": "ausfallen",
              "en": "to be cancelled"
            },
            {
              "de": "die Gurke",
              "en": "gherkin"
            },
            {
              "de": "an Bord",
              "en": "on board"
            },
            {
              "de": "eng",
              "en": "tight"
            }
          ]
        },
        "B1": {
          "title": "Kahn, Gurken und Schlosspark",
          "titleEn": "Boat, gherkins and palace park",
          "lines": [
            {
              "who": "Touristin",
              "de": "Wir wollen Kahnfahrt und später nach Potsdam. Schaffen wir beides?",
              "en": "We want a boat trip and later Potsdam. Can we manage both?"
            },
            {
              "who": "Fährmann",
              "de": "Nur mit früher Kahnfahrt. Potsdam braucht eigenen Nachmittag.",
              "en": "Only with an early boat trip. Potsdam needs its own afternoon."
            },
            {
              "who": "Touristin",
              "de": "Sind die Fließe flach? Können Kinder mit?",
              "en": "Are the waterways shallow? Can children come?"
            },
            {
              "who": "Fährmann",
              "de": "Flach ja. Schwimmwesten gibt es. Kinder gern, wenn sie still sitzen.",
              "en": "Shallow yes. Life jackets available. Children welcome if they sit still."
            },
            {
              "who": "Touristin",
              "de": "Was essen Leute nach der Tour typisch?",
              "en": "What do people typically eat after the tour?"
            },
            {
              "who": "Fährmann",
              "de": "Gurken, Brot, Quark – oder Fisch in Lübbenau.",
              "en": "Gherkins, bread, quark – or fish in Lübbenau."
            },
            {
              "who": "Touristin",
              "de": "Gurken und Brot klingt gut.",
              "en": "Gherkins and bread sounds good."
            },
            {
              "who": "Fährmann",
              "de": "Das ist Spreewald pur.",
              "en": "That is Spreewald pure."
            }
          ],
          "vocab": [
            {
              "de": "schaffen",
              "en": "to manage"
            },
            {
              "de": "das Fließ",
              "en": "waterway"
            },
            {
              "de": "die Schwimmweste",
              "en": "life jacket"
            },
            {
              "de": "typisch",
              "en": "typically"
            },
            {
              "de": "pur",
              "en": "pure"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Stille und Reisegruppe",
          "titleEn": "Between quiet and tour group",
          "lines": [
            {
              "who": "Touristin",
              "de": "Der Spreewald ist still – bis eine Gruppe kommt. Wann ist er am ruhigsten?",
              "en": "The Spreewald is quiet – until a group arrives. When is it calmest?"
            },
            {
              "who": "Fährmann",
              "de": "Früh morgens. Mittags wird es laut auf beliebten Routen.",
              "en": "Early morning. At midday it gets loud on popular routes."
            },
            {
              "who": "Touristin",
              "de": "Sollte man Sanssouci am selben Tag anhängen?",
              "en": "Should one add Sanssouci on the same day?"
            },
            {
              "who": "Fährmann",
              "de": "Lieber nicht. Beide Orte verdienen Atem.",
              "en": "Better not. Both places deserve breath."
            },
            {
              "who": "Touristin",
              "de": "Angenommen, es regnet in die Fließe?",
              "en": "Suppose it rains into the waterways?"
            },
            {
              "who": "Fährmann",
              "de": "Mit Poncho fahren wir oft weiter. Bei Gewitter nicht.",
              "en": "With a poncho we often continue. Not in thunderstorms."
            },
            {
              "who": "Touristin",
              "de": "Wo kaufen Einheimische Gurken ohne Busparkplatz?",
              "en": "Where do locals buy gherkins without a coach park?"
            },
            {
              "who": "Fährmann",
              "de": "Kleine Stände abseits der Haupteinstiege.",
              "en": "Small stalls away from the main entry points."
            },
            {
              "who": "Touristin",
              "de": "Abseits – gut.",
              "en": "Away from them – good."
            }
          ],
          "vocab": [
            {
              "de": "ruhig",
              "en": "calm"
            },
            {
              "de": "anhängen",
              "en": "to add on"
            },
            {
              "de": "der Atem",
              "en": "breath"
            },
            {
              "de": "das Gewitter",
              "en": "thunderstorm"
            },
            {
              "de": "der Einstieg",
              "en": "entry point"
            }
          ]
        },
        "C1": {
          "title": "Spreewald-Kahn mit Kind und Wetterzweifel",
          "titleEn": "Spreewald boat with a child and weather doubts",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Wir wollen in den Spreewald, aber es nieselt. Fahren die Kähne trotzdem?",
              "en": "We want to go to the Spreewald, but it is drizzling. Do the boats still run?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Meist ja, mit Plane. Bei starkem Regen entscheiden die Fahrer kurzfristig.",
              "en": "Usually yes, with a cover. In heavy rain the boatmen decide at short notice."
            },
            {
              "who": "Besucherin",
              "de": "Unser Kind ist zwei. Wie lange dauert eine kurze Tour, ohne dass es quengelt?",
              "en": "Our child is two. How long is a short tour without it getting fussy?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Eine Stunde reicht. Nehmen Sie eine Banane und eine dünne Jacke mit – der Wind geht über dem Wasser.",
              "en": "An hour is enough. Take a banana and a thin jacket – the wind crosses the water."
            },
            {
              "who": "Besucherin",
              "de": "Und zum Essen danach – wirklich überall Gurken?",
              "en": "And to eat afterwards – really pickles everywhere?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Gurken und Leinöl-Quark sind typisch. Für Kinder oft einfacher: Brötchen und klare Brühe.",
              "en": "Pickles and quark with linseed oil are typical. For children often simpler: rolls and clear broth."
            },
            {
              "who": "Besucherin",
              "de": "Sanssouci wollten wir auch noch. Geht beides an einem Tag?",
              "en": "We also wanted Sanssouci. Can we do both in one day?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Nur mit frühem Start und Auto. Sonst heute Kahn, morgen Park – sonst hetzen Sie nur.",
              "en": "Only with an early start and a car. Otherwise boat today, park tomorrow – or you will only rush."
            }
          ],
          "vocab": [
            {
              "de": "nieseln",
              "en": "to drizzle"
            },
            {
              "de": "die Plane",
              "en": "tarpaulin / cover"
            },
            {
              "de": "quengeln",
              "en": "to get fussy / whine"
            },
            {
              "de": "das Leinöl",
              "en": "linseed oil"
            },
            {
              "de": "hetzen",
              "en": "to rush"
            }
          ]
        },
        "C2": {
          "title": "Brandenburg zwischen Stille und Tagesausflug",
          "titleEn": "Brandenburg between quiet and day trip",
          "lines": [
            {
              "who": "Reisender",
              "de": "Viele Berliner behandeln Brandenburg wie einen Hinterhof fürs Wochenende. Stört das hier?",
              "en": "Many Berliners treat Brandenburg like a backyard for the weekend. Does that bother people here?"
            },
            {
              "who": "Parkwächterin",
              "de": "Manchmal. Die Parks brauchen Ruhe, und Autokolonnen am Sonntag helfen nicht.",
              "en": "Sometimes. The parks need quiet, and Sunday car convoys do not help."
            },
            {
              "who": "Reisender",
              "de": "Ich wollte eigentlich nur Cecilienhof sehen und wieder weg. Ist das zu knapp gedacht?",
              "en": "I actually only wanted to see Cecilienhof and leave again. Is that thinking too narrowly?"
            },
            {
              "who": "Parkwächterin",
              "de": "Für die Konferenzgeschichte reicht es. Für Brandenburg nicht. Setzen Sie sich danach irgendwo ans Wasser ohne Schild.",
              "en": "For the conference history it is enough. For Brandenburg it is not. Afterwards sit somewhere by the water without a sign."
            },
            {
              "who": "Reisender",
              "de": "Spreewald oder Havelseen – was würden Sie bei einem ruhigen Tag wählen?",
              "en": "Spreewald or Havel lakes – which would you choose on a quiet day?"
            },
            {
              "who": "Parkwächterin",
              "de": "Havel, wenn Sie rudern oder schwimmen wollen. Spreewald, wenn Sie zuhören wollen – dem Kahnführer und dem Schilf.",
              "en": "Havel if you want to row or swim. Spreewald if you want to listen – to the boatman and the reeds."
            },
            {
              "who": "Reisender",
              "de": "Zuhören als Reiseziel. Das habe ich so noch nicht formuliert.",
              "en": "Listening as a travel goal. I had not put it that way before."
            },
            {
              "who": "Parkwächterin",
              "de": "Dann sind Sie hier richtig. Und kaufen Sie die Gurken erst nach der Tour – sonst riechen Sie den ganzen Kahn danach.",
              "en": "Then you are in the right place. And buy the pickles only after the tour – otherwise you will smell them all through the boat."
            }
          ],
          "vocab": [
            {
              "de": "der Hinterhof",
              "en": "backyard"
            },
            {
              "de": "die Autokolonne",
              "en": "car convoy"
            },
            {
              "de": "knapp",
              "en": "narrow / tight"
            },
            {
              "de": "das Schilf",
              "en": "reeds"
            },
            {
              "de": "formulieren",
              "en": "to put into words"
            }
          ]
        }
      }
    },
    "DE-HB": {
      "name": "Bremen",
      "nameEn": "Bremen",
      "capital": "Bremen (Stadtstaat · city-state)",
      "tagline": "A small city-state of two cities, Bremen and Bremerhaven, on the Weser.",
      "taglineDe": "Ein kleiner Stadtstaat aus zwei Städten, Bremen und Bremerhaven, an der Weser.",
      "sights": [
        {
          "name": "Rathaus und Roland",
          "en": "Town Hall and Roland statue",
          "img": "images/sights/rathaus-und-roland.jpg",
          "note": "Gothic-Renaissance town hall and the Roland statue; both are UNESCO World Heritage.",
          "noteDe": "Gotisch-renaissancezeitliches Rathaus und die Rolandstatue; beide gehören zum UNESCO-Welterbe."
        },
        {
          "name": "Bremer Stadtmusikanten",
          "en": "Bremen Town Musicians",
          "img": "images/sights/bremer-stadtmusikanten.jpg",
          "note": "Bronze statue of the donkey, dog, cat and rooster from the Grimm fairy tale, next to the town hall.",
          "noteDe": "Bronzestatue von Esel, Hund, Katze und Hahn aus dem Grimm-Märchen, neben dem Rathaus."
        },
        {
          "name": "Schnoorviertel",
          "en": "Schnoor quarter",
          "img": "images/sights/schnoorviertel.jpg",
          "note": "Bremen’s oldest quarter, with tiny lanes and small houses.",
          "noteDe": "Bremens ältestes Viertel, mit winzigen Gassen und kleinen Häusern."
        },
        {
          "name": "Böttcherstraße",
          "en": "Böttcherstraße",
          "img": "images/sights/boettcherstrasse.jpg",
          "note": "Short street famous for its expressionist brick architecture.",
          "noteDe": "Kurze Straße, berühmt für ihre expressionistische Backsteinarchitektur."
        }
      ],
      "food": [
        {
          "name": "Kohl und Pinkel",
          "en": "kale with Pinkel sausage",
          "img": "images/food/kohl-und-pinkel.jpg",
          "note": "Kale stew with smoked Pinkel sausage, a winter dish of Bremen and the surrounding region.",
          "noteDe": "Grünkohleintopf mit geräucherter Pinkelwurst, ein Wintergericht aus Bremen und der Umgebung."
        },
        {
          "name": "Bremer Knipp",
          "en": "Bremen Knipp",
          "img": "images/food/bremer-knipp.jpg",
          "note": "Pan-fried sausage-like speciality made from meat, oats and spices.",
          "noteDe": "In der Pfanne gebratene wurstartige Spezialität aus Fleisch, Hafer und Gewürzen."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Auf dem Marktplatz in Bremen",
          "titleEn": "On the market square in Bremen",
          "lines": [
            {
              "who": "Tourist",
              "de": "Entschuldigung, wo sind die Bremer Stadtmusikanten?",
              "en": "Excuse me, where are the Bremen Town Musicians?"
            },
            {
              "who": "Passantin",
              "de": "Gleich da drüben, neben dem Rathaus.",
              "en": "Right over there, next to the town hall."
            },
            {
              "who": "Tourist",
              "de": "Ah, ich sehe sie! Vielen Dank.",
              "en": "Ah, I see them! Thank you very much."
            },
            {
              "who": "Passantin",
              "de": "Gern geschehen. Sind Sie zum ersten Mal in Bremen?",
              "en": "You’re welcome. Is this your first time in Bremen?"
            },
            {
              "who": "Tourist",
              "de": "Ja, und die Stadt ist sehr schön!",
              "en": "Yes, and the city is very beautiful!"
            }
          ],
          "vocab": [
            {
              "de": "Entschuldigung",
              "en": "excuse me"
            },
            {
              "de": "Wo sind …?",
              "en": "Where are …?"
            },
            {
              "de": "da drüben",
              "en": "over there"
            },
            {
              "de": "neben",
              "en": "next to"
            },
            {
              "de": "das Rathaus",
              "en": "town hall"
            },
            {
              "de": "Gern geschehen.",
              "en": "You’re welcome."
            }
          ]
        },
        "A2": {
          "title": "Auf dem Marktplatz nach dem Weg",
          "titleEn": "Asking the way on the market square",
          "lines": [
            {
              "who": "Tourist",
              "de": "Entschuldigung, wo stehen die Stadtmusikanten genau?",
              "en": "Excuse me, where exactly do the Town Musicians stand?"
            },
            {
              "who": "Passantin",
              "de": "Direkt am Rathaus, an der Westseite. Viele machen dort Fotos.",
              "en": "Right by the town hall, on the west side. Many take photos there."
            },
            {
              "who": "Tourist",
              "de": "Ist der Schnoor von hier weit?",
              "en": "Is the Schnoor far from here?"
            },
            {
              "who": "Passantin",
              "de": "Fünf Minuten. Folgen Sie den engen Gassen bergab.",
              "en": "Five minutes. Follow the narrow alleys downhill."
            },
            {
              "who": "Tourist",
              "de": "Kann man hier Kohl und Pinkel essen?",
              "en": "Can one eat kale and Pinkel here?"
            },
            {
              "who": "Passantin",
              "de": "Zur Saison in den Gasthäusern um den Markt.",
              "en": "In season in the inns around the market."
            },
            {
              "who": "Tourist",
              "de": "Danke schön!",
              "en": "Thank you!"
            }
          ],
          "vocab": [
            {
              "de": "genau",
              "en": "exactly"
            },
            {
              "de": "die Westseite",
              "en": "west side"
            },
            {
              "de": "bergab",
              "en": "downhill"
            },
            {
              "de": "zur Saison",
              "en": "in season"
            },
            {
              "de": "das Gasthaus",
              "en": "inn"
            }
          ]
        },
        "B1": {
          "title": "Musiker, Schnoor und Weser",
          "titleEn": "Musicians, Schnoor and Weser",
          "lines": [
            {
              "who": "Tourist",
              "de": "Wir haben die Musiker gesehen. Schnoor oder Weserpromenade danach?",
              "en": "We have seen the musicians. Schnoor or Weser promenade afterwards?"
            },
            {
              "who": "Passantin",
              "de": "Schnoor kurz, dann Weser – sonst verlaufen Sie sich in Souvenirs.",
              "en": "Schnoor briefly, then Weser – otherwise you get lost in souvenirs."
            },
            {
              "who": "Tourist",
              "de": "Sind die Gassen kinderwagengeeignet?",
              "en": "Are the alleys suitable for pushchairs?"
            },
            {
              "who": "Passantin",
              "de": "Eng. Besser Trage oder Schleife um den Schnoor.",
              "en": "Narrow. Better a carrier or a loop around the Schnoor."
            },
            {
              "who": "Tourist",
              "de": "Fisch oder Kohl und Pinkel zum Mittag?",
              "en": "Fish or kale and Pinkel for lunch?"
            },
            {
              "who": "Passantin",
              "de": "Fisch fast immer; Kohl und Pinkel im Winter.",
              "en": "Fish almost always; kale and Pinkel in winter."
            },
            {
              "who": "Tourist",
              "de": "Dann Fisch.",
              "en": "Then fish."
            },
            {
              "who": "Passantin",
              "de": "Gute Bremer Entscheidung.",
              "en": "A good Bremen decision."
            }
          ],
          "vocab": [
            {
              "de": "sich verlaufen",
              "en": "to get lost"
            },
            {
              "de": "der Kinderwagen",
              "en": "pushchair"
            },
            {
              "de": "die Trage",
              "en": "carrier"
            },
            {
              "de": "die Entscheidung",
              "en": "decision"
            },
            {
              "de": "fast immer",
              "en": "almost always"
            }
          ]
        },
        "B2": {
          "title": "Märchenfigur und Hafenluft",
          "titleEn": "Fairy-tale figure and harbour air",
          "lines": [
            {
              "who": "Tourist",
              "de": "Die Stadtmusikanten sind überall. Bleibt Bremen dadurch stecken?",
              "en": "The Town Musicians are everywhere. Does Bremen get stuck because of that?"
            },
            {
              "who": "Passantin",
              "de": "Nur wer nicht weitergeht. Der Hafen und die Weser holen einen zurück.",
              "en": "Only anyone who does not walk on. The harbour and the Weser bring you back."
            },
            {
              "who": "Tourist",
              "de": "Ist der Schnoor authentisch?",
              "en": "Is the Schnoor authentic?"
            },
            {
              "who": "Passantin",
              "de": "Häuser ja, Souveniranteil hoch. Schauen Sie in ruhige Winkel.",
              "en": "Houses yes, souvenir share high. Look into quiet corners."
            },
            {
              "who": "Tourist",
              "de": "Angenommen, wir haben nur eine Stunde: Was zuerst?",
              "en": "Suppose we only have one hour: what first?"
            },
            {
              "who": "Passantin",
              "de": "Musiker und Rathaus, Schnoor nur wenn Zeit bleibt.",
              "en": "Musicians and town hall; Schnoor only if time remains."
            },
            {
              "who": "Tourist",
              "de": "Wo essen Bremer ohne Maskottchenblick?",
              "en": "Where do Bremen people eat without a mascot view?"
            },
            {
              "who": "Passantin",
              "de": "Richtung Weser, abseits der Warteschlange.",
              "en": "Toward the Weser, away from the queue."
            },
            {
              "who": "Tourist",
              "de": "Abseits – danke.",
              "en": "Away from it – thanks."
            }
          ],
          "vocab": [
            {
              "de": "stecken bleiben",
              "en": "to get stuck"
            },
            {
              "de": "authentisch",
              "en": "authentic"
            },
            {
              "de": "der Anteil",
              "en": "share"
            },
            {
              "de": "das Maskottchen",
              "en": "mascot"
            },
            {
              "de": "die Warteschlange",
              "en": "queue"
            }
          ]
        },
        "C1": {
          "title": "Stadtmusikanten, Schnoor und ein Regenschauer",
          "titleEn": "Town Musicians, Schnoor and a rain shower",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung – zum Foto bei den Stadtmusikanten stehen zwanzig Leute. Wann ist es leerer?",
              "en": "Excuse me – twenty people are waiting for a photo at the Town Musicians. When is it quieter?"
            },
            {
              "who": "Passantin",
              "de": "Früh am Morgen oder bei Regen. Gerade jetzt lieber in den Schnoor, da ist es enger, aber wärmer.",
              "en": "Early morning or in the rain. Right now rather into the Schnoor; it is narrower, but warmer."
            },
            {
              "who": "Touristin",
              "de": "Unser Bus geht in zwei Stunden. Rathaus und Roland schaffen wir noch?",
              "en": "Our bus leaves in two hours. Can we still manage the town hall and Roland?"
            },
            {
              "who": "Passantin",
              "de": "Ja, die liegen nah beieinander. Böttcherstraße nur kurz ansehen, sonst wird es eng mit der Zeit.",
              "en": "Yes, they are close together. Only glance at Böttcherstraße, otherwise time gets tight."
            },
            {
              "who": "Touristin",
              "de": "Zum Aufwärmen: Kohl und Pinkel – ist das jetzt Saison?",
              "en": "To warm up: kale and pinkel – is that in season now?"
            },
            {
              "who": "Passantin",
              "de": "Traditionell eher im Winter. Sonst nehmen Sie Knipp oder einen Fischbrötchenstand an der Weser.",
              "en": "Traditionally more in winter. Otherwise take Knipp or a fish-roll stand on the Weser."
            },
            {
              "who": "Touristin",
              "de": "Knipp kenne ich nicht. Schmeckt das streng?",
              "en": "I do not know Knipp. Does it taste strong?"
            },
            {
              "who": "Passantin",
              "de": "Deftig, mit Hafergrütze. Bestellen Sie eine kleine Portion und entscheiden Sie dann.",
              "en": "Hearty, with oat groats. Order a small portion and decide then."
            }
          ],
          "vocab": [
            {
              "de": "leer",
              "en": "empty / quiet (of a place)"
            },
            {
              "de": "nahe beieinander",
              "en": "close together"
            },
            {
              "de": "aufwärmen",
              "en": "to warm up"
            },
            {
              "de": "deftig",
              "en": "hearty"
            },
            {
              "de": "die Hafergrütze",
              "en": "oat groats"
            }
          ]
        },
        "C2": {
          "title": "Bremen nach dem Märchenfoto",
          "titleEn": "Bremen after the fairy-tale photo",
          "lines": [
            {
              "who": "Gast",
              "de": "Ich habe die Stadtmusikanten berührt und das Rathaus fotografiert. Was fehlt mir noch, ohne dass ich touristisch wirke?",
              "en": "I have touched the Town Musicians and photographed the town hall. What am I still missing without looking touristy?"
            },
            {
              "who": "Wirt",
              "de": "Die Weser ohne Eile und ein Viertel, in dem niemand posiert. Der Schnoor ist hübsch, aber voll – gehen Sie danach Richtung Wallanlagen.",
              "en": "The Weser without hurry and a quarter where nobody is posing. The Schnoor is pretty but full – afterwards head toward the ramparts."
            },
            {
              "who": "Gast",
              "de": "Kohl und Pinkel stand auf jeder Liste. Essen Einheimische das wirklich noch?",
              "en": "Kale and pinkel was on every list. Do locals still actually eat that?"
            },
            {
              "who": "Wirt",
              "de": "Im Winter ja, mit Stolz. Im Sommer eher Knipp oder ganz normales Mittagessen ohne Marketingnamen.",
              "en": "In winter yes, with pride. In summer rather Knipp or a completely normal lunch without a marketing name."
            },
            {
              "who": "Gast",
              "de": "Ich habe nur noch den Nachmittag. Universum oder lieber nichts Geplantes?",
              "en": "I only have the afternoon left. Universum or rather nothing planned?"
            },
            {
              "who": "Wirt",
              "de": "Wenn Sie Wissenschaft mögen, Universum. Sonst lassen Sie die Stadt auf sich wirken – Bremen ist klein genug dafür.",
              "en": "If you like science, Universum. Otherwise let the city sink in – Bremen is small enough for that."
            },
            {
              "who": "Gast",
              "de": "Klein genug: das klingt nach einem Kompliment.",
              "en": "Small enough: that sounds like a compliment."
            },
            {
              "who": "Wirt",
              "de": "Ist eines. Wer Bremen hetzt, versteht nicht, warum Leute hier bleiben.",
              "en": "It is one. Anyone who rushes Bremen does not understand why people stay here."
            }
          ],
          "vocab": [
            {
              "de": "wirken",
              "en": "to come across / appear"
            },
            {
              "de": "die Wallanlagen",
              "en": "ramparts / park belt"
            },
            {
              "de": "der Stolz",
              "en": "pride"
            },
            {
              "de": "auf sich wirken lassen",
              "en": "to let sink in"
            },
            {
              "de": "hetzen",
              "en": "to rush"
            }
          ]
        }
      }
    },
    "DE-HH": {
      "name": "Hamburg",
      "nameEn": "Hamburg",
      "capital": "Hamburg (Stadtstaat · city-state)",
      "tagline": "Germany’s big port city on the Elbe: warehouses, harbour and musicals.",
      "taglineDe": "Deutschlands große Hafenstadt an der Elbe: Speicher, Hafen und Musicals.",
      "sights": [
        {
          "name": "Speicherstadt",
          "en": "Warehouse District",
          "img": "images/sights/speicherstadt.jpg",
          "note": "UNESCO-listed historic warehouse quarter built on oak piles.",
          "noteDe": "UNESCO-Welterbe: historisches Speicherquartier aus rotem Backstein auf Eichenpfählen."
        },
        {
          "name": "Elbphilharmonie",
          "en": "Elbe Philharmonic Hall",
          "img": "images/sights/elbphilharmonie.jpg",
          "note": "Concert hall with a wave-shaped glass top on an old warehouse, opened in 2017.",
          "noteDe": "Konzerthaus mit wellenförmigem Glasdach auf einem alten Speicher, eröffnet 2017."
        },
        {
          "name": "Miniatur Wunderland",
          "en": "Miniatur Wunderland",
          "img": "images/sights/miniatur-wunderland.jpg",
          "note": "The world’s largest model railway, in the Speicherstadt.",
          "noteDe": "Die größte Modelleisenbahn der Welt, in der Speicherstadt."
        },
        {
          "name": "Hamburger Hafen",
          "en": "Port of Hamburg",
          "img": "images/sights/hamburger-hafen.jpg",
          "note": "One of Europe’s largest ports; harbour tours leave from the Landungsbrücken piers.",
          "noteDe": "Einer der größten Häfen Europas; Hafentouren starten an den Landungsbrücken."
        }
      ],
      "food": [
        {
          "name": "Franzbrötchen",
          "en": "Franzbrötchen",
          "img": "images/food/franzbroetchen.jpg",
          "note": "Cinnamon-sugar pastry, a Hamburg bakery classic.",
          "noteDe": "Gebäck mit Zimt und Zucker, ein Klassiker der Hamburger Bäckereien."
        },
        {
          "name": "Fischbrötchen",
          "en": "fish sandwich",
          "img": "images/food/fischbroetchen.jpg",
          "note": "Bread roll filled with herring, salmon or other fish.",
          "noteDe": "Brötchen mit Hering, Lachs oder anderem Fisch."
        },
        {
          "name": "Labskaus",
          "en": "Labskaus",
          "img": "images/food/labskaus.jpg",
          "note": "Sailors’ dish of corned beef, potatoes and beetroot, usually with a fried egg and pickled herring.",
          "noteDe": "Seemannsgericht aus Corned Beef, Kartoffeln und Roter Bete, meist mit Spiegelei und eingelegtem Hering."
        }
      ],
      "conversations": {
        "A1": {
          "title": "In der Bäckerei in Hamburg",
          "titleEn": "At a bakery in Hamburg",
          "lines": [
            {
              "who": "Verkäuferin",
              "de": "Moin! Was darf es sein?",
              "en": "Hi! What can I get you?"
            },
            {
              "who": "Kunde",
              "de": "Zwei Franzbrötchen, bitte.",
              "en": "Two Franzbrötchen, please."
            },
            {
              "who": "Verkäuferin",
              "de": "Gern. Möchten Sie auch einen Kaffee?",
              "en": "Sure. Would you also like a coffee?"
            },
            {
              "who": "Kunde",
              "de": "Ja, einen Kaffee zum Mitnehmen, bitte.",
              "en": "Yes, a coffee to go, please."
            },
            {
              "who": "Verkäuferin",
              "de": "Sonst noch etwas?",
              "en": "Anything else?"
            },
            {
              "who": "Kunde",
              "de": "Nein, danke. Was kostet das?",
              "en": "No, thanks. How much is that?"
            }
          ],
          "vocab": [
            {
              "de": "Moin!",
              "en": "Hi! (northern German greeting, any time of day)"
            },
            {
              "de": "die Bäckerei",
              "en": "bakery"
            },
            {
              "de": "Was darf es sein?",
              "en": "What can I get you?"
            },
            {
              "de": "zum Mitnehmen",
              "en": "to go / takeaway"
            },
            {
              "de": "Was kostet das?",
              "en": "How much is that?"
            },
            {
              "de": "der Kaffee",
              "en": "coffee"
            }
          ]
        },
        "A2": {
          "title": "In der Bäckerei in Hamburg",
          "titleEn": "In a Hamburg bakery",
          "lines": [
            {
              "who": "Kunde",
              "de": "Guten Tag! Ein Franzbrötchen bitte.",
              "en": "Hello! One Franzbrötchen please."
            },
            {
              "who": "Verkäuferin",
              "de": "Mit oder ohne Rosinen?",
              "en": "With or without raisins?"
            },
            {
              "who": "Kunde",
              "de": "Ohne. Und wo liegt die Speicherstadt von hier?",
              "en": "Without. And where is the Speicherstadt from here?"
            },
            {
              "who": "Verkäuferin",
              "de": "Richtung Hafen, den Schildern nach – zehn Minuten.",
              "en": "Toward the harbour, follow the signs – ten minutes."
            },
            {
              "who": "Kunde",
              "de": "Kann ich hier auch Kaffee mitnehmen?",
              "en": "Can I also take coffee away here?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ja, frisch. Deckel drauf.",
              "en": "Yes, fresh. Lid on."
            },
            {
              "who": "Kunde",
              "de": "Danke!",
              "en": "Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "das Franzbrötchen",
              "en": "cinnamon pastry"
            },
            {
              "de": "die Rosine",
              "en": "raisin"
            },
            {
              "de": "mitnehmen",
              "en": "to take away"
            },
            {
              "de": "der Deckel",
              "en": "lid"
            },
            {
              "de": "frisch",
              "en": "fresh"
            }
          ]
        },
        "B1": {
          "title": "Franzbrötchen, Hafen und Wunderland",
          "titleEn": "Franzbrötchen, harbour and Wunderland",
          "lines": [
            {
              "who": "Kunde",
              "de": "Wir wollen zum Hafen. Passt ein Franzbrötchen als Frühstück dazu?",
              "en": "We want to go to the harbour. Does a Franzbrötchen work as breakfast with that?"
            },
            {
              "who": "Verkäuferin",
              "de": "Perfekt. Zucker und Wind – sehr hamburgisch.",
              "en": "Perfect. Sugar and wind – very Hamburg."
            },
            {
              "who": "Kunde",
              "de": "Sollten wir Miniatur Wunderland vorher buchen?",
              "en": "Should we book Miniatur Wunderland beforehand?"
            },
            {
              "who": "Verkäuferin",
              "de": "Am Wochenende ja. Unter der Woche oft spontan.",
              "en": "At the weekend yes. On weekdays often spontaneously."
            },
            {
              "who": "Kunde",
              "de": "Fischbrötchen jetzt oder später am Wasser?",
              "en": "Fish roll now or later by the water?"
            },
            {
              "who": "Verkäuferin",
              "de": "Später am Wasser. Jetzt süß, dann salzig.",
              "en": "Later by the water. Sweet now, then salty."
            },
            {
              "who": "Kunde",
              "de": "Süß, dann salzig – gemerkt.",
              "en": "Sweet, then salty – noted."
            },
            {
              "who": "Verkäuferin",
              "de": "Gute Reihenfolge.",
              "en": "A good order."
            }
          ],
          "vocab": [
            {
              "de": "hamburgisch",
              "en": "of Hamburg"
            },
            {
              "de": "spontan",
              "en": "spontaneously"
            },
            {
              "de": "salzig",
              "en": "salty"
            },
            {
              "de": "die Reihenfolge",
              "en": "order"
            },
            {
              "de": "merken",
              "en": "to note"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Zucker und Salzwasser",
          "titleEn": "Between sugar and salt water",
          "lines": [
            {
              "who": "Kunde",
              "de": "Hamburg wirkt am Hafen groß. Wo wird es nachbarschaftlich?",
              "en": "Hamburg feels big at the harbour. Where does it get neighbourly?"
            },
            {
              "who": "Verkäuferin",
              "de": "In den Quartieren hinter der Promenade – und in Bäckereien wie hier.",
              "en": "In the neighbourhoods behind the promenade – and in bakeries like this."
            },
            {
              "who": "Kunde",
              "de": "Ist die Elbphilharmonie ohne Ticket sinnvoll?",
              "en": "Does the Elbphilharmonie make sense without a ticket?"
            },
            {
              "who": "Verkäuferin",
              "de": "Die Plaza ja. Konzertsäle nur mit Karte.",
              "en": "The plaza yes. Concert halls only with a ticket."
            },
            {
              "who": "Kunde",
              "de": "Angenommen, der Wind ist zu stark für die Barkasse?",
              "en": "Suppose the wind is too strong for the launch?"
            },
            {
              "who": "Verkäuferin",
              "de": "Dann Speicherstadt zu Fuß und Kaffee danach.",
              "en": "Then Speicherstadt on foot and coffee afterwards."
            },
            {
              "who": "Kunde",
              "de": "Wo kaufen Hamburger Franzbrötchen ohne Touristenpreis?",
              "en": "Where do people from Hamburg buy Franzbrötchen without tourist prices?"
            },
            {
              "who": "Verkäuferin",
              "de": "Nicht direkt an den Landungsbrücken – eine Straße weiter.",
              "en": "Not right at the Landungsbrücken – one street further."
            },
            {
              "who": "Kunde",
              "de": "Eine Straße weiter.",
              "en": "One street further."
            }
          ],
          "vocab": [
            {
              "de": "nachbarschaftlich",
              "en": "neighbourly"
            },
            {
              "de": "sinnvoll",
              "en": "sensible"
            },
            {
              "de": "die Plaza",
              "en": "plaza"
            },
            {
              "de": "die Barkasse",
              "en": "launch"
            },
            {
              "de": "zu Fuß",
              "en": "on foot"
            }
          ]
        },
        "C1": {
          "title": "Fischbrötchen bei Wind und Fahrplan",
          "titleEn": "Fish roll in the wind and with a timetable",
          "lines": [
            {
              "who": "Kundin",
              "de": "Ein Fischbrötchen mit Matjes bitte. Sagen Sie: kommt man von hier zu Fuß zur Elbphilharmonie trocken an?",
              "en": "A fish roll with matjes please. Tell me: can you get from here to the Elbphilharmonie on foot without getting soaked?"
            },
            {
              "who": "Verkäufer",
              "de": "Bei dem Wind eher nein. Nehmen Sie den Bus oder die Bahn bis Baumwall.",
              "en": "In this wind rather no. Take the bus or the train to Baumwall."
            },
            {
              "who": "Kundin",
              "de": "Miniatur Wunderland ist ausgebucht. Gibt es etwas Ähnliches ohne Warteschlange?",
              "en": "Miniatur Wunderland is fully booked. Is there something similar without a queue?"
            },
            {
              "who": "Verkäufer",
              "de": "Nicht wirklich ähnlich. Speicherstadt zu Fuß ist ehrlich und kostenlos – und riecht nach Hafen.",
              "en": "Not really similar. Walking the Speicherstadt is honest and free – and smells of harbour."
            },
            {
              "who": "Kundin",
              "de": "Mein Partner will unbedingt auf die Plaza der Elphi. Lohnt die Aussicht den Preis?",
              "en": "My partner absolutely wants to go up to the Elphi plaza. Is the view worth the price?"
            },
            {
              "who": "Verkäufer",
              "de": "Bei klarem Wetter ja. Bei dem grauen Himmel heute eher die Landungsbrücken und heißer Tee.",
              "en": "In clear weather yes. With the grey sky today rather the Landungsbrücken and hot tea."
            },
            {
              "who": "Kundin",
              "de": "Grauer Himmel – nett umschrieben. Dann Tee und Speicherstadt.",
              "en": "Grey sky – nicely put. Then tea and Speicherstadt."
            },
            {
              "who": "Verkäufer",
              "de": "Und das Brötchen sofort essen. Kalt schmeckt Matjes nur halb so gut.",
              "en": "And eat the roll right away. Cold, matjes only tastes half as good."
            }
          ],
          "vocab": [
            {
              "de": "der Matjes",
              "en": "matjes herring"
            },
            {
              "de": "ausgebucht",
              "en": "fully booked"
            },
            {
              "de": "unbedingt",
              "en": "absolutely"
            },
            {
              "de": "die Aussicht",
              "en": "the view"
            },
            {
              "de": "sofort",
              "en": "right away"
            }
          ]
        },
        "C2": {
          "title": "Hamburg zwischen Tide und Termin",
          "titleEn": "Hamburg between tide and appointment",
          "lines": [
            {
              "who": "Besucher",
              "de": "Ich habe zwei Stunden bis zum Zug. Speicherstadt oder Elbphilharmonie – was bleibt länger im Kopf?",
              "en": "I have two hours until my train. Speicherstadt or Elbphilharmonie – which stays in your head longer?"
            },
            {
              "who": "Hamburger",
              "de": "Die Speicherstadt, wenn Sie langsam gehen. Die Elphi, wenn Sie den Kontrast von Backstein und Glas brauchen.",
              "en": "The Speicherstadt if you walk slowly. The Elphi if you need the contrast of brick and glass."
            },
            {
              "who": "Besucher",
              "de": "Franzbrötchen zum Mitnehmen für den Zug – zu klebrig?",
              "en": "Franzbrötchen to take on the train – too sticky?"
            },
            {
              "who": "Hamburger",
              "de": "In Papier einpacken und nicht in die Laptop-Tasche. Der Zimt rächt sich sonst.",
              "en": "Wrap it in paper and not into the laptop bag. The cinnamon takes revenge otherwise."
            },
            {
              "who": "Besucher",
              "de": "Labskaus habe ich gelesen und mich gegruselt. Übertreibe ich?",
              "en": "I read about labskaus and felt uneasy. Am I overreacting?"
            },
            {
              "who": "Hamburger",
              "de": "Äußerlich ja, geschmacklich oft nein. Bestellen Sie eine kleine Portion; wer es mag, versteht den Hafen besser.",
              "en": "In appearance yes, in taste often no. Order a small portion; anyone who likes it understands the harbour better."
            },
            {
              "who": "Besucher",
              "de": "Versteht den Hafen über Rote Bete und Püree. Das ist eine steile These.",
              "en": "Understands the harbour through beetroot and mash. That is a steep thesis."
            },
            {
              "who": "Hamburger",
              "de": "Steil, aber hier üblich. Und gehen Sie nicht erst an die Landungsbrücken, wenn Ihr Zug in zwanzig Minuten fährt.",
              "en": "Steep, but usual here. And do not only go to the Landungsbrücken when your train leaves in twenty minutes."
            }
          ],
          "vocab": [
            {
              "de": "der Zimt",
              "en": "cinnamon"
            },
            {
              "de": "der Kontrast",
              "en": "contrast"
            },
            {
              "de": "sich rächen",
              "en": "to take revenge"
            },
            {
              "de": "sich gruseln",
              "en": "to feel uneasy / creeped out"
            },
            {
              "de": "üblich",
              "en": "usual"
            }
          ]
        }
      }
    },
    "DE-HE": {
      "name": "Hessen",
      "nameEn": "Hesse",
      "capital": "Wiesbaden",
      "tagline": "Central Germany: Frankfurt’s skyline, the fairy-tale route and wine on the Rhine.",
      "taglineDe": "Mitteldeutschland: die Skyline von Frankfurt, die Märchenstraße und Wein am Rhein.",
      "sights": [
        {
          "name": "Römer",
          "en": "Frankfurt’s city hall",
          "img": "images/sights/roemer.jpg",
          "note": "Frankfurt’s medieval city hall on the Römerberg square.",
          "noteDe": "Frankfurts mittelalterliches Rathaus am Römerberg."
        },
        {
          "name": "Bergpark Wilhelmshöhe",
          "en": "Wilhelmshöhe mountain park, Kassel",
          "img": "images/sights/bergpark-wilhelmshoehe.jpg",
          "note": "UNESCO-listed hillside park with the Hercules monument and water features.",
          "noteDe": "UNESCO-Welterbe: Bergpark mit dem Herkules und Wasserspielen."
        },
        {
          "name": "Rheingau",
          "en": "Rheingau wine region",
          "img": "images/sights/rheingau.jpg",
          "note": "Famous Riesling wine region on the Rhine, west of Wiesbaden.",
          "noteDe": "Berühmtes Riesling-Weingebiet am Rhein, westlich von Wiesbaden."
        },
        {
          "name": "Deutsche Märchenstraße",
          "en": "German Fairy Tale Route",
          "img": "images/sights/deutsche-maerchenstrasse.jpg",
          "note": "Tourist route from Hanau (Brothers Grimm) north to Bremen, passing through Hesse.",
          "noteDe": "Touristische Route von Hanau (Brüder Grimm) nach Norden bis Bremen, durch Hessen."
        }
      ],
      "food": [
        {
          "name": "Frankfurter Grüne Soße",
          "en": "Frankfurt green sauce",
          "img": "images/food/frankfurter-gruene-sosse.jpg",
          "note": "Cold herb sauce with seven herbs, usually served with eggs and potatoes.",
          "noteDe": "Kalte Kräutersoße mit sieben Kräutern, meist mit Eiern und Kartoffeln."
        },
        {
          "name": "Handkäs mit Musik",
          "en": "sour-milk cheese with onions",
          "img": "images/food/handkaes-mit-musik.jpg",
          "note": "Sour-milk cheese marinated with onions, vinegar and oil; “Musik” refers to the onions’ effect.",
          "noteDe": "Sauermilchkäse, mariniert mit Zwiebeln, Essig und Öl; „Musik“ meint die Wirkung der Zwiebeln."
        },
        {
          "name": "Apfelwein",
          "en": "apple wine (cider)",
          "img": "images/food/apfelwein.jpg",
          "note": "Frankfurt’s traditional cider, served in a ribbed glass called a Geripptes.",
          "noteDe": "Frankfurts traditioneller Apfelwein, im gerippten Glas, dem Gerippten."
        }
      ],
      "conversations": {
        "A1": {
          "title": "In einer Apfelweinwirtschaft",
          "titleEn": "In a traditional cider tavern",
          "lines": [
            {
              "who": "Wirt",
              "de": "Guten Abend! Haben Sie schon gewählt?",
              "en": "Good evening! Have you chosen yet?"
            },
            {
              "who": "Gast",
              "de": "Ja, die Grüne Soße mit Eiern, bitte.",
              "en": "Yes, the green sauce with eggs, please."
            },
            {
              "who": "Wirt",
              "de": "Eine gute Wahl! Und was trinken Sie?",
              "en": "A good choice! And what are you drinking?"
            },
            {
              "who": "Gast",
              "de": "Einen Apfelwein, bitte.",
              "en": "An apple wine, please."
            },
            {
              "who": "Wirt",
              "de": "Süß oder sauer?",
              "en": "Sweet or sour?"
            },
            {
              "who": "Gast",
              "de": "Sauer, bitte.",
              "en": "Sour, please."
            }
          ],
          "vocab": [
            {
              "de": "der Wirt",
              "en": "innkeeper / landlord"
            },
            {
              "de": "Haben Sie schon gewählt?",
              "en": "Have you chosen yet?"
            },
            {
              "de": "die Grüne Soße",
              "en": "green (herb) sauce"
            },
            {
              "de": "das Ei / die Eier",
              "en": "egg / eggs"
            },
            {
              "de": "süß",
              "en": "sweet"
            },
            {
              "de": "sauer",
              "en": "sour"
            }
          ]
        },
        "A2": {
          "title": "In der Apfelweinwirtschaft",
          "titleEn": "In an apple-wine tavern",
          "lines": [
            {
              "who": "Gast",
              "de": "Einen Apfelwein bitte – und was ist Handkäs mit Musik?",
              "en": "One apple wine please – and what is Handkäs mit Musik?"
            },
            {
              "who": "Wirt",
              "de": "Handkäse mit Öl, Essig und Zwiebeln. Die „Musik“ sind die Zwiebeln.",
              "en": "Hand cheese with oil, vinegar and onions. The “music” is the onions."
            },
            {
              "who": "Gast",
              "de": "Dann das, bitte. Schmeckt der Apfelwein sehr sauer?",
              "en": "Then that, please. Does the apple wine taste very sour?"
            },
            {
              "who": "Wirt",
              "de": "Erfrischend sauer. Mit Sprudel milder.",
              "en": "Refreshing sour. Milder with sparkling water."
            },
            {
              "who": "Gast",
              "de": "Kann man von hier leicht zum Römerberg?",
              "en": "Can one easily get to the Römerberg from here?"
            },
            {
              "who": "Wirt",
              "de": "In Sachsenhausen sind Sie nah am Fluss; über die Brücke in die Innenstadt.",
              "en": "In Sachsenhausen you are near the river; across the bridge into the centre."
            },
            {
              "who": "Gast",
              "de": "Danke!",
              "en": "Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "der Handkäse",
              "en": "hand cheese"
            },
            {
              "de": "der Essig",
              "en": "vinegar"
            },
            {
              "de": "erfrischend",
              "en": "refreshing"
            },
            {
              "de": "der Sprudel",
              "en": "sparkling water"
            },
            {
              "de": "die Brücke",
              "en": "bridge"
            }
          ]
        },
        "B1": {
          "title": "Ebbelwoi, Skyline und Altstadt",
          "titleEn": "Apple wine, skyline and old town",
          "lines": [
            {
              "who": "Gast",
              "de": "Wir waren am Römer. Ist Apfelwein danach Pflicht?",
              "en": "We were at the Römer. Is apple wine mandatory afterwards?"
            },
            {
              "who": "Wirt",
              "de": "Keine Pflicht, aber eine gute Erklärung Frankfurts.",
              "en": "Not mandatory, but a good explanation of Frankfurt."
            },
            {
              "who": "Gast",
              "de": "Main Tower noch am selben Abend?",
              "en": "Main Tower still the same evening?"
            },
            {
              "who": "Wirt",
              "de": "Nur wenn Sie fit sind. Sonst reicht die Brücke.",
              "en": "Only if you are fit. Otherwise the bridge is enough."
            },
            {
              "who": "Gast",
              "de": "Handkäs – Mutprobe?",
              "en": "Handkäs – test of courage?"
            },
            {
              "who": "Wirt",
              "de": "Ein bisschen. Ehrlichkeit hilft: Zwiebeln ansagen.",
              "en": "A little. Honesty helps: announce the onions."
            },
            {
              "who": "Gast",
              "de": "Dann mit Ansage.",
              "en": "Then with an announcement."
            },
            {
              "who": "Wirt",
              "de": "Willkommen in Hessen.",
              "en": "Welcome to Hesse."
            }
          ],
          "vocab": [
            {
              "de": "die Pflicht",
              "en": "duty"
            },
            {
              "de": "fit",
              "en": "fit"
            },
            {
              "de": "die Mutprobe",
              "en": "test of courage"
            },
            {
              "de": "ansagen",
              "en": "to announce"
            },
            {
              "de": "die Ehrlichkeit",
              "en": "honesty"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Geripptem und Glasfassade",
          "titleEn": "Between ribbed glass and glass façade",
          "lines": [
            {
              "who": "Gast",
              "de": "Der Kontrast Skyline und Apfelwein ist heftig. Passt das zusammen?",
              "en": "The contrast of skyline and apple wine is intense. Do they fit together?"
            },
            {
              "who": "Wirt",
              "de": "Bei uns ja. Titel draußen lassen, Krug anfassen.",
              "en": "Here yes. Leave titles outside, take hold of the jug."
            },
            {
              "who": "Gast",
              "de": "Sollte man den Kaiserdom noch innen sehen?",
              "en": "Should one still see the imperial cathedral inside?"
            },
            {
              "who": "Wirt",
              "de": "Kurz ja – ruhiger als der Römerberg.",
              "en": "Briefly yes – quieter than the Römerberg."
            },
            {
              "who": "Gast",
              "de": "Angenommen, wir mögen keinen Handkäs?",
              "en": "Suppose we do not like Handkäs?"
            },
            {
              "who": "Wirt",
              "de": "Dann Rippchen oder einfach Brot. Kein Zwang.",
              "en": "Then ribs or simply bread. No compulsion."
            },
            {
              "who": "Gast",
              "de": "Wo trinken Einheimische ohne Touristenchor?",
              "en": "Where do locals drink without a tourist chorus?"
            },
            {
              "who": "Wirt",
              "de": "Nicht in der ersten Reihe an der Schweizer Straße.",
              "en": "Not in the front row on Schweizer Straße."
            },
            {
              "who": "Gast",
              "de": "Weiter hinten also.",
              "en": "Further back then."
            }
          ],
          "vocab": [
            {
              "de": "heftig",
              "en": "intense"
            },
            {
              "de": "der Krug",
              "en": "jug"
            },
            {
              "de": "der Zwang",
              "en": "compulsion"
            },
            {
              "de": "der Chor",
              "en": "chorus"
            },
            {
              "de": "die Rippe",
              "en": "rib"
            }
          ]
        },
        "C1": {
          "title": "Apfelwein bestellen und widersprechen",
          "titleEn": "Ordering apple wine and pushing back",
          "lines": [
            {
              "who": "Gast",
              "de": "Einen Apfelwein bitte. Aber Handkäs mit Musik – muss das sein? Der Geruch schreckt mich ab.",
              "en": "An apple wine please. But hand cheese with music – does that have to be? The smell puts me off."
            },
            {
              "who": "Kellner",
              "de": "Muss nicht. Nehmen Sie Grüne Soße mit Eiern und entkommen Sie dem Käse elegant.",
              "en": "Does not have to be. Take green sauce with eggs and escape the cheese elegantly."
            },
            {
              "who": "Gast",
              "de": "Grüne Soße im Winter – gibt es die trotzdem?",
              "en": "Green sauce in winter – do you still have it?"
            },
            {
              "who": "Kellner",
              "de": "Frische Kräuter sind im Winter schwieriger. Manche Küchen frieren vor, ehrlich gesagt schwankt die Qualität.",
              "en": "Fresh herbs are harder in winter. Some kitchens freeze them; honestly the quality varies."
            },
            {
              "who": "Gast",
              "de": "Wir wollten noch in den Rheingau. Lohnt sich das ohne Weinprobe?",
              "en": "We still wanted to go to the Rheingau. Is it worth it without a wine tasting?"
            },
            {
              "who": "Kellner",
              "de": "Ja, wegen der Landschaft. Aber ohne Probe verstehen Sie den Hang nur halb.",
              "en": "Yes, because of the landscape. But without a tasting you only half understand the slope."
            },
            {
              "who": "Gast",
              "de": "Dann eine Stunde Probe, keine drei. Wir haben ein Kind dabei.",
              "en": "Then one hour of tasting, not three. We have a child with us."
            },
            {
              "who": "Kellner",
              "de": "Klug. Und zum Apfelwein: gerührt oder ungerührt? Ungerührt ist milder für Einsteiger.",
              "en": "Smart. And for the apple wine: stirred or unstirred? Unstirred is milder for beginners."
            }
          ],
          "vocab": [
            {
              "de": "abschrecken",
              "en": "to put off"
            },
            {
              "de": "entkommen",
              "en": "to escape"
            },
            {
              "de": "einfrieren",
              "en": "to freeze"
            },
            {
              "de": "die Weinprobe",
              "en": "wine tasting"
            },
            {
              "de": "ungerührt",
              "en": "unstirred"
            }
          ]
        },
        "C2": {
          "title": "Hessen zwischen Bankenturm und Kneipenbank",
          "titleEn": "Hessen between bank tower and pub bench",
          "lines": [
            {
              "who": "Besucherin",
              "de": "In Frankfurt wirkt alles nach Geld. Gibt es in Hessen Orte, an denen das Tempo absichtlich langsamer ist?",
              "en": "In Frankfurt everything feels like money. Are there places in Hessen where the pace is deliberately slower?"
            },
            {
              "who": "Kellnerin",
              "de": "Der Rheingau, die Märchenstraße, selbst Sachsenhausen nach Feierabend. Der Apfelwein erzwingt keine Eile.",
              "en": "The Rheingau, the Fairy Tale Road, even Sachsenhausen after work. Apple wine does not force haste."
            },
            {
              "who": "Besucherin",
              "de": "Bergpark Wilhelmshöhe – ist das einen eigenen Tag wert oder ein Anhang zu Kassel?",
              "en": "Bergpark Wilhelmshöhe – is that worth a day of its own or an add-on to Kassel?"
            },
            {
              "who": "Kellnerin",
              "de": "Einen eigenen Tag, wenn die Wasserspiele laufen. Sonst riskieren Sie, nur bergauf zu keuchen.",
              "en": "A day of its own if the water features are running. Otherwise you risk only panting uphill."
            },
            {
              "who": "Besucherin",
              "de": "Ich mag starken Käse eigentlich. Trotzdem wirkt Handkäs mit Musik wie eine Mutprobe.",
              "en": "I actually like strong cheese. Still, hand cheese with music feels like a test of courage."
            },
            {
              "who": "Kellnerin",
              "de": "Ist eine. Die Zwiebel und der Essig sind Absicht, kein Unfall. Teilen Sie die Portion beim ersten Versuch.",
              "en": "It is one. The onion and vinegar are intentional, not an accident. Share the portion on the first try."
            },
            {
              "who": "Besucherin",
              "de": "Und wenn ich scheitere?",
              "en": "And if I fail?"
            },
            {
              "who": "Kellnerin",
              "de": "Dann bestellen Sie Grüne Soße und gelten trotzdem als gastfreundlich behandelt – nicht als unterlegen.",
              "en": "Then order green sauce and still count as hospitably treated – not as defeated."
            }
          ],
          "vocab": [
            {
              "de": "absichtlich",
              "en": "deliberately"
            },
            {
              "de": "erzwingen",
              "en": "to force"
            },
            {
              "de": "keuchen",
              "en": "to pant"
            },
            {
              "de": "die Mutprobe",
              "en": "test of courage"
            },
            {
              "de": "unterlegen",
              "en": "defeated / inferior"
            }
          ]
        }
      }
    },
    "DE-MV": {
      "name": "Mecklenburg-Vorpommern",
      "nameEn": "Mecklenburg-Vorpommern",
      "capital": "Schwerin",
      "tagline": "The northeast: Baltic beaches, islands and lake districts.",
      "taglineDe": "Der Nordosten: Ostseestrände, Inseln und Seenplatten.",
      "sights": [
        {
          "name": "Kreidefelsen auf Rügen",
          "en": "Rügen chalk cliffs",
          "img": "images/sights/kreidefelsen-auf-ruegen.jpg",
          "note": "White chalk cliffs in Jasmund National Park on Germany’s largest island, with the Königsstuhl.",
          "noteDe": "Weiße Kreidefelsen im Nationalpark Jasmund auf Deutschlands größter Insel, mit dem Königsstuhl."
        },
        {
          "name": "Schweriner Schloss",
          "en": "Schwerin Castle",
          "img": "images/sights/schweriner-schloss.jpg",
          "note": "Romantic palace on an island in Lake Schwerin; seat of the state parliament.",
          "noteDe": "Romantisches Schloss auf einer Insel im Schweriner See; Sitz des Landtags."
        },
        {
          "name": "Stralsund und Wismar",
          "en": "Stralsund and Wismar",
          "img": "images/sights/stralsund-und-wismar.jpg",
          "note": "Hanseatic old towns on the Baltic, together a UNESCO World Heritage site.",
          "noteDe": "Hansische Altstädte an der Ostsee, zusammen ein UNESCO-Welterbe."
        },
        {
          "name": "Müritz",
          "en": "Müritz lake",
          "img": "images/sights/mueritz.jpg",
          "note": "Large lake in the Mecklenburg Lake District, part of a national park.",
          "noteDe": "Großer See in der Mecklenburgischen Seenplatte, Teil eines Nationalparks."
        }
      ],
      "food": [
        {
          "name": "Fischbrötchen",
          "en": "fish sandwich",
          "img": "images/food/fischbroetchen.jpg",
          "note": "Roll with herring, mackerel or smoked fish – typical on the Baltic coast.",
          "noteDe": "Brötchen mit Hering, Makrele oder Räucherfisch – typisch an der Ostseeküste."
        },
        {
          "name": "Sanddorn",
          "en": "sea buckthorn",
          "img": "images/food/sanddorn.jpg",
          "note": "Orange Baltic berries made into juice, jam and sweets.",
          "noteDe": "Orange Ostseebeeren, verarbeitet zu Saft, Marmelade und Süßigkeiten."
        },
        {
          "name": "Rote Grütze",
          "en": "red berry pudding",
          "img": "images/food/rote-gruetze.jpg",
          "note": "Red berry compote, often served with vanilla sauce or cream.",
          "noteDe": "Rotes Beerenkompott, oft mit Vanillesoße oder Sahne."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Am Strand von Rügen",
          "titleEn": "On the beach on Rügen",
          "lines": [
            {
              "who": "Anna",
              "de": "Hallo! Bist du auch im Urlaub hier?",
              "en": "Hello! Are you on holiday here too?"
            },
            {
              "who": "Tom",
              "de": "Ja, wir sind eine Woche auf Rügen.",
              "en": "Yes, we’re on Rügen for a week."
            },
            {
              "who": "Anna",
              "de": "Schön! Wart ihr schon am Königsstuhl?",
              "en": "Nice! Have you been to the Königsstuhl yet?"
            },
            {
              "who": "Tom",
              "de": "Nein, noch nicht. Ist das weit?",
              "en": "No, not yet. Is it far?"
            },
            {
              "who": "Anna",
              "de": "Nein, nur zwanzig Minuten mit dem Bus.",
              "en": "No, only twenty minutes by bus."
            },
            {
              "who": "Tom",
              "de": "Super, dann fahren wir morgen hin!",
              "en": "Great, then we’ll go tomorrow!"
            }
          ],
          "vocab": [
            {
              "de": "der Urlaub",
              "en": "holiday / vacation"
            },
            {
              "de": "der Strand",
              "en": "beach"
            },
            {
              "de": "die Ostsee",
              "en": "Baltic Sea"
            },
            {
              "de": "weit",
              "en": "far"
            },
            {
              "de": "mit dem Bus",
              "en": "by bus"
            },
            {
              "de": "morgen",
              "en": "tomorrow"
            }
          ]
        },
        "A2": {
          "title": "Am Strand von Rügen",
          "titleEn": "On the beach on Rügen",
          "lines": [
            {
              "who": "Anna",
              "de": "Tom, ist das Wasser heute zum Baden warm genug?",
              "en": "Tom, is the water warm enough for swimming today?"
            },
            {
              "who": "Tom",
              "de": "Frisch. Für Mutige ja, für Lange eher nur Füße.",
              "en": "Fresh. For the brave yes, for longer swims rather just feet."
            },
            {
              "who": "Anna",
              "de": "Sollen wir zu den Kreidefelsen wandern?",
              "en": "Should we hike to the chalk cliffs?"
            },
            {
              "who": "Tom",
              "de": "Ja, aber feste Schuhe. Der Weg kann rutschig sein.",
              "en": "Yes, but sturdy shoes. The path can be slippery."
            },
            {
              "who": "Anna",
              "de": "Danach Fischbrötchen?",
              "en": "Fish rolls afterwards?"
            },
            {
              "who": "Tom",
              "de": "Unbedingt – hier schmeckt der Fisch nach Meer.",
              "en": "Absolutely – here the fish tastes of the sea."
            },
            {
              "who": "Anna",
              "de": "Dann Felsen zuerst.",
              "en": "Then cliffs first."
            }
          ],
          "vocab": [
            {
              "de": "frisch",
              "en": "fresh / chilly"
            },
            {
              "de": "der Kreidefelsen",
              "en": "chalk cliff"
            },
            {
              "de": "rutschig",
              "en": "slippery"
            },
            {
              "de": "unbedingt",
              "en": "absolutely"
            },
            {
              "de": "das Meer",
              "en": "sea"
            }
          ]
        },
        "B1": {
          "title": "Kreide, Wind und Fisch",
          "titleEn": "Chalk, wind and fish",
          "lines": [
            {
              "who": "Anna",
              "de": "Wir haben nur den Nachmittag. Felsen oder Seebrücke?",
              "en": "We only have the afternoon. Cliffs or pier?"
            },
            {
              "who": "Tom",
              "de": "Felsen bei klarem Wetter. Seebrücke geht auch bei Wind.",
              "en": "Cliffs in clear weather. The pier also works in wind."
            },
            {
              "who": "Anna",
              "de": "Regnet es oft so plötzlich?",
              "en": "Does it often rain so suddenly?"
            },
            {
              "who": "Tom",
              "de": "Ja. Immer eine Jacke. Mecklenburg-Vorpommern meint es ernst mit Wind.",
              "en": "Yes. Always a jacket. Mecklenburg-Western Pomerania is serious about wind."
            },
            {
              "who": "Anna",
              "de": "Sanddorn – Saft oder Eis?",
              "en": "Sea buckthorn – juice or ice cream?"
            },
            {
              "who": "Tom",
              "de": "Saft ist herber. Eis süßer. Beides regional.",
              "en": "Juice is tarter. Ice cream sweeter. Both regional."
            },
            {
              "who": "Anna",
              "de": "Dann Saft – herb ist gut.",
              "en": "Then juice – tart is good."
            },
            {
              "who": "Tom",
              "de": "Sehr MV.",
              "en": "Very MV."
            }
          ],
          "vocab": [
            {
              "de": "die Seebrücke",
              "en": "pier"
            },
            {
              "de": "plötzlich",
              "en": "suddenly"
            },
            {
              "de": "der Sanddorn",
              "en": "sea buckthorn"
            },
            {
              "de": "herb",
              "en": "tart"
            },
            {
              "de": "regional",
              "en": "regional"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Postkarte und Ostseealltag",
          "titleEn": "Between postcard and Baltic everyday life",
          "lines": [
            {
              "who": "Anna",
              "de": "Die Kreidefelsen sind überlaufen. Gibt es ruhigere Abschnitte?",
              "en": "The chalk cliffs are overcrowded. Are there quieter stretches?"
            },
            {
              "who": "Tom",
              "de": "Ja, abseits der Hauptpfade – und sehr früh.",
              "en": "Yes, off the main paths – and very early."
            },
            {
              "who": "Anna",
              "de": "Sollten wir Binz als Basis nehmen oder weiterwandern?",
              "en": "Should we take Binz as a base or hike on?"
            },
            {
              "who": "Tom",
              "de": "Binz ist bequem. Für Stille besser kleinere Orte.",
              "en": "Binz is comfortable. For quiet, smaller places are better."
            },
            {
              "who": "Anna",
              "de": "Angenommen, Sturm: Was statt Felsen?",
              "en": "Suppose there is a storm: what instead of cliffs?"
            },
            {
              "who": "Tom",
              "de": "Museum oder Café in Bergen – und Fisch ohne Aussicht.",
              "en": "Museum or café in Bergen – and fish without a view."
            },
            {
              "who": "Anna",
              "de": "Wo essen Einheimische ohne Seebrückenpreis?",
              "en": "Where do locals eat without pier prices?"
            },
            {
              "who": "Tom",
              "de": "Nicht in der ersten Strandreihe.",
              "en": "Not in the first row on the beach."
            },
            {
              "who": "Anna",
              "de": "Zweite Reihe.",
              "en": "Second row."
            }
          ],
          "vocab": [
            {
              "de": "überlaufen",
              "en": "overcrowded"
            },
            {
              "de": "abseits",
              "en": "off"
            },
            {
              "de": "bequem",
              "en": "comfortable"
            },
            {
              "de": "der Sturm",
              "en": "storm"
            },
            {
              "de": "die Strandreihe",
              "en": "beach row"
            }
          ]
        },
        "C1": {
          "title": "Rügen bei Wind: Kreide oder Schloss?",
          "titleEn": "Rügen in the wind: chalk or castle?",
          "lines": [
            {
              "who": "Tourist",
              "de": "Wir wollten zu den Kreidefelsen, aber der Wind ist scharf. Ist der Weg noch zumutbar mit Kleinkind?",
              "en": "We wanted to go to the chalk cliffs, but the wind is sharp. Is the path still reasonable with a toddler?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Der Stufenweg wird unangenehm. Bleiben Sie oben am Aussichtspunkt oder fahren Sie nach Schwerin zum Schloss.",
              "en": "The stepped path gets unpleasant. Stay up at the viewpoint or go to Schwerin to the castle."
            },
            {
              "who": "Tourist",
              "de": "Stralsund und Wismar an einem Tag – schaffbar?",
              "en": "Stralsund and Wismar in one day – doable?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Nur von außen und mit Stress. Besser eine Altstadt richtig, die andere beim nächsten Besuch.",
              "en": "Only from outside and with stress. Better one old town properly, the other on the next visit."
            },
            {
              "who": "Tourist",
              "de": "Zum Mittag: Fischbrötchen oder etwas Warmes drinnen?",
              "en": "For lunch: fish roll or something warm indoors?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Bei dem Wind drinnen. Sanddorntee hilft gegen die Kälte, auch wenn er säuerlich ist.",
              "en": "In this wind, indoors. Sea-buckthorn tea helps against the cold, even if it is tart."
            },
            {
              "who": "Tourist",
              "de": "Säuerlich ist okay. Hauptsache kein nasses Kind am Kreiderand.",
              "en": "Tart is okay. The main thing is no wet child at the chalk edge."
            },
            {
              "who": "Mitarbeiterin",
              "de": "Genau. Die Felsen laufen nicht weg – der Regen schon.",
              "en": "Exactly. The cliffs will not run away – the rain will."
            }
          ],
          "vocab": [
            {
              "de": "zumutbar",
              "en": "reasonable / acceptable"
            },
            {
              "de": "der Aussichtspunkt",
              "en": "viewpoint"
            },
            {
              "de": "schaffbar",
              "en": "doable"
            },
            {
              "de": "säuerlich",
              "en": "tart / sourish"
            },
            {
              "de": "der Rand",
              "en": "edge"
            }
          ]
        },
        "C2": {
          "title": "Ostseeküste ohne Postkartenpflicht",
          "titleEn": "Baltic coast without postcard duty",
          "lines": [
            {
              "who": "Wanderin",
              "de": "Ich wollte die Kreide unbedingt weiß sehen. Heute ist alles grau. Lohnt der Weg trotzdem?",
              "en": "I absolutely wanted to see the chalk white. Today everything is grey. Is the walk still worth it?"
            },
            {
              "who": "Fährmann",
              "de": "Ja, weil Grau die Küste ehrlicher zeigt. Sonne macht Kalender, Wind macht Charakter.",
              "en": "Yes, because grey shows the coast more honestly. Sun makes a calendar; wind makes character."
            },
            {
              "who": "Wanderin",
              "de": "Müritz statt Ostsee – wäre das die klügere Alternative gewesen?",
              "en": "Müritz instead of the Baltic – would that have been the smarter alternative?"
            },
            {
              "who": "Fährmann",
              "de": "Für Ruhe ja. Für Salzluft und Möwen nein. Es kommt darauf an, was Sie nach Hause tragen wollen.",
              "en": "For quiet yes. For salt air and gulls no. It depends on what you want to take home."
            },
            {
              "who": "Wanderin",
              "de": "Ich trage oft nur Fotos nach Hause und merke später, dass ich nichts gehört habe.",
              "en": "I often only take photos home and later notice that I heard nothing."
            },
            {
              "who": "Fährmann",
              "de": "Dann stellen Sie das Handy für eine Stunde weg. Der Bodden klingt anders als das offene Meer.",
              "en": "Then put the phone away for an hour. The bodden sounds different from the open sea."
            },
            {
              "who": "Wanderin",
              "de": "Und essen? Fischbrötchen am Steg fühlt sich klischiert an.",
              "en": "And food? A fish roll on the jetty feels clichéd."
            },
            {
              "who": "Fährmann",
              "de": "Klischiert und trotzdem richtig, wenn der Fisch frisch ist. Sonst Rote Grütze drinnen und fertig.",
              "en": "Clichéd and still right if the fish is fresh. Otherwise red berry pudding indoors and done."
            }
          ],
          "vocab": [
            {
              "de": "unbedingt",
              "en": "absolutely"
            },
            {
              "de": "ehrlich",
              "en": "honest"
            },
            {
              "de": "darauf ankommen",
              "en": "to depend on"
            },
            {
              "de": "der Bodden",
              "en": "bodden (coastal lagoon)"
            },
            {
              "de": "der Steg",
              "en": "jetty"
            }
          ]
        }
      }
    },
    "DE-NI": {
      "name": "Niedersachsen",
      "nameEn": "Lower Saxony",
      "capital": "Hannover (Hanover)",
      "tagline": "From the North Sea coast to the Harz mountains, with heathland in between.",
      "taglineDe": "Von der Nordseeküste bis zum Harz, dazwischen die Heide.",
      "sights": [
        {
          "name": "Herrenhäuser Gärten",
          "en": "Herrenhausen Gardens, Hanover",
          "img": "images/sights/herrenhaeuser-gaerten.jpg",
          "note": "Baroque gardens with fountains and a palace museum.",
          "noteDe": "Barocke Gärten mit Springbrunnen und einem Schlossmuseum."
        },
        {
          "name": "Lüneburger Heide",
          "en": "Lüneburg Heath",
          "img": "images/sights/lueneburger-heide.jpg",
          "note": "Heathland famous for purple heather in late summer and the Heidschnucke sheep.",
          "noteDe": "Heidelandschaft, berühmt für lilafarbenes Heidekraut im Spätsommer und die Heidschnucken."
        },
        {
          "name": "Harz",
          "en": "Harz mountains",
          "img": "images/sights/harz.jpg",
          "note": "Forested low mountains with the Brocken peak; shared with Saxony-Anhalt and Thuringia.",
          "noteDe": "Bewaldete Mittelgebirge mit dem Brocken; geteilt mit Sachsen-Anhalt und Thüringen."
        },
        {
          "name": "Wattenmeer",
          "en": "Wadden Sea",
          "img": "images/sights/wattenmeer.jpg",
          "note": "UNESCO-listed tidal flats on the North Sea coast, with the East Frisian Islands.",
          "noteDe": "UNESCO-Welterbe: Wattenmeer an der Nordseeküste, mit den Ostfriesischen Inseln."
        }
      ],
      "food": [
        {
          "name": "Grünkohl mit Pinkel",
          "en": "kale with Pinkel sausage",
          "img": "images/food/gruenkohl-mit-pinkel.jpg",
          "note": "Winter kale dish with smoked sausage, popular in the northwest.",
          "noteDe": "Grünkohlgericht mit geräucherter Wurst, beliebt im Nordwesten."
        },
        {
          "name": "Braunschweiger Mettwurst",
          "en": "Braunschweig spreadable sausage",
          "img": "images/food/braunschweiger-mettwurst.jpg",
          "note": "Soft smoked pork sausage from Braunschweig, spread on bread.",
          "noteDe": "Weiche, geräucherte Schweinswurst aus Braunschweig, auf Brot gestrichen."
        },
        {
          "name": "Heidschnuckenbraten",
          "en": "roast heath sheep",
          "img": "images/food/heidschnuckenbraten.jpg",
          "note": "Roast of the small Lüneburg Heath sheep.",
          "noteDe": "Braten vom kleinen Heidschnuckenschaf der Lüneburger Heide."
        }
      ],
      "conversations": {
        "A1": {
          "title": "In der Lüneburger Heide",
          "titleEn": "In the Lüneburg Heath",
          "lines": [
            {
              "who": "Wanderin",
              "de": "Entschuldigung, ist das der Weg nach Wilsede?",
              "en": "Excuse me, is this the way to Wilsede?"
            },
            {
              "who": "Schäfer",
              "de": "Ja, immer geradeaus. Das ist eine Stunde zu Fuß.",
              "en": "Yes, straight ahead. It’s one hour on foot."
            },
            {
              "who": "Wanderin",
              "de": "Danke! Sind das Ihre Schafe?",
              "en": "Thanks! Are those your sheep?"
            },
            {
              "who": "Schäfer",
              "de": "Ja, das sind Heidschnucken.",
              "en": "Yes, those are Heidschnucke (heath sheep)."
            },
            {
              "who": "Wanderin",
              "de": "Wie süß! Darf ich ein Foto machen?",
              "en": "How cute! May I take a photo?"
            },
            {
              "who": "Schäfer",
              "de": "Natürlich!",
              "en": "Of course!"
            }
          ],
          "vocab": [
            {
              "de": "der Weg",
              "en": "path / way"
            },
            {
              "de": "geradeaus",
              "en": "straight ahead"
            },
            {
              "de": "zu Fuß",
              "en": "on foot"
            },
            {
              "de": "das Schaf / die Schafe",
              "en": "sheep"
            },
            {
              "de": "die Heidschnucke",
              "en": "heath sheep of the Lüneburg Heath"
            },
            {
              "de": "Darf ich …?",
              "en": "May I …?"
            }
          ]
        },
        "A2": {
          "title": "In der Lüneburger Heide",
          "titleEn": "In the Lüneburg Heath",
          "lines": [
            {
              "who": "Wanderin",
              "de": "Entschuldigung, ist dieser Weg zum Heidschnuckenstall richtig?",
              "en": "Excuse me, is this the right path to the Heidschnucke sheep barn?"
            },
            {
              "who": "Schäfer",
              "de": "Ja, geradeaus bis zur Kurve, dann links.",
              "en": "Yes, straight on to the bend, then left."
            },
            {
              "who": "Wanderin",
              "de": "Darf man die Schafe streicheln?",
              "en": "May one stroke the sheep?"
            },
            {
              "who": "Schäfer",
              "de": "Lieber nicht – sie sollen ruhig fressen.",
              "en": "Better not – they should graze quietly."
            },
            {
              "who": "Wanderin",
              "de": "Gibt es hier Heidehonig zu kaufen?",
              "en": "Is there heath honey for sale here?"
            },
            {
              "who": "Schäfer",
              "de": "Am Hofladen, nach der Tour.",
              "en": "At the farm shop, after the tour."
            },
            {
              "who": "Wanderin",
              "de": "Danke!",
              "en": "Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "geradeaus",
              "en": "straight on"
            },
            {
              "de": "die Kurve",
              "en": "bend"
            },
            {
              "de": "streicheln",
              "en": "to stroke"
            },
            {
              "de": "ruhen",
              "en": "quietly"
            },
            {
              "de": "der Hofladen",
              "en": "farm shop"
            }
          ]
        },
        "B1": {
          "title": "Heide, Honig und Hannover",
          "titleEn": "Heath, honey and Hanover",
          "lines": [
            {
              "who": "Wanderin",
              "de": "Wir wollen Heide und später Hannover. Reicht der Tag?",
              "en": "We want the heath and later Hanover. Is the day enough?"
            },
            {
              "who": "Schäfer",
              "de": "Heide am Vormittag, Hannover nachmittags – mit Auto oder Bahn.",
              "en": "Heath in the morning, Hanover in the afternoon – by car or train."
            },
            {
              "who": "Wanderin",
              "de": "Sind die Wege nach Regen schlammig?",
              "en": "Are the paths muddy after rain?"
            },
            {
              "who": "Schäfer",
              "de": "Ja. Feste Schuhe. Im Hochsommer eher sandig und heiß.",
              "en": "Yes. Sturdy shoes. In high summer rather sandy and hot."
            },
            {
              "who": "Wanderin",
              "de": "Grünkohl – schon jetzt?",
              "en": "Kale – already now?"
            },
            {
              "who": "Schäfer",
              "de": "Eher im Winter. Jetzt Honig und Brot.",
              "en": "More in winter. Now honey and bread."
            },
            {
              "who": "Wanderin",
              "de": "Honig und Brot – gut.",
              "en": "Honey and bread – good."
            },
            {
              "who": "Schäfer",
              "de": "Das schmeckt nach Heide.",
              "en": "That tastes of heath."
            }
          ],
          "vocab": [
            {
              "de": "reichen",
              "en": "to be enough"
            },
            {
              "de": "schlammig",
              "en": "muddy"
            },
            {
              "de": "sandig",
              "en": "sandy"
            },
            {
              "de": "der Grünkohl",
              "en": "kale"
            },
            {
              "de": "der Hochsommer",
              "en": "high summer"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Touristenpfad und Schafsgeduld",
          "titleEn": "Between tourist path and sheep patience",
          "lines": [
            {
              "who": "Wanderin",
              "de": "Die Heide ist voller Menschen zur Blüte. Wann ist sie ruhiger?",
              "en": "The heath is full of people at bloom time. When is it quieter?"
            },
            {
              "who": "Schäfer",
              "de": "Früh oder außerhalb der Hauptsaison. Die Schafe mögen das auch.",
              "en": "Early or outside the main season. The sheep like that too."
            },
            {
              "who": "Wanderin",
              "de": "Sollte man Celle an denselben Tag anhängen?",
              "en": "Should one add Celle on the same day?"
            },
            {
              "who": "Schäfer",
              "de": "Nur wenn Sie hetzen mögen. Lieber Heide mit Atem.",
              "en": "Only if you like rushing. Better heath with breath."
            },
            {
              "who": "Wanderin",
              "de": "Angenommen, Hitze: kurze Runde oder absagen?",
              "en": "Suppose there is heat: short loop or cancel?"
            },
            {
              "who": "Schäfer",
              "de": "Kurze Runde, viel Wasser. Die Heide verzeiht Unvernunft nicht.",
              "en": "Short loop, lots of water. The heath does not forgive foolishness."
            },
            {
              "who": "Wanderin",
              "de": "Wo kaufen Einheimische Honig ohne Busparkplatz?",
              "en": "Where do locals buy honey without a coach park?"
            },
            {
              "who": "Schäfer",
              "de": "Kleine Höfe abseits der Hauptparkplätze.",
              "en": "Small farms away from the main car parks."
            },
            {
              "who": "Wanderin",
              "de": "Abseits – verstanden.",
              "en": "Away from them – understood."
            }
          ],
          "vocab": [
            {
              "de": "die Blüte",
              "en": "bloom"
            },
            {
              "de": "die Hauptsaison",
              "en": "main season"
            },
            {
              "de": "hetzen",
              "en": "to rush"
            },
            {
              "de": "die Unvernunft",
              "en": "foolishness"
            },
            {
              "de": "der Hof",
              "en": "farm"
            }
          ]
        },
        "C1": {
          "title": "Heide oder Harz – Streit um den Tagesplan",
          "titleEn": "Heath or Harz – arguing over the day plan",
          "lines": [
            {
              "who": "Reisende",
              "de": "Mein Mann will in den Harz, ich in die Lüneburger Heide. Wir haben ein Auto und acht Stunden.",
              "en": "My husband wants to go to the Harz, I to the Lüneburg Heath. We have a car and eight hours."
            },
            {
              "who": "Schäfer",
              "de": "Beides in acht Stunden ist Unsinn. Heide ist weiter und flacher, Harz steiler und kühler.",
              "en": "Both in eight hours is nonsense. The heath is wider and flatter; the Harz is steeper and cooler."
            },
            {
              "who": "Reisende",
              "de": "Wir haben ein Kleinkind im Buggy. Was ist praktikabler?",
              "en": "We have a toddler in a buggy. What is more practical?"
            },
            {
              "who": "Schäfer",
              "de": "Heide, auf den Hauptwegen. Im Harz werden viele Pfade steinig.",
              "en": "Heath, on the main paths. In the Harz many trails get stony."
            },
            {
              "who": "Reisende",
              "de": "Herrenhäuser Gärten als Kompromiss für Hannover?",
              "en": "Herrenhausen Gardens as a compromise for Hanover?"
            },
            {
              "who": "Schäfer",
              "de": "Schöner Kompromiss, aber kein Ersatz für Heidewind. Planen Sie die Gärten für den nächsten Nieselregen.",
              "en": "A nice compromise, but no substitute for heath wind. Save the gardens for the next drizzle."
            },
            {
              "who": "Reisende",
              "de": "Zum Essen danach: Grünkohl – auch im Frühjahr?",
              "en": "To eat afterwards: kale – even in spring?"
            },
            {
              "who": "Schäfer",
              "de": "Eher Wintergericht. Jetzt besser eine solide Suppe und Heidschnucke nur, wenn sie auf der Karte steht.",
              "en": "More of a winter dish. Now better a solid soup, and heath mutton only if it is on the menu."
            }
          ],
          "vocab": [
            {
              "de": "der Unsinn",
              "en": "nonsense"
            },
            {
              "de": "praktikabel",
              "en": "practical"
            },
            {
              "de": "der Buggy",
              "en": "stroller"
            },
            {
              "de": "der Ersatz",
              "en": "substitute"
            },
            {
              "de": "die Heidschnucke",
              "en": "heath mutton / Heidschnucke sheep"
            }
          ]
        },
        "C2": {
          "title": "Niedersachsen in der Fläche lesen",
          "titleEn": "Reading Lower Saxony across the land",
          "lines": [
            {
              "who": "Besucher",
              "de": "Niedersachsen wirkt auf der Karte riesig und im Kopf unscharf. Womit soll ich anfangen, ohne mich zu verzetteln?",
              "en": "Lower Saxony looks huge on the map and fuzzy in my head. What should I start with without getting sidetracked?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Wählen Sie ein Thema: Meer, Heide oder Berg. Das Wattenmeer allein kann einen Tag füllen, wenn Sie dem Wattführer folgen.",
              "en": "Choose a theme: sea, heath or mountain. The Wadden Sea alone can fill a day if you follow the mudflat guide."
            },
            {
              "who": "Besucher",
              "de": "Wattwandern mit begrenzter Deutschkenntnis – riskant?",
              "en": "Mudflat hiking with limited German – risky?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Nur ohne Führung. Mit Gruppe und klaren Zeichen ist es machbar. Allein gehen Sie nicht raus.",
              "en": "Only without a guide. With a group and clear signals it is doable. Do not go out alone."
            },
            {
              "who": "Besucher",
              "de": "Braunschweiger Mettwurst als Souvenir – hält die im Gepäck?",
              "en": "Brunswick mettwurst as a souvenir – will it keep in luggage?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Gekühlt und dicht verpackt ja, für ein, zwei Tage. Nicht neben die Zahnbürste legen.",
              "en": "Chilled and tightly packed yes, for a day or two. Do not put it next to the toothbrush."
            },
            {
              "who": "Besucher",
              "de": "Ich neige dazu, zu viele Stopps einzuplanen und dann genervt anzukommen.",
              "en": "I tend to plan too many stops and then arrive annoyed."
            },
            {
              "who": "Mitarbeiter",
              "de": "Dann streichen Sie die Hälfte im Voraus. In Niedersachsen gewinnt, wer Entfernungen ernst nimmt.",
              "en": "Then cut half in advance. In Lower Saxony the winner is whoever takes distances seriously."
            }
          ],
          "vocab": [
            {
              "de": "unscharf",
              "en": "fuzzy / unclear"
            },
            {
              "de": "sich verzetteln",
              "en": "to get sidetracked"
            },
            {
              "de": "das Watt",
              "en": "mudflat"
            },
            {
              "de": "machbar",
              "en": "doable"
            },
            {
              "de": "genervt",
              "en": "annoyed"
            }
          ]
        }
      }
    },
    "DE-NW": {
      "name": "Nordrhein-Westfalen",
      "nameEn": "North Rhine-Westphalia",
      "capital": "Düsseldorf",
      "tagline": "Germany’s most populous state: the Rhine, the Ruhr and carnival.",
      "taglineDe": "Deutschlands bevölkerungsreichstes Bundesland: Rhein, Ruhr und Karneval.",
      "sights": [
        {
          "name": "Kölner Dom",
          "en": "Cologne Cathedral",
          "img": "images/sights/koelner-dom.jpg",
          "note": "Gothic cathedral and UNESCO World Heritage site, right next to Cologne’s main station.",
          "noteDe": "Gotischer Dom und UNESCO-Welterbe, direkt neben dem Kölner Hauptbahnhof."
        },
        {
          "name": "Zeche Zollverein",
          "en": "Zollverein Coal Mine, Essen",
          "img": "images/sights/zeche-zollverein.jpg",
          "note": "UNESCO-listed former coal mine and coking plant in the Ruhr area.",
          "noteDe": "UNESCO-Welterbe: ehemalige Zeche und Kokerei im Ruhrgebiet."
        },
        {
          "name": "Düsseldorfer Altstadt",
          "en": "Düsseldorf Old Town",
          "img": "images/sights/duesseldorfer-altstadt.jpg",
          "note": "Historic old town on the Rhine, known for its pubs.",
          "noteDe": "Historische Altstadt am Rhein, bekannt für ihre Kneipen."
        },
        {
          "name": "Hermannsdenkmal",
          "en": "Hermann Monument",
          "img": "images/sights/hermannsdenkmal.jpg",
          "note": "Statue in the Teutoburg Forest near Detmold commemorating Arminius.",
          "noteDe": "Statue im Teutoburger Wald bei Detmold zur Erinnerung an Arminius."
        }
      ],
      "food": [
        {
          "name": "Rheinischer Sauerbraten",
          "en": "Rhenish pot roast",
          "img": "images/food/rheinischer-sauerbraten.jpg",
          "note": "Beef marinated in vinegar and raisins, served with a sweet-sour gravy.",
          "noteDe": "Rindfleisch, mariniert in Essig und Rosinen, mit süß-saurer Soße."
        },
        {
          "name": "Himmel un Ääd",
          "en": "“heaven and earth”",
          "img": "images/food/himmel-un-aeaed.jpg",
          "note": "Mashed potatoes (“earth”) and apple sauce (“heaven”), often with black pudding.",
          "noteDe": "Kartoffelpüree („Erde“) und Apfelmus („Himmel“), oft mit Blutwurst."
        },
        {
          "name": "Halve Hahn",
          "en": "rye roll with Gouda",
          "img": "images/food/halve-hahn.jpg",
          "note": "Cologne pub snack: a rye roll with aged Gouda, pickles and onions – no chicken, despite the name.",
          "noteDe": "Kölner Kneipensnack: ein Roggenbrötchen mit altem Gouda, Gurken und Zwiebeln – trotz des Namens kein Huhn."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Vor dem Kölner Dom",
          "titleEn": "In front of Cologne Cathedral",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Entschuldigung, darf man den Dom besichtigen?",
              "en": "Excuse me, can one visit the cathedral?"
            },
            {
              "who": "Passant",
              "de": "Ja, aber heute gibt es um zwölf Uhr eine Messe.",
              "en": "Yes, but today there is a mass at twelve o’clock."
            },
            {
              "who": "Besucherin",
              "de": "Und der Turm? Kann man hochgehen?",
              "en": "And the tower? Can one go up?"
            },
            {
              "who": "Passant",
              "de": "Ja, der Eingang ist auf der Südseite.",
              "en": "Yes, the entrance is on the south side."
            },
            {
              "who": "Besucherin",
              "de": "Vielen Dank für Ihre Hilfe!",
              "en": "Thank you very much for your help!"
            },
            {
              "who": "Passant",
              "de": "Bitte schön! Viel Spaß!",
              "en": "You’re welcome! Have fun!"
            }
          ],
          "vocab": [
            {
              "de": "der Dom",
              "en": "cathedral"
            },
            {
              "de": "besichtigen",
              "en": "to visit / tour (a sight)"
            },
            {
              "de": "die Messe",
              "en": "mass (church service)"
            },
            {
              "de": "der Turm",
              "en": "tower"
            },
            {
              "de": "der Eingang",
              "en": "entrance"
            },
            {
              "de": "Viel Spaß!",
              "en": "Have fun!"
            }
          ]
        },
        "A2": {
          "title": "Vor dem Kölner Dom",
          "titleEn": "In front of Cologne Cathedral",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Entschuldigung, ist der Dominnenraum jetzt geöffnet?",
              "en": "Excuse me, is the cathedral interior open now?"
            },
            {
              "who": "Passant",
              "de": "Ja. Sicherheitsschleuse am Eingang, Taschenkontrolle.",
              "en": "Yes. Security check at the entrance, bag check."
            },
            {
              "who": "Besucherin",
              "de": "Darf man die Türme steigen?",
              "en": "May one climb the towers?"
            },
            {
              "who": "Passant",
              "de": "Gegen Gebühr, wenn wetterfrei. Viele Stufen.",
              "en": "For a fee, if weather allows. Many steps."
            },
            {
              "who": "Besucherin",
              "de": "Wo trinkt man danach ein Kölsch?",
              "en": "Where does one drink a Kölsch afterwards?"
            },
            {
              "who": "Passant",
              "de": "In der Altstadt, ein paar Gassen weiter – nicht an der lautesten Ecke.",
              "en": "In the old town, a few alleys further – not on the loudest corner."
            },
            {
              "who": "Besucherin",
              "de": "Danke!",
              "en": "Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "die Schleuse",
              "en": "checkpoint"
            },
            {
              "de": "die Gebühr",
              "en": "fee"
            },
            {
              "de": "die Stufe",
              "en": "step"
            },
            {
              "de": "die Gasse",
              "en": "alley"
            },
            {
              "de": "das Kölsch",
              "en": "Cologne beer"
            }
          ]
        },
        "B1": {
          "title": "Dom, Rhein und Brauhaus",
          "titleEn": "Cathedral, Rhine and brewery pub",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Dom und Hohenzollernbrücke – danach Brauhaus?",
              "en": "Cathedral and Hohenzollern Bridge – brewery pub afterwards?"
            },
            {
              "who": "Passant",
              "de": "Ja. Brücke kurz, dann essen. Der Dom bleibt stehen.",
              "en": "Yes. Bridge briefly, then eat. The cathedral will still be there."
            },
            {
              "who": "Besucherin",
              "de": "Ist die Domplatte immer so voll?",
              "en": "Is the cathedral square always so full?"
            },
            {
              "who": "Passant",
              "de": "Mittags ja. Früh oder spät atmet sie.",
              "en": "At midday yes. Early or late it breathes."
            },
            {
              "who": "Besucherin",
              "de": "Himmel un Ääd oder Halve Hahn?",
              "en": "Himmel un Ääd or Halve Hahn?"
            },
            {
              "who": "Passant",
              "de": "Halve Hahn ist schneller. Himmel un Ääd braucht Zeit.",
              "en": "Halve Hahn is quicker. Himmel un Ääd needs time."
            },
            {
              "who": "Besucherin",
              "de": "Dann Halve Hahn.",
              "en": "Then Halve Hahn."
            },
            {
              "who": "Passant",
              "de": "Sehr praktisch in NRW.",
              "en": "Very practical in NRW."
            }
          ],
          "vocab": [
            {
              "de": "atmen",
              "en": "to breathe"
            },
            {
              "de": "schnell",
              "en": "quick"
            },
            {
              "de": "praktisch",
              "en": "practical"
            },
            {
              "de": "die Domplatte",
              "en": "cathedral square"
            },
            {
              "de": "brauchen",
              "en": "to need"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Domstein und Rheinpegel",
          "titleEn": "Between cathedral stone and Rhine level",
          "lines": [
            {
              "who": "Besucherin",
              "de": "NRW wirkt industriell. Ist Köln die Ausnahme?",
              "en": "NRW feels industrial. Is Cologne the exception?"
            },
            {
              "who": "Passant",
              "de": "Köln ist eine Stimme davon – Rhein, Brauhaus, und Arbeit im Umland.",
              "en": "Cologne is one voice of it – Rhine, brewery pub, and work in the surrounding area."
            },
            {
              "who": "Besucherin",
              "de": "Sollte man den Dom besteigen, wenn man Höhenangst hat?",
              "en": "Should one climb the cathedral if one is afraid of heights?"
            },
            {
              "who": "Passant",
              "de": "Nein. Innenraum reicht. Die Türme sind optional.",
              "en": "No. The interior is enough. The towers are optional."
            },
            {
              "who": "Besucherin",
              "de": "Angenommen, Karneval: Dom trotzdem?",
              "en": "Suppose it is carnival: cathedral anyway?"
            },
            {
              "who": "Passant",
              "de": "Ja, aber früh. Später gehört die Stadt dem Zug.",
              "en": "Yes, but early. Later the city belongs to the parade."
            },
            {
              "who": "Besucherin",
              "de": "Wo sitzen Kölner ohne Touristenchor?",
              "en": "Where do Cologne people sit without a tourist chorus?"
            },
            {
              "who": "Passant",
              "de": "Nicht in der ersten Reihe zur Domplatte.",
              "en": "Not in the front row facing the square."
            },
            {
              "who": "Besucherin",
              "de": "Weiter weg also.",
              "en": "Further away then."
            }
          ],
          "vocab": [
            {
              "de": "industriell",
              "en": "industrial"
            },
            {
              "de": "das Umland",
              "en": "surrounding area"
            },
            {
              "de": "die Höhenangst",
              "en": "fear of heights"
            },
            {
              "de": "optional",
              "en": "optional"
            },
            {
              "de": "der Zug",
              "en": "parade / train"
            }
          ]
        },
        "C1": {
          "title": "Dom oder Zollverein – eine klare Entscheidung",
          "titleEn": "Cathedral or Zollverein – a clear decision",
          "lines": [
            {
              "who": "Tourist",
              "de": "Wir streiten: Kölner Dom zuerst oder Zeche Zollverein in Essen?",
              "en": "We are arguing: Cologne Cathedral first or Zollverein Colliery in Essen?"
            },
            {
              "who": "Passant",
              "de": "Am selben Tag beides ist sportlich. Dom ist Stadtmitte und sofort da; Zollverein braucht Anfahrt und Schuhe zum Laufen.",
              "en": "Both on the same day is ambitious. The cathedral is city centre and right there; Zollverein needs travel time and walking shoes."
            },
            {
              "who": "Tourist",
              "de": "Unser Teenager will Industrie, wir wollen den Domturm steigen.",
              "en": "Our teenager wants industry; we want to climb the cathedral tower."
            },
            {
              "who": "Passant",
              "de": "Dann Domturm heute, Zollverein morgen. Der Turm hat viele Stufen und wenig Geduld für müde Beine danach.",
              "en": "Then cathedral tower today, Zollverein tomorrow. The tower has many steps and little patience for tired legs afterwards."
            },
            {
              "who": "Tourist",
              "de": "In Düsseldorf wären wir näher an der Altstadt und dem Altbier…",
              "en": "In Düsseldorf we would be closer to the old town and Altbier…"
            },
            {
              "who": "Passant",
              "de": "Andere Stadt, anderer Streit. Bleiben Sie heute bei Köln oder Essen, nicht noch eine dritte Front.",
              "en": "Different city, different argument. Stay with Cologne or Essen today, not a third front."
            },
            {
              "who": "Tourist",
              "de": "Zum Essen vor dem Steigen: eher leicht?",
              "en": "To eat before the climb: something light?"
            },
            {
              "who": "Passant",
              "de": "Ja. Halve Hahn ist Brot mit Käse – gut. Himmel un Ääd danach, nicht davor.",
              "en": "Yes. Halve Hahn is bread with cheese – good. Himmel un Ääd afterwards, not before."
            }
          ],
          "vocab": [
            {
              "de": "sportlich",
              "en": "ambitious / sporty"
            },
            {
              "de": "die Anfahrt",
              "en": "journey there"
            },
            {
              "de": "die Stufe",
              "en": "step"
            },
            {
              "de": "die Front",
              "en": "front (of an argument)"
            },
            {
              "de": "leicht",
              "en": "light"
            }
          ]
        },
        "C2": {
          "title": "NRW zwischen Domstein und Förderturm",
          "titleEn": "NRW between cathedral stone and winding tower",
          "lines": [
            {
              "who": "Besucherin",
              "de": "NRW wird oft als Ballungsraum abgetan. Wo spüren Sie noch Eigenheit statt Durchgangsverkehr?",
              "en": "NRW is often dismissed as a conurbation. Where do you still feel character instead of through traffic?"
            },
            {
              "who": "Köbes",
              "de": "In der Altstadt, wenn das Kölsch in der Stange bleibt und nicht nur auf dem Tablett rast. Und auf Zollverein, wenn die Maschinen schweigen und trotzdem sprechen.",
              "en": "In the old town when the Kölsch stays in the glass and does not only race on the tray. And at Zollverein when the machines are silent and still speak."
            },
            {
              "who": "Besucherin",
              "de": "Sauerbraten – Touristenessen oder Sonntagsessen?",
              "en": "Sauerbraten – tourist food or Sunday food?"
            },
            {
              "who": "Köbes",
              "de": "Sonntagsessen, das Touristen entdeckt haben. Nehmen Sie ihn, wo die Soße nach Zeit schmeckt, nicht nach Fertigprodukt.",
              "en": "Sunday food that tourists discovered. Take it where the sauce tastes of time, not of a ready-made product."
            },
            {
              "who": "Besucherin",
              "de": "Ich habe Angst, den Dom nur abzuhaken und nichts mitzunehmen.",
              "en": "I am afraid of only ticking off the cathedral and taking nothing with me."
            },
            {
              "who": "Köbes",
              "de": "Dann gehen Sie rein, setzen sich und schauen zwanzig Minuten nach oben, ohne Foto. Der Stein braucht Zeit.",
              "en": "Then go inside, sit down and look up for twenty minutes without a photo. The stone needs time."
            },
            {
              "who": "Besucherin",
              "de": "Und das Hermannsdenkmal? Steht auf manchen Listen.",
              "en": "And the Hermann Monument? It is on some lists."
            },
            {
              "who": "Köbes",
              "de": "Für NRW-Vollständigkeit vielleicht. Für Ihren heutigen Tag eher zu weit. Lassen Sie Listen lügen.",
              "en": "For NRW completeness maybe. For your day today rather too far. Let lists lie."
            }
          ],
          "vocab": [
            {
              "de": "abtun",
              "en": "to dismiss"
            },
            {
              "de": "die Eigenheit",
              "en": "character / peculiarity"
            },
            {
              "de": "die Stange",
              "en": "Kölsch glass (cylindrical)"
            },
            {
              "de": "abhaken",
              "en": "to tick off"
            },
            {
              "de": "die Vollständigkeit",
              "en": "completeness"
            }
          ]
        }
      }
    },
    "DE-RP": {
      "name": "Rheinland-Pfalz",
      "nameEn": "Rhineland-Palatinate",
      "capital": "Mainz",
      "tagline": "Wine country along the Rhine and Moselle, with Roman Trier.",
      "taglineDe": "Weinland an Rhein und Mosel, mit dem römischen Trier.",
      "sights": [
        {
          "name": "Oberes Mittelrheintal",
          "en": "Upper Middle Rhine Valley",
          "img": "images/sights/oberes-mittelrheintal.jpg",
          "note": "UNESCO-listed Rhine gorge with castles and the Lorelei rock.",
          "noteDe": "UNESCO-Welterbe: Rheinschlucht mit Burgen und dem Loreleyfelsen."
        },
        {
          "name": "Porta Nigra",
          "en": "Porta Nigra, Trier",
          "img": "images/sights/porta-nigra.jpg",
          "note": "Roman city gate in Trier, part of the city’s UNESCO-listed Roman monuments.",
          "noteDe": "Römisches Stadttor in Trier, Teil der UNESCO-Welterbe-Römerbauten der Stadt."
        },
        {
          "name": "Dom zu Speyer",
          "en": "Speyer Cathedral",
          "img": "images/sights/dom-zu-speyer.jpg",
          "note": "Huge Romanesque cathedral and burial place of medieval emperors; UNESCO-listed.",
          "noteDe": "Gewaltiger romanischer Dom und Grablege mittelalterlicher Kaiser; UNESCO-Welterbe."
        },
        {
          "name": "Moseltal",
          "en": "Moselle valley",
          "img": "images/sights/moseltal.jpg",
          "note": "Steep vineyards and pretty wine villages along the Moselle river.",
          "noteDe": "Steile Weinberge und hübsche Weindörfer entlang der Mosel."
        }
      ],
      "food": [
        {
          "name": "Pfälzer Saumagen",
          "en": "Palatine stuffed pig’s stomach",
          "img": "images/food/pfaelzer-saumagen.jpg",
          "note": "Pig’s stomach filled with pork, potatoes and spices, sliced and fried – a Palatinate speciality.",
          "noteDe": "Schweinemagen, gefüllt mit Schweinefleisch, Kartoffeln und Gewürzen, in Scheiben gebraten – eine Pfälzer Spezialität."
        },
        {
          "name": "Dibbelabbes",
          "en": "potato cake",
          "img": "images/food/dibbelabbes.jpg",
          "note": "Pan-fried grated-potato cake with leeks and bacon, shared with Saarland.",
          "noteDe": "In der Pfanne gebratener Kartoffelkuchen aus geriebenen Kartoffeln mit Lauch und Speck, auch im Saarland bekannt."
        },
        {
          "name": "Riesling",
          "en": "Riesling wine",
          "img": "images/food/riesling.jpg",
          "note": "The region’s famous white wine; Germany’s largest wine-growing area is Rheinhessen.",
          "noteDe": "Der berühmte Weißwein der Region; Deutschlands größtes Weinbaugebiet ist Rheinhessen."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Bei einer Weinprobe an der Mosel",
          "titleEn": "At a wine tasting on the Moselle",
          "lines": [
            {
              "who": "Winzerin",
              "de": "Herzlich willkommen! Möchten Sie einen Riesling probieren?",
              "en": "Welcome! Would you like to try a Riesling?"
            },
            {
              "who": "Gast",
              "de": "Ja, gern. Ist er süß oder trocken?",
              "en": "Yes, please. Is it sweet or dry?"
            },
            {
              "who": "Winzerin",
              "de": "Dieser hier ist halbtrocken.",
              "en": "This one here is semi-dry."
            },
            {
              "who": "Gast",
              "de": "Mmm, der schmeckt sehr gut!",
              "en": "Mmm, it tastes very good!"
            },
            {
              "who": "Winzerin",
              "de": "Möchten Sie eine Flasche kaufen?",
              "en": "Would you like to buy a bottle?"
            },
            {
              "who": "Gast",
              "de": "Ja, eine Flasche, bitte.",
              "en": "Yes, one bottle, please."
            }
          ],
          "vocab": [
            {
              "de": "der Wein",
              "en": "wine"
            },
            {
              "de": "die Weinprobe",
              "en": "wine tasting"
            },
            {
              "de": "probieren",
              "en": "to try / taste"
            },
            {
              "de": "trocken",
              "en": "dry"
            },
            {
              "de": "halbtrocken",
              "en": "semi-dry / off-dry"
            },
            {
              "de": "die Flasche",
              "en": "bottle"
            }
          ]
        },
        "A2": {
          "title": "Bei der Weinprobe an der Mosel",
          "titleEn": "At a wine tasting on the Moselle",
          "lines": [
            {
              "who": "Gast",
              "de": "Guten Tag! Können wir zwei Sorten Riesling probieren?",
              "en": "Hello! Can we try two kinds of Riesling?"
            },
            {
              "who": "Winzerin",
              "de": "Gern. Einen trockenen und einen mit Restüße.",
              "en": "Gladly. One dry and one with residual sweetness."
            },
            {
              "who": "Gast",
              "de": "Schmeckt der trockene sehr säuerlich?",
              "en": "Does the dry one taste very acidic?"
            },
            {
              "who": "Winzerin",
              "de": "Frisch und mineralisch – typisch Mosel.",
              "en": "Fresh and mineral – typical Moselle."
            },
            {
              "who": "Gast",
              "de": "Kann man danach zur Burg Eltz weiterfahren?",
              "en": "Can one drive on to Burg Eltz afterwards?"
            },
            {
              "who": "Winzerin",
              "de": "Ja, aber nicht zu viel Wein vorher – die Straße windet sich.",
              "en": "Yes, but not too much wine beforehand – the road winds."
            },
            {
              "who": "Gast",
              "de": "Verstanden – Maß halten.",
              "en": "Understood – keep measure."
            }
          ],
          "vocab": [
            {
              "de": "probieren",
              "en": "to taste"
            },
            {
              "de": "trocken",
              "en": "dry"
            },
            {
              "de": "die Restsüße",
              "en": "residual sweetness"
            },
            {
              "de": "mineralisch",
              "en": "mineral"
            },
            {
              "de": "sich winden",
              "en": "to wind"
            }
          ]
        },
        "B1": {
          "title": "Weinberg, Römer und Fluss",
          "titleEn": "Vineyard, Romans and river",
          "lines": [
            {
              "who": "Gast",
              "de": "Wir wollen Trier und eine Weinprobe. In welcher Reihenfolge?",
              "en": "We want Trier and a wine tasting. In which order?"
            },
            {
              "who": "Winzerin",
              "de": "Vormittag Trier, Nachmittag Probe – dann bleiben die Sinne klar.",
              "en": "Trier in the morning, tasting in the afternoon – then the senses stay clear."
            },
            {
              "who": "Gast",
              "de": "Ist die Porta Nigra ohne Führung verständlich?",
              "en": "Is the Porta Nigra understandable without a guide?"
            },
            {
              "who": "Winzerin",
              "de": "Ja. Tafeln helfen. Führung vertieft.",
              "en": "Yes. Panels help. A guide deepens it."
            },
            {
              "who": "Gast",
              "de": "Zum Essen: Spundekäs oder etwas anderes?",
              "en": "For food: Spundekäs or something else?"
            },
            {
              "who": "Winzerin",
              "de": "Zu Wein oft Brot und Käse. Spundekäs passt, wenn Sie Knoblauch mögen.",
              "en": "With wine often bread and cheese. Spundekäs fits if you like garlic."
            },
            {
              "who": "Gast",
              "de": "Brot und Käse – einfach gut.",
              "en": "Bread and cheese – simply good."
            },
            {
              "who": "Winzerin",
              "de": "So trinkt man an der Mosel.",
              "en": "That is how one drinks on the Moselle."
            }
          ],
          "vocab": [
            {
              "de": "die Reihenfolge",
              "en": "order"
            },
            {
              "de": "verständlich",
              "en": "understandable"
            },
            {
              "de": "vertiefen",
              "en": "to deepen"
            },
            {
              "de": "passen",
              "en": "to fit"
            },
            {
              "de": "der Knoblauch",
              "en": "garlic"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Steillage und Reisebus",
          "titleEn": "Between steep slope and coach",
          "lines": [
            {
              "who": "Gast",
              "de": "Die Weinberge sind steil. Wirkt der Tourismus manchmal zu schwer?",
              "en": "The vineyards are steep. Does tourism sometimes feel too heavy?"
            },
            {
              "who": "Winzerin",
              "de": "An Engstellen ja. Deshalb kleinere Gruppen und Rücksicht auf Trauben.",
              "en": "At narrow points yes. That is why smaller groups and consideration for grapes."
            },
            {
              "who": "Gast",
              "de": "Sollte man Burg Eltz an denselben Tag wie Trier legen?",
              "en": "Should one put Burg Eltz on the same day as Trier?"
            },
            {
              "who": "Winzerin",
              "de": "Nur mit früher Planung. Sonst eines gründlich.",
              "en": "Only with early planning. Otherwise one thoroughly."
            },
            {
              "who": "Gast",
              "de": "Angenommen, Regen in der Probe: fällt sie aus?",
              "en": "Suppose rain during the tasting: is it cancelled?"
            },
            {
              "who": "Winzerin",
              "de": "Innen geht es weiter. Nur Weinbergsführungen streichen wir.",
              "en": "It continues indoors. We only cancel vineyard tours."
            },
            {
              "who": "Gast",
              "de": "Wo trinken Einheimische ohne Busparkplatz?",
              "en": "Where do locals drink without a coach park?"
            },
            {
              "who": "Winzerin",
              "de": "Kleine Güter, die man anrufen muss.",
              "en": "Small estates you have to phone."
            },
            {
              "who": "Gast",
              "de": "Anrufen – notiert.",
              "en": "Phone – noted."
            }
          ],
          "vocab": [
            {
              "de": "steil",
              "en": "steep"
            },
            {
              "de": "die Engstelle",
              "en": "narrow point"
            },
            {
              "de": "die Traube",
              "en": "grape"
            },
            {
              "de": "streichen",
              "en": "to cancel"
            },
            {
              "de": "das Gut",
              "en": "estate"
            }
          ]
        },
        "C1": {
          "title": "Weinprobe an der Mosel mit Widerspruch",
          "titleEn": "Wine tasting on the Mosel with pushback",
          "lines": [
            {
              "who": "Kundin",
              "de": "Ich möchte eine kurze Weinprobe – aber bitte keinen Marketingtext. Was ist heute ehrlich gut?",
              "en": "I would like a short wine tasting – but please no marketing copy. What is honestly good today?"
            },
            {
              "who": "Winzerin",
              "de": "Ein trockener Riesling von Schiefer. Süße Ware verkaufen wir auch, aber Sie wirken wie jemand für Säure und Länge.",
              "en": "A dry Riesling from slate. We sell sweet wines too, but you seem like someone for acidity and length."
            },
            {
              "who": "Kundin",
              "de": "Rhein oder Mosel für den Nachmittag – wir haben kein Auto mehr.",
              "en": "Rhine or Mosel for the afternoon – we no longer have a car."
            },
            {
              "who": "Winzerin",
              "de": "Mit Bahn und Schiff eher Rhein um Bacharach. Moselhänge sind steiler und brauchen mehr Beine.",
              "en": "By train and boat rather the Rhine around Bacharach. Mosel slopes are steeper and need more legs."
            },
            {
              "who": "Kundin",
              "de": "Saumagen habe ich gelesen und Angst bekommen. Gibt es eine mildere Einstiegsportion?",
              "en": "I read about saumagen and got scared. Is there a milder starter portion?"
            },
            {
              "who": "Winzerin",
              "de": "Ja, klein und mit Kartoffeln. Oder Dibbelabbes, wenn Sie Röstaroma mögen.",
              "en": "Yes, small and with potatoes. Or dibbelabbes if you like roasted aroma."
            },
            {
              "who": "Kundin",
              "de": "Porta Nigra wollten wir noch in Trier. Passt das zeitlich zu einer Probe hier?",
              "en": "We still wanted the Porta Nigra in Trier. Does that fit time-wise with a tasting here?"
            },
            {
              "who": "Winzerin",
              "de": "Nur wenn die Probe wirklich kurz bleibt. Sonst morgen Trier – die Steine warten seit der Römerzeit.",
              "en": "Only if the tasting really stays short. Otherwise Trier tomorrow – the stones have been waiting since Roman times."
            }
          ],
          "vocab": [
            {
              "de": "der Schiefer",
              "en": "slate"
            },
            {
              "de": "die Säure",
              "en": "acidity"
            },
            {
              "de": "der Hang",
              "en": "slope"
            },
            {
              "de": "das Röstaroma",
              "en": "roasted aroma"
            },
            {
              "de": "zeitlich",
              "en": "time-wise"
            }
          ]
        },
        "C2": {
          "title": "Rheinland-Pfalz in Hanglage denken",
          "titleEn": "Thinking Rhineland-Palatinate on a slope",
          "lines": [
            {
              "who": "Gast",
              "de": "Ich kenne Riesling aus dem Supermarkt. Warum schmeckt er hier anders, obwohl die Rebsorte gleich heißt?",
              "en": "I know Riesling from the supermarket. Why does it taste different here even though the grape variety has the same name?"
            },
            {
              "who": "Winzerin",
              "de": "Weil Hang, Schiefer und Geduld mitverkaufen. Flasche allein erzählt die Lage nicht.",
              "en": "Because slope, slate and patience are sold along with it. The bottle alone does not tell the site."
            },
            {
              "who": "Gast",
              "de": "Oberes Mittelrheintal ist Weltkulturerbe – fühlt sich das vor Ort nach Museum an?",
              "en": "The Upper Middle Rhine Valley is a World Heritage site – does it feel like a museum on the ground?"
            },
            {
              "who": "Winzerin",
              "de": "An manchen Aussichtspunkten ja. In den Weinbergen nein. Gehen Sie weg vom Parkplatz, dann hören Sie Arbeit.",
              "en": "At some viewpoints yes. In the vineyards no. Walk away from the car park, then you hear work."
            },
            {
              "who": "Gast",
              "de": "Speyerer Dom oder Porta Nigra – wenn nur eines geht?",
              "en": "Speyer Cathedral or Porta Nigra – if only one is possible?"
            },
            {
              "who": "Winzerin",
              "de": "Dom für sakrale Größe, Porta für römische Hartnäckigkeit. Ich würde den Dom nehmen, wenn Sie Ruhe wollen.",
              "en": "Cathedral for sacred scale, Porta for Roman stubbornness. I would take the cathedral if you want quiet."
            },
            {
              "who": "Gast",
              "de": "Ruhe im Dom. Und danach ein Glas, das nicht nach Souvenir schmeckt.",
              "en": "Quiet in the cathedral. And afterwards a glass that does not taste like a souvenir."
            },
            {
              "who": "Winzerin",
              "de": "Dann bleiben Sie bei trocken und lokal. Souvenirsüße erkennen Sie am Etikett und am Kopf danach.",
              "en": "Then stick to dry and local. Souvenir sweetness you recognise from the label and from your head afterwards."
            }
          ],
          "vocab": [
            {
              "de": "die Rebsorte",
              "en": "grape variety"
            },
            {
              "de": "die Lage",
              "en": "vineyard site"
            },
            {
              "de": "sakral",
              "en": "sacred"
            },
            {
              "de": "die Hartnäckigkeit",
              "en": "stubbornness"
            },
            {
              "de": "trocken",
              "en": "dry (wine)"
            }
          ]
        }
      }
    },
    "DE-SL": {
      "name": "Saarland",
      "nameEn": "Saarland",
      "capital": "Saarbrücken",
      "tagline": "A small state on the French border with a mix of German and French influences.",
      "taglineDe": "Ein kleines Land an der französischen Grenze, mit deutschen und französischen Einflüssen.",
      "sights": [
        {
          "name": "Völklinger Hütte",
          "en": "Völklingen Ironworks",
          "img": "images/sights/voelklinger-huette.jpg",
          "note": "UNESCO-listed former ironworks, now a museum and exhibition space.",
          "noteDe": "UNESCO-Welterbe: ehemalige Eisenhütte, heute Museum und Ausstellungsort."
        },
        {
          "name": "Saarschleife",
          "en": "Saar Loop",
          "img": "images/sights/saarschleife.jpg",
          "note": "Dramatic horseshoe bend of the Saar river near Mettlach, seen from the Cloef viewpoint.",
          "noteDe": "Dramatische Hufeisenschleife der Saar bei Mettlach, vom Aussichtspunkt Cloef gesehen."
        },
        {
          "name": "Ludwigskirche",
          "en": "Ludwigskirche, Saarbrücken",
          "img": "images/sights/ludwigskirche.jpg",
          "note": "Baroque Protestant church on Ludwigsplatz in Saarbrücken.",
          "noteDe": "Barocke evangelische Kirche am Ludwigsplatz in Saarbrücken."
        }
      ],
      "food": [
        {
          "name": "Dibbelabbes",
          "en": "potato cake",
          "img": "images/food/dibbelabbes.jpg",
          "note": "Pan-fried grated-potato dish with leeks, often served with apple sauce.",
          "noteDe": "In der Pfanne gebratenes Gericht aus geriebenen Kartoffeln mit Lauch, oft mit Apfelmus."
        },
        {
          "name": "Lyonnaiser",
          "en": "Lyon-style sausage",
          "img": "images/food/lyonnaiser.jpg",
          "note": "Fine sausage named after Lyon, often sliced into the Dibbelabbes or eaten cold.",
          "noteDe": "Feine Wurst, benannt nach Lyon, oft in den Dibbelabbes geschnitten oder kalt gegessen."
        },
        {
          "name": "Schwenker",
          "en": "grilled pork",
          "img": "images/food/schwenker.jpg",
          "note": "Pork steak grilled on a swinging grill (Schwenker).",
          "noteDe": "Schweinesteak, auf einem schwenkbaren Grill (Schwenker) gegrillt."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Im Biergarten an der Saarschleife",
          "titleEn": "In a beer garden at the Saar Loop",
          "lines": [
            {
              "who": "Kellner",
              "de": "Hallo! Was möchten Sie bestellen?",
              "en": "Hello! What would you like to order?"
            },
            {
              "who": "Gast",
              "de": "Ein Dibbelabbes mit Apfelmus, bitte.",
              "en": "A Dibbelabbes with apple sauce, please."
            },
            {
              "who": "Kellner",
              "de": "Sehr gern. Und für das Kind?",
              "en": "With pleasure. And for the child?"
            },
            {
              "who": "Gast",
              "de": "Eine kleine Portion Pommes, bitte.",
              "en": "A small portion of chips, please."
            },
            {
              "who": "Kellner",
              "de": "Und zu trinken?",
              "en": "And to drink?"
            },
            {
              "who": "Gast",
              "de": "Zwei Apfelschorlen, bitte.",
              "en": "Two apple spritzers, please."
            }
          ],
          "vocab": [
            {
              "de": "bestellen",
              "en": "to order"
            },
            {
              "de": "das Apfelmus",
              "en": "apple sauce"
            },
            {
              "de": "das Kind",
              "en": "child"
            },
            {
              "de": "die Portion",
              "en": "portion"
            },
            {
              "de": "klein",
              "en": "small"
            },
            {
              "de": "Was möchten Sie …?",
              "en": "What would you like …?"
            }
          ]
        },
        "A2": {
          "title": "Im Biergarten an der Saarschleife",
          "titleEn": "In the beer garden at the Saar loop",
          "lines": [
            {
              "who": "Gast",
              "de": "Ein Bier bitte. Kann man von hier die Saarschleife sehen?",
              "en": "One beer please. Can one see the Saar loop from here?"
            },
            {
              "who": "Kellner",
              "de": "Vom Aussichtspunkt oben ja – fünf Minuten steil.",
              "en": "From the viewpoint above yes – five minutes steep."
            },
            {
              "who": "Gast",
              "de": "Gibt es Dibbelabbes heute?",
              "en": "Is there Dibbelabbes today?"
            },
            {
              "who": "Kellner",
              "de": "Ja, als Tagesgericht. Dauert etwas.",
              "en": "Yes, as dish of the day. Takes a little while."
            },
            {
              "who": "Gast",
              "de": "Dann das, und Wasser dazu.",
              "en": "Then that, and water with it."
            },
            {
              "who": "Kellner",
              "de": "Gern. Nach dem Essen lohnt der Blick noch mehr.",
              "en": "Gladly. After eating the view is worth even more."
            },
            {
              "who": "Gast",
              "de": "Perfekt.",
              "en": "Perfect."
            }
          ],
          "vocab": [
            {
              "de": "der Aussichtspunkt",
              "en": "viewpoint"
            },
            {
              "de": "steil",
              "en": "steep"
            },
            {
              "de": "das Tagesgericht",
              "en": "dish of the day"
            },
            {
              "de": "dauern",
              "en": "to take time"
            },
            {
              "de": "der Blick",
              "en": "view"
            }
          ]
        },
        "B1": {
          "title": "Schleife, Markt und Grenze",
          "titleEn": "Loop, market and border",
          "lines": [
            {
              "who": "Gast",
              "de": "Wir waren am Wochenmarkt in Saarbrücken. Lohnt die Schleife noch heute?",
              "en": "We were at the weekly market in Saarbrücken. Is the loop still worth it today?"
            },
            {
              "who": "Kellner",
              "de": "Bei klarem Wetter ja. Bei Nebel eher morgen.",
              "en": "In clear weather yes. In fog rather tomorrow."
            },
            {
              "who": "Gast",
              "de": "Ist der Aufstieg für Kinder machbar?",
              "en": "Is the climb doable for children?"
            },
            {
              "who": "Kellner",
              "de": "Kurz und steil. Mit Pausen ja.",
              "en": "Short and steep. With breaks yes."
            },
            {
              "who": "Gast",
              "de": "Lyoner oder Dibbelabbes?",
              "en": "Lyoner or Dibbelabbes?"
            },
            {
              "who": "Kellner",
              "de": "Lyoner schnell; Dibbelabbes sättigender.",
              "en": "Lyoner quick; Dibbelabbes more filling."
            },
            {
              "who": "Gast",
              "de": "Dibbelabbes – wir haben Hunger.",
              "en": "Dibbelabbes – we are hungry."
            },
            {
              "who": "Kellner",
              "de": "Dann richtig saarländisch.",
              "en": "Then properly Saarland."
            }
          ],
          "vocab": [
            {
              "de": "der Nebel",
              "en": "fog"
            },
            {
              "de": "der Aufstieg",
              "en": "climb"
            },
            {
              "de": "machbar",
              "en": "doable"
            },
            {
              "de": "sättigend",
              "en": "filling"
            },
            {
              "de": "saarländisch",
              "en": "of Saarland"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Aussicht und Grenzkochen",
          "titleEn": "Between viewpoint and border cooking",
          "lines": [
            {
              "who": "Gast",
              "de": "Die Schleife ist berühmt. Wird sie zur reinen Fotoplattform?",
              "en": "The loop is famous. Is it becoming a pure photo platform?"
            },
            {
              "who": "Kellner",
              "de": "An Wochenenden oft. Früh kommen lohnt – und leise sein.",
              "en": "At weekends often. Coming early is worthwhile – and being quiet."
            },
            {
              "who": "Gast",
              "de": "Spürt man Frankreich im Essen wirklich?",
              "en": "Does one really sense France in the food?"
            },
            {
              "who": "Kellner",
              "de": "In Würzungen und in der Selbstverständlichkeit von Lyoner und Senf.",
              "en": "In seasonings and in how natural Lyoner and mustard feel."
            },
            {
              "who": "Gast",
              "de": "Angenommen, Regen: Schleife streichen?",
              "en": "Suppose rain: cancel the loop?"
            },
            {
              "who": "Kellner",
              "de": "Den nassen Hang meiden. Lieber Gasthaus und Markt.",
              "en": "Avoid the wet slope. Better inn and market."
            },
            {
              "who": "Gast",
              "de": "Wo essen Saarländer ohne Aussichtsaufpreis?",
              "en": "Where do Saarlanders eat without a viewpoint surcharge?"
            },
            {
              "who": "Kellner",
              "de": "Unten im Tal, nicht am Geländer.",
              "en": "Down in the valley, not at the railing."
            },
            {
              "who": "Gast",
              "de": "Im Tal also.",
              "en": "In the valley then."
            }
          ],
          "vocab": [
            {
              "de": "die Plattform",
              "en": "platform"
            },
            {
              "de": "die Würzung",
              "en": "seasoning"
            },
            {
              "de": "die Selbstverständlichkeit",
              "en": "naturalness"
            },
            {
              "de": "meiden",
              "en": "to avoid"
            },
            {
              "de": "das Geländer",
              "en": "railing"
            }
          ]
        },
        "C1": {
          "title": "Schwenker und die Völklinger Hütte",
          "titleEn": "Schwenker and the Völklingen Ironworks",
          "lines": [
            {
              "who": "Gast",
              "de": "Was genau ist ein Schwenker – das Fleisch oder der Grill?",
              "en": "What exactly is a schwenker – the meat or the grill?"
            },
            {
              "who": "Wirt",
              "de": "Beides. Der Schwenker schwingt über der Glut, und das Fleisch heißt oft genauso.",
              "en": "Both. The schwenker swings over the embers, and the meat is often called the same."
            },
            {
              "who": "Gast",
              "de": "Dürfen Gäste einfach mitgrillen, oder ist das Familiensache?",
              "en": "May guests just join the grilling, or is that a family matter?"
            },
            {
              "who": "Wirt",
              "de": "Eingeladen wird man. Einfach hinlaufen wirkt frech. Fragen Sie, bringen Sie ein Getränk mit.",
              "en": "You get invited. Just walking up seems cheeky. Ask, bring a drink."
            },
            {
              "who": "Gast",
              "de": "Wir wollten die Völklinger Hütte sehen. Wie viel Zeit brauchen wir ohne Hetze?",
              "en": "We wanted to see the Völklingen Ironworks. How much time do we need without rushing?"
            },
            {
              "who": "Wirt",
              "de": "Drei Stunden minimum, gute Schuhe, und nicht direkt nach dem Schwenker – die Treppen sind echt.",
              "en": "Three hours minimum, good shoes, and not right after the schwenker – the stairs are real."
            },
            {
              "who": "Gast",
              "de": "Dibbelabbes als Alternative, falls wir kein Fleisch wollen?",
              "en": "Dibbelabbes as an alternative if we do not want meat?"
            },
            {
              "who": "Wirt",
              "de": "Ja, kartoffelig und geröstet. Lyonnaiser liegt dazwischen – Wurstsalat mit französischem Einschlag.",
              "en": "Yes, potatoey and roasted. Lyonnaiser sits in between – sausage salad with a French touch."
            }
          ],
          "vocab": [
            {
              "de": "die Glut",
              "en": "embers"
            },
            {
              "de": "frech",
              "en": "cheeky"
            },
            {
              "de": "die Hetze",
              "en": "rush / hustle"
            },
            {
              "de": "kartoffelig",
              "en": "potatoey"
            },
            {
              "de": "der Einschlag",
              "en": "touch / influence"
            }
          ]
        },
        "C2": {
          "title": "Saarland an der Grenze erklären",
          "titleEn": "Explaining Saarland at the border",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Manche sagen, das Saarland sei nur Grenze und Industrie. Was entgegnen Sie, ohne beleidigt zu klingen?",
              "en": "Some say Saarland is only border and industry. What do you reply without sounding offended?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Dass Grenze hier Küche bedeutet und Industrie Landschaft geformt hat. Die Saarschleife ist kein Trostpflaster, sondern Alltagspanorama.",
              "en": "That border here means cuisine and industry has shaped the landscape. The Saar loop is not a consolation prize, but an everyday panorama."
            },
            {
              "who": "Besucherin",
              "de": "Ludwigskirche in Saarbrücken – lohnt der Umweg, wenn die Hütte schon den Tag füllt?",
              "en": "Ludwigskirche in Saarbrücken – is the detour worth it if the Ironworks already fill the day?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Als Kontrast ja: Licht und Barock nach Rost und Eisen. Aber nur, wenn Sie noch Beine haben.",
              "en": "As a contrast yes: light and baroque after rust and iron. But only if you still have legs."
            },
            {
              "who": "Besucherin",
              "de": "Schwenker-Kultur wirkt sehr lokal. Fühlt man sich als Gast schnell fehl am Platz?",
              "en": "Schwenker culture feels very local. Do guests quickly feel out of place?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Nur wer belehrt statt fragt. Wer neugierig isst und zuhört, wird eingeschenkt und erklärt.",
              "en": "Only people who lecture instead of asking. Anyone who eats curiously and listens gets poured a drink and an explanation."
            },
            {
              "who": "Besucherin",
              "de": "Dann frage ich lieber zu viel als zu wenig.",
              "en": "Then I would rather ask too much than too little."
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Genau. Und nehmen Sie Lyonnaiser mit Humor – der Name klingt französisch, der Teller gehört hierher.",
              "en": "Exactly. And take Lyonnaiser with humour – the name sounds French; the plate belongs here."
            }
          ],
          "vocab": [
            {
              "de": "entgegnen",
              "en": "to reply"
            },
            {
              "de": "beleidigt",
              "en": "offended"
            },
            {
              "de": "das Trostpflaster",
              "en": "consolation prize"
            },
            {
              "de": "fehl am Platz",
              "en": "out of place"
            },
            {
              "de": "neugierig",
              "en": "curious"
            }
          ]
        }
      }
    },
    "DE-ST": {
      "name": "Sachsen-Anhalt",
      "nameEn": "Saxony-Anhalt",
      "capital": "Magdeburg",
      "tagline": "Luther country: Reformation sites, half-timbered towns and the Bauhaus.",
      "taglineDe": "Lutherland: Orte der Reformation, Fachwerkstädte und das Bauhaus.",
      "sights": [
        {
          "name": "Lutherstadt Wittenberg",
          "en": "Wittenberg",
          "img": "images/sights/lutherstadt-wittenberg.jpg",
          "note": "Town where Martin Luther posted his 95 Theses in 1517; UNESCO-listed Luther sites.",
          "noteDe": "Stadt, in der Martin Luther 1517 seine 95 Thesen anschlug; UNESCO-Welterbe der Lutherstätten."
        },
        {
          "name": "Quedlinburg",
          "en": "Quedlinburg",
          "img": "images/sights/quedlinburg.jpg",
          "note": "UNESCO-listed old town with more than 2,000 half-timbered houses.",
          "noteDe": "UNESCO-Welterbe: Altstadt mit mehr als 2.000 Fachwerkhäusern."
        },
        {
          "name": "Bauhaus Dessau",
          "en": "Bauhaus building, Dessau",
          "img": "images/sights/bauhaus-dessau.jpg",
          "note": "The iconic 1926 Bauhaus school building, UNESCO World Heritage.",
          "noteDe": "Das berühmte Bauhaus-Schulgebäude von 1926, UNESCO-Welterbe."
        },
        {
          "name": "Magdeburger Dom",
          "en": "Magdeburg Cathedral",
          "img": "images/sights/magdeburger-dom.jpg",
          "note": "Gothic cathedral on the Elbe, the oldest Gothic cathedral in Germany.",
          "noteDe": "Gotischer Dom an der Elbe, der älteste gotische Dom in Deutschland."
        }
      ],
      "food": [
        {
          "name": "Salzwedeler Baumkuchen",
          "en": "Salzwedel tree cake",
          "img": "images/food/salzwedeler-baumkuchen.jpg",
          "note": "Layered spit cake baked in rings on a rotating spit, from Salzwedel.",
          "noteDe": "Schichtkuchen, in Ringen auf einem drehenden Spieß gebacken, aus Salzwedel."
        },
        {
          "name": "Halloren Kugeln",
          "en": "Halloren chocolate balls",
          "img": "images/food/halloren-kugeln.jpg",
          "note": "Chocolate balls from Halloren in Halle, Germany’s oldest chocolate factory.",
          "noteDe": "Schokoladenkugeln von Halloren in Halle, Deutschlands ältester Schokoladenfabrik."
        },
        {
          "name": "Harzer Käse",
          "en": "Harz cheese",
          "img": "images/food/harzer-kaese.jpg",
          "note": "Strong-smelling low-fat sour-milk cheese from the Harz region.",
          "noteDe": "Stark riechender, fettarmer Sauermilchkäse aus dem Harz."
        }
      ],
      "conversations": {
        "A1": {
          "title": "In der Lutherstadt Wittenberg",
          "titleEn": "In Luther’s town of Wittenberg",
          "lines": [
            {
              "who": "Touristin",
              "de": "Guten Tag! Wo ist die Schlosskirche, bitte?",
              "en": "Hello! Where is the Castle Church, please?"
            },
            {
              "who": "Passant",
              "de": "Gehen Sie geradeaus und dann links.",
              "en": "Go straight ahead and then left."
            },
            {
              "who": "Touristin",
              "de": "Ist das die Kirche mit den 95 Thesen?",
              "en": "Is that the church with the 95 Theses?"
            },
            {
              "who": "Passant",
              "de": "Ja, genau. Die Tür ist aus Bronze.",
              "en": "Yes, exactly. The door is made of bronze."
            },
            {
              "who": "Touristin",
              "de": "Interessant! Danke für die Hilfe.",
              "en": "Interesting! Thanks for the help."
            },
            {
              "who": "Passant",
              "de": "Gern geschehen. Schönen Tag noch!",
              "en": "You’re welcome. Have a nice day!"
            }
          ],
          "vocab": [
            {
              "de": "die Kirche",
              "en": "church"
            },
            {
              "de": "links",
              "en": "left"
            },
            {
              "de": "rechts",
              "en": "right"
            },
            {
              "de": "die Tür",
              "en": "door"
            },
            {
              "de": "genau",
              "en": "exactly"
            },
            {
              "de": "Schönen Tag noch!",
              "en": "Have a nice day!"
            }
          ]
        },
        "A2": {
          "title": "In der Lutherstadt Wittenberg",
          "titleEn": "In Luther’s Wittenberg",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung, wo ist die Schlosskirche mit den Thesen?",
              "en": "Excuse me, where is the castle church with the theses?"
            },
            {
              "who": "Passant",
              "de": "Geradeaus durch die Altstadt, den Schildern „Schlosskirche“ nach.",
              "en": "Straight through the old town, follow the “castle church” signs."
            },
            {
              "who": "Touristin",
              "de": "Ist der Eintritt frei?",
              "en": "Is entry free?"
            },
            {
              "who": "Passant",
              "de": "Oft ja; zu besonderen Zeiten kann es Eintritt geben.",
              "en": "Often yes; at special times there may be a charge."
            },
            {
              "who": "Touristin",
              "de": "Kann man hier auch Baumkuchen kaufen?",
              "en": "Can one also buy Baumkuchen here?"
            },
            {
              "who": "Passant",
              "de": "In Konditoreien in der Innenstadt – nicht nur am Kirchtor.",
              "en": "In pastry shops in the centre – not only at the church gate."
            },
            {
              "who": "Touristin",
              "de": "Danke!",
              "en": "Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "geradeaus",
              "en": "straight on"
            },
            {
              "de": "der Eintritt",
              "en": "entry"
            },
            {
              "de": "besondere Zeiten",
              "en": "special times"
            },
            {
              "de": "die Konditorei",
              "en": "pastry shop"
            },
            {
              "de": "das Tor",
              "en": "gate"
            }
          ]
        },
        "B1": {
          "title": "Thesen, Bauhaus und Kuchen",
          "titleEn": "Theses, Bauhaus and cake",
          "lines": [
            {
              "who": "Touristin",
              "de": "Wittenberg und Dessau an einem Tag – machbar?",
              "en": "Wittenberg and Dessau in one day – doable?"
            },
            {
              "who": "Passant",
              "de": "Nur mit früher Bahn. Sonst eines gründlich.",
              "en": "Only with an early train. Otherwise one thoroughly."
            },
            {
              "who": "Touristin",
              "de": "Sollte man Luthers Wohnorte alle sehen?",
              "en": "Should one see all of Luther’s residences?"
            },
            {
              "who": "Passant",
              "de": "Zwei reichen. Sonst wird es Hetze statt Geschichte.",
              "en": "Two are enough. Otherwise it becomes a rush instead of history."
            },
            {
              "who": "Touristin",
              "de": "Baumkuchen jetzt oder später?",
              "en": "Baumkuchen now or later?"
            },
            {
              "who": "Passant",
              "de": "Später als Belohnung – nach den Kirchen.",
              "en": "Later as a reward – after the churches."
            },
            {
              "who": "Touristin",
              "de": "Belohnung – gut.",
              "en": "Reward – good."
            },
            {
              "who": "Passant",
              "de": "So bleibt Sachsen-Anhalt süß und ernst.",
              "en": "That way Saxony-Anhalt stays sweet and serious."
            }
          ],
          "vocab": [
            {
              "de": "machbar",
              "en": "doable"
            },
            {
              "de": "gründlich",
              "en": "thoroughly"
            },
            {
              "de": "die Hetze",
              "en": "rush"
            },
            {
              "de": "die Belohnung",
              "en": "reward"
            },
            {
              "de": "ernst",
              "en": "serious"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Reformationsweg und Alltag",
          "titleEn": "Between Reformation trail and everyday life",
          "lines": [
            {
              "who": "Touristin",
              "de": "Wittenberg ist voller Tafeln. Wird die Stadt zur Ausstellung?",
              "en": "Wittenberg is full of panels. Is the city becoming an exhibition?"
            },
            {
              "who": "Passant",
              "de": "Für Eilige ja. Wer in ein Café geht, merkt normalen Alltag.",
              "en": "For people in a hurry yes. Anyone who goes into a café notices ordinary everyday life."
            },
            {
              "who": "Touristin",
              "de": "Lohnt Dessau Bauhaus, wenn man Architektur mag?",
              "en": "Is Dessau Bauhaus worth it if one likes architecture?"
            },
            {
              "who": "Passant",
              "de": "Sehr – aber nicht als Anhang zu Wittenberg hetzen.",
              "en": "Very – but do not rush it as an add-on to Wittenberg."
            },
            {
              "who": "Touristin",
              "de": "Angenommen, Regen: Kirchen oder Museum?",
              "en": "Suppose rain: churches or museum?"
            },
            {
              "who": "Passant",
              "de": "Beides innen. Der Marktplatz wartet.",
              "en": "Both indoors. The market square can wait."
            },
            {
              "who": "Touristin",
              "de": "Wo essen Einheimische ohne Thesenladen?",
              "en": "Where do locals eat without a theses shop?"
            },
            {
              "who": "Passant",
              "de": "Seitenstraßen, nicht direkt an der Schlosskirche.",
              "en": "Side streets, not right at the castle church."
            },
            {
              "who": "Touristin",
              "de": "Seitenstraßen.",
              "en": "Side streets."
            }
          ],
          "vocab": [
            {
              "de": "die Tafel",
              "en": "panel"
            },
            {
              "de": "eilig",
              "en": "in a hurry"
            },
            {
              "de": "der Anhang",
              "en": "add-on"
            },
            {
              "de": "hetzen",
              "en": "to rush"
            },
            {
              "de": "warten",
              "en": "to wait"
            }
          ]
        },
        "C1": {
          "title": "Öffnungszeiten zwischen Wittenberg und Quedlinburg",
          "titleEn": "Opening hours between Wittenberg and Quedlinburg",
          "lines": [
            {
              "who": "Touristin",
              "de": "Wir wollen Lutherstadt Wittenberg und Quedlinburg. Welche Reihenfolge spart Enttäuschung bei den Öffnungszeiten?",
              "en": "We want Lutherstadt Wittenberg and Quedlinburg. Which order saves disappointment with opening hours?"
            },
            {
              "who": "Kassiererin",
              "de": "Quedlinburg braucht Tageslicht für die Gassen. Wittenberg geht auch später, wenn die Schauseiten beleuchtet sind.",
              "en": "Quedlinburg needs daylight for the lanes. Wittenberg also works later when the show sides are lit."
            },
            {
              "who": "Touristin",
              "de": "Bauhaus Dessau – Montag geschlossen?",
              "en": "Bauhaus Dessau – closed on Mondays?"
            },
            {
              "who": "Kassiererin",
              "de": "Oft ja, prüfen Sie aktuell. Viele Museen hier ruhen montags.",
              "en": "Often yes; check current times. Many museums here rest on Mondays."
            },
            {
              "who": "Touristin",
              "de": "Fürs Kind: Magdeburger Dom von innen zu streng?",
              "en": "For the child: Magdeburg Cathedral too austere inside?"
            },
            {
              "who": "Kassiererin",
              "de": "Groß und kühl, aber beeindruckend. Danach lieber die Grüne Zitadelle – Farben helfen gegen Dom-Müdigkeit.",
              "en": "Large and cool, but impressive. Afterwards rather the Green Citadel – colours help against cathedral fatigue."
            },
            {
              "who": "Touristin",
              "de": "Baumkuchen als Mitbringsel – wo frisch und nicht nur verpackt?",
              "en": "Baumkuchen as a gift to take home – where fresh and not only packaged?"
            },
            {
              "who": "Kassiererin",
              "de": "In Salzwedel oder guten Cafés in der Altstadt. Riechen Sie: Butter und Röstung, nicht nur Zucker.",
              "en": "In Salzwedel or good cafés in the old town. Smell: butter and roasting, not only sugar."
            }
          ],
          "vocab": [
            {
              "de": "die Enttäuschung",
              "en": "disappointment"
            },
            {
              "de": "die Gasse",
              "en": "lane / alley"
            },
            {
              "de": "ruhen",
              "en": "to rest / be closed"
            },
            {
              "de": "streng",
              "en": "austere / severe"
            },
            {
              "de": "das Mitbringsel",
              "en": "gift to take home"
            }
          ]
        },
        "C2": {
          "title": "Sachsen-Anhalt nicht nur als Luther-Tour",
          "titleEn": "Saxony-Anhalt not only as Luther tourism",
          "lines": [
            {
              "who": "Reisender",
              "de": "Wittenberg zieht wegen Luther. Bleibt für Sie persönlich noch etwas übrig, wenn die Reisegruppen weg sind?",
              "en": "Wittenberg draws people because of Luther. Is anything left for you personally when the tour groups are gone?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Der Abend in den Gassen und die Tatsache, dass Reformation hier Alltagsspuren hinterlassen hat, nicht nur Souvenirs.",
              "en": "The evening in the lanes and the fact that the Reformation left everyday traces here, not only souvenir nails."
            },
            {
              "who": "Reisender",
              "de": "Quedlinburg wirkt wie Fachwerk zum Anfassen. Kippt das schnell ins Museumsdorf?",
              "en": "Quedlinburg feels like timber framing you can touch. Does that tip quickly into a museum village?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Gefahr besteht. Gehen Sie früh, essen Sie dort, wo Einheimische sitzen, und kaufen Sie nicht jedes Herz aus Holz.",
              "en": "There is a risk. Go early, eat where locals sit, and do not buy every wooden heart."
            },
            {
              "who": "Reisender",
              "de": "Harzer Käse – Mutprobe oder normale Brotauflage?",
              "en": "Harz cheese – test of courage or normal bread topping?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Beides. Klein anfangen. Der Geruch ist ehrlicher als manche Broschüre.",
              "en": "Both. Start small. The smell is more honest than some brochures."
            },
            {
              "who": "Reisender",
              "de": "Ich habe Dessau wegen Bauhaus auf der Liste, aber wenig Architekturkenntnis.",
              "en": "I have Dessau on the list because of Bauhaus, but little architectural knowledge."
            },
            {
              "who": "Mitarbeiterin",
              "de": "Dann nehmen Sie eine Führung. Allein sehen Sie Rechtecke; geführt verstehen Sie, warum sie damals radikal waren.",
              "en": "Then take a guided tour. Alone you see rectangles; guided, you understand why they were radical then."
            }
          ],
          "vocab": [
            {
              "de": "übrig bleiben",
              "en": "to be left"
            },
            {
              "de": "die Spur",
              "en": "trace"
            },
            {
              "de": "kippen",
              "en": "to tip"
            },
            {
              "de": "die Brotauflage",
              "en": "bread topping"
            },
            {
              "de": "radikal",
              "en": "radical"
            }
          ]
        }
      }
    },
    "DE-SN": {
      "name": "Sachsen",
      "nameEn": "Saxony",
      "capital": "Dresden",
      "tagline": "Baroque Dresden, musical Leipzig and the Ore Mountains.",
      "taglineDe": "Barockes Dresden, musikalisches Leipzig und das Erzgebirge.",
      "sights": [
        {
          "name": "Frauenkirche Dresden",
          "en": "Dresden Frauenkirche",
          "img": "images/sights/frauenkirche-dresden.jpg",
          "note": "Baroque domed church, destroyed in 1945 and rebuilt, reopening in 2005.",
          "noteDe": "Barocke Kuppelkirche, 1945 zerstört und wiederaufgebaut, 2005 wiedereröffnet."
        },
        {
          "name": "Zwinger",
          "en": "Zwinger palace, Dresden",
          "img": "images/sights/zwinger.jpg",
          "note": "Baroque palace complex with galleries, including the Old Masters Picture Gallery.",
          "noteDe": "Barocke Schlossanlage mit Galerien, darunter der Gemäldegalerie Alte Meister."
        },
        {
          "name": "Semperoper",
          "en": "Semper Opera House, Dresden",
          "img": "images/sights/semperoper.jpg",
          "note": "Famous opera house named after architect Gottfried Semper.",
          "noteDe": "Berühmtes Opernhaus, benannt nach dem Architekten Gottfried Semper."
        },
        {
          "name": "Sächsische Schweiz",
          "en": "Saxon Switzerland",
          "img": "images/sights/saechsische-schweiz.jpg",
          "note": "Sandstone rock landscape on the Elbe southeast of Dresden, with the Bastei bridge.",
          "noteDe": "Sandsteinfelsenlandschaft an der Elbe südöstlich von Dresden, mit der Basteibrücke."
        }
      ],
      "food": [
        {
          "name": "Dresdner Stollen",
          "en": "Dresden Stollen",
          "img": "images/food/dresdner-stollen.jpg",
          "note": "Christmas fruit bread with raisins, almonds and marzipan; sold at the Dresden Striezelmarkt.",
          "noteDe": "Weihnachtliches Früchtebrot mit Rosinen, Mandeln und Marzipan; verkauft auf dem Dresdner Striezelmarkt."
        },
        {
          "name": "Eierschecke",
          "en": "egg-custard sheet cake",
          "img": "images/food/eierschecke.jpg",
          "note": "Three-layer cake with a quark and egg-custard top.",
          "noteDe": "Dreischichtiger Kuchen mit einer Decke aus Quark und Eierstich."
        },
        {
          "name": "Quarkkäulchen",
          "en": "quark potato pancakes",
          "img": "images/food/quarkkaeulchen.jpg",
          "note": "Fried patties of potato and quark, often served with sugar and cinnamon.",
          "noteDe": "Gebratene Küchlein aus Kartoffeln und Quark, oft mit Zucker und Zimt."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Auf dem Striezelmarkt in Dresden",
          "titleEn": "At the Striezelmarkt Christmas market in Dresden",
          "lines": [
            {
              "who": "Verkäuferin",
              "de": "Guten Tag! Möchten Sie einen Stollen probieren?",
              "en": "Hello! Would you like to try a Stollen?"
            },
            {
              "who": "Kunde",
              "de": "Ja, gern. Ist das Dresdner Stollen?",
              "en": "Yes, please. Is that Dresden Stollen?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ja, echter Dresdner Christstollen!",
              "en": "Yes, genuine Dresden Christmas Stollen!"
            },
            {
              "who": "Kunde",
              "de": "Lecker! Ich nehme einen kleinen Stollen.",
              "en": "Delicious! I’ll take a small Stollen."
            },
            {
              "who": "Verkäuferin",
              "de": "Als Geschenk? Soll ich ihn einpacken?",
              "en": "As a present? Shall I wrap it?"
            },
            {
              "who": "Kunde",
              "de": "Ja, bitte. Frohe Weihnachten!",
              "en": "Yes, please. Merry Christmas!"
            }
          ],
          "vocab": [
            {
              "de": "der Weihnachtsmarkt",
              "en": "Christmas market"
            },
            {
              "de": "lecker",
              "en": "delicious / tasty"
            },
            {
              "de": "Ich nehme …",
              "en": "I’ll take …"
            },
            {
              "de": "das Geschenk",
              "en": "present / gift"
            },
            {
              "de": "einpacken",
              "en": "to wrap / pack"
            },
            {
              "de": "Frohe Weihnachten!",
              "en": "Merry Christmas!"
            }
          ]
        },
        "A2": {
          "title": "Auf dem Striezelmarkt",
          "titleEn": "At the Striezelmarkt",
          "lines": [
            {
              "who": "Kunde",
              "de": "Guten Tag! Ein Stück Stollen bitte.",
              "en": "Hello! One piece of Stollen please."
            },
            {
              "who": "Verkäuferin",
              "de": "Mit oder ohne Marzipan?",
              "en": "With or without marzipan?"
            },
            {
              "who": "Kunde",
              "de": "Mit. Und Glühwein dazu?",
              "en": "With. And mulled wine with it?"
            },
            {
              "who": "Verkäuferin",
              "de": "Gleich nebenan am Stand mit dem roten Dach.",
              "en": "Right next door at the stall with the red roof."
            },
            {
              "who": "Kunde",
              "de": "Ist der Markt nur im Dezember?",
              "en": "Is the market only in December?"
            },
            {
              "who": "Verkäuferin",
              "de": "Der Striezelmarkt ja. Stollen gibt es in Bäckereien länger.",
              "en": "The Striezelmarkt yes. Stollen is available longer in bakeries."
            },
            {
              "who": "Kunde",
              "de": "Danke!",
              "en": "Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "der Stollen",
              "en": "Stollen cake"
            },
            {
              "de": "das Marzipan",
              "en": "marzipan"
            },
            {
              "de": "der Glühwein",
              "en": "mulled wine"
            },
            {
              "de": "nebenan",
              "en": "next door"
            },
            {
              "de": "die Bäckerei",
              "en": "bakery"
            }
          ]
        },
        "B1": {
          "title": "Markt, Frauenkirche und Elbe",
          "titleEn": "Market, Frauenkirche and Elbe",
          "lines": [
            {
              "who": "Kunde",
              "de": "Wir wollen Stollen und die Frauenkirche. Reihenfolge?",
              "en": "We want Stollen and the Frauenkirche. Order?"
            },
            {
              "who": "Verkäuferin",
              "de": "Kirche zuerst – warm – dann Markt. Sonst klebt der Zucker an den Gedanken.",
              "en": "Church first – warm – then market. Otherwise sugar sticks to your thoughts."
            },
            {
              "who": "Kunde",
              "de": "Ist der Fürstenzug von hier nah?",
              "en": "Is the Procession of Princes near here?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ja, wenige Minuten. Gut bei Regen unter Dach.",
              "en": "Yes, a few minutes. Good in rain under cover."
            },
            {
              "who": "Kunde",
              "de": "Sauerbraten danach oder zu schwer?",
              "en": "Sauerbraten afterwards or too heavy?"
            },
            {
              "who": "Verkäuferin",
              "de": "Nach Stollen eher leicht. Sauerbraten abends.",
              "en": "After Stollen rather light. Sauerbraten in the evening."
            },
            {
              "who": "Kunde",
              "de": "Leicht – gut.",
              "en": "Light – good."
            },
            {
              "who": "Verkäuferin",
              "de": "So überlebt man Dresden.",
              "en": "That is how you survive Dresden."
            }
          ],
          "vocab": [
            {
              "de": "die Reihenfolge",
              "en": "order"
            },
            {
              "de": "kleben",
              "en": "to stick"
            },
            {
              "de": "unter Dach",
              "en": "under cover"
            },
            {
              "de": "schwer",
              "en": "heavy"
            },
            {
              "de": "überleben",
              "en": "to survive"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Glühwein und Gedenken",
          "titleEn": "Between mulled wine and remembrance",
          "lines": [
            {
              "who": "Kunde",
              "de": "Der Markt ist laut. Wo wird Dresden stiller?",
              "en": "The market is loud. Where does Dresden get quieter?"
            },
            {
              "who": "Verkäuferin",
              "de": "In der Frauenkirche und an der Elbe am frühen Morgen.",
              "en": "In the Frauenkirche and by the Elbe early in the morning."
            },
            {
              "who": "Kunde",
              "de": "Sollte man Stollen auch im Sommer kaufen?",
              "en": "Should one buy Stollen in summer too?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ja, in guten Bäckereien – weniger Event, mehr Alltag.",
              "en": "Yes, in good bakeries – less event, more everyday life."
            },
            {
              "who": "Kunde",
              "de": "Angenommen, Regen auf dem Markt: was tun?",
              "en": "Suppose rain on the market: what to do?"
            },
            {
              "who": "Verkäuferin",
              "de": "Unter die Dächer oder in die Kirche. Zucker verträgt Tropfen schlecht.",
              "en": "Under the roofs or into the church. Sugar handles drops badly."
            },
            {
              "who": "Kunde",
              "de": "Wo kaufen Dresdner ohne Marktpreis?",
              "en": "Where do Dresden people buy without market prices?"
            },
            {
              "who": "Verkäuferin",
              "de": "Stadtbäckereien abseits der Buden.",
              "en": "City bakeries away from the stalls."
            },
            {
              "who": "Kunde",
              "de": "Abseits – danke.",
              "en": "Away from them – thanks."
            }
          ],
          "vocab": [
            {
              "de": "still",
              "en": "quiet"
            },
            {
              "de": "das Event",
              "en": "event"
            },
            {
              "de": "vertragen",
              "en": "to handle"
            },
            {
              "de": "die Bude",
              "en": "stall"
            },
            {
              "de": "der Tropfen",
              "en": "drop"
            }
          ]
        },
        "C1": {
          "title": "Stollen kaufen und Sächsische Schweiz planen",
          "titleEn": "Buying stollen and planning Saxon Switzerland",
          "lines": [
            {
              "who": "Kundin",
              "de": "Ich suche echten Dresdner Stollen – nicht die trockene Supermarktvariante. Woran erkenne ich Qualität?",
              "en": "I am looking for real Dresden stollen – not the dry supermarket version. How do I recognise quality?"
            },
            {
              "who": "Verkäuferin",
              "de": "Am Gewicht, am Buttergeruch und am Siegel. Zu leicht und zu hell ist oft enttäuschend.",
              "en": "By weight, butter smell and the seal. Too light and too pale is often disappointing."
            },
            {
              "who": "Kundin",
              "de": "Wir wollen morgen in die Sächsische Schweiz. Mit Kind und ohne Klettererfahrung – welche Tour?",
              "en": "We want to go to Saxon Switzerland tomorrow. With a child and no climbing experience – which tour?"
            },
            {
              "who": "Verkäuferin",
              "de": "Bastei und kurze Wege auf befestigten Pfaden. Schrammsteine nur mit guten Schuhen und Erfahrung.",
              "en": "Bastei and short routes on paved paths. Schrammsteine only with good shoes and experience."
            },
            {
              "who": "Kundin",
              "de": "Zwinger und Semperoper am selben Vormittag?",
              "en": "Zwinger and Semperoper on the same morning?"
            },
            {
              "who": "Verkäuferin",
              "de": "Zwinger ja, Semperoper eher Führung oder Abendvorstellung – sonst sehen Sie nur die Fassade.",
              "en": "Zwinger yes; Semperoper rather a tour or evening performance – otherwise you only see the façade."
            },
            {
              "who": "Kundin",
              "de": "Eierschecke zum Kaffee jetzt – zu schwer vor der Wanderung?",
              "en": "Eierschecke with coffee now – too heavy before the hike?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ein Stück teilen. Quarkkäulchen sind leichter, wenn Sie noch laufen wollen.",
              "en": "Share one piece. Quarkkäulchen are lighter if you still want to walk."
            }
          ],
          "vocab": [
            {
              "de": "das Siegel",
              "en": "seal / quality mark"
            },
            {
              "de": "befestigt",
              "en": "paved / surfaced"
            },
            {
              "de": "die Führung",
              "en": "guided tour"
            },
            {
              "de": "die Fassade",
              "en": "façade"
            },
            {
              "de": "teilen",
              "en": "to share"
            }
          ]
        },
        "C2": {
          "title": "Sachsen zwischen Puderzucker und Sandstein",
          "titleEn": "Saxony between icing sugar and sandstone",
          "lines": [
            {
              "who": "Gast",
              "de": "Dresden wird oft als barocke Schönheit verkauft. Wo wird die Geschichte sperriger?",
              "en": "Dresden is often sold as baroque beauty. Where does the history get more awkward?"
            },
            {
              "who": "Kellner",
              "de": "Sobald Sie hinter die rekonstruierten Fassaden fragen – und in der Sächsischen Schweiz, wo Stein und Zeit ohne Goldrahmen auskommen.",
              "en": "As soon as you ask behind the reconstructed façades – and in Saxon Switzerland, where stone and time manage without a gold frame."
            },
            {
              "who": "Gast",
              "de": "Stollen im Sommer essen – lokal peinlich?",
              "en": "Eating stollen in summer – locally embarrassing?"
            },
            {
              "who": "Kellner",
              "de": "Nicht peinlich, nur untypisch. Frischer ist er in der Saison; trotzdem verkaufen wir ihn, weil Gäste danach fragen.",
              "en": "Not embarrassing, just atypical. It is fresher in season; still we sell it because guests ask for it."
            },
            {
              "who": "Gast",
              "de": "Ich schwanke zwischen Frauenkirche innen und einem langen Elbspaziergang.",
              "en": "I am torn between the Frauenkirche inside and a long walk along the Elbe."
            },
            {
              "who": "Kellner",
              "de": "Bei klarem Licht beides nacheinander. Bei Regen die Kirche und danach Eierschecke ohne schlechtes Gewissen.",
              "en": "In clear light both one after the other. In rain the church and then eierschecke with a clear conscience."
            },
            {
              "who": "Gast",
              "de": "Schlechtes Gewissen wegen Kuchen. Das ist ein luxuriöses Problem.",
              "en": "A guilty conscience over cake. That is a luxurious problem."
            },
            {
              "who": "Kellner",
              "de": "In Sachsen ein klassisches. Und nehmen Sie Quarkkäulchen ernst – sie wirken simpel und sind Handarbeit.",
              "en": "In Saxony a classic one. And take quarkkäulchen seriously – they look simple and are handmade."
            }
          ],
          "vocab": [
            {
              "de": "sperrig",
              "en": "awkward / unwieldy"
            },
            {
              "de": "rekonstruieren",
              "en": "to reconstruct"
            },
            {
              "de": "untypisch",
              "en": "atypical"
            },
            {
              "de": "schwanken",
              "en": "to waver"
            },
            {
              "de": "das schlechte Gewissen",
              "en": "guilty conscience"
            }
          ]
        }
      }
    },
    "DE-SH": {
      "name": "Schleswig-Holstein",
      "nameEn": "Schleswig-Holstein",
      "capital": "Kiel",
      "tagline": "Germany’s northernmost state, between the North Sea and the Baltic.",
      "taglineDe": "Deutschlands nördlichstes Bundesland, zwischen Nordsee und Ostsee.",
      "sights": [
        {
          "name": "Holstentor",
          "en": "Holsten Gate, Lübeck",
          "img": "images/sights/holstentor.jpg",
          "note": "Brick Gothic city gate, the symbol of the Hanseatic city of Lübeck.",
          "noteDe": "Backsteingotisches Stadttor, das Wahrzeichen der Hansestadt Lübeck."
        },
        {
          "name": "Lübecker Altstadt",
          "en": "Lübeck old town",
          "img": "images/sights/luebecker-altstadt.jpg",
          "note": "UNESCO-listed old town on an island in the Trave, famous for marzipan.",
          "noteDe": "UNESCO-Welterbe: Altstadt auf einer Insel in der Trave, berühmt für Marzipan."
        },
        {
          "name": "Sylt",
          "en": "Sylt",
          "img": "images/sights/sylt.jpg",
          "note": "North Frisian island in the North Sea, known for long beaches and thatched houses.",
          "noteDe": "Nordfriesische Insel in der Nordsee, bekannt für lange Strände und Reetdachhäuser."
        },
        {
          "name": "Wattenmeer",
          "en": "Wadden Sea",
          "img": "images/sights/wattenmeer.jpg",
          "note": "UNESCO-listed tidal flats; mudflat hiking (Wattwandern) is popular.",
          "noteDe": "UNESCO-Welterbe: Wattenmeer; Wattwandern ist beliebt."
        }
      ],
      "food": [
        {
          "name": "Lübecker Marzipan",
          "en": "Lübeck marzipan",
          "img": "images/food/luebecker-marzipan.jpg",
          "note": "Marzipan from Lübeck, made famous by the Niederegger company.",
          "noteDe": "Marzipan aus Lübeck, bekannt geworden durch die Firma Niederegger."
        },
        {
          "name": "Rote Grütze",
          "en": "red berry pudding",
          "img": "images/food/rote-gruetze.jpg",
          "note": "Red berry compote served with cream or vanilla sauce.",
          "noteDe": "Rotes Beerenkompott, serviert mit Sahne oder Vanillesoße."
        },
        {
          "name": "Friesischer Tee",
          "en": "East Frisian tea",
          "img": "images/food/friesischer-tee.jpg",
          "note": "Strong black tea served with rock sugar (Kluntje) and cream.",
          "noteDe": "Starker schwarzer Tee, serviert mit Kandiszucker (Kluntje) und Sahne."
        }
      ],
      "conversations": {
        "A1": {
          "title": "In der Marzipan-Konditorei in Lübeck",
          "titleEn": "In a marzipan café in Lübeck",
          "lines": [
            {
              "who": "Verkäuferin",
              "de": "Moin! Was möchten Sie?",
              "en": "Hi! What would you like?"
            },
            {
              "who": "Kundin",
              "de": "Ein Stück Marzipantorte, bitte.",
              "en": "A piece of marzipan cake, please."
            },
            {
              "who": "Verkäuferin",
              "de": "Gern. Hier oder zum Mitnehmen?",
              "en": "Sure. Here or to go?"
            },
            {
              "who": "Kundin",
              "de": "Hier, bitte. Und einen Tee.",
              "en": "Here, please. And a tea."
            },
            {
              "who": "Verkäuferin",
              "de": "Mit Kluntje und Sahne?",
              "en": "With rock sugar and cream?"
            },
            {
              "who": "Kundin",
              "de": "Ja, bitte. Danke schön!",
              "en": "Yes, please. Thank you!"
            }
          ],
          "vocab": [
            {
              "de": "das Stück",
              "en": "piece"
            },
            {
              "de": "die Torte",
              "en": "cake / gateau"
            },
            {
              "de": "der Tee",
              "en": "tea"
            },
            {
              "de": "der Kluntje",
              "en": "rock sugar (for East Frisian tea)"
            },
            {
              "de": "die Sahne",
              "en": "cream"
            },
            {
              "de": "Hier oder zum Mitnehmen?",
              "en": "Here or to go?"
            }
          ]
        },
        "A2": {
          "title": "In der Marzipan-Konditorei in Lübeck",
          "titleEn": "In a marzipan pastry shop in Lübeck",
          "lines": [
            {
              "who": "Kundin",
              "de": "Guten Tag! Ein Stück Lübecker Marzipan bitte.",
              "en": "Hello! One piece of Lübeck marzipan please."
            },
            {
              "who": "Verkäuferin",
              "de": "Mit Schokolade oder natur?",
              "en": "With chocolate or plain?"
            },
            {
              "who": "Kundin",
              "de": "Natur. Kann man das Holstentor von hier sehen?",
              "en": "Plain. Can one see the Holstentor from here?"
            },
            {
              "who": "Verkäuferin",
              "de": "Zwei Minuten – den Schildern nach.",
              "en": "Two minutes – follow the signs."
            },
            {
              "who": "Kundin",
              "de": "Gibt es auch Labskaus in der Nähe?",
              "en": "Is there also Labskaus nearby?"
            },
            {
              "who": "Verkäuferin",
              "de": "In Gasthäusern ja, nicht in der Konditorei.",
              "en": "In inns yes, not in the pastry shop."
            },
            {
              "who": "Kundin",
              "de": "Klar – danke!",
              "en": "Clear – thanks!"
            }
          ],
          "vocab": [
            {
              "de": "natur",
              "en": "plain"
            },
            {
              "de": "das Holstentor",
              "en": "Holsten Gate"
            },
            {
              "de": "die Konditorei",
              "en": "pastry shop"
            },
            {
              "de": "das Gasthaus",
              "en": "inn"
            },
            {
              "de": "klar",
              "en": "clear"
            }
          ]
        },
        "B1": {
          "title": "Marzipan, Tor und Trave",
          "titleEn": "Marzipan, gate and Trave",
          "lines": [
            {
              "who": "Kundin",
              "de": "Holstentor und Marzipan – danach Hafen?",
              "en": "Holsten Gate and marzipan – harbour afterwards?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ja. Tor zuerst, süß danach, Hafen wenn Zeit bleibt.",
              "en": "Yes. Gate first, sweet afterwards, harbour if time remains."
            },
            {
              "who": "Kundin",
              "de": "Ist Marzipan hier wirklich besser?",
              "en": "Is marzipan really better here?"
            },
            {
              "who": "Verkäuferin",
              "de": "Wir sagen ja – Mandelanteil und Frische. Probieren entscheidet.",
              "en": "We say yes – almond share and freshness. Tasting decides."
            },
            {
              "who": "Kundin",
              "de": "Für mitnehmen geeignet?",
              "en": "Suitable to take away?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ja, gekühlt hält es länger.",
              "en": "Yes, cooled it keeps longer."
            },
            {
              "who": "Kundin",
              "de": "Dann zum Mitnehmen.",
              "en": "Then to take away."
            },
            {
              "who": "Verkäuferin",
              "de": "Gute Idee für die Trave-Promenade.",
              "en": "A good idea for the Trave promenade."
            }
          ],
          "vocab": [
            {
              "de": "süß",
              "en": "sweet"
            },
            {
              "de": "der Mandelanteil",
              "en": "almond share"
            },
            {
              "de": "probieren",
              "en": "to taste"
            },
            {
              "de": "gekühlt",
              "en": "cooled"
            },
            {
              "de": "die Promenade",
              "en": "promenade"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Süße und Hansestadt",
          "titleEn": "Between sweetness and Hanseatic city",
          "lines": [
            {
              "who": "Kundin",
              "de": "Lübeck wirkt wie Marzipanstadt. Wird das eng?",
              "en": "Lübeck feels like a marzipan city. Does that get narrow?"
            },
            {
              "who": "Verkäuferin",
              "de": "Nur wenn man nichts anderes sieht. Das Holstentor und die Trave sind der Gegenpol.",
              "en": "Only if you see nothing else. The Holsten Gate and the Trave are the counterpole."
            },
            {
              "who": "Kundin",
              "de": "Sollte man das Buddenbrookhaus sehen?",
              "en": "Should one see the Buddenbrook House?"
            },
            {
              "who": "Verkäuferin",
              "de": "Wenn Sie Mann mögen, ja. Sonst reicht Altstadtbummel.",
              "en": "If you like Mann, yes. Otherwise an old-town stroll is enough."
            },
            {
              "who": "Kundin",
              "de": "Angenommen, Hitze: Marzipan schmilzt?",
              "en": "Suppose heat: does marzipan melt?"
            },
            {
              "who": "Verkäuferin",
              "de": "Es wird weich. Deshalb Tasche und Schatten.",
              "en": "It gets soft. That is why bag and shade."
            },
            {
              "who": "Kundin",
              "de": "Wo essen Lübecker ohne Touristenpreis?",
              "en": "Where do Lübeck people eat without tourist prices?"
            },
            {
              "who": "Verkäuferin",
              "de": "Abseits der Holstentor-Achse.",
              "en": "Off the Holsten Gate axis."
            },
            {
              "who": "Kundin",
              "de": "Abseits – gut.",
              "en": "Off it – good."
            }
          ],
          "vocab": [
            {
              "de": "eng",
              "en": "narrow"
            },
            {
              "de": "der Gegenpol",
              "en": "counterpole"
            },
            {
              "de": "der Bummel",
              "en": "stroll"
            },
            {
              "de": "schmelzen",
              "en": "to melt"
            },
            {
              "de": "die Achse",
              "en": "axis"
            }
          ]
        },
        "C1": {
          "title": "Sylt-Plan und Lübecker Marzipan",
          "titleEn": "Sylt plan and Lübeck marzipan",
          "lines": [
            {
              "who": "Reisende",
              "de": "Ist Sylt an einem Tag ab Hamburg sinnvoll, oder nur Stress und Sand?",
              "en": "Is Sylt sensible in one day from Hamburg, or only stress and sand?"
            },
            {
              "who": "Verkäufer",
              "de": "Meist Stress. Bahn plus Ort braucht Zeit. Lieber Lübeck heute und Nordsee mit Übernachtung.",
              "en": "Usually stress. Train plus town needs time. Better Lübeck today and the North Sea with an overnight stay."
            },
            {
              "who": "Reisende",
              "de": "Holstentor und Altstadt – wie lange einplanen ohne Hetze?",
              "en": "Holstentor and old town – how long to plan without rushing?"
            },
            {
              "who": "Verkäufer",
              "de": "Drei Stunden Minimum, plus Café. Marzipan zum Mitnehmen am Ende, sonst schmilzt es in der Tasche beim Laufen.",
              "en": "Three hours minimum, plus café. Marzipan to take away at the end, otherwise it melts in your bag while walking."
            },
            {
              "who": "Reisende",
              "de": "Wattenmeer-Führung: brauchen wir Gummistiefel oder reichen feste Schuhe?",
              "en": "Wadden Sea tour: do we need rubber boots or are sturdy shoes enough?"
            },
            {
              "who": "Verkäufer",
              "de": "Oft Stiefel oder die Ausrüstung vom Anbieter. Fragen Sie vorher – der Schlick verzeiht keine Turnschuhe.",
              "en": "Often boots or gear from the provider. Ask beforehand – the mud forgives no trainers."
            },
            {
              "who": "Reisende",
              "de": "Friesischer Tee mit Rum – auch für jemanden, der nicht trinkt?",
              "en": "Frisian tea with rum – also for someone who does not drink?"
            },
            {
              "who": "Verkäufer",
              "de": "Tee ohne Rum, mit Kluntje und Sahne. Der Rum ist Option, kein Zwang.",
              "en": "Tea without rum, with rock sugar and cream. The rum is an option, not a requirement."
            }
          ],
          "vocab": [
            {
              "de": "sinnvoll",
              "en": "sensible"
            },
            {
              "de": "schmelzen",
              "en": "to melt"
            },
            {
              "de": "der Schlick",
              "en": "mud / silt"
            },
            {
              "de": "verzeihen",
              "en": "to forgive"
            },
            {
              "de": "der Zwang",
              "en": "requirement / compulsion"
            }
          ]
        },
        "C2": {
          "title": "Schleswig-Holstein zwischen Wind und Backstein",
          "titleEn": "Schleswig-Holstein between wind and brick",
          "lines": [
            {
              "who": "Besucher",
              "de": "Ich dachte, hier sei alles Strand. Lübeck hat mich mit Backstein und Gassen überrascht.",
              "en": "I thought everything here was beach. Lübeck surprised me with brick and lanes."
            },
            {
              "who": "Passantin",
              "de": "Das Land hat zwei Gesichter: Küste und Hansestädte. Wer nur Sylt sucht, verpasst Holstentor und Teezeremonie.",
              "en": "The state has two faces: coast and Hanseatic towns. Anyone who only looks for Sylt misses the Holstentor and the tea ceremony."
            },
            {
              "who": "Besucher",
              "de": "Rote Grütze zum Nachtisch nach Fisch – lokal stimmig oder Touristenkombi?",
              "en": "Red berry pudding for dessert after fish – locally coherent or a tourist combo?"
            },
            {
              "who": "Passantin",
              "de": "Stimmt, wenn beides frisch ist. Die Kombi auf Speisekarten ist manchmal Faulheit, manchmal Tradition.",
              "en": "It works if both are fresh. The combo on menus is sometimes laziness, sometimes tradition."
            },
            {
              "who": "Besucher",
              "de": "Ich habe Angst vor dem Wind auf dem Deich mit Kind.",
              "en": "I am afraid of the wind on the dike with a child."
            },
            {
              "who": "Passantin",
              "de": "Zu Recht bei Sturm. Bei mäßigem Wind Jacke, Mütze, kurze Runde. Der Deich erzieht zur Demut.",
              "en": "Rightly so in a storm. In moderate wind jacket, hat, short round. The dike teaches humility."
            },
            {
              "who": "Besucher",
              "de": "Demut durch Wetter. Das nehme ich mit.",
              "en": "Humility through weather. I will take that with me."
            },
            {
              "who": "Passantin",
              "de": "Und Marzipan erst nach dem Spaziergang kaufen. Sonst wird es Argument und Klebestelle zugleich.",
              "en": "And buy marzipan only after the walk. Otherwise it becomes both an argument and a sticky patch."
            }
          ],
          "vocab": [
            {
              "de": "verpassen",
              "en": "to miss"
            },
            {
              "de": "stimmig",
              "en": "coherent / fitting"
            },
            {
              "de": "der Deich",
              "en": "dike"
            },
            {
              "de": "die Demut",
              "en": "humility"
            },
            {
              "de": "die Klebestelle",
              "en": "sticky patch"
            }
          ]
        }
      }
    },
    "DE-TH": {
      "name": "Thüringen",
      "nameEn": "Thuringia",
      "capital": "Erfurt",
      "tagline": "The “green heart of Germany”: forests, Luther’s Wartburg and classical Weimar.",
      "taglineDe": "Das „grüne Herz Deutschlands“: Wälder, Luthers Wartburg und das klassische Weimar.",
      "sights": [
        {
          "name": "Wartburg",
          "en": "Wartburg Castle",
          "img": "images/sights/wartburg.jpg",
          "note": "UNESCO-listed castle above Eisenach where Luther translated the New Testament into German.",
          "noteDe": "UNESCO-Welterbe: Burg über Eisenach, wo Luther das Neue Testament ins Deutsche übersetzte."
        },
        {
          "name": "Weimar",
          "en": "Weimar",
          "img": "images/sights/weimar.jpg",
          "note": "City of Goethe and Schiller, and birthplace of the Bauhaus; classical Weimar is UNESCO-listed.",
          "noteDe": "Stadt von Goethe und Schiller und Geburtsort des Bauhauses; das klassische Weimar ist UNESCO-Welterbe."
        },
        {
          "name": "Erfurter Dom & Krämerbrücke",
          "en": "Erfurt Cathedral & Merchants’ Bridge",
          "img": "images/sights/erfurter-dom-and-kraemerbruecke.jpg",
          "note": "Cathedral and the medieval bridge lined with houses in Erfurt’s old town.",
          "noteDe": "Dom und die mittelalterliche, mit Häusern bebaute Brücke in Erfurts Altstadt."
        },
        {
          "name": "Thüringer Wald",
          "en": "Thuringian Forest",
          "img": "images/sights/thueringer-wald.jpg",
          "note": "Forested low mountain range with the famous Rennsteig hiking trail.",
          "noteDe": "Bewaldetes Mittelgebirge mit dem berühmten Rennsteig-Wanderweg."
        }
      ],
      "food": [
        {
          "name": "Thüringer Rostbratwurst",
          "en": "Thuringian grilled sausage",
          "img": "images/food/thueringer-rostbratwurst.jpg",
          "note": "Grilled sausage with marjoram, traditionally served in a long roll.",
          "noteDe": "Gegrillte Wurst mit Majoran, traditionell in einem langen Brötchen."
        },
        {
          "name": "Thüringer Klöße",
          "en": "Thuringian dumplings",
          "img": "images/food/thueringer-kloesse.jpg",
          "note": "Large potato dumplings, often with a bread-cube centre, served with roasts.",
          "noteDe": "Große Kartoffelklöße, oft mit einem Brotwürfel in der Mitte, zu Braten serviert."
        },
        {
          "name": "Rostbrätel",
          "en": "marinated grilled pork",
          "img": "images/food/rostbraetel.jpg",
          "note": "Marinated pork neck steak grilled over charcoal.",
          "noteDe": "Mariniertes Schweinenackensteak, über Holzkohle gegrillt."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Am Wurststand in Erfurt",
          "titleEn": "At a sausage stand in Erfurt",
          "lines": [
            {
              "who": "Verkäufer",
              "de": "Hallo! Eine Thüringer Rostbratwurst?",
              "en": "Hello! A Thuringian Rostbratwurst?"
            },
            {
              "who": "Kundin",
              "de": "Ja, bitte. Mit Senf oder mit Ketchup?",
              "en": "Yes, please. With mustard or with ketchup?"
            },
            {
              "who": "Verkäufer",
              "de": "Wie Sie möchten. Ich empfehle Senf.",
              "en": "As you like. I recommend mustard."
            },
            {
              "who": "Kundin",
              "de": "Gut, dann mit Senf, bitte.",
              "en": "Good, then with mustard, please."
            },
            {
              "who": "Verkäufer",
              "de": "Hier, bitte schön!",
              "en": "Here you are!"
            },
            {
              "who": "Kundin",
              "de": "Danke! Lecker!",
              "en": "Thanks! Delicious!"
            }
          ],
          "vocab": [
            {
              "de": "die Wurst",
              "en": "sausage"
            },
            {
              "de": "der Senf",
              "en": "mustard"
            },
            {
              "de": "Ich empfehle …",
              "en": "I recommend …"
            },
            {
              "de": "Wie Sie möchten.",
              "en": "As you like."
            },
            {
              "de": "Bitte schön!",
              "en": "Here you are! / You’re welcome!"
            },
            {
              "de": "der Wurststand",
              "en": "sausage stand"
            }
          ]
        },
        "A2": {
          "title": "Am Wurststand in Erfurt",
          "titleEn": "At the sausage stand in Erfurt",
          "lines": [
            {
              "who": "Kundin",
              "de": "Eine Thüringer Rostbratwurst bitte.",
              "en": "One Thuringian grilled sausage please."
            },
            {
              "who": "Verkäufer",
              "de": "Mit Senf? Scharf oder süß?",
              "en": "With mustard? Hot or sweet?"
            },
            {
              "who": "Kundin",
              "de": "Mittelscharf. Und ein Brötchen.",
              "en": "Medium-hot. And a roll."
            },
            {
              "who": "Verkäufer",
              "de": "Kommt. Sie können an der Theke warten.",
              "en": "Coming. You can wait at the counter."
            },
            {
              "who": "Kundin",
              "de": "Ist die Krämerbrücke von hier nah?",
              "en": "Is the Merchants’ Bridge near here?"
            },
            {
              "who": "Verkäufer",
              "de": "Drei Minuten – den Schildern nach.",
              "en": "Three minutes – follow the signs."
            },
            {
              "who": "Kundin",
              "de": "Danke!",
              "en": "Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "mittelscharf",
              "en": "medium-hot"
            },
            {
              "de": "das Brötchen",
              "en": "roll"
            },
            {
              "de": "die Theke",
              "en": "counter"
            },
            {
              "de": "nah",
              "en": "near"
            },
            {
              "de": "das Schild",
              "en": "sign"
            }
          ]
        },
        "B1": {
          "title": "Wurst, Brücke und Domberg",
          "titleEn": "Sausage, bridge and cathedral hill",
          "lines": [
            {
              "who": "Kundin",
              "de": "Wir wollen Wurst und dann die Krämerbrücke. Passt das?",
              "en": "We want sausage and then the Merchants’ Bridge. Does that fit?"
            },
            {
              "who": "Verkäufer",
              "de": "Ja. Erst essen, dann Gasse – sonst klebt Senf an den Souvenirs.",
              "en": "Yes. Eat first, then the lane – otherwise mustard sticks to the souvenirs."
            },
            {
              "who": "Kundin",
              "de": "Muss man den Domberg unbedingt steigen?",
              "en": "Must one climb the cathedral hill?"
            },
            {
              "who": "Verkäufer",
              "de": "Lohnt sich. Die Aussicht erklärt Erfurt.",
              "en": "Worth it. The view explains Erfurt."
            },
            {
              "who": "Kundin",
              "de": "Gibt es auch vegetarische Snacks bei Ihnen?",
              "en": "Do you also have vegetarian snacks?"
            },
            {
              "who": "Verkäufer",
              "de": "Nein, nur Wurst. Käsebrötchen zwei Stände weiter.",
              "en": "No, only sausage. Cheese rolls two stalls further."
            },
            {
              "who": "Kundin",
              "de": "Ehrlich – gut.",
              "en": "Honest – good."
            },
            {
              "who": "Verkäufer",
              "de": "So bleiben wir thüringisch.",
              "en": "That is how we stay Thuringian."
            }
          ],
          "vocab": [
            {
              "de": "passen",
              "en": "to fit"
            },
            {
              "de": "kleben",
              "en": "to stick"
            },
            {
              "de": "unbedingt",
              "en": "must / absolutely"
            },
            {
              "de": "vegetarisch",
              "en": "vegetarian"
            },
            {
              "de": "thüringisch",
              "en": "Thuringian"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Rost und Fachwerk",
          "titleEn": "Between grill and half-timbering",
          "lines": [
            {
              "who": "Kundin",
              "de": "Die Schlange hier ist lang. Ist das ein gutes Zeichen?",
              "en": "The queue here is long. Is that a good sign?"
            },
            {
              "who": "Verkäufer",
              "de": "Meist ja – Einheimische stehen selten aus Langeweile.",
              "en": "Usually yes – locals rarely stand out of boredom."
            },
            {
              "who": "Kundin",
              "de": "Wird die Krämerbrücke zu voll für einen ruhigen Besuch?",
              "en": "Does the Merchants’ Bridge get too full for a quiet visit?"
            },
            {
              "who": "Verkäufer",
              "de": "Mittags oft. Früh oder abends besser.",
              "en": "At midday often. Early or evening better."
            },
            {
              "who": "Kundin",
              "de": "Angenommen, Regen auf den Rost?",
              "en": "Suppose rain on the grill?"
            },
            {
              "who": "Verkäufer",
              "de": "Dach haben wir. Wurst mag Wasser nicht.",
              "en": "We have a roof. Sausage does not like water."
            },
            {
              "who": "Kundin",
              "de": "Wo essen Erfurter ohne Brückenpreis?",
              "en": "Where do Erfurt people eat without bridge prices?"
            },
            {
              "who": "Verkäufer",
              "de": "Nicht auf der Brücke – Richtung Anger.",
              "en": "Not on the bridge – toward the Anger."
            },
            {
              "who": "Kundin",
              "de": "Richtung Anger.",
              "en": "Toward the Anger."
            }
          ],
          "vocab": [
            {
              "de": "die Schlange",
              "en": "queue"
            },
            {
              "de": "die Langeweile",
              "en": "boredom"
            },
            {
              "de": "das Dach",
              "en": "roof"
            },
            {
              "de": "der Preis",
              "en": "price"
            },
            {
              "de": "die Richtung",
              "en": "direction"
            }
          ]
        },
        "C1": {
          "title": "Bratwurst vom Stand und Wartburg-Tickets",
          "titleEn": "Bratwurst from the stand and Wartburg tickets",
          "lines": [
            {
              "who": "Kunde",
              "de": "Eine Thüringer Rostbratwurst bitte – mit Senf. Ist die Haut knackig, wenn sie länger liegt?",
              "en": "One Thuringian roasted bratwurst please – with mustard. Does the skin stay crisp if it sits longer?"
            },
            {
              "who": "Verkäufer",
              "de": "Frisch vom Rost ja. Bei uns legen wir nicht lange. Senf mittig, nicht als See.",
              "en": "Fresh from the grill yes. We do not let them sit long. Mustard in the middle, not as a lake."
            },
            {
              "who": "Kunde",
              "de": "Wartburg: brauchen wir Zeitfenster, und geht das mit Kinderwagen?",
              "en": "Wartburg: do we need a time slot, and does it work with a pram?"
            },
            {
              "who": "Verkäufer",
              "de": "Zeitfenster oft sinnvoll. Kinderwagen nur teilweise – Treppen und Schotter. Tragehilfe einplanen.",
              "en": "Time slots often make sense. Prams only partly – stairs and gravel. Plan a carrier."
            },
            {
              "who": "Kunde",
              "de": "Weimar und Erfurt an einem Tag?",
              "en": "Weimar and Erfurt in one day?"
            },
            {
              "who": "Verkäufer",
              "de": "Machbar, aber oberflächlich. Erfurt für Brücke und Dom, Weimar für Klassik – lieber trennen.",
              "en": "Doable, but superficial. Erfurt for bridge and cathedral, Weimar for the classical period – better separate them."
            },
            {
              "who": "Kunde",
              "de": "Klöße zu Hause nachkochen – zu ambitioniert für Anfänger?",
              "en": "Cooking dumplings at home – too ambitious for beginners?"
            },
            {
              "who": "Verkäufer",
              "de": "Ja. Hier essen und das Rezept später in Ruhe lesen. Roh und gekocht mischen ist Übungssache.",
              "en": "Yes. Eat them here and read the recipe later in peace. Mixing raw and cooked is a matter of practice."
            }
          ],
          "vocab": [
            {
              "de": "knackig",
              "en": "crisp / crunchy"
            },
            {
              "de": "der Rost",
              "en": "grill grate"
            },
            {
              "de": "der Schotter",
              "en": "gravel"
            },
            {
              "de": "oberflächlich",
              "en": "superficial"
            },
            {
              "de": "ambitioniert",
              "en": "ambitious"
            }
          ]
        },
        "C2": {
          "title": "Thüringen zwischen Rost, Senf und Fachwerk",
          "titleEn": "Thuringia between grill, mustard and timber framing",
          "lines": [
            {
              "who": "Touristin",
              "de": "Die Rostbratwurst ist überall Symbol. Wann wird sie zur Ausrede, nichts anderes zu sehen?",
              "en": "The roasted bratwurst is a symbol everywhere. When does it become an excuse to see nothing else?"
            },
            {
              "who": "Wirt",
              "de": "Wenn sie der einzige Satz in der Reiseerzählung bleibt. Danach müssen Wartburg, Weimar oder der Wald kommen.",
              "en": "When it remains the only sentence in the travel story. After that Wartburg, Weimar or the forest have to follow."
            },
            {
              "who": "Touristin",
              "de": "Krämerbrücke in Erfurt – wohnen da wirklich noch Leute, oder ist das nur Ladenzeile?",
              "en": "Krämerbrücke in Erfurt – do people still really live there, or is it only a row of shops?"
            },
            {
              "who": "Wirt",
              "de": "Es wird gewohnt und verkauft. Respektieren Sie Haustüren; nicht jede Treppe ist Ausstellung.",
              "en": "People live and sell there. Respect front doors; not every staircase is an exhibition."
            },
            {
              "who": "Touristin",
              "de": "Rostbrätel statt Wurst – lohnt der Wechsel?",
              "en": "Rostbrätel instead of sausage – is the switch worth it?"
            },
            {
              "who": "Wirt",
              "de": "Wenn Sie Fleisch mögen, ja. Marinade und Knochen geben mehr Charakter als manche hastige Wurst.",
              "en": "If you like meat, yes. Marinade and bone give more character than some hasty sausages."
            },
            {
              "who": "Touristin",
              "de": "Ich habe wenig Zeit und zu viele Klischees im Kopf.",
              "en": "I have little time and too many clichés in my head."
            },
            {
              "who": "Wirt",
              "de": "Dann eine Bratwurst, eine Stunde Domplatz, eine Stunde Waldweg. Mehr Ehrlichkeit als fünf Schlösser im Galopp.",
              "en": "Then one bratwurst, one hour on Cathedral Square, one hour on a forest path. More honesty than five castles at a gallop."
            }
          ],
          "vocab": [
            {
              "de": "die Ausrede",
              "en": "excuse"
            },
            {
              "de": "respektieren",
              "en": "to respect"
            },
            {
              "de": "die Marinade",
              "en": "marinade"
            },
            {
              "de": "hastig",
              "en": "hasty"
            },
            {
              "de": "der Galopp",
              "en": "gallop"
            }
          ]
        }
      }
    }
  };

  var CITIES = {
    "berlin": {
      "name": "Berlin",
      "nameEn": "Berlin",
      "state": "DE-BE",
      "tagline": "Capital of Germany and a city-state, with about 3.7 million people.",
      "taglineDe": "Hauptstadt Deutschlands und ein Stadtstaat mit etwa 3,7 Millionen Menschen.",
      "streetView": {
        "img": "images/streets/berlin.jpg",
        "title": "Pariser Platz am Brandenburger Tor",
        "titleEn": "Pariser Platz at the Brandenburg Gate",
        "briefing": "From Pariser Platz you stand on the cobbled plaza looking straight at the Brandenburg Gate’s columns and Quadriga under a clear sky. Tourists fill the square; through the gate you glimpse trees toward the Tiergarten.",
        "briefingDe": "Am Pariser Platz stehen Sie vor dem Brandenburger Tor mit seinen Säulen und der Quadriga."
      },
      "sights": [
        {
          "name": "Brandenburger Tor",
          "en": "Brandenburg Gate",
          "img": "images/sights/brandenburger-tor.jpg",
          "note": "Neoclassical gate on Pariser Platz, symbol of German reunification.",
          "noteDe": "Klassizistisches Tor am Pariser Platz, Symbol der deutschen Wiedervereinigung."
        },
        {
          "name": "Reichstagsgebäude",
          "en": "Reichstag Building",
          "img": "images/sights/reichstagsgebaeude.jpg",
          "note": "Home of the Bundestag, with a glass dome (advance registration needed).",
          "noteDe": "Sitz des Bundestages, mit Glaskuppel (vorherige Anmeldung nötig)."
        },
        {
          "name": "Museumsinsel",
          "en": "Museum Island",
          "img": "images/sights/museumsinsel.jpg",
          "note": "Five museums on an island in the Spree; UNESCO World Heritage.",
          "noteDe": "Fünf Museen auf einer Insel in der Spree; UNESCO-Welterbe."
        },
        {
          "name": "East Side Gallery",
          "en": "East Side Gallery",
          "img": "images/sights/east-side-gallery.jpg",
          "note": "Longest remaining stretch of the Berlin Wall, covered in murals.",
          "noteDe": "Längstes erhaltenes Stück der Berliner Mauer, mit Wandbildern."
        },
        {
          "name": "Fernsehturm",
          "en": "TV Tower",
          "img": "images/sights/fernsehturm-berlin.jpg",
          "note": "368 m tower at Alexanderplatz with a viewing platform.",
          "noteDe": "368 m hoher Turm am Alexanderplatz mit Aussichtsplattform."
        }
      ],
      "food": [
        {
          "name": "Currywurst",
          "en": "currywurst",
          "img": "images/food/currywurst.jpg",
          "note": "Sliced sausage with curry ketchup, invented in Berlin in 1949.",
          "noteDe": "Geschnittene Wurst mit Curryketchup, 1949 in Berlin erfunden."
        },
        {
          "name": "Berliner Pfannkuchen",
          "en": "jam doughnut",
          "img": "images/food/berliner-pfannkuchen.jpg",
          "note": "The jam-filled doughnut called “Berliner” elsewhere in Germany.",
          "noteDe": "Der mit Marmelade gefüllte Krapfen, der anderswo in Deutschland „Berliner“ heißt."
        },
        {
          "name": "Bulette",
          "en": "meat patty",
          "img": "images/food/bulette.jpg",
          "note": "Berlin’s word for a fried minced-meat patty (Frikadelle).",
          "noteDe": "Berliner Wort für ein gebratenes Hackfleischküchlein (Frikadelle)."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Am Brandenburger Tor",
          "titleEn": "At the Brandenburg Gate",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung, ist das das Brandenburger Tor?",
              "en": "Excuse me, is that the Brandenburg Gate?"
            },
            {
              "who": "Berliner",
              "de": "Ja, genau! Und da hinten ist der Reichstag.",
              "en": "Yes, exactly! And back there is the Reichstag."
            },
            {
              "who": "Touristin",
              "de": "Kann man in die Kuppel gehen?",
              "en": "Can one go up into the dome?"
            },
            {
              "who": "Berliner",
              "de": "Ja, aber Sie brauchen eine Anmeldung im Internet.",
              "en": "Yes, but you need to register online."
            },
            {
              "who": "Touristin",
              "de": "Ah, gut zu wissen. Vielen Dank!",
              "en": "Ah, good to know. Thank you very much!"
            },
            {
              "who": "Berliner",
              "de": "Gern! Schönen Tag in Berlin!",
              "en": "Sure! Have a nice day in Berlin!"
            }
          ],
          "vocab": [
            {
              "de": "das Tor",
              "en": "gate"
            },
            {
              "de": "da hinten",
              "en": "back there"
            },
            {
              "de": "die Kuppel",
              "en": "dome"
            },
            {
              "de": "die Anmeldung",
              "en": "registration"
            },
            {
              "de": "gut zu wissen",
              "en": "good to know"
            },
            {
              "de": "Schönen Tag!",
              "en": "Have a nice day!"
            }
          ]
        },
        "A2": {
          "title": "Fahrkarten und Museumsinsel",
          "titleEn": "Tickets and Museum Island",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung, wo bekomme ich Tickets für die Museumsinsel?",
              "en": "Excuse me, where can I get tickets for Museum Island?"
            },
            {
              "who": "Berliner",
              "de": "Am besten online oder an der Kasse vor dem Museum.",
              "en": "Best online or at the ticket desk in front of the museum."
            },
            {
              "who": "Touristin",
              "de": "Sind die Museen heute lange geöffnet?",
              "en": "Are the museums open late today?"
            },
            {
              "who": "Berliner",
              "de": "Die meisten bis 18 Uhr, manche bis 20 Uhr.",
              "en": "Most until 6 p.m., some until 8 p.m."
            },
            {
              "who": "Touristin",
              "de": "Und danach gibt es in der Nähe Currywurst?",
              "en": "And after that is there currywurst nearby?"
            },
            {
              "who": "Berliner",
              "de": "Ja, Richtung Alexanderplatz finden Sie viele Imbisse.",
              "en": "Yes, toward Alexanderplatz you will find many snack stands."
            },
            {
              "who": "Touristin",
              "de": "Perfekt, danke!",
              "en": "Perfect, thanks!"
            }
          ],
          "vocab": [
            {
              "de": "das Ticket",
              "en": "ticket"
            },
            {
              "de": "die Kasse",
              "en": "ticket desk"
            },
            {
              "de": "geöffnet",
              "en": "open"
            },
            {
              "de": "in der Nähe",
              "en": "nearby"
            },
            {
              "de": "der Imbiss",
              "en": "snack stand"
            },
            {
              "de": "Richtung …",
              "en": "toward …"
            }
          ]
        },
        "B1": {
          "title": "Ein Tag zwischen Tor und Spree",
          "titleEn": "A day between the Gate and the Spree",
          "lines": [
            {
              "who": "Touristin",
              "de": "Wir wollen das Brandenburger Tor sehen und später zur East Side Gallery. Ist das an einem Tag realistisch?",
              "en": "We want to see the Brandenburg Gate and later the East Side Gallery. Is that realistic in one day?"
            },
            {
              "who": "Berliner",
              "de": "Ja, wenn Sie die U-Bahn nutzen. Zwischen den Orten liegen ein paar Stationen.",
              "en": "Yes, if you use the U-Bahn. There are a few stops between the places."
            },
            {
              "who": "Touristin",
              "de": "Sollten wir vorher den Reichstag buchen?",
              "en": "Should we book the Reichstag beforehand?"
            },
            {
              "who": "Berliner",
              "de": "Unbedingt. Ohne Anmeldung kommen Sie nicht in die Kuppel.",
              "en": "Absolutely. Without registration you will not get into the dome."
            },
            {
              "who": "Touristin",
              "de": "Zum Mittagessen dachten wir an Buletten. Wo schmecken die am besten?",
              "en": "For lunch we were thinking of Buletten. Where do they taste best?"
            },
            {
              "who": "Berliner",
              "de": "In kleinen Kneipen in Mitte oder Prenzlauer Berg, nicht direkt am Tor.",
              "en": "In small pubs in Mitte or Prenzlauer Berg, not right at the Gate."
            },
            {
              "who": "Touristin",
              "de": "Gut, dann buchen wir jetzt und essen später etwas ruhiger.",
              "en": "Good, then we will book now and eat somewhere quieter later."
            },
            {
              "who": "Berliner",
              "de": "So halten es viele Berliner auch.",
              "en": "That is what many Berliners do too."
            }
          ],
          "vocab": [
            {
              "de": "realistisch",
              "en": "realistic"
            },
            {
              "de": "die U-Bahn nutzen",
              "en": "to use the subway"
            },
            {
              "de": "unbedingt",
              "en": "absolutely"
            },
            {
              "de": "die Kneipe",
              "en": "pub"
            },
            {
              "de": "etwas ruhiger",
              "en": "somewhere quieter"
            },
            {
              "de": "So halten es …",
              "en": "That is how … do it"
            }
          ]
        },
        "B2": {
          "title": "Berlin jenseits der Postkarte",
          "titleEn": "Berlin beyond the postcard",
          "lines": [
            {
              "who": "Touristin",
              "de": "Jeder kennt das Brandenburger Tor. Was würden Sie darüber hinaus für einen zweiten Besuch vorschlagen?",
              "en": "Everyone knows the Brandenburg Gate. What would you suggest beyond that for a second visit?"
            },
            {
              "who": "Berliner",
              "de": "Die Museumsinsel in Ruhe, oder die East Side Gallery am frühen Morgen, bevor die Reisegruppen kommen.",
              "en": "Museum Island at a leisurely pace, or the East Side Gallery early in the morning before the tour groups arrive."
            },
            {
              "who": "Touristin",
              "de": "Ist der Fernsehturm die Zeit und den Preis wert, wenn man die Stadt schon vom Reichstag gesehen hat?",
              "en": "Is the TV Tower worth the time and price if you have already seen the city from the Reichstag?"
            },
            {
              "who": "Berliner",
              "de": "Nur bedingt. Die Aussicht ist breiter, aber die Warteschlange kann länger sein als der Gewinn.",
              "en": "Only to a limited extent. The view is wider, but the queue can be longer than the payoff."
            },
            {
              "who": "Touristin",
              "de": "Angenommen, es regnet: Wohin würden Sie ausweichen?",
              "en": "Suppose it rains: where would you go instead?"
            },
            {
              "who": "Berliner",
              "de": "In eines der Museen oder in ein Café in Mitte. Berlin funktioniert auch bei Regen erstaunlich gut.",
              "en": "Into one of the museums or a café in Mitte. Berlin works surprisingly well in the rain too."
            },
            {
              "who": "Touristin",
              "de": "Kulinarisch suchen wir etwas typisch Berlinerisches, aber nicht die touristische Currywurst-Falle.",
              "en": "Culinarily we are looking for something typically Berlin, but not the tourist currywurst trap."
            },
            {
              "who": "Berliner",
              "de": "Dann eher Buletten oder eine solide Kantine. Die besten Portionen stehen selten direkt an der Sehenswürdigkeit.",
              "en": "Then rather Buletten or a solid canteen. The best portions rarely stand right next to the sight."
            },
            {
              "who": "Touristin",
              "de": "Das klingt nach einem Plan mit Reserve und Charakter.",
              "en": "That sounds like a plan with a backup and some character."
            }
          ],
          "vocab": [
            {
              "de": "darüber hinaus",
              "en": "beyond that"
            },
            {
              "de": "in Ruhe",
              "en": "at a leisurely pace"
            },
            {
              "de": "nur bedingt",
              "en": "only to a limited extent"
            },
            {
              "de": "die Warteschlange",
              "en": "the queue"
            },
            {
              "de": "ausweichen",
              "en": "to go instead"
            },
            {
              "de": "die Falle",
              "en": "trap"
            },
            {
              "de": "solide",
              "en": "solid / reliable"
            }
          ]
        },
        "C1": {
          "title": "U-Bahn-Verwechslung und Museumsinsel mit Kind",
          "titleEn": "U-Bahn mix-up and Museum Island with a child",
          "lines": [
            {
              "who": "Touristin",
              "de": "Ich wollte zur Museumsinsel und stehe am Alexanderplatz. Bin ich falsch, oder nur zu früh ausgestiegen?",
              "en": "I wanted Museum Island and I am at Alexanderplatz. Am I wrong, or did I only get off too early?"
            },
            {
              "who": "Berliner",
              "de": "Zu früh ist übertrieben – Sie sind nah. Gehen Sie Richtung Fernsehturm und dann zur Spree, oder eine Station weiter.",
              "en": "Too early is overstated – you are close. Walk toward the TV Tower and then to the Spree, or one more stop."
            },
            {
              "who": "Touristin",
              "de": "Mit Kind: welches Museum zuerst, ohne dass alle quengeln?",
              "en": "With a child: which museum first without everyone getting fussy?"
            },
            {
              "who": "Berliner",
              "de": "Neues Museum oft spannender für Kinder als reine Gemälde. Und vorher etwas essen – Hunger macht keine Kulturliebe.",
              "en": "The Neues Museum is often more exciting for children than pure paintings. And eat beforehand – hunger does not create a love of culture."
            },
            {
              "who": "Touristin",
              "de": "Reichstagskuppel heute Nachmittag – noch frei?",
              "en": "Reichstag dome this afternoon – still free?"
            },
            {
              "who": "Berliner",
              "de": "Wahrscheinlich ausgebucht. Ohne Online-Anmeldung stehen Sie nur vor dem Zaun.",
              "en": "Probably fully booked. Without online registration you will only stand in front of the fence."
            },
            {
              "who": "Touristin",
              "de": "Dann Bulette jetzt und Insel danach. Currywurst halten wir für später.",
              "en": "Then a bulette now and the island afterwards. We will save currywurst for later."
            },
            {
              "who": "Berliner",
              "de": "Solider Plan. Und achten Sie auf die Linienfarbe – Berlin verzeiht Orientierungsfehler, aber nicht endlos.",
              "en": "Solid plan. And watch the line colour – Berlin forgives orientation mistakes, but not endlessly."
            }
          ],
          "vocab": [
            {
              "de": "aussteigen",
              "en": "to get off"
            },
            {
              "de": "quengeln",
              "en": "to get fussy"
            },
            {
              "de": "die Anmeldung",
              "en": "registration"
            },
            {
              "de": "der Zaun",
              "en": "fence"
            },
            {
              "de": "solide",
              "en": "solid"
            }
          ]
        },
        "C2": {
          "title": "Berlin nach der Pflichtstrecke",
          "titleEn": "Berlin after the required route",
          "lines": [
            {
              "who": "Besucher",
              "de": "Tor, Kuppelblick von außen, East Side Gallery – erledigt. Warum fühlt sich das trotzdem nach Anfang an?",
              "en": "Gate, dome view from outside, East Side Gallery – done. Why does that still feel like a beginning?"
            },
            {
              "who": "Berlinerin",
              "de": "Weil Sie die Stadt bisher nur entlang der Broschüre gelesen haben. Jetzt fehlt ein Nachmittag ohne Zielpunkt.",
              "en": "Because so far you have only read the city along the brochure. Now an afternoon without a destination is missing."
            },
            {
              "who": "Besucher",
              "de": "Ohne Zielpunkt werde ich unruhig. Ich brauche wenigstens eine Richtung.",
              "en": "Without a destination I get restless. I at least need a direction."
            },
            {
              "who": "Berlinerin",
              "de": "Dann Spree entlang, irgendwann abbiegen, in eine Kneipe mit Buletten. Richtung reicht; Checkliste nicht.",
              "en": "Then along the Spree, turn off at some point, into a pub with buletten. Direction is enough; checklist is not."
            },
            {
              "who": "Besucher",
              "de": "Die Mauerreste wirken auf Fotos dramatischer als vor Ort.",
              "en": "The wall remnants look more dramatic in photos than on site."
            },
            {
              "who": "Berlinerin",
              "de": "Vor Ort sind sie Alltag und Mahnung zugleich. Drama ist die falsche Erwartung; Genauigkeit ist besser.",
              "en": "On site they are everyday life and a warning at once. Drama is the wrong expectation; precision is better."
            },
            {
              "who": "Besucher",
              "de": "Genauigkeit statt Drama. Das hilft gegen Enttäuschung.",
              "en": "Precision instead of drama. That helps against disappointment."
            },
            {
              "who": "Berlinerin",
              "de": "Und gegen schlechte Selfies. Berlin verzeiht Pose, aber belohnt Aufmerksamkeit.",
              "en": "And against bad selfies. Berlin forgives posing, but rewards attention."
            }
          ],
          "vocab": [
            {
              "de": "erledigt",
              "en": "done"
            },
            {
              "de": "unruhig",
              "en": "restless"
            },
            {
              "de": "abbiegen",
              "en": "to turn off"
            },
            {
              "de": "die Mahnung",
              "en": "warning / reminder"
            },
            {
              "de": "belohnen",
              "en": "to reward"
            }
          ]
        }
      }
    },
    "hamburg": {
      "name": "Hamburg",
      "nameEn": "Hamburg",
      "state": "DE-HH",
      "tagline": "Germany’s second-largest city and biggest port, on the Elbe.",
      "taglineDe": "Deutschlands zweitgrößte Stadt und größter Hafen an der Elbe.",
      "streetView": {
        "img": "images/streets/hamburg.jpg",
        "title": "Speicherstadt",
        "titleEn": "Warehouse District",
        "briefing": "Lit red-brick warehouses line a Speicherstadt canal at dusk. An arched bridge crosses the water between the warehouse rows; warm lights reflect on the canal surface.",
        "briefingDe": "In der Speicherstadt leuchten die roten Speicherhäuser am Kanal mit einer Brücke."
      },
      "sights": [
        {
          "name": "Speicherstadt",
          "en": "Warehouse District",
          "img": "images/sights/speicherstadt.jpg",
          "note": "UNESCO-listed red-brick warehouses on canals.",
          "noteDe": "UNESCO-Welterbe: Speicher aus rotem Backstein an Kanälen."
        },
        {
          "name": "Elbphilharmonie",
          "en": "Elbe Philharmonic Hall",
          "img": "images/sights/elbphilharmonie.jpg",
          "note": "Concert hall with a public viewing plaza (Plaza) above the old warehouse base.",
          "noteDe": "Konzerthaus mit öffentlicher Aussichtsplattform (Plaza) über dem alten Speichersockel."
        },
        {
          "name": "Miniatur Wunderland",
          "en": "Miniatur Wunderland",
          "img": "images/sights/miniatur-wunderland.jpg",
          "note": "World’s largest model railway.",
          "noteDe": "Die größte Modelleisenbahn der Welt."
        },
        {
          "name": "Landungsbrücken",
          "en": "St. Pauli Piers",
          "img": "images/sights/landungsbruecken.jpg",
          "note": "Landing piers for harbour ferries and tours.",
          "noteDe": "Anleger für Hafenfähren und Rundfahrten."
        },
        {
          "name": "Fischmarkt",
          "en": "Fish market",
          "img": "images/sights/fischmarkt.jpg",
          "note": "Historic Sunday-morning market at the harbour.",
          "noteDe": "Historischer Sonntagmorgenmarkt am Hafen."
        }
      ],
      "food": [
        {
          "name": "Franzbrötchen",
          "en": "Franzbrötchen",
          "img": "images/food/franzbroetchen.jpg",
          "note": "Cinnamon-sugar pastry typical of Hamburg.",
          "noteDe": "Gebäck mit Zimt und Zucker, typisch für Hamburg."
        },
        {
          "name": "Fischbrötchen",
          "en": "fish sandwich",
          "img": "images/food/fischbroetchen.jpg",
          "note": "Bread roll with fish, a harbour favourite.",
          "noteDe": "Brötchen mit Fisch, ein Liebling am Hafen."
        },
        {
          "name": "Labskaus",
          "en": "Labskaus",
          "img": "images/food/labskaus.jpg",
          "note": "Corned beef, potato and beetroot mash with fried egg and herring.",
          "noteDe": "Püree aus Corned Beef, Kartoffeln und Roter Bete mit Spiegelei und Hering."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Am Hafen in Hamburg",
          "titleEn": "At the harbour in Hamburg",
          "lines": [
            {
              "who": "Tourist",
              "de": "Guten Morgen! Wann fährt die nächste Hafenrundfahrt?",
              "en": "Good morning! When does the next harbour tour leave?"
            },
            {
              "who": "Verkäuferin",
              "de": "Um halb elf. Eine Stunde später ist die nächste.",
              "en": "At half past ten. The next one is an hour later."
            },
            {
              "who": "Tourist",
              "de": "Zwei Tickets für Erwachsene und ein Kind, bitte.",
              "en": "Two tickets for adults and one child, please."
            },
            {
              "who": "Verkäuferin",
              "de": "Gern. Die Rundfahrt dauert eine Stunde.",
              "en": "Sure. The tour takes one hour."
            },
            {
              "who": "Tourist",
              "de": "Prima. Wo ist das Schiff?",
              "en": "Great. Where is the boat?"
            },
            {
              "who": "Verkäuferin",
              "de": "An Brücke drei, da drüben.",
              "en": "At pier three, over there."
            }
          ],
          "vocab": [
            {
              "de": "der Hafen",
              "en": "harbour / port"
            },
            {
              "de": "die Hafenrundfahrt",
              "en": "harbour tour"
            },
            {
              "de": "halb elf",
              "en": "half past ten"
            },
            {
              "de": "die Erwachsenen",
              "en": "adults"
            },
            {
              "de": "dauern",
              "en": "to last / take (time)"
            },
            {
              "de": "das Schiff",
              "en": "ship / boat"
            }
          ]
        },
        "A2": {
          "title": "Fragen am Hafen",
          "titleEn": "Questions at the harbour",
          "lines": [
            {
              "who": "Tourist",
              "de": "Entschuldigung, fährt von hier eine Barkasse durch den Hafen?",
              "en": "Excuse me, does a launch boat leave from here through the harbour?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ja, die Anlegestelle ist hundert Meter weiter, gleich hinter dem Imbiss.",
              "en": "Yes, the pier is a hundred metres further, just behind the snack stand."
            },
            {
              "who": "Tourist",
              "de": "Kann ich dort auch Fischbrötchen kaufen?",
              "en": "Can I also buy a fish roll there?"
            },
            {
              "who": "Verkäuferin",
              "de": "Klar. Bei uns frisch, mit Matjes oder Bismarckhering.",
              "en": "Sure. Fresh here, with matjes or Bismarck herring."
            },
            {
              "who": "Tourist",
              "de": "Eins mit Matjes, bitte. Und wo liegt die Speicherstadt?",
              "en": "One with matjes, please. And where is the Speicherstadt?"
            },
            {
              "who": "Verkäuferin",
              "de": "Gleich um die Ecke, den roten Backsteinen nach.",
              "en": "Just around the corner, follow the red brick."
            },
            {
              "who": "Tourist",
              "de": "Danke, das hilft!",
              "en": "Thanks, that helps!"
            }
          ],
          "vocab": [
            {
              "de": "die Barkasse",
              "en": "harbour launch boat"
            },
            {
              "de": "die Anlegestelle",
              "en": "pier"
            },
            {
              "de": "das Fischbrötchen",
              "en": "fish roll"
            },
            {
              "de": "der Matjes",
              "en": "matjes herring"
            },
            {
              "de": "die Speicherstadt",
              "en": "warehouse district"
            },
            {
              "de": "die Backsteine",
              "en": "bricks"
            }
          ]
        },
        "B1": {
          "title": "Hafenrundfahrt und Wunderland",
          "titleEn": "Harbour tour and Miniatur Wunderland",
          "lines": [
            {
              "who": "Tourist",
              "de": "Wir haben den Nachmittag frei. Lohnt sich zuerst die Hafenrundfahrt oder das Miniatur Wunderland?",
              "en": "We have the afternoon free. Is the harbour tour or Miniatur Wunderland better first?"
            },
            {
              "who": "Verkäuferin",
              "de": "Bei gutem Wetter erst die Rundfahrt – draußen sieht man mehr. Das Wunderland geht auch bei Regen.",
              "en": "In good weather the tour first – outdoors you see more. The Wunderland also works in the rain."
            },
            {
              "who": "Tourist",
              "de": "Brauchen wir für das Wunderland Zeitfenster?",
              "en": "Do we need a time slot for the Wunderland?"
            },
            {
              "who": "Verkäuferin",
              "de": "Am Wochenende ja, besser online buchen. Unter der Woche oft spontan.",
              "en": "At the weekend yes, better book online. On weekdays often spontaneously."
            },
            {
              "who": "Tourist",
              "de": "Und zum Essen danach: eher Fischbrötchen oder etwas Warmes?",
              "en": "And to eat afterwards: rather a fish roll or something warm?"
            },
            {
              "who": "Verkäuferin",
              "de": "Fischbrötchen direkt am Wasser. Wenn Sie sitzen wollen, gibt es Imbisse mit warmen Gerichten in der Nähe.",
              "en": "Fish rolls right by the water. If you want to sit, there are stands with warm dishes nearby."
            },
            {
              "who": "Tourist",
              "de": "Gut, dann Rundfahrt, danach Wunderland, zwischendurch Fisch.",
              "en": "Good, then harbour tour, then Wunderland, fish in between."
            },
            {
              "who": "Verkäuferin",
              "de": "Klingt nach einem klassischen Hamburg-Tag.",
              "en": "Sounds like a classic Hamburg day."
            }
          ],
          "vocab": [
            {
              "de": "sich lohnen",
              "en": "to be worth it"
            },
            {
              "de": "das Zeitfenster",
              "en": "time slot"
            },
            {
              "de": "spontan",
              "en": "spontaneously"
            },
            {
              "de": "zwischendurch",
              "en": "in between"
            },
            {
              "de": "klassisch",
              "en": "classic"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Hafenkulisse und Miniaturwelt",
          "titleEn": "Between harbour backdrop and miniature world",
          "lines": [
            {
              "who": "Tourist",
              "de": "Die Elbphilharmonie von außen beeindruckt mich schon. Kann man ohne Ticket wenigstens die Plaza sehen?",
              "en": "The Elbphilharmonie already impresses me from outside. Can one at least see the plaza without a ticket?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ja, die Plaza ist tagsüber öffentlich. Für Konzertsäle brauchen Sie Karten.",
              "en": "Yes, the plaza is public during the day. For the concert halls you need tickets."
            },
            {
              "who": "Tourist",
              "de": "Falls der Wind zu stark für die Barkasse ist – was wäre Ihre Alternative?",
              "en": "If the wind is too strong for the launch – what would be your alternative?"
            },
            {
              "who": "Verkäuferin",
              "de": "Dann Speicherstadt zu Fuß und später Miniatur Wunderland. Dort bleibt man trocken und sieht den Hafen als Modell.",
              "en": "Then Speicherstadt on foot and later Miniatur Wunderland. There you stay dry and see the harbour as a model."
            },
            {
              "who": "Tourist",
              "de": "Ist das Wunderland eher etwas für Kinder, oder kommen auch Erwachsene auf ihre Kosten?",
              "en": "Is the Wunderland more for children, or do adults get their money’s worth too?"
            },
            {
              "who": "Verkäuferin",
              "de": "Erwachsene oft noch mehr – die Technik und die Details sind der eigentliche Reiz.",
              "en": "Adults often even more – the technology and the details are the real draw."
            },
            {
              "who": "Tourist",
              "de": "Zum Abschluss möchten wir keinen touristischen Fischimbiss. Gibt es etwas Bodenständigeres?",
              "en": "To finish we do not want a touristy fish stand. Is there something more down-to-earth?"
            },
            {
              "who": "Verkäuferin",
              "de": "Abseits der Hauptpromenade, Richtung Landungsbrücken-Nebengassen. Dort essen auch Hamburger.",
              "en": "Off the main promenade, toward the side streets by the Landungsbrücken. People from Hamburg eat there too."
            },
            {
              "who": "Tourist",
              "de": "Danke, dann planen wir wetterflexibel.",
              "en": "Thanks, then we will plan weather-flexibly."
            }
          ],
          "vocab": [
            {
              "de": "die Plaza",
              "en": "plaza (Elbphilharmonie viewing deck)"
            },
            {
              "de": "auf seine Kosten kommen",
              "en": "to get one’s money’s worth"
            },
            {
              "de": "der Reiz",
              "en": "the draw / appeal"
            },
            {
              "de": "bodenständig",
              "en": "down-to-earth"
            },
            {
              "de": "abseits",
              "en": "off / away from"
            }
          ]
        },
        "C1": {
          "title": "Wunderland ausgebucht – Alternativen am Hafen",
          "titleEn": "Wunderland fully booked – harbour alternatives",
          "lines": [
            {
              "who": "Vater",
              "de": "Miniatur Wunderland ist heute voll. Was machen wir mit einem Kind, das Züge erwartet hat?",
              "en": "Miniatur Wunderland is full today. What do we do with a child who expected trains?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Speicherstadt zu Fuß und die Bahnen an den Landungsbrücken. Nicht dasselbe, aber echt und bewegt.",
              "en": "Walk the Speicherstadt and the trains at the Landungsbrücken. Not the same, but real and moving."
            },
            {
              "who": "Vater",
              "de": "Elbphilharmonie Plaza – schaffen wir das vor dem Regen?",
              "en": "Elbphilharmonie plaza – can we manage that before the rain?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Wenn Sie jetzt starten und Tickets online haben. Sonst wird die Schlange nass und übellaunig.",
              "en": "If you start now and have tickets online. Otherwise the queue gets wet and bad-tempered."
            },
            {
              "who": "Vater",
              "de": "Fischmarkt ist nur sonntags früh, richtig?",
              "en": "The fish market is only early on Sundays, right?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Richtig. Unter der Woche Fischbrötchen an den Buden, ohne Marktschreierei.",
              "en": "Right. On weekdays fish rolls at the stalls, without market shouting."
            },
            {
              "who": "Vater",
              "de": "Dann Plaza, Speicherstadt, Franzbrötchen. Wunderland verschieben wir.",
              "en": "Then plaza, Speicherstadt, franzbrötchen. We will postpone Wunderland."
            },
            {
              "who": "Mitarbeiterin",
              "de": "Gute Entscheidung. Buchen Sie Wunderland für einen Wochentagmorgen – weniger Gedränge.",
              "en": "Good decision. Book Wunderland for a weekday morning – less crowding."
            }
          ],
          "vocab": [
            {
              "de": "voll",
              "en": "full"
            },
            {
              "de": "übellaunig",
              "en": "bad-tempered"
            },
            {
              "de": "die Marktschreierei",
              "en": "market shouting"
            },
            {
              "de": "verschieben",
              "en": "to postpone"
            },
            {
              "de": "das Gedränge",
              "en": "crowding"
            }
          ]
        },
        "C2": {
          "title": "Hamburg in Schichten statt in Postkarten",
          "titleEn": "Hamburg in layers instead of postcards",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Ich habe die Elphi von innen und außen gesehen. Trotzdem fehlt mir der Hafen als Arbeitsort, nicht als Motiv.",
              "en": "I have seen the Elphi from inside and outside. Still I miss the harbour as a workplace, not as a motif."
            },
            {
              "who": "Hamburger",
              "de": "Dann gehen Sie an die Kaikante außerhalb der Hauptfotostellen und lesen die Schiffsnamen statt der Infotafeln.",
              "en": "Then go to the quay edge away from the main photo spots and read the ship names instead of the info boards."
            },
            {
              "who": "Besucherin",
              "de": "Labskaus habe ich aus Höflichkeit bestellt und war überrascht, dass es mir schmeckt.",
              "en": "I ordered labskaus out of politeness and was surprised that I liked it."
            },
            {
              "who": "Hamburger",
              "de": "Höflichkeit ist ein schlechter Bestellgrund, Neugier ein guter. Sie haben Glück gehabt.",
              "en": "Politeness is a bad reason to order; curiosity is a good one. You were lucky."
            },
            {
              "who": "Besucherin",
              "de": "Wie erklären Hamburger den ständigen Wind, ohne zu klagen?",
              "en": "How do people from Hamburg explain the constant wind without complaining?"
            },
            {
              "who": "Hamburger",
              "de": "Wir klagen trotzdem. Aber wir nennen ihn Wetter, nicht Schicksal – und ziehen die Jacke zu.",
              "en": "We complain anyway. But we call it weather, not fate – and zip the jacket."
            },
            {
              "who": "Besucherin",
              "de": "Und Franzbrötchen zum Abschied – klebrig, aber unvermeidlich?",
              "en": "And franzbrötchen as a goodbye – sticky but unavoidable?"
            },
            {
              "who": "Hamburger",
              "de": "Unvermeidlich nur, wenn Sie wollen. Sonst ein trockenes Brötchen und ein letzter Blick aufs Wasser ohne Filter.",
              "en": "Unavoidable only if you want. Otherwise a dry roll and a last look at the water without a filter."
            }
          ],
          "vocab": [
            {
              "de": "die Schicht",
              "en": "layer"
            },
            {
              "de": "die Kaikante",
              "en": "quay edge"
            },
            {
              "de": "die Höflichkeit",
              "en": "politeness"
            },
            {
              "de": "klagen",
              "en": "to complain"
            },
            {
              "de": "unvermeidlich",
              "en": "unavoidable"
            }
          ]
        }
      }
    },
    "munich": {
      "name": "München",
      "nameEn": "Munich",
      "state": "DE-BY",
      "tagline": "Capital of Bavaria, known for Oktoberfest, beer gardens and the Alps nearby.",
      "taglineDe": "Hauptstadt von Bayern, bekannt für das Oktoberfest, Biergärten und die nahen Alpen.",
      "streetView": {
        "img": "images/streets/munich.jpg",
        "title": "Marienplatz bei Nacht",
        "titleEn": "Marienplatz at night",
        "briefing": "At street level on Marienplatz the illuminated Neo-Gothic New Town Hall fills the view. Pedestrians cross the square; the Glockenspiel tower rises on the façade, and the Frauenkirche’s twin domes appear beyond to the left.",
        "briefingDe": "Am Marienplatz sehen Sie nachts das beleuchtete Neue Rathaus und die Türme der Frauenkirche."
      },
      "sights": [
        {
          "name": "Marienplatz & Neues Rathaus",
          "en": "Marienplatz & New Town Hall",
          "img": "images/sights/marienplatz-and-neues-rathaus.jpg",
          "note": "Central square with the neo-Gothic town hall and its Glockenspiel.",
          "noteDe": "Zentraler Platz mit dem neugotischen Rathaus und seinem Glockenspiel."
        },
        {
          "name": "Frauenkirche",
          "en": "Cathedral of Our Dear Lady",
          "img": "images/sights/frauenkirche-munich.jpg",
          "note": "Munich’s cathedral with two onion-domed towers.",
          "noteDe": "Münchens Dom mit zwei Türmen und Zwiebeldächern."
        },
        {
          "name": "Englischer Garten",
          "en": "English Garden",
          "img": "images/sights/englischer-garten.jpg",
          "note": "Huge city park with the Eisbach wave for river surfers and beer gardens.",
          "noteDe": "Riesiger Stadtpark mit der Eisbachwelle für Flusssurfer und mit Biergärten."
        },
        {
          "name": "Viktualienmarkt",
          "en": "Viktualienmarkt",
          "img": "images/sights/viktualienmarkt.jpg",
          "note": "Famous food market in the old town.",
          "noteDe": "Berühmter Lebensmittelmarkt in der Altstadt."
        },
        {
          "name": "Schloss Nymphenburg",
          "en": "Nymphenburg Palace",
          "img": "images/sights/schloss-nymphenburg.jpg",
          "note": "Baroque summer palace of the Bavarian rulers.",
          "noteDe": "Barockes Sommerschloss der bayerischen Herrscher."
        }
      ],
      "food": [
        {
          "name": "Weißwurst",
          "en": "white veal sausage",
          "img": "images/food/weisswurst.jpg",
          "note": "Eaten traditionally before noon with sweet mustard and a pretzel.",
          "noteDe": "Traditionell vor zwölf Uhr mit süßem Senf und einer Brezn gegessen."
        },
        {
          "name": "Brezn",
          "en": "pretzel",
          "img": "images/food/brezn.jpg",
          "note": "Bavarian pretzel with coarse salt.",
          "noteDe": "Bayerische Brezn mit grobem Salz."
        },
        {
          "name": "Obatzda",
          "en": "cheese spread",
          "img": "images/food/obatzda.jpg",
          "note": "Camembert spread with paprika, served with pretzels or radishes.",
          "noteDe": "Camembert-Aufstrich mit Paprika, mit Brezn oder Radieschen."
        },
        {
          "name": "Schweinshaxe",
          "en": "pork knuckle",
          "img": "images/food/schweinshaxe.jpg",
          "note": "Roast pork knuckle, a beer-hall classic.",
          "noteDe": "Gebratene Schweinshaxe, ein Klassiker im Bierhaus."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Auf dem Viktualienmarkt",
          "titleEn": "At the Viktualienmarkt",
          "lines": [
            {
              "who": "Verkäuferin",
              "de": "Grüß Gott! Was bekommen Sie?",
              "en": "Hello! What can I get you?"
            },
            {
              "who": "Kunde",
              "de": "Zwei Brezn, bitte. Und ein Stück Obatzda.",
              "en": "Two pretzels, please. And a piece of Obatzda."
            },
            {
              "who": "Verkäuferin",
              "de": "Gern. Möchten Sie auch Radieschen dazu?",
              "en": "Sure. Would you like radishes with it too?"
            },
            {
              "who": "Kunde",
              "de": "Ja, eine kleine Portion, bitte.",
              "en": "Yes, a small portion, please."
            },
            {
              "who": "Verkäuferin",
              "de": "Sonst noch etwas?",
              "en": "Anything else?"
            },
            {
              "who": "Kunde",
              "de": "Nein, danke. Was macht das?",
              "en": "No, thanks. How much is that?"
            }
          ],
          "vocab": [
            {
              "de": "der Markt",
              "en": "market"
            },
            {
              "de": "die Brezn",
              "en": "pretzel (Bavarian)"
            },
            {
              "de": "die Radieschen",
              "en": "radishes"
            },
            {
              "de": "dazu",
              "en": "with it / in addition"
            },
            {
              "de": "Was macht das?",
              "en": "How much is that?"
            },
            {
              "de": "das Stück",
              "en": "piece"
            }
          ]
        },
        "A2": {
          "title": "Auf dem Viktualienmarkt einkaufen",
          "titleEn": "Shopping at the Viktualienmarkt",
          "lines": [
            {
              "who": "Kunde",
              "de": "Guten Tag! Haben Sie frische Brezn?",
              "en": "Hello! Do you have fresh pretzels?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ja, gerade aus dem Ofen. Groß oder klein?",
              "en": "Yes, just out of the oven. Large or small?"
            },
            {
              "who": "Kunde",
              "de": "Eine große, bitte. Und wo bekomme ich Weißwurst?",
              "en": "One large one, please. And where can I get Weisswurst?"
            },
            {
              "who": "Verkäuferin",
              "de": "Zwei Stände weiter, bei der Metzgerei mit dem blauen Schild.",
              "en": "Two stalls further, at the butcher with the blue sign."
            },
            {
              "who": "Kunde",
              "de": "Kann man die Weißwurst hier auch mit süßem Senf essen?",
              "en": "Can one also eat the Weisswurst here with sweet mustard?"
            },
            {
              "who": "Verkäuferin",
              "de": "Natürlich, Senf liegt dort aus. Guten Appetit!",
              "en": "Of course, mustard is there. Enjoy your meal!"
            },
            {
              "who": "Kunde",
              "de": "Danke schön!",
              "en": "Thank you!"
            }
          ],
          "vocab": [
            {
              "de": "die Brezn",
              "en": "pretzel (Bavarian)"
            },
            {
              "de": "aus dem Ofen",
              "en": "out of the oven"
            },
            {
              "de": "die Metzgerei",
              "en": "butcher’s shop"
            },
            {
              "de": "die Weißwurst",
              "en": "white sausage"
            },
            {
              "de": "süßer Senf",
              "en": "sweet mustard"
            },
            {
              "de": "ausliegen",
              "en": "to be laid out / available"
            }
          ]
        },
        "B1": {
          "title": "Markt, Kirche und Biergarten",
          "titleEn": "Market, church and beer garden",
          "lines": [
            {
              "who": "Kunde",
              "de": "Wir waren schon am Marienplatz. Empfehlen Sie danach die Frauenkirche oder lieber den Englischen Garten?",
              "en": "We have already been to Marienplatz. After that do you recommend the Frauenkirche or rather the English Garden?"
            },
            {
              "who": "Verkäuferin",
              "de": "Wenn Sie noch Kraft haben: kurz in die Frauenkirche, dann in den Garten. Der Weg ist angenehm.",
              "en": "If you still have energy: briefly into the Frauenkirche, then into the garden. The walk is pleasant."
            },
            {
              "who": "Kunde",
              "de": "Ist der Biergarten am Chinesischen Turm heute voll?",
              "en": "Is the beer garden at the Chinese Tower full today?"
            },
            {
              "who": "Verkäuferin",
              "de": "Am Nachmittag meist ja. Gehen Sie früher oder nehmen Sie eine Brezn mit und setzen sich auf die Wiese.",
              "en": "In the afternoon usually yes. Go earlier or take a pretzel with you and sit on the meadow."
            },
            {
              "who": "Kunde",
              "de": "Dürfen wir eigene Brezn in den Biergarten mitbringen?",
              "en": "May we bring our own pretzels into the beer garden?"
            },
            {
              "who": "Verkäuferin",
              "de": "Im Englischen Garten ist das üblich. Essen vom Markt ist willkommen, Getränke kaufen Sie vor Ort.",
              "en": "In the English Garden that is usual. Food from the market is welcome; you buy drinks on site."
            },
            {
              "who": "Kunde",
              "de": "Prima. Dann noch eine Brezn für unterwegs.",
              "en": "Great. Then one more pretzel for the road."
            },
            {
              "who": "Verkäuferin",
              "de": "Gern. Schönen Tag in München!",
              "en": "Gladly. Have a nice day in Munich!"
            }
          ],
          "vocab": [
            {
              "de": "die Kraft haben",
              "en": "to have energy"
            },
            {
              "de": "angenehm",
              "en": "pleasant"
            },
            {
              "de": "üblich",
              "en": "usual / customary"
            },
            {
              "de": "vor Ort",
              "en": "on site"
            },
            {
              "de": "für unterwegs",
              "en": "for the road"
            }
          ]
        },
        "B2": {
          "title": "München zwischen Marktlärm und Parkruhe",
          "titleEn": "Munich between market noise and park calm",
          "lines": [
            {
              "who": "Kunde",
              "de": "Der Viktualienmarkt ist lebendig, aber laut. Gibt es in der Nähe eine ruhigere Ecke zum Essen?",
              "en": "The Viktualienmarkt is lively but loud. Is there a quieter corner nearby to eat?"
            },
            {
              "who": "Verkäuferin",
              "de": "Hinter der Peterskirche oder Richtung Gärtnerplatz wird es leiser. Oder Sie gehen gleich in den Englischen Garten.",
              "en": "Behind the Peterskirche or toward Gärtnerplatz it gets quieter. Or you go straight into the English Garden."
            },
            {
              "who": "Kunde",
              "de": "Lohnt sich die Frauenkirche noch, wenn wir die Türme schon vom Marienplatz gesehen haben?",
              "en": "Is the Frauenkirche still worth it if we have already seen the towers from Marienplatz?"
            },
            {
              "who": "Verkäuferin",
              "de": "Innen schon – der Raum wirkt schlichter, als die Postkarten versprechen, aber eindrucksvoll.",
              "en": "Inside yes – the space feels plainer than the postcards suggest, but impressive."
            },
            {
              "who": "Kunde",
              "de": "Angenommen, es fängt an zu regnen: Bleiben wir am Markt unter den Schirmen oder flüchten wir ins Café?",
              "en": "Suppose it starts to rain: do we stay at the market under the umbrellas or escape into a café?"
            },
            {
              "who": "Verkäuferin",
              "de": "Kurz unter den Schirmen ist charmant. Bei Dauerregen eher Café – und Weißwurst gibt es auch drinnen.",
              "en": "Briefly under the umbrellas is charming. In steady rain rather a café – and Weisswurst is available indoors too."
            },
            {
              "who": "Kunde",
              "de": "Wir möchten keine touristische Schweinshaxe. Was essen Münchner mittags wirklich?",
              "en": "We do not want a touristy pork knuckle. What do Munich people really eat at lunch?"
            },
            {
              "who": "Verkäuferin",
              "de": "Oft etwas Leichtes vom Markt, eine Brezn, manchmal Leberkäs. Die große Haxe ist eher Abendprogramm.",
              "en": "Often something light from the market, a pretzel, sometimes Leberkäs. The big knuckle is more of an evening programme."
            },
            {
              "who": "Kunde",
              "de": "Danke, das klingt vernünftiger.",
              "en": "Thanks, that sounds more reasonable."
            }
          ],
          "vocab": [
            {
              "de": "lebendig",
              "en": "lively"
            },
            {
              "de": "schlicht",
              "en": "plain / simple"
            },
            {
              "de": "flüchten",
              "en": "to escape"
            },
            {
              "de": "Dauerregen",
              "en": "steady rain"
            },
            {
              "de": "vernünftig",
              "en": "reasonable"
            }
          ]
        },
        "C1": {
          "title": "Viktualienmarkt und Streit um Alter Peter",
          "titleEn": "Viktualienmarkt and an argument about Alter Peter",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Am Viktualienmarkt: Weißwurst nach elf – ist das wirklich ein Verbrechen?",
              "en": "At the Viktualienmarkt: Weisswurst after eleven – is that really a crime?"
            },
            {
              "who": "Verkäuferin",
              "de": "Kein Verbrechen, aber Tradition. Frisch sind sie morgens. Nachmittags eher Obatzda und Brezn.",
              "en": "Not a crime, but tradition. They are fresh in the morning. In the afternoon rather Obatzda and pretzels."
            },
            {
              "who": "Besucherin",
              "de": "Mein Partner will auf den Alten Peter steigen, ich lieber in den Englischen Garten. Wir haben zwei Stunden.",
              "en": "My partner wants to climb Alter Peter; I prefer the English Garden. We have two hours."
            },
            {
              "who": "Verkäuferin",
              "de": "Alter Peter ist schnell und hat Aussicht. Der Garten schluckt Zeit. Bei nur zwei Stunden Turm, dann Park am nächsten Tag.",
              "en": "Alter Peter is quick and has a view. The garden swallows time. With only two hours the tower, then the park the next day."
            },
            {
              "who": "Besucherin",
              "de": "Nymphenburg schafft man ohne Rad, oder?",
              "en": "You can manage Nymphenburg without a bike, right?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ja, mit Tram. Aber nicht zwischen Markt und Turm dazwischenschieben.",
              "en": "Yes, by tram. But do not squeeze it in between market and tower."
            },
            {
              "who": "Besucherin",
              "de": "Also: Brezn jetzt, Peter danach, Garten morgen. Schweinshaxe heute Abend?",
              "en": "So: pretzel now, Peter afterwards, garden tomorrow. Pork knuckle this evening?"
            },
            {
              "who": "Verkäuferin",
              "de": "Wenn Sie Hunger haben. Sonst reicht Obatzda – die Haxe ist ein Statement.",
              "en": "If you are hungry. Otherwise Obatzda is enough – the knuckle is a statement."
            }
          ],
          "vocab": [
            {
              "de": "das Verbrechen",
              "en": "crime"
            },
            {
              "de": "schlucken",
              "en": "to swallow"
            },
            {
              "de": "dazwischenschieben",
              "en": "to squeeze in between"
            },
            {
              "de": "die Aussicht",
              "en": "view"
            },
            {
              "de": "das Statement",
              "en": "statement"
            }
          ]
        },
        "C2": {
          "title": "München jenseits von Maß und Marienplatz",
          "titleEn": "Munich beyond stein and Marienplatz",
          "lines": [
            {
              "who": "Tourist",
              "de": "Marienplatz war voll und laut. Wo atmet die Stadt noch, ohne dass ich sofort ein Ticket brauche?",
              "en": "Marienplatz was full and loud. Where does the city still breathe without me needing a ticket right away?"
            },
            {
              "who": "Münchner",
              "de": "Englischer Garten weg von der Hauptwiese, oder Nymphenburg am späten Nachmittag. Und Viktualienmarkt, wenn Sie wirklich einkaufen, nicht nur filmen.",
              "en": "English Garden away from the main meadow, or Nymphenburg late afternoon. And Viktualienmarkt when you really shop, not only film."
            },
            {
              "who": "Tourist",
              "de": "Obatzda war kräftiger als erwartet. War das Absicht der Küche oder mein unerfahrener Gaumen?",
              "en": "Obatzda was stronger than expected. Was that the kitchen’s intention or my inexperienced palate?"
            },
            {
              "who": "Münchner",
              "de": "Absicht. Camembert und Gewürz sollen zupfen. Zum zweiten Mal milder bestellen oder mit Brezn teilen.",
              "en": "Intention. Camembert and spice are meant to tug. Order milder the second time or share with a pretzel."
            },
            {
              "who": "Tourist",
              "de": "Frauenkirche innen versus Alter Peter steigen – was nimmt man mit?",
              "en": "Frauenkirche inside versus climbing Alter Peter – what do you take away?"
            },
            {
              "who": "Münchner",
              "de": "Frauenkirche: Raum und Stille. Alter Peter: Stadtplan von oben. Beides ist München; keines ersetzt das andere.",
              "en": "Frauenkirche: space and quiet. Alter Peter: city map from above. Both are Munich; neither replaces the other."
            },
            {
              "who": "Tourist",
              "de": "Ich will nicht nur Festzeltassoziationen nach Hause tragen.",
              "en": "I do not want to take only festival-tent associations home."
            },
            {
              "who": "Münchner",
              "de": "Dann notieren Sie Märkte, Parks und ein Mittagessen ohne Maß. Das Festzelt findet Sie schon von allein, wenn es Zeit ist.",
              "en": "Then note markets, parks and a lunch without a stein. The festival tent will find you on its own when it is time."
            }
          ],
          "vocab": [
            {
              "de": "atmen",
              "en": "to breathe"
            },
            {
              "de": "die Hauptwiese",
              "en": "main meadow"
            },
            {
              "de": "der Gaumen",
              "en": "palate"
            },
            {
              "de": "zupfen",
              "en": "to tug / pluck"
            },
            {
              "de": "ersetzen",
              "en": "to replace"
            }
          ]
        }
      }
    },
    "cologne": {
      "name": "Köln",
      "nameEn": "Cologne",
      "state": "DE-NW",
      "tagline": "Cathedral city on the Rhine, famous for its carnival and Kölsch beer.",
      "taglineDe": "Domstadt am Rhein, berühmt für Karneval und Kölsch.",
      "streetView": {
        "img": "images/streets/cologne.jpg",
        "title": "Kölner Dom an der Domplatte",
        "titleEn": "Cologne Cathedral at Domplatte",
        "briefing": "From the Domplatte the twin Gothic spires of Cologne Cathedral rise clearly above you. The dark stone west façade fills the sky; the plaza sits at the cathedral’s feet.",
        "briefingDe": "Auf der Domplatte sehen Sie den Kölner Dom mit seinen zwei Türmen klar vor sich."
      },
      "sights": [
        {
          "name": "Kölner Dom",
          "en": "Cologne Cathedral",
          "img": "images/sights/koelner-dom.jpg",
          "note": "Gothic cathedral and UNESCO World Heritage site.",
          "noteDe": "Gotischer Dom und UNESCO-Welterbe."
        },
        {
          "name": "Hohenzollernbrücke",
          "en": "Hohenzollern Bridge",
          "img": "images/sights/hohenzollernbruecke.jpg",
          "note": "Railway bridge covered with thousands of love padlocks.",
          "noteDe": "Eisenbahnbrücke, behängt mit Tausenden Liebesschlössern."
        },
        {
          "name": "Altstadt",
          "en": "Old Town",
          "img": "images/sights/altstadt-cologne.jpg",
          "note": "Old town with brewhouses (Brauhäuser) serving Kölsch.",
          "noteDe": "Altstadt mit Brauhäusern, die Kölsch ausschenken."
        },
        {
          "name": "Schokoladenmuseum",
          "en": "Chocolate Museum",
          "img": "images/sights/schokoladenmuseum.jpg",
          "note": "Chocolate museum on the Rhine with a chocolate fountain.",
          "noteDe": "Schokoladenmuseum am Rhein mit einem Schokoladenbrunnen."
        }
      ],
      "food": [
        {
          "name": "Halve Hahn",
          "en": "rye roll with Gouda",
          "img": "images/food/halve-hahn.jpg",
          "note": "Rye roll with aged Gouda, pickles and onion.",
          "noteDe": "Roggenbrötchen mit altem Gouda, Gurken und Zwiebel."
        },
        {
          "name": "Himmel un Ääd",
          "en": "“heaven and earth”",
          "img": "images/food/himmel-un-aeaed.jpg",
          "note": "Mashed potatoes with apple sauce, often with black pudding.",
          "noteDe": "Kartoffelpüree mit Apfelmus, oft mit Blutwurst."
        },
        {
          "name": "Kölsch",
          "en": "Kölsch beer",
          "img": "images/food/koelsch.jpg",
          "note": "Cologne’s pale beer, served in small 0.2 l glasses (Stange).",
          "noteDe": "Kölns helles Bier, serviert in kleinen 0,2-l-Gläsern (Stange)."
        },
        {
          "name": "Kölsche Kaviar",
          "en": "“Cologne caviar”",
          "img": "images/food/koelsche-kaviar.jpg",
          "note": "Black pudding (blood sausage) – the humorous Cologne nickname.",
          "noteDe": "Blutwurst – der humorvolle Kölner Spitzname."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Im Brauhaus in Köln",
          "titleEn": "In a brewhouse in Cologne",
          "lines": [
            {
              "who": "Köbes",
              "de": "Hallo! Was darf ich bringen?",
              "en": "Hello! What can I bring?"
            },
            {
              "who": "Gast",
              "de": "Ein Kölsch, bitte. Und einen Halve Hahn.",
              "en": "A Kölsch, please. And a Halve Hahn."
            },
            {
              "who": "Köbes",
              "de": "Gern. Noch ein Kölsch?",
              "en": "Sure. Another Kölsch?"
            },
            {
              "who": "Gast",
              "de": "Nein, danke. Ich möchte zahlen.",
              "en": "No, thanks. I’d like to pay."
            },
            {
              "who": "Köbes",
              "de": "Gern. Hier ist die Rechnung.",
              "en": "Sure. Here is the bill."
            },
            {
              "who": "Gast",
              "de": "Danke schön! Tschüss!",
              "en": "Thank you! Bye!"
            }
          ],
          "vocab": [
            {
              "de": "der Köbes",
              "en": "waiter in a Cologne brewhouse"
            },
            {
              "de": "das Brauhaus",
              "en": "brewery pub"
            },
            {
              "de": "die Stange",
              "en": "small Kölsch glass"
            },
            {
              "de": "Ich möchte zahlen.",
              "en": "I’d like to pay."
            },
            {
              "de": "die Rechnung",
              "en": "the bill"
            },
            {
              "de": "noch ein …",
              "en": "another …"
            }
          ]
        },
        "A2": {
          "title": "Im Brauhaus bestellen",
          "titleEn": "Ordering in a Cologne brewery pub",
          "lines": [
            {
              "who": "Gast",
              "de": "Einen schönen guten Tag! Ein Kölsch bitte.",
              "en": "Good day! One Kölsch please."
            },
            {
              "who": "Köbes",
              "de": "Kommt sofort. Möchten Sie etwas essen dazu?",
              "en": "Coming right away. Would you like something to eat with it?"
            },
            {
              "who": "Gast",
              "de": "Was ist kölsche Kaviar genau?",
              "en": "What exactly is kölsche Kaviar?"
            },
            {
              "who": "Köbes",
              "de": "Blutwurst mit Zwiebeln auf Röggelchen – klingt edel, ist bodenständig.",
              "en": "Blood sausage with onions on a rye roll – sounds fancy, is down-to-earth."
            },
            {
              "who": "Gast",
              "de": "Dann das, bitte. Und noch ein Kölsch, wenn das Glas leer ist?",
              "en": "Then that, please. And another Kölsch when the glass is empty?"
            },
            {
              "who": "Köbes",
              "de": "Machen wir. Bei uns kommt das von allein, bis Sie den Deckel aufs Glas legen.",
              "en": "Will do. Here it comes by itself until you put the coaster on the glass."
            },
            {
              "who": "Gast",
              "de": "Gut zu wissen, danke!",
              "en": "Good to know, thanks!"
            }
          ],
          "vocab": [
            {
              "de": "das Kölsch",
              "en": "Cologne beer"
            },
            {
              "de": "kölsche Kaviar",
              "en": "blood sausage on rye roll"
            },
            {
              "de": "das Röggelchen",
              "en": "rye roll"
            },
            {
              "de": "der Deckel",
              "en": "coaster"
            },
            {
              "de": "von allein",
              "en": "by itself"
            }
          ]
        },
        "B1": {
          "title": "Dom und Brauhaus am selben Tag",
          "titleEn": "Cathedral and brewery pub on the same day",
          "lines": [
            {
              "who": "Gast",
              "de": "Wir waren gerade am Dom. Kann man danach ruhig noch essen, oder ist das zu viel?",
              "en": "We were just at the cathedral. Can we still eat afterwards at ease, or is that too much?"
            },
            {
              "who": "Köbes",
              "de": "Ruhig essen. Der Dom bleibt stehen – und hungrig wandert es sich schlecht.",
              "en": "Eat at ease. The cathedral will still be there – and it is hard to walk hungry."
            },
            {
              "who": "Gast",
              "de": "Wie weit ist es zur Hohenzollernbrücke zu Fuß?",
              "en": "How far is it to the Hohenzollern Bridge on foot?"
            },
            {
              "who": "Köbes",
              "de": "Zehn Minuten. Viele hängen ein Liebesschloss an und gehen dann weiter den Rhein entlang.",
              "en": "Ten minutes. Many attach a love lock and then continue along the Rhine."
            },
            {
              "who": "Gast",
              "de": "Essen Sie selbst eher Himmel un Ääd oder Halve Hahn?",
              "en": "Do you yourself eat Himmel un Ääd or Halve Hahn more often?"
            },
            {
              "who": "Köbes",
              "de": "Mittag oft Halve Hahn – schnell. Himmel un Ääd eher, wenn man Zeit hat.",
              "en": "At lunch often Halve Hahn – quick. Himmel un Ääd more when you have time."
            },
            {
              "who": "Gast",
              "de": "Dann Halve Hahn für mich und später die Brücke.",
              "en": "Then Halve Hahn for me and later the bridge."
            },
            {
              "who": "Köbes",
              "de": "Gute Reihenfolge für Köln.",
              "en": "A good order for Cologne."
            }
          ],
          "vocab": [
            {
              "de": "ruhig",
              "en": "at ease / calmly"
            },
            {
              "de": "zu Fuß",
              "en": "on foot"
            },
            {
              "de": "das Liebesschloss",
              "en": "love lock"
            },
            {
              "de": "Himmel un Ääd",
              "en": "black pudding with mashed potato and apple"
            },
            {
              "de": "Halve Hahn",
              "en": "cheese roll (Cologne)"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Domplatte und Tresen",
          "titleEn": "Between cathedral square and the bar",
          "lines": [
            {
              "who": "Gast",
              "de": "Vor dem Dom ist es voll. Gibt es einen Moment am Tag, in dem die Platte atmet?",
              "en": "In front of the cathedral it is crowded. Is there a moment in the day when the square breathes?"
            },
            {
              "who": "Köbes",
              "de": "Früh am Morgen oder spät abends. Mittags gehört sie den Reisegruppen.",
              "en": "Early morning or late evening. At midday it belongs to the tour groups."
            },
            {
              "who": "Gast",
              "de": "Sollte man den Dominnenraum noch besuchen, wenn man die Türme schon von außen kennt?",
              "en": "Should one still visit the cathedral interior if one already knows the towers from outside?"
            },
            {
              "who": "Köbes",
              "de": "Ja. Außen ist Postkarte, innen wird der Stein ernst.",
              "en": "Yes. Outside is postcard; inside the stone turns serious."
            },
            {
              "who": "Gast",
              "de": "Angenommen, wir wollen kein typisches „Touristen-Kölsch“-Foto – wo sitzt man unauffälliger?",
              "en": "Suppose we do not want a typical tourist-Kölsch photo – where does one sit more inconspicuously?"
            },
            {
              "who": "Köbes",
              "de": "Nicht in der ersten Reihe zur Domplatte. Ein paar Gassen weiter wird das Brauhaus lokaler.",
              "en": "Not in the front row facing the square. A few alleys further the brewery pub gets more local."
            },
            {
              "who": "Gast",
              "de": "Ist kölsche Kaviar wirklich Alltagsessen oder eher Gesprächsstoff für Gäste?",
              "en": "Is kölsche Kaviar really everyday food or more a talking point for guests?"
            },
            {
              "who": "Köbes",
              "de": "Beides. Kölner bestellen ihn ohne Ironie – Gäste oft mit Fragezeichen in den Augen.",
              "en": "Both. Cologne people order it without irony – guests often with a question mark in their eyes."
            },
            {
              "who": "Gast",
              "de": "Dann bestelle ich ohne Fragezeichen.",
              "en": "Then I will order without a question mark."
            }
          ],
          "vocab": [
            {
              "de": "die Domplatte",
              "en": "cathedral square"
            },
            {
              "de": "unauffällig",
              "en": "inconspicuous"
            },
            {
              "de": "die Gasse",
              "en": "alley"
            },
            {
              "de": "die Ironie",
              "en": "irony"
            },
            {
              "de": "der Gesprächsstoff",
              "en": "talking point"
            }
          ]
        },
        "C1": {
          "title": "Kölsch bestellen und Domturm-Zeiten",
          "titleEn": "Ordering Kölsch and cathedral tower times",
          "lines": [
            {
              "who": "Gast",
              "de": "Ein Kölsch bitte – und sagen Sie mir, wann der Domturm heute schließt. Wir wollen noch hoch.",
              "en": "One Kölsch please – and tell me when the cathedral tower closes today. We still want to go up."
            },
            {
              "who": "Köbes",
              "de": "Turm oft bis zum frühen Abend, aber letzte Einlässe früher. Prüfen Sie an der Kasse, sonst stehen Sie mit leeren Beinen da.",
              "en": "Tower often until early evening, but last admissions earlier. Check at the desk, otherwise you will stand there with tired legs and nothing."
            },
            {
              "who": "Gast",
              "de": "Kommt das nächste Kölsch von allein, oder muss ich winken?",
              "en": "Does the next Kölsch come on its own, or do I have to wave?"
            },
            {
              "who": "Köbes",
              "de": "Bei uns kommt die nächste Stange, bis Sie den Deckel aufs Glas legen. Winken brauchen Sie eher zum Zahlen.",
              "en": "Here the next small glass comes until you put the coaster on the glass. Waving is more for paying."
            },
            {
              "who": "Gast",
              "de": "Halve Hahn – das ist doch kein Hahn, oder?",
              "en": "Halve Hahn – that is not actually a rooster, is it?"
            },
            {
              "who": "Köbes",
              "de": "Nein, Roggenbrötchen mit Käse. Enttäuschung gehört zur Einführung.",
              "en": "No, rye roll with cheese. Disappointment is part of the introduction."
            },
            {
              "who": "Gast",
              "de": "Schokoladenmuseum mit Kind vor oder nach dem Dom?",
              "en": "Chocolate Museum with a child before or after the cathedral?"
            },
            {
              "who": "Köbes",
              "de": "Nach dem Turm. Zucker und Treppen in falscher Reihenfolge enden in Protest.",
              "en": "After the tower. Sugar and stairs in the wrong order end in protest."
            }
          ],
          "vocab": [
            {
              "de": "der Einlass",
              "en": "admission"
            },
            {
              "de": "die Stange",
              "en": "Kölsch glass"
            },
            {
              "de": "der Deckel",
              "en": "coaster (lit. lid)"
            },
            {
              "de": "die Enttäuschung",
              "en": "disappointment"
            },
            {
              "de": "der Protest",
              "en": "protest"
            }
          ]
        },
        "C2": {
          "title": "Köln zwischen Treppen und Deckel",
          "titleEn": "Cologne between stairs and coaster",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Der Dom erdrückt fast die Altstadt. Wie leben Kölner mit so viel Stein vor der Nase?",
              "en": "The cathedral almost crushes the old town. How do people from Cologne live with so much stone in front of their noses?"
            },
            {
              "who": "Köbes",
              "de": "Wir nutzen ihn als Treffpunkt und Beschwerdegrund zugleich. Ohne Dom wären wir auch Köln, aber anders laut.",
              "en": "We use it as a meeting point and a reason to complain at once. Without the cathedral we would still be Cologne, but loud differently."
            },
            {
              "who": "Besucherin",
              "de": "Himmel un Ääd – klingt poetisch, ist aber Blutwurst und Kartoffeln. Stört Sie die Romantik der Speisekarte?",
              "en": "Himmel un Ääd – sounds poetic, but is blood sausage and potatoes. Does the romance of the menu bother you?"
            },
            {
              "who": "Köbes",
              "de": "Nein. Namen dürfen schmeicheln, solange der Teller ehrlich bleibt.",
              "en": "No. Names may flatter as long as the plate stays honest."
            },
            {
              "who": "Besucherin",
              "de": "Hohenzollernbrücke mit Schlössern – süß oder zugemüllt?",
              "en": "Hohenzollern Bridge with padlocks – sweet or littered?"
            },
            {
              "who": "Köbes",
              "de": "Beides. Für Paare Ritual, für die Brücke Gewicht. Gehen Sie trotzdem rüber – der Blick zurück auf den Dom lohnt.",
              "en": "Both. For couples a ritual, for the bridge weight. Still walk across – the view back to the cathedral is worth it."
            },
            {
              "who": "Besucherin",
              "de": "Ich lege den Deckel jetzt aufs Glas. Reicht das als Verabschiedung?",
              "en": "I am putting the coaster on the glass now. Is that enough as a goodbye?"
            },
            {
              "who": "Köbes",
              "de": "Als Bestellstopp ja. Als Verabschiedung sagen Sie trotzdem tschüss – wir sind nicht nur Service.",
              "en": "As a stop to ordering yes. As a goodbye you still say bye – we are not only service."
            }
          ],
          "vocab": [
            {
              "de": "erdrücken",
              "en": "to crush"
            },
            {
              "de": "der Beschwerdegrund",
              "en": "reason to complain"
            },
            {
              "de": "schmeicheln",
              "en": "to flatter"
            },
            {
              "de": "das Vorhängeschloss",
              "en": "padlock"
            },
            {
              "de": "die Verabschiedung",
              "en": "goodbye"
            }
          ]
        }
      }
    },
    "frankfurt": {
      "name": "Frankfurt am Main",
      "nameEn": "Frankfurt",
      "state": "DE-HE",
      "tagline": "Germany’s financial centre on the Main, with a famous skyline and old town.",
      "taglineDe": "Deutschlands Finanzzentrum am Main, mit berühmter Skyline und Altstadt.",
      "streetView": {
        "img": "images/streets/frankfurt.jpg",
        "title": "Römerberg",
        "titleEn": "Römerberg Square",
        "briefing": "Half-timbered houses of the Ostzeile face Römerberg around the old city-hall square. The open plaza and reconstructed façades give Frankfurt’s historic centre its stage-set look.",
        "briefingDe": "Am Römerberg sehen Sie Fachwerkhäuser und den offenen Platz vor dem Römer."
      },
      "sights": [
        {
          "name": "Römerberg & Römer",
          "en": "Römerberg square & city hall",
          "img": "images/sights/roemerberg-and-roemer.jpg",
          "note": "Historic square with half-timbered houses and the city hall.",
          "noteDe": "Historischer Platz mit Fachwerkhäusern und dem Rathaus."
        },
        {
          "name": "Kaiserdom St. Bartholomäus",
          "en": "Frankfurt Cathedral",
          "img": "images/sights/kaiserdom-st-bartholomaeus.jpg",
          "note": "Gothic church where Holy Roman emperors were elected and crowned.",
          "noteDe": "Gotische Kirche, in der Kaiser des Heiligen Römischen Reiches gewählt und gekrönt wurden."
        },
        {
          "name": "Main Tower",
          "en": "Main Tower",
          "img": "images/sights/main-tower.jpg",
          "note": "Skyscraper with a public viewing platform over the skyline.",
          "noteDe": "Wolkenkratzer mit öffentlicher Aussichtsplattform über der Skyline."
        },
        {
          "name": "Museumsufer",
          "en": "Museum Embankment",
          "img": "images/sights/museumsufer.jpg",
          "note": "Row of museums along both banks of the Main.",
          "noteDe": "Reihe von Museen an beiden Ufern des Mains."
        }
      ],
      "food": [
        {
          "name": "Frankfurter Grüne Soße",
          "en": "Frankfurt green sauce",
          "img": "images/food/frankfurter-gruene-sosse.jpg",
          "note": "Cold sauce of seven herbs with eggs and potatoes.",
          "noteDe": "Kalte Soße aus sieben Kräutern mit Eiern und Kartoffeln."
        },
        {
          "name": "Frankfurter Würstchen",
          "en": "Frankfurter sausage",
          "img": "images/food/frankfurter-wuerstchen.jpg",
          "note": "Thin smoked pork sausage, protected as a regional speciality.",
          "noteDe": "Dünne, geräucherte Schweinswurst, als regionale Spezialität geschützt."
        },
        {
          "name": "Handkäs mit Musik",
          "en": "sour-milk cheese with onions",
          "img": "images/food/handkaes-mit-musik.jpg",
          "note": "Cheese marinated with onions, vinegar and caraway.",
          "noteDe": "Käse, mariniert mit Zwiebeln, Essig und Kümmel."
        },
        {
          "name": "Apfelwein",
          "en": "apple wine",
          "img": "images/food/apfelwein.jpg",
          "note": "Frankfurt’s cider, served in Sachsenhausen taverns.",
          "noteDe": "Frankfurts Apfelwein, in Sachsenhäuser Wirtschaften serviert."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Auf dem Römerberg",
          "titleEn": "On the Römerberg square",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung, wo ist der Dom?",
              "en": "Excuse me, where is the cathedral?"
            },
            {
              "who": "Passant",
              "de": "Der Dom ist gleich hier um die Ecke.",
              "en": "The cathedral is just around the corner."
            },
            {
              "who": "Touristin",
              "de": "Danke! Und wo kann man die Skyline sehen?",
              "en": "Thanks! And where can one see the skyline?"
            },
            {
              "who": "Passant",
              "de": "Vom Eisernen Steg, der Brücke über den Main.",
              "en": "From the Eiserner Steg, the bridge over the Main."
            },
            {
              "who": "Touristin",
              "de": "Super, vielen Dank für den Tipp!",
              "en": "Great, thanks a lot for the tip!"
            }
          ],
          "vocab": [
            {
              "de": "um die Ecke",
              "en": "around the corner"
            },
            {
              "de": "die Brücke",
              "en": "bridge"
            },
            {
              "de": "der Fluss",
              "en": "river"
            },
            {
              "de": "die Skyline",
              "en": "skyline"
            },
            {
              "de": "der Tipp",
              "en": "tip (advice)"
            },
            {
              "de": "gleich hier",
              "en": "right here"
            }
          ]
        },
        "A2": {
          "title": "Auf dem Römerberg nach dem Weg",
          "titleEn": "Asking the way on the Römerberg",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung, ist das der Römer dort mit den Treppen?",
              "en": "Excuse me, is that the Römer over there with the steps?"
            },
            {
              "who": "Passant",
              "de": "Ja, genau, das Rathaus. Die Fassade ist berühmt.",
              "en": "Yes, exactly, the city hall. The façade is famous."
            },
            {
              "who": "Touristin",
              "de": "Und wo ist die Alte Oper von hier?",
              "en": "And where is the Alte Oper from here?"
            },
            {
              "who": "Passant",
              "de": "Richtung Hauptwache, dann weiter. Etwa fünfzehn Minuten zu Fuß.",
              "en": "Toward Hauptwache, then on. About fifteen minutes on foot."
            },
            {
              "who": "Touristin",
              "de": "Kann man hier auch Apfelwein trinken?",
              "en": "Can one also drink apple wine here?"
            },
            {
              "who": "Passant",
              "de": "Ja, in Sachsenhausen über die Brücke – dort ist Apfelwein typisch.",
              "en": "Yes, in Sachsenhausen across the bridge – apple wine is typical there."
            },
            {
              "who": "Touristin",
              "de": "Vielen Dank!",
              "en": "Thank you very much!"
            }
          ],
          "vocab": [
            {
              "de": "das Rathaus",
              "en": "city hall"
            },
            {
              "de": "die Fassade",
              "en": "façade"
            },
            {
              "de": "zu Fuß",
              "en": "on foot"
            },
            {
              "de": "der Apfelwein",
              "en": "apple wine"
            },
            {
              "de": "über die Brücke",
              "en": "across the bridge"
            }
          ]
        },
        "B1": {
          "title": "Skyline, Römer und Ebbelwoi",
          "titleEn": "Skyline, Römer and apple wine",
          "lines": [
            {
              "who": "Touristin",
              "de": "Wir haben den Römerberg gesehen. Lohnt sich danach noch der Main Tower?",
              "en": "We have seen the Römerberg. Is the Main Tower still worth it afterwards?"
            },
            {
              "who": "Passant",
              "de": "Wenn Sie Skyline mögen, ja. Oben ist die Aussicht klarer als vom Boden.",
              "en": "If you like the skyline, yes. Up top the view is clearer than from the ground."
            },
            {
              "who": "Touristin",
              "de": "Ist die Eintrittskarte teuer?",
              "en": "Is the admission ticket expensive?"
            },
            {
              "who": "Passant",
              "de": "Nicht billig, aber für den Überblick okay. Alternativ kostenlos über eine Brücke auf den Main schauen.",
              "en": "Not cheap, but okay for the overview. Alternatively look at the Main from a bridge for free."
            },
            {
              "who": "Touristin",
              "de": "Am Abend möchten wir Apfelwein. Sachsenhausen oder Innenstadt?",
              "en": "In the evening we want apple wine. Sachsenhausen or city centre?"
            },
            {
              "who": "Passant",
              "de": "Sachsenhausen. In der Innenstadt ist es touristischer.",
              "en": "Sachsenhausen. In the centre it is more touristy."
            },
            {
              "who": "Touristin",
              "de": "Passt. Dann Tower jetzt und Ebbelwoi später.",
              "en": "Fine. Then Tower now and apple wine later."
            },
            {
              "who": "Passant",
              "de": "Gute Mischung aus Frankfurt.",
              "en": "A good mix of Frankfurt."
            }
          ],
          "vocab": [
            {
              "de": "die Aussicht",
              "en": "the view"
            },
            {
              "de": "der Überblick",
              "en": "overview"
            },
            {
              "de": "touristischer",
              "en": "more touristy"
            },
            {
              "de": "die Mischung",
              "en": "mix"
            },
            {
              "de": "Ebbelwoi",
              "en": "apple wine (Hessian)"
            }
          ]
        },
        "B2": {
          "title": "Fachwerk vor den Türmen",
          "titleEn": "Half-timbering in front of the towers",
          "lines": [
            {
              "who": "Touristin",
              "de": "Der Kontrast zwischen Römerberg und Hochhäusern ist heftig. Wirkt das auf Sie unecht?",
              "en": "The contrast between Römerberg and high-rises is intense. Does it feel fake to you?"
            },
            {
              "who": "Passant",
              "de": "Am Anfang ja. Mit der Zeit wird er zur Identität: Bankstadt und Apfelwein in einer Blickachse.",
              "en": "At first yes. Over time it becomes identity: banking city and apple wine in one line of sight."
            },
            {
              "who": "Touristin",
              "de": "Sollten wir den Kaiserdom noch innen ansehen, oder reicht die Außenansicht?",
              "en": "Should we still see the imperial cathedral inside, or is the exterior enough?"
            },
            {
              "who": "Passant",
              "de": "Innen lohnt kurz – ruhiger als der Römerberg, und man versteht die Altstadt besser.",
              "en": "Inside is briefly worth it – quieter than the Römerberg, and you understand the old town better."
            },
            {
              "who": "Touristin",
              "de": "Angenommen, wir haben nur zwei Stunden: Dom, Römer, Main – in welcher Reihenfolge?",
              "en": "Suppose we only have two hours: cathedral, Römer, Main – in which order?"
            },
            {
              "who": "Passant",
              "de": "Römerberg zuerst, Dom daneben, dann zum Main. Der Tower braucht extra Zeit.",
              "en": "Römerberg first, cathedral next to it, then to the Main. The Tower needs extra time."
            },
            {
              "who": "Touristin",
              "de": "Zum Essen eher Handkäs oder etwas Schnelles am Fluss?",
              "en": "To eat: rather Handkäs or something quick by the river?"
            },
            {
              "who": "Passant",
              "de": "Handkäs in Sachsenhausen, wenn Sie mutig sind. Am Fluss eher Imbiss.",
              "en": "Handkäs in Sachsenhausen if you are brave. By the river rather a snack."
            },
            {
              "who": "Touristin",
              "de": "Mutig sind wir – danke!",
              "en": "We are brave – thanks!"
            }
          ],
          "vocab": [
            {
              "de": "heftig",
              "en": "intense"
            },
            {
              "de": "die Identität",
              "en": "identity"
            },
            {
              "de": "die Blickachse",
              "en": "line of sight"
            },
            {
              "de": "mutig",
              "en": "brave"
            },
            {
              "de": "der Handkäs",
              "en": "hand cheese"
            }
          ]
        },
        "C1": {
          "title": "Grüne Soße mittags und Main-Tower-Streit",
          "titleEn": "Green sauce at lunch and Main Tower argument",
          "lines": [
            {
              "who": "Gast",
              "de": "Grüne Soße mit Eiern bitte. Mein Kollege will danach unbedingt auf den Main Tower – ich eher ans Museumsufer.",
              "en": "Green sauce with eggs please. My colleague afterwards absolutely wants the Main Tower – I prefer the Museum Embankment."
            },
            {
              "who": "Kellnerin",
              "de": "Bei klarem Wetter Tower kurz, dann Museen. Bei Dunst lohnt der Turm wenig – dann direkt an den Main.",
              "en": "In clear weather tower briefly, then museums. In haze the tower is hardly worth it – then straight to the Main."
            },
            {
              "who": "Gast",
              "de": "Handkäs steht auf der Karte. Riecht der so streng wie alle sagen?",
              "en": "Hand cheese is on the menu. Does it smell as strong as everyone says?"
            },
            {
              "who": "Kellnerin",
              "de": "Ja. Teilen Sie eine Portion. Apfelwein dazu mildert, löscht aber den Charakter nicht.",
              "en": "Yes. Share a portion. Apple wine with it softens it, but does not erase the character."
            },
            {
              "who": "Gast",
              "de": "Römerberg ist voll. Gibt es eine ruhigere Seite der Altstadt?",
              "en": "Römerberg is full. Is there a quieter side of the old town?"
            },
            {
              "who": "Kellnerin",
              "de": "Richtung Dom und Gassen dahinter. Und Sachsenhausen für Apfelwein am Abend, nicht mittags im Stress.",
              "en": "Toward the cathedral and lanes behind. And Sachsenhausen for apple wine in the evening, not at midday under stress."
            },
            {
              "who": "Gast",
              "de": "Also: Soße jetzt, Dom kurz, Tower nur bei Sicht, Museen danach.",
              "en": "So: sauce now, cathedral briefly, tower only if visibility is good, museums afterwards."
            },
            {
              "who": "Kellnerin",
              "de": "Genau. Und den Apfelwein nicht auf nüchternen Magen in Mengen.",
              "en": "Exactly. And do not drink the apple wine in quantity on an empty stomach."
            }
          ],
          "vocab": [
            {
              "de": "der Dunst",
              "en": "haze"
            },
            {
              "de": "mildern",
              "en": "to soften"
            },
            {
              "de": "löschen",
              "en": "to erase / extinguish"
            },
            {
              "de": "die Sicht",
              "en": "visibility"
            },
            {
              "de": "nüchtern",
              "en": "on an empty stomach"
            }
          ]
        },
        "C2": {
          "title": "Frankfurt zwischen Skyline und Schoppen",
          "titleEn": "Frankfurt between skyline and apple-wine glass",
          "lines": [
            {
              "who": "Besucher",
              "de": "Die Skyline suggeriert New York Light. Wo beginnt für Sie das hessische Frankfurt?",
              "en": "The skyline suggests New York light. Where does Hessian Frankfurt begin for you?"
            },
            {
              "who": "Kellner",
              "de": "Spätestens beim Schoppen in Sachsenhausen und bei Grüner Soße, die nach Kräutern schmeckt, nicht nach Trend.",
              "en": "At the latest with a glass of apple wine in Sachsenhausen and with green sauce that tastes of herbs, not of trend."
            },
            {
              "who": "Besucher",
              "de": "Museumsufer – an einem Nachmittag machbar oder nur katalogartig?",
              "en": "Museum Embankment – doable in one afternoon or only catalogue-like?"
            },
            {
              "who": "Kellner",
              "de": "Ein Museum in Ruhe schlägt drei im Galopp. Wählen Sie nach Interesse, nicht nach Vollständigkeit.",
              "en": "One museum at leisure beats three at a gallop. Choose by interest, not by completeness."
            },
            {
              "who": "Besucher",
              "de": "Ich arbeite mit Banken und will privat nicht wieder in denselben Türmen landen.",
              "en": "I work with banks and privately do not want to end up in the same towers again."
            },
            {
              "who": "Kellner",
              "de": "Dann Mainufer ohne Panorama-Zwang und ein Gericht, das Sie nicht in der Kantine bekommen.",
              "en": "Then Main embankment without panorama pressure and a dish you do not get in the canteen."
            },
            {
              "who": "Besucher",
              "de": "Grüne Soße ist genau so ein Gericht.",
              "en": "Green sauce is exactly such a dish."
            },
            {
              "who": "Kellner",
              "de": "Dann sind Sie schon mittendrin – auch wenn draußen noch Hochhäuser stehen.",
              "en": "Then you are already in the middle of it – even if high-rises are still standing outside."
            }
          ],
          "vocab": [
            {
              "de": "suggerieren",
              "en": "to suggest"
            },
            {
              "de": "der Schoppen",
              "en": "glass of apple wine"
            },
            {
              "de": "katalogartig",
              "en": "catalogue-like"
            },
            {
              "de": "der Zwang",
              "en": "pressure / compulsion"
            },
            {
              "de": "mittendrin",
              "en": "in the middle of it"
            }
          ]
        }
      }
    },
    "dresden": {
      "name": "Dresden",
      "nameEn": "Dresden",
      "state": "DE-SN",
      "tagline": "Saxony’s capital on the Elbe, called “Florence on the Elbe” for its baroque buildings.",
      "taglineDe": "Hauptstadt von Sachsen an der Elbe, wegen ihrer Barockbauten „Florenz an der Elbe“ genannt.",
      "streetView": {
        "img": "images/streets/dresden.jpg",
        "title": "Straße zur Frauenkirche",
        "titleEn": "Street toward the Frauenkirche",
        "briefing": "From a Dresden old-town street the stone dome of the Frauenkirche rises above the rebuilt façades. Tram wires cross overhead; cafés and shops line the way toward Neumarkt.",
        "briefingDe": "In der Dresdner Altstadt sehen Sie die Kuppel der Frauenkirche über den Häusern."
      },
      "sights": [
        {
          "name": "Frauenkirche",
          "en": "Frauenkirche",
          "img": "images/sights/frauenkirche-dresden.jpg",
          "note": "Baroque church rebuilt after 1945 and reopened in 2005.",
          "noteDe": "Barocke Kirche, nach 1945 wiederaufgebaut und 2005 wiedereröffnet."
        },
        {
          "name": "Zwinger",
          "en": "Zwinger",
          "img": "images/sights/zwinger.jpg",
          "note": "Baroque palace with the Old Masters Picture Gallery.",
          "noteDe": "Barockes Schloss mit der Gemäldegalerie Alte Meister."
        },
        {
          "name": "Semperoper",
          "en": "Semper Opera",
          "img": "images/sights/semperoper.jpg",
          "note": "Historic opera house on Theaterplatz.",
          "noteDe": "Historisches Opernhaus am Theaterplatz."
        },
        {
          "name": "Brühlsche Terrasse",
          "en": "Brühl’s Terrace",
          "img": "images/sights/bruehlsche-terrasse.jpg",
          "note": "Riverside promenade known as the “Balcony of Europe”.",
          "noteDe": "Uferpromenade, bekannt als „Balkon Europas“."
        },
        {
          "name": "Fürstenzug",
          "en": "Procession of Princes",
          "img": "images/sights/fuerstenzug.jpg",
          "note": "Longest porcelain picture in the world, made of Meissen tiles.",
          "noteDe": "Längstes Porzellanbild der Welt, aus Meissener Fliesen."
        }
      ],
      "food": [
        {
          "name": "Dresdner Stollen",
          "en": "Dresden Stollen",
          "img": "images/food/dresdner-stollen.jpg",
          "note": "Christmas fruit bread, celebrated at the Striezelmarkt.",
          "noteDe": "Weihnachtliches Früchtebrot, gefeiert auf dem Striezelmarkt."
        },
        {
          "name": "Eierschecke",
          "en": "egg-custard sheet cake",
          "img": "images/food/eierschecke.jpg",
          "note": "Layered cake with quark and custard.",
          "noteDe": "Schichtkuchen mit Quark und Eiercreme."
        },
        {
          "name": "Quarkkäulchen",
          "en": "quark potato pancakes",
          "img": "images/food/quarkkaeulchen.jpg",
          "note": "Fried potato-quark patties.",
          "noteDe": "Gebratene Kartoffel-Quark-Küchlein."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Vor der Frauenkirche",
          "titleEn": "In front of the Frauenkirche",
          "lines": [
            {
              "who": "Tourist",
              "de": "Guten Tag! Wann ist die Frauenkirche offen?",
              "en": "Hello! When is the Frauenkirche open?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Von zehn bis achtzehn Uhr. Heute Abend ist ein Konzert.",
              "en": "From ten to six p.m. There is a concert tonight."
            },
            {
              "who": "Tourist",
              "de": "Kann man auf die Kuppel gehen?",
              "en": "Can one go up to the dome?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Ja, der Eingang zur Kuppel ist links.",
              "en": "Yes, the entrance to the dome is on the left."
            },
            {
              "who": "Tourist",
              "de": "Vielen Dank!",
              "en": "Thank you very much!"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Bitte schön! Einen schönen Aufenthalt!",
              "en": "You’re welcome! Enjoy your stay!"
            }
          ],
          "vocab": [
            {
              "de": "offen",
              "en": "open"
            },
            {
              "de": "geschlossen",
              "en": "closed"
            },
            {
              "de": "das Konzert",
              "en": "concert"
            },
            {
              "de": "heute Abend",
              "en": "this evening"
            },
            {
              "de": "die Kuppel",
              "en": "dome"
            },
            {
              "de": "Einen schönen Aufenthalt!",
              "en": "Enjoy your stay!"
            }
          ]
        },
        "A2": {
          "title": "Vor der Frauenkirche",
          "titleEn": "In front of the Frauenkirche",
          "lines": [
            {
              "who": "Tourist",
              "de": "Entschuldigung, ist der Eintritt in die Frauenkirche kostenlos?",
              "en": "Excuse me, is entry to the Frauenkirche free?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Ja, der Gottesdienstraum ist frei. Für die Kuppel zahlen Sie extra.",
              "en": "Yes, the worship space is free. For the dome you pay extra."
            },
            {
              "who": "Tourist",
              "de": "Kann man heute noch auf die Kuppel?",
              "en": "Can one still go up to the dome today?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Bis zum frühen Abend, wenn das Wetter mitspielt. Karten innen.",
              "en": "Until early evening if the weather cooperates. Tickets inside."
            },
            {
              "who": "Tourist",
              "de": "Und Stollen gibt es hier in der Nähe?",
              "en": "And is there Stollen nearby?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "In der Altstadt an mehreren Bäckereien – besonders zur Weihnachtszeit.",
              "en": "In the old town at several bakeries – especially around Christmas."
            },
            {
              "who": "Tourist",
              "de": "Danke für die Info!",
              "en": "Thanks for the info!"
            }
          ],
          "vocab": [
            {
              "de": "der Eintritt",
              "en": "entry / admission"
            },
            {
              "de": "kostenlos",
              "en": "free of charge"
            },
            {
              "de": "die Kuppel",
              "en": "dome"
            },
            {
              "de": "mitspielen",
              "en": "to cooperate"
            },
            {
              "de": "der Stollen",
              "en": "Stollen cake"
            }
          ]
        },
        "B1": {
          "title": "Altstadt, Kuppel und Elbe",
          "titleEn": "Old town, dome and Elbe",
          "lines": [
            {
              "who": "Tourist",
              "de": "Wir möchten die Frauenkirche und den Fürstenzug sehen. Reicht ein Vormittag?",
              "en": "We want to see the Frauenkirche and the Procession of Princes. Is one morning enough?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Ja. Die Kirche zuerst, dann ist der Fürstenzug nur wenige Minuten entfernt.",
              "en": "Yes. The church first, then the Procession of Princes is only a few minutes away."
            },
            {
              "who": "Tourist",
              "de": "Sollten wir die Kuppel steigen, wenn wir Höhenangst haben?",
              "en": "Should we climb the dome if we are afraid of heights?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Nur wenn Sie sich sicher fühlen. Die Aussicht auf die Elbe ist schön, aber kein Muss.",
              "en": "Only if you feel safe. The view of the Elbe is lovely, but not a must."
            },
            {
              "who": "Tourist",
              "de": "Zum Mittag: eher Sauerbraten oder etwas Leichtes?",
              "en": "For lunch: rather Sauerbraten or something light?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Sauerbraten ist herzhaft. Bei wenig Zeit nehmen viele einen einfachen Imbiss an der Elbe.",
              "en": "Sauerbraten is hearty. With little time many take a simple snack by the Elbe."
            },
            {
              "who": "Tourist",
              "de": "Dann Kirche, Fürstenzug und ein leichter Imbiss.",
              "en": "Then church, Procession of Princes and a light snack."
            },
            {
              "who": "Mitarbeiterin",
              "de": "So bleibt der Tag angenehm.",
              "en": "That way the day stays pleasant."
            }
          ],
          "vocab": [
            {
              "de": "reichen",
              "en": "to be enough"
            },
            {
              "de": "die Höhenangst",
              "en": "fear of heights"
            },
            {
              "de": "herzhaft",
              "en": "hearty"
            },
            {
              "de": "angenehm",
              "en": "pleasant"
            },
            {
              "de": "der Fürstenzug",
              "en": "Procession of Princes"
            }
          ]
        },
        "B2": {
          "title": "Wiederaufgebaute Steine",
          "titleEn": "Rebuilt stones",
          "lines": [
            {
              "who": "Tourist",
              "de": "Die Frauenkirche wirkt neu und alt zugleich. Wie erklären Sie das Gästen?",
              "en": "The Frauenkirche looks new and old at once. How do you explain that to guests?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Die dunklen Steine sind original, die hellen neu. Die Narben gehören zur Geschichte.",
              "en": "The dark stones are original, the light ones new. The scars belong to the history."
            },
            {
              "who": "Tourist",
              "de": "Lohnt der Fürstenzug noch, wenn man Porzellanmalerei nicht besonders mag?",
              "en": "Is the Procession of Princes still worth it if one does not especially like porcelain painting?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Ja, als Stadtgeschichte in Bildern – nicht nur als Kunsthandwerk.",
              "en": "Yes, as city history in pictures – not only as craft."
            },
            {
              "who": "Tourist",
              "de": "Angenommen, es regnet stark: Kuppel oder Museum?",
              "en": "Suppose it rains hard: dome or museum?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Dann lieber drinnen in der Kirche oder ein Museum. Die Kuppel bei Sturm streichen wir.",
              "en": "Then rather inside the church or a museum. We skip the dome in a storm."
            },
            {
              "who": "Tourist",
              "de": "Gibt es Stollen auch außerhalb der Weihnachtszeit in guter Qualität?",
              "en": "Is there good-quality Stollen outside the Christmas season too?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Ja, in spezialisierten Bäckereien. Er schmeckt dann weniger nach Event, mehr nach Alltag.",
              "en": "Yes, in specialised bakeries. Then it tastes less like an event, more like everyday life."
            },
            {
              "who": "Tourist",
              "de": "Das klingt ehrlich – danke.",
              "en": "That sounds honest – thanks."
            }
          ],
          "vocab": [
            {
              "de": "zugleich",
              "en": "at once"
            },
            {
              "de": "die Narbe",
              "en": "scar"
            },
            {
              "de": "das Kunsthandwerk",
              "en": "craft"
            },
            {
              "de": "streichen",
              "en": "to skip / cancel"
            },
            {
              "de": "spezialisiert",
              "en": "specialised"
            }
          ]
        },
        "C1": {
          "title": "Semperoper-Karten und Timing an der Elbe",
          "titleEn": "Semperoper tickets and timing on the Elbe",
          "lines": [
            {
              "who": "Touristin",
              "de": "Gibt es heute noch Führungen durch die Semperoper, oder nur Abendkarten?",
              "en": "Are there still tours of the Semperoper today, or only evening tickets?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Führungen oft tagsüber, aber begrenzt. Abendkarten hängen vom Stück ab – fragen Sie an der Abendkasse.",
              "en": "Tours often during the day, but limited. Evening tickets depend on the piece – ask at the evening box office."
            },
            {
              "who": "Touristin",
              "de": "Frauenkirche vor oder nach dem Zwinger? Wir haben ein Kleinkind dabei.",
              "en": "Frauenkirche before or after the Zwinger? We have a toddler with us."
            },
            {
              "who": "Mitarbeiter",
              "de": "Frauenkirche zuerst, solange Ruhe da ist. Zwinger danach zum Laufenlassen – mehr Platz.",
              "en": "Frauenkirche first while it is still quiet. Zwinger afterwards for letting them run – more space."
            },
            {
              "who": "Touristin",
              "de": "Brühlsche Terrasse bei Wind – zu offen für den Kinderwagen?",
              "en": "Brühl’s Terrace in the wind – too exposed for the pram?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Jacke und kurze Runde. Bei Böen lieber Fürstenzug ansehen und in ein Café.",
              "en": "Jacket and a short round. In gusts rather see the Procession of Princes and go into a café."
            },
            {
              "who": "Touristin",
              "de": "Stollen jetzt im Café – oder als Mitnahme für später?",
              "en": "Stollen in the café now – or to take away for later?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Jetzt ein Stück teilen, Rest mitnehmen. So bleibt die Laune und der Zucker unter Kontrolle.",
              "en": "Share a piece now, take the rest away. That keeps the mood and the sugar under control."
            }
          ],
          "vocab": [
            {
              "de": "begrenzt",
              "en": "limited"
            },
            {
              "de": "das Stück",
              "en": "piece / play"
            },
            {
              "de": "die Böe",
              "en": "gust"
            },
            {
              "de": "die Mitnahme",
              "en": "taking away"
            },
            {
              "de": "die Laune",
              "en": "mood"
            }
          ]
        },
        "C2": {
          "title": "Dresden in hellen Steinen und dunklen Fragen",
          "titleEn": "Dresden in bright stone and dark questions",
          "lines": [
            {
              "who": "Gast",
              "de": "Die rekonstruierten Fassaden sind schön. Wann sollte man aufhören zu klatschen und anzufangen zu fragen?",
              "en": "The reconstructed façades are beautiful. When should one stop clapping and start asking?"
            },
            {
              "who": "Kellnerin",
              "de": "Sobald die Schönheit allein die Geschichte ersetzt. Fragen Sie nach Zerstörung und Aufbau – die Antworten sind hier nicht peinlich, nur nötig.",
              "en": "As soon as beauty alone replaces history. Ask about destruction and rebuilding – the answers are not embarrassing here, only necessary."
            },
            {
              "who": "Gast",
              "de": "Eierschecke nach dem Zwinger fühlt sich beinahe Pflicht an.",
              "en": "Eierschecke after the Zwinger almost feels mandatory."
            },
            {
              "who": "Kellnerin",
              "de": "Pflicht nur, wenn Sie wollen. Sonst Quarkkäulchen oder gar nichts Süßes – Dresden ist mehr als Zucker.",
              "en": "Mandatory only if you want. Otherwise quarkkäulchen or no sweets at all – Dresden is more than sugar."
            },
            {
              "who": "Gast",
              "de": "Sächsische Schweiz morgen: brauche ich Wanderstiefel oder reichen feste Sneaker?",
              "en": "Saxon Switzerland tomorrow: do I need hiking boots or are sturdy sneakers enough?"
            },
            {
              "who": "Kellnerin",
              "de": "Für Bastei-Wege oft Sneaker. Für schärfere Grate Stiefel. Überschätzen Sie nicht die Form Ihrer Alltagssohle.",
              "en": "For Bastei paths often sneakers. For sharper ridges boots. Do not overestimate the shape of your everyday sole."
            },
            {
              "who": "Gast",
              "de": "Dann Bastei ohne Heldentour und heute Abend nur Elbe gucken.",
              "en": "Then Bastei without a hero tour and this evening only watching the Elbe."
            },
            {
              "who": "Kellnerin",
              "de": "Das klingt nach einem Plan, der die Stadt ernst nimmt.",
              "en": "That sounds like a plan that takes the city seriously."
            }
          ],
          "vocab": [
            {
              "de": "klatschen",
              "en": "to clap"
            },
            {
              "de": "ersetzen",
              "en": "to replace"
            },
            {
              "de": "der Grat",
              "en": "ridge"
            },
            {
              "de": "überschätzen",
              "en": "to overestimate"
            },
            {
              "de": "die Sohle",
              "en": "sole"
            }
          ]
        }
      }
    },
    "leipzig": {
      "name": "Leipzig",
      "nameEn": "Leipzig",
      "state": "DE-SN",
      "tagline": "Saxony’s largest city: Bach’s church, trade fairs and a lively arts scene.",
      "taglineDe": "Größte Stadt Sachsens: Bachs Kirche, Messen und eine lebendige Kunstszene.",
      "streetView": {
        "img": "images/streets/leipzig.jpg",
        "title": "Markt",
        "titleEn": "Market Square",
        "briefing": "Leipzig’s Markt is a wide cobbled square with the long Renaissance Old Town Hall arcade on one side and mixed historic and modern façades around it. Pedestrians cross the open plaza under evening or daytime lights.",
        "briefingDe": "Am Markt in Leipzig sehen Sie den großen Platz und das Alte Rathaus."
      },
      "sights": [
        {
          "name": "Thomaskirche",
          "en": "St. Thomas Church",
          "img": "images/sights/thomaskirche.jpg",
          "note": "Church where Johann Sebastian Bach worked as cantor; his grave is inside.",
          "noteDe": "Kirche, in der Johann Sebastian Bach als Kantor wirkte; sein Grab ist im Inneren."
        },
        {
          "name": "Völkerschlachtdenkmal",
          "en": "Monument to the Battle of the Nations",
          "img": "images/sights/voelkerschlachtdenkmal.jpg",
          "note": "Huge 1913 monument to the 1813 battle against Napoleon.",
          "noteDe": "Gewaltiges Denkmal von 1913 zur Völkerschlacht gegen Napoleon von 1813."
        },
        {
          "name": "Markt & Altes Rathaus",
          "en": "Market square & Old Town Hall",
          "img": "images/sights/markt-and-altes-rathaus.jpg",
          "note": "Renaissance town hall on the central market square.",
          "noteDe": "Rathaus der Renaissance am zentralen Marktplatz."
        },
        {
          "name": "Zoo Leipzig",
          "en": "Leipzig Zoo",
          "img": "images/sights/zoo-leipzig.jpg",
          "note": "Zoo known for Gondwanaland, a large tropical hall.",
          "noteDe": "Zoo, bekannt für Gondwanaland, eine große Tropenhalle."
        }
      ],
      "food": [
        {
          "name": "Leipziger Lerche",
          "en": "Leipzig lark",
          "img": "images/food/leipziger-lerche.jpg",
          "note": "Shortcrust pastry filled with marzipan – today no birds are involved.",
          "noteDe": "Mürbeteiggebäck mit Marzipanfüllung – heute sind keine Vögel mehr dabei."
        },
        {
          "name": "Leipziger Allerlei",
          "en": "Leipzig mixed vegetables",
          "img": "images/food/leipziger-allerlei.jpg",
          "note": "Vegetable dish of peas, carrots, asparagus and morels, often with crayfish.",
          "noteDe": "Gemüsegericht aus Erbsen, Möhren, Spargel und Morcheln, oft mit Flusskrebsen."
        },
        {
          "name": "Gose",
          "en": "Gose beer",
          "img": "images/food/gose.jpg",
          "note": "Sour, salty wheat beer associated with Leipzig.",
          "noteDe": "Saures, salziges Weizenbier, verbunden mit Leipzig."
        }
      ],
      "conversations": {
        "A1": {
          "title": "In einem Café in Leipzig",
          "titleEn": "In a café in Leipzig",
          "lines": [
            {
              "who": "Kellnerin",
              "de": "Hallo! Was darf ich Ihnen bringen?",
              "en": "Hello! What can I bring you?"
            },
            {
              "who": "Gast",
              "de": "Eine Leipziger Lerche und einen Kaffee, bitte.",
              "en": "A Leipziger Lerche and a coffee, please."
            },
            {
              "who": "Kellnerin",
              "de": "Sehr gern. Sind Sie neu in Leipzig?",
              "en": "With pleasure. Are you new to Leipzig?"
            },
            {
              "who": "Gast",
              "de": "Ja, wir wohnen jetzt hier, mit unserer Tochter.",
              "en": "Yes, we live here now, with our daughter."
            },
            {
              "who": "Kellnerin",
              "de": "Willkommen! Die Thomaskirche ist ganz in der Nähe.",
              "en": "Welcome! St. Thomas Church is very close by."
            },
            {
              "who": "Gast",
              "de": "Danke, da gehen wir heute Nachmittag hin.",
              "en": "Thanks, we’ll go there this afternoon."
            }
          ],
          "vocab": [
            {
              "de": "das Café",
              "en": "café"
            },
            {
              "de": "wohnen",
              "en": "to live (reside)"
            },
            {
              "de": "ganz in der Nähe",
              "en": "very close by"
            },
            {
              "de": "heute Nachmittag",
              "en": "this afternoon"
            },
            {
              "de": "Willkommen!",
              "en": "Welcome!"
            },
            {
              "de": "neu",
              "en": "new"
            }
          ]
        },
        "A2": {
          "title": "Im Café am Markt",
          "titleEn": "In a café on the market square",
          "lines": [
            {
              "who": "Gast",
              "de": "Einen Kaffee bitte – und haben Sie Leipziger Allerlei?",
              "en": "A coffee please – and do you have Leipziger Allerlei?"
            },
            {
              "who": "Kellnerin",
              "de": "Als Mittagsgericht ja, nicht als Snack zum Kaffee.",
              "en": "As a lunch dish yes, not as a snack with coffee."
            },
            {
              "who": "Gast",
              "de": "Dann später. Wo ist die Thomaskirche von hier?",
              "en": "Then later. Where is the Thomaskirche from here?"
            },
            {
              "who": "Kellnerin",
              "de": "Zwei Straßen weiter. Sie sehen den Turm schon vom Markt.",
              "en": "Two streets further. You can already see the tower from the market."
            },
            {
              "who": "Gast",
              "de": "Kann man dort etwas über Bach erfahren?",
              "en": "Can one learn something about Bach there?"
            },
            {
              "who": "Kellnerin",
              "de": "Ja, innen und im Bach-Museum nebenan.",
              "en": "Yes, inside and in the Bach Museum next door."
            },
            {
              "who": "Gast",
              "de": "Super, danke!",
              "en": "Great, thanks!"
            }
          ],
          "vocab": [
            {
              "de": "das Mittagsgericht",
              "en": "lunch dish"
            },
            {
              "de": "der Turm",
              "en": "tower"
            },
            {
              "de": "etwas erfahren über",
              "en": "to learn something about"
            },
            {
              "de": "nebenan",
              "en": "next door"
            },
            {
              "de": "Leipziger Allerlei",
              "en": "Leipzig mixed vegetables dish"
            }
          ]
        },
        "B1": {
          "title": "Bach, Völkerschlachtdenkmal und Kaffee",
          "titleEn": "Bach, Battle of Nations monument and coffee",
          "lines": [
            {
              "who": "Gast",
              "de": "Wir haben nur einen Tag. Thomaskirche und Völkerschlachtdenkmal – schaffen wir beides?",
              "en": "We only have one day. Thomaskirche and the Battle of Nations monument – can we manage both?"
            },
            {
              "who": "Kellnerin",
              "de": "Ja, aber das Denkmal braucht Zeit und Weg. Morgens Kirche, nachmittags Denkmal.",
              "en": "Yes, but the monument needs time and travel. Church in the morning, monument in the afternoon."
            },
            {
              "who": "Gast",
              "de": "Gibt es eine Bahn oder Bus direkt hin?",
              "en": "Is there a tram or bus directly there?"
            },
            {
              "who": "Kellnerin",
              "de": "Mit der Straßenbahn gut erreichbar. Zu Fuß ist es weit.",
              "en": "Easy to reach by tram. On foot it is far."
            },
            {
              "who": "Gast",
              "de": "Zum Essen: Allerlei oder lieber etwas Einfaches vor dem Denkmal?",
              "en": "For food: Allerlei or rather something simple before the monument?"
            },
            {
              "who": "Kellnerin",
              "de": "Allerlei hier in Ruhe. Am Denkmal eher Imbiss.",
              "en": "Allerlei here at leisure. At the monument rather a snack."
            },
            {
              "who": "Gast",
              "de": "Dann so. Noch einen Kaffee, bitte.",
              "en": "Then like that. Another coffee, please."
            },
            {
              "who": "Kellnerin",
              "de": "Kommt sofort.",
              "en": "Coming right away."
            }
          ],
          "vocab": [
            {
              "de": "schaffen",
              "en": "to manage"
            },
            {
              "de": "erreichbar",
              "en": "reachable"
            },
            {
              "de": "in Ruhe",
              "en": "at leisure"
            },
            {
              "de": "die Straßenbahn",
              "en": "tram"
            },
            {
              "de": "weit",
              "en": "far"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Kantaten und Monument",
          "titleEn": "Between cantatas and monument",
          "lines": [
            {
              "who": "Gast",
              "de": "Die Thomaskirche ist stiller als erwartet. Ist das typisch?",
              "en": "The Thomaskirche is quieter than expected. Is that typical?"
            },
            {
              "who": "Kellnerin",
              "de": "Tagsüber oft ja – außer zu Konzerten. Leipzig zeigt Musik nicht immer laut.",
              "en": "During the day often yes – except at concerts. Leipzig does not always show music loudly."
            },
            {
              "who": "Gast",
              "de": "Wirkt das Völkerschlachtdenkmal auf Dauer erdrückend?",
              "en": "Does the Battle of Nations monument feel oppressive in the long run?"
            },
            {
              "who": "Kellnerin",
              "de": "Von innen schon monumental. Viele gehen danach bewusst zurück in die Innenstadt.",
              "en": "Inside it is quite monumental. Many deliberately go back to the centre afterwards."
            },
            {
              "who": "Gast",
              "de": "Angenommen, es regnet: Streichen wir das Denkmal?",
              "en": "Suppose it rains: do we cancel the monument?"
            },
            {
              "who": "Kellnerin",
              "de": "Nicht unbedingt – innen bleibt man trocken. Nur der Weg drumherum wird ungemütlich.",
              "en": "Not necessarily – inside you stay dry. Only the walk around it gets unpleasant."
            },
            {
              "who": "Gast",
              "de": "Gibt es ein Leipziger Gericht, das keine Touristenfalle ist?",
              "en": "Is there a Leipzig dish that is not a tourist trap?"
            },
            {
              "who": "Kellnerin",
              "de": "Allerlei in einem normalen Lokal, nicht am lautesten Platz. Oder einfach gutes Brot und Kaffee.",
              "en": "Allerlei in an ordinary place, not on the loudest square. Or simply good bread and coffee."
            },
            {
              "who": "Gast",
              "de": "Brot und Kaffee klingt heute richtig.",
              "en": "Bread and coffee sounds right today."
            }
          ],
          "vocab": [
            {
              "de": "typisch",
              "en": "typical"
            },
            {
              "de": "erdrückend",
              "en": "oppressive"
            },
            {
              "de": "monumental",
              "en": "monumental"
            },
            {
              "de": "unbedingt",
              "en": "necessarily"
            },
            {
              "de": "ungemütlich",
              "en": "unpleasant"
            }
          ]
        },
        "C1": {
          "title": "Thomaskirche-Konzert und Zoo mit Kind",
          "titleEn": "St Thomas Church concert and zoo with a child",
          "lines": [
            {
              "who": "Mutter",
              "de": "Gibt es heute noch Karten für ein Motettenkonzert in der Thomaskirche?",
              "en": "Are there still tickets today for a motet concert in St Thomas Church?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Manchmal an der Tür, oft besser online. Mit Kleinkind wird es eng – Konzerte brauchen Stille.",
              "en": "Sometimes at the door, often better online. With a toddler it gets tight – concerts need quiet."
            },
            {
              "who": "Mutter",
              "de": "Dann eher Zoo Leipzig heute und Kirche morgen früh ohne Druck.",
              "en": "Then rather Leipzig Zoo today and the church tomorrow morning without pressure."
            },
            {
              "who": "Mitarbeiterin",
              "de": "Klug. Der Zoo ist groß – planen Sie Pausen und denselben Ausgang, den Sie kennen.",
              "en": "Smart. The zoo is large – plan breaks and the same exit you know."
            },
            {
              "who": "Mutter",
              "de": "Völkerschlachtdenkmal: zu viel Treppen für den Kinderwagen?",
              "en": "Monument to the Battle of the Nations: too many stairs for the pram?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Ja, außen viel Steigung. Kurz von unten ansehen oder ohne Wagen.",
              "en": "Yes, a lot of incline outside. View it briefly from below or go without the pram."
            },
            {
              "who": "Mutter",
              "de": "Leipziger Allerlei – finden wir das mittags noch in der Innenstadt?",
              "en": "Leipziger Allerlei – can we still find that at midday in the centre?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "In manchen traditionellen Gaststätten. Sonst Gose probieren und Gemüse der Saison – Allerlei ist nicht überall.",
              "en": "In some traditional inns. Otherwise try Gose and seasonal vegetables – Allerlei is not everywhere."
            }
          ],
          "vocab": [
            {
              "de": "die Motette",
              "en": "motet"
            },
            {
              "de": "die Stille",
              "en": "quiet / silence"
            },
            {
              "de": "die Steigung",
              "en": "incline"
            },
            {
              "de": "die Gaststätte",
              "en": "inn / restaurant"
            },
            {
              "de": "die Saison",
              "en": "season"
            }
          ]
        },
        "C2": {
          "title": "Leipzig zwischen Noten und jüngerer Geschichte",
          "titleEn": "Leipzig between notes and more recent history",
          "lines": [
            {
              "who": "Besucher",
              "de": "Bach und Thomaskirche sind klar. Wo spürt man die jüngere Geschichte, ohne in ein Museum zu müssen?",
              "en": "Bach and St Thomas are clear. Where do you feel the more recent history without having to go into a museum?"
            },
            {
              "who": "Passant",
              "de": "In den Höfen, in ehemaligen Industrievierteln und in Gesprächen über 1989 – Leipzig erzählt das oft ungefragt.",
              "en": "In the courtyards, in former industrial districts and in conversations about 1989 – Leipzig often tells that unasked."
            },
            {
              "who": "Besucher",
              "de": "Leipziger Lerche sieht aus wie ein Gebäck mit Geschichte. Ist das noch Alltag oder nur Name?",
              "en": "Leipziger Lerche looks like a pastry with history. Is that still everyday or only a name?"
            },
            {
              "who": "Passant",
              "de": "Meist Name und Konditorei. Der Vogel steckt nicht drin – das sollten Sie wissen, bevor Sie enttäuscht sind.",
              "en": "Mostly name and pastry shop. The bird is not inside – you should know that before you are disappointed."
            },
            {
              "who": "Besucher",
              "de": "Gose schmeckt sauer. Soll ich weittrinken oder wechseln?",
              "en": "Gose tastes sour. Should I keep drinking or switch?"
            },
            {
              "who": "Passant",
              "de": "Ein Glas verstehen, dann entscheiden. Wechseln ist erlaubt; Leipzig zwingt niemanden zur Heldentat am Tresen.",
              "en": "Understand one glass, then decide. Switching is allowed; Leipzig forces no one into a heroic deed at the bar."
            },
            {
              "who": "Besucher",
              "de": "Markt und Altes Rathaus wirkten heute wie Durchgangsstation.",
              "en": "Market and Old Town Hall felt like a transit stop today."
            },
            {
              "who": "Passant",
              "de": "Weil Sie hetzten. Setzen Sie sich morgen früh hin, bevor die Touren starten – dann atmet der Platz.",
              "en": "Because you were rushing. Sit down tomorrow morning before the tours start – then the square breathes."
            }
          ],
          "vocab": [
            {
              "de": "ungefragt",
              "en": "unasked"
            },
            {
              "de": "die Konditorei",
              "en": "pastry shop"
            },
            {
              "de": "die Heldentat",
              "en": "heroic deed"
            },
            {
              "de": "der Tresen",
              "en": "bar counter"
            },
            {
              "de": "hetzen",
              "en": "to rush"
            }
          ]
        }
      }
    },
    "stuttgart": {
      "name": "Stuttgart",
      "nameEn": "Stuttgart",
      "state": "DE-BW",
      "tagline": "Capital of Baden-Württemberg, home of Mercedes-Benz and Porsche.",
      "taglineDe": "Hauptstadt von Baden-Württemberg, Heimat von Mercedes-Benz und Porsche.",
      "streetView": {
        "img": "images/streets/stuttgart.jpg",
        "title": "Schlossplatz",
        "titleEn": "Palace Square",
        "briefing": "Schlossplatz is an open green square with walkways, lawns and the Jubilee Column. Classical façades and trees frame the plaza in Stuttgart’s centre.",
        "briefingDe": "Am Schlossplatz liegen Rasenflächen, Wege und die Jubiläumssäule."
      },
      "sights": [
        {
          "name": "Mercedes-Benz Museum",
          "en": "Mercedes-Benz Museum",
          "img": "images/sights/mercedes-benz-museum.jpg",
          "note": "Car museum tracing the history of the automobile.",
          "noteDe": "Automuseum, das die Geschichte des Automobils zeigt."
        },
        {
          "name": "Porsche Museum",
          "en": "Porsche Museum",
          "img": "images/sights/porsche-museum.jpg",
          "note": "Museum of the sports-car maker in Zuffenhausen.",
          "noteDe": "Museum des Sportwagenherstellers in Zuffenhausen."
        },
        {
          "name": "Schlossplatz",
          "en": "Palace Square",
          "img": "images/sights/schlossplatz-stuttgart.jpg",
          "note": "Central square with the New Palace and Jubilee Column.",
          "noteDe": "Zentraler Platz mit dem Neuen Schloss und der Jubiläumssäule."
        },
        {
          "name": "Wilhelma",
          "en": "Wilhelma",
          "img": "images/sights/wilhelma.jpg",
          "note": "Zoological and botanical garden in a Moorish-style palace park.",
          "noteDe": "Zoologisch-botanischer Garten in einem Schlosspark im maurischen Stil."
        },
        {
          "name": "Fernsehturm",
          "en": "TV Tower",
          "img": "images/sights/fernsehturm-stuttgart.jpg",
          "note": "The world’s first TV tower (1956), with a viewing deck.",
          "noteDe": "Der erste Fernsehturm der Welt (1956), mit Aussichtsplattform."
        }
      ],
      "food": [
        {
          "name": "Maultaschen",
          "en": "Swabian pasta pockets",
          "img": "images/food/maultaschen.jpg",
          "note": "Pasta parcels with meat and spinach filling.",
          "noteDe": "Teigtaschen mit Fleisch- und Spinatfüllung."
        },
        {
          "name": "Käsespätzle",
          "en": "cheese noodles",
          "img": "images/food/kaesespaetzle.jpg",
          "note": "Spätzle with cheese and fried onions.",
          "noteDe": "Spätzle mit Käse und Röstzwiebeln."
        },
        {
          "name": "Linsen mit Spätzle",
          "en": "lentils with Spätzle",
          "img": "images/food/linsen-mit-spaetzle.jpg",
          "note": "Swabian lentils with Spätzle and Saitenwürstle sausages.",
          "noteDe": "Schwäbische Linsen mit Spätzle und Saitenwürstle."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Im Mercedes-Benz Museum",
          "titleEn": "At the Mercedes-Benz Museum",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Guten Tag! Zwei Tickets für Erwachsene, bitte.",
              "en": "Hello! Two tickets for adults, please."
            },
            {
              "who": "Mitarbeiter",
              "de": "Gern. Möchten Sie einen Audioguide?",
              "en": "Sure. Would you like an audio guide?"
            },
            {
              "who": "Besucherin",
              "de": "Ja, auf Englisch, bitte.",
              "en": "Yes, in English, please."
            },
            {
              "who": "Mitarbeiter",
              "de": "Der Rundgang beginnt ganz oben, im achten Stock.",
              "en": "The tour starts right at the top, on the eighth floor."
            },
            {
              "who": "Besucherin",
              "de": "Wie kommen wir nach oben?",
              "en": "How do we get up there?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Mit dem Aufzug, da hinten rechts.",
              "en": "By lift, back there on the right."
            }
          ],
          "vocab": [
            {
              "de": "der Audioguide",
              "en": "audio guide"
            },
            {
              "de": "der Rundgang",
              "en": "tour"
            },
            {
              "de": "der Stock / das Stockwerk",
              "en": "floor / storey"
            },
            {
              "de": "der Aufzug",
              "en": "lift / elevator"
            },
            {
              "de": "nach oben",
              "en": "upstairs / to the top"
            },
            {
              "de": "ganz oben",
              "en": "right at the top"
            }
          ]
        },
        "A2": {
          "title": "Im Mercedes-Benz Museum",
          "titleEn": "At the Mercedes-Benz Museum",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Entschuldigung, wo beginnt die Ausstellung chronologisch?",
              "en": "Excuse me, where does the exhibition begin chronologically?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Oben – nehmen Sie den Aufzug und folgen Sie dem Kreis nach unten.",
              "en": "At the top – take the lift and follow the circle downwards."
            },
            {
              "who": "Besucherin",
              "de": "Darf man innen fotografieren?",
              "en": "May one take photos inside?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Ja, ohne Blitz. Für Film bitte nachfragen.",
              "en": "Yes, without flash. For video please ask."
            },
            {
              "who": "Besucherin",
              "de": "Gibt es hier auch etwas über Porsche?",
              "en": "Is there also something about Porsche here?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Porsche hat ein eigenes Museum in Zuffenhausen, nicht weit.",
              "en": "Porsche has its own museum in Zuffenhausen, not far."
            },
            {
              "who": "Besucherin",
              "de": "Danke, das war unklar!",
              "en": "Thanks, that was unclear!"
            }
          ],
          "vocab": [
            {
              "de": "chronologisch",
              "en": "chronologically"
            },
            {
              "de": "der Aufzug",
              "en": "lift / elevator"
            },
            {
              "de": "der Blitz",
              "en": "flash"
            },
            {
              "de": "nachfragen",
              "en": "to ask"
            },
            {
              "de": "eigen",
              "en": "own"
            }
          ]
        },
        "B1": {
          "title": "Autos, Schlossgarten und Spätzle",
          "titleEn": "Cars, palace garden and spaetzle",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Wir wollen Museum und danach etwas Typisches essen. Reicht der Nachmittag?",
              "en": "We want the museum and then something typical to eat. Is the afternoon enough?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Für das Museum allein brauchen Sie zwei bis drei Stunden. Essen danach ja, Schlossgarten eher morgen.",
              "en": "For the museum alone you need two to three hours. Eating afterwards yes; the palace garden rather tomorrow."
            },
            {
              "who": "Besucherin",
              "de": "Sind Spätzle und Maultaschen in der Nähe gut?",
              "en": "Are spaetzle and Maultaschen good nearby?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Ja, in schwäbischen Wirtschaften Richtung Zentrum. Nicht direkt an der Museumstür.",
              "en": "Yes, in Swabian inns toward the centre. Not right at the museum door."
            },
            {
              "who": "Besucherin",
              "de": "Und die Wilhelma – lohnt sie sich mit Kindern?",
              "en": "And Wilhelma – is it worth it with children?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Sehr. Zoo und Garten zusammen, aber das ist ein eigener Tag.",
              "en": "Very. Zoo and garden together, but that is a separate day."
            },
            {
              "who": "Besucherin",
              "de": "Gut, heute Museum und Spätzle.",
              "en": "Good, today museum and spaetzle."
            },
            {
              "who": "Mitarbeiter",
              "de": "Klassische Stuttgart-Kombi.",
              "en": "A classic Stuttgart combo."
            }
          ],
          "vocab": [
            {
              "de": "reichen",
              "en": "to be enough"
            },
            {
              "de": "die Wirtschaft",
              "en": "inn / tavern"
            },
            {
              "de": "sich lohnen",
              "en": "to be worth it"
            },
            {
              "de": "eigen",
              "en": "separate / own"
            },
            {
              "de": "die Kombi",
              "en": "combo"
            }
          ]
        },
        "B2": {
          "title": "Technikgeschichte ohne Showroom-Blick allein",
          "titleEn": "History of technology not only as a showroom",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Das Gebäude sieht aus wie Zukunft. Wirkt die Sammlung darunter auch so modern?",
              "en": "The building looks like the future. Does the collection underneath also feel so modern?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Nein – innen wird aus Design plötzlich Zeitgeschichte, mit Brüchen und Werbeversprechen.",
              "en": "No – inside design suddenly becomes contemporary history, with ruptures and advertising promises."
            },
            {
              "who": "Besucherin",
              "de": "Sollte man beide Automuseen an einem Tag machen?",
              "en": "Should one do both car museums in one day?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Nur wenn Sie Hetze mögen. Besser eines gründlich und danach Schwabenessen.",
              "en": "Only if you like rushing. Better one thoroughly and then Swabian food."
            },
            {
              "who": "Besucherin",
              "de": "Angenommen, wir haben genug von Autos: Wohin statt zweitem Museum?",
              "en": "Suppose we have had enough of cars: where instead of a second museum?"
            },
            {
              "who": "Mitarbeiter",
              "de": "In den Schlossgarten oder nach Esslingen. Weniger Chrom, mehr Alltag.",
              "en": "Into the palace garden or to Esslingen. Less chrome, more everyday life."
            },
            {
              "who": "Besucherin",
              "de": "Maultaschen – Mittagstisch oder Abendessen?",
              "en": "Maultaschen – lunch menu or dinner?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Beides. Mittags oft in der Brühe, abends gebraten mit Zwiebeln.",
              "en": "Both. At lunch often in broth, in the evening fried with onions."
            },
            {
              "who": "Besucherin",
              "de": "Dann gebraten – danke.",
              "en": "Then fried – thanks."
            }
          ],
          "vocab": [
            {
              "de": "die Zeitgeschichte",
              "en": "contemporary history"
            },
            {
              "de": "die Hetze",
              "en": "rush / scramble"
            },
            {
              "de": "gründlich",
              "en": "thoroughly"
            },
            {
              "de": "der Chrom",
              "en": "chrome"
            },
            {
              "de": "die Brühe",
              "en": "broth"
            }
          ]
        },
        "C1": {
          "title": "Mercedes oder Porsche – Ticketentscheidung",
          "titleEn": "Mercedes or Porsche – ticket decision",
          "lines": [
            {
              "who": "Kunde",
              "de": "Wir haben Zeit für ein Automuseum. Mercedes-Benz oder Porsche – was ist besser mit Teenagern?",
              "en": "We have time for one car museum. Mercedes-Benz or Porsche – which is better with teenagers?"
            },
            {
              "who": "Kassiererin",
              "de": "Beide stark. Porsche oft kompakter und emotionaler; Mercedes breiter in der Geschichte. Teenager mögen oft Porsche zuerst.",
              "en": "Both strong. Porsche often more compact and more emotional; Mercedes broader in history. Teenagers often like Porsche first."
            },
            {
              "who": "Kunde",
              "de": "Online-Tickets ausverkauft bis 14 Uhr. Lohnt Anstehen?",
              "en": "Online tickets sold out until 2 p.m. Is queueing worth it?"
            },
            {
              "who": "Kassiererin",
              "de": "Tageskasse hat manchmal Kontingente. Sonst Wilhelma oder Schlossplatz und Museum morgen früh.",
              "en": "The same-day desk sometimes has allocations. Otherwise Wilhelma or Schlossplatz and the museum tomorrow morning."
            },
            {
              "who": "Kunde",
              "de": "Maultaschen in Brühe vor dem Museum – zu riskant wegen Verschütten?",
              "en": "Maultaschen in broth before the museum – too risky because of spilling?"
            },
            {
              "who": "Kassiererin",
              "de": "Eher gebraten essen oder danach. Brühe und Ausstellungsbesuch vertragen sich schlecht.",
              "en": "Rather eat them pan-fried or afterwards. Broth and exhibition mood go poorly together."
            },
            {
              "who": "Kunde",
              "de": "Fernsehturm danach noch?",
              "en": "TV Tower afterwards as well?"
            },
            {
              "who": "Kassiererin",
              "de": "Nur bei klarer Sicht und Restenergie. Sonst genügt der Blick vom Talkesselrand.",
              "en": "Only with clear visibility and leftover energy. Otherwise the view from the rim of the basin is enough."
            }
          ],
          "vocab": [
            {
              "de": "kompakt",
              "en": "compact"
            },
            {
              "de": "das Kontingent",
              "en": "allocation / quota"
            },
            {
              "de": "verschütten",
              "en": "to spill"
            },
            {
              "de": "sich vertragen",
              "en": "to go well together"
            },
            {
              "de": "die Restenergie",
              "en": "leftover energy"
            }
          ]
        },
        "C2": {
          "title": "Stuttgart als Talkessel, nicht nur Autostadt",
          "titleEn": "Stuttgart as a basin, not only a car city",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Nach zwei Stunden Technikgeschichte will ich Menschen und Steigung, nicht noch mehr Lack.",
              "en": "After two hours of technology history I want people and slopes, not even more paint."
            },
            {
              "who": "Passant",
              "de": "Dann hoch in die Weinberge. Stuttgart erklärt sich von oben besser als aus der Tiefgarage.",
              "en": "Then up into the vineyards. Stuttgart explains itself better from above than from the underground garage."
            },
            {
              "who": "Besucherin",
              "de": "Linsen mit Spätzle – zu deftig vor dem Laufen?",
              "en": "Lentils with spaetzle – too hearty before walking?"
            },
            {
              "who": "Passant",
              "de": "Eine normale Portion ist okay. Die große Portion wie zu Hause besser danach.",
              "en": "A normal portion is okay. The large portion like at home better afterwards."
            },
            {
              "who": "Besucherin",
              "de": "Wirkt Stuttgart auf Sie als Stadt, die sich für Autos entschuldigt oder dafür rühmt?",
              "en": "Does Stuttgart strike you as a city that apologises for cars or boasts about them?"
            },
            {
              "who": "Passant",
              "de": "Beides, je nach Gespräch. Die ehrliche Version zeigt Museen und trotzdem Fahrradwege und Stau.",
              "en": "Both, depending on the conversation. The honest version shows museums and still bike lanes and traffic jams."
            },
            {
              "who": "Besucherin",
              "de": "Dann Museen als Kapitel, nicht als ganze Biografie.",
              "en": "Then museums as a chapter, not as the whole biography."
            },
            {
              "who": "Passant",
              "de": "Genau. Und Käsespätzle gönnen Sie sich, ohne sie als Schwabenpflicht zu verbuchen.",
              "en": "Exactly. And treat yourself to cheese spaetzle without booking them as a Swabian duty."
            }
          ],
          "vocab": [
            {
              "de": "der Lack",
              "en": "paint / lacquer"
            },
            {
              "de": "die Tiefgarage",
              "en": "underground garage"
            },
            {
              "de": "deftig",
              "en": "hearty"
            },
            {
              "de": "sich rühmen",
              "en": "to boast"
            },
            {
              "de": "verbuchen",
              "en": "to book / record as"
            }
          ]
        }
      }
    },
    "bremen": {
      "name": "Bremen",
      "nameEn": "Bremen",
      "state": "DE-HB",
      "tagline": "Hanseatic city on the Weser and capital of the smallest federal state.",
      "taglineDe": "Hansestadt an der Weser und Hauptstadt des kleinsten Bundeslandes.",
      "streetView": {
        "img": "images/streets/bremen.jpg",
        "title": "Marktplatz",
        "titleEn": "Market Square",
        "briefing": "Bremen’s Marktplatz shows the Weser Renaissance town hall arcade and the stone Roland statue, with the cathedral tower nearby. Cobblestones and pedestrians fill the historic square.",
        "briefingDe": "Auf dem Bremer Marktplatz stehen Rathaus und Rolandstatue nah beieinander."
      },
      "sights": [
        {
          "name": "Rathaus und Roland",
          "en": "Town Hall and Roland",
          "img": "images/sights/rathaus-und-roland.jpg",
          "note": "UNESCO World Heritage site on the market square.",
          "noteDe": "UNESCO-Welterbe am Marktplatz."
        },
        {
          "name": "Bremer Stadtmusikanten",
          "en": "Bremen Town Musicians",
          "img": "images/sights/bremer-stadtmusikanten.jpg",
          "note": "Fairy-tale statue by Gerhard Marcks (1953).",
          "noteDe": "Märchenstatue von Gerhard Marcks (1953)."
        },
        {
          "name": "Schnoorviertel",
          "en": "Schnoor quarter",
          "img": "images/sights/schnoorviertel.jpg",
          "note": "Oldest quarter, with narrow lanes and little shops.",
          "noteDe": "Ältestes Viertel, mit engen Gassen und kleinen Läden."
        },
        {
          "name": "Universum Bremen",
          "en": "Universum Bremen",
          "img": "images/sights/universum-bremen.jpg",
          "note": "Hands-on science centre, popular with families.",
          "noteDe": "Mitmach-Wissenschaftszentrum, beliebt bei Familien."
        }
      ],
      "food": [
        {
          "name": "Kohl und Pinkel",
          "en": "kale with Pinkel sausage",
          "img": "images/food/kohl-und-pinkel.jpg",
          "note": "Winter kale stew with smoked sausage.",
          "noteDe": "Winterlicher Grünkohleintopf mit geräucherter Wurst."
        },
        {
          "name": "Bremer Knipp",
          "en": "Bremen Knipp",
          "img": "images/food/bremer-knipp.jpg",
          "note": "Fried speciality of meat and oats.",
          "noteDe": "Gebratene Spezialität aus Fleisch und Hafer."
        },
        {
          "name": "Bremer Klaben",
          "en": "Bremen fruit loaf",
          "img": "images/food/bremer-klaben.jpg",
          "note": "Yeast fruit loaf with raisins, a Christmas-time speciality.",
          "noteDe": "Hefefrüchtebrot mit Rosinen, eine Spezialität zur Weihnachtszeit."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Im Schnoorviertel",
          "titleEn": "In the Schnoor quarter",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung, ist hier das Schnoorviertel?",
              "en": "Excuse me, is this the Schnoor quarter?"
            },
            {
              "who": "Passant",
              "de": "Ja, das ist das älteste Viertel von Bremen.",
              "en": "Yes, this is the oldest quarter of Bremen."
            },
            {
              "who": "Touristin",
              "de": "Gibt es hier ein nettes Café?",
              "en": "Is there a nice café here?"
            },
            {
              "who": "Passant",
              "de": "Ja, gehen Sie die Straße geradeaus, dann rechts.",
              "en": "Yes, go straight down the street, then right."
            },
            {
              "who": "Touristin",
              "de": "Vielen Dank!",
              "en": "Thank you very much!"
            },
            {
              "who": "Passant",
              "de": "Gern! Viel Spaß in Bremen!",
              "en": "Sure! Have fun in Bremen!"
            }
          ],
          "vocab": [
            {
              "de": "das Viertel",
              "en": "quarter / district"
            },
            {
              "de": "älteste",
              "en": "oldest"
            },
            {
              "de": "Gibt es …?",
              "en": "Is there …?"
            },
            {
              "de": "nett",
              "en": "nice"
            },
            {
              "de": "die Straße",
              "en": "street"
            },
            {
              "de": "dann",
              "en": "then"
            }
          ]
        },
        "A2": {
          "title": "Im Schnoor nach dem Weg",
          "titleEn": "Asking the way in the Schnoor",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung, ist das noch der Schnoor oder schon eine andere Gasse?",
              "en": "Excuse me, is this still the Schnoor or already another alley?"
            },
            {
              "who": "Passant",
              "de": "Das ist der Schnoor. Die Häuser sind eng und alt – einfach weitergeradeaus.",
              "en": "This is the Schnoor. The houses are narrow and old – just keep going straight."
            },
            {
              "who": "Touristin",
              "de": "Wo finde ich die Bremer Stadtmusikanten?",
              "en": "Where can I find the Bremen Town Musicians?"
            },
            {
              "who": "Passant",
              "de": "Am Marktplatz beim Rathaus, nicht hier im Schnoor.",
              "en": "On the market square by the town hall, not here in the Schnoor."
            },
            {
              "who": "Touristin",
              "de": "Kann man hier auch Kohl und Pinkel essen?",
              "en": "Can one also eat kale and Pinkel sausage here?"
            },
            {
              "who": "Passant",
              "de": "Zur Saison ja, in Gasthäusern rund um den Markt.",
              "en": "In season yes, in inns around the market."
            },
            {
              "who": "Touristin",
              "de": "Danke!",
              "en": "Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "die Gasse",
              "en": "alley"
            },
            {
              "de": "weitergeradeaus",
              "en": "straight ahead"
            },
            {
              "de": "das Rathaus",
              "en": "town hall"
            },
            {
              "de": "zur Saison",
              "en": "in season"
            },
            {
              "de": "Kohl und Pinkel",
              "en": "kale and Pinkel sausage"
            }
          ]
        },
        "B1": {
          "title": "Stadtmusikanten, Schnoor und Markt",
          "titleEn": "Town Musicians, Schnoor and market",
          "lines": [
            {
              "who": "Touristin",
              "de": "Wir haben die Stadtmusikanten fotografiert. Lohnt sich danach der Schnoor noch?",
              "en": "We photographed the Town Musicians. Is the Schnoor still worth it afterwards?"
            },
            {
              "who": "Passant",
              "de": "Ja, aber er ist klein. Eine Stunde genügt, dann Kaffee am Markt.",
              "en": "Yes, but it is small. An hour is enough, then coffee on the market."
            },
            {
              "who": "Touristin",
              "de": "Sind die Gassen abends beleuchtet und sicher?",
              "en": "Are the alleys lit and safe in the evening?"
            },
            {
              "who": "Passant",
              "de": "Beleuchtet ja. Es ist touristisch, aber ruhig.",
              "en": "Lit yes. It is touristy, but quiet."
            },
            {
              "who": "Touristin",
              "de": "Zum Essen: eher Fisch oder Kohl und Pinkel?",
              "en": "For food: rather fish or kale and Pinkel?"
            },
            {
              "who": "Passant",
              "de": "Fisch fast immer. Kohl und Pinkel vor allem im Winter.",
              "en": "Fish almost always. Kale and Pinkel mainly in winter."
            },
            {
              "who": "Touristin",
              "de": "Dann Fisch heute.",
              "en": "Then fish today."
            },
            {
              "who": "Passant",
              "de": "Gute Wahl in Bremen.",
              "en": "A good choice in Bremen."
            }
          ],
          "vocab": [
            {
              "de": "genügen",
              "en": "to be enough"
            },
            {
              "de": "beleuchtet",
              "en": "lit"
            },
            {
              "de": "touristisch",
              "en": "touristy"
            },
            {
              "de": "vor allem",
              "en": "mainly"
            },
            {
              "de": "die Wahl",
              "en": "choice"
            }
          ]
        },
        "B2": {
          "title": "Märchenfigur und Hafenstadt",
          "titleEn": "Fairy-tale figure and port city",
          "lines": [
            {
              "who": "Touristin",
              "de": "Die Stadtmusikanten sind überall. Wird Bremen dadurch zur Märchenkarte?",
              "en": "The Town Musicians are everywhere. Does that turn Bremen into a fairy-tale map?"
            },
            {
              "who": "Passant",
              "de": "Für Fotos ja. Wer länger bleibt, merkt den Hafen und die nüchternen Gassen dahinter.",
              "en": "For photos yes. Anyone who stays longer notices the harbour and the sober alleys behind it."
            },
            {
              "who": "Touristin",
              "de": "Ist der Schnoor authentisch oder hergerichtet?",
              "en": "Is the Schnoor authentic or dressed up?"
            },
            {
              "who": "Passant",
              "de": "Beides. Die Häuser sind echt, der Souveniranteil hoch. Schauen Sie in die ruhigeren Winkel.",
              "en": "Both. The houses are real; the souvenir share is high. Look into the quieter corners."
            },
            {
              "who": "Touristin",
              "de": "Angenommen, wir haben nur den Vormittag: Markt oder Schnoor zuerst?",
              "en": "Suppose we only have the morning: market or Schnoor first?"
            },
            {
              "who": "Passant",
              "de": "Markt und Musiker zuerst, Schnoor danach – sonst laufen Sie doppelt.",
              "en": "Market and musicians first, Schnoor afterwards – otherwise you walk twice."
            },
            {
              "who": "Touristin",
              "de": "Wo essen Bremer ohne Touristenkarte?",
              "en": "Where do Bremen people eat without a tourist map?"
            },
            {
              "who": "Passant",
              "de": "Abseits der Musikanten-Schlange, Richtung Weser. Weniger Maskottchen, mehr Teller.",
              "en": "Off the musicians’ queue, toward the Weser. Fewer mascots, more plates."
            },
            {
              "who": "Touristin",
              "de": "Richtung Weser also – danke.",
              "en": "Toward the Weser then – thanks."
            }
          ],
          "vocab": [
            {
              "de": "nüchtern",
              "en": "sober / plain"
            },
            {
              "de": "hergerichtet",
              "en": "dressed up"
            },
            {
              "de": "der Winkel",
              "en": "corner"
            },
            {
              "de": "doppelt",
              "en": "twice"
            },
            {
              "de": "das Maskottchen",
              "en": "mascot"
            }
          ]
        },
        "C1": {
          "title": "Regentag ohne Marktplatz-Pose",
          "titleEn": "Rainy day without market-square posing",
          "lines": [
            {
              "who": "Tourist",
              "de": "Es regnet in Strömen. Stadtmusikanten-Foto entfällt – wohin mit zwei Stunden drinnen?",
              "en": "It is pouring. Town Musicians photo is off – where to go with two hours indoors?"
            },
            {
              "who": "Passantin",
              "de": "Universum Bremen, oder Museen am Dom. Schnoor nur mit Schirm – die Gassen werden glatt.",
              "en": "Universum Bremen, or museums by the cathedral. Schnoor only with an umbrella – the lanes get slippery."
            },
            {
              "who": "Tourist",
              "de": "Rathausführung bei Regen – finden die trotzdem statt?",
              "en": "Town hall tour in the rain – do they still take place?"
            },
            {
              "who": "Passantin",
              "de": "Drinnen ja. Online prüfen; Gruppengröße ist begrenzt.",
              "en": "Indoors yes. Check online; group size is limited."
            },
            {
              "who": "Tourist",
              "de": "Warm essen: Kohl und Pinkel oder etwas Leichtes?",
              "en": "Eat something warm: kale and pinkel or something light?"
            },
            {
              "who": "Passantin",
              "de": "Bei dem Wetter Kohl, wenn Saison ist. Sonst Suppe und Knipp in kleiner Portion.",
              "en": "In this weather kale if it is in season. Otherwise soup and knipp in a small portion."
            },
            {
              "who": "Tourist",
              "de": "Weserufer danach – nur wenn es aufklart?",
              "en": "Weser embankment afterwards – only if it clears?"
            },
            {
              "who": "Passantin",
              "de": "Oder kurz mit fester Jacke. Bremen ohne Wasser fühlt sich unvollständig an.",
              "en": "Or briefly with a sturdy jacket. Bremen without water feels incomplete."
            }
          ],
          "vocab": [
            {
              "de": "in Strömen",
              "en": "in streams / pouring"
            },
            {
              "de": "entfallen",
              "en": "to be cancelled / omitted"
            },
            {
              "de": "glatt",
              "en": "slippery"
            },
            {
              "de": "aufklaren",
              "en": "to clear up"
            },
            {
              "de": "unvollständig",
              "en": "incomplete"
            }
          ]
        },
        "C2": {
          "title": "Bremen klein halten und genau hinsehen",
          "titleEn": "Keeping Bremen small and looking closely",
          "lines": [
            {
              "who": "Reisende",
              "de": "Bremen wirkt überschaubar. Ist das ein Vorteil oder unterschätzen Gäste die Stadt?",
              "en": "Bremen seems manageable. Is that an advantage or do guests underestimate the city?"
            },
            {
              "who": "Wirt",
              "de": "Vorteil, wenn Sie zuhören. Unterschätzung, wenn Sie nach dem Märchenfoto abreisen.",
              "en": "An advantage if you listen. Underestimation if you leave after the fairy-tale photo."
            },
            {
              "who": "Reisende",
              "de": "Böttcherstraße fand ich eigentümlich – zwischen Kunst und Kulisse.",
              "en": "I found Böttcherstraße peculiar – between art and backdrop."
            },
            {
              "who": "Wirt",
              "de": "Das darf sie. Lassen Sie die Uneindeutigkeit stehen und gehen Sie weiter zur Weser.",
              "en": "It is allowed to be. Leave the ambiguity as it is and walk on to the Weser."
            },
            {
              "who": "Reisende",
              "de": "Knipp habe ich probiert. Hafergrütze überrascht mehr als der Fleischanteil.",
              "en": "I tried knipp. The oat groats surprise more than the meat content."
            },
            {
              "who": "Wirt",
              "de": "Deshalb erklären wir ihn. Überraschung ist hier Teil der Gastfreundschaft.",
              "en": "That is why we explain it. Surprise is part of hospitality here."
            },
            {
              "who": "Reisende",
              "de": "Morgen früh vor dem Bus nochmals zum Roland?",
              "en": "Tomorrow morning before the bus back to Roland again?"
            },
            {
              "who": "Wirt",
              "de": "Früh ist er allein. Das Foto wird dann weniger Wettbewerb und mehr Begegnung.",
              "en": "Early he is alone. The photo then becomes less competition and more encounter."
            }
          ],
          "vocab": [
            {
              "de": "überschaubar",
              "en": "manageable"
            },
            {
              "de": "unterschätzen",
              "en": "to underestimate"
            },
            {
              "de": "eigentümlich",
              "en": "peculiar"
            },
            {
              "de": "die Uneindeutigkeit",
              "en": "ambiguity"
            },
            {
              "de": "die Begegnung",
              "en": "encounter"
            }
          ]
        }
      }
    },
    "nuremberg": {
      "name": "Nürnberg",
      "nameEn": "Nuremberg",
      "state": "DE-BY",
      "tagline": "Franconian city in northern Bavaria, famous for its castle and Christmas market.",
      "taglineDe": "Fränkische Stadt in Nordbayern, berühmt für ihre Burg und den Christkindlesmarkt.",
      "streetView": {
        "img": "images/streets/nuremberg.jpg",
        "title": "Hauptmarkt",
        "titleEn": "Main Market",
        "briefing": "Hauptmarkt spreads below the Gothic Frauenkirche façade, often with market stalls on the cobbles. The church’s stepped gable and porch dominate the square edge.",
        "briefingDe": "Am Hauptmarkt sehen Sie die Frauenkirche und oft Markstände auf dem Platz."
      },
      "sights": [
        {
          "name": "Kaiserburg",
          "en": "Imperial Castle",
          "img": "images/sights/kaiserburg.jpg",
          "note": "Medieval castle towering over the old town.",
          "noteDe": "Mittelalterliche Burg hoch über der Altstadt."
        },
        {
          "name": "Altstadt",
          "en": "Old Town",
          "img": "images/sights/altstadt-nuremberg.jpg",
          "note": "Old town inside medieval walls, with the Hauptmarkt and Schöner Brunnen fountain.",
          "noteDe": "Altstadt innerhalb mittelalterlicher Mauern, mit Hauptmarkt und Schönem Brunnen."
        },
        {
          "name": "Albrecht-Dürer-Haus",
          "en": "Albrecht Dürer’s House",
          "img": "images/sights/albrecht-duerer-haus.jpg",
          "note": "Home of the Renaissance painter Albrecht Dürer.",
          "noteDe": "Wohnhaus des Renaissancemalers Albrecht Dürer."
        },
        {
          "name": "Christkindlesmarkt",
          "en": "Christmas market",
          "img": "images/sights/christkindlesmarkt.jpg",
          "note": "One of Germany’s oldest and most famous Christmas markets.",
          "noteDe": "Einer der ältesten und berühmtesten Weihnachtsmärkte Deutschlands."
        }
      ],
      "food": [
        {
          "name": "Nürnberger Rostbratwurst",
          "en": "Nuremberg grilled sausages",
          "img": "images/food/nuernberger-rostbratwurst.jpg",
          "note": "Small grilled sausages with marjoram, served in a roll (“Drei im Weggla”) or with sauerkraut.",
          "noteDe": "Kleine gegrillte Würste mit Majoran, im Brötchen („Drei im Weggla“) oder mit Sauerkraut."
        },
        {
          "name": "Nürnberger Lebkuchen",
          "en": "Nuremberg gingerbread",
          "img": "images/food/nuernberger-lebkuchen.jpg",
          "note": "Spiced gingerbread biscuits, a Christmas classic.",
          "noteDe": "Gewürzte Lebkuchen, ein Weihnachtsklassiker."
        },
        {
          "name": "Schäufele",
          "en": "pork shoulder",
          "img": "images/food/schaeufele.jpg",
          "note": "Franconian roast pork shoulder with crispy crackling.",
          "noteDe": "Fränkische gebratene Schweineschulter mit knuspriger Schwarte."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Beim Bratwurstessen in Nürnberg",
          "titleEn": "Having bratwurst in Nuremberg",
          "lines": [
            {
              "who": "Kellner",
              "de": "Guten Tag! Was möchten Sie?",
              "en": "Hello! What would you like?"
            },
            {
              "who": "Gast",
              "de": "Sechs Nürnberger Rostbratwürste mit Sauerkraut, bitte.",
              "en": "Six Nuremberg sausages with sauerkraut, please."
            },
            {
              "who": "Kellner",
              "de": "Im Weggla oder auf dem Teller?",
              "en": "In a roll or on a plate?"
            },
            {
              "who": "Gast",
              "de": "Auf dem Teller, bitte.",
              "en": "On a plate, please."
            },
            {
              "who": "Kellner",
              "de": "Und zu trinken?",
              "en": "And to drink?"
            },
            {
              "who": "Gast",
              "de": "Ein Glas Wasser, bitte.",
              "en": "A glass of water, please."
            }
          ],
          "vocab": [
            {
              "de": "das Weggla",
              "en": "bread roll (Franconian)"
            },
            {
              "de": "der Teller",
              "en": "plate"
            },
            {
              "de": "das Sauerkraut",
              "en": "sauerkraut"
            },
            {
              "de": "das Glas",
              "en": "glass"
            },
            {
              "de": "sechs",
              "en": "six"
            },
            {
              "de": "zu trinken",
              "en": "to drink"
            }
          ]
        },
        "A2": {
          "title": "Bratwurst in Nürnberg bestellen",
          "titleEn": "Ordering Nuremberg sausages",
          "lines": [
            {
              "who": "Gast",
              "de": "Eine Bratwurst mit Senf, bitte.",
              "en": "One grilled sausage with mustard, please."
            },
            {
              "who": "Kellner",
              "de": "Drei im Semmel oder auf dem Teller?",
              "en": "Three in a roll or on a plate?"
            },
            {
              "who": "Gast",
              "de": "Im Semmel, zum Mitnehmen. Ist der Lebkuchen nur zu Weihnachten frisch?",
              "en": "In a roll, to take away. Is the gingerbread only fresh at Christmas?"
            },
            {
              "who": "Kellner",
              "de": "Die besten sind in der Weihnachtszeit, aber es gibt sie das ganze Jahr.",
              "en": "The best are at Christmas, but they are available all year."
            },
            {
              "who": "Gast",
              "de": "Und die Kaiserburg – ist sie von hier weit?",
              "en": "And the Imperial Castle – is it far from here?"
            },
            {
              "who": "Kellner",
              "de": "Zehn Minuten bergauf. Danach schmeckt die Wurst noch besser.",
              "en": "Ten minutes uphill. Afterwards the sausage tastes even better."
            },
            {
              "who": "Gast",
              "de": "Dann erst Burg, danach Wurst.",
              "en": "Then castle first, then sausage."
            }
          ],
          "vocab": [
            {
              "de": "das Semmel",
              "en": "roll"
            },
            {
              "de": "zum Mitnehmen",
              "en": "to take away"
            },
            {
              "de": "der Lebkuchen",
              "en": "gingerbread"
            },
            {
              "de": "bergauf",
              "en": "uphill"
            },
            {
              "de": "die Kaiserburg",
              "en": "Imperial Castle"
            }
          ]
        },
        "B1": {
          "title": "Burg, Bratwurst und Christkindlesmarkt",
          "titleEn": "Castle, sausage and Christmas market",
          "lines": [
            {
              "who": "Gast",
              "de": "Wir wollen die Kaiserburg sehen und danach essen. Schließen die Stände früh?",
              "en": "We want to see the Imperial Castle and eat afterwards. Do the stalls close early?"
            },
            {
              "who": "Kellner",
              "de": "Tagsüber gibt es Bratwurst lange. Der Christkindlesmarkt nur in der Adventszeit.",
              "en": "During the day bratwurst is available for a long time. The Christmas market only in Advent."
            },
            {
              "who": "Gast",
              "de": "Muss man die Burg von innen besichtigen?",
              "en": "Must one visit the castle from the inside?"
            },
            {
              "who": "Kellner",
              "de": "Die Aussicht von den Mauern reicht oft. Innen lohnt sich bei Interesse an Geschichte.",
              "en": "The view from the walls is often enough. Inside is worthwhile if you are interested in history."
            },
            {
              "who": "Gast",
              "de": "Gibt es auch vegetarische Spezialitäten?",
              "en": "Are there also vegetarian specialities?"
            },
            {
              "who": "Kellner",
              "de": "Lebkuchen und Fränkischen Wein. Bratwurst ist Fleisch – das sagen wir ehrlich.",
              "en": "Gingerbread and Franconian wine. Bratwurst is meat – we say that honestly."
            },
            {
              "who": "Gast",
              "de": "Ehrlich ist gut. Zwei Semmeln und Tee.",
              "en": "Honest is good. Two rolls and tea."
            },
            {
              "who": "Kellner",
              "de": "Kommt sofort.",
              "en": "Coming right away."
            }
          ],
          "vocab": [
            {
              "de": "die Adventszeit",
              "en": "Advent"
            },
            {
              "de": "die Mauer",
              "en": "wall"
            },
            {
              "de": "vegetarisch",
              "en": "vegetarian"
            },
            {
              "de": "fränkisch",
              "en": "Franconian"
            },
            {
              "de": "ehrlich",
              "en": "honest"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Burgberg und Bratwurstduft",
          "titleEn": "Between castle hill and sausage smell",
          "lines": [
            {
              "who": "Gast",
              "de": "Nürnberg riecht hier nach Rost und Lebkuchen zugleich. Ist das der Alltag?",
              "en": "Nuremberg here smells of grill and gingerbread at once. Is that everyday life?"
            },
            {
              "who": "Kellner",
              "de": "In der Altstadt ja. Außerhalb wird es normaler – Bäckereien ohne Touristenpreis.",
              "en": "In the old town yes. Outside it gets more normal – bakeries without tourist prices."
            },
            {
              "who": "Gast",
              "de": "Lohnt die Burg bei Regen, wenn die Aussicht fehlt?",
              "en": "Is the castle worth it in rain when the view is missing?"
            },
            {
              "who": "Kellner",
              "de": "Dann eher Museum innen oder ein Café. Nasse Mauern ohne Blick sind schade.",
              "en": "Then rather the museum inside or a café. Wet walls without a view are a pity."
            },
            {
              "who": "Gast",
              "de": "Angenommen, wir kommen im Sommer: Christkindlesmarkt-Ersatz?",
              "en": "Suppose we come in summer: a substitute for the Christmas market?"
            },
            {
              "who": "Kellner",
              "de": "Bratwurst und Burg reichen. Der Markt ist Extra, nicht die Stadt selbst.",
              "en": "Bratwurst and castle are enough. The market is an extra, not the city itself."
            },
            {
              "who": "Gast",
              "de": "Wo sitzen Nürnberger ohne Warteschlange?",
              "en": "Where do Nuremberg people sit without a queue?"
            },
            {
              "who": "Kellner",
              "de": "Ein paar Gassen abseits der Hauptstände. Folgen Sie dem leiseren Rost.",
              "en": "A few alleys off the main stalls. Follow the quieter grill."
            },
            {
              "who": "Gast",
              "de": "Dem leiseren Rost also.",
              "en": "The quieter grill then."
            }
          ],
          "vocab": [
            {
              "de": "zugleich",
              "en": "at once"
            },
            {
              "de": "schade",
              "en": "a pity"
            },
            {
              "de": "der Ersatz",
              "en": "substitute"
            },
            {
              "de": "die Warteschlange",
              "en": "queue"
            },
            {
              "de": "abseits",
              "en": "off / away from"
            }
          ]
        },
        "C1": {
          "title": "Lebkuchen kaufen und Kaiserburg-Öffnung",
          "titleEn": "Buying gingerbread and Kaiserburg opening times",
          "lines": [
            {
              "who": "Kundin",
              "de": "Ich will Lebkuchen, die nach Nürnberg schmecken, nicht nach Flughafen. Worauf achten?",
              "en": "I want gingerbread that tastes of Nuremberg, not of the airport. What should I watch for?"
            },
            {
              "who": "Verkäuferin",
              "de": "Auf das Siegel und die Frische. Zu hart und zu stark parfümiert meiden. Elisenlebkuchen sind oft die feineren.",
              "en": "For the seal and freshness. Avoid ones that are too hard and too heavily perfumed. Elisenlebkuchen are often the finer ones."
            },
            {
              "who": "Kundin",
              "de": "Kaiserburg heute bis wann? Wir kommen erst nach dem Mittagessen.",
              "en": "Kaiserburg until when today? We are only coming after lunch."
            },
            {
              "who": "Verkäuferin",
              "de": "Nachmittag geht meist. Letzter Einlass früher als Schließung – nicht auf die Minute planen.",
              "en": "Afternoon usually works. Last admission is earlier than closing – do not plan to the minute."
            },
            {
              "who": "Kundin",
              "de": "Christkindlesmarkt nur im Winter, klar. Gibt es außerhalb trotzdem Bratwurst vom Rost?",
              "en": "Christkindlesmarkt only in winter, obviously. Is there still grilled bratwurst outside that season?"
            },
            {
              "who": "Verkäuferin",
              "de": "Ja, in der Altstadt an Imbissen. Drei im Weggla sind die kleine Portion – nicht wundern.",
              "en": "Yes, at snack stands in the old town. Three in a roll are the small portion – do not be surprised."
            },
            {
              "who": "Kundin",
              "de": "Dürer-Haus mit Teenager, der wenig Kunst mag?",
              "en": "Dürer House with a teenager who does not like art much?"
            },
            {
              "who": "Verkäuferin",
              "de": "Kurz und mit Geschichte drumherum. Sonst Burg und Stadtmauer – Bewegung hilft mehr als Zwang.",
              "en": "Briefly and with the story around it. Otherwise castle and city wall – movement helps more than compulsion."
            }
          ],
          "vocab": [
            {
              "de": "achten auf",
              "en": "to watch for"
            },
            {
              "de": "parfümiert",
              "en": "perfumed"
            },
            {
              "de": "der Einlass",
              "en": "admission"
            },
            {
              "de": "das Weggla",
              "en": "roll (Nuremberg)"
            },
            {
              "de": "der Zwang",
              "en": "compulsion"
            }
          ]
        },
        "C2": {
          "title": "Nürnberg zwischen Rost, Lebkuchen und Stein",
          "titleEn": "Nuremberg between grill, gingerbread and stone",
          "lines": [
            {
              "who": "Besucher",
              "de": "Die Altstadt ist wiederaufgebaut und trotzdem schwer von Geschichte. Wie balancieren Einheimische das?",
              "en": "The old town is rebuilt and still heavy with history. How do locals balance that?"
            },
            {
              "who": "Wirt",
              "de": "Indem sie beides benennen: Märkte und Museen, Bratwurst und Prozesse. Verdrängen funktioniert hier schlecht.",
              "en": "By naming both: markets and museums, bratwurst and trials. Suppression works poorly here."
            },
            {
              "who": "Besucher",
              "de": "Schäufele sieht aus nach Sonntag. Zu viel für einen Reisemittag?",
              "en": "Schäufele looks like a Sunday dish. Too much for a travel lunch?"
            },
            {
              "who": "Wirt",
              "de": "Für viele ja. Teilen oder abends essen. Mittags reichen die drei Würstchen mit Senf.",
              "en": "For many yes. Share or eat in the evening. At midday the three sausages with mustard are enough."
            },
            {
              "who": "Besucher",
              "de": "Ich habe Angst, nur den weihnachtlichen Teil von Nürnberg zu kennen, obwohl Sommer ist.",
              "en": "I am afraid of only knowing the Christmas part of Nuremberg even though it is summer."
            },
            {
              "who": "Wirt",
              "de": "Dann Burg, Mauern und ein Museum zur Stadtgeschichte. Lebkuchen dürfen trotzdem mit – sie sind nicht nur Dezember.",
              "en": "Then castle, walls and a museum on city history. Gingerbread may still come along – they are not only December."
            },
            {
              "who": "Besucher",
              "de": "Also Stein zuerst, Zucker als Fußnote.",
              "en": "So stone first, sugar as a footnote."
            },
            {
              "who": "Wirt",
              "de": "Fußnote mit Geschmack. Das ist eine akzeptable Hierarchie.",
              "en": "A footnote with flavour. That is an acceptable hierarchy."
            }
          ],
          "vocab": [
            {
              "de": "wiederaufbauen",
              "en": "to rebuild"
            },
            {
              "de": "balancieren",
              "en": "to balance"
            },
            {
              "de": "verdrängen",
              "en": "to suppress / repress"
            },
            {
              "de": "die Fußnote",
              "en": "footnote"
            },
            {
              "de": "die Hierarchie",
              "en": "hierarchy"
            }
          ]
        }
      }
    },
    "duesseldorf": {
      "name": "Düsseldorf",
      "nameEn": "Düsseldorf",
      "state": "DE-NW",
      "tagline": "Capital of North Rhine-Westphalia on the Rhine, known for fashion, art and Altbier.",
      "taglineDe": "Hauptstadt von Nordrhein-Westfalen am Rhein, bekannt für Mode, Kunst und Altbier.",
      "streetView": {
        "img": "images/streets/duesseldorf.jpg",
        "title": "Rheinuferpromenade",
        "titleEn": "Rhine Promenade",
        "briefing": "A broad riverside walk runs along the Rhine with café awnings and the Pegeluhr clock. Across the water the Rheinkniebrücke and Rheinturm mark the skyline.",
        "briefingDe": "An der Rheinuferpromenade gehen Sie am Rhein entlang mit Cafés und Blick auf Brücke und Rheinturm."
      },
      "sights": [
        {
          "name": "Altstadt",
          "en": "Old Town",
          "img": "images/sights/altstadt-duesseldorf.jpg",
          "note": "Old town known as “the longest bar in the world”, full of Altbier pubs.",
          "noteDe": "Altstadt, bekannt als „die längste Theke der Welt“, voller Altbier-Kneipen."
        },
        {
          "name": "Rheinuferpromenade",
          "en": "Rhine promenade",
          "img": "images/sights/rheinuferpromenade.jpg",
          "note": "Riverside walk along the Rhine.",
          "noteDe": "Uferweg entlang des Rheins."
        },
        {
          "name": "Rheinturm",
          "en": "Rhine Tower",
          "img": "images/sights/rheinturm.jpg",
          "note": "240 m TV tower with a viewing platform and revolving restaurant.",
          "noteDe": "240 m hoher Fernsehturm mit Aussichtsplattform und Drehrestaurant."
        },
        {
          "name": "MedienHafen",
          "en": "Media Harbour",
          "img": "images/sights/medienhafen.jpg",
          "note": "Redeveloped harbour with modern architecture, including buildings by Frank Gehry.",
          "noteDe": "Umgestalteter Hafen mit moderner Architektur, darunter Bauten von Frank Gehry."
        }
      ],
      "food": [
        {
          "name": "Altbier",
          "en": "Altbier",
          "img": "images/food/altbier.jpg",
          "note": "Düsseldorf’s copper-coloured top-fermented beer.",
          "noteDe": "Düsseldorfs kupferfarbenes obergäriges Bier."
        },
        {
          "name": "Rheinischer Sauerbraten",
          "en": "Rhenish pot roast",
          "img": "images/food/rheinischer-sauerbraten.jpg",
          "note": "Beef marinated in vinegar and raisins.",
          "noteDe": "Rindfleisch, mariniert in Essig und Rosinen."
        },
        {
          "name": "Senfrostbraten",
          "en": "mustard roast",
          "img": "images/food/senfrostbraten.jpg",
          "note": "Roast beef coated in mustard and breadcrumbs, a Düsseldorf speciality.",
          "noteDe": "Rinderbraten mit Senf und Semmelbröseln, eine Düsseldorfer Spezialität."
        }
      ],
      "conversations": {
        "A1": {
          "title": "In der Altstadt von Düsseldorf",
          "titleEn": "In Düsseldorf’s Old Town",
          "lines": [
            {
              "who": "Kellner",
              "de": "Hallo! Ein Altbier?",
              "en": "Hello! An Altbier?"
            },
            {
              "who": "Gast",
              "de": "Ja, bitte. Und was empfehlen Sie zum Essen?",
              "en": "Yes, please. And what do you recommend to eat?"
            },
            {
              "who": "Kellner",
              "de": "Den Senfrostbraten. Der ist sehr gut.",
              "en": "The mustard roast. It’s very good."
            },
            {
              "who": "Gast",
              "de": "Gut, den nehme ich.",
              "en": "Good, I’ll have that."
            },
            {
              "who": "Kellner",
              "de": "Kommt sofort!",
              "en": "Coming right up!"
            },
            {
              "who": "Gast",
              "de": "Danke schön!",
              "en": "Thank you!"
            }
          ],
          "vocab": [
            {
              "de": "empfehlen",
              "en": "to recommend"
            },
            {
              "de": "zum Essen",
              "en": "to eat"
            },
            {
              "de": "den nehme ich",
              "en": "I’ll have that one"
            },
            {
              "de": "Kommt sofort!",
              "en": "Coming right up!"
            },
            {
              "de": "das Bier",
              "en": "beer"
            },
            {
              "de": "sehr gut",
              "en": "very good"
            }
          ]
        },
        "A2": {
          "title": "Altstadt und Altbier",
          "titleEn": "Old town and Altbier",
          "lines": [
            {
              "who": "Gast",
              "de": "Ein Altbier bitte. Ist das Glas hier immer so klein?",
              "en": "One Altbier please. Is the glass always this small here?"
            },
            {
              "who": "Kellner",
              "de": "Ja, das ist üblich. Dafür kommt das nächste schnell.",
              "en": "Yes, that is usual. In return the next one comes quickly."
            },
            {
              "who": "Gast",
              "de": "Was essen die Leute dazu typischerweise?",
              "en": "What do people typically eat with it?"
            },
            {
              "who": "Kellner",
              "de": "Oft Rheinischen Sauerbraten oder etwas Kleines vom Brett.",
              "en": "Often Rhenish Sauerbraten or something small from a board."
            },
            {
              "who": "Gast",
              "de": "Ist die Königsallee von hier weit?",
              "en": "Is the Königsallee far from here?"
            },
            {
              "who": "Kellner",
              "de": "Zehn Minuten. Erst trinken, dann flanieren – oder umgekehrt.",
              "en": "Ten minutes. First drink, then stroll – or the other way round."
            },
            {
              "who": "Gast",
              "de": "Erst trinken klingt richtig.",
              "en": "First drink sounds right."
            }
          ],
          "vocab": [
            {
              "de": "üblich",
              "en": "usual"
            },
            {
              "de": "typischerweise",
              "en": "typically"
            },
            {
              "de": "das Brett",
              "en": "board"
            },
            {
              "de": "flanieren",
              "en": "to stroll"
            },
            {
              "de": "umgekehrt",
              "en": "the other way round"
            }
          ]
        },
        "B1": {
          "title": "Schlossturm, Altstadt und Einkaufsmeile",
          "titleEn": "Castle tower, old town and shopping avenue",
          "lines": [
            {
              "who": "Gast",
              "de": "Wir waren am Rheinturm. Lohnt sich danach noch die Altstadt zum Essen?",
              "en": "We were at the Rhine Tower. Is the old town still worth it afterwards for food?"
            },
            {
              "who": "Kellner",
              "de": "Unbedingt – hier schmeckt Düsseldorf lokaler als am Turm.",
              "en": "Absolutely – here Düsseldorf tastes more local than at the tower."
            },
            {
              "who": "Gast",
              "de": "Ist Altbier stark? Wir müssen noch zur Königsallee.",
              "en": "Is Altbier strong? We still have to go to the Königsallee."
            },
            {
              "who": "Kellner",
              "de": "Es geht. Ein oder zwei Gläser, dann flanieren Sie sicher.",
              "en": "It is manageable. One or two glasses, then you stroll safely."
            },
            {
              "who": "Gast",
              "de": "Sauerbraten oder etwas Leichteres?",
              "en": "Sauerbraten or something lighter?"
            },
            {
              "who": "Kellner",
              "de": "Sauerbraten ist reichhaltig. Für danach eher ein kleines Brett.",
              "en": "Sauerbraten is rich. For afterwards rather a small board."
            },
            {
              "who": "Gast",
              "de": "Dann ein Brett und ein Alt.",
              "en": "Then a board and an Alt."
            },
            {
              "who": "Kellner",
              "de": "Gute Entscheidung.",
              "en": "Good decision."
            }
          ],
          "vocab": [
            {
              "de": "unbedingt",
              "en": "absolutely"
            },
            {
              "de": "es geht",
              "en": "it is manageable"
            },
            {
              "de": "reichhaltig",
              "en": "rich"
            },
            {
              "de": "die Entscheidung",
              "en": "decision"
            },
            {
              "de": "flanieren",
              "en": "to stroll"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Tresen und Kö",
          "titleEn": "Between the bar and the Königsallee",
          "lines": [
            {
              "who": "Gast",
              "de": "Die Altstadt ist eng und laut. Wird Düsseldorf dadurch unterschätzt?",
              "en": "The old town is narrow and loud. Is Düsseldorf underestimated because of that?"
            },
            {
              "who": "Kellner",
              "de": "Manchmal. Die Kö zeigt die glatte Seite, hier die raue – beides gehört dazu.",
              "en": "Sometimes. The Kö shows the smooth side, here the rough one – both belong."
            },
            {
              "who": "Gast",
              "de": "Sollte man den Rheinturm noch steigen, wenn man die Skyline schon vom Rhein sieht?",
              "en": "Should one still go up the Rhine Tower if one already sees the skyline from the Rhine?"
            },
            {
              "who": "Kellner",
              "de": "Nur bei klarem Wetter und wenig Warteschlange. Sonst reicht das Ufer.",
              "en": "Only in clear weather and with a short queue. Otherwise the bank is enough."
            },
            {
              "who": "Gast",
              "de": "Angenommen, wir wollen kein Shopping: Was statt Königsallee?",
              "en": "Suppose we do not want shopping: what instead of the Königsallee?"
            },
            {
              "who": "Kellner",
              "de": "Rheinuferweg und ein zweites Altbier. Weniger Schaufenster, mehr Stadt.",
              "en": "The Rhine promenade and a second Altbier. Fewer shop windows, more city."
            },
            {
              "who": "Gast",
              "de": "Wo trinken Einheimische ohne Touristenchor?",
              "en": "Where do locals drink without a tourist chorus?"
            },
            {
              "who": "Kellner",
              "de": "Nicht in der lautesten Kneipe an der Ecke – eine Straße weiter wird es normaler.",
              "en": "Not in the loudest pub on the corner – one street further it gets more normal."
            },
            {
              "who": "Gast",
              "de": "Eine Straße weiter also.",
              "en": "One street further then."
            }
          ],
          "vocab": [
            {
              "de": "unterschätzt",
              "en": "underestimated"
            },
            {
              "de": "glatt",
              "en": "smooth"
            },
            {
              "de": "rau",
              "en": "rough"
            },
            {
              "de": "das Ufer",
              "en": "bank / shore"
            },
            {
              "de": "der Chor",
              "en": "chorus"
            }
          ]
        },
        "C1": {
          "title": "Altstadt-Altbier und MedienHafen-Gegenwind",
          "titleEn": "Old-town Altbier and MedienHafen pushback",
          "lines": [
            {
              "who": "Gast",
              "de": "Ein Altbier bitte. Mein Freund will danach nur Königsallee – ich den MedienHafen. Was ist ehrlicher Düsseldorf?",
              "en": "An Altbier please. My friend afterwards only wants Königsallee – I want the MedienHafen. What is more honest Düsseldorf?"
            },
            {
              "who": "Kellner",
              "de": "Beides gehört dazu. KA für Schaufenster, Hafen für neue Fassaden. Die Altstadt dazwischen hält den Charakter.",
              "en": "Both belong. KA for shop windows, harbour for new façades. The old town in between holds the character."
            },
            {
              "who": "Gast",
              "de": "Senfrostbraten – scharf genug, dass ich Wasser brauche?",
              "en": "Mustard roast – sharp enough that I will need water?"
            },
            {
              "who": "Kellner",
              "de": "Kräftig, nicht brutal. Bier passt besser als Wasser-Panik.",
              "en": "Strong, not brutal. Beer fits better than water panic."
            },
            {
              "who": "Gast",
              "de": "Rheinuferpromenade bei dem Wind – lohnt die Jacke?",
              "en": "Rhine promenade in this wind – is the jacket worth it?"
            },
            {
              "who": "Kellner",
              "de": "Ja. Kurzer Weg, großer Horizont. Rheinturm nur, wenn Sie Höhe sammeln wollen.",
              "en": "Yes. Short walk, big horizon. Rhine Tower only if you want to collect height."
            },
            {
              "who": "Gast",
              "de": "Also: Bier und Braten, Promenade, dann entscheidet das Wetter zwischen KA und Hafen.",
              "en": "So: beer and roast, promenade, then the weather decides between KA and harbour."
            },
            {
              "who": "Kellner",
              "de": "Und lassen Sie sich in der Altstadt nicht von der nächsten Kneipe hetzen – eine gute reicht.",
              "en": "And do not let the next pub in the old town rush you – one good one is enough."
            }
          ],
          "vocab": [
            {
              "de": "das Schaufenster",
              "en": "shop window"
            },
            {
              "de": "brutal",
              "en": "brutal"
            },
            {
              "de": "der Horizont",
              "en": "horizon"
            },
            {
              "de": "die Höhe",
              "en": "height"
            },
            {
              "de": "hetzen",
              "en": "to rush"
            }
          ]
        },
        "C2": {
          "title": "Düsseldorf zwischen Schaufenster und Rhein",
          "titleEn": "Düsseldorf between shop window and Rhine",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Königsallee wirkt wie eine Bühne. Wo endet die Aufführung und beginnt die Stadt zum Wohnen?",
              "en": "Königsallee feels like a stage. Where does the performance end and the city for living begin?"
            },
            {
              "who": "Kellnerin",
              "de": "Spätestens am Rhein, oder in Vierteln abseits der Boutiquen. Wer nur Einkaufstüten misst, kennt Düsseldorf nicht.",
              "en": "At the latest by the Rhine, or in districts away from the boutiques. Anyone who only measures shopping bags does not know Düsseldorf."
            },
            {
              "who": "Besucherin",
              "de": "Altbier habe ich unterschätzt – es wirkt schwerer als ein Kölsch.",
              "en": "I underestimated Altbier – it feels heavier than a Kölsch."
            },
            {
              "who": "Kellnerin",
              "de": "Deshalb kleinere Schlucke und kein Wettbewerb mit dem Nachbartisch. Düsseldorf trinkt mit Haltung, nicht mit Stoppuhr.",
              "en": "That is why smaller sips and no competition with the neighbouring table. Düsseldorf drinks with posture, not with a stopwatch."
            },
            {
              "who": "Besucherin",
              "de": "MedienHafen fotografiert sich leicht. Bleibt danach mehr als Architekturglanz?",
              "en": "MedienHafen is easy to photograph. Is there more left afterwards than architectural shine?"
            },
            {
              "who": "Kellnerin",
              "de": "Wenn Sie die alten Hafenreste mitdenken und nicht nur die neuen Spiegelungen. Kontrast ist hier Absicht.",
              "en": "If you also think of the old harbour remnants and not only the new reflections. Contrast is intentional here."
            },
            {
              "who": "Besucherin",
              "de": "Dann gehe ich bewusst ohne Shoppingliste an den Rhein.",
              "en": "Then I will deliberately go to the Rhine without a shopping list."
            },
            {
              "who": "Kellnerin",
              "de": "Nehmen Sie nur die Jacke mit. Der Wind schreibt die bessere Liste.",
              "en": "Just take the jacket. The wind writes the better list."
            }
          ],
          "vocab": [
            {
              "de": "die Aufführung",
              "en": "performance"
            },
            {
              "de": "abseits",
              "en": "away from"
            },
            {
              "de": "der Schluck",
              "en": "sip"
            },
            {
              "de": "die Haltung",
              "en": "posture / attitude"
            },
            {
              "de": "die Spiegelung",
              "en": "reflection"
            }
          ]
        }
      }
    },
    "hanover": {
      "name": "Hannover",
      "nameEn": "Hanover",
      "state": "DE-NI",
      "tagline": "Capital of Lower Saxony, known for its royal gardens and trade fairs.",
      "taglineDe": "Hauptstadt von Niedersachsen, bekannt für ihre königlichen Gärten und Messen.",
      "streetView": {
        "img": "images/streets/hanover.jpg",
        "title": "Opernplatz",
        "titleEn": "Opera Square",
        "briefing": "Opernplatz sits in front of Hanover’s classical opera house. Wide pavements and city traffic meet at this downtown corner; Georgstraße shopping streets continue nearby.",
        "briefingDe": "Am Opernplatz steht das Opernhaus; Straßen und Geschäfte sind nah."
      },
      "sights": [
        {
          "name": "Herrenhäuser Gärten",
          "en": "Herrenhausen Gardens",
          "img": "images/sights/herrenhaeuser-gaerten.jpg",
          "note": "Baroque Great Garden with fountains and a reconstructed palace.",
          "noteDe": "Barocker Großer Garten mit Springbrunnen und einem rekonstruierten Schloss."
        },
        {
          "name": "Neues Rathaus",
          "en": "New Town Hall",
          "img": "images/sights/neues-rathaus-hanover.jpg",
          "note": "Domed town hall in a park, with a lift to the dome and models of the city.",
          "noteDe": "Rathaus mit Kuppel in einem Park, mit Aufzug zur Kuppel und Stadtmodellen."
        },
        {
          "name": "Maschsee",
          "en": "Maschsee lake",
          "img": "images/sights/maschsee.jpg",
          "note": "Artificial lake south of the centre, popular for walking and boating.",
          "noteDe": "Künstlicher See südlich des Zentrums, beliebt zum Spazieren und Bootfahren."
        },
        {
          "name": "Roter Faden",
          "en": "Red Thread",
          "img": "images/sights/roter-faden.jpg",
          "note": "A red line painted on the pavement leading past the main sights.",
          "noteDe": "Eine rote Linie auf dem Pflaster, die an den wichtigsten Sehenswürdigkeiten vorbeiführt."
        }
      ],
      "food": [
        {
          "name": "Braunschweiger Mettwurst",
          "en": "Braunschweig spreadable sausage",
          "img": "images/food/braunschweiger-mettwurst.jpg",
          "note": "Soft smoked sausage from nearby Braunschweig.",
          "noteDe": "Weiche, geräucherte Wurst aus dem nahen Braunschweig."
        },
        {
          "name": "Grünkohl mit Bregenwurst",
          "en": "kale with Bregenwurst",
          "img": "images/food/gruenkohl-mit-bregenwurst.jpg",
          "note": "Kale with the regional Bregenwurst sausage, a winter dish.",
          "noteDe": "Grünkohl mit der regionalen Bregenwurst, ein Wintergericht."
        },
        {
          "name": "Lüttje Lage",
          "en": "Lüttje Lage",
          "note": "Hanover’s combination of a small beer and a shot of Korn schnapps.",
          "noteDe": "Hannovers Kombination aus einem kleinen Bier und einem Glas Korn."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Am Hauptbahnhof Hannover",
          "titleEn": "At Hanover Central Station",
          "lines": [
            {
              "who": "Reisende",
              "de": "Entschuldigung, wie komme ich zu den Herrenhäuser Gärten?",
              "en": "Excuse me, how do I get to the Herrenhausen Gardens?"
            },
            {
              "who": "Passant",
              "de": "Nehmen Sie die Stadtbahn, Linie 4 oder 5.",
              "en": "Take the Stadtbahn, line 4 or 5."
            },
            {
              "who": "Reisende",
              "de": "Wo kann ich ein Ticket kaufen?",
              "en": "Where can I buy a ticket?"
            },
            {
              "who": "Passant",
              "de": "Am Automaten, da vorne links.",
              "en": "At the ticket machine, up ahead on the left."
            },
            {
              "who": "Reisende",
              "de": "Vielen Dank für Ihre Hilfe!",
              "en": "Thank you very much for your help!"
            },
            {
              "who": "Passant",
              "de": "Gern geschehen!",
              "en": "You’re welcome!"
            }
          ],
          "vocab": [
            {
              "de": "der Hauptbahnhof",
              "en": "central station"
            },
            {
              "de": "Wie komme ich zu …?",
              "en": "How do I get to …?"
            },
            {
              "de": "die Stadtbahn",
              "en": "light rail / city train"
            },
            {
              "de": "die Linie",
              "en": "line"
            },
            {
              "de": "der Automat",
              "en": "ticket machine"
            },
            {
              "de": "da vorne",
              "en": "up ahead"
            }
          ]
        },
        "A2": {
          "title": "Am Hauptbahnhof orientieren",
          "titleEn": "Getting oriented at Hanover main station",
          "lines": [
            {
              "who": "Reisende",
              "de": "Entschuldigung, wo ist der Ausgang zur Innenstadt?",
              "en": "Excuse me, where is the exit to the city centre?"
            },
            {
              "who": "Passant",
              "de": "Folgen Sie den Schildern „City/Zentrum“. Die Stadtbahn ist unten.",
              "en": "Follow the signs “City/Zentrum”. The light rail is downstairs."
            },
            {
              "who": "Reisende",
              "de": "Kann ich das Neue Rathaus zu Fuß erreichen?",
              "en": "Can I reach the New Town Hall on foot?"
            },
            {
              "who": "Passant",
              "de": "Ja, etwa fünfzehn Minuten. Oder eine Station mit der Bahn.",
              "en": "Yes, about fifteen minutes. Or one stop by rail."
            },
            {
              "who": "Reisende",
              "de": "Gibt es hier einen Schrank mit Gepäckschließfächern?",
              "en": "Is there a bank of luggage lockers here?"
            },
            {
              "who": "Passant",
              "de": "Ja, im Bahnhof – den Pfeilen „Schließfächer“ nach.",
              "en": "Yes, in the station – follow the “lockers” arrows."
            },
            {
              "who": "Reisende",
              "de": "Vielen Dank!",
              "en": "Thank you very much!"
            }
          ],
          "vocab": [
            {
              "de": "der Ausgang",
              "en": "exit"
            },
            {
              "de": "die Stadtbahn",
              "en": "light rail"
            },
            {
              "de": "zu Fuß",
              "en": "on foot"
            },
            {
              "de": "das Schließfach",
              "en": "locker"
            },
            {
              "de": "der Pfeil",
              "en": "arrow"
            }
          ]
        },
        "B1": {
          "title": "Herrenhäuser Gärten und Stadt",
          "titleEn": "Herrenhausen Gardens and the city",
          "lines": [
            {
              "who": "Reisende",
              "de": "Wir haben nur einen Tag. Rathaus oder Herrenhäuser Gärten zuerst?",
              "en": "We only have one day. Town hall or Herrenhausen Gardens first?"
            },
            {
              "who": "Passant",
              "de": "Bei Sonne die Gärten – die brauchen Tageslicht. Rathaus geht auch später.",
              "en": "In sun the gardens – they need daylight. The town hall also works later."
            },
            {
              "who": "Reisende",
              "de": "Sind die Gärten von hier kompliziert zu erreichen?",
              "en": "Are the gardens complicated to reach from here?"
            },
            {
              "who": "Passant",
              "de": "Mit der Stadtbahn direkt. Steigen Sie nicht zu früh aus.",
              "en": "Directly by light rail. Do not get off too early."
            },
            {
              "who": "Reisende",
              "de": "Zum Essen: Calenberger Pfannenschlag – kennen Sie das?",
              "en": "For food: Calenberger Pfannenschlag – do you know it?"
            },
            {
              "who": "Passant",
              "de": "Ja, in traditionellen Lokalen. Am Bahnhof eher Imbiss.",
              "en": "Yes, in traditional restaurants. At the station rather a snack."
            },
            {
              "who": "Reisende",
              "de": "Dann Gärten und später ein Lokal.",
              "en": "Then gardens and later a restaurant."
            },
            {
              "who": "Passant",
              "de": "So wird Hannover freundlicher.",
              "en": "That way Hanover becomes friendlier."
            }
          ],
          "vocab": [
            {
              "de": "dasselbe",
              "en": "the same"
            },
            {
              "de": "das Tageslicht",
              "en": "daylight"
            },
            {
              "de": "kompliziert",
              "en": "complicated"
            },
            {
              "de": "aussteigen",
              "en": "to get off"
            },
            {
              "de": "traditionell",
              "en": "traditional"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Bahnhofshalle und Barockgarten",
          "titleEn": "Between station hall and baroque garden",
          "lines": [
            {
              "who": "Reisende",
              "de": "Hannover wirkt am Bahnhof unpersönlich. Wird die Stadt danach warmer?",
              "en": "Hanover feels impersonal at the station. Does the city get warmer afterwards?"
            },
            {
              "who": "Passant",
              "de": "Ja. Die Gärten und das Rathaus zeigen eine andere Seite als die Gleise.",
              "en": "Yes. The gardens and the town hall show a different side from the tracks."
            },
            {
              "who": "Reisende",
              "de": "Lohnt das Neue Rathaus innen, oder reicht die Fassade?",
              "en": "Is the New Town Hall worth it inside, or is the façade enough?"
            },
            {
              "who": "Passant",
              "de": "Innen gibt es oft Modelle und Führungen – kurz lohnt es sich.",
              "en": "Inside there are often models and tours – briefly it is worth it."
            },
            {
              "who": "Reisende",
              "de": "Angenommen, es regnet: Gärten streichen?",
              "en": "Suppose it rains: cancel the gardens?"
            },
            {
              "who": "Passant",
              "de": "Die großen Beete leiden unter Regen. Dann eher Museum oder Einkaufspassagen.",
              "en": "The big beds suffer in rain. Then rather a museum or shopping arcades."
            },
            {
              "who": "Reisende",
              "de": "Wo essen Hannoveraner ohne Bahnhofspreis?",
              "en": "Where do Hanoverians eat without station prices?"
            },
            {
              "who": "Passant",
              "de": "Richtung Lister Meile oder Linden – weniger Transit, mehr Nachbarschaft.",
              "en": "Toward Lister Meile or Linden – less transit, more neighbourhood."
            },
            {
              "who": "Reisende",
              "de": "Richtung Linden also – danke.",
              "en": "Toward Linden then – thanks."
            }
          ],
          "vocab": [
            {
              "de": "unpersönlich",
              "en": "impersonal"
            },
            {
              "de": "das Gleis",
              "en": "track"
            },
            {
              "de": "leiden unter",
              "en": "to suffer from"
            },
            {
              "de": "der Transit",
              "en": "transit"
            },
            {
              "de": "die Nachbarschaft",
              "en": "neighbourhood"
            }
          ]
        },
        "C1": {
          "title": "Herrenhäuser Gärten bei wechselhaftem Wetter",
          "titleEn": "Herrenhausen Gardens in changeable weather",
          "lines": [
            {
              "who": "Touristin",
              "de": "Die Herrenhäuser Gärten – bei dem Wolkenwechsel noch sinnvoll, oder werden wir nur nass?",
              "en": "Herrenhausen Gardens – still sensible with these changing clouds, or will we only get wet?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Nehmen Sie Schirm und gehen Sie abschnittsweise. Bei Schauern ins Café oder Gewächshaus ausweichen.",
              "en": "Take an umbrella and go section by section. In showers duck into the café or greenhouse."
            },
            {
              "who": "Touristin",
              "de": "Maschsee danach mit Kind – zu weit zum Laufen?",
              "en": "Maschsee afterwards with a child – too far to walk?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Mit Bahn oder Bus besser. Zu Fuß nur, wenn die Beine noch mitmachen.",
              "en": "Better by train or bus. On foot only if the legs still cooperate."
            },
            {
              "who": "Touristin",
              "de": "Roter Faden auf dem Boden – folgen wir dem blind?",
              "en": "Red thread on the ground – do we follow it blindly?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Als Orientierung ja, als Zwang nein. Überspringen Sie Stationen, wenn das Kind müde ist.",
              "en": "As orientation yes, as compulsion no. Skip stations if the child is tired."
            },
            {
              "who": "Touristin",
              "de": "Lüttje Lage habe ich gelesen – zwei Gläser zugleich?",
              "en": "I read about Lüttje Lage – two glasses at once?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Ja, Bier und Korn. Übungssache; Anfänger stürzen leicht. Kleiner Schluck reicht zur Erklärung.",
              "en": "Yes, beer and schnapps. A matter of practice; beginners spill easily. A small sip is enough for the explanation."
            }
          ],
          "vocab": [
            {
              "de": "wechselhaft",
              "en": "changeable"
            },
            {
              "de": "abschnittsweise",
              "en": "section by section"
            },
            {
              "de": "ausweichen",
              "en": "to duck into / avoid"
            },
            {
              "de": "mitmachen",
              "en": "to cooperate"
            },
            {
              "de": "stürzen",
              "en": "to spill / tip over"
            }
          ]
        },
        "C2": {
          "title": "Hannover jenseits von Umsteigen und Messe",
          "titleEn": "Hanover beyond changing trains and trade fair",
          "lines": [
            {
              "who": "Reisender",
              "de": "Viele kennen Hannover nur vom Bahnhofwechsel. Was entgegnet man, ohne beleidigt zu wirken?",
              "en": "Many know Hanover only from changing trains. What do you reply without seeming offended?"
            },
            {
              "who": "Passantin",
              "de": "Dass Umsteigen kein Charakterurteil ist. Wer aussteigt, findet Gärten, Maschsee und eine Altstadt ohne Dauerposieren.",
              "en": "That changing trains is not a character judgment. Anyone who gets off finds gardens, Maschsee and an old town without constant posing."
            },
            {
              "who": "Reisender",
              "de": "Neues Rathaus mit Kuppelaufzug – Touristenfalle oder fairer Überblick?",
              "en": "New Town Hall with dome lift – tourist trap or fair overview?"
            },
            {
              "who": "Passantin",
              "de": "Fairer Überblick, wenn das Wetter mitspielt. Bei Nebel sparen Sie das Geld und gehen in die Herrenhäuser.",
              "en": "Fair overview if the weather cooperates. In fog save the money and go to Herrenhausen."
            },
            {
              "who": "Reisender",
              "de": "Grünkohl mit Bregenwurst – nur Winter?",
              "en": "Kale with bregenwurst – only winter?"
            },
            {
              "who": "Passantin",
              "de": "Klassisch ja. Außerhalb der Saison wirken erzwungene Kohlgerichte oft traurig.",
              "en": "Classically yes. Out of season, forced kale dishes often seem sad."
            },
            {
              "who": "Reisender",
              "de": "Dann Gärten heute und Bahnhof morgen ohne schlechtes Gewissen.",
              "en": "Then gardens today and the station tomorrow with a clear conscience."
            },
            {
              "who": "Passantin",
              "de": "Genau. Hannover verdient Aussteigen, nicht nur Durchreichen des Gepäcks.",
              "en": "Exactly. Hanover deserves getting off, not only handing luggage through."
            }
          ],
          "vocab": [
            {
              "de": "das Charakterurteil",
              "en": "character judgment"
            },
            {
              "de": "mitspielen",
              "en": "to cooperate"
            },
            {
              "de": "erzwungen",
              "en": "forced"
            },
            {
              "de": "das schlechte Gewissen",
              "en": "guilty conscience"
            },
            {
              "de": "durchreichen",
              "en": "to hand through"
            }
          ]
        }
      }
    },
    "potsdam": {
      "name": "Potsdam",
      "nameEn": "Potsdam",
      "state": "DE-BB",
      "tagline": "Capital of Brandenburg, next to Berlin, with the palaces and parks of Sanssouci.",
      "taglineDe": "Hauptstadt von Brandenburg, neben Berlin, mit den Schlössern und Parks von Sanssouci.",
      "streetView": {
        "img": "images/streets/potsdam.jpg",
        "title": "Terrassen vor Sanssouci",
        "titleEn": "Terraces at Sanssouci",
        "briefing": "From the vineyard terraces you look up at Sanssouci Palace’s yellow Rococo façade. Gravel paths and hedges step down the slope below the palace windows.",
        "briefingDe": "Vor Schloss Sanssouci liegen die Terrassen und die gelbe Fassade ist klar zu sehen."
      },
      "sights": [
        {
          "name": "Schloss Sanssouci",
          "en": "Sanssouci Palace",
          "img": "images/sights/schloss-sanssouci.jpg",
          "note": "Frederick the Great’s summer palace with vineyard terraces; UNESCO-listed.",
          "noteDe": "Das Sommerschloss Friedrichs des Großen mit Weinbergterrassen; UNESCO-Welterbe."
        },
        {
          "name": "Neues Palais",
          "en": "New Palace",
          "img": "images/sights/neues-palais.jpg",
          "note": "Large baroque palace at the west end of Sanssouci Park.",
          "noteDe": "Großes barockes Schloss am Westende des Parks Sanssouci."
        },
        {
          "name": "Holländisches Viertel",
          "en": "Dutch Quarter",
          "img": "images/sights/hollaendisches-viertel.jpg",
          "note": "Quarter of red-brick Dutch-style houses from the 18th century.",
          "noteDe": "Viertel mit roten Backsteinhäusern im holländischen Stil aus dem 18. Jahrhundert."
        },
        {
          "name": "Schloss Cecilienhof",
          "en": "Cecilienhof Palace",
          "img": "images/sights/schloss-cecilienhof.jpg",
          "note": "Site of the 1945 Potsdam Conference.",
          "noteDe": "Ort der Potsdamer Konferenz von 1945."
        }
      ],
      "food": [
        {
          "name": "Beelitzer Spargel",
          "en": "Beelitz asparagus",
          "img": "images/food/beelitzer-spargel.jpg",
          "note": "White asparagus from Beelitz near Potsdam, a protected regional speciality, typically served in spring with hollandaise sauce or butter.",
          "noteDe": "Weißer Spargel aus Beelitz bei Potsdam, eine geschützte regionale Spezialität, im Frühling meist mit Sauce hollandaise oder Butter."
        },
        {
          "name": "Spreewälder Gurken",
          "en": "Spreewald gherkins",
          "img": "images/food/spreewaelder-gurken.jpg",
          "note": "Pickled gherkins from the nearby Spreewald.",
          "noteDe": "Eingelegte Gurken aus dem nahen Spreewald."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Im Park Sanssouci",
          "titleEn": "In Sanssouci Park",
          "lines": [
            {
              "who": "Tourist",
              "de": "Guten Tag! Wo ist das Schloss Sanssouci?",
              "en": "Hello! Where is Sanssouci Palace?"
            },
            {
              "who": "Parkwächterin",
              "de": "Gehen Sie diese Allee entlang, immer geradeaus.",
              "en": "Walk along this avenue, straight ahead."
            },
            {
              "who": "Tourist",
              "de": "Kann man das Schloss von innen sehen?",
              "en": "Can one see the palace inside?"
            },
            {
              "who": "Parkwächterin",
              "de": "Ja, aber nur mit Führung.",
              "en": "Yes, but only with a guided tour."
            },
            {
              "who": "Tourist",
              "de": "Wo kaufe ich Tickets?",
              "en": "Where do I buy tickets?"
            },
            {
              "who": "Parkwächterin",
              "de": "An der Kasse neben dem Schloss.",
              "en": "At the ticket office next to the palace."
            }
          ],
          "vocab": [
            {
              "de": "das Schloss",
              "en": "palace / castle"
            },
            {
              "de": "die Allee",
              "en": "avenue"
            },
            {
              "de": "entlang",
              "en": "along"
            },
            {
              "de": "die Führung",
              "en": "guided tour"
            },
            {
              "de": "die Kasse",
              "en": "ticket office / checkout"
            },
            {
              "de": "von innen",
              "en": "from the inside"
            }
          ]
        },
        "A2": {
          "title": "Im Park Sanssouci",
          "titleEn": "In Sanssouci Park",
          "lines": [
            {
              "who": "Tourist",
              "de": "Entschuldigung, welcher Weg führt zum Schloss Sanssouci?",
              "en": "Excuse me, which path leads to Sanssouci Palace?"
            },
            {
              "who": "Parkwächterin",
              "de": "Den Hauptweg bergauf, den Weinbergterrassen nach.",
              "en": "The main path uphill, follow the vineyard terraces."
            },
            {
              "who": "Tourist",
              "de": "Brauche ich ein Ticket für den Park oder nur fürs Schloss?",
              "en": "Do I need a ticket for the park or only for the palace?"
            },
            {
              "who": "Parkwächterin",
              "de": "Der Park ist frei, das Schloss innen kostenpflichtig.",
              "en": "The park is free; the palace interior requires a ticket."
            },
            {
              "who": "Tourist",
              "de": "Darf man auf dem Rasen picknicken?",
              "en": "May one picnic on the lawn?"
            },
            {
              "who": "Parkwächterin",
              "de": "Auf den gekennzeichneten Flächen ja – bitte Müll mitnehmen.",
              "en": "On the marked areas yes – please take rubbish with you."
            },
            {
              "who": "Tourist",
              "de": "Danke, das war wichtig!",
              "en": "Thanks, that was important!"
            }
          ],
          "vocab": [
            {
              "de": "bergauf",
              "en": "uphill"
            },
            {
              "de": "die Terrasse",
              "en": "terrace"
            },
            {
              "de": "kostenpflichtig",
              "en": "subject to a charge"
            },
            {
              "de": "der Rasen",
              "en": "lawn"
            },
            {
              "de": "gekennzeichnet",
              "en": "marked"
            }
          ]
        },
        "B1": {
          "title": "Schlösser und ein Tag in Potsdam",
          "titleEn": "Palaces and a day in Potsdam",
          "lines": [
            {
              "who": "Tourist",
              "de": "Sanssouci und Neues Palais an einem Tag – ist das realistisch?",
              "en": "Sanssouci and the New Palace in one day – is that realistic?"
            },
            {
              "who": "Parkwächterin",
              "de": "Nur mit früher Ankunft und wenig Verweilen. Sonst eines gründlich.",
              "en": "Only with an early arrival and little lingering. Otherwise one thoroughly."
            },
            {
              "who": "Tourist",
              "de": "Sind die Wege zwischen den Schlössern lang?",
              "en": "Are the paths between the palaces long?"
            },
            {
              "who": "Parkwächterin",
              "de": "Ja, über den Park. Bequeme Schuhe helfen mehr als der Stadtplan.",
              "en": "Yes, across the park. Comfortable shoes help more than the city map."
            },
            {
              "who": "Tourist",
              "de": "Zum Mittag: eher im Park oder in der Innenstadt?",
              "en": "For lunch: rather in the park or in the town centre?"
            },
            {
              "who": "Parkwächterin",
              "de": "Im Park begrenzt. In der Innenstadt mehr Auswahl, auch Königslinsen.",
              "en": "Limited in the park. In the centre more choice, including “royal lentils”."
            },
            {
              "who": "Tourist",
              "de": "Dann Sanssouci gründlich und später essen.",
              "en": "Then Sanssouci thoroughly and eat later."
            },
            {
              "who": "Parkwächterin",
              "de": "So bleibt der Tag königlich und menschlich.",
              "en": "That way the day stays royal and human."
            }
          ],
          "vocab": [
            {
              "de": "realistisch",
              "en": "realistic"
            },
            {
              "de": "verweilen",
              "en": "to linger"
            },
            {
              "de": "bequem",
              "en": "comfortable"
            },
            {
              "de": "begrenzt",
              "en": "limited"
            },
            {
              "de": "die Auswahl",
              "en": "choice"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Weinberg und Touristenstrom",
          "titleEn": "Between vineyard and tourist flow",
          "lines": [
            {
              "who": "Tourist",
              "de": "Sanssouci ist voll. Gibt es Stunden, in denen der Park atmet?",
              "en": "Sanssouci is full. Are there hours when the park breathes?"
            },
            {
              "who": "Parkwächterin",
              "de": "Früh morgens oder spät nachmittags. Mittags gehört er den Gruppen.",
              "en": "Early morning or late afternoon. At midday it belongs to the groups."
            },
            {
              "who": "Tourist",
              "de": "Sollte man das Innere sehen, wenn die Terrassen schon beeindrucken?",
              "en": "Should one see the interior if the terraces already impress?"
            },
            {
              "who": "Parkwächterin",
              "de": "Wenn Sie Rokoko mögen, ja. Sonst reicht oft der Garten als Kunstwerk.",
              "en": "If you like rococo, yes. Otherwise the garden as a work of art is often enough."
            },
            {
              "who": "Tourist",
              "de": "Angenommen, es regnet: Park oder Innenstadt?",
              "en": "Suppose it rains: park or town centre?"
            },
            {
              "who": "Parkwächterin",
              "de": "Kurzer Schlossbesuch innen, dann Stadt. Nasse Kieswege sind mühsam.",
              "en": "A short palace visit inside, then town. Wet gravel paths are tedious."
            },
            {
              "who": "Tourist",
              "de": "Wo essen Potsdamer ohne Schlossblick-Aufpreis?",
              "en": "Where do Potsdam people eat without a palace-view surcharge?"
            },
            {
              "who": "Parkwächterin",
              "de": "Abseits der Hauptallee, in Seitenstraßen der Innenstadt.",
              "en": "Off the main avenue, in side streets of the centre."
            },
            {
              "who": "Tourist",
              "de": "Seitenstraßen – verstanden.",
              "en": "Side streets – understood."
            }
          ],
          "vocab": [
            {
              "de": "atmen",
              "en": "to breathe"
            },
            {
              "de": "das Rokoko",
              "en": "rococo"
            },
            {
              "de": "mühsam",
              "en": "tedious"
            },
            {
              "de": "der Aufpreis",
              "en": "surcharge"
            },
            {
              "de": "die Hauptallee",
              "en": "main avenue"
            }
          ]
        },
        "C1": {
          "title": "Sanssouci-Andrang und Cecilienhof als Ausweich",
          "titleEn": "Sanssouci crowds and Cecilienhof as alternative",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Sanssouci ist voll. Können wir Cecilienhof zuerst machen und den Park später, wenn es leerer wird?",
              "en": "Sanssouci is full. Can we do Cecilienhof first and the park later when it gets emptier?"
            },
            {
              "who": "Parkwächterin",
              "de": "Ja. Cecilienhof ist überschaubarer. Sanssouci-Terrassen gegen Abend oft angenehmer.",
              "en": "Yes. Cecilienhof is more manageable. Sanssouci terraces are often nicer toward evening."
            },
            {
              "who": "Besucherin",
              "de": "Neues Palais noch am selben Tag – Übermut?",
              "en": "New Palace still on the same day – overambitious?"
            },
            {
              "who": "Parkwächterin",
              "de": "Mit gutem Schuhwerk und Pause vielleicht. Sonst von außen und Fotos, innen morgen.",
              "en": "With good footwear and a break maybe. Otherwise from outside and photos; inside tomorrow."
            },
            {
              "who": "Besucherin",
              "de": "Holländisches Viertel zum Kaffee – touristisch überlaufen?",
              "en": "Dutch Quarter for coffee – overrun by tourists?"
            },
            {
              "who": "Parkwächterin",
              "de": "Mittags ja. Früh oder später am Nachmittag besser. Die Fassaden bleiben gleich.",
              "en": "At midday yes. Early or later afternoon better. The façades stay the same."
            },
            {
              "who": "Besucherin",
              "de": "Kind im Buggy: welche Wege im Park sind am glattesten?",
              "en": "Child in a buggy: which paths in the park are the smoothest?"
            },
            {
              "who": "Parkwächterin",
              "de": "Die Hauptachsen. Seitenwege werden sandig und anstrengend für die Räder.",
              "en": "The main axes. Side paths get sandy and hard on the wheels."
            }
          ],
          "vocab": [
            {
              "de": "der Andrang",
              "en": "crowds / rush"
            },
            {
              "de": "überschaubar",
              "en": "manageable"
            },
            {
              "de": "der Übermut",
              "en": "overambition / high spirits"
            },
            {
              "de": "überlaufen",
              "en": "overrun"
            },
            {
              "de": "die Hauptachse",
              "en": "main axis"
            }
          ]
        },
        "C2": {
          "title": "Potsdam nicht im Galopp durch den Park",
          "titleEn": "Potsdam not through the park at a gallop",
          "lines": [
            {
              "who": "Tourist",
              "de": "Ich habe Sanssouci in einer Stunde „gemacht“. Jetzt ärgere ich mich über mich selbst.",
              "en": "I “did” Sanssouci in an hour. Now I am angry at myself."
            },
            {
              "who": "Parkwächterin",
              "de": "Zu Recht. Der Park bestraft Eile mit Erinnerungslücken. Gehen Sie nochmals hinein und setzen sich irgendwo hin, ohne fotografieren zu müssen.",
              "en": "Rightly so. The park punishes haste with memory gaps. Go in again and sit down somewhere without having to take photos."
            },
            {
              "who": "Tourist",
              "de": "Cecilienhof war ruhiger und hat mich mehr beschäftigt als erwartet.",
              "en": "Cecilienhof was quieter and occupied me more than expected."
            },
            {
              "who": "Parkwächterin",
              "de": "Weil Geschichte dort nicht nur ornamental ist. Lassen Sie beides nebeneinander stehen: Rokoko und Konferenz.",
              "en": "Because history there is not only ornamental. Let both stand side by side: rococo and conference."
            },
            {
              "who": "Tourist",
              "de": "Spargel aus Beelitz – lohnt ein Umweg nur zum Essen?",
              "en": "Asparagus from Beelitz – is a detour only to eat worth it?"
            },
            {
              "who": "Parkwächterin",
              "de": "In der Saison ja. Außerhalb essen Sie Gurken aus dem Spreewald und ärgern sich nicht über holzige Stangen.",
              "en": "In season yes. Out of season eat pickles from the Spreewald and do not get angry about woody spears."
            },
            {
              "who": "Tourist",
              "de": "Dann heute sitzen, morgen Palais – ohne Stoppuhr.",
              "en": "Then sit today, palace tomorrow – without a stopwatch."
            },
            {
              "who": "Parkwächterin",
              "de": "Das ist die königlichste Entscheidung, die Sie treffen können.",
              "en": "That is the most royal decision you can make."
            }
          ],
          "vocab": [
            {
              "de": "bestrafen",
              "en": "to punish"
            },
            {
              "de": "die Erinnerungslücke",
              "en": "memory gap"
            },
            {
              "de": "ornamental",
              "en": "ornamental"
            },
            {
              "de": "holzige",
              "en": "woody"
            },
            {
              "de": "die Stoppuhr",
              "en": "stopwatch"
            }
          ]
        }
      }
    },
    "mainz": {
      "name": "Mainz",
      "nameEn": "Mainz",
      "state": "DE-RP",
      "tagline": "Capital of Rhineland-Palatinate on the Rhine, city of Gutenberg and carnival.",
      "taglineDe": "Hauptstadt von Rheinland-Pfalz am Rhein, Stadt Gutenbergs und des Karnevals.",
      "streetView": {
        "img": "images/streets/mainz.jpg",
        "title": "Markt am Dom",
        "titleEn": "Market by the Cathedral",
        "briefing": "Mainz Cathedral’s red sandstone towers rise over the market square. Historic façades frame the plaza; Dom and Markt sit at the heart of the old town.",
        "briefingDe": "Am Markt vor dem Mainzer Dom sehen Sie die roten Türme über dem Platz."
      },
      "sights": [
        {
          "name": "Mainzer Dom",
          "en": "Mainz Cathedral",
          "img": "images/sights/mainzer-dom.jpg",
          "note": "Romanesque imperial cathedral of red sandstone.",
          "noteDe": "Romanischer Kaiserdom aus rotem Sandstein."
        },
        {
          "name": "Gutenberg-Museum",
          "en": "Gutenberg Museum",
          "img": "images/sights/gutenberg-museum.jpg",
          "note": "Museum of printing, with replicas of Gutenberg’s printing press.",
          "noteDe": "Museum der Druckkunst, mit Nachbauten von Gutenbergs Druckerpresse."
        },
        {
          "name": "Augustinerstraße",
          "en": "Augustinerstraße",
          "img": "images/sights/augustinerstrasse.jpg",
          "note": "Old-town lane with shops and wine taverns.",
          "noteDe": "Altstadtgasse mit Läden und Weinstuben."
        },
        {
          "name": "Mainzer Fastnacht",
          "en": "Mainz carnival",
          "img": "images/sights/mainzer-fastnacht.jpg",
          "note": "One of Germany’s biggest carnival celebrations, with a Rose Monday parade.",
          "noteDe": "Eines der größten Karnevalsfeste Deutschlands, mit Rosenmontagszug."
        }
      ],
      "food": [
        {
          "name": "Mainzer Spundekäs",
          "en": "Mainz cheese spread",
          "img": "images/food/mainzer-spundekaes.jpg",
          "note": "Spread of cream cheese, quark, onions and paprika, with pretzels.",
          "noteDe": "Aufstrich aus Frischkäse, Quark, Zwiebeln und Paprika, mit Brezeln."
        },
        {
          "name": "Handkäs mit Musik",
          "en": "sour-milk cheese with onions",
          "img": "images/food/handkaes-mit-musik.jpg",
          "note": "Regional sour-milk cheese with onions and vinegar.",
          "noteDe": "Regionaler Sauermilchkäse mit Zwiebeln und Essig."
        },
        {
          "name": "Rheinhessen-Wein",
          "en": "Rheinhessen wine",
          "img": "images/food/rheinhessen-wein.jpg",
          "note": "Wine from Rheinhessen, Germany’s largest wine region, around Mainz.",
          "noteDe": "Wein aus Rheinhessen, Deutschlands größtem Weinbaugebiet, um Mainz."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Im Gutenberg-Museum",
          "titleEn": "At the Gutenberg Museum",
          "lines": [
            {
              "who": "Besucher",
              "de": "Guten Tag! Zwei Tickets, bitte.",
              "en": "Hello! Two tickets, please."
            },
            {
              "who": "Kassiererin",
              "de": "Zwei Erwachsene? Einen Moment, bitte.",
              "en": "Two adults? One moment, please."
            },
            {
              "who": "Besucher",
              "de": "Ja, zwei Erwachsene. Unsere Tochter ist zwei Jahre alt.",
              "en": "Yes, two adults. Our daughter is two years old."
            },
            {
              "who": "Kassiererin",
              "de": "Hier sind Ihre Tickets.",
              "en": "Here are your tickets."
            },
            {
              "who": "Besucher",
              "de": "Danke! Wo ist die alte Druckerpresse?",
              "en": "Thanks! Where is the old printing press?"
            },
            {
              "who": "Kassiererin",
              "de": "Im Keller, die Treppe hinunter.",
              "en": "In the basement, down the stairs."
            }
          ],
          "vocab": [
            {
              "de": "das Ticket",
              "en": "ticket"
            },
            {
              "de": "Einen Moment, bitte.",
              "en": "One moment, please."
            },
            {
              "de": "Jahre",
              "en": "years"
            },
            {
              "de": "die Druckerpresse",
              "en": "printing press"
            },
            {
              "de": "der Keller",
              "en": "basement / cellar"
            },
            {
              "de": "die Treppe",
              "en": "stairs"
            }
          ]
        },
        "A2": {
          "title": "Im Gutenberg-Museum",
          "titleEn": "At the Gutenberg Museum",
          "lines": [
            {
              "who": "Besucher",
              "de": "Guten Tag! Wo beginnt die Ausstellung zu den frühen Drucken?",
              "en": "Hello! Where does the exhibition on early prints begin?"
            },
            {
              "who": "Kassiererin",
              "de": "Links nach dem Eingang. Audioführer liegen am Counter.",
              "en": "Left after the entrance. Audio guides are at the counter."
            },
            {
              "who": "Besucher",
              "de": "Darf ich fotografieren?",
              "en": "May I take photos?"
            },
            {
              "who": "Kassiererin",
              "de": "Ohne Blitz ja. Manche Originale sind ausgenommen – Schilder beachten.",
              "en": "Without flash yes. Some originals are excluded – watch the signs."
            },
            {
              "who": "Besucher",
              "de": "Gibt es hier auch etwas über den Dom?",
              "en": "Is there also something about the cathedral here?"
            },
            {
              "who": "Kassiererin",
              "de": "Nur kurz. Der Dom selbst ist zwei Minuten zu Fuß.",
              "en": "Only briefly. The cathedral itself is two minutes on foot."
            },
            {
              "who": "Besucher",
              "de": "Danke!",
              "en": "Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "der Druck",
              "en": "print"
            },
            {
              "de": "der Audioführer",
              "en": "audio guide"
            },
            {
              "de": "ausgenommen",
              "en": "excluded"
            },
            {
              "de": "zu Fuß",
              "en": "on foot"
            },
            {
              "de": "das Schild",
              "en": "sign"
            }
          ]
        },
        "B1": {
          "title": "Druckkunst, Dom und Wein",
          "titleEn": "Printmaking, cathedral and wine",
          "lines": [
            {
              "who": "Besucher",
              "de": "Wir wollen Museum und Dom. Reicht der Vormittag?",
              "en": "We want museum and cathedral. Is the morning enough?"
            },
            {
              "who": "Kassiererin",
              "de": "Ja, wenn Sie im Museum nicht jede Vitrine lesen. Der Dom ist nah.",
              "en": "Yes, if you do not read every case in the museum. The cathedral is close."
            },
            {
              "who": "Besucher",
              "de": "Kann man danach Weinprobe machen?",
              "en": "Can one do a wine tasting afterwards?"
            },
            {
              "who": "Kassiererin",
              "de": "In Mainz und an der Rheinhessen-Route ja – besser vorreservieren.",
              "en": "In Mainz and on the Rhenish Hesse route yes – better reserve ahead."
            },
            {
              "who": "Besucher",
              "de": "Zum Mittag: Handkäse oder etwas anderes?",
              "en": "For lunch: hand cheese or something else?"
            },
            {
              "who": "Kassiererin",
              "de": "Handkäse ist eher hessisch; hier oft auch Spundekäs. Beides mutig und gut.",
              "en": "Hand cheese is more Hessian; here also often Spundekäs. Both brave and good."
            },
            {
              "who": "Besucher",
              "de": "Dann Spundekäs nach dem Dom.",
              "en": "Then Spundekäs after the cathedral."
            },
            {
              "who": "Kassiererin",
              "de": "Gute Reihenfolge.",
              "en": "A good order."
            }
          ],
          "vocab": [
            {
              "de": "die Vitrine",
              "en": "display case"
            },
            {
              "de": "vorreservieren",
              "en": "to reserve ahead"
            },
            {
              "de": "mutig",
              "en": "brave"
            },
            {
              "de": "die Reihenfolge",
              "en": "order"
            },
            {
              "de": "Spundekäs",
              "en": "cream cheese spread"
            }
          ]
        },
        "B2": {
          "title": "Buchdruck und Rheinhang",
          "titleEn": "Printing and the Rhine slope",
          "lines": [
            {
              "who": "Besucher",
              "de": "Gutenberg wird hier fast heilig gesprochen. Stört das die Ausstellung?",
              "en": "Gutenberg is almost spoken of as sacred here. Does that hinder the exhibition?"
            },
            {
              "who": "Kassiererin",
              "de": "Nur wenn Gäste nur den Namen suchen. Die Technikgeschichte bleibt nüchtern und stark.",
              "en": "Only if guests only look for the name. The history of technology stays sober and strong."
            },
            {
              "who": "Besucher",
              "de": "Sollte man den Dom besteigen, oder reicht das Schiff?",
              "en": "Should one climb the cathedral, or is the nave enough?"
            },
            {
              "who": "Kassiererin",
              "de": "Das Schiff reicht oft. Türme nur bei Kraft und klarer Sicht.",
              "en": "The nave is often enough. Towers only with energy and clear visibility."
            },
            {
              "who": "Besucher",
              "de": "Angenommen, wir haben Kinder dabei: Museum ja oder nein?",
              "en": "Suppose we have children with us: museum yes or no?"
            },
            {
              "who": "Kassiererin",
              "de": "Ja, mit Spielangeboten – aber kurz halten. Danach besser Rheinpromenade.",
              "en": "Yes, with play options – but keep it short. Afterwards better the Rhine promenade."
            },
            {
              "who": "Besucher",
              "de": "Wo trinken Mainzer ohne Touristenkarte?",
              "en": "Where do Mainz people drink without a tourist map?"
            },
            {
              "who": "Kassiererin",
              "de": "In Weinstuben abseits der Domstraße.",
              "en": "In wine taverns off Domstraße."
            },
            {
              "who": "Besucher",
              "de": "Abseits – notiert.",
              "en": "Off the main street – noted."
            }
          ],
          "vocab": [
            {
              "de": "heilig sprechen",
              "en": "to speak of as sacred"
            },
            {
              "de": "nüchtern",
              "en": "sober"
            },
            {
              "de": "das Schiff",
              "en": "nave"
            },
            {
              "de": "die Kraft",
              "en": "energy"
            },
            {
              "de": "die Weinstube",
              "en": "wine tavern"
            }
          ]
        },
        "C1": {
          "title": "Spundekäs, Fastnacht und Domplatz",
          "titleEn": "Spundekäs, carnival and cathedral square",
          "lines": [
            {
              "who": "Gast",
              "de": "Einen Spundekäs und ein Glas Wein bitte. Fastnacht hier – ist das nur Februar, oder spürt man das Jahr über?",
              "en": "A spundekäs and a glass of wine please. Carnival here – is that only February, or do you feel it all year?"
            },
            {
              "who": "Kellnerin",
              "de": "Höhepunkt im Februar, aber Narren und Rot-Weiß-Blau tauchen früher auf. Außerhalb der Tage ist Mainz ruhiger und klarer.",
              "en": "Peak in February, but fools and red-white-blue appear earlier. Outside those days Mainz is quieter and clearer."
            },
            {
              "who": "Gast",
              "de": "Gutenberg-Museum mit Teenager ohne Buchinteresse?",
              "en": "Gutenberg Museum with a teenager with no interest in books?"
            },
            {
              "who": "Kellnerin",
              "de": "Kurz und mit Druckvorführung, wenn möglich. Sonst Dom und Augustinerstraße zum Bummeln.",
              "en": "Briefly and with a printing demonstration if possible. Otherwise cathedral and Augustinerstraße for strolling."
            },
            {
              "who": "Gast",
              "de": "Handkäs statt Spundekäs – noch strenger?",
              "en": "Hand cheese instead of spundekäs – even stronger?"
            },
            {
              "who": "Kellnerin",
              "de": "Anders streng. Spundekäs ist cremig-würzig; Handkäs ist direkter. Beginnen Sie cremig.",
              "en": "Strict differently. Spundekäs is creamy-spicy; hand cheese is more direct. Start creamy."
            },
            {
              "who": "Gast",
              "de": "Rheinhessen-Wein zum Mitnehmen – trockenen Riesling?",
              "en": "Rheinhessen wine to take away – dry Riesling?"
            },
            {
              "who": "Kellnerin",
              "de": "Ja, lokal und trocken. Süße Mitbringsel schmecken oft nach Flughafen.",
              "en": "Yes, local and dry. Sweet takeaways often taste of the airport."
            }
          ],
          "vocab": [
            {
              "de": "der Höhepunkt",
              "en": "peak"
            },
            {
              "de": "der Narr",
              "en": "fool (carnival)"
            },
            {
              "de": "die Druckvorführung",
              "en": "printing demonstration"
            },
            {
              "de": "bummeln",
              "en": "to stroll"
            },
            {
              "de": "cremig",
              "en": "creamy"
            }
          ]
        },
        "C2": {
          "title": "Mainz zwischen Letter, Dom und Becher",
          "titleEn": "Mainz between letter, cathedral and cup",
          "lines": [
            {
              "who": "Besucher",
              "de": "Gutenberg macht Mainz berühmt. Spüren Einheimische den Druck, immer Druckgeschichte erzählen zu müssen?",
              "en": "Gutenberg makes Mainz famous. Do locals feel pressure always having to tell printing history?"
            },
            {
              "who": "Winzerin",
              "de": "Manchmal. Deshalb wechseln wir gern zu Wein, Dom und Fastnacht – ohne die Letter zu verleugnen.",
              "en": "Sometimes. That is why we gladly switch to wine, cathedral and carnival – without denying the letter."
            },
            {
              "who": "Besucher",
              "de": "Augustinerstraße war laut und voll. Gibt es eine Stunde, in der sie atmet?",
              "en": "Augustinerstraße was loud and full. Is there an hour when it breathes?"
            },
            {
              "who": "Winzerin",
              "de": "Vormittag. Abends ist sie Bühne. Beides okay, wenn Sie es erwarten.",
              "en": "Morning. In the evening it is a stage. Both okay if you expect it."
            },
            {
              "who": "Besucher",
              "de": "Ich habe Spundekäs geliebt und Handkäs gefürchtet. Ist das feige?",
              "en": "I loved spundekäs and feared hand cheese. Is that cowardly?"
            },
            {
              "who": "Winzerin",
              "de": "Nein, das ist Dosierung. Mut ohne Gaumenfreude ist nur Theater.",
              "en": "No, that is dosage. Courage without palate pleasure is only theatre."
            },
            {
              "who": "Besucher",
              "de": "Dann Dom in Ruhe und ein zweites Glas ohne Pflichtprogramm.",
              "en": "Then cathedral in peace and a second glass without a required programme."
            },
            {
              "who": "Winzerin",
              "de": "So bleibt Mainz im Kopf – nicht nur im Souvenirbeutel.",
              "en": "That is how Mainz stays in your head – not only in the souvenir bag."
            }
          ],
          "vocab": [
            {
              "de": "verleugnen",
              "en": "to deny"
            },
            {
              "de": "die Bühne",
              "en": "stage"
            },
            {
              "de": "feige",
              "en": "cowardly"
            },
            {
              "de": "die Dosierung",
              "en": "dosage"
            },
            {
              "de": "die Gaumenfreude",
              "en": "palate pleasure"
            }
          ]
        }
      }
    },
    "saarbruecken": {
      "name": "Saarbrücken",
      "nameEn": "Saarbrücken",
      "state": "DE-SL",
      "tagline": "Capital of Saarland on the Saar, close to the French border.",
      "taglineDe": "Hauptstadt des Saarlandes an der Saar, nahe der französischen Grenze.",
      "streetView": {
        "img": "images/streets/saarbruecken.jpg",
        "title": "Ludwigsplatz an der Ludwigskirche",
        "titleEn": "Ludwigsplatz at Ludwigskirche",
        "briefing": "Baroque Ludwigskirche sits at the centre of Ludwigsplatz, framed by pale classical façades. The open cobbled square gives a quiet street-level view of Saarbrücken’s planned Baroque quarter.",
        "briefingDe": "An der Ludwigskirche steht die barocke Kirche auf dem Ludwigsplatz."
      },
      "sights": [
        {
          "name": "Ludwigskirche",
          "en": "Ludwigskirche",
          "img": "images/sights/ludwigskirche-saarbruecken.jpg",
          "note": "Baroque church on Ludwigsplatz.",
          "noteDe": "Barocke Kirche am Ludwigsplatz."
        },
        {
          "name": "Saarbrücker Schloss",
          "en": "Saarbrücken Castle",
          "img": "images/sights/saarbruecker-schloss.jpg",
          "note": "Castle above the Saar, combining historic and modern architecture.",
          "noteDe": "Schloss über der Saar, mit historischer und moderner Architektur."
        },
        {
          "name": "Alt-Saarbrücken",
          "en": "Old Saarbrücken",
          "img": "images/sights/alt-saarbruecken.jpg",
          "note": "Old town on the left bank of the Saar, with the castle church.",
          "noteDe": "Altstadt am linken Saarufer, mit der Schlosskirche."
        },
        {
          "name": "Völklinger Hütte",
          "en": "Völklingen Ironworks",
          "img": "images/sights/voelklinger-huette.jpg",
          "note": "UNESCO-listed ironworks a short train ride away.",
          "noteDe": "UNESCO-Welterbe: Eisenhütte, eine kurze Zugfahrt entfernt."
        }
      ],
      "food": [
        {
          "name": "Dibbelabbes",
          "en": "potato cake",
          "img": "images/food/dibbelabbes.jpg",
          "note": "Pan-fried grated-potato dish with leek.",
          "noteDe": "In der Pfanne gebratenes Gericht aus geriebenen Kartoffeln mit Lauch."
        },
        {
          "name": "Lyonnaiser",
          "en": "Lyon-style sausage",
          "img": "images/food/lyonnaiser.jpg",
          "note": "Fine sausage typical of the Saarland.",
          "noteDe": "Feine Wurst, typisch für das Saarland."
        },
        {
          "name": "Gefillde",
          "en": "stuffed potato dumplings",
          "img": "images/food/gefillde.jpg",
          "note": "Potato dumplings filled with minced meat, served with bacon sauce.",
          "noteDe": "Kartoffelklöße, gefüllt mit Hackfleisch, mit Specksoße."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Auf dem Wochenmarkt",
          "titleEn": "At the weekly market",
          "lines": [
            {
              "who": "Verkäufer",
              "de": "Hallo! Was darf es sein?",
              "en": "Hello! What can I get you?"
            },
            {
              "who": "Kundin",
              "de": "Ein Kilo Äpfel, bitte. Und etwas Lyoner.",
              "en": "A kilo of apples, please. And some Lyoner sausage."
            },
            {
              "who": "Verkäufer",
              "de": "Gern. Wie viel Lyoner möchten Sie?",
              "en": "Sure. How much Lyoner would you like?"
            },
            {
              "who": "Kundin",
              "de": "Zweihundert Gramm, bitte.",
              "en": "Two hundred grams, please."
            },
            {
              "who": "Verkäufer",
              "de": "Sonst noch etwas?",
              "en": "Anything else?"
            },
            {
              "who": "Kundin",
              "de": "Nein, danke. Was bekommen Sie?",
              "en": "No, thanks. What do I owe you?"
            }
          ],
          "vocab": [
            {
              "de": "der Wochenmarkt",
              "en": "weekly market"
            },
            {
              "de": "ein Kilo",
              "en": "a kilo"
            },
            {
              "de": "die Äpfel",
              "en": "apples"
            },
            {
              "de": "Wie viel …?",
              "en": "How much …?"
            },
            {
              "de": "Gramm",
              "en": "grams"
            },
            {
              "de": "Was bekommen Sie?",
              "en": "What do I owe you? (said by customer)"
            }
          ]
        },
        "A2": {
          "title": "Auf dem Wochenmarkt",
          "titleEn": "At the weekly market",
          "lines": [
            {
              "who": "Kundin",
              "de": "Guten Morgen! Ist die Lyoner von hier?",
              "en": "Good morning! Is the Lyoner sausage from here?"
            },
            {
              "who": "Verkäufer",
              "de": "Ja, regional. Zum Grillen oder für den Salat?",
              "en": "Yes, regional. For grilling or for the salad?"
            },
            {
              "who": "Kundin",
              "de": "Für den Salat. Und wo finde ich Dibbelabbes?",
              "en": "For the salad. And where can I find Dibbelabbes?"
            },
            {
              "who": "Verkäufer",
              "de": "Als Fertiggericht selten auf dem Markt – eher in Gasthäusern.",
              "en": "As a ready meal rarely at the market – rather in inns."
            },
            {
              "who": "Kundin",
              "de": "Können Sie ein Gasthaus nennen?",
              "en": "Can you name an inn?"
            },
            {
              "who": "Verkäufer",
              "de": "In der Nähe der Saar, nicht an der lautesten Ecke.",
              "en": "Near the Saar, not on the loudest corner."
            },
            {
              "who": "Kundin",
              "de": "Danke!",
              "en": "Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "regional",
              "en": "regional"
            },
            {
              "de": "grillen",
              "en": "to grill"
            },
            {
              "de": "das Fertiggericht",
              "en": "ready meal"
            },
            {
              "de": "das Gasthaus",
              "en": "inn"
            },
            {
              "de": "die Saar",
              "en": "the Saar river"
            }
          ]
        },
        "B1": {
          "title": "Markt, Ludwigskirche und Saarschleife",
          "titleEn": "Market, Ludwigskirche and Saar loop",
          "lines": [
            {
              "who": "Kundin",
              "de": "Wir waren an der Ludwigskirche. Lohnt sich danach die Saarschleife noch am selben Tag?",
              "en": "We were at the Ludwigskirche. Is the Saar loop still worth it the same day?"
            },
            {
              "who": "Verkäufer",
              "de": "Nur mit Auto oder Tour. Sonst morgen – sie braucht Ruhe und Aussicht.",
              "en": "Only by car or tour. Otherwise tomorrow – it needs calm and a view."
            },
            {
              "who": "Kundin",
              "de": "Was essen Saarländer unter der Woche?",
              "en": "What do Saarlanders eat on weekdays?"
            },
            {
              "who": "Verkäufer",
              "de": "Oft Lyoner, Kartoffeln, manchmal Dibbelabbes am Wochenende.",
              "en": "Often Lyoner, potatoes, sometimes Dibbelabbes at the weekend."
            },
            {
              "who": "Kundin",
              "de": "Ist der Markt bis mittags geöffnet?",
              "en": "Is the market open until midday?"
            },
            {
              "who": "Verkäufer",
              "de": "Je nach Tag. Fragen Sie die Nachbarstände – wir packen unterschiedlich.",
              "en": "Depending on the day. Ask neighbouring stalls – we pack up at different times."
            },
            {
              "who": "Kundin",
              "de": "Dann noch Lyoner und Brot.",
              "en": "Then more Lyoner and bread."
            },
            {
              "who": "Verkäufer",
              "de": "Gern.",
              "en": "Gladly."
            }
          ],
          "vocab": [
            {
              "de": "dieselbe",
              "en": "the same"
            },
            {
              "de": "die Ruhe",
              "en": "calm"
            },
            {
              "de": "unter der Woche",
              "en": "on weekdays"
            },
            {
              "de": "packen",
              "en": "to pack up"
            },
            {
              "de": "unterschiedlich",
              "en": "differently"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Marktstand und Grenzlage",
          "titleEn": "Between market stall and border location",
          "lines": [
            {
              "who": "Kundin",
              "de": "Saarbrücken fühlt sich französisch und deutsch zugleich an. Merken Sie das am Essen?",
              "en": "Saarbrücken feels French and German at once. Do you notice that in the food?"
            },
            {
              "who": "Verkäufer",
              "de": "Ja – Lyoner, Senf, und Gerichte, die über die Grenze gewandert sind.",
              "en": "Yes – Lyoner, mustard, and dishes that have wandered across the border."
            },
            {
              "who": "Kundin",
              "de": "Sollte man die Ludwigskirche innen sehen?",
              "en": "Should one see the Ludwigskirche inside?"
            },
            {
              "who": "Verkäufer",
              "de": "Wenn offen, ja. Die Schlichtheit überrascht nach dem Marktlärm.",
              "en": "If open, yes. The plainness surprises after the market noise."
            },
            {
              "who": "Kundin",
              "de": "Angenommen, wir haben kein Auto: Saarschleife streichen?",
              "en": "Suppose we have no car: skip the Saar loop?"
            },
            {
              "who": "Verkäufer",
              "de": "Dann Alternativen am Fluss in der Stadt. Die Schleife ist Landschaft, kein Pflichtfoto.",
              "en": "Then alternatives by the river in town. The loop is landscape, not a mandatory photo."
            },
            {
              "who": "Kundin",
              "de": "Wo sitzen Einheimische ohne Reiseführer?",
              "en": "Where do locals sit without a guidebook?"
            },
            {
              "who": "Verkäufer",
              "de": "Kleine Wirtschaften, wo Dibbelabbes nicht als Show serviert wird.",
              "en": "Small inns where Dibbelabbes is not served as a show."
            },
            {
              "who": "Kundin",
              "de": "Ohne Show bitte.",
              "en": "Without a show please."
            }
          ],
          "vocab": [
            {
              "de": "zugleich",
              "en": "at once"
            },
            {
              "de": "wandern",
              "en": "to wander"
            },
            {
              "de": "die Schlichtheit",
              "en": "plainness"
            },
            {
              "de": "die Landschaft",
              "en": "landscape"
            },
            {
              "de": "die Wirtschaft",
              "en": "inn"
            }
          ]
        },
        "C1": {
          "title": "Völklinger Hütte planen und Dibbelabbes testen",
          "titleEn": "Planning Völklingen Ironworks and trying dibbelabbes",
          "lines": [
            {
              "who": "Gast",
              "de": "Wie früh müssen wir zur Völklinger Hütte, um ohne Menschenmassen zu laufen?",
              "en": "How early do we need to get to the Völklingen Ironworks to walk without crowds?"
            },
            {
              "who": "Kellner",
              "de": "Zur Öffnung. Mittags werden Führungsgruppen dichter. Gute Schuhe sind wichtiger als frühes Instagram.",
              "en": "At opening. At midday tour groups get denser. Good shoes matter more than early Instagram."
            },
            {
              "who": "Gast",
              "de": "Dibbelabbes – Kartoffelpuffer-ähnlich?",
              "en": "Dibbelabbes – similar to potato pancakes?"
            },
            {
              "who": "Kellner",
              "de": "Verwandt, aber oft als Pfanne gedacht, herzhafter und mit Speckvariante. Probieren schlägt Vergleichen.",
              "en": "Related, but often conceived as a pan dish, heartier and with a bacon variant. Trying beats comparing."
            },
            {
              "who": "Gast",
              "de": "Ludwigskirche noch am selben Tag nach der Hütte?",
              "en": "Ludwigskirche still on the same day after the Ironworks?"
            },
            {
              "who": "Kellner",
              "de": "Nur wenn die Beine mitmachen. Sonst Schloss und Alt-Saarbrücken kurz, Kirche morgen.",
              "en": "Only if the legs cooperate. Otherwise castle and Alt-Saarbrücken briefly, church tomorrow."
            },
            {
              "who": "Gast",
              "de": "Lyonnaiser als leichtere Alternative?",
              "en": "Lyonnaiser as a lighter alternative?"
            },
            {
              "who": "Kellner",
              "de": "Leichter als Schwenker, ja. Immer noch deftiger Salat – teilen ist erlaubt.",
              "en": "Lighter than schwenker, yes. Still a hearty salad – sharing is allowed."
            }
          ],
          "vocab": [
            {
              "de": "die Menschenmasse",
              "en": "crowd"
            },
            {
              "de": "dicht",
              "en": "dense"
            },
            {
              "de": "herzhaft",
              "en": "hearty"
            },
            {
              "de": "verwandt",
              "en": "related"
            },
            {
              "de": "mitmachen",
              "en": "to cooperate"
            }
          ]
        },
        "C2": {
          "title": "Saarbrücken mit Grenzgeschmack",
          "titleEn": "Saarbrücken with a border taste",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Französische Einflüsse auf der Karte – Marketing oder echter Alltag?",
              "en": "French influences on the menu – marketing or real everyday life?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Alltag. Grenze heißt hier mitkochen, nicht nur mitfotografieren.",
              "en": "Everyday life. Border here means cooking along, not only photographing along."
            },
            {
              "who": "Besucherin",
              "de": "Nach der Hütte war ich müde und beeindruckt zugleich. Brauche ich noch mehr Industrie?",
              "en": "After the Ironworks I was tired and impressed at once. Do I need even more industry?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Nein. Jetzt Stadt und Fluss. Industrie ohne Pause wird zur Kulisse aus Rost.",
              "en": "No. Now town and river. Industry without a break becomes a backdrop of rust."
            },
            {
              "who": "Besucherin",
              "de": "Gefillde kenne ich nicht. Risiko?",
              "en": "I do not know gefillde. Risk?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Kartoffelteigtaschen mit Füllung – überschaubares Risiko, hoher Trostfaktor.",
              "en": "Potato dough pockets with filling – manageable risk, high comfort factor."
            },
            {
              "who": "Besucherin",
              "de": "Dann Gefillde und ein Abend ohne weiteres Denkmal.",
              "en": "Then gefillde and an evening without another monument."
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Perfekt. Denkmäler wirken besser, wenn der Magen nicht mitdiskutiert.",
              "en": "Perfect. Monuments work better when the stomach is not arguing along."
            }
          ],
          "vocab": [
            {
              "de": "der Einfluss",
              "en": "influence"
            },
            {
              "de": "mitkochen",
              "en": "to cook along"
            },
            {
              "de": "zugleich",
              "en": "at once"
            },
            {
              "de": "der Trostfaktor",
              "en": "comfort factor"
            },
            {
              "de": "mitdiskutieren",
              "en": "to argue along"
            }
          ]
        }
      }
    },
    "magdeburg": {
      "name": "Magdeburg",
      "nameEn": "Magdeburg",
      "state": "DE-ST",
      "tagline": "Capital of Saxony-Anhalt on the Elbe, with Germany’s oldest Gothic cathedral.",
      "taglineDe": "Hauptstadt von Sachsen-Anhalt an der Elbe, mit Deutschlands ältestem gotischen Dom.",
      "streetView": {
        "img": "images/streets/magdeburg.jpg",
        "title": "Domplatz",
        "titleEn": "Cathedral Square",
        "briefing": "Magdeburg Cathedral’s twin Gothic towers rise over the wide Domplatz. Light cobbles stretch across the square toward the dark stone nave and spires.",
        "briefingDe": "Am Domplatz erhebt sich der Magdeburger Dom mit zwei gotischen Türmen."
      },
      "sights": [
        {
          "name": "Magdeburger Dom",
          "en": "Magdeburg Cathedral",
          "img": "images/sights/magdeburger-dom.jpg",
          "note": "Gothic cathedral and tomb of Emperor Otto the Great.",
          "noteDe": "Gotischer Dom und Grab Kaiser Ottos des Großen."
        },
        {
          "name": "Grüne Zitadelle",
          "en": "Green Citadel",
          "img": "images/sights/gruene-zitadelle.jpg",
          "note": "The last building designed by Friedensreich Hundertwasser, with pink façades and a golden dome.",
          "noteDe": "Das letzte Gebäude von Friedensreich Hundertwasser, mit rosa Fassaden und goldener Kuppel."
        },
        {
          "name": "Jahrtausendturm",
          "en": "Millennium Tower",
          "img": "images/sights/jahrtausendturm.jpg",
          "note": "Wooden tower in Elbauenpark with exhibitions on science and technology.",
          "noteDe": "Holzturm im Elbauenpark mit Ausstellungen zu Wissenschaft und Technik."
        },
        {
          "name": "Magdeburger Reiter",
          "en": "Magdeburg Horseman",
          "img": "images/sights/magdeburger-reiter.jpg",
          "note": "Medieval equestrian statue, a copy of which stands on the Old Market.",
          "noteDe": "Mittelalterliches Reiterstandbild; eine Kopie steht auf dem Alten Markt."
        }
      ],
      "food": [
        {
          "name": "Bötel mit Lehm und Stroh",
          "en": "Eisbein with pea purée and sauerkraut",
          "img": "images/food/boetel-mit-lehm-und-stroh.jpg",
          "note": "Magdeburg’s humorous name for boiled cured pork knuckle (Eisbein) with pea purée (“Lehm”, clay) and sauerkraut (“Stroh”, straw).",
          "noteDe": "Magdeburgs humorvoller Name für gekochtes gepökeltes Eisbein mit Erbsenpüree („Lehm“) und Sauerkraut („Stroh“)."
        },
        {
          "name": "Baumkuchen",
          "en": "tree cake",
          "img": "images/food/baumkuchen.jpg",
          "note": "Layered spit cake from Salzwedel in the north of the state.",
          "noteDe": "Schichtkuchen vom Spieß aus Salzwedel im Norden des Landes."
        }
      ],
      "conversations": {
        "A1": {
          "title": "In der Grünen Zitadelle",
          "titleEn": "At the Green Citadel",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung, ist das die Grüne Zitadelle?",
              "en": "Excuse me, is that the Green Citadel?"
            },
            {
              "who": "Passant",
              "de": "Ja, das Haus von Hundertwasser.",
              "en": "Yes, the Hundertwasser building."
            },
            {
              "who": "Touristin",
              "de": "Es ist sehr bunt! Kann man hineingehen?",
              "en": "It’s very colourful! Can one go inside?"
            },
            {
              "who": "Passant",
              "de": "Ja, es gibt Geschäfte und ein Café im Hof.",
              "en": "Yes, there are shops and a café in the courtyard."
            },
            {
              "who": "Touristin",
              "de": "Danke schön!",
              "en": "Thank you!"
            },
            {
              "who": "Passant",
              "de": "Bitte schön!",
              "en": "You’re welcome!"
            }
          ],
          "vocab": [
            {
              "de": "bunt",
              "en": "colourful"
            },
            {
              "de": "das Haus",
              "en": "house / building"
            },
            {
              "de": "hineingehen",
              "en": "to go inside"
            },
            {
              "de": "das Geschäft",
              "en": "shop"
            },
            {
              "de": "der Hof",
              "en": "courtyard"
            },
            {
              "de": "Es gibt …",
              "en": "There is / there are …"
            }
          ]
        },
        "A2": {
          "title": "In der Grünen Zitadelle",
          "titleEn": "In the Green Citadel",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung, darf man die Höfe der Grünen Zitadelle einfach betreten?",
              "en": "Excuse me, may one simply enter the courtyards of the Green Citadel?"
            },
            {
              "who": "Passant",
              "de": "Ja, die Höfe sind öffentlich. Bitte ruhig verhalten – Leute wohnen hier.",
              "en": "Yes, the courtyards are public. Please keep quiet – people live here."
            },
            {
              "who": "Touristin",
              "de": "Wo ist der Dom von hier?",
              "en": "Where is the cathedral from here?"
            },
            {
              "who": "Passant",
              "de": "Fünf Minuten zu Fuß, den Schildern nach.",
              "en": "Five minutes on foot, follow the signs."
            },
            {
              "who": "Touristin",
              "de": "Gibt es hier ein Café mit Blick auf die bunten Fassaden?",
              "en": "Is there a café here with a view of the colourful façades?"
            },
            {
              "who": "Passant",
              "de": "Ja, gleich um die Ecke. Nicht das teuerste nehmen.",
              "en": "Yes, just around the corner. Do not take the most expensive one."
            },
            {
              "who": "Touristin",
              "de": "Danke für den Tipp!",
              "en": "Thanks for the tip!"
            }
          ],
          "vocab": [
            {
              "de": "der Hof",
              "en": "courtyard"
            },
            {
              "de": "öffentlich",
              "en": "public"
            },
            {
              "de": "sich verhalten",
              "en": "to behave"
            },
            {
              "de": "bunt",
              "en": "colourful"
            },
            {
              "de": "der Tipp",
              "en": "tip"
            }
          ]
        },
        "B1": {
          "title": "Hundertwasser, Dom und Elbe",
          "titleEn": "Hundertwasser, cathedral and Elbe",
          "lines": [
            {
              "who": "Touristin",
              "de": "Wir wollen Zitadelle und Dom. In welcher Reihenfolge?",
              "en": "We want the Citadel and the cathedral. In which order?"
            },
            {
              "who": "Passant",
              "de": "Zitadelle zuerst – Farben bei Tageslicht – dann Dom.",
              "en": "Citadel first – colours in daylight – then cathedral."
            },
            {
              "who": "Touristin",
              "de": "Ist Magdeburger Bördebraten in der Innenstadt leicht zu finden?",
              "en": "Is Magdeburg Börde roast easy to find in the centre?"
            },
            {
              "who": "Passant",
              "de": "In traditionellen Lokalen ja, nicht an jeder Ecke.",
              "en": "In traditional restaurants yes, not on every corner."
            },
            {
              "who": "Touristin",
              "de": "Kann man an der Elbe spazieren, ohne weit zu laufen?",
              "en": "Can one walk by the Elbe without going far?"
            },
            {
              "who": "Passant",
              "de": "Ja, vom Dom aus sind es nur wenige Minuten.",
              "en": "Yes, from the cathedral it is only a few minutes."
            },
            {
              "who": "Touristin",
              "de": "Dann Zitadelle, Dom, Elbe.",
              "en": "Then Citadel, cathedral, Elbe."
            },
            {
              "who": "Passant",
              "de": "Das ist ein klarer Magdeburg-Tag.",
              "en": "That is a clear Magdeburg day."
            }
          ],
          "vocab": [
            {
              "de": "das Tageslicht",
              "en": "daylight"
            },
            {
              "de": "traditionell",
              "en": "traditional"
            },
            {
              "de": "spazieren",
              "en": "to stroll"
            },
            {
              "de": "klar",
              "en": "clear"
            },
            {
              "de": "die Börde",
              "en": "fertile plain region"
            }
          ]
        },
        "B2": {
          "title": "Zwischen bunten Wänden und Domstein",
          "titleEn": "Between colourful walls and cathedral stone",
          "lines": [
            {
              "who": "Touristin",
              "de": "Die Grüne Zitadelle ist verspielt. Wirkt Magdeburg dadurch unecht?",
              "en": "The Green Citadel is playful. Does Magdeburg feel fake because of that?"
            },
            {
              "who": "Passant",
              "de": "Nein – sie ist ein Kontrast zum Dom. Beides zusammen erklärt die Stadt besser.",
              "en": "No – it is a contrast to the cathedral. Both together explain the city better."
            },
            {
              "who": "Touristin",
              "de": "Sollte man die Zitadelle nur fotografieren oder auch innen gehen?",
              "en": "Should one only photograph the Citadel or also go inside?"
            },
            {
              "who": "Passant",
              "de": "Innen die Höfe lohnen. Es ist Wohnanlage, kein Freizeitpark.",
              "en": "The courtyards inside are worth it. It is a housing complex, not an amusement park."
            },
            {
              "who": "Touristin",
              "de": "Angenommen, es regnet: Dom oder Zitadelle?",
              "en": "Suppose it rains: cathedral or Citadel?"
            },
            {
              "who": "Passant",
              "de": "Dom. Die Farben der Zitadelle brauchen Licht.",
              "en": "Cathedral. The Citadel’s colours need light."
            },
            {
              "who": "Touristin",
              "de": "Wo essen Magdeburger ohne Postkartenladen?",
              "en": "Where do Magdeburg people eat without a postcard shop?"
            },
            {
              "who": "Passant",
              "de": "Seitenstraßen nahe der Elbe, nicht direkt an der Zitadelle.",
              "en": "Side streets near the Elbe, not right at the Citadel."
            },
            {
              "who": "Touristin",
              "de": "Seitenstraßen – gut.",
              "en": "Side streets – good."
            }
          ],
          "vocab": [
            {
              "de": "verspielt",
              "en": "playful"
            },
            {
              "de": "der Kontrast",
              "en": "contrast"
            },
            {
              "de": "die Wohnanlage",
              "en": "housing complex"
            },
            {
              "de": "das Licht",
              "en": "light"
            },
            {
              "de": "der Postkartenladen",
              "en": "postcard shop"
            }
          ]
        },
        "C1": {
          "title": "Dom oder Grüne Zitadelle – Farbenstreit",
          "titleEn": "Cathedral or Green Citadel – colour argument",
          "lines": [
            {
              "who": "Tourist",
              "de": "Mein Partner will nur den Dom, ich die Grüne Zitadelle. Wir haben drei Stunden.",
              "en": "My partner only wants the cathedral; I want the Green Citadel. We have three hours."
            },
            {
              "who": "Passantin",
              "de": "Beides geht, wenn Sie nicht in jeder Ecke verweilen. Dom zuerst für Kühle und Höhe, danach Farbe zum Ausgleich.",
              "en": "Both work if you do not linger in every corner. Cathedral first for coolness and height, then colour for balance."
            },
            {
              "who": "Tourist",
              "de": "Jahrtausendturm im Elbauenpark – noch dazu?",
              "en": "Millennium Tower in Elbauenpark – that as well?"
            },
            {
              "who": "Passantin",
              "de": "Nur mit Extrafahrt. Heute eher weglassen, sonst hetzen Sie nur.",
              "en": "Only with an extra trip. Better leave it out today, otherwise you will only rush."
            },
            {
              "who": "Tourist",
              "de": "Baumkuchen als Mitbringsel – hier frisch?",
              "en": "Baumkuchen as a gift – fresh here?"
            },
            {
              "who": "Passantin",
              "de": "In guten Cafés ja. Nicht die härteste Packung vom Bahnhof nehmen.",
              "en": "In good cafés yes. Do not take the hardest pack from the station."
            },
            {
              "who": "Tourist",
              "de": "Bötel mit Lehm und Stroh – das klingt nach Baustelle. Was ist das?",
              "en": "Bötel with clay and straw – that sounds like a building site. What is it?"
            },
            {
              "who": "Passantin",
              "de": "Kasseler mit Kartoffelpüree und Sauerkraut – der Name ist lokal, der Teller vertraut. Probieren lohnt.",
              "en": "Smoked pork loin with mashed potato and sauerkraut – the name is local, the plate familiar. Trying is worth it."
            }
          ],
          "vocab": [
            {
              "de": "verweilen",
              "en": "to linger"
            },
            {
              "de": "der Ausgleich",
              "en": "balance"
            },
            {
              "de": "weglassen",
              "en": "to leave out"
            },
            {
              "de": "das Mitbringsel",
              "en": "gift to take"
            },
            {
              "de": "vertraut",
              "en": "familiar"
            }
          ]
        },
        "C2": {
          "title": "Magdeburg zwischen Gotik und Buntheit",
          "titleEn": "Magdeburg between Gothic and colourfulness",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Der Dom ist streng. Die Grüne Zitadelle ist verspielt. Wirkt die Stadt dadurch uneinig?",
              "en": "The cathedral is austere. The Green Citadel is playful. Does the city seem divided because of that?"
            },
            {
              "who": "Kellner",
              "de": "Eher ehrlich. Magdeburg zeigt Bruch und Neuanfang nebeneinander – ohne alles glattzubügeln.",
              "en": "Rather honest. Magdeburg shows rupture and new beginning side by side – without ironing everything smooth."
            },
            {
              "who": "Besucherin",
              "de": "Magdeburger Reiter – kurz ansehen oder Kontextmuseum nötig?",
              "en": "Magdeburg Rider – quick look or is a context museum needed?"
            },
            {
              "who": "Kellner",
              "de": "Kurz ansehen reicht für den ersten Besuch. Kontext können Sie nachlesen, wenn das Interesse bleibt.",
              "en": "A quick look is enough for the first visit. You can read up on context if interest remains."
            },
            {
              "who": "Besucherin",
              "de": "Ich neige dazu, bunte Architektur zu unterschätzen und Steine zu überschätzen.",
              "en": "I tend to underestimate colourful architecture and overestimate stone."
            },
            {
              "who": "Kellner",
              "de": "Dann lassen Sie sich von der Zitadelle korrigieren. Farbe kann ernst sein.",
              "en": "Then let the Citadel correct you. Colour can be serious."
            },
            {
              "who": "Besucherin",
              "de": "Und danach Bötel, ohne den Namen zu übersetzen zu versuchen.",
              "en": "And afterwards bötel, without trying to translate the name."
            },
            {
              "who": "Kellner",
              "de": "Beste Strategie. Manche Gerichte erklärt der Löffel besser als das Wörterbuch.",
              "en": "Best strategy. Some dishes the spoon explains better than the dictionary."
            }
          ],
          "vocab": [
            {
              "de": "verspielt",
              "en": "playful"
            },
            {
              "de": "uneinig",
              "en": "divided / in disagreement"
            },
            {
              "de": "glattbügeln",
              "en": "to iron smooth"
            },
            {
              "de": "nachlesen",
              "en": "to read up"
            },
            {
              "de": "korrigieren",
              "en": "to correct"
            }
          ]
        }
      }
    },
    "kiel": {
      "name": "Kiel",
      "nameEn": "Kiel",
      "state": "DE-SH",
      "tagline": "Capital of Schleswig-Holstein on the Baltic, a sailing city and ferry port.",
      "taglineDe": "Hauptstadt von Schleswig-Holstein an der Ostsee, Segelstadt und Fährhafen.",
      "streetView": {
        "img": "images/streets/kiel.jpg",
        "title": "Kiellinie",
        "titleEn": "Kiellinie Promenade",
        "briefing": "The Kiellinie promenade runs along the Kiel Fjord with a waterside path for walkers and cyclists. Boats and the opposite shore sit across the water; benches and railings line the route.",
        "briefingDe": "An der Kiellinie gehen Sie an der Förde entlang auf der Promenade."
      },
      "sights": [
        {
          "name": "Kiellinie",
          "en": "Kiellinie promenade",
          "img": "images/sights/kiellinie.jpg",
          "note": "Waterfront promenade along the Kiel Fjord.",
          "noteDe": "Uferpromenade entlang der Kieler Förde."
        },
        {
          "name": "Kieler Woche",
          "en": "Kiel Week",
          "img": "images/sights/kieler-woche.jpg",
          "note": "One of the world’s largest sailing events, held every June.",
          "noteDe": "Eines der größten Segelereignisse der Welt, jedes Jahr im Juni."
        },
        {
          "name": "Laboe Marine-Ehrenmal",
          "en": "Laboe Naval Memorial",
          "img": "images/sights/laboe-marine-ehrenmal.jpg",
          "note": "Memorial tower at the mouth of the fjord with a view over the Baltic.",
          "noteDe": "Gedenkturm an der Fördemündung mit Blick über die Ostsee."
        },
        {
          "name": "Holstenstraße",
          "en": "Holstenstraße",
          "img": "images/sights/holstenstrasse.jpg",
          "note": "Main shopping street in the city centre.",
          "noteDe": "Haupteinkaufsstraße im Stadtzentrum."
        }
      ],
      "food": [
        {
          "name": "Kieler Sprotten",
          "en": "Kiel sprats",
          "img": "images/food/kieler-sprotten.jpg",
          "note": "Small smoked sprats, a protected regional speciality.",
          "noteDe": "Kleine geräucherte Sprotten, eine geschützte regionale Spezialität."
        },
        {
          "name": "Fischbrötchen",
          "en": "fish sandwich",
          "img": "images/food/fischbroetchen.jpg",
          "note": "Roll with herring or other fish.",
          "noteDe": "Brötchen mit Hering oder anderem Fisch."
        },
        {
          "name": "Rote Grütze",
          "en": "red berry pudding",
          "img": "images/food/rote-gruetze.jpg",
          "note": "Northern German red berry dessert.",
          "noteDe": "Norddeutsche rote Beerennachspeise."
        }
      ],
      "conversations": {
        "A1": {
          "title": "An der Kiellinie",
          "titleEn": "On the Kiellinie promenade",
          "lines": [
            {
              "who": "Lena",
              "de": "Hallo! Schönes Wetter heute, oder?",
              "en": "Hello! Nice weather today, isn’t it?"
            },
            {
              "who": "Jonas",
              "de": "Ja, sehr schön! Sind Sie von hier?",
              "en": "Yes, very nice! Are you from here?"
            },
            {
              "who": "Lena",
              "de": "Ja, ich wohne in Kiel. Und Sie?",
              "en": "Yes, I live in Kiel. And you?"
            },
            {
              "who": "Jonas",
              "de": "Ich bin Tourist. Ich komme aus China.",
              "en": "I’m a tourist. I’m from China."
            },
            {
              "who": "Lena",
              "de": "Willkommen in Kiel! Sehen Sie die Segelboote?",
              "en": "Welcome to Kiel! Do you see the sailing boats?"
            },
            {
              "who": "Jonas",
              "de": "Ja, wunderschön!",
              "en": "Yes, beautiful!"
            }
          ],
          "vocab": [
            {
              "de": "das Wetter",
              "en": "weather"
            },
            {
              "de": "Sind Sie von hier?",
              "en": "Are you from here?"
            },
            {
              "de": "Ich komme aus …",
              "en": "I come from …"
            },
            {
              "de": "das Segelboot",
              "en": "sailing boat"
            },
            {
              "de": "die Förde",
              "en": "fjord (Kiel Fjord)"
            },
            {
              "de": "wunderschön",
              "en": "beautiful"
            }
          ]
        },
        "A2": {
          "title": "An der Kiellinie",
          "titleEn": "On the Kiellinie",
          "lines": [
            {
              "who": "Lena",
              "de": "Jonas, fährt da drüben die Fähre nach Oslo?",
              "en": "Jonas, does the ferry to Oslo leave over there?"
            },
            {
              "who": "Jonas",
              "de": "Nein, das sind Hafenrundfahrten. Die großen Fähren liegen weiter.",
              "en": "No, those are harbour tours. The big ferries are further along."
            },
            {
              "who": "Lena",
              "de": "Sollen wir Labskaus essen oder lieber Fischbrötchen?",
              "en": "Should we eat Labskaus or rather a fish roll?"
            },
            {
              "who": "Jonas",
              "de": "Fischbrötchen jetzt, Labskaus später im Lokal – das ist sättigender.",
              "en": "Fish roll now, Labskaus later in a restaurant – that is more filling."
            },
            {
              "who": "Lena",
              "de": "Ist das Schleswig-Holstein-Haus von hier weit?",
              "en": "Is the Schleswig-Holstein House far from here?"
            },
            {
              "who": "Jonas",
              "de": "Zu Fuß machbar, aber wir können auch den Bus nehmen.",
              "en": "Doable on foot, but we can also take the bus."
            },
            {
              "who": "Lena",
              "de": "Dann erst Fisch, dann schauen wir.",
              "en": "Then fish first, then we will see."
            }
          ],
          "vocab": [
            {
              "de": "die Fähre",
              "en": "ferry"
            },
            {
              "de": "die Hafenrundfahrt",
              "en": "harbour tour"
            },
            {
              "de": "sättigend",
              "en": "filling"
            },
            {
              "de": "machbar",
              "en": "doable"
            },
            {
              "de": "Labskaus",
              "en": "Labskaus hash"
            }
          ]
        },
        "B1": {
          "title": "Förde, Fähre und Labskaus",
          "titleEn": "Fjord, ferry and Labskaus",
          "lines": [
            {
              "who": "Lena",
              "de": "Wir haben den Nachmittag. Kiellinie und dann raus auf die Förde?",
              "en": "We have the afternoon. Kiellinie and then out onto the Förde?"
            },
            {
              "who": "Jonas",
              "de": "Ja, eine kurze Rundfahrt reicht. Danach Labskaus, bevor wir hungrig werden.",
              "en": "Yes, a short tour is enough. Afterwards Labskaus before we get hungry."
            },
            {
              "who": "Lena",
              "de": "Regnet es oft so plötzlich hier?",
              "en": "Does it often rain so suddenly here?"
            },
            {
              "who": "Jonas",
              "de": "Ja, Wind von der Förde. Immer eine Jacke mitnehmen.",
              "en": "Yes, wind from the Förde. Always take a jacket."
            },
            {
              "who": "Lena",
              "de": "Ist Labskaus wirklich mit Rote Bete?",
              "en": "Does Labskaus really have beetroot?"
            },
            {
              "who": "Jonas",
              "de": "Meist ja – und Spiegelei. Klingt seltsam, schmeckt hier richtig.",
              "en": "Usually yes – and a fried egg. Sounds odd, tastes right here."
            },
            {
              "who": "Lena",
              "de": "Dann wage ich es.",
              "en": "Then I will dare it."
            },
            {
              "who": "Jonas",
              "de": "Mutig – und sehr kielisch.",
              "en": "Brave – and very Kiel."
            }
          ],
          "vocab": [
            {
              "de": "die Förde",
              "en": "Förde / fjord inlet"
            },
            {
              "de": "plötzlich",
              "en": "suddenly"
            },
            {
              "de": "die Jacke",
              "en": "jacket"
            },
            {
              "de": "die Rote Bete",
              "en": "beetroot"
            },
            {
              "de": "wagen",
              "en": "to dare"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Seeluft und Hafenarbeit",
          "titleEn": "Between sea air and harbour work",
          "lines": [
            {
              "who": "Lena",
              "de": "Die Kiellinie ist schön, aber touristisch. Wo wird Kiel nüchterner?",
              "en": "The Kiellinie is lovely but touristy. Where does Kiel get more sober?"
            },
            {
              "who": "Jonas",
              "de": "Richtung Gaarden oder in Nebenstraßen – weniger Souvenir, mehr Alltag.",
              "en": "Toward Gaarden or in side streets – less souvenir, more everyday life."
            },
            {
              "who": "Lena",
              "de": "Sollten wir eine lange Fähre nehmen oder reicht die kurze Tour?",
              "en": "Should we take a long ferry or is the short tour enough?"
            },
            {
              "who": "Jonas",
              "de": "Für den ersten Tag reicht kurz. Oslo ist ein anderer Plan.",
              "en": "For the first day short is enough. Oslo is a different plan."
            },
            {
              "who": "Lena",
              "de": "Angenommen, uns wird schwindelig auf dem Wasser?",
              "en": "Suppose we get dizzy on the water?"
            },
            {
              "who": "Jonas",
              "de": "Dann bleiben wir am Ufer und essen Labskaus fest auf dem Stuhl.",
              "en": "Then we stay on the shore and eat Labskaus firmly on a chair."
            },
            {
              "who": "Lena",
              "de": "Wo essen Kieler ohne Fördeblick-Aufpreis?",
              "en": "Where do Kiel people eat without a Förde-view surcharge?"
            },
            {
              "who": "Jonas",
              "de": "Nicht in der ersten Reihe an der Promenade.",
              "en": "Not in the front row on the promenade."
            },
            {
              "who": "Lena",
              "de": "Zweite Reihe also.",
              "en": "Second row then."
            }
          ],
          "vocab": [
            {
              "de": "nüchtern",
              "en": "sober"
            },
            {
              "de": "schwindelig",
              "en": "dizzy"
            },
            {
              "de": "das Ufer",
              "en": "shore"
            },
            {
              "de": "der Aufpreis",
              "en": "surcharge"
            },
            {
              "de": "die Promenade",
              "en": "promenade"
            }
          ]
        },
        "C1": {
          "title": "Kiellinie bei Wind und Kieler-Woche-Timing",
          "titleEn": "Kiellinie in the wind and Kiel Week timing",
          "lines": [
            {
              "who": "Reisende",
              "de": "Ist die Kiellinie heute bei dem Wind noch angenehm, oder nur für Regenjacken-Fans?",
              "en": "Is the Kiellinie still pleasant today in this wind, or only for rain-jacket fans?"
            },
            {
              "who": "Passant",
              "de": "Mit fester Jacke ja. Ohne wird es ein Kampf gegen die Kapuze. Kurze Abschnitte einplanen.",
              "en": "With a sturdy jacket yes. Without it becomes a fight against the hood. Plan short sections."
            },
            {
              "who": "Reisende",
              "de": "Kieler Woche – lohnt eine Reise extra, oder ist die Stadt ohne Festival besser?",
              "en": "Kiel Week – worth a special trip, or is the city better without the festival?"
            },
            {
              "who": "Passant",
              "de": "Extra nur wenn Sie Gedränge mögen. Ohne Woche sehen Sie Hafen und Alltag klarer.",
              "en": "Special trip only if you like crowds. Without the week you see harbour and everyday life more clearly."
            },
            {
              "who": "Reisende",
              "de": "Laboe Marine-Ehrenmal mit Bus – wie lange einplanen?",
              "en": "Laboe Naval Memorial by bus – how long to plan?"
            },
            {
              "who": "Passant",
              "de": "Hin und zurück plus Ausstellung: eher Halbtag als Kurztrip.",
              "en": "There and back plus exhibition: more half a day than a short trip."
            },
            {
              "who": "Reisende",
              "de": "Kieler Sprotten zum Mitnehmen – riechen die im Gepäck?",
              "en": "Kiel sprats to take away – do they smell in the luggage?"
            },
            {
              "who": "Passant",
              "de": "Ja. Dicht verpacken oder gleich essen. Ein Fischbrötchen ist die unkompliziertere Variante.",
              "en": "Yes. Pack tightly or eat right away. Fish roll is the less complicated variant."
            }
          ],
          "vocab": [
            {
              "de": "angenehm",
              "en": "pleasant"
            },
            {
              "de": "die Kapuze",
              "en": "hood"
            },
            {
              "de": "das Gedränge",
              "en": "crowds"
            },
            {
              "de": "der Halbtag",
              "en": "half day"
            },
            {
              "de": "dicht",
              "en": "tightly"
            }
          ]
        },
        "C2": {
          "title": "Kiel als Arbeitsküste, nicht nur Postkarte",
          "titleEn": "Kiel as a working coast, not only a postcard",
          "lines": [
            {
              "who": "Besucher",
              "de": "Viele Fotos zeigen Segel und Sonne. Heute sehe ich Fähren und Grautöne. Ist das die ehrlichere Version?",
              "en": "Many photos show sails and sun. Today I see ferries and shades of grey. Is that the more honest version?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Oft ja. Kiel ist Hafenstadt mit Terminen, nicht nur Kulisse für Regatten.",
              "en": "Often yes. Kiel is a harbour city with appointments, not only a backdrop for regattas."
            },
            {
              "who": "Besucher",
              "de": "Rote Grütze nach Sprotten – lokal üblich oder Speisekartenfantasie?",
              "en": "Red berry pudding after sprats – locally usual or menu fantasy?"
            },
            {
              "who": "Mitarbeiterin",
              "de": "Beides kommt vor. Frisch und nacheinander ist besser als alles auf einem Touristenteller.",
              "en": "Both occur. Fresh and one after the other is better than everything on one tourist plate."
            },
            {
              "who": "Besucher",
              "de": "Ich wollte Holstenstraße bummeln, aber der Wind drängt zum Wasser zurück.",
              "en": "I wanted to stroll Holstenstraße, but the wind pushes me back to the water."
            },
            {
              "who": "Mitarbeiterin",
              "de": "Dann folgen Sie dem Wind. Einkaufen kann warten; die Förde nicht immer.",
              "en": "Then follow the wind. Shopping can wait; the firth cannot always."
            },
            {
              "who": "Besucher",
              "de": "Förde – ich lerne das Wort erst.",
              "en": "Firth – I am only learning the word now."
            },
            {
              "who": "Mitarbeiterin",
              "de": "Gut. Wer Förde sagt statt nur „Meer“, ist schon einen Satz näher an Kiel.",
              "en": "Good. Anyone who says firth instead of only “sea” is already one sentence closer to Kiel."
            }
          ],
          "vocab": [
            {
              "de": "der Grauton",
              "en": "shade of grey"
            },
            {
              "de": "die Regatta",
              "en": "regatta"
            },
            {
              "de": "üblich",
              "en": "usual"
            },
            {
              "de": "drängen",
              "en": "to push / urge"
            },
            {
              "de": "die Förde",
              "en": "firth / fjord-like inlet"
            }
          ]
        }
      }
    },
    "erfurt": {
      "name": "Erfurt",
      "nameEn": "Erfurt",
      "state": "DE-TH",
      "tagline": "Capital of Thuringia, with a medieval old town and the Merchants’ Bridge.",
      "taglineDe": "Hauptstadt von Thüringen, mit mittelalterlicher Altstadt und der Krämerbrücke.",
      "streetView": {
        "img": "images/streets/erfurt.jpg",
        "title": "Krämerbrücke",
        "titleEn": "Merchants’ Bridge",
        "briefing": "On the Krämerbrücke you walk a narrow street between half-timbered shop houses built on the bridge. Flower boxes and shop signs line both sides as if you were on a normal old-town lane.",
        "briefingDe": "Auf der Krämerbrücke gehen Sie zwischen Fachwerkhäusern und kleinen Läden entlang."
      },
      "sights": [
        {
          "name": "Krämerbrücke",
          "en": "Merchants’ Bridge",
          "img": "images/sights/kraemerbruecke.jpg",
          "note": "Medieval bridge over the Gera lined with half-timbered houses and shops.",
          "noteDe": "Mittelalterliche Brücke über die Gera, mit Fachwerkhäusern und Läden bebaut."
        },
        {
          "name": "Erfurter Dom",
          "en": "Erfurt Cathedral",
          "img": "images/sights/erfurter-dom.jpg",
          "note": "Cathedral on Domberg hill next to St. Severus Church.",
          "noteDe": "Dom auf dem Domberg neben der Severikirche."
        },
        {
          "name": "Domplatz",
          "en": "Cathedral Square",
          "img": "images/sights/domplatz-erfurt.jpg",
          "note": "Large square with the cathedral steps, used for festivals.",
          "noteDe": "Großer Platz mit den Domstufen, genutzt für Feste."
        },
        {
          "name": "Zitadelle Petersberg",
          "en": "Petersberg Citadel",
          "img": "images/sights/zitadelle-petersberg.jpg",
          "note": "Large baroque fortress above the old town.",
          "noteDe": "Große barocke Festung über der Altstadt."
        }
      ],
      "food": [
        {
          "name": "Thüringer Rostbratwurst",
          "en": "Thuringian grilled sausage",
          "img": "images/food/thueringer-rostbratwurst.jpg",
          "note": "Grilled sausage with marjoram.",
          "noteDe": "Gegrillte Wurst mit Majoran."
        },
        {
          "name": "Thüringer Klöße",
          "en": "Thuringian dumplings",
          "img": "images/food/thueringer-kloesse.jpg",
          "note": "Potato dumplings served with roasts.",
          "noteDe": "Kartoffelklöße zu Braten."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Auf der Krämerbrücke",
          "titleEn": "On the Merchants’ Bridge",
          "lines": [
            {
              "who": "Tourist",
              "de": "Guten Tag! Wohnen Menschen auf dieser Brücke?",
              "en": "Hello! Do people live on this bridge?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Ja, hier gibt es Häuser und kleine Läden.",
              "en": "Yes, there are houses and small shops here."
            },
            {
              "who": "Tourist",
              "de": "Wie alt ist die Brücke?",
              "en": "How old is the bridge?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Die steinerne Brücke ist aus dem 14. Jahrhundert.",
              "en": "The stone bridge is from the 14th century."
            },
            {
              "who": "Tourist",
              "de": "Unglaublich! Danke für die Information.",
              "en": "Incredible! Thanks for the information."
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Gern! Schauen Sie sich ruhig um.",
              "en": "Sure! Feel free to look around."
            }
          ],
          "vocab": [
            {
              "de": "die Brücke",
              "en": "bridge"
            },
            {
              "de": "der Laden",
              "en": "shop"
            },
            {
              "de": "Wie alt ist …?",
              "en": "How old is …?"
            },
            {
              "de": "das Jahrhundert",
              "en": "century"
            },
            {
              "de": "unglaublich",
              "en": "incredible"
            },
            {
              "de": "sich umschauen",
              "en": "to look around"
            }
          ]
        },
        "A2": {
          "title": "Auf der Krämerbrücke",
          "titleEn": "On the Merchants’ Bridge",
          "lines": [
            {
              "who": "Tourist",
              "de": "Entschuldigung, sind das alles echte Läden auf der Brücke?",
              "en": "Excuse me, are these all real shops on the bridge?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Ja, bewohnte Häuser mit Läden – keine reine Kulisse.",
              "en": "Yes, lived-in houses with shops – not a pure set."
            },
            {
              "who": "Tourist",
              "de": "Darf man oben auf die Brücke oder nur durch die Gasse?",
              "en": "May one go onto the top of the bridge or only through the lane?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Die Gasse ist der Weg. Aussichten gibt es von den Seiten.",
              "en": "The lane is the way. Views are from the sides."
            },
            {
              "who": "Tourist",
              "de": "Haben Sie Thüringer Rostbratwurst zum Mitnehmen?",
              "en": "Do you have Thuringian grilled sausage to take away?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Bei uns Handwerk und Souvenirs – Wurst zwei Stände weiter.",
              "en": "With us crafts and souvenirs – sausage two stalls further."
            },
            {
              "who": "Tourist",
              "de": "Danke, dann gehe ich weiter.",
              "en": "Thanks, then I will go on."
            }
          ],
          "vocab": [
            {
              "de": "bewohnt",
              "en": "lived-in"
            },
            {
              "de": "die Kulisse",
              "en": "set"
            },
            {
              "de": "die Gasse",
              "en": "lane"
            },
            {
              "de": "zum Mitnehmen",
              "en": "to take away"
            },
            {
              "de": "das Handwerk",
              "en": "craft"
            }
          ]
        },
        "B1": {
          "title": "Brücke, Domberg und Wurst",
          "titleEn": "Bridge, cathedral hill and sausage",
          "lines": [
            {
              "who": "Tourist",
              "de": "Krämerbrücke und Domberg an einem Vormittag – schaffen wir das?",
              "en": "Merchants’ Bridge and cathedral hill in one morning – can we manage that?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Ja. Brücke zuerst, dann hoch zum Dom. Die Wege sind kurz, aber steil.",
              "en": "Yes. Bridge first, then up to the cathedral. The paths are short but steep."
            },
            {
              "who": "Tourist",
              "de": "Ist die Brücke abends noch geöffnet?",
              "en": "Is the bridge still open in the evening?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Durchgehen ja. Viele Läden schließen früher.",
              "en": "Walking through yes. Many shops close earlier."
            },
            {
              "who": "Tourist",
              "de": "Wo schmeckt die Rostbratwurst am besten?",
              "en": "Where does the grilled sausage taste best?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Am Stand mit der längsten Schlange der Einheimischen – nicht der lautesten Musik.",
              "en": "At the stall with the longest queue of locals – not the loudest music."
            },
            {
              "who": "Tourist",
              "de": "Schlange der Einheimischen – notiert.",
              "en": "Queue of locals – noted."
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Guten Hunger!",
              "en": "Enjoy your meal!"
            }
          ],
          "vocab": [
            {
              "de": "schaffen",
              "en": "to manage"
            },
            {
              "de": "steil",
              "en": "steep"
            },
            {
              "de": "durchgehen",
              "en": "to walk through"
            },
            {
              "de": "die Schlange",
              "en": "queue"
            },
            {
              "de": "die Einheimischen",
              "en": "locals"
            }
          ]
        },
        "B2": {
          "title": "Zwischen Souvenir und Wohnhaus",
          "titleEn": "Between souvenir and dwelling",
          "lines": [
            {
              "who": "Tourist",
              "de": "Wirkt die Krämerbrücke manchmal wie ein Freilichtmuseum?",
              "en": "Does the Merchants’ Bridge sometimes feel like an open-air museum?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Für Eilige ja. Wer mit Bewohnern spricht, merkt den Unterschied.",
              "en": "For people in a hurry yes. Anyone who speaks with residents notices the difference."
            },
            {
              "who": "Tourist",
              "de": "Sollte man den Dom besteigen oder reicht der Platz?",
              "en": "Should one climb the cathedral or is the square enough?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Der Domplatz beeindruckt schon. Innen lohnt bei Interesse an Geschichte.",
              "en": "The cathedral square already impresses. Inside is worthwhile if you are interested in history."
            },
            {
              "who": "Tourist",
              "de": "Angenommen, es regnet in die Gasse: Was tun?",
              "en": "Suppose it rains into the lane: what to do?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Unter den Überhängen bleiben oder kurz in einen Laden. Die Brücke ist eng, aber deckend.",
              "en": "Stay under the overhangs or briefly enter a shop. The bridge is narrow but covering."
            },
            {
              "who": "Tourist",
              "de": "Wo essen Erfurter ohne Brückenaufpreis?",
              "en": "Where do Erfurt people eat without a bridge surcharge?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Abseits, Richtung Anger – weniger Fachwerkpreis.",
              "en": "Off to the side, toward the Anger – less half-timbering price."
            },
            {
              "who": "Tourist",
              "de": "Richtung Anger also.",
              "en": "Toward the Anger then."
            }
          ],
          "vocab": [
            {
              "de": "eilig",
              "en": "in a hurry"
            },
            {
              "de": "der Domplatz",
              "en": "cathedral square"
            },
            {
              "de": "der Überhang",
              "en": "overhang"
            },
            {
              "de": "deckend",
              "en": "covering"
            },
            {
              "de": "das Fachwerk",
              "en": "half-timbering"
            }
          ]
        },
        "C1": {
          "title": "Krämerbrücke mit Kind und Domplatz-Pause",
          "titleEn": "Krämerbrücke with a child and Domplatz break",
          "lines": [
            {
              "who": "Vater",
              "de": "Auf der Krämerbrücke wird es eng mit dem Kinderwagen. Wann ist weniger los?",
              "en": "On the Krämerbrücke it gets tight with the pram. When is it less busy?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Früh am Morgen oder gegen Abend. Mittags lieber Domplatz zum Toben und danach kurz über die Brücke.",
              "en": "Early morning or toward evening. At midday rather Domplatz for running around and then briefly across the bridge."
            },
            {
              "who": "Vater",
              "de": "Zitadelle Petersberg – zu viel Steigung für heute?",
              "en": "Petersberg Citadel – too much incline for today?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Mit müdem Kind ja. Aussicht lohnt, aber nur mit Restenergie und Snack.",
              "en": "With a tired child yes. The view is worth it, but only with leftover energy and a snack."
            },
            {
              "who": "Vater",
              "de": "Thüringer Rostbratwurst jetzt oder nach dem Dom?",
              "en": "Thuringian roasted bratwurst now or after the cathedral?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Jetzt, solange der Rost heiß ist. Im Dom riechen Senf und Rauch sonst die ganze Andacht.",
              "en": "Now while the grill is hot. Otherwise mustard and smoke will scent the whole devotion in the cathedral."
            },
            {
              "who": "Vater",
              "de": "Klöße am Abend – zu schwer nach dem Laufen?",
              "en": "Dumplings in the evening – too heavy after walking?"
            },
            {
              "who": "Ladenbesitzerin",
              "de": "Eine Portion teilen. Zu zweit voll essen endet oft in früher Nacht.",
              "en": "Share one portion. Eating a full one each often ends in an early night."
            }
          ],
          "vocab": [
            {
              "de": "eng",
              "en": "tight / narrow"
            },
            {
              "de": "toben",
              "en": "to run around / romp"
            },
            {
              "de": "die Restenergie",
              "en": "leftover energy"
            },
            {
              "de": "die Andacht",
              "en": "devotion / quiet service"
            },
            {
              "de": "zu zweit",
              "en": "as a pair"
            }
          ]
        },
        "C2": {
          "title": "Erfurt: wohnen über dem Fluss, nicht nur fotografieren",
          "titleEn": "Erfurt: living over the river, not only photographing",
          "lines": [
            {
              "who": "Besucherin",
              "de": "Die Krämerbrücke ist schön – und voller Objektive. Wie behält man Respekt vor den Leuten, die dort wohnen?",
              "en": "The Krämerbrücke is beautiful – and full of lenses. How do you keep respect for the people who live there?"
            },
            {
              "who": "Passant",
              "de": "Nicht in Fenster leuchten, keine Türen als Kulisse benutzen, und kaufen statt nur zoomen.",
              "en": "Do not shine lights into windows, do not use doors as a backdrop, and buy instead of only zooming."
            },
            {
              "who": "Besucherin",
              "de": "Dom und Severi zusammen wirken mächtig. Braucht man eine Führung?",
              "en": "Cathedral and Severi together look powerful. Do you need a guided tour?"
            },
            {
              "who": "Passant",
              "de": "Für Architekturdetails ja. Für den ersten Eindruck reichen Platz, Stufen und Zeit zum Hinsetzen.",
              "en": "For architectural details yes. For the first impression square, steps and time to sit are enough."
            },
            {
              "who": "Besucherin",
              "de": "Ich habe Bratwurst gegessen und mich gefragt, ob das zu vorhersehbar war.",
              "en": "I ate bratwurst and wondered whether that was too predictable."
            },
            {
              "who": "Passant",
              "de": "Vorhersehbar und trotzdem richtig, wenn sie vom Rost kommt. Abwechslung kann morgen Klöße heißen.",
              "en": "Predictable and still right if it comes from the grill. Variety can be called dumplings tomorrow."
            },
            {
              "who": "Besucherin",
              "de": "Dann heute Brücke mit Rücksicht und Domplatz ohne Checkliste.",
              "en": "Then today bridge with consideration and Domplatz without a checklist."
            },
            {
              "who": "Passant",
              "de": "So bleibt Erfurt Stadt und wird nicht nur Motiv.",
              "en": "That way Erfurt stays a city and does not become only a motif."
            }
          ],
          "vocab": [
            {
              "de": "das Objektiv",
              "en": "lens"
            },
            {
              "de": "leuchten",
              "en": "to shine a light"
            },
            {
              "de": "mächtig",
              "en": "powerful"
            },
            {
              "de": "vorhersehbar",
              "en": "predictable"
            },
            {
              "de": "die Rücksicht",
              "en": "consideration"
            }
          ]
        }
      }
    },
    "schwerin": {
      "name": "Schwerin",
      "nameEn": "Schwerin",
      "state": "DE-MV",
      "tagline": "Capital of Mecklenburg-Vorpommern, a city of lakes with a fairy-tale castle.",
      "taglineDe": "Hauptstadt von Mecklenburg-Vorpommern, eine Seenstadt mit einem Märchenschloss.",
      "streetView": {
        "img": "images/streets/schwerin.jpg",
        "title": "Marktplatz",
        "titleEn": "Market Square",
        "briefing": "Schwerin’s market square is framed by the historic town hall and colourful old-town façades. Cobblestones and café fronts give a street-level feel of the centre near the castle island.",
        "briefingDe": "Am Marktplatz in Schwerin sehen Sie Rathaus und Altstadthäuser um den Platz."
      },
      "sights": [
        {
          "name": "Schweriner Schloss",
          "en": "Schwerin Castle",
          "img": "images/sights/schweriner-schloss.jpg",
          "note": "Romantic palace on an island in the lake; seat of the state parliament.",
          "noteDe": "Romantisches Schloss auf einer Insel im See; Sitz des Landtags."
        },
        {
          "name": "Schlossgarten",
          "en": "Castle Garden",
          "img": "images/sights/schlossgarten-schwerin.jpg",
          "note": "Landscaped gardens behind the castle.",
          "noteDe": "Landschaftsgärten hinter dem Schloss."
        },
        {
          "name": "Schweriner Dom",
          "en": "Schwerin Cathedral",
          "img": "images/sights/schweriner-dom.jpg",
          "note": "Brick Gothic cathedral in the old town.",
          "noteDe": "Backsteingotischer Dom in der Altstadt."
        },
        {
          "name": "Pfaffenteich",
          "en": "Pfaffenteich pond",
          "img": "images/sights/pfaffenteich.jpg",
          "note": "Pond in the city centre, lined with historic buildings.",
          "noteDe": "Teich im Stadtzentrum, umgeben von historischen Gebäuden."
        }
      ],
      "food": [
        {
          "name": "Fischbrötchen",
          "en": "fish sandwich",
          "img": "images/food/fischbroetchen.jpg",
          "note": "Roll with smoked or pickled fish.",
          "noteDe": "Brötchen mit geräuchertem oder eingelegtem Fisch."
        },
        {
          "name": "Mecklenburger Rippenbraten",
          "en": "Mecklenburg roast ribs",
          "img": "images/food/mecklenburger-rippenbraten.jpg",
          "note": "Roast pork belly stuffed with prunes and apples, served with red cabbage and potatoes – a traditional Mecklenburg dish.",
          "noteDe": "Gebratener Schweinebauch, gefüllt mit Pflaumen und Äpfeln, mit Rotkohl und Kartoffeln – ein traditionelles mecklenburgisches Gericht."
        }
      ],
      "conversations": {
        "A1": {
          "title": "Vor dem Schweriner Schloss",
          "titleEn": "In front of Schwerin Castle",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung, können Sie ein Foto von uns machen?",
              "en": "Excuse me, can you take a photo of us?"
            },
            {
              "who": "Passant",
              "de": "Ja, natürlich! Mit dem Schloss?",
              "en": "Yes, of course! With the castle?"
            },
            {
              "who": "Touristin",
              "de": "Ja, bitte. Hier ist die Kamera.",
              "en": "Yes, please. Here is the camera."
            },
            {
              "who": "Passant",
              "de": "Eins, zwei, drei … fertig!",
              "en": "One, two, three … done!"
            },
            {
              "who": "Touristin",
              "de": "Vielen Dank! Das Foto ist toll.",
              "en": "Thank you very much! The photo is great."
            },
            {
              "who": "Passant",
              "de": "Gern geschehen. Viel Spaß noch!",
              "en": "You’re welcome. Enjoy the rest of your day!"
            }
          ],
          "vocab": [
            {
              "de": "das Foto",
              "en": "photo"
            },
            {
              "de": "die Kamera",
              "en": "camera"
            },
            {
              "de": "Können Sie …?",
              "en": "Can you …?"
            },
            {
              "de": "natürlich",
              "en": "of course"
            },
            {
              "de": "fertig",
              "en": "done / finished"
            },
            {
              "de": "toll",
              "en": "great"
            }
          ]
        },
        "A2": {
          "title": "Vor dem Schweriner Schloss",
          "titleEn": "In front of Schwerin Castle",
          "lines": [
            {
              "who": "Touristin",
              "de": "Entschuldigung, kann man das Schloss innen besichtigen?",
              "en": "Excuse me, can one visit the castle inside?"
            },
            {
              "who": "Passant",
              "de": "Ja, es gibt Führungen und Ausstellungen – Kasse im Gebäude.",
              "en": "Yes, there are tours and exhibitions – ticket desk in the building."
            },
            {
              "who": "Touristin",
              "de": "Ist der See rundherum zum Spazieren geeignet?",
              "en": "Is the lake around it good for walking?"
            },
            {
              "who": "Passant",
              "de": "Sehr. Der Schlossgarten und der Weg am Wasser sind schön.",
              "en": "Very. The castle garden and the path by the water are lovely."
            },
            {
              "who": "Touristin",
              "de": "Gibt es hier auch Räucherfisch?",
              "en": "Is there also smoked fish here?"
            },
            {
              "who": "Passant",
              "de": "In der Nähe des Marktes und an manchen Imbissen ja.",
              "en": "Near the market and at some snack stands yes."
            },
            {
              "who": "Touristin",
              "de": "Danke!",
              "en": "Thanks!"
            }
          ],
          "vocab": [
            {
              "de": "die Führung",
              "en": "guided tour"
            },
            {
              "de": "rundherum",
              "en": "around"
            },
            {
              "de": "geeignet",
              "en": "suitable"
            },
            {
              "de": "der Räucherfisch",
              "en": "smoked fish"
            },
            {
              "de": "der Imbiss",
              "en": "snack stand"
            }
          ]
        },
        "B1": {
          "title": "Schloss, Markt und See",
          "titleEn": "Castle, market and lake",
          "lines": [
            {
              "who": "Touristin",
              "de": "Schloss und Altmarkt an einem Tag – zu viel?",
              "en": "Castle and old market in one day – too much?"
            },
            {
              "who": "Passant",
              "de": "Nein. Schloss am Vormittag, Markt und See danach.",
              "en": "No. Castle in the morning, market and lake afterwards."
            },
            {
              "who": "Touristin",
              "de": "Braucht man feste Schuhe für den Schlossgarten?",
              "en": "Does one need sturdy shoes for the castle garden?"
            },
            {
              "who": "Passant",
              "de": "Bequeme reichen. Die Wege sind gepflegt.",
              "en": "Comfortable ones are enough. The paths are well kept."
            },
            {
              "who": "Touristin",
              "de": "Zum Essen: eher Fisch oder etwas Süßes?",
              "en": "For food: rather fish or something sweet?"
            },
            {
              "who": "Passant",
              "de": "Fisch vom See-Umfeld; Süßes am Markt. Beides lokal.",
              "en": "Fish from the lake area; sweets at the market. Both local."
            },
            {
              "who": "Touristin",
              "de": "Dann Fisch zuerst.",
              "en": "Then fish first."
            },
            {
              "who": "Passant",
              "de": "Passt zu Schwerin.",
              "en": "Fits Schwerin."
            }
          ],
          "vocab": [
            {
              "de": "zu viel",
              "en": "too much"
            },
            {
              "de": "bequem",
              "en": "comfortable"
            },
            {
              "de": "gepflegt",
              "en": "well kept"
            },
            {
              "de": "das Umfeld",
              "en": "surroundings"
            },
            {
              "de": "passen zu",
              "en": "to fit"
            }
          ]
        },
        "B2": {
          "title": "Märchenschloss am Alltagsee",
          "titleEn": "Fairy-tale castle on an everyday lake",
          "lines": [
            {
              "who": "Touristin",
              "de": "Das Schloss sieht aus wie aus einem Märchenbuch. Wirkt die Stadt daneben klein?",
              "en": "The castle looks as if from a storybook. Does the town beside it feel small?"
            },
            {
              "who": "Passant",
              "de": "Nur auf Fotos. Am Markt merkt man den Alltag – und der See hält beides zusammen.",
              "en": "Only in photos. At the market you notice everyday life – and the lake holds both together."
            },
            {
              "who": "Touristin",
              "de": "Sollte man jede Ausstellung innen sehen?",
              "en": "Should one see every exhibition inside?"
            },
            {
              "who": "Passant",
              "de": "Nein. Wählen Sie einen Teil und lassen Sie Zeit für den Garten.",
              "en": "No. Choose one part and leave time for the garden."
            },
            {
              "who": "Touristin",
              "de": "Angenommen, es windet stark vom See: Schloss oder Stadt?",
              "en": "Suppose there is a strong wind from the lake: castle or town?"
            },
            {
              "who": "Passant",
              "de": "Innenräume und Markt. Den Uferweg verschieben.",
              "en": "Interiors and market. Postpone the shore path."
            },
            {
              "who": "Touristin",
              "de": "Wo essen Schweriner ohne Schlossblick-Preis?",
              "en": "Where do Schwerin people eat without a castle-view price?"
            },
            {
              "who": "Passant",
              "de": "Seitenstraßen am Markt, nicht direkt an der Seepromenade.",
              "en": "Side streets by the market, not right on the lake promenade."
            },
            {
              "who": "Touristin",
              "de": "Seitenstraßen – danke.",
              "en": "Side streets – thanks."
            }
          ],
          "vocab": [
            {
              "de": "daneben",
              "en": "beside it"
            },
            {
              "de": "wählen",
              "en": "to choose"
            },
            {
              "de": "winden",
              "en": "to blow (wind)"
            },
            {
              "de": "verschieben",
              "en": "to postpone"
            },
            {
              "de": "die Seepromenade",
              "en": "lake promenade"
            }
          ]
        },
        "C1": {
          "title": "Schlossführung oder Garten – Zeitdruck am See",
          "titleEn": "Castle tour or garden – time pressure by the lake",
          "lines": [
            {
              "who": "Touristin",
              "de": "Wir haben neunzig Minuten. Schloss innen oder Schlossgarten und See – was zuerst?",
              "en": "We have ninety minutes. Castle inside or castle garden and lake – what first?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Bei Sonne Garten und Pfaffenteich. Bei Regen innen. Beides in neunzig Minuten wird flach.",
              "en": "In sun garden and Pfaffenteich. In rain inside. Both in ninety minutes becomes shallow."
            },
            {
              "who": "Touristin",
              "de": "Schweriner Dom noch dazwischen?",
              "en": "Schwerin Cathedral in between as well?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Nur von außen kurz. Der Turm braucht extra Zeit und gute Beine.",
              "en": "Only briefly from outside. The tower needs extra time and good legs."
            },
            {
              "who": "Touristin",
              "de": "Zum Mittag Fischbrötchen am Wasser – trotz Wind?",
              "en": "For lunch a fish roll by the water – despite the wind?"
            },
            {
              "who": "Mitarbeiter",
              "de": "Mit Jacke ja. Sonst Rippenbraten drinnen, wenn Sie Wärme wollen.",
              "en": "With a jacket yes. Otherwise rib roast indoors if you want warmth."
            },
            {
              "who": "Touristin",
              "de": "Also: Garten jetzt, Schlossfoto, Domfassade, essen – Innenräume streichen wir.",
              "en": "So: garden now, castle photo, cathedral façade, eat – we will drop the interiors."
            },
            {
              "who": "Mitarbeiter",
              "de": "Guter Schnitt. Das Schloss sieht vom Garten aus ohnehin überzeugend aus.",
              "en": "Good cut. The castle looks convincing from the garden anyway."
            }
          ],
          "vocab": [
            {
              "de": "flach",
              "en": "shallow / flat"
            },
            {
              "de": "extra",
              "en": "extra"
            },
            {
              "de": "trotz",
              "en": "despite"
            },
            {
              "de": "streichen",
              "en": "to drop / cut"
            },
            {
              "de": "überzeugend",
              "en": "convincing"
            }
          ]
        },
        "C2": {
          "title": "Schwerin: Märchenschloss und Arbeitsalltag am Wasser",
          "titleEn": "Schwerin: fairy-tale castle and everyday work by the water",
          "lines": [
            {
              "who": "Gast",
              "de": "Das Schloss sieht aus wie aus einem Bilderbuch. Wann kippt der Eindruck ins Klischee?",
              "en": "The castle looks like something from a picture book. When does the impression tip into cliché?"
            },
            {
              "who": "Kellnerin",
              "de": "Wenn Sie nur Gold und Türmchen sammeln und den See als Hintergrund ignorieren. Schwerin arbeitet am Wasser, nicht nur posiert.",
              "en": "When you only collect gold and little towers and ignore the lake as background. Schwerin works on the water, not only poses."
            },
            {
              "who": "Gast",
              "de": "Mecklenburger Rippenbraten nach dem Spaziergang – zu deftig?",
              "en": "Mecklenburg rib roast after the walk – too hearty?"
            },
            {
              "who": "Kellnerin",
              "de": "Nach Wind und Weg oft genau richtig. Teilen ist trotzdem keine Schande.",
              "en": "After wind and path often exactly right. Sharing is still no shame."
            },
            {
              "who": "Gast",
              "de": "Ich habe wenig Zeit und Angst, nur das Schloss abzuhaken.",
              "en": "I have little time and am afraid of only ticking off the castle."
            },
            {
              "who": "Kellnerin",
              "de": "Dann lassen Sie bewusst zehn Minuten am Pfaffenteich ohne Foto. Das rettet den Besuch vor einer reinen Liste zum Abhaken.",
              "en": "Then deliberately leave ten minutes at the Pfaffenteich without a photo. That saves the visit from a pure list to tick off."
            },
            {
              "who": "Gast",
              "de": "Zehn Minuten ohne Auftrag. Das versuche ich.",
              "en": "Ten minutes without a brief. I will try that."
            },
            {
              "who": "Kellnerin",
              "de": "Und essen Sie den Fisch, bevor er kalt wird – Märchen warten, Frittierfett nicht.",
              "en": "And eat the fish before it gets cold – fairy tales wait; frying fat does not."
            }
          ],
          "vocab": [
            {
              "de": "das Bilderbuch",
              "en": "picture book"
            },
            {
              "de": "kippen",
              "en": "to tip"
            },
            {
              "de": "die Schande",
              "en": "shame"
            },
            {
              "de": "abhaken",
              "en": "to tick off"
            },
            {
              "de": "das Frittierfett",
              "en": "frying fat"
            }
          ]
        }
      }
    }
  };

  window.GG_DATA = { states: STATES, cities: CITIES };
})();
