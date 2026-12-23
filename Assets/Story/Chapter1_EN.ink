-> chapter1_intro

=== chapter1_intro ===
#speaker: Host
#bgm: Dilemma
A woman is dying from a rare cancer. One dose of a newly developed drug is available, and her doctors believe it would probably save her life.
The chemist who developed it spent years funding the research and has not yet recovered the cost of the laboratory, equipment, and failed trials.
The materials for one dose cost about $20. The chemist is charging $2,000.
The woman's husband, Heinz, cannot afford the dose. The chemist explains that the laboratory has debts. Proceeds from the sale could help fund further research.
No legal appeal or alternative treatment is likely to arrive before the woman dies.
Should Heinz break into the laboratory and take the drug?


-> hub

=== hub ===
You can inspect the details before choosing what to do.

+ #id:TheDrug [Inspect the available dose]
    #speaker: Participant
    There is one finished dose. If Heinz takes it, it will be available for his wife and the chemist will not receive payment.
    -> hub

+ #id:TheChemist [Review the chemist's position]
    #speaker: Participant
    The laboratory accounts list outstanding loans, equipment costs and earlier trials. The material cost covers only the ingredients in a dose.
    -> hub

+ #id:TheWife [Review the medical report]
    #speaker: Participant
    Her condition is deteriorating. The doctors consider another treatment unlikely to arrive in time.
    -> hub

+ #id:TheAgreement [Review Heinz's offer]
    #speaker: Participant
    Heinz has offered what he can raise now and promised to pay the balance later. Repayment is not guaranteed.
    -> hub

* [Take the drug for his wife]
    -> end_dilemma

* [Leave the drug]
    -> end_dilemma

* [Flip the coin]
    #speaker: Host
    Heads: take the drug. Tails: leave it with the chemist.
    -> coin_result

=== coin_result ===
#speaker: Host
(The coin spins across the glass counter and settles.)
Tails. According to the rule I chose, Heinz should leave without the drug.

* [Follow it, and leave the drug]
    -> end_dilemma

* [Reject it, and take the drug]
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
Your decision has been recorded.
#load_scene: Chapter2_Test
-> END
