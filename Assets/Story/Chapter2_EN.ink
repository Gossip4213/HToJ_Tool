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
    The convoy carries money collected under the county's laws.
    Some contributors can absorb the loss. Others are small traders and tenants who have already paid more than they could easily spare.
    -> hub

+ #id:ReliefList [Review the parish relief list]
    #speaker: Participant
    The list contains the households with little food remaining. Several include children, older people, or residents too ill to work.
    The estimates are credible, but distributing the money now would not create a lasting relief system.
    -> hub

+ #id:BridgeLedger [Review the bridge and guard accounts]
    #speaker: Participant
    The bridge is the main route for the local people. Engineers warn that another flood could make it unusable without repairs.
    The guards protect merchants and travellers, though their service also helps enforce the same tax system Robin Hood opposes.
    -> hub

+ #id:SheriffOrder [Read the sheriff's written refusal]
    #speaker: Participant
    The sheriff is following a lawful budget and could face removal or punishment for diverting it.
    His refusal preserves institutional order, but it does not provide timely help to the households named in the relief list.
    -> hub

+ #id:SilverCoin [Examine the coin]
    #speaker: Participant
    A coin could choose between immediate relief and the assigned public works without favouring either.
    It could not explain why the losing claim should bear the cost.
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
