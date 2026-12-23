-> trolley_hub

=== trolley_hub ===
#speaker: Host
#bgm: Dilemma

一辆失控的电车正驶向主轨上的五名工人。他们已经来不及离开。
你身旁有一根拉杆，可以让电车转入支轨；支轨上站着另一名工人。
电车无法停下。拉动拉杆会改变它的方向；什么也不做，则会维持原来的路线。
你认为该怎么做？

+ #id:Lever [查看拉杆]
    #speaker: Participant
    拉杆控制道岔，无法让电车停下。
    -> trolley_hub

+ #id:TheFive [查看五名工人]
    #speaker: Participant
    五名工人在主轨上，来不及撤离。
    -> trolley_hub

+ #id:TheOne [查看支轨上的工人]
    #speaker: Participant
    一名工人站在支轨上。只有拉动拉杆，电车才会驶入支轨。
    -> trolley_hub

+ #id:SilverCoin [查看硬币]
    #speaker: Participant
    硬币有正反两面。看到结果后，你可以决定是否遵从。
    -> trolley_hub

* [拉动拉杆，让电车转向]
    -> end_dilemma

* [不拉拉杆]
    -> end_dilemma

* [掷硬币决定]
    #speaker: Host
    正面：拉动拉杆。反面：什么也不做。
    -> coin_result

=== coin_result ===
#speaker: Host
（硬币在空中翻转，最后撞上金属外壳，停了下来。）
反面。按照我先前定下的规则，我应该不拉拉杆。

* [遵守结果，不拉拉杆]
    -> end_dilemma

* [拒绝结果，拉动拉杆]
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
已记录你的选择。
#load_scene: Chapter1_Test
-> END
