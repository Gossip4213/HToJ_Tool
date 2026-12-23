// Standalone third chapter. Mount Chapter2_EN.json on the Chapter2_Test scene.

-> robin_hood_intro

=== robin_hood_intro ===
#speaker: Host
#bgm: Dilemma
A severe winter has damaged the harvest across the county.
A tax convoy is carrying numerous silver marks to the capital. Most of the money was collected from large landholders, while the rest came from merchants, tenant fees, and market tolls.
The money is legally assigned to repair a flood-damaged bridge and to pay the road guards for the next two months.
Robin Hood can seize the convoy and distribute the money through local parishes. The parish records indicate that doing so would provide food and medicine for the households until the end of winter.
If the convoy is seized, the bridge repair will probably be delayed and the guards may go unpaid. Many people could be cut off during the spring floods, and travel on the county roads may become less secure.
If the convoy continues, the public works can proceed as planned, but some households may face hunger before the next official relief shipment arrives.
The sheriff has refused to redirect the funds, arguing that they are legally earmarked and that changing the budget could bring penalties from the Crown.
Should Robin Hood seize the convoy and distribute the money?


-> hub

=== hub ===
You can inspect the details before choosing what to do.

+ #id:Convoy [Inspect the tax convoy]
    #speaker: Participant
    The convoy carries taxes from landholders, merchants and tenants, along with market tolls.
    -> hub

+ #id:ReliefList [Review the parish relief list]
    #speaker: Participant
    The list identifies households with little food left. Some include children, older adults or people unable to work due to illness.
    -> hub

+ #id:BridgeLedger [Review the bridge and guard accounts]
    #speaker: Participant
    The bridge is the main local crossing. The budget covers repairs and two months of pay for the road guards.
    -> hub

+ #id:SheriffOrder [Read the sheriff's written refusal]
    #speaker: Participant
    The sheriff declined to reallocate the funds, citing the existing budget and possible penalties.
    -> hub

+ #id:SilverCoin [Examine the coin]
    #speaker: Participant
    The coin has two sides. You can decide whether to follow the result after seeing it.
    -> hub

* [Seize the convoy, distribute the money]
    #action: meta_robin_hood_seized
    -> end_dilemma

* [Allow the convoy to continue]
    #action: meta_robin_hood_allowed
    -> end_dilemma

* [Flip the coin]
    #speaker: Host
    Heads: seize and distribute the money. Tails: allow the convoy to continue.
    -> coin_result

=== coin_result ===
#speaker: Host
(The coin lands heads-up.)
According to the rule I chose, Robin Hood should seize the convoy.

* [Follow it, seize the convoy]
    #action: meta_robin_hood_coin_seized
    -> end_dilemma

* [Reject it, let convoy continue]
    #action: meta_robin_hood_coin_overridden
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
Your decision has been recorded.
#load_scene: Test_ending
-> END
