-> trolley_hub

=== trolley_hub ===
#speaker: Host
#bgm: Dilemma

制御を失ったトロッコが、本線上の五人の作業員へ向かっています。彼らはもう避難できません。
あなたのそばには分岐器のレバーがあります。引けばトロッコは側線へ移りますが、そこには一人の作業員が立っています。
トロッコを止めることはできません。レバーを引けば進路が変わり、何もしなければ現在の進路を保ちます。
どうするべきでしょうか。

+ #id:Lever [レバーを調べる]
    #speaker: Participant
    仕組みは単純だ。一度動かすだけで、誰が危険にさらされるかが変わる。
    引けば、私が意図的に進路を変えたことになる。引かなければ、既に始まっている流れをそのまま進ませることになる。
    -> trolley_hub

+ #id:TheFive [五人の作業員を見る]
    #speaker: Participant
    五人は本線上に閉じ込められている。今この瞬間、彼ら一人ひとりが生きることを求める権利は、側線の一人と同じだ。
    -> trolley_hub

+ #id:TheOne [側線の作業員を見る]
    #speaker: Participant
    一人の作業員が側線に立っている。今のままなら、彼はトロッコの進路上にはいない。
    進路を変えれば、五人を救うために、私が彼を危険へ置くことになる。
    -> trolley_hub

+ #id:SilverCoin [コインを見る]
    #speaker: Participant
    ごく普通のコインに見える。
    -> trolley_hub

* [レバーを引き、トロッコを側線へ移す]
    -> end_dilemma

* [レバーを引かない]
    -> end_dilemma

* [コインで決める]
    #speaker: Host
    表ならレバーを引く。裏なら何もしない。
    -> coin_result

=== coin_result ===
#speaker: Host
（コインは空中で回転し、金属の覆いに当たって止まった。）
裏だ。自分で定めた規則に従うなら、レバーは引かない。

* [結果に従い、レバーを引かない]
    -> end_dilemma

* [結果を拒み、レバーを引く]
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
選択を記録しました。
#load_scene: Chapter1_Test
-> END
