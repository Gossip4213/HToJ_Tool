// Standalone third chapter. Mount Chapter2_EN.json on the Chapter2_Test scene.

-> robin_hood_intro

=== robin_hood_intro ===
#speaker: Host
#bgm: Dilemma
Ein harter Winter hat die Ernte im ganzen County beschädigt.
Ein Steuerkonvoi bringt zahlreiche Silbermark in die Hauptstadt. Der größte Teil des Geldes wurde von großen Grundbesitzern eingezogen, der Rest stammt von Kaufleuten, Pächterabgaben und Marktgebühren.
Das Geld ist rechtlich dafür bestimmt, eine durch Hochwasser beschädigte Brücke zu reparieren und die Straßenwachen für die nächsten zwei Monate zu bezahlen.
Robin Hood kann den Konvoi überfallen und das Geld über die örtlichen Pfarreien verteilen. Die Pfarrregister zeigen, dass dies den Haushalten bis zum Ende des Winters Nahrung und Medizin verschaffen würde.
Wenn der Konvoi überfallen wird, wird die Brückenreparatur wahrscheinlich verzögert, und die Wachen könnten unbezahlt bleiben. Viele Menschen könnten bei den Frühjahrsfluten abgeschnitten werden, und das Reisen auf den Straßen des County könnte unsicherer werden.
Wenn der Konvoi weiterfährt, können die öffentlichen Arbeiten wie geplant fortgesetzt werden, aber einige Haushalte könnten hungern, bevor die nächste offizielle Hilfslieferung eintrifft.
Der Sheriff hat sich geweigert, die Mittel umzuleiten, mit der Begründung, dass sie rechtlich zweckgebunden seien und eine Änderung des Budgets Strafen durch die Krone nach sich ziehen könnte.
Soll Robin Hood den Konvoi überfallen und das Geld verteilen?


-> hub

=== hub ===
Sie können vor Ihrer Entscheidung weitere Informationen ansehen.

+ #id:Convoy [Den Steuerkonvoi prüfen]
    #speaker: Participant
    Der Konvoi befördert Steuern von Grundbesitzern, Händlern und Pächtern sowie Marktgebühren.
    -> hub

+ #id:ReliefList [Die Hilfsliste der Pfarreien prüfen]
    #speaker: Participant
    Die Liste nennt Haushalte mit geringen Vorräten. In einigen leben Kinder, ältere Menschen oder Personen, die wegen Krankheit nicht arbeiten können.
    -> hub

+ #id:BridgeLedger [Die Brücken- und Wachkonten prüfen]
    #speaker: Participant
    Die Brücke ist der wichtigste örtliche Übergang. Das Budget umfasst Reparaturen und zwei Monatslöhne für die Straßenwache.
    -> hub

+ #id:SheriffOrder [Die schriftliche Ablehnung des Sheriffs lesen]
    #speaker: Participant
    Der Sheriff lehnte eine Umverteilung unter Verweis auf den Haushaltsplan und mögliche Strafen ab.
    -> hub

+ #id:SilverCoin [Die Münze betrachten]
    #speaker: Participant
    Die Münze hat zwei Seiten. Nach dem Wurf können Sie entscheiden, ob Sie dem Ergebnis folgen.
    -> hub

* [Den Konvoi überfallen, das Geld verteilen]
    #action: meta_robin_hood_seized
    -> end_dilemma

* [Den Konvoi weiterfahren lassen]
    #action: meta_robin_hood_allowed
    -> end_dilemma

* [Die Münze werfen]
    #speaker: Host
    Kopf: das Geld beschlagnahmen und verteilen. Zahl: den Konvoi weiterfahren lassen.
    -> coin_result

=== coin_result ===
#speaker: Host
(Die Münze landet mit Kopf nach oben.)
Nach der Regel, die ich gewählt habe, sollte Robin Hood den Konvoi überfallen.

* [Dem Ergebnis folgen, den Konvoi überfallen]
    #action: meta_robin_hood_coin_seized
    -> end_dilemma

* [Es zurückweisen, den Konvoi weiterfahren lassen]
    #action: meta_robin_hood_coin_overridden
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
Ihre Entscheidung wurde erfasst.
#load_scene: Test_ending
-> END
