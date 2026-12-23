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
    Konwój przewozi pieniądze zebrane zgodnie z prawem hrabstwa.
    Niektórzy płatnicy mogą udźwignąć stratę. Inni to drobni kupcy i dzierżawcy, którzy już zapłacili więcej, niż mogli łatwo oddać.
    -> hub

+ #id:ReliefList [Przejrzeć parafialną listę pomocy]
    #speaker: Participant
    Lista zawiera gospodarstwa, którym zostało niewiele jedzenia. W kilku są dzieci, osoby starsze albo mieszkańcy zbyt chorzy, by pracować.
    Szacunki są wiarygodne, ale rozdanie pieniędzy teraz nie stworzyłoby trwałego systemu pomocy.
    -> hub

+ #id:BridgeLedger [Przejrzeć rachunki mostu i strażników]
    #speaker: Participant
    Most jest główną drogą dla miejscowej ludności. Inżynierowie ostrzegają, że kolejna powódź może uczynić go nieprzejezdnym bez napraw.
    Strażnicy chronią kupców i podróżnych, choć ich służba pomaga także egzekwować ten sam system podatkowy, któremu sprzeciwia się Robin Hood.
    -> hub

+ #id:SheriffOrder [Przeczytać pisemną odmowę szeryfa]
    #speaker: Participant
    Szeryf postępuje zgodnie z legalnym budżetem i mógłby zostać usunięty lub ukarany za jego przekierowanie.
    Jego odmowa chroni porządek instytucjonalny, ale nie zapewnia na czas pomocy gospodarstwom wymienionym na liście.
    -> hub

+ #id:SilverCoin [Obejrzeć monetę]
    #speaker: Participant
    Moneta mogłaby wybrać między natychmiastową pomocą a przypisanymi robotami publicznymi, nie faworyzując żadnej strony.
    Nie potrafiłaby wyjaśnić, dlaczego przegrane roszczenie ma ponieść koszt.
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
