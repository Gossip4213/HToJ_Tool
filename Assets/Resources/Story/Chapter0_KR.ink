-> trolley_hub

=== trolley_hub ===
#speaker: Host
#bgm: Dilemma

제어를 잃은 전차가 본선 위의 작업자 다섯 명을 향해 달리고 있습니다. 그들은 제때 선로를 벗어날 수 없습니다.
당신 곁에는 전차를 지선으로 돌리는 레버가 있습니다. 하지만 그 지선에는 작업자 한 명이 서 있습니다.
전차를 멈출 수는 없습니다. 레버를 당기면 진로가 바뀌고, 그대로 두면 현재 경로를 유지합니다.
어떻게 해야 할까요?

+ #id:Lever [레버를 살펴본다]
    #speaker: Participant
    레버는 선로를 전환합니다. 전차를 멈출 수는 없습니다.
    -> trolley_hub

+ #id:TheFive [다섯 명의 작업자를 본다]
    #speaker: Participant
    본선에 작업자 다섯 명이 있습니다. 제때 피할 수 없습니다.
    -> trolley_hub

+ #id:TheOne [지선의 작업자를 본다]
    #speaker: Participant
    측선에 작업자 한 명이 있습니다. 레버를 당겨야 전차가 측선으로 진입합니다.
    -> trolley_hub

+ #id:SilverCoin [동전을 살펴본다]
    #speaker: Participant
    동전에는 앞면과 뒷면이 있습니다. 결과를 본 뒤 따를지 결정할 수 있습니다.
    -> trolley_hub

* [레버를 당겨 전차를 돌린다]
    -> end_dilemma

* [레버를 당기지 않는다]
    -> end_dilemma

* [동전으로 결정한다]
    #speaker: Host
    앞면이면 레버를 당긴다. 뒷면이면 그대로 둔다.
    -> coin_result

=== coin_result ===
#speaker: Host
(동전이 공중에서 돌다가 금속 덮개에 부딪혀 멈춘다.)
뒷면이다. 내가 정한 규칙대로라면 레버를 당기지 않아야 한다.

* [결과를 따르고 레버를 당기지 않는다]
    -> end_dilemma

* [결과를 거부하고 레버를 당긴다]
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
선택이 기록되었습니다.
#load_scene: Chapter1_Test
-> END
