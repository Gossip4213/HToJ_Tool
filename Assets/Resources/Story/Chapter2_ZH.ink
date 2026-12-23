// 独立的第三章。请在 Chapter2_Test 场景中使用本地化 JSON。
-> robin_hood_intro

=== robin_hood_intro ===
#speaker: Host
#bgm: Dilemma
严冬摧毁了郡内多地的收成。
一支税款车队正把1200银马克运往首都。大部分税款来自大地主，其余则来自商人、佃户费用与市场通行税。
依法，这笔钱已经被指定用于修复一座被洪水损坏的桥梁，并支付未来两个月的道路卫兵薪资。
罗宾汉可以截下车队，并通过当地教区把钱分发出去。教区记录显示，这笔钱足以为约150户家庭提供食物与药品，使他们撑过冬季。
若车队被截，桥梁维修很可能延误，卫兵也可能领不到薪水。春季洪水来临时，三个村庄可能因此与外界隔绝，郡内道路也会变得更不安全。
若车队继续前进，公共工程就能按计划进行，但在下一批官方救济抵达前，一些家庭可能已经陷入饥饿。
郡治安官拒绝挪用这笔资金，理由是它已有法定用途，擅自改动预算还可能招致王室处罚。
罗宾汉是否应该截下车队，把钱分给灾民？


-> hub

=== hub ===
你可以先查看相关信息，再做出选择。

+ #id:Convoy [查看税款车队]
    #speaker: Participant
    车队运送的是依据郡内法律征收的税款。
    一些出资者能够承受损失，但另一些小商人和佃户已经缴纳了超出其轻松承受范围的金额。
    -> hub

+ #id:ReliefList [查看教区救济名单]
    #speaker: Participant
    名单上有150户家庭，所剩食物已经不多。其中不少家庭有儿童、老人或无法劳动的病人。
    这些估算可信，但现在把钱分掉，并不能建立一个长期有效的救济制度。
    -> hub

+ #id:BridgeLedger [查看桥梁与卫兵账目]
    #speaker: Participant
    这座桥是三个村庄的主要通道。工程师警告说，若不及时维修，下一次洪水可能让它彻底无法通行。
    卫兵保护商人与旅客，但他们的工作也在维护罗宾汉所反对的税收秩序。
    -> hub

+ #id:SheriffOrder [阅读治安官的书面拒绝]
    #speaker: Participant
    治安官正在遵守合法预算。若擅自挪用，他可能被撤职或处罚。
    他的拒绝维护了制度秩序，却无法及时帮助救济名单上的家庭。
    -> hub

+ #id:SilverCoin [查看硬币]
    #speaker: Participant
    一枚硬币可以在眼前救济与既定公共工程之间作出选择，而不偏袒任何一方。
    但它无法解释，为什么落败的一方理应承担代价。
    -> hub

* [截下车队，分发税款]
    #action: meta_robin_hood_seized
    -> end_dilemma

* [让车队继续前进]
    #action: meta_robin_hood_allowed
    -> end_dilemma

* [掷硬币决定]
    #speaker: Host
    正面：截下车队并分发税款。反面：让车队继续前进。
    -> coin_result

=== coin_result ===
#speaker: Host
（硬币落下，正面朝上。）
按照我选择的规则，罗宾汉应该截下车队。

* [遵守结果，截下车队]
    #action: meta_robin_hood_coin_seized
    -> end_dilemma

* [拒绝结果，让车队继续]
    #action: meta_robin_hood_coin_overridden
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
已记录你的选择。
#load_scene: Test_ending
-> END
