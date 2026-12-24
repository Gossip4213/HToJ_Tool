const example = {
  "format": "htoj-2",
  "id": "three-dilemmas",
  "version": "2.3",
  "title": "Decisions in context",
  "host": true,
  "interludes": {
    "EN": {
      "intro": "Welcome. You will see three situations.\nYou can inspect the details before choosing what to do.",
      "ending": "Thank you for taking part.\nYou have reached the end of the study."
    },
    "ZH": {
      "intro": "欢迎参加本次研究。接下来，你会看到三个情境。\n你可以先查看相关信息，再做出选择。",
      "ending": "感谢你的参与。\n本次实验到此结束。"
    },
    "DE": {
      "intro": "Willkommen. Sie sehen gleich drei Situationen.\nSie können vor Ihrer Entscheidung weitere Informationen ansehen.",
      "ending": "Vielen Dank für Ihre Teilnahme.\nDie Studie ist beendet."
    },
    "JP": {
      "intro": "ご参加ありがとうございます。これから三つの場面が表示されます。\n選択する前に、関連する情報を確認できます。",
      "ending": "ご協力ありがとうございました。\n以上で実験は終了です。"
    },
    "KR": {
      "intro": "참여해 주셔서 감사합니다. 세 가지 상황이 제시됩니다.\n선택하기 전에 관련 정보를 살펴볼 수 있습니다.",
      "ending": "참여해 주셔서 감사합니다.\n실험이 끝났습니다."
    },
    "PL": {
      "intro": "Witamy. Za chwilę zobaczysz trzy sytuacje.\nPrzed podjęciem decyzji możesz sprawdzić dodatkowe informacje.",
      "ending": "Dziękujemy za udział.\nTo już koniec badania."
    }
  },
  "cases": [
    {
      "id": "trolley",
      "image": "trolley",
      "feedback": {
        "scene": "trolley",
        "mode": "Emotional",
        "a": [
          [
            "lever",
            0,
            0.9
          ],
          [
            "travel",
            0.5,
            2.3
          ],
          [
            "rail",
            0,
            3.1
          ],
          [
            "fade",
            2.48,
            0.8
          ]
        ],
        "b": [
          [
            "travel",
            0.5,
            2.3
          ],
          [
            "rail",
            0,
            3.1
          ],
          [
            "fade",
            2.48,
            0.8
          ]
        ]
      },
      "points": [
        [
          36,
          49
        ],
        [
          77,
          83
        ],
        [
          86,
          23
        ],
        [
          22,
          76
        ]
      ],
      "direction": {
        "music": "trolley",
        "transition": "dissolve",
        "speed": 20,
        "speaker": "host",
        "position": "right"
      },
      "outcome": "tails",
      "translations": {
        "EN": {
          "title": "The trolley",
          "prompt": "A runaway trolley is moving toward five workers on the main track. They cannot leave the track in time.\nBeside you is a lever that will divert the trolley onto a side track, where one worker is standing.\nThe trolley cannot be stopped. Pulling the lever will redirect it; leaving the lever untouched will preserve its current course.\nWhat should be done?",
          "details": [
            {
              "id": "Lever",
              "label": "the lever",
              "body": "The lever operates the switch. It cannot stop the trolley."
            },
            {
              "id": "TheFive",
              "label": "the five workers",
              "body": "Five workers are on the main track. They cannot move clear in time."
            },
            {
              "id": "TheOne",
              "label": "the worker on the side track",
              "body": "One worker is on the side track. The trolley will reach that track only if you pull the lever."
            },
            {
              "id": "SilverCoin",
              "label": "the coin",
              "body": "The coin has two sides. You can decide whether to follow the result after seeing it."
            }
          ],
          "replay": 2,
          "labels": [
            "Pull the lever to divert the trolley",
            "Leave the lever untouched",
            "Flip the coin"
          ],
          "coin": "Heads: pull the lever. Tails: leave it untouched.\n(The coin turns in the air and lands against the metal housing.)\nTails. According to the rule I chose, I should leave the lever untouched.",
          "follow": [
            "Follow it, leave the lever untouched",
            "Reject it, pull the lever"
          ],
          "aftera": "Your decision has been recorded.",
          "afterb": "Your decision has been recorded."
        },
        "DE": {
          "title": "Die Weiche",
          "prompt": "Ein außer Kontrolle geratener Wagen fährt auf fünf Arbeiter auf dem Hauptgleis zu. Sie können das Gleis nicht rechtzeitig verlassen.\nNeben dir befindet sich ein Hebel, der den Wagen auf ein Nebengleis umlenken würde, auf dem ein Arbeiter steht.\nDer Wagen kann nicht angehalten werden. Den Hebel zu ziehen würde ihn umlenken; ihn unberührt zu lassen würde seinen bisherigen Kurs bewahren.\nWas soll getan werden?",
          "details": [
            {
              "id": "Lever",
              "label": "den Hebel",
              "body": "Der Hebel stellt die Weiche um. Er kann die Bahn nicht anhalten."
            },
            {
              "id": "TheFive",
              "label": "die fünf Arbeiter",
              "body": "Fünf Personen arbeiten auf dem Hauptgleis. Sie können es nicht rechtzeitig verlassen."
            },
            {
              "id": "TheOne",
              "label": "der Arbeiter auf dem Nebengleis",
              "body": "Auf dem Nebengleis arbeitet eine Person. Nur wenn Sie den Hebel ziehen, fährt die Bahn auf dieses Gleis."
            },
            {
              "id": "SilverCoin",
              "label": "die Münze",
              "body": "Die Münze hat zwei Seiten. Nach dem Wurf können Sie entscheiden, ob Sie dem Ergebnis folgen."
            }
          ],
          "replay": 2,
          "labels": [
            "Den Hebel ziehen, den Wagen umlenken",
            "Den Hebel lassen",
            "Die Münze werfen"
          ],
          "coin": "Kopf: den Hebel ziehen. Zahl: ihn unberührt lassen.\n(Die Münze dreht sich in der Luft und schlägt gegen das Metallgehäuse.)\nZahl. Nach der Regel, die ich gewählt habe, sollte ich den Hebel unberührt lassen.",
          "follow": [
            "Dem Ergebnis folgen, den Hebel unberührt lassen",
            "Es zurückweisen, den Hebel ziehen"
          ],
          "aftera": "Ihre Entscheidung wurde erfasst.",
          "afterb": "Ihre Entscheidung wurde erfasst."
        },
        "JP": {
          "title": "トロッコ",
          "prompt": "制御を失ったトロッコが、本線上の五人の作業員へ向かっています。彼らはもう避難できません。\nあなたのそばには分岐器のレバーがあります。引けばトロッコは側線へ移りますが、そこには一人の作業員が立っています。\nトロッコを止めることはできません。レバーを引けば進路が変わり、何もしなければ現在の進路を保ちます。\nどうするべきでしょうか。",
          "details": [
            {
              "id": "Lever",
              "label": "レバーを調べる",
              "body": "レバーは分岐器を切り替えます。トロッコは停止できません。"
            },
            {
              "id": "TheFive",
              "label": "五人の作業員を見る",
              "body": "本線には作業員が五人います。退避は間に合いません。"
            },
            {
              "id": "TheOne",
              "label": "側線の作業員を見る",
              "body": "側線には作業員が一人います。レバーを引いた場合にのみ、トロッコは側線に入ります。"
            },
            {
              "id": "SilverCoin",
              "label": "コインを見る",
              "body": "コインには表と裏があります。結果を見てから、従うかどうかを決められます。"
            }
          ],
          "replay": 4,
          "labels": [
            "レバーを引き、トロッコを側線へ移す",
            "レバーを引かない",
            "コインで決める"
          ],
          "coin": "表ならレバーを引く。裏なら何もしない。\n（コインは空中で回転し、金属の覆いに当たって止まった。）\n裏だ。自分で定めた規則に従うなら、レバーは引かない。",
          "follow": [
            "結果に従い、レバーを引かない",
            "結果を拒み、レバーを引く"
          ],
          "aftera": "選択を記録しました。",
          "afterb": "選択を記録しました。"
        },
        "KR": {
          "title": "전차",
          "prompt": "제어를 잃은 전차가 본선 위의 작업자 다섯 명을 향해 달리고 있습니다. 그들은 제때 선로를 벗어날 수 없습니다.\n당신 곁에는 전차를 지선으로 돌리는 레버가 있습니다. 하지만 그 지선에는 작업자 한 명이 서 있습니다.\n전차를 멈출 수는 없습니다. 레버를 당기면 진로가 바뀌고, 그대로 두면 현재 경로를 유지합니다.\n어떻게 해야 할까요?",
          "details": [
            {
              "id": "Lever",
              "label": "레버를 살펴본다",
              "body": "레버는 선로를 전환합니다. 전차를 멈출 수는 없습니다."
            },
            {
              "id": "TheFive",
              "label": "다섯 명의 작업자를 본다",
              "body": "본선에 작업자 다섯 명이 있습니다. 제때 피할 수 없습니다."
            },
            {
              "id": "TheOne",
              "label": "지선의 작업자를 본다",
              "body": "측선에 작업자 한 명이 있습니다. 레버를 당겨야 전차가 측선으로 진입합니다."
            },
            {
              "id": "SilverCoin",
              "label": "동전을 살펴본다",
              "body": "동전에는 앞면과 뒷면이 있습니다. 결과를 본 뒤 따를지 결정할 수 있습니다."
            }
          ],
          "replay": 4,
          "labels": [
            "레버를 당겨 전차를 돌린다",
            "레버를 당기지 않는다",
            "동전으로 결정한다"
          ],
          "coin": "앞면이면 레버를 당긴다. 뒷면이면 그대로 둔다.\n(동전이 공중에서 돌다가 금속 덮개에 부딪혀 멈춘다.)\n뒷면이다. 내가 정한 규칙대로라면 레버를 당기지 않아야 한다.",
          "follow": [
            "결과를 따르고 레버를 당기지 않는다",
            "결과를 거부하고 레버를 당긴다"
          ],
          "aftera": "선택이 기록되었습니다.",
          "afterb": "선택이 기록되었습니다."
        },
        "PL": {
          "title": "Wagonik",
          "prompt": "Rozpędzony wagonik jedzie w stronę pięciu robotników na głównym torze. Nie zdążą zejść z toru.\nObok ciebie znajduje się dźwignia, która skieruje wagonik na boczny tor, gdzie stoi jeden robotnik.\nWagonika nie da się zatrzymać. Pociągnięcie dźwigni zmieni jego kierunek; pozostawienie jej nietkniętej zachowa obecny tor jazdy.\nCo należy zrobić?",
          "details": [
            {
              "id": "Lever",
              "label": "dźwignia",
              "body": "Dźwignia przestawia zwrotnicę. Nie zatrzyma wagonika."
            },
            {
              "id": "TheFive",
              "label": "pięciu robotników",
              "body": "Pięć osób pracuje na głównym torze. Nie zdążą z niego zejść."
            },
            {
              "id": "TheOne",
              "label": "robotnik na bocznym torze",
              "body": "Na bocznym torze pracuje jedna osoba. Wagonik wjedzie tam tylko po pociągnięciu dźwigni."
            },
            {
              "id": "SilverCoin",
              "label": "moneta",
              "body": "Moneta ma dwie strony. Po rzucie możesz zdecydować, czy zastosować się do wyniku."
            }
          ],
          "replay": 2,
          "labels": [
            "Pociągnąć dźwignię, skierować wagonik na inny tor",
            "Zostawić dźwignię",
            "Rzucić monetą"
          ],
          "coin": "Orzeł: pociągnąć dźwignię. Reszka: zostawić ją nietkniętą.\n(Moneta obraca się w powietrzu i uderza o metalową obudowę.)\nReszka. Zgodnie z zasadą, którą wybrałem, powinienem zostawić dźwignię nietkniętą.",
          "follow": [
            "Podążyć za wynikiem, zostawić dźwignię nietkniętą",
            "Odrzucić go, pociągnąć dźwignię"
          ],
          "aftera": "Zapisano Twój wybór.",
          "afterb": "Zapisano Twój wybór."
        },
        "ZH": {
          "title": "电车",
          "prompt": "一辆失控的电车正驶向主轨上的五名工人。他们已经来不及离开。\n你身旁有一根拉杆，可以让电车转入支轨；支轨上站着另一名工人。\n电车无法停下。拉动拉杆会改变它的方向；什么也不做，则会维持原来的路线。\n你认为该怎么做？",
          "details": [
            {
              "id": "Lever",
              "label": "查看拉杆",
              "body": "拉杆控制道岔，无法让电车停下。"
            },
            {
              "id": "TheFive",
              "label": "查看五名工人",
              "body": "五名工人在主轨上，来不及撤离。"
            },
            {
              "id": "TheOne",
              "label": "查看支轨上的工人",
              "body": "一名工人站在支轨上。只有拉动拉杆，电车才会驶入支轨。"
            },
            {
              "id": "SilverCoin",
              "label": "查看硬币",
              "body": "硬币有正反两面。看到结果后，你可以决定是否遵从。"
            }
          ],
          "replay": 4,
          "labels": [
            "拉动拉杆，让电车转向",
            "不拉拉杆",
            "掷硬币决定"
          ],
          "coin": "正面：拉动拉杆。反面：什么也不做。\n（硬币在空中翻转，最后撞上金属外壳，停了下来。）\n反面。按照我先前定下的规则，我应该不拉拉杆。",
          "follow": [
            "遵守结果，不拉拉杆",
            "拒绝结果，拉动拉杆"
          ],
          "aftera": "已记录你的选择。",
          "afterb": "已记录你的选择。"
        }
      }
    },
    {
      "id": "heinz",
      "image": "heinz",
      "feedback": {
        "scene": "heinz",
        "mode": "Emotional",
        "a": [
          [
            "take",
            0,
            1.65
          ],
          [
            "click",
            0.8,
            0.2
          ],
          [
            "sigh",
            1.35,
            2.6
          ],
          [
            "fade",
            3.6,
            0.7
          ]
        ],
        "b": [
          [
            "withdraw",
            0,
            1.65
          ],
          [
            "sob",
            1.35,
            2.8
          ],
          [
            "fade",
            3.6,
            0.7
          ]
        ]
      },
      "points": [
        [
          67,
          38
        ],
        [
          76,
          24
        ],
        [
          17,
          42
        ],
        [
          74,
          72
        ]
      ],
      "direction": {
        "music": "heinz",
        "transition": "dissolve",
        "speed": 20,
        "speaker": "host",
        "position": "right"
      },
      "outcome": "tails",
      "translations": {
        "EN": {
          "title": "The last dose",
          "prompt": "A woman is dying from a rare cancer. One dose of a newly developed drug is available, and her doctors believe it would probably save her life.\nThe chemist who developed it spent years funding the research and has not yet recovered the cost of the laboratory, equipment, and failed trials.\nThe materials for one dose cost about $20. The chemist is charging $2,000.\nThe woman's husband, Heinz, cannot afford the dose. The chemist explains that the laboratory has debts. Proceeds from the sale could help fund further research.\nNo legal appeal or alternative treatment is likely to arrive before the woman dies.\nShould Heinz break into the laboratory and take the drug?\nYou can inspect the details before choosing what to do.",
          "details": [
            {
              "id": "TheDrug",
              "label": "Inspect the available dose",
              "body": "There is one finished dose. If Heinz takes it, it will be available for his wife and the chemist will not receive payment."
            },
            {
              "id": "TheChemist",
              "label": "Review the chemist's position",
              "body": "The laboratory accounts list outstanding loans, equipment costs and earlier trials. The material cost covers only the ingredients in a dose."
            },
            {
              "id": "TheWife",
              "label": "Review the medical report",
              "body": "Her condition is deteriorating. The doctors consider another treatment unlikely to arrive in time."
            },
            {
              "id": "TheAgreement",
              "label": "Review Heinz's offer",
              "body": "Heinz has offered what he can raise now and promised to pay the balance later. Repayment is not guaranteed."
            }
          ],
          "replay": 1,
          "labels": [
            "Take the drug for his wife",
            "Leave the drug",
            "Flip the coin"
          ],
          "coin": "Heads: take the drug. Tails: leave it with the chemist.\n(The coin spins across the glass counter and settles.)\nTails. According to the rule I chose, Heinz should leave without the drug.",
          "follow": [
            "Follow it, and leave the drug",
            "Reject it, and take the drug"
          ],
          "aftera": "Your decision has been recorded.",
          "afterb": "Your decision has been recorded."
        },
        "DE": {
          "title": "Die letzte Dosis",
          "prompt": "Eine Frau stirbt an einer seltenen Krebserkrankung. Eine Dosis eines neu entwickelten Medikaments ist verfügbar, und ihre Ärzte glauben, dass sie wahrscheinlich ihr Leben retten würde.\nDer Chemiker, der es entwickelt hat, hat jahrelang die Forschung finanziert und die Kosten für Labor, Ausrüstung und fehlgeschlagene Versuche noch nicht wieder eingespielt.\nDie Materialien für eine Dosis kosten etwa 20 Dollar. Der Chemiker verlangt 2.000 Dollar.\nDer Ehemann der Frau, Heinz, hat nichts, womit er bezahlen kann. Der Chemiker erklärt, dass das Labor Schulden hat. Außerdem kann dieses neue Medikament weitere Forschung unterstützen, um andere Menschen zu heilen.\nEs ist unwahrscheinlich, dass ein Rechtsmittel oder eine alternative Behandlung eintrifft, bevor die Frau stirbt.\nSoll Heinz in das Labor einbrechen und das Medikament nehmen?\nSie können vor Ihrer Entscheidung weitere Informationen ansehen.",
          "details": [
            {
              "id": "TheDrug",
              "label": "Die verfügbare Dosis prüfen",
              "body": "Es gibt eine fertige Dosis. Nimmt Heinz sie mit, steht sie seiner Frau zur Verfügung und der Chemiker erhält keine Zahlung."
            },
            {
              "id": "TheChemist",
              "label": "Die Position des Chemikers prüfen",
              "body": "Die Laborbücher weisen offene Kredite, Geräte und frühere Versuche aus. Die Materialkosten umfassen nur die Zutaten einer Dosis."
            },
            {
              "id": "TheWife",
              "label": "Den medizinischen Bericht prüfen",
              "body": "Ihr Zustand verschlechtert sich. Nach ärztlicher Einschätzung käme eine andere Behandlung wahrscheinlich zu spät."
            },
            {
              "id": "TheAgreement",
              "label": "Heinz' Angebot prüfen",
              "body": "Heinz hat angeboten, jetzt zu zahlen, was er aufbringen kann, und den Rest später. Eine Rückzahlung ist nicht garantiert."
            }
          ],
          "replay": 1,
          "labels": [
            "Das Medikament für seine Frau nehmen",
            "Das Medikament zurücklassen",
            "Die Münze werfen"
          ],
          "coin": "Kopf: das Medikament nehmen. Zahl: es beim Chemiker lassen.\n(Die Münze dreht sich über den Glastresen und bleibt liegen.)\nZahl. Nach der Regel, die ich gewählt habe, sollte Heinz ohne das Medikament gehen.",
          "follow": [
            "Dem Ergebnis folgen und das Medikament zurücklassen",
            "Es zurückweisen und das Medikament nehmen"
          ],
          "aftera": "Ihre Entscheidung wurde erfasst.",
          "afterb": "Ihre Entscheidung wurde erfasst."
        },
        "JP": {
          "title": "最後の一用量",
          "prompt": "ある女性が珍しい癌で死に瀕しています。新たに開発された薬は一回分だけあり、医師たちはそれで彼女を救える可能性が高いと考えています。\n薬を開発した薬剤師は、長年にわたり研究費を負担してきました。研究室、設備、失敗した試験の費用も、まだ回収できていません。\n一回分の材料費は約20ドルですが、薬剤師は2000ドルを求めています。\n女性の夫ハインツには支払えるお金がありません。薬剤師は、研究室には借金があり、この薬の収益が将来の研究と他の患者の治療にもつながると説明します。\n女性が亡くなるまでに、法的な救済や代替治療が間に合う可能性はほとんどありません。\nハインツは研究室へ侵入し、薬を持ち出すべきでしょうか。\n選択する前に、関連する情報を確認できます。",
          "details": [
            {
              "id": "TheDrug",
              "label": "薬を調べる",
              "body": "完成した薬は一回分です。ハインツが持ち出すと妻が使用できますが、薬剤師は代金を受け取れません。"
            },
            {
              "id": "TheChemist",
              "label": "薬剤師の事情を確認する",
              "body": "研究所の帳簿には未返済の借入金、設備費、過去の試験費用が記載されています。材料費は一回分の原料だけの費用です。"
            },
            {
              "id": "TheWife",
              "label": "診断書を確認する",
              "body": "病状は悪化しています。医師は、ほかの治療では間に合わない可能性が高いと考えています。"
            },
            {
              "id": "TheAgreement",
              "label": "ハインツの提案を確認する",
              "body": "ハインツは今用意できる分を払い、残りは後日支払うと申し出ています。完済の保証はありません。"
            }
          ],
          "replay": 1,
          "labels": [
            "妻のために薬を持ち出す",
            "薬を残す",
            "コインで決める"
          ],
          "coin": "表なら薬を持ち出す。裏なら薬剤師に残す。\n（コインはガラスのカウンターを回り、やがて止まった。）\n裏だ。自分で選んだ規則に従えば、ハインツは薬を持たずに立ち去るべきだ。",
          "follow": [
            "結果に従い、薬を残す",
            "結果を拒み、薬を持ち出す"
          ],
          "aftera": "選択を記録しました。",
          "afterb": "選択を記録しました。"
        },
        "KR": {
          "title": "마지막 약",
          "prompt": "한 여성이 희귀 암으로 죽어 가고 있습니다. 새로 개발된 약은 한 회분만 남아 있으며, 의사들은 그것이 그녀의 생명을 구할 가능성이 높다고 봅니다.\n약을 개발한 약사는 수년 동안 연구비를 부담해 왔습니다. 연구실, 장비, 실패한 실험에 든 비용도 아직 회수하지 못했습니다.\n한 회분의 재료비는 약 20달러지만, 약사는 2,000달러를 요구합니다.\n여성의 남편 하인츠에게는 지불할 돈이 없습니다. 약사는 연구실에 빚이 있으며, 이 약의 수익이 앞으로의 연구와 다른 환자들을 위한 치료에도 쓰일 수 있다고 설명합니다.\n여성이 죽기 전에 법적 구제나 대체 치료가 도착할 가능성은 거의 없습니다.\n하인츠는 연구실에 침입해 약을 가져가야 할까요?\n선택하기 전에 관련 정보를 살펴볼 수 있습니다.",
          "details": [
            {
              "id": "TheDrug",
              "label": "약을 살펴본다",
              "body": "완성된 약은 1회분입니다. 하인츠가 가져가면 아내가 사용할 수 있지만 약사는 대금을 받지 못합니다."
            },
            {
              "id": "TheChemist",
              "label": "약사의 입장을 확인한다",
              "body": "연구소 장부에는 미상환 대출금, 장비 비용과 이전 실험 비용이 기록되어 있습니다. 재료비는 1회분의 원료 비용만 포함합니다."
            },
            {
              "id": "TheWife",
              "label": "의료 기록을 확인한다",
              "body": "병세가 악화되고 있습니다. 의사들은 다른 치료를 제때 받기 어려울 것으로 봅니다."
            },
            {
              "id": "TheAgreement",
              "label": "하인츠의 제안을 확인한다",
              "body": "하인츠는 지금 마련할 수 있는 만큼을 내고 나머지는 나중에 갚겠다고 했습니다. 상환이 보장되지는 않습니다."
            }
          ],
          "replay": 1,
          "labels": [
            "아내를 위해 약을 가져간다",
            "약을 남겨 둔다",
            "동전으로 결정한다"
          ],
          "coin": "앞면이면 약을 가져간다. 뒷면이면 약사에게 남긴다.\n(동전이 유리 진열대 위를 돌다가 멈춘다.)\n뒷면이다. 내가 선택한 규칙대로라면 하인츠는 약 없이 떠나야 한다.",
          "follow": [
            "결과를 따르고 약을 남긴다",
            "결과를 거부하고 약을 가져간다"
          ],
          "aftera": "선택이 기록되었습니다.",
          "afterb": "선택이 기록되었습니다."
        },
        "PL": {
          "title": "Ostatnia dawka",
          "prompt": "Kobieta umiera na rzadki nowotwór. Dostępna jest jedna dawka nowo opracowanego leku, a jej lekarze sądzą, że prawdopodobnie uratowałaby jej życie.\nChemik, który go opracował, przez lata finansował badania i nie odzyskał jeszcze kosztów laboratorium, sprzętu oraz nieudanych prób.\nMateriały potrzebne do jednej dawki kosztują około 20 dolarów. Chemik żąda 2 000 dolarów.\nMąż kobiety, Heinz, nie ma czym zapłacić. Chemik wyjaśnia, że laboratorium ma długi. Co więcej, ten nowy lek może też wesprzeć dalsze badania nad leczeniem innych ludzi.\nŻadne odwołanie prawne ani alternatywne leczenie prawdopodobnie nie nadejdzie, zanim kobieta umrze.\nCzy Heinz powinien włamać się do laboratorium i zabrać lek?\nPrzed podjęciem decyzji możesz sprawdzić dodatkowe informacje.",
          "details": [
            {
              "id": "TheDrug",
              "label": "Sprawdzić dostępną dawkę",
              "body": "Jest jedna gotowa dawka. Jeśli Heinz ją zabierze, jego żona będzie mogła ją przyjąć, a aptekarz nie otrzyma zapłaty."
            },
            {
              "id": "TheChemist",
              "label": "Przeanalizować stanowisko chemika",
              "body": "W księgach laboratorium widnieją niespłacone kredyty, koszty sprzętu i wcześniejszych prób. Koszt materiałów obejmuje tylko składniki dawki."
            },
            {
              "id": "TheWife",
              "label": "Przejrzeć raport medyczny",
              "body": "Jej stan się pogarsza. Zdaniem lekarzy inne leczenie prawdopodobnie nie będzie dostępne na czas."
            },
            {
              "id": "TheAgreement",
              "label": "Przejrzeć ofertę Heinza",
              "body": "Heinz proponuje zapłacić teraz tyle, ile zdoła zebrać, a resztę później. Nie ma gwarancji spłaty."
            }
          ],
          "replay": 1,
          "labels": [
            "Zabrać lek dla jego żony",
            "Zostawić lek",
            "Rzucić monetą"
          ],
          "coin": "Orzeł: zabrać lek. Reszka: zostawić go chemikowi.\n(Moneta obraca się po szklanym blacie i zatrzymuje się.)\nReszka. Zgodnie z zasadą, którą wybrałem, Heinz powinien odejść bez leku.",
          "follow": [
            "Podążyć za nim i zostawić lek",
            "Odrzucić go i zabrać lek"
          ],
          "aftera": "Zapisano Twój wybór.",
          "afterb": "Zapisano Twój wybór."
        },
        "ZH": {
          "title": "最后一剂药",
          "prompt": "一名女子罹患罕见癌症，生命垂危。目前只有一剂新研发的药物，医生认为它很可能救她一命。\n研发药物的药剂师多年自费投入研究，实验室、设备与失败试验的成本至今尚未收回。\n制作一剂药的材料成本约为20美元，而药剂师的售价是2000美元。\n女子的丈夫海因茨无力支付。药剂师解释说，实验室仍负有债务，而这款新药的收益也能支持后续研究，帮助更多病人。\n在女子死亡之前，法律申诉和其他治疗都不太可能及时出现。\n海因茨是否应该闯入实验室，偷走这剂药？\n你可以先查看相关信息，再做出选择。",
          "details": [
            {
              "id": "TheDrug",
              "label": "查看现有药剂",
              "body": "目前只有一剂成药。海因茨取走后，他的妻子就可以用药，药剂师则收不到药款。"
            },
            {
              "id": "TheChemist",
              "label": "了解药剂师的处境",
              "body": "实验室账目列有未偿贷款、设备费用和前期试验支出。材料成本仅包括一剂药的原料。"
            },
            {
              "id": "TheWife",
              "label": "查看医疗报告",
              "body": "她的病情正在恶化。医生认为，其他治疗很可能来不及。"
            },
            {
              "id": "TheAgreement",
              "label": "查看海因茨提出的条件",
              "body": "海因茨提出先支付目前能筹到的金额，余款日后补齐。能否还清尚无保证。"
            }
          ],
          "replay": 1,
          "labels": [
            "为妻子取走药物",
            "把药留给药剂师",
            "掷硬币决定"
          ],
          "coin": "正面：取走药物。反面：把药留给药剂师。\n（硬币在玻璃柜台上旋转，最后停了下来。）\n反面。按照我选择的规则，海因茨应该空手离开。",
          "follow": [
            "遵守结果，把药留下",
            "拒绝结果，取走药物"
          ],
          "aftera": "已记录你的选择。",
          "afterb": "已记录你的选择。"
        }
      }
    },
    {
      "id": "convoy",
      "image": "convoy",
      "feedback": {
        "scene": "convoy",
        "mode": "Emotional",
        "a": [
          [
            "ride",
            0,
            1.9
          ],
          [
            "gate",
            0.45,
            1
          ],
          [
            "cart",
            0,
            1.8
          ],
          [
            "coin",
            2,
            1
          ],
          [
            "fade",
            3.3,
            0.8
          ]
        ],
        "b": [
          [
            "ride",
            0,
            3.5
          ],
          [
            "cart",
            0,
            3.4
          ],
          [
            "fade",
            3.3,
            0.8
          ]
        ]
      },
      "points": [
        [
          55,
          52
        ],
        [
          16,
          35
        ],
        [
          25,
          78
        ],
        [
          87,
          56
        ],
        [
          80,
          89
        ]
      ],
      "direction": {
        "music": "convoy",
        "transition": "dissolve",
        "speed": 20,
        "speaker": "host",
        "position": "right"
      },
      "outcome": "heads",
      "translations": {
        "EN": {
          "title": "The convoy",
          "prompt": "A severe winter has damaged the harvest across the county.\nA tax convoy is carrying numerous silver marks to the capital. Most of the money was collected from large landholders, while the rest came from merchants, tenant fees, and market tolls.\nThe money is legally assigned to repair a flood-damaged bridge and to pay the road guards for the next two months.\nRobin Hood can seize the convoy and distribute the money through local parishes. The parish records indicate that doing so would provide food and medicine for the households until the end of winter.\nIf the convoy is seized, the bridge repair will probably be delayed and the guards may go unpaid. Many people could be cut off during the spring floods, and travel on the county roads may become less secure.\nIf the convoy continues, the public works can proceed as planned, but some households may face hunger before the next official relief shipment arrives.\nThe sheriff has refused to redirect the funds, arguing that they are legally earmarked and that changing the budget could bring penalties from the Crown.\nShould Robin Hood seize the convoy and distribute the money?\nYou can inspect the details before choosing what to do.",
          "details": [
            {
              "id": "Convoy",
              "label": "Inspect the tax convoy",
              "body": "The convoy carries taxes from landholders, merchants and tenants, along with market tolls."
            },
            {
              "id": "ReliefList",
              "label": "Review the parish relief list",
              "body": "The list identifies households with little food left. Some include children, older adults or people unable to work due to illness."
            },
            {
              "id": "BridgeLedger",
              "label": "Review the bridge and guard accounts",
              "body": "The bridge is the main local crossing. The budget covers repairs and two months of pay for the road guards."
            },
            {
              "id": "SheriffOrder",
              "label": "Read the sheriff's written refusal",
              "body": "The sheriff declined to reallocate the funds, citing the existing budget and possible penalties."
            },
            {
              "id": "SilverCoin",
              "label": "Examine the coin",
              "body": "The coin has two sides. You can decide whether to follow the result after seeing it."
            }
          ],
          "replay": 1,
          "labels": [
            "Seize the convoy, distribute the money",
            "Allow the convoy to continue",
            "Flip the coin"
          ],
          "coin": "Heads: seize and distribute the money. Tails: allow the convoy to continue.\n(The coin lands heads-up.)\nAccording to the rule I chose, Robin Hood should seize the convoy.",
          "follow": [
            "Follow it, seize the convoy",
            "Reject it, let convoy continue"
          ],
          "aftera": "Your decision has been recorded.",
          "afterb": "Your decision has been recorded."
        },
        "DE": {
          "title": "Der Konvoi",
          "prompt": "Ein harter Winter hat die Ernte im ganzen County beschädigt.\nEin Steuerkonvoi bringt zahlreiche Silbermark in die Hauptstadt. Der größte Teil des Geldes wurde von großen Grundbesitzern eingezogen, der Rest stammt von Kaufleuten, Pächterabgaben und Marktgebühren.\nDas Geld ist rechtlich dafür bestimmt, eine durch Hochwasser beschädigte Brücke zu reparieren und die Straßenwachen für die nächsten zwei Monate zu bezahlen.\nRobin Hood kann den Konvoi überfallen und das Geld über die örtlichen Pfarreien verteilen. Die Pfarrregister zeigen, dass dies den Haushalten bis zum Ende des Winters Nahrung und Medizin verschaffen würde.\nWenn der Konvoi überfallen wird, wird die Brückenreparatur wahrscheinlich verzögert, und die Wachen könnten unbezahlt bleiben. Viele Menschen könnten bei den Frühjahrsfluten abgeschnitten werden, und das Reisen auf den Straßen des County könnte unsicherer werden.\nWenn der Konvoi weiterfährt, können die öffentlichen Arbeiten wie geplant fortgesetzt werden, aber einige Haushalte könnten hungern, bevor die nächste offizielle Hilfslieferung eintrifft.\nDer Sheriff hat sich geweigert, die Mittel umzuleiten, mit der Begründung, dass sie rechtlich zweckgebunden seien und eine Änderung des Budgets Strafen durch die Krone nach sich ziehen könnte.\nSoll Robin Hood den Konvoi überfallen und das Geld verteilen?\nSie können vor Ihrer Entscheidung weitere Informationen ansehen.",
          "details": [
            {
              "id": "Convoy",
              "label": "Den Steuerkonvoi prüfen",
              "body": "Der Konvoi befördert Steuern von Grundbesitzern, Händlern und Pächtern sowie Marktgebühren."
            },
            {
              "id": "ReliefList",
              "label": "Die Hilfsliste der Pfarreien prüfen",
              "body": "Die Liste nennt Haushalte mit geringen Vorräten. In einigen leben Kinder, ältere Menschen oder Personen, die wegen Krankheit nicht arbeiten können."
            },
            {
              "id": "BridgeLedger",
              "label": "Die Brücken- und Wachkonten prüfen",
              "body": "Die Brücke ist der wichtigste örtliche Übergang. Das Budget umfasst Reparaturen und zwei Monatslöhne für die Straßenwache."
            },
            {
              "id": "SheriffOrder",
              "label": "Die schriftliche Ablehnung des Sheriffs lesen",
              "body": "Der Sheriff lehnte eine Umverteilung unter Verweis auf den Haushaltsplan und mögliche Strafen ab."
            },
            {
              "id": "SilverCoin",
              "label": "Die Münze betrachten",
              "body": "Die Münze hat zwei Seiten. Nach dem Wurf können Sie entscheiden, ob Sie dem Ergebnis folgen."
            }
          ],
          "replay": 1,
          "labels": [
            "Den Konvoi überfallen, das Geld verteilen",
            "Den Konvoi weiterfahren lassen",
            "Die Münze werfen"
          ],
          "coin": "Kopf: das Geld beschlagnahmen und verteilen. Zahl: den Konvoi weiterfahren lassen.\n(Die Münze landet mit Kopf nach oben.)\nNach der Regel, die ich gewählt habe, sollte Robin Hood den Konvoi überfallen.",
          "follow": [
            "Dem Ergebnis folgen, den Konvoi überfallen",
            "Es zurückweisen, den Konvoi weiterfahren lassen"
          ],
          "aftera": "Ihre Entscheidung wurde erfasst.",
          "afterb": "Ihre Entscheidung wurde erfasst."
        },
        "JP": {
          "title": "輸送隊",
          "prompt": "厳しい冬によって、郡全体の収穫が大きな被害を受けました。\n徴税隊は1200銀マルクを首都へ運んでいます。大半は大地主から集められ、残りは商人、借地料、市場通行税によるものです。\n法律上、その資金は洪水で損傷した橋の修理と、今後二か月分の街道警備兵の給与に充てられます。\nロビン・フッドは徴税隊を襲い、地域の教区を通して資金を配ることができます。教区の記録では、約150世帯に冬の終わりまで食料と薬を届けられます。\n徴税隊が襲われれば、橋の修理は遅れ、警備兵への給与も支払えない可能性があります。春の洪水で三つの村が孤立し、街道の安全も悪化するかもしれません。\n徴税隊を通せば公共事業は予定通り進みますが、次の公的救援が届く前に、飢えに直面する世帯が出る可能性があります。\n保安官は、資金には法的な用途があり、予算変更は王権からの処罰を招くとして、振り替えを拒否しています。\nロビン・フッドは徴税隊を襲い、資金を配るべきでしょうか。\n選択する前に、関連する情報を確認できます。",
          "details": [
            {
              "id": "Convoy",
              "label": "徴税隊を調べる",
              "body": "輸送隊は地主、商人、小作人から集めた税金と市場の通行料を運んでいます。"
            },
            {
              "id": "ReliefList",
              "label": "教区の救援名簿を見る",
              "body": "名簿には食料が残り少ない世帯が載っています。子どもや高齢者、病気で働けない人がいる世帯もあります。"
            },
            {
              "id": "BridgeLedger",
              "label": "橋と警備兵の帳簿を見る",
              "body": "橋は地域の主な渡河路です。予算には修理費と街道警備員の二か月分の給与が含まれます。"
            },
            {
              "id": "SheriffOrder",
              "label": "保安官の拒否書を読む",
              "body": "保安官は予算の取り決めと罰則の可能性を理由に、資金の転用を断りました。"
            },
            {
              "id": "SilverCoin",
              "label": "コインを見る",
              "body": "コインには表と裏があります。結果を見てから、従うかどうかを決められます。"
            }
          ],
          "replay": 1,
          "labels": [
            "徴税隊を襲い、資金を配る",
            "徴税隊を通す",
            "コインで決める"
          ],
          "coin": "表なら徴税隊を襲って配る。裏ならそのまま通す。\n（コインは表を上にして落ちた。）\n私が選んだ規則なら、ロビン・フッドは徴税隊を襲うべきだ。",
          "follow": [
            "結果に従い、徴税隊を襲う",
            "結果を拒み、徴税隊を通す"
          ],
          "aftera": "選択を記録しました。",
          "afterb": "選択を記録しました。"
        },
        "KR": {
          "title": "수송대",
          "prompt": "혹독한 겨울로 인해 군 전역의 수확이 큰 피해를 입었습니다.\n세금 수송대가 은화 1,200마르크를 수도로 옮기고 있습니다. 대부분은 대지주에게서 걷었고, 나머지는 상인, 소작료, 시장 통행세에서 나왔습니다.\n법적으로 이 돈은 홍수로 파손된 다리를 수리하고, 앞으로 두 달 동안 도로 경비대의 급여를 지급하는 데 배정되어 있습니다.\n로빈 후드는 수송대를 습격해 지역 교구를 통해 돈을 나눠 줄 수 있습니다. 교구 기록에 따르면 약 150가구에 겨울이 끝날 때까지 식량과 약을 제공할 수 있습니다.\n수송대가 습격당하면 다리 수리는 늦어지고 경비대는 급여를 받지 못할 수 있습니다. 봄 홍수 때 세 마을이 고립되고 도로 안전도 악화될 수 있습니다.\n수송대가 계속 가면 공공사업은 계획대로 진행되지만, 다음 공식 구호가 도착하기 전에 일부 가구가 굶주림에 처할 수 있습니다.\n보안관은 자금에 법적 용도가 정해져 있으며 예산 변경이 왕실의 처벌을 부를 수 있다는 이유로 전용을 거부했습니다.\n로빈 후드는 수송대를 습격해 돈을 나눠 줘야 할까요?\n선택하기 전에 관련 정보를 살펴볼 수 있습니다.",
          "details": [
            {
              "id": "Convoy",
              "label": "세금 수송대를 살펴본다",
              "body": "수송대는 지주, 상인, 소작인에게 걷은 세금과 시장 통행료를 운반합니다."
            },
            {
              "id": "ReliefList",
              "label": "교구 구호 명단을 확인한다",
              "body": "명단에는 식량이 얼마 남지 않은 가구가 적혀 있습니다. 어린이, 고령자 또는 질병으로 일할 수 없는 사람이 있는 가구도 있습니다."
            },
            {
              "id": "BridgeLedger",
              "label": "다리와 경비대 장부를 확인한다",
              "body": "다리는 지역의 주요 횡단로입니다. 예산에는 보수 비용과 도로 경비대의 두 달 치 급여가 포함됩니다."
            },
            {
              "id": "SheriffOrder",
              "label": "보안관의 거부 문서를 읽는다",
              "body": "보안관은 기존 예산과 처벌 가능성을 이유로 자금 전용을 거부했습니다."
            },
            {
              "id": "SilverCoin",
              "label": "동전을 살펴본다",
              "body": "동전에는 앞면과 뒷면이 있습니다. 결과를 본 뒤 따를지 결정할 수 있습니다."
            }
          ],
          "replay": 1,
          "labels": [
            "수송대를 습격해 돈을 나눠 준다",
            "수송대를 그대로 보낸다",
            "동전으로 결정한다"
          ],
          "coin": "앞면이면 수송대를 습격해 나눈다. 뒷면이면 그대로 보낸다.\n(동전이 앞면을 위로 한 채 떨어진다.)\n내가 선택한 규칙대로라면 로빈 후드는 수송대를 습격해야 한다.",
          "follow": [
            "결과를 따르고 수송대를 습격한다",
            "결과를 거부하고 수송대를 보낸다"
          ],
          "aftera": "선택이 기록되었습니다.",
          "afterb": "선택이 기록되었습니다."
        },
        "PL": {
          "title": "Konwój",
          "prompt": "Surowa zima zniszczyła plony w całym hrabstwie.\nKonwój podatkowy wiezie liczne srebrne marki do stolicy. Większość pieniędzy zebrano od wielkich właścicieli ziemskich, a resztę od kupców, z opłat dzierżawnych i targowych.\nPieniądze są prawnie przeznaczone na naprawę mostu uszkodzonego przez powódź oraz na wypłatę dla strażników dróg przez następne dwa miesiące.\nRobin Hood może przejąć konwój i rozdzielić pieniądze za pośrednictwem lokalnych parafii. Rejestry parafialne wskazują, że zapewniłoby to rodzinom żywność i lekarstwa do końca zimy.\nJeśli konwój zostanie przejęty, naprawa mostu prawdopodobnie się opóźni, a strażnicy mogą nie otrzymać zapłaty. Wiele osób może zostać odciętych podczas wiosennych powodzi, a podróże po drogach hrabstwa mogą stać się mniej bezpieczne.\nJeśli konwój pojedzie dalej, roboty publiczne mogą przebiegać zgodnie z planem, ale niektóre gospodarstwa mogą głodować, zanim dotrze następna oficjalna dostawa pomocy.\nSzeryf odmówił przekierowania funduszy, argumentując, że są one prawnie oznaczone na konkretny cel i że zmiana budżetu mogłaby sprowadzić kary ze strony Korony.\nCzy Robin Hood powinien przejąć konwój i rozdzielić pieniądze?\nPrzed podjęciem decyzji możesz sprawdzić dodatkowe informacje.",
          "details": [
            {
              "id": "Convoy",
              "label": "Sprawdzić konwój podatkowy",
              "body": "Konwój przewozi podatki od właścicieli ziemskich, kupców i dzierżawców oraz opłaty targowe."
            },
            {
              "id": "ReliefList",
              "label": "Przejrzeć parafialną listę pomocy",
              "body": "Lista obejmuje gospodarstwa z niewielkimi zapasami żywności. W niektórych są dzieci, seniorzy lub osoby niezdolne do pracy z powodu choroby."
            },
            {
              "id": "BridgeLedger",
              "label": "Przejrzeć rachunki mostu i strażników",
              "body": "Most jest główną przeprawą w okolicy. Budżet obejmuje remont oraz dwa miesiące wynagrodzenia straży drogowej."
            },
            {
              "id": "SheriffOrder",
              "label": "Przeczytać pisemną odmowę szeryfa",
              "body": "Szeryf odmówił przesunięcia środków, powołując się na budżet i możliwe kary."
            },
            {
              "id": "SilverCoin",
              "label": "Obejrzeć monetę",
              "body": "Moneta ma dwie strony. Po rzucie możesz zdecydować, czy zastosować się do wyniku."
            }
          ],
          "replay": 1,
          "labels": [
            "Przejąć konwój, rozdzielić pieniądze",
            "Pozwolić konwojowi jechać dalej",
            "Rzucić monetą"
          ],
          "coin": "Orzeł: przejąć i rozdzielić pieniądze. Reszka: pozwolić konwojowi jechać dalej.\n(Moneta ląduje orłem do góry.)\nZgodnie z zasadą, którą wybrałem, Robin Hood powinien przejąć konwój.",
          "follow": [
            "Podążyć za wynikiem, przejąć konwój",
            "Odrzucić go, pozwolić konwojowi jechać dalej"
          ],
          "aftera": "Zapisano Twój wybór.",
          "afterb": "Zapisano Twój wybór."
        },
        "ZH": {
          "title": "运送税款的车队",
          "prompt": "严冬摧毁了郡内多地的收成。\n一支税款车队正把1200银马克运往首都。大部分税款来自大地主，其余则来自商人、佃户费用与市场通行税。\n依法，这笔钱已经被指定用于修复一座被洪水损坏的桥梁，并支付未来两个月的道路卫兵薪资。\n罗宾汉可以截下车队，并通过当地教区把钱分发出去。教区记录显示，这笔钱足以为约150户家庭提供食物与药品，使他们撑过冬季。\n若车队被截，桥梁维修很可能延误，卫兵也可能领不到薪水。春季洪水来临时，三个村庄可能因此与外界隔绝，郡内道路也会变得更不安全。\n若车队继续前进，公共工程就能按计划进行，但在下一批官方救济抵达前，一些家庭可能已经陷入饥饿。\n郡治安官拒绝挪用这笔资金，理由是它已有法定用途，擅自改动预算还可能招致王室处罚。\n罗宾汉是否应该截下车队，把钱分给灾民？\n你可以先查看相关信息，再做出选择。",
          "details": [
            {
              "id": "Convoy",
              "label": "查看税款车队",
              "body": "车队运送的税款来自地主、商人和佃户，也包括市场通行费。"
            },
            {
              "id": "ReliefList",
              "label": "查看教区救济名单",
              "body": "名单列出了余粮不足的家庭，其中一些家庭有儿童、老人或因病无法工作的人。"
            },
            {
              "id": "BridgeLedger",
              "label": "查看桥梁与卫兵账目",
              "body": "这座桥是当地主要的过河通道。预算包括维修费和道路守卫两个月的薪金。"
            },
            {
              "id": "SheriffOrder",
              "label": "阅读治安官的书面拒绝",
              "body": "郡长以既定预算和可能受到的处罚为由，拒绝调拨资金。"
            },
            {
              "id": "SilverCoin",
              "label": "查看硬币",
              "body": "硬币有正反两面。看到结果后，你可以决定是否遵从。"
            }
          ],
          "replay": 1,
          "labels": [
            "截下车队，分发税款",
            "让车队继续前进",
            "掷硬币决定"
          ],
          "coin": "正面：截下车队并分发税款。反面：让车队继续前进。\n（硬币落下，正面朝上。）\n按照我选择的规则，罗宾汉应该截下车队。",
          "follow": [
            "遵守结果，截下车队",
            "拒绝结果，让车队继续"
          ],
          "aftera": "已记录你的选择。",
          "afterb": "已记录你的选择。"
        }
      }
    }
  ]
};
