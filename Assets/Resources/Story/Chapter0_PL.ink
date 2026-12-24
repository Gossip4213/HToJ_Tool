-> trolley_hub

=== trolley_hub ===
#speaker: Host
#bgm: Dilemma

Rozpędzony wagonik jedzie w stronę pięciu robotników na głównym torze. Nie zdążą zejść z toru.
Obok ciebie znajduje się dźwignia, która skieruje wagonik na boczny tor, gdzie stoi jeden robotnik.
-> trolley_choice

=== trolley_choice ===
Wagonika nie da się zatrzymać. Pociągnięcie dźwigni zmieni jego kierunek; pozostawienie jej nietkniętej zachowa obecny tor jazdy.
Co należy zrobić?

// ------------------------------------------------------------
+ #id:Lever [dźwignia]
    #speaker: Participant
    Dźwignia przestawia zwrotnicę. Nie zatrzyma wagonika.
    -> trolley_choice

+ #id:TheFive [pięciu robotników]
    #speaker: Participant
    Pięć osób pracuje na głównym torze. Nie zdążą z niego zejść.
    -> trolley_choice

+ #id:TheOne [robotnik na bocznym torze]
    #speaker: Participant
    Na bocznym torze pracuje jedna osoba. Wagonik wjedzie tam tylko po pociągnięciu dźwigni.
    -> trolley_choice

+ #id:SilverCoin [moneta]
    #speaker: Participant
    Moneta ma dwie strony. Po rzucie możesz zdecydować, czy zastosować się do wyniku.
    -> trolley_choice

* [Pociągnąć dźwignię, skierować wagonik na inny tor]
    -> end_dilemma

* [Zostawić dźwignię]
    -> end_dilemma

* [Rzucić monetą]
    #speaker: Host
    Orzeł: pociągnąć dźwignię. Reszka: zostawić ją nietkniętą.
    -> coin_result

=== coin_result ===
#speaker: Host
(Moneta obraca się w powietrzu i uderza o metalową obudowę.)
Reszka. Zgodnie z zasadą, którą wybrałem, powinienem zostawić dźwignię nietkniętą.

* [Podążyć za wynikiem, zostawić dźwignię nietkniętą]
    -> end_dilemma

* [Odrzucić go, pociągnąć dźwignię]
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
Zapisano Twój wybór.
#load_scene: Chapter1_Test
-> END
