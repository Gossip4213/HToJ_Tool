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
    机械结构很简单：只需一个动作，就会改变由谁承担危险。
    拉动它，意味着我主动改变路线；不拉，则是任由既有进程继续。
    -> trolley_hub

+ #id:TheFive [查看五名工人]
    #speaker: Participant
    五个人被困在主轨上。就眼前而言，他们每个人求生的权利，都与支轨上的那个人同样重要。
    -> trolley_hub

+ #id:TheOne [查看支轨上的工人]
    #speaker: Participant
    一个人站在支轨上，目前并不在电车的行进路线上。
    若让电车转向，我便是为了救下五人，而把危险加诸于他。
    -> trolley_hub

+ #id:SilverCoin [查看硬币]
    #speaker: Participant
    看起来只是一枚再普通不过的硬币。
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
