-> chapter1_intro

=== chapter1_intro ===
#speaker: Host
#bgm: Dilemma
Eine Frau stirbt an einer seltenen Krebserkrankung. Eine Dosis eines neu entwickelten Medikaments ist verfügbar, und ihre Ärzte glauben, dass sie wahrscheinlich ihr Leben retten würde.
Der Chemiker, der es entwickelt hat, hat jahrelang die Forschung finanziert und die Kosten für Labor, Ausrüstung und fehlgeschlagene Versuche noch nicht wieder eingespielt.
Die Materialien für eine Dosis kosten etwa 20 Dollar. Der Chemiker verlangt 2.000 Dollar.
Der Ehemann der Frau, Heinz, hat nichts, womit er bezahlen kann. Der Chemiker erklärt, dass das Labor Schulden hat. Außerdem kann dieses neue Medikament weitere Forschung unterstützen, um andere Menschen zu heilen.
Es ist unwahrscheinlich, dass ein Rechtsmittel oder eine alternative Behandlung eintrifft, bevor die Frau stirbt.
Soll Heinz in das Labor einbrechen und das Medikament nehmen?


-> hub

=== hub ===
Sie können vor Ihrer Entscheidung weitere Informationen ansehen.

+ #id:TheDrug [Die verfügbare Dosis prüfen]
    #speaker: Participant
    Es gibt eine fertige Dosis. Nimmt Heinz sie mit, steht sie seiner Frau zur Verfügung und der Chemiker erhält keine Zahlung.
    -> hub

+ #id:TheChemist [Die Position des Chemikers prüfen]
    #speaker: Participant
    Die Laborbücher weisen offene Kredite, Geräte und frühere Versuche aus. Die Materialkosten umfassen nur die Zutaten einer Dosis.
    -> hub

+ #id:TheWife [Den medizinischen Bericht prüfen]
    #speaker: Participant
    Ihr Zustand verschlechtert sich. Nach ärztlicher Einschätzung käme eine andere Behandlung wahrscheinlich zu spät.
    -> hub

+ #id:TheAgreement [Heinz' Angebot prüfen]
    #speaker: Participant
    Heinz hat angeboten, jetzt zu zahlen, was er aufbringen kann, und den Rest später. Eine Rückzahlung ist nicht garantiert.
    -> hub

* [Das Medikament für seine Frau nehmen]
    -> end_dilemma

* [Das Medikament zurücklassen]
    -> end_dilemma

* [Die Münze werfen]
    #speaker: Host
    Kopf: das Medikament nehmen. Zahl: es beim Chemiker lassen.
    -> coin_result

=== coin_result ===
#speaker: Host
(Die Münze dreht sich über den Glastresen und bleibt liegen.)
Zahl. Nach der Regel, die ich gewählt habe, sollte Heinz ohne das Medikament gehen.

* [Dem Ergebnis folgen und das Medikament zurücklassen]
    -> end_dilemma

* [Es zurückweisen und das Medikament nehmen]
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
Ihre Entscheidung wurde erfasst.
#load_scene: Chapter2_Test
-> END
