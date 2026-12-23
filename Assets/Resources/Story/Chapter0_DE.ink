-> trolley_hub

=== trolley_hub ===
#speaker: Host
#bgm: Dilemma

Ein außer Kontrolle geratener Wagen fährt auf fünf Arbeiter auf dem Hauptgleis zu. Sie können das Gleis nicht rechtzeitig verlassen.
Neben dir befindet sich ein Hebel, der den Wagen auf ein Nebengleis umlenken würde, auf dem ein Arbeiter steht.
-> trolley_choice

=== trolley_choice ===
Der Wagen kann nicht angehalten werden. Den Hebel zu ziehen würde ihn umlenken; ihn unberührt zu lassen würde seinen bisherigen Kurs bewahren.
Was soll getan werden?

// ------------------------------------------------------------
+ #id:Lever [den Hebel]
    #speaker: Participant
    Der Mechanismus ist einfach: Eine einzige Bewegung verändert, wer in Gefahr gerät.
    Ihn zu ziehen würde die Umlenkung absichtlich machen. Ihn unberührt zu lassen würde den bestehenden Verlauf weiterlaufen lassen.
    -> trolley_choice

+ #id:TheFive [die fünf Arbeiter]
    #speaker: Participant
    Fünf Menschen sind auf dem Hauptgleis gefangen. Jeder von ihnen hat denselben unmittelbaren Anspruch zu überleben wie die Person auf dem Nebengleis.
    -> trolley_choice

+ #id:TheOne [der Arbeiter auf dem Nebengleis]
    #speaker: Participant
    Eine Person steht auf dem Nebengleis, derzeit außerhalb der Bahn des Wagens.
    Den Wagen umzuleiten würde diese Person in Gefahr bringen, um die fünf zu retten.
    -> trolley_choice

+ #id:SilverCoin [die Münze]
    #speaker: Participant
    Ganz normal.
    -> trolley_choice

* [Den Hebel ziehen, den Wagen umlenken]
    -> end_dilemma

* [Den Hebel lassen]
    -> end_dilemma

* [Die Münze werfen]
    #speaker: Host
    Kopf: den Hebel ziehen. Zahl: ihn unberührt lassen.
    -> coin_result

=== coin_result ===
#speaker: Host
(Die Münze dreht sich in der Luft und schlägt gegen das Metallgehäuse.)
Zahl. Nach der Regel, die ich gewählt habe, sollte ich den Hebel unberührt lassen.

* [Dem Ergebnis folgen, den Hebel unberührt lassen]
    -> end_dilemma

* [Es zurückweisen, den Hebel ziehen]
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
Ihre Entscheidung wurde erfasst.
#load_scene: Chapter1_Test
-> END
