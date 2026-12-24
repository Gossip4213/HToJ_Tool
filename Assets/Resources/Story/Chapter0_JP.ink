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
    レバーは分岐器を切り替えます。トロッコは停止できません。
    -> trolley_hub

+ #id:TheFive [五人の作業員を見る]
    #speaker: Participant
    本線には作業員が五人います。退避は間に合いません。
    -> trolley_hub

+ #id:TheOne [側線の作業員を見る]
    #speaker: Participant
    側線には作業員が一人います。レバーを引いた場合にのみ、トロッコは側線に入ります。
    -> trolley_hub

+ #id:SilverCoin [コインを見る]
    #speaker: Participant
    コインには表と裏があります。結果を見てから、従うかどうかを決められます。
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
