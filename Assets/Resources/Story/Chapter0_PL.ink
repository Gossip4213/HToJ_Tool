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
    Mechanizm jest prosty: jeden ruch zmienia to, kto zostaje wystawiony na niebezpieczeństwo.
    Pociągnięcie jej uczyniłoby zmianę kierunku świadomym działaniem. Pozostawienie jej nietkniętej pozwoliłoby obecnemu biegowi wydarzeń trwać dalej.
    -> trolley_choice

+ #id:TheFive [pięciu robotników]
    #speaker: Participant
    Pięć osób jest uwięzionych na głównym torze. Każda z nich ma takie samo bezpośrednie prawo do przeżycia jak osoba na bocznym torze.
    -> trolley_choice

+ #id:TheOne [robotnik na bocznym torze]
    #speaker: Participant
    Jedna osoba stoi na bocznym torze, obecnie poza drogą wagonika.
    Skierowanie wagonika na ten tor naraziłoby ją na niebezpieczeństwo, aby ocalić pięciu.
    -> trolley_choice

+ #id:SilverCoin [moneta]
    #speaker: Participant
    Zupełnie zwyczajna.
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
