-> chapter1_intro

=== chapter1_intro ===
#speaker: Host
#bgm: Dilemma
Kobieta umiera na rzadki nowotwór. Dostępna jest jedna dawka nowo opracowanego leku, a jej lekarze sądzą, że prawdopodobnie uratowałaby jej życie.
Chemik, który go opracował, przez lata finansował badania i nie odzyskał jeszcze kosztów laboratorium, sprzętu oraz nieudanych prób.
Materiały potrzebne do jednej dawki kosztują około 20 dolarów. Chemik żąda 2 000 dolarów.
Mąż kobiety, Heinz, nie ma czym zapłacić. Chemik wyjaśnia, że laboratorium ma długi. Co więcej, ten nowy lek może też wesprzeć dalsze badania nad leczeniem innych ludzi.
Żadne odwołanie prawne ani alternatywne leczenie prawdopodobnie nie nadejdzie, zanim kobieta umrze.
Czy Heinz powinien włamać się do laboratorium i zabrać lek?


-> hub

=== hub ===
Przed podjęciem decyzji możesz sprawdzić dodatkowe informacje.

+ #id:TheDrug [Sprawdzić dostępną dawkę]
    #speaker: Participant
    Istnieje tylko jedna gotowa dawka.
    Jeśli Heinz ją zabierze, jego żona natychmiast otrzyma leczenie. Chemik straci zarówno lek, jak i zapłatę, której się za niego spodziewał.
    -> hub

+ #id:TheChemist [Przeanalizować stanowisko chemika]
    #speaker: Participant
    Cena jest sto razy wyższa niż koszt materiałów, ale księga pokazuje również pożyczki, wydatki badawcze i koszty produkcji przyszłych dawek.
    Chemik zgodnie z prawem jest właścicielem leku i twierdzi, że sprzedaż poniżej żądanej ceny mogłaby zagrozić pracy laboratorium. A także, jeśli lek tu zostanie, może to być szansa na wyprodukowanie większej liczby leków.
    -> hub

+ #id:TheWife [Przejrzeć raport medyczny]
    #speaker: Participant
    Jej stan szybko się pogarsza. Bez tej dawki prawdopodobnie nie dożyje innego leczenia ani decyzji o finansowaniu.
    Jej potrzeba jest pilna, ale sama pilność nie rozstrzyga, kto może rościć sobie prawo do leku.
    -> hub

+ #id:TheAgreement [Przejrzeć ofertę Heinza]
    #speaker: Participant
    Heinz zaoferował każdy dolar, jaki może teraz zdobyć, oraz obietnicę spłaty reszty.
    Oferta może być szczera, ale to chemik poniósłby ryzyko, gdyby spłata nigdy nie nastąpiła. A potencjalna nowa metoda leczenia innych zniknęłaby.
    -> hub

* [Zabrać lek dla jego żony]
    -> end_dilemma

* [Zostawić lek]
    -> end_dilemma

* [Rzucić monetą]
    #speaker: Host
    Orzeł: zabrać lek. Reszka: zostawić go chemikowi.
    -> coin_result

=== coin_result ===
#speaker: Host
(Moneta obraca się po szklanym blacie i zatrzymuje się.)
Reszka. Zgodnie z zasadą, którą wybrałem, Heinz powinien odejść bez leku.

* [Podążyć za nim i zostawić lek]
    -> end_dilemma

* [Odrzucić go i zabrać lek]
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
Zapisano Twój wybór.
#load_scene: Chapter2_Test
-> END
