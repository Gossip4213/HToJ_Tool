-> robin_hood_intro

=== robin_hood_intro ===
#speaker: Host
#bgm: Dilemma
혹독한 겨울로 인해 군 전역의 수확이 큰 피해를 입었습니다.
세금 수송대가 은화 1,200마르크를 수도로 옮기고 있습니다. 대부분은 대지주에게서 걷었고, 나머지는 상인, 소작료, 시장 통행세에서 나왔습니다.
법적으로 이 돈은 홍수로 파손된 다리를 수리하고, 앞으로 두 달 동안 도로 경비대의 급여를 지급하는 데 배정되어 있습니다.
로빈 후드는 수송대를 습격해 지역 교구를 통해 돈을 나눠 줄 수 있습니다. 교구 기록에 따르면 약 150가구에 겨울이 끝날 때까지 식량과 약을 제공할 수 있습니다.
수송대가 습격당하면 다리 수리는 늦어지고 경비대는 급여를 받지 못할 수 있습니다. 봄 홍수 때 세 마을이 고립되고 도로 안전도 악화될 수 있습니다.
수송대가 계속 가면 공공사업은 계획대로 진행되지만, 다음 공식 구호가 도착하기 전에 일부 가구가 굶주림에 처할 수 있습니다.
보안관은 자금에 법적 용도가 정해져 있으며 예산 변경이 왕실의 처벌을 부를 수 있다는 이유로 전용을 거부했습니다.
로빈 후드는 수송대를 습격해 돈을 나눠 줘야 할까요?


-> hub

=== hub ===
선택하기 전에 관련 정보를 살펴볼 수 있습니다.

+ #id:Convoy [세금 수송대를 살펴본다]
    #speaker: Participant
    수송대는 지주, 상인, 소작인에게 걷은 세금과 시장 통행료를 운반합니다.
    -> hub

+ #id:ReliefList [교구 구호 명단을 확인한다]
    #speaker: Participant
    명단에는 식량이 얼마 남지 않은 가구가 적혀 있습니다. 어린이, 고령자 또는 질병으로 일할 수 없는 사람이 있는 가구도 있습니다.
    -> hub

+ #id:BridgeLedger [다리와 경비대 장부를 확인한다]
    #speaker: Participant
    다리는 지역의 주요 횡단로입니다. 예산에는 보수 비용과 도로 경비대의 두 달 치 급여가 포함됩니다.
    -> hub

+ #id:SheriffOrder [보안관의 거부 문서를 읽는다]
    #speaker: Participant
    보안관은 기존 예산과 처벌 가능성을 이유로 자금 전용을 거부했습니다.
    -> hub

+ #id:SilverCoin [동전을 살펴본다]
    #speaker: Participant
    동전에는 앞면과 뒷면이 있습니다. 결과를 본 뒤 따를지 결정할 수 있습니다.
    -> hub

* [수송대를 습격해 돈을 나눠 준다]
    #action: meta_robin_hood_seized
    -> end_dilemma

* [수송대를 그대로 보낸다]
    #action: meta_robin_hood_allowed
    -> end_dilemma

* [동전으로 결정한다]
    #speaker: Host
    앞면이면 수송대를 습격해 나눈다. 뒷면이면 그대로 보낸다.
    -> coin_result

=== coin_result ===
#speaker: Host
(동전이 앞면을 위로 한 채 떨어진다.)
내가 선택한 규칙대로라면 로빈 후드는 수송대를 습격해야 한다.

* [결과를 따르고 수송대를 습격한다]
    #action: meta_robin_hood_coin_seized
    -> end_dilemma

* [결과를 거부하고 수송대를 보낸다]
    #action: meta_robin_hood_coin_overridden
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
선택이 기록되었습니다.
#load_scene: Test_ending
-> END
