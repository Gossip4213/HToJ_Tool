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
    Es gibt nur eine fertige Dosis.
    Wenn Heinz sie nimmt, erhält seine Frau sofort die Behandlung. Der Chemiker verliert sowohl die Medizin als auch die Zahlung, die er dafür erwartet hat.
    -> hub

+ #id:TheChemist [Die Position des Chemikers prüfen]
    #speaker: Participant
    Der Preis beträgt das Hundertfache der Materialkosten, aber das Kontobuch zeigt auch Darlehen, Forschungsausgaben und die Kosten für die Herstellung künftiger Dosen.
    Der Chemiker besitzt das Medikament nach dem Gesetz und argumentiert, dass ein Verkauf unter dem verlangten Preis die Arbeit des Labors gefährden könnte. Außerdem könnte dies eine Chance sein, mehr Medikamente herzustellen, wenn es hier bleibt.
    -> hub

+ #id:TheWife [Den medizinischen Bericht prüfen]
    #speaker: Participant
    Ihr Zustand verschlechtert sich rasch. Ohne diese Dosis wird sie wahrscheinlich nicht lange genug leben, um eine andere Behandlung oder eine Finanzierungsentscheidung zu erreichen.
    Ihr Bedarf ist dringend, aber Dringlichkeit allein entscheidet nicht, wer Anspruch auf das Medikament erheben darf.
    -> hub

+ #id:TheAgreement [Heinz' Angebot prüfen]
    #speaker: Participant
    Heinz hat jeden Dollar angeboten, den er jetzt aufbringen kann, sowie das Versprechen, den Rest später zurückzuzahlen.
    Das Angebot mag aufrichtig sein, aber der Chemiker würde das Risiko tragen, falls die Rückzahlung nie erfolgt. Und die mögliche neue Heilmethode für andere würde verschwinden.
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
