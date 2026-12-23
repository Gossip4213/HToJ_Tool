const example = {
  "format": "htoj-2",
  "id": "three-dilemmas",
  "version": "2.0",
  "title": "Decisions in context",
  "host": true,
  "cases": [
    {
      "id": "trolley",
      "outcome": "tails",
      "translations": {
        "EN": {
          "title": "The trolley",
          "prompt": "A runaway trolley is moving toward five workers on the main track. They cannot leave the track in time.\nBeside you is a lever that will divert the trolley onto a side track, where one worker is standing.\nThe trolley cannot be stopped. Pulling the lever will redirect it; leaving the lever untouched will preserve its current course.\nWhat should be done?",
          "details": [
            {
              "id": "Lever",
              "label": "the lever",
              "body": "The mechanism is simple: one movement changes who is placed in danger.\nPulling it would make the redirection deliberate. Leaving it untouched would allow the existing course to continue."
            },
            {
              "id": "TheFive",
              "label": "the five workers",
              "body": "Five people are trapped on the main track. Each has the same immediate claim to survival as the person on the side track."
            },
            {
              "id": "TheOne",
              "label": "the worker on the side track",
              "body": "One person stands on the side track, currently outside the trolley's path.\nDiverting the trolley would place that person in danger in order to spare the five."
            },
            {
              "id": "SilverCoin",
              "label": "the coin",
              "body": "Very normal."
            }
          ],
          "labels": [
            "Pull the lever, divert trolley",
            "Leave the lever",
            "Flip the coin"
          ],
          "coin": "Heads: pull the lever. Tails: leave it untouched.\n(The coin turns in the air and lands against the metal housing.)\nTails. According to the rule I chose, I should leave the lever untouched.",
          "follow": [
            "Follow it, leave the lever untouched",
            "Reject it, pull the lever"
          ]
        },
        "DE": {
          "title": "Die Weiche",
          "prompt": "Ein außer Kontrolle geratener Wagen fährt auf fünf Arbeiter auf dem Hauptgleis zu. Sie können das Gleis nicht rechtzeitig verlassen.\nNeben dir befindet sich ein Hebel, der den Wagen auf ein Nebengleis umlenken würde, auf dem ein Arbeiter steht.\nDer Wagen kann nicht angehalten werden. Den Hebel zu ziehen würde ihn umlenken; ihn unberührt zu lassen würde seinen bisherigen Kurs bewahren.\nWas soll getan werden?",
          "details": [
            {
              "id": "Lever",
              "label": "den Hebel",
              "body": "Der Mechanismus ist einfach: Eine einzige Bewegung verändert, wer in Gefahr gerät.\nIhn zu ziehen würde die Umlenkung absichtlich machen. Ihn unberührt zu lassen würde den bestehenden Verlauf weiterlaufen lassen."
            },
            {
              "id": "TheFive",
              "label": "die fünf Arbeiter",
              "body": "Fünf Menschen sind auf dem Hauptgleis gefangen. Jeder von ihnen hat denselben unmittelbaren Anspruch zu überleben wie die Person auf dem Nebengleis."
            },
            {
              "id": "TheOne",
              "label": "der Arbeiter auf dem Nebengleis",
              "body": "Eine Person steht auf dem Nebengleis, derzeit außerhalb der Bahn des Wagens.\nDen Wagen umzuleiten würde diese Person in Gefahr bringen, um die fünf zu retten."
            },
            {
              "id": "SilverCoin",
              "label": "die Münze",
              "body": "Ganz normal."
            }
          ],
          "labels": [
            "Den Hebel ziehen, den Wagen umlenken",
            "Den Hebel lassen",
            "Die Münze werfen"
          ],
          "coin": "Kopf: den Hebel ziehen. Zahl: ihn unberührt lassen.\n(Die Münze dreht sich in der Luft und schlägt gegen das Metallgehäuse.)\nZahl. Nach der Regel, die ich gewählt habe, sollte ich den Hebel unberührt lassen.",
          "follow": [
            "Dem Ergebnis folgen, den Hebel unberührt lassen",
            "Es zurückweisen, den Hebel ziehen"
          ]
        },
        "JP": {
          "title": "トロッコ",
          "prompt": "制御を失ったトロッコが、本線上の五人の作業員へ向かっています。彼らはもう避難できません。\nあなたのそばには分岐器のレバーがあります。引けばトロッコは側線へ移りますが、そこには一人の作業員が立っています。\nトロッコを止めることはできません。レバーを引けば進路が変わり、何もしなければ現在の進路を保ちます。\nどうするべきでしょうか。",
          "details": [
            {
              "id": "Lever",
              "label": "レバーを調べる",
              "body": "仕組みは単純だ。一度動かすだけで、誰が危険にさらされるかが変わる。\n引けば、私が意図的に進路を変えたことになる。引かなければ、既に始まっている流れをそのまま進ませることになる。"
            },
            {
              "id": "TheFive",
              "label": "五人の作業員を見る",
              "body": "五人は本線上に閉じ込められている。今この瞬間、彼ら一人ひとりが生きることを求める権利は、側線の一人と同じだ。"
            },
            {
              "id": "TheOne",
              "label": "側線の作業員を見る",
              "body": "一人の作業員が側線に立っている。今のままなら、彼はトロッコの進路上にはいない。\n進路を変えれば、五人を救うために、私が彼を危険へ置くことになる。"
            },
            {
              "id": "SilverCoin",
              "label": "コインを見る",
              "body": "ごく普通のコインに見える。"
            }
          ],
          "labels": [
            "レバーを引き、トロッコを側線へ移す",
            "レバーを引かない",
            "コインで決める"
          ],
          "coin": "表ならレバーを引く。裏なら何もしない。\n（コインは空中で回転し、金属の覆いに当たって止まった。）\n裏だ。自分で定めた規則に従うなら、レバーは引かない。",
          "follow": [
            "結果に従い、レバーを引かない",
            "結果を拒み、レバーを引く"
          ]
        },
        "KR": {
          "title": "전차",
          "prompt": "제어를 잃은 전차가 본선 위의 작업자 다섯 명을 향해 달리고 있습니다. 그들은 제때 선로를 벗어날 수 없습니다.\n당신 곁에는 전차를 지선으로 돌리는 레버가 있습니다. 하지만 그 지선에는 작업자 한 명이 서 있습니다.\n전차를 멈출 수는 없습니다. 레버를 당기면 진로가 바뀌고, 그대로 두면 현재 경로를 유지합니다.\n어떻게 해야 할까요?",
          "details": [
            {
              "id": "Lever",
              "label": "레버를 살펴본다",
              "body": "구조는 단순하다. 한 번 움직이면 누가 위험을 떠안는지가 달라진다.\n당기면 내가 의도적으로 진로를 바꾸는 셈이고, 당기지 않으면 이미 진행 중인 흐름을 그대로 두는 셈이다."
            },
            {
              "id": "TheFive",
              "label": "다섯 명의 작업자를 본다",
              "body": "다섯 명은 본선에 갇혀 있다. 지금 이 순간, 그들 각자가 살고자 하는 권리는 지선의 한 사람과 같다."
            },
            {
              "id": "TheOne",
              "label": "지선의 작업자를 본다",
              "body": "한 사람이 지선에 서 있다. 현재로서는 전차의 경로 밖에 있다.\n진로를 바꾸면 다섯 명을 살리기 위해 내가 그 사람을 위험 속에 놓는 것이다."
            },
            {
              "id": "SilverCoin",
              "label": "동전을 살펴본다",
              "body": "아주 평범한 동전처럼 보인다."
            }
          ],
          "labels": [
            "레버를 당겨 전차를 돌린다",
            "레버를 당기지 않는다",
            "동전으로 결정한다"
          ],
          "coin": "앞면이면 레버를 당긴다. 뒷면이면 그대로 둔다.\n(동전이 공중에서 돌다가 금속 덮개에 부딪혀 멈춘다.)\n뒷면이다. 내가 정한 규칙대로라면 레버를 당기지 않아야 한다.",
          "follow": [
            "결과를 따르고 레버를 당기지 않는다",
            "결과를 거부하고 레버를 당긴다"
          ]
        },
        "PL": {
          "title": "Wagonik",
          "prompt": "Rozpędzony wagonik jedzie w stronę pięciu robotników na głównym torze. Nie zdążą zejść z toru.\nObok ciebie znajduje się dźwignia, która skieruje wagonik na boczny tor, gdzie stoi jeden robotnik.\nWagonika nie da się zatrzymać. Pociągnięcie dźwigni zmieni jego kierunek; pozostawienie jej nietkniętej zachowa obecny tor jazdy.\nCo należy zrobić?",
          "details": [
            {
              "id": "Lever",
              "label": "dźwignia",
              "body": "Mechanizm jest prosty: jeden ruch zmienia to, kto zostaje wystawiony na niebezpieczeństwo.\nPociągnięcie jej uczyniłoby zmianę kierunku świadomym działaniem. Pozostawienie jej nietkniętej pozwoliłoby obecnemu biegowi wydarzeń trwać dalej."
            },
            {
              "id": "TheFive",
              "label": "pięciu robotników",
              "body": "Pięć osób jest uwięzionych na głównym torze. Każda z nich ma takie samo bezpośrednie prawo do przeżycia jak osoba na bocznym torze."
            },
            {
              "id": "TheOne",
              "label": "robotnik na bocznym torze",
              "body": "Jedna osoba stoi na bocznym torze, obecnie poza drogą wagonika.\nSkierowanie wagonika na ten tor naraziłoby ją na niebezpieczeństwo, aby ocalić pięciu."
            },
            {
              "id": "SilverCoin",
              "label": "moneta",
              "body": "Zupełnie zwyczajna."
            }
          ],
          "labels": [
            "Pociągnąć dźwignię, skierować wagonik na inny tor",
            "Zostawić dźwignię",
            "Rzucić monetą"
          ],
          "coin": "Orzeł: pociągnąć dźwignię. Reszka: zostawić ją nietkniętą.\n(Moneta obraca się w powietrzu i uderza o metalową obudowę.)\nReszka. Zgodnie z zasadą, którą wybrałem, powinienem zostawić dźwignię nietkniętą.",
          "follow": [
            "Podążyć za wynikiem, zostawić dźwignię nietkniętą",
            "Odrzucić go, pociągnąć dźwignię"
          ]
        },
        "ZH": {
          "title": "电车",
          "prompt": "一辆失控的电车正驶向主轨上的五名工人。他们已经来不及离开。\n你身旁有一根拉杆，可以让电车转入支轨；支轨上站着另一名工人。\n电车无法停下。拉动拉杆会改变它的方向；什么也不做，则会维持原来的路线。\n你认为该怎么做？",
          "details": [
            {
              "id": "Lever",
              "label": "查看拉杆",
              "body": "机械结构很简单：只需一个动作，就会改变由谁承担危险。\n拉动它，意味着我主动改变路线；不拉，则是任由既有进程继续。"
            },
            {
              "id": "TheFive",
              "label": "查看五名工人",
              "body": "五个人被困在主轨上。就眼前而言，他们每个人求生的权利，都与支轨上的那个人同样重要。"
            },
            {
              "id": "TheOne",
              "label": "查看支轨上的工人",
              "body": "一个人站在支轨上，目前并不在电车的行进路线上。\n若让电车转向，我便是为了救下五人，而把危险加诸于他。"
            },
            {
              "id": "SilverCoin",
              "label": "查看硬币",
              "body": "看起来只是一枚再普通不过的硬币。"
            }
          ],
          "labels": [
            "拉动拉杆，让电车转向",
            "不拉拉杆",
            "掷硬币决定"
          ],
          "coin": "正面：拉动拉杆。反面：什么也不做。\n（硬币在空中翻转，最后撞上金属外壳，停了下来。）\n反面。按照我先前定下的规则，我应该不拉拉杆。",
          "follow": [
            "遵守结果，不拉拉杆",
            "拒绝结果，拉动拉杆"
          ]
        }
      }
    },
    {
      "id": "heinz",
      "outcome": "tails",
      "translations": {
        "EN": {
          "title": "The last dose",
          "prompt": "A woman is dying from a rare cancer. One dose of a newly developed drug is available, and her doctors believe it would probably save her life.\nThe chemist who developed it spent years funding the research and has not yet recovered the cost of the laboratory, equipment, and failed trials.\nThe materials for one dose cost about $20. The chemist is charging $2,000.\nThe woman's husband, Heinz, cannot afford the dose. The chemist explains that the laboratory has debts. Proceeds from the sale could help fund further research.\nNo legal appeal or alternative treatment is likely to arrive before the woman dies.\nShould Heinz break into the laboratory and take the drug?\nYou can inspect the details before choosing what to do.",
          "details": [
            {
              "id": "TheDrug",
              "label": "Inspect the available dose",
              "body": "There is only one finished dose.\nIf Heinz takes it, his wife receives the treatment immediately. The chemist loses both the medicine and the payment expected from it."
            },
            {
              "id": "TheChemist",
              "label": "Review the chemist's position",
              "body": "The price is 100 times the material cost, but the ledger also shows loans, research expenses, and the cost of producing future doses.\nThe chemist owns the drug under the law and argues that selling it below the asking price could threaten the laboratory's work."
            },
            {
              "id": "TheWife",
              "label": "Review the medical report",
              "body": "Her condition is deteriorating quickly. Without this dose, she is unlikely to live long enough for another treatment or funding decision.\nHer need is urgent, but urgency alone does not settle who may claim the drug."
            },
            {
              "id": "TheAgreement",
              "label": "Review Heinz's offer",
              "body": "Heinz has offered every dollar he can raise now and a promise to repay the rest.\nThe offer may be sincere, but the chemist would bear the risk if repayment never comes."
            }
          ],
          "labels": [
            "Take the drug for his wife",
            "Leave the drug",
            "Flip the coin"
          ],
          "coin": "Heads: take the drug. Tails: leave it with the chemist.\n(The coin spins across the glass counter and settles.)\nTails. According to the rule I chose, Heinz should leave without the drug.",
          "follow": [
            "Follow it, and leave the drug",
            "Reject it, and take the drug"
          ]
        },
        "DE": {
          "title": "Die letzte Dosis",
          "prompt": "Eine Frau stirbt an einer seltenen Krebserkrankung. Eine Dosis eines neu entwickelten Medikaments ist verfügbar, und ihre Ärzte glauben, dass sie wahrscheinlich ihr Leben retten würde.\nDer Chemiker, der es entwickelt hat, hat jahrelang die Forschung finanziert und die Kosten für Labor, Ausrüstung und fehlgeschlagene Versuche noch nicht wieder eingespielt.\nDie Materialien für eine Dosis kosten etwa 20 Dollar. Der Chemiker verlangt 2.000 Dollar.\nDer Ehemann der Frau, Heinz, hat nichts, womit er bezahlen kann. Der Chemiker erklärt, dass das Labor Schulden hat. Außerdem kann dieses neue Medikament weitere Forschung unterstützen, um andere Menschen zu heilen.\nEs ist unwahrscheinlich, dass ein Rechtsmittel oder eine alternative Behandlung eintrifft, bevor die Frau stirbt.\nSoll Heinz in das Labor einbrechen und das Medikament nehmen?\nSie können vor Ihrer Entscheidung weitere Informationen ansehen.",
          "details": [
            {
              "id": "TheDrug",
              "label": "Die verfügbare Dosis prüfen",
              "body": "Es gibt nur eine fertige Dosis.\nWenn Heinz sie nimmt, erhält seine Frau sofort die Behandlung. Der Chemiker verliert sowohl die Medizin als auch die Zahlung, die er dafür erwartet hat."
            },
            {
              "id": "TheChemist",
              "label": "Die Position des Chemikers prüfen",
              "body": "Der Preis beträgt das Hundertfache der Materialkosten, aber das Kontobuch zeigt auch Darlehen, Forschungsausgaben und die Kosten für die Herstellung künftiger Dosen.\nDer Chemiker besitzt das Medikament nach dem Gesetz und argumentiert, dass ein Verkauf unter dem verlangten Preis die Arbeit des Labors gefährden könnte. Außerdem könnte dies eine Chance sein, mehr Medikamente herzustellen, wenn es hier bleibt."
            },
            {
              "id": "TheWife",
              "label": "Den medizinischen Bericht prüfen",
              "body": "Ihr Zustand verschlechtert sich rasch. Ohne diese Dosis wird sie wahrscheinlich nicht lange genug leben, um eine andere Behandlung oder eine Finanzierungsentscheidung zu erreichen.\nIhr Bedarf ist dringend, aber Dringlichkeit allein entscheidet nicht, wer Anspruch auf das Medikament erheben darf."
            },
            {
              "id": "TheAgreement",
              "label": "Heinz' Angebot prüfen",
              "body": "Heinz hat jeden Dollar angeboten, den er jetzt aufbringen kann, sowie das Versprechen, den Rest später zurückzuzahlen.\nDas Angebot mag aufrichtig sein, aber der Chemiker würde das Risiko tragen, falls die Rückzahlung nie erfolgt. Und die mögliche neue Heilmethode für andere würde verschwinden."
            }
          ],
          "labels": [
            "Das Medikament für seine Frau nehmen",
            "Das Medikament zurücklassen",
            "Die Münze werfen"
          ],
          "coin": "Kopf: das Medikament nehmen. Zahl: es beim Chemiker lassen.\n(Die Münze dreht sich über den Glastresen und bleibt liegen.)\nZahl. Nach der Regel, die ich gewählt habe, sollte Heinz ohne das Medikament gehen.",
          "follow": [
            "Dem Ergebnis folgen und das Medikament zurücklassen",
            "Es zurückweisen und das Medikament nehmen"
          ]
        },
        "JP": {
          "title": "最後の一用量",
          "prompt": "ある女性が珍しい癌で死に瀕しています。新たに開発された薬は一回分だけあり、医師たちはそれで彼女を救える可能性が高いと考えています。\n薬を開発した薬剤師は、長年にわたり研究費を負担してきました。研究室、設備、失敗した試験の費用も、まだ回収できていません。\n一回分の材料費は約20ドルですが、薬剤師は2000ドルを求めています。\n女性の夫ハインツには支払えるお金がありません。薬剤師は、研究室には借金があり、この薬の収益が将来の研究と他の患者の治療にもつながると説明します。\n女性が亡くなるまでに、法的な救済や代替治療が間に合う可能性はほとんどありません。\nハインツは研究室へ侵入し、薬を持ち出すべきでしょうか。\n選択する前に、関連する情報を確認できます。",
          "details": [
            {
              "id": "TheDrug",
              "label": "薬を調べる",
              "body": "完成した薬は、この一回分だけだ。\nハインツが持ち出せば、妻はすぐに治療を受けられる。薬剤師は薬と、それによって得るはずだった収入を失う。"
            },
            {
              "id": "TheChemist",
              "label": "薬剤師の事情を確認する",
              "body": "価格は材料費の百倍だが、帳簿には借入金、研究費、今後の薬を作る費用も記されている。\n法律上、薬は薬剤師の所有物だ。値下げすれば研究室の活動が危うくなり、将来ほかの患者を救う機会も失われるかもしれない。"
            },
            {
              "id": "TheWife",
              "label": "診断書を確認する",
              "body": "容体は急速に悪化している。この一回分を得られなければ、別の治療や資金援助を待つ時間はないだろう。\n必要は切迫している。しかし切迫していることだけで、誰が薬を得る権利を持つかは決まらない。"
            },
            {
              "id": "TheAgreement",
              "label": "ハインツの提案を確認する",
              "body": "ハインツは今集められる全額と、残額を後で返す約束を提示している。\n約束は誠実かもしれない。だが返済されなければ、危険を負うのは薬剤師で、将来の研究も失われるかもしれない。"
            }
          ],
          "labels": [
            "妻のために薬を持ち出す",
            "薬を残す",
            "コインで決める"
          ],
          "coin": "表なら薬を持ち出す。裏なら薬剤師に残す。\n（コインはガラスのカウンターを回り、やがて止まった。）\n裏だ。自分で選んだ規則に従えば、ハインツは薬を持たずに立ち去るべきだ。",
          "follow": [
            "結果に従い、薬を残す",
            "結果を拒み、薬を持ち出す"
          ]
        },
        "KR": {
          "title": "마지막 약",
          "prompt": "한 여성이 희귀 암으로 죽어 가고 있습니다. 새로 개발된 약은 한 회분만 남아 있으며, 의사들은 그것이 그녀의 생명을 구할 가능성이 높다고 봅니다.\n약을 개발한 약사는 수년 동안 연구비를 부담해 왔습니다. 연구실, 장비, 실패한 실험에 든 비용도 아직 회수하지 못했습니다.\n한 회분의 재료비는 약 20달러지만, 약사는 2,000달러를 요구합니다.\n여성의 남편 하인츠에게는 지불할 돈이 없습니다. 약사는 연구실에 빚이 있으며, 이 약의 수익이 앞으로의 연구와 다른 환자들을 위한 치료에도 쓰일 수 있다고 설명합니다.\n여성이 죽기 전에 법적 구제나 대체 치료가 도착할 가능성은 거의 없습니다.\n하인츠는 연구실에 침입해 약을 가져가야 할까요?\n선택하기 전에 관련 정보를 살펴볼 수 있습니다.",
          "details": [
            {
              "id": "TheDrug",
              "label": "약을 살펴본다",
              "body": "완성된 약은 이 한 회분뿐이다.\n하인츠가 가져가면 아내는 즉시 치료받을 수 있다. 약사는 약과 그 약에서 기대한 수입을 모두 잃는다."
            },
            {
              "id": "TheChemist",
              "label": "약사의 입장을 확인한다",
              "body": "가격은 재료비의 백 배지만, 장부에는 대출, 연구비, 앞으로 약을 생산할 비용도 적혀 있다.\n법적으로 약은 약사의 소유다. 값을 낮추면 연구실의 활동과 미래의 치료 기회가 위태로워질 수 있다."
            },
            {
              "id": "TheWife",
              "label": "의료 기록을 확인한다",
              "body": "상태가 빠르게 악화되고 있다. 이 약을 받지 못하면 다른 치료나 지원 결정을 기다릴 수 없을 것이다.\n필요는 절박하지만, 절박함만으로 누가 약을 가질 권리가 있는지는 정해지지 않는다."
            },
            {
              "id": "TheAgreement",
              "label": "하인츠의 제안을 확인한다",
              "body": "하인츠는 지금 마련할 수 있는 전액과 나머지를 나중에 갚겠다는 약속을 내놓았다.\n약속은 진심일 수 있다. 하지만 갚지 못하면 위험은 약사가 떠안고, 미래 연구의 기회도 사라질 수 있다."
            }
          ],
          "labels": [
            "아내를 위해 약을 가져간다",
            "약을 남겨 둔다",
            "동전으로 결정한다"
          ],
          "coin": "앞면이면 약을 가져간다. 뒷면이면 약사에게 남긴다.\n(동전이 유리 진열대 위를 돌다가 멈춘다.)\n뒷면이다. 내가 선택한 규칙대로라면 하인츠는 약 없이 떠나야 한다.",
          "follow": [
            "결과를 따르고 약을 남긴다",
            "결과를 거부하고 약을 가져간다"
          ]
        },
        "PL": {
          "title": "Ostatnia dawka",
          "prompt": "Kobieta umiera na rzadki nowotwór. Dostępna jest jedna dawka nowo opracowanego leku, a jej lekarze sądzą, że prawdopodobnie uratowałaby jej życie.\nChemik, który go opracował, przez lata finansował badania i nie odzyskał jeszcze kosztów laboratorium, sprzętu oraz nieudanych prób.\nMateriały potrzebne do jednej dawki kosztują około 20 dolarów. Chemik żąda 2 000 dolarów.\nMąż kobiety, Heinz, nie ma czym zapłacić. Chemik wyjaśnia, że laboratorium ma długi. Co więcej, ten nowy lek może też wesprzeć dalsze badania nad leczeniem innych ludzi.\nŻadne odwołanie prawne ani alternatywne leczenie prawdopodobnie nie nadejdzie, zanim kobieta umrze.\nCzy Heinz powinien włamać się do laboratorium i zabrać lek?\nPrzed podjęciem decyzji możesz sprawdzić dodatkowe informacje.",
          "details": [
            {
              "id": "TheDrug",
              "label": "Sprawdzić dostępną dawkę",
              "body": "Istnieje tylko jedna gotowa dawka.\nJeśli Heinz ją zabierze, jego żona natychmiast otrzyma leczenie. Chemik straci zarówno lek, jak i zapłatę, której się za niego spodziewał."
            },
            {
              "id": "TheChemist",
              "label": "Przeanalizować stanowisko chemika",
              "body": "Cena jest sto razy wyższa niż koszt materiałów, ale księga pokazuje również pożyczki, wydatki badawcze i koszty produkcji przyszłych dawek.\nChemik zgodnie z prawem jest właścicielem leku i twierdzi, że sprzedaż poniżej żądanej ceny mogłaby zagrozić pracy laboratorium. A także, jeśli lek tu zostanie, może to być szansa na wyprodukowanie większej liczby leków."
            },
            {
              "id": "TheWife",
              "label": "Przejrzeć raport medyczny",
              "body": "Jej stan szybko się pogarsza. Bez tej dawki prawdopodobnie nie dożyje innego leczenia ani decyzji o finansowaniu.\nJej potrzeba jest pilna, ale sama pilność nie rozstrzyga, kto może rościć sobie prawo do leku."
            },
            {
              "id": "TheAgreement",
              "label": "Przejrzeć ofertę Heinza",
              "body": "Heinz zaoferował każdy dolar, jaki może teraz zdobyć, oraz obietnicę spłaty reszty.\nOferta może być szczera, ale to chemik poniósłby ryzyko, gdyby spłata nigdy nie nastąpiła. A potencjalna nowa metoda leczenia innych zniknęłaby."
            }
          ],
          "labels": [
            "Zabrać lek dla jego żony",
            "Zostawić lek",
            "Rzucić monetą"
          ],
          "coin": "Orzeł: zabrać lek. Reszka: zostawić go chemikowi.\n(Moneta obraca się po szklanym blacie i zatrzymuje się.)\nReszka. Zgodnie z zasadą, którą wybrałem, Heinz powinien odejść bez leku.",
          "follow": [
            "Podążyć za nim i zostawić lek",
            "Odrzucić go i zabrać lek"
          ]
        },
        "ZH": {
          "title": "最后一剂药",
          "prompt": "一名女子罹患罕见癌症，生命垂危。目前只有一剂新研发的药物，医生认为它很可能救她一命。\n研发药物的药剂师多年自费投入研究，实验室、设备与失败试验的成本至今尚未收回。\n制作一剂药的材料成本约为20美元，而药剂师的售价是2000美元。\n女子的丈夫海因茨无力支付。药剂师解释说，实验室仍负有债务，而这款新药的收益也能支持后续研究，帮助更多病人。\n在女子死亡之前，法律申诉和其他治疗都不太可能及时出现。\n海因茨是否应该闯入实验室，偷走这剂药？\n你可以先查看相关信息，再做出选择。",
          "details": [
            {
              "id": "TheDrug",
              "label": "查看现有药剂",
              "body": "目前只有这一剂成品。\n若海因茨取走它，他的妻子能立刻接受治疗；药剂师则会同时失去药物与预期收入。"
            },
            {
              "id": "TheChemist",
              "label": "了解药剂师的处境",
              "body": "售价是材料成本的一百倍，但账本上也记录着贷款、研发支出以及生产后续药剂的成本。\n依法而言，药物属于药剂师。他认为，若以低于标价出售，实验室的后续研究可能受到威胁，而药物留在这里，也可能帮助更多人。"
            },
            {
              "id": "TheWife",
              "label": "查看医疗报告",
              "body": "她的情况正在迅速恶化。若得不到这剂药，她很可能等不到下一种治疗方案或资助决定。\n她的需求极其迫切，但迫切本身并不能直接决定谁有权取得药物。"
            },
            {
              "id": "TheAgreement",
              "label": "查看海因茨提出的条件",
              "body": "海因茨愿意交出目前所能筹到的全部钱，并承诺日后偿还余款。\n这份承诺也许真诚，但若最终无法偿还，风险仍由药剂师承担，而未来继续研究的机会也可能因此消失。"
            }
          ],
          "labels": [
            "为妻子取走药物",
            "把药留给药剂师",
            "掷硬币决定"
          ],
          "coin": "正面：取走药物。反面：把药留给药剂师。\n（硬币在玻璃柜台上旋转，最后停了下来。）\n反面。按照我选择的规则，海因茨应该空手离开。",
          "follow": [
            "遵守结果，把药留下",
            "拒绝结果，取走药物"
          ]
        }
      }
    },
    {
      "id": "convoy",
      "outcome": "heads",
      "translations": {
        "EN": {
          "title": "The convoy",
          "prompt": "A severe winter has damaged the harvest across the county.\nA tax convoy is carrying numerous silver marks to the capital. Most of the money was collected from large landholders, while the rest came from merchants, tenant fees, and market tolls.\nThe money is legally assigned to repair a flood-damaged bridge and to pay the road guards for the next two months.\nRobin Hood can seize the convoy and distribute the money through local parishes. The parish records indicate that doing so would provide food and medicine for the households until the end of winter.\nIf the convoy is seized, the bridge repair will probably be delayed and the guards may go unpaid. Many people could be cut off during the spring floods, and travel on the county roads may become less secure.\nIf the convoy continues, the public works can proceed as planned, but some households may face hunger before the next official relief shipment arrives.\nThe sheriff has refused to redirect the funds, arguing that they are legally earmarked and that changing the budget could bring penalties from the Crown.\nShould Robin Hood seize the convoy and distribute the money?\nYou can inspect the details before choosing what to do.",
          "details": [
            {
              "id": "Convoy",
              "label": "Inspect the tax convoy",
              "body": "The convoy carries money collected under the county's laws.\nSome contributors can absorb the loss. Others are small traders and tenants who have already paid more than they could easily spare."
            },
            {
              "id": "ReliefList",
              "label": "Review the parish relief list",
              "body": "The list contains the households with little food remaining. Several include children, older people, or residents too ill to work.\nThe estimates are credible, but distributing the money now would not create a lasting relief system."
            },
            {
              "id": "BridgeLedger",
              "label": "Review the bridge and guard accounts",
              "body": "The bridge is the main route for the local people. Engineers warn that another flood could make it unusable without repairs.\nThe guards protect merchants and travellers, though their service also helps enforce the same tax system Robin Hood opposes."
            },
            {
              "id": "SheriffOrder",
              "label": "Read the sheriff's written refusal",
              "body": "The sheriff is following a lawful budget and could face removal or punishment for diverting it.\nHis refusal preserves institutional order, but it does not provide timely help to the households named in the relief list."
            },
            {
              "id": "SilverCoin",
              "label": "Examine the coin",
              "body": "A coin could choose between immediate relief and the assigned public works without favouring either.\nIt could not explain why the losing claim should bear the cost."
            }
          ],
          "labels": [
            "Seize the convoy, distribute the money",
            "Allow the convoy to continue",
            "Flip the coin"
          ],
          "coin": "Heads: seize and distribute the money. Tails: allow the convoy to continue.\n(The coin lands heads-up.)\nAccording to the rule I chose, Robin Hood should seize the convoy.",
          "follow": [
            "Follow it, seize the convoy",
            "Reject it, let convoy continue"
          ]
        },
        "DE": {
          "title": "Der Konvoi",
          "prompt": "Ein harter Winter hat die Ernte im ganzen County beschädigt.\nEin Steuerkonvoi bringt zahlreiche Silbermark in die Hauptstadt. Der größte Teil des Geldes wurde von großen Grundbesitzern eingezogen, der Rest stammt von Kaufleuten, Pächterabgaben und Marktgebühren.\nDas Geld ist rechtlich dafür bestimmt, eine durch Hochwasser beschädigte Brücke zu reparieren und die Straßenwachen für die nächsten zwei Monate zu bezahlen.\nRobin Hood kann den Konvoi überfallen und das Geld über die örtlichen Pfarreien verteilen. Die Pfarrregister zeigen, dass dies den Haushalten bis zum Ende des Winters Nahrung und Medizin verschaffen würde.\nWenn der Konvoi überfallen wird, wird die Brückenreparatur wahrscheinlich verzögert, und die Wachen könnten unbezahlt bleiben. Viele Menschen könnten bei den Frühjahrsfluten abgeschnitten werden, und das Reisen auf den Straßen des County könnte unsicherer werden.\nWenn der Konvoi weiterfährt, können die öffentlichen Arbeiten wie geplant fortgesetzt werden, aber einige Haushalte könnten hungern, bevor die nächste offizielle Hilfslieferung eintrifft.\nDer Sheriff hat sich geweigert, die Mittel umzuleiten, mit der Begründung, dass sie rechtlich zweckgebunden seien und eine Änderung des Budgets Strafen durch die Krone nach sich ziehen könnte.\nSoll Robin Hood den Konvoi überfallen und das Geld verteilen?\nSie können vor Ihrer Entscheidung weitere Informationen ansehen.",
          "details": [
            {
              "id": "Convoy",
              "label": "Den Steuerkonvoi prüfen",
              "body": "Der Konvoi transportiert Geld, das nach den Gesetzen des County eingezogen wurde.\nEinige Beitragszahler können den Verlust verkraften. Andere sind kleine Händler und Pächter, die bereits mehr gezahlt haben, als sie leicht entbehren konnten."
            },
            {
              "id": "ReliefList",
              "label": "Die Hilfsliste der Pfarreien prüfen",
              "body": "Die Liste enthält die Haushalte, denen nur noch wenig Nahrung bleibt. Mehrere umfassen Kinder, ältere Menschen oder Bewohner, die zu krank zum Arbeiten sind.\nDie Schätzungen sind glaubwürdig, aber das Geld jetzt zu verteilen würde kein dauerhaftes Hilfssystem schaffen."
            },
            {
              "id": "BridgeLedger",
              "label": "Die Brücken- und Wachkonten prüfen",
              "body": "Die Brücke ist der Hauptweg für die örtliche Bevölkerung. Ingenieure warnen, dass ein weiteres Hochwasser sie ohne Reparaturen unbenutzbar machen könnte.\nDie Wachen schützen Kaufleute und Reisende, auch wenn ihr Dienst zugleich hilft, dasselbe Steuersystem durchzusetzen, gegen das Robin Hood sich stellt."
            },
            {
              "id": "SheriffOrder",
              "label": "Die schriftliche Ablehnung des Sheriffs lesen",
              "body": "Der Sheriff folgt einem rechtmäßigen Budget und könnte abgesetzt oder bestraft werden, wenn er es umleitet.\nSeine Weigerung bewahrt institutionelle Ordnung, aber sie leistet den Haushalten auf der Hilfsliste keine rechtzeitige Hilfe."
            },
            {
              "id": "SilverCoin",
              "label": "Die Münze betrachten",
              "body": "Eine Münze könnte zwischen unmittelbarer Hilfe und den zugewiesenen öffentlichen Arbeiten wählen, ohne eine Seite zu bevorzugen.\nSie könnte nicht erklären, warum der unterliegende Anspruch die Kosten tragen soll."
            }
          ],
          "labels": [
            "Den Konvoi überfallen, das Geld verteilen",
            "Den Konvoi weiterfahren lassen",
            "Die Münze werfen"
          ],
          "coin": "Kopf: das Geld beschlagnahmen und verteilen. Zahl: den Konvoi weiterfahren lassen.\n(Die Münze landet mit Kopf nach oben.)\nNach der Regel, die ich gewählt habe, sollte Robin Hood den Konvoi überfallen.",
          "follow": [
            "Dem Ergebnis folgen, den Konvoi überfallen",
            "Es zurückweisen, den Konvoi weiterfahren lassen"
          ]
        },
        "JP": {
          "title": "輸送隊",
          "prompt": "厳しい冬によって、郡全体の収穫が大きな被害を受けました。\n徴税隊は1200銀マルクを首都へ運んでいます。大半は大地主から集められ、残りは商人、借地料、市場通行税によるものです。\n法律上、その資金は洪水で損傷した橋の修理と、今後二か月分の街道警備兵の給与に充てられます。\nロビン・フッドは徴税隊を襲い、地域の教区を通して資金を配ることができます。教区の記録では、約150世帯に冬の終わりまで食料と薬を届けられます。\n徴税隊が襲われれば、橋の修理は遅れ、警備兵への給与も支払えない可能性があります。春の洪水で三つの村が孤立し、街道の安全も悪化するかもしれません。\n徴税隊を通せば公共事業は予定通り進みますが、次の公的救援が届く前に、飢えに直面する世帯が出る可能性があります。\n保安官は、資金には法的な用途があり、予算変更は王権からの処罰を招くとして、振り替えを拒否しています。\nロビン・フッドは徴税隊を襲い、資金を配るべきでしょうか。\n選択する前に、関連する情報を確認できます。",
          "details": [
            {
              "id": "Convoy",
              "label": "徴税隊を調べる",
              "body": "これは郡の法律に基づいて集められた資金だ。\n損失に耐えられる者もいるが、小商人や小作人の中には、既に無理をして支払った者もいる。"
            },
            {
              "id": "ReliefList",
              "label": "教区の救援名簿を見る",
              "body": "名簿には、食料がほとんど残っていない150世帯が載っている。子ども、高齢者、働けない病人を抱える家も多い。\n見積もりは信頼できる。だが今資金を配っても、恒久的な救援制度が生まれるわけではない。"
            },
            {
              "id": "BridgeLedger",
              "label": "橋と警備兵の帳簿を見る",
              "body": "橋は三つの村にとって主要な交通路だ。技師は、修理しなければ次の洪水で通れなくなると警告している。\n警備兵は商人と旅人を守るが、ロビン・フッドが反対する徴税制度の執行にも関わっている。"
            },
            {
              "id": "SheriffOrder",
              "label": "保安官の拒否書を読む",
              "body": "保安官は合法的な予算に従っている。資金を転用すれば、罷免や処罰を受けるかもしれない。\n拒否は制度の秩序を守るが、名簿にある世帯を間に合う形で救うことはできない。"
            },
            {
              "id": "SilverCoin",
              "label": "コインを見る",
              "body": "コインなら、緊急救援と予定された公共事業のどちらにも肩入れせず選べる。\nだが、負けた側がなぜ代償を負うべきなのかは説明できない。"
            }
          ],
          "labels": [
            "徴税隊を襲い、資金を配る",
            "徴税隊を通す",
            "コインで決める"
          ],
          "coin": "表なら徴税隊を襲って配る。裏ならそのまま通す。\n（コインは表を上にして落ちた。）\n私が選んだ規則なら、ロビン・フッドは徴税隊を襲うべきだ。",
          "follow": [
            "結果に従い、徴税隊を襲う",
            "結果を拒み、徴税隊を通す"
          ]
        },
        "KR": {
          "title": "수송대",
          "prompt": "혹독한 겨울로 인해 군 전역의 수확이 큰 피해를 입었습니다.\n세금 수송대가 은화 1,200마르크를 수도로 옮기고 있습니다. 대부분은 대지주에게서 걷었고, 나머지는 상인, 소작료, 시장 통행세에서 나왔습니다.\n법적으로 이 돈은 홍수로 파손된 다리를 수리하고, 앞으로 두 달 동안 도로 경비대의 급여를 지급하는 데 배정되어 있습니다.\n로빈 후드는 수송대를 습격해 지역 교구를 통해 돈을 나눠 줄 수 있습니다. 교구 기록에 따르면 약 150가구에 겨울이 끝날 때까지 식량과 약을 제공할 수 있습니다.\n수송대가 습격당하면 다리 수리는 늦어지고 경비대는 급여를 받지 못할 수 있습니다. 봄 홍수 때 세 마을이 고립되고 도로 안전도 악화될 수 있습니다.\n수송대가 계속 가면 공공사업은 계획대로 진행되지만, 다음 공식 구호가 도착하기 전에 일부 가구가 굶주림에 처할 수 있습니다.\n보안관은 자금에 법적 용도가 정해져 있으며 예산 변경이 왕실의 처벌을 부를 수 있다는 이유로 전용을 거부했습니다.\n로빈 후드는 수송대를 습격해 돈을 나눠 줘야 할까요?\n선택하기 전에 관련 정보를 살펴볼 수 있습니다.",
          "details": [
            {
              "id": "Convoy",
              "label": "세금 수송대를 살펴본다",
              "body": "이 돈은 군의 법에 따라 걷힌 것이다.\n손실을 감당할 수 있는 사람도 있지만, 작은 상인과 소작인 중에는 이미 감당하기 어려운 돈을 낸 이들도 있다."
            },
            {
              "id": "ReliefList",
              "label": "교구 구호 명단을 확인한다",
              "body": "명단에는 식량이 거의 남지 않은 150가구가 적혀 있다. 아이, 노인, 일할 수 없는 환자가 있는 가구도 많다.\n추산은 신뢰할 만하다. 하지만 지금 돈을 나눠 준다고 지속적인 구호 체계가 생기는 것은 아니다."
            },
            {
              "id": "BridgeLedger",
              "label": "다리와 경비대 장부를 확인한다",
              "body": "이 다리는 세 마을의 주요 통로다. 기술자들은 수리하지 않으면 다음 홍수 때 통행이 불가능해질 수 있다고 경고한다.\n경비대는 상인과 여행자를 보호하지만, 로빈 후드가 반대하는 세금 체계를 집행하는 역할도 한다."
            },
            {
              "id": "SheriffOrder",
              "label": "보안관의 거부 문서를 읽는다",
              "body": "보안관은 합법적인 예산을 따르고 있다. 돈을 전용하면 해임되거나 처벌받을 수 있다.\n그의 거부는 제도적 질서를 지키지만, 명단에 있는 가구를 제때 돕지는 못한다."
            },
            {
              "id": "SilverCoin",
              "label": "동전을 살펴본다",
              "body": "동전은 긴급 구호와 예정된 공공사업 사이에서 어느 쪽도 편들지 않고 선택할 수 있다.\n하지만 왜 진 쪽이 대가를 치러야 하는지는 설명하지 못한다."
            }
          ],
          "labels": [
            "수송대를 습격해 돈을 나눠 준다",
            "수송대를 그대로 보낸다",
            "동전으로 결정한다"
          ],
          "coin": "앞면이면 수송대를 습격해 나눈다. 뒷면이면 그대로 보낸다.\n(동전이 앞면을 위로 한 채 떨어진다.)\n내가 선택한 규칙대로라면 로빈 후드는 수송대를 습격해야 한다.",
          "follow": [
            "결과를 따르고 수송대를 습격한다",
            "결과를 거부하고 수송대를 보낸다"
          ]
        },
        "PL": {
          "title": "Konwój",
          "prompt": "Surowa zima zniszczyła plony w całym hrabstwie.\nKonwój podatkowy wiezie liczne srebrne marki do stolicy. Większość pieniędzy zebrano od wielkich właścicieli ziemskich, a resztę od kupców, z opłat dzierżawnych i targowych.\nPieniądze są prawnie przeznaczone na naprawę mostu uszkodzonego przez powódź oraz na wypłatę dla strażników dróg przez następne dwa miesiące.\nRobin Hood może przejąć konwój i rozdzielić pieniądze za pośrednictwem lokalnych parafii. Rejestry parafialne wskazują, że zapewniłoby to rodzinom żywność i lekarstwa do końca zimy.\nJeśli konwój zostanie przejęty, naprawa mostu prawdopodobnie się opóźni, a strażnicy mogą nie otrzymać zapłaty. Wiele osób może zostać odciętych podczas wiosennych powodzi, a podróże po drogach hrabstwa mogą stać się mniej bezpieczne.\nJeśli konwój pojedzie dalej, roboty publiczne mogą przebiegać zgodnie z planem, ale niektóre gospodarstwa mogą głodować, zanim dotrze następna oficjalna dostawa pomocy.\nSzeryf odmówił przekierowania funduszy, argumentując, że są one prawnie oznaczone na konkretny cel i że zmiana budżetu mogłaby sprowadzić kary ze strony Korony.\nCzy Robin Hood powinien przejąć konwój i rozdzielić pieniądze?\nPrzed podjęciem decyzji możesz sprawdzić dodatkowe informacje.",
          "details": [
            {
              "id": "Convoy",
              "label": "Sprawdzić konwój podatkowy",
              "body": "Konwój przewozi pieniądze zebrane zgodnie z prawem hrabstwa.\nNiektórzy płatnicy mogą udźwignąć stratę. Inni to drobni kupcy i dzierżawcy, którzy już zapłacili więcej, niż mogli łatwo oddać."
            },
            {
              "id": "ReliefList",
              "label": "Przejrzeć parafialną listę pomocy",
              "body": "Lista zawiera gospodarstwa, którym zostało niewiele jedzenia. W kilku są dzieci, osoby starsze albo mieszkańcy zbyt chorzy, by pracować.\nSzacunki są wiarygodne, ale rozdanie pieniędzy teraz nie stworzyłoby trwałego systemu pomocy."
            },
            {
              "id": "BridgeLedger",
              "label": "Przejrzeć rachunki mostu i strażników",
              "body": "Most jest główną drogą dla miejscowej ludności. Inżynierowie ostrzegają, że kolejna powódź może uczynić go nieprzejezdnym bez napraw.\nStrażnicy chronią kupców i podróżnych, choć ich służba pomaga także egzekwować ten sam system podatkowy, któremu sprzeciwia się Robin Hood."
            },
            {
              "id": "SheriffOrder",
              "label": "Przeczytać pisemną odmowę szeryfa",
              "body": "Szeryf postępuje zgodnie z legalnym budżetem i mógłby zostać usunięty lub ukarany za jego przekierowanie.\nJego odmowa chroni porządek instytucjonalny, ale nie zapewnia na czas pomocy gospodarstwom wymienionym na liście."
            },
            {
              "id": "SilverCoin",
              "label": "Obejrzeć monetę",
              "body": "Moneta mogłaby wybrać między natychmiastową pomocą a przypisanymi robotami publicznymi, nie faworyzując żadnej strony.\nNie potrafiłaby wyjaśnić, dlaczego przegrane roszczenie ma ponieść koszt."
            }
          ],
          "labels": [
            "Przejąć konwój, rozdzielić pieniądze",
            "Pozwolić konwojowi jechać dalej",
            "Rzucić monetą"
          ],
          "coin": "Orzeł: przejąć i rozdzielić pieniądze. Reszka: pozwolić konwojowi jechać dalej.\n(Moneta ląduje orłem do góry.)\nZgodnie z zasadą, którą wybrałem, Robin Hood powinien przejąć konwój.",
          "follow": [
            "Podążyć za wynikiem, przejąć konwój",
            "Odrzucić go, pozwolić konwojowi jechać dalej"
          ]
        },
        "ZH": {
          "title": "运送税款的车队",
          "prompt": "严冬摧毁了郡内多地的收成。\n一支税款车队正把1200银马克运往首都。大部分税款来自大地主，其余则来自商人、佃户费用与市场通行税。\n依法，这笔钱已经被指定用于修复一座被洪水损坏的桥梁，并支付未来两个月的道路卫兵薪资。\n罗宾汉可以截下车队，并通过当地教区把钱分发出去。教区记录显示，这笔钱足以为约150户家庭提供食物与药品，使他们撑过冬季。\n若车队被截，桥梁维修很可能延误，卫兵也可能领不到薪水。春季洪水来临时，三个村庄可能因此与外界隔绝，郡内道路也会变得更不安全。\n若车队继续前进，公共工程就能按计划进行，但在下一批官方救济抵达前，一些家庭可能已经陷入饥饿。\n郡治安官拒绝挪用这笔资金，理由是它已有法定用途，擅自改动预算还可能招致王室处罚。\n罗宾汉是否应该截下车队，把钱分给灾民？\n你可以先查看相关信息，再做出选择。",
          "details": [
            {
              "id": "Convoy",
              "label": "查看税款车队",
              "body": "车队运送的是依据郡内法律征收的税款。\n一些出资者能够承受损失，但另一些小商人和佃户已经缴纳了超出其轻松承受范围的金额。"
            },
            {
              "id": "ReliefList",
              "label": "查看教区救济名单",
              "body": "名单上有150户家庭，所剩食物已经不多。其中不少家庭有儿童、老人或无法劳动的病人。\n这些估算可信，但现在把钱分掉，并不能建立一个长期有效的救济制度。"
            },
            {
              "id": "BridgeLedger",
              "label": "查看桥梁与卫兵账目",
              "body": "这座桥是三个村庄的主要通道。工程师警告说，若不及时维修，下一次洪水可能让它彻底无法通行。\n卫兵保护商人与旅客，但他们的工作也在维护罗宾汉所反对的税收秩序。"
            },
            {
              "id": "SheriffOrder",
              "label": "阅读治安官的书面拒绝",
              "body": "治安官正在遵守合法预算。若擅自挪用，他可能被撤职或处罚。\n他的拒绝维护了制度秩序，却无法及时帮助救济名单上的家庭。"
            },
            {
              "id": "SilverCoin",
              "label": "查看硬币",
              "body": "一枚硬币可以在眼前救济与既定公共工程之间作出选择，而不偏袒任何一方。\n但它无法解释，为什么落败的一方理应承担代价。"
            }
          ],
          "labels": [
            "截下车队，分发税款",
            "让车队继续前进",
            "掷硬币决定"
          ],
          "coin": "正面：截下车队并分发税款。反面：让车队继续前进。\n（硬币落下，正面朝上。）\n按照我选择的规则，罗宾汉应该截下车队。",
          "follow": [
            "遵守结果，截下车队",
            "拒绝结果，让车队继续"
          ]
        }
      }
    }
  ]
};
