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
    Jest jedna gotowa dawka. Jeśli Heinz ją zabierze, jego żona będzie mogła ją przyjąć, a aptekarz nie otrzyma zapłaty.
    -> hub

+ #id:TheChemist [Przeanalizować stanowisko chemika]
    #speaker: Participant
    W księgach laboratorium widnieją niespłacone kredyty, koszty sprzętu i wcześniejszych prób. Koszt materiałów obejmuje tylko składniki dawki.
    -> hub

+ #id:TheWife [Przejrzeć raport medyczny]
    #speaker: Participant
    Jej stan się pogarsza. Zdaniem lekarzy inne leczenie prawdopodobnie nie będzie dostępne na czas.
    -> hub

+ #id:TheAgreement [Przejrzeć ofertę Heinza]
    #speaker: Participant
    Heinz proponuje zapłacić teraz tyle, ile zdoła zebrać, a resztę później. Nie ma gwarancji spłaty.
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
