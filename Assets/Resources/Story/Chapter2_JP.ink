-> robin_hood_intro

=== robin_hood_intro ===
#speaker: Host
#bgm: Dilemma
厳しい冬によって、郡全体の収穫が大きな被害を受けました。
徴税隊は1200銀マルクを首都へ運んでいます。大半は大地主から集められ、残りは商人、借地料、市場通行税によるものです。
法律上、その資金は洪水で損傷した橋の修理と、今後二か月分の街道警備兵の給与に充てられます。
ロビン・フッドは徴税隊を襲い、地域の教区を通して資金を配ることができます。教区の記録では、約150世帯に冬の終わりまで食料と薬を届けられます。
徴税隊が襲われれば、橋の修理は遅れ、警備兵への給与も支払えない可能性があります。春の洪水で三つの村が孤立し、街道の安全も悪化するかもしれません。
徴税隊を通せば公共事業は予定通り進みますが、次の公的救援が届く前に、飢えに直面する世帯が出る可能性があります。
保安官は、資金には法的な用途があり、予算変更は王権からの処罰を招くとして、振り替えを拒否しています。
ロビン・フッドは徴税隊を襲い、資金を配るべきでしょうか。


-> hub

=== hub ===
選択する前に、関連する情報を確認できます。

+ #id:Convoy [徴税隊を調べる]
    #speaker: Participant
    輸送隊は地主、商人、小作人から集めた税金と市場の通行料を運んでいます。
    -> hub

+ #id:ReliefList [教区の救援名簿を見る]
    #speaker: Participant
    名簿には食料が残り少ない世帯が載っています。子どもや高齢者、病気で働けない人がいる世帯もあります。
    -> hub

+ #id:BridgeLedger [橋と警備兵の帳簿を見る]
    #speaker: Participant
    橋は地域の主な渡河路です。予算には修理費と街道警備員の二か月分の給与が含まれます。
    -> hub

+ #id:SheriffOrder [保安官の拒否書を読む]
    #speaker: Participant
    保安官は予算の取り決めと罰則の可能性を理由に、資金の転用を断りました。
    -> hub

+ #id:SilverCoin [コインを見る]
    #speaker: Participant
    コインには表と裏があります。結果を見てから、従うかどうかを決められます。
    -> hub

* [徴税隊を襲い、資金を配る]
    #action: meta_robin_hood_seized
    -> end_dilemma

* [徴税隊を通す]
    #action: meta_robin_hood_allowed
    -> end_dilemma

* [コインで決める]
    #speaker: Host
    表なら徴税隊を襲って配る。裏ならそのまま通す。
    -> coin_result

=== coin_result ===
#speaker: Host
（コインは表を上にして落ちた。）
私が選んだ規則なら、ロビン・フッドは徴税隊を襲うべきだ。

* [結果に従い、徴税隊を襲う]
    #action: meta_robin_hood_coin_seized
    -> end_dilemma

* [結果を拒み、徴税隊を通す]
    #action: meta_robin_hood_coin_overridden
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
選択を記録しました。
#load_scene: Test_ending
-> END
