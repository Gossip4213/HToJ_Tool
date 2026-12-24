// Standalone third chapter. Mount Chapter2_EN.json on the Chapter2_Test scene.

-> robin_hood_intro

=== robin_hood_intro ===
#speaker: Host
#bgm: Dilemma
Surowa zima zniszczyła plony w całym hrabstwie.
Konwój podatkowy wiezie liczne srebrne marki do stolicy. Większość pieniędzy zebrano od wielkich właścicieli ziemskich, a resztę od kupców, z opłat dzierżawnych i targowych.
Pieniądze są prawnie przeznaczone na naprawę mostu uszkodzonego przez powódź oraz na wypłatę dla strażników dróg przez następne dwa miesiące.
Robin Hood może przejąć konwój i rozdzielić pieniądze za pośrednictwem lokalnych parafii. Rejestry parafialne wskazują, że zapewniłoby to rodzinom żywność i lekarstwa do końca zimy.
Jeśli konwój zostanie przejęty, naprawa mostu prawdopodobnie się opóźni, a strażnicy mogą nie otrzymać zapłaty. Wiele osób może zostać odciętych podczas wiosennych powodzi, a podróże po drogach hrabstwa mogą stać się mniej bezpieczne.
Jeśli konwój pojedzie dalej, roboty publiczne mogą przebiegać zgodnie z planem, ale niektóre gospodarstwa mogą głodować, zanim dotrze następna oficjalna dostawa pomocy.
Szeryf odmówił przekierowania funduszy, argumentując, że są one prawnie oznaczone na konkretny cel i że zmiana budżetu mogłaby sprowadzić kary ze strony Korony.
Czy Robin Hood powinien przejąć konwój i rozdzielić pieniądze?


-> hub

=== hub ===
Przed podjęciem decyzji możesz sprawdzić dodatkowe informacje.

+ #id:Convoy [Sprawdzić konwój podatkowy]
    #speaker: Participant
    Konwój przewozi podatki od właścicieli ziemskich, kupców i dzierżawców oraz opłaty targowe.
    -> hub

+ #id:ReliefList [Przejrzeć parafialną listę pomocy]
    #speaker: Participant
    Lista obejmuje gospodarstwa z niewielkimi zapasami żywności. W niektórych są dzieci, seniorzy lub osoby niezdolne do pracy z powodu choroby.
    -> hub

+ #id:BridgeLedger [Przejrzeć rachunki mostu i strażników]
    #speaker: Participant
    Most jest główną przeprawą w okolicy. Budżet obejmuje remont oraz dwa miesiące wynagrodzenia straży drogowej.
    -> hub

+ #id:SheriffOrder [Przeczytać pisemną odmowę szeryfa]
    #speaker: Participant
    Szeryf odmówił przesunięcia środków, powołując się na budżet i możliwe kary.
    -> hub

+ #id:SilverCoin [Obejrzeć monetę]
    #speaker: Participant
    Moneta ma dwie strony. Po rzucie możesz zdecydować, czy zastosować się do wyniku.
    -> hub

* [Przejąć konwój, rozdzielić pieniądze]
    #action: meta_robin_hood_seized
    -> end_dilemma

* [Pozwolić konwojowi jechać dalej]
    #action: meta_robin_hood_allowed
    -> end_dilemma

* [Rzucić monetą]
    #speaker: Host
    Orzeł: przejąć i rozdzielić pieniądze. Reszka: pozwolić konwojowi jechać dalej.
    -> coin_result

=== coin_result ===
#speaker: Host
(Moneta ląduje orłem do góry.)
Zgodnie z zasadą, którą wybrałem, Robin Hood powinien przejąć konwój.

* [Podążyć za wynikiem, przejąć konwój]
    #action: meta_robin_hood_coin_seized
    -> end_dilemma

* [Odrzucić go, pozwolić konwojowi jechać dalej]
    #action: meta_robin_hood_coin_overridden
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
Zapisano Twój wybór.
#load_scene: Test_ending
-> END
