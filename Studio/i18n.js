'use strict';
// Stable English keys. Labels only; never translate editable text or values in datasets.
const uiCodes = ['EN', 'ZH', 'JP', 'KR', 'DE', 'PL'];
const lexicon = new Map(
  `
Refresh|刷新|更新|새로고침|Aktualisieren|Odśwież
Preview|预览|プレビュー|미리보기|Vorschau|Podgląd
Settings|设置|設定|설정|Einstellungen|Ustawienia
Purpose|研究目的|目的|연구 목적|Ziel|Cel
What happens|参与流程|手順|진행 과정|Ablauf|Przebieg
Possible discomfort|可能的不适|負担の可能性|예상되는 불편|Mögliche Belastungen|Możliwy dyskomfort
Data use and access|数据用途与访问权限|データの利用と閲覧|자료 이용 및 접근|Datennutzung und Zugriff|Użycie danych i dostęp
Contact|联系方式|連絡先|문의|Kontakt|Kontakt
Withdrawal and limits|撤回方式与限制|撤回方法と制限|철회 방법 및 제한|Widerruf und Grenzen|Wycofanie i ograniczenia
Agreement|同意声明|同意事項|동의 내용|Einwilligung|Oświadczenie
After the study|实验后说明|終了後の説明|실험 후 안내|Nach der Studie|Po badaniu
Keep responses (days)|答卷保留天数|回答の保管日数|응답 보관 일수|Speicherung (Tage)|Przechowywanie (dni)
Withdrawal window (days, 0 disables codes)|可撤回天数（0 关闭撤回码）|撤回可能日数（0でコードなし）|철회 기간(일, 0은 코드 없음)|Widerrufsfrist (Tage, 0 ohne Code)|Termin wycofania (dni, 0 bez kodu)
Use study-specific information|使用本研究的说明|研究専用の説明を使う|연구별 안내 사용|Eigene Studieninformation|Własna informacja o badaniu
English fallback|说明使用英语|英語で表示|영어로 표시|Englische Ersatzfassung|Tekst angielski
Incomplete|未填完|未記入|미완성|Unvollständig|Niepełne
Decline|不参加|参加しない|참여하지 않음|Ablehnen|Odmawiam
No answers were sent.|没有提交任何回答。|回答は送信されていません。|응답을 보내지 않았습니다.|Keine Antworten gesendet.|Nie wysłano odpowiedzi.
Discard answers|放弃并清除回答|回答を破棄|응답 삭제|Antworten verwerfen|Usuń odpowiedzi
The coin result was part of the story. It was set in advance.|硬币的结果是情节的一部分，已预先设定。|コインの結果は物語の一部としてあらかじめ決められていました。|동전 결과는 이야기의 일부로 미리 정해져 있었습니다.|Der Münzwurf war Teil der Geschichte. Sein Ergebnis stand vorher fest.|Wynik rzutu monetą był częścią historii i został ustalony z góry.
Keep this code and link private.|请私下保存撤回码和链接。|コードとリンクは他人に見せず保管してください。|코드와 링크를 안전하게 보관하세요.|Code und Link vertraulich aufbewahren.|Zachowaj kod i link dla siebie.
Withdrawal code|撤回码|撤回コード|철회 코드|Widerrufscode|Kod wycofania
Withdraw my answers|撤回我的回答|回答を撤回|응답 철회|Antworten zurückziehen|Wycofaj odpowiedzi
Withdraw by|撤回截止|撤回期限|철회 기한|Widerruf bis|Wycofanie do
Code invalid or expired.|撤回码无效或已过期。|コードが無効か期限切れです。|코드가 잘못되었거나 만료되었습니다.|Code ungültig oder abgelaufen.|Kod jest nieprawidłowy lub wygasł.
Removed from the study database.|已从实验数据库删除。|研究用データベースから削除しました。|연구 데이터베이스에서 삭제했습니다.|Aus der Studiendatenbank gelöscht.|Usunięto z bazy badania.
Database retention in days|数据库保留天数|データ保管日数|데이터 보관 일수|Speicherdauer in Tagen|Dni przechowywania
Days to withdraw after submission|提交后可撤回天数|送信後の撤回可能日数|제출 후 철회 가능 일수|Widerrufsfrist in Tagen ab Abgabe|Dni na wycofanie od przesłania
Delete response|删除答卷|回答を削除|응답 삭제|Antwort löschen|Usuń odpowiedź
Cannot be undone.|此操作无法撤销。|取り消せません。|되돌릴 수 없습니다.|Nicht rückgängig zu machen.|Tej czynności nie można cofnąć.
Check the study information in Publish.|请检查发布页的参与者说明。|公開設定の説明を確認してください。|게시 탭의 안내를 확인하세요.|Studieninformation unter Veröffentlichen prüfen.|Sprawdź informacje w zakładce publikacji.
Download receipt|保存撤回凭据|控えを保存|확인증 저장|Beleg speichern|Pobierz potwierdzenie
Submission unconfirmed. Retry or check with the study team.|无法确认是否已提交。可重试或联系研究团队。|送信を確認できません。再試行するか研究担当者にお問い合わせください。|제출 여부를 확인할 수 없습니다. 다시 시도하거나 연구팀에 문의하세요.|Abgabe unbestätigt. Erneut versuchen oder Studienteam kontaktieren.|Brak potwierdzenia. Spróbuj ponownie lub skontaktuj się z badaczami.
Clear local copy|清除本地副本|端末のコピーを削除|기기 사본 삭제|Lokale Kopie löschen|Usuń lokalną kopię
Mute all|全部静音|すべてミュート|모두 음소거|Alles stummschalten|Wycisz wszystko
High contrast|高对比度|高コントラスト|고대비|Hoher Kontrast|Wysoki kontrast
Reduce motion|减少动态效果|動きを減らす|동작 줄이기|Bewegung reduzieren|Ogranicz ruch
Reset settings|恢复默认|初期設定に戻す|기본값 복원|Zurücksetzen|Przywróć domyślne
System preference|跟随系统设置|システム設定|시스템 설정|Systemeinstellung|Ustawienie systemowe
Study default|实验默认|実験の既定値|실험 기본값|Studienvorgabe|Według badania
Instant|立即显示|一括表示|즉시 표시|Sofort|Natychmiast
Fast|快|速い|빠르게|Schnell|Szybko
Medium|适中|標準|보통|Mittel|Średnio
Slow|慢|遅い|느리게|Langsam|Wolno
Text preview|这是一行示例文字。|文字の表示例です。|예시 문장입니다.|Beispieltext|Przykładowy tekst
Sound enabled|声音开启|音声オン|소리 켜짐|Ton an|Dźwięk włączony
Preview only|仅供预览|プレビューのみ|미리보기 전용|Nur Vorschau|Tylko podgląd
Choose a response to preview its outcome.|点击选项，预览对应的结果演出。|選択肢を押すと結果を確認できます。|선택지를 눌러 결과를 미리 보세요.|Antwort wählen, um die Folge anzusehen.|Wybierz odpowiedź, aby zobaczyć wynik.
Effects are off for participants. Branch previews only.|受试者演出已关闭。点击选项仅预览演出。|参加者への演出はオフです。分岐のプレビューのみです。|참가자 연출이 꺼져 있습니다. 분기 미리보기 전용입니다.|Effekte für Teilnehmende sind aus. Nur Zweigvorschau.|Efekty dla uczestników są wyłączone. Tylko podgląd ścieżki.
Enable effects|启用演出|演出を有効にする|연출 켜기|Effekte aktivieren|Włącz efekty
Timing & sound|时间与音效|タイミングと音|시간 및 사운드|Zeit und Ton|Czas i dźwięk
Frames|导入图片序列|連番画像|이미지 시퀀스|Bildfolge|Sekwencja zdjęć
Video|导入视频|動画|동영상|Video|Wideo
Moving object|移动物件|移動する素材|움직이는 물체|Bewegtes Objekt|Ruchomy obiekt
Drag to set a keyframe|拖动设置关键帧|ドラッグでキーを設定|드래그하여 키프레임 설정|Ziehen setzt einen Keyframe|Przeciągnij, by ustawić klatkę
Add keyframe|添加关键帧|キーフレーム追加|키프레임 추가|Keyframe hinzufügen|Dodaj klatkę kluczową
Original artwork|原画分镜|原画|원화|Originalzeichnungen|Oryginalne ilustracje
Restore artwork|还原原画分镜|原画に戻す|원화 복원|Original wiederherstellen|Przywróć ilustracje
Video sound|视频原声|動画の音声|동영상 소리|Videoton|Dźwięk filmu
Time|播放位置|再生位置|시간|Zeit|Czas
lever|拉杆|レバー|레버|Hebel|Dźwignia
travel|电车行驶|走行|전차 이동|Fahrt|Przejazd
take|取药|薬を取る|약 가져가기|Nehmen|Zabierz
withdraw|收手|手を引く|손 거두기|Zurückziehen|Cofnij rękę
gate|落杆|遮断機|차단기|Schranke|Szlaban
ride|车队移动|荷馬車|마차 이동|Wagenfahrt|Ruch wozu
fade|淡出|暗転|페이드 아웃|Ausblenden|Wygaszanie
focus|推近|ズーム|확대|Zoom|Zbliżenie
reveal|淡入|明転|페이드 인|Einblenden|Pojawienie
rail|轨道声|走行音|레일 소리|Gleisgeräusch|Odgłos torów
sigh|叹息|ため息|한숨|Seufzen|Westchnienie
sob|啜泣|すすり泣き|흐느낌|Schluchzen|Szloch
cart|马蹄声|ひづめ|말발굽|Hufschlag|Kopyta
trolley|电车|トロッコ|전차|Straßenbahn|Wagonik
heinz|实验室|研究室|실험실|Labor|Laboratorium
convoy|车队|輸送隊|수송대|Konvoi|Konwój
Remove this case in all languages?|移除所有语言中的此案例？|全言語の事例を削除しますか？|모든 언어에서 이 사례를 삭제할까요?|Diesen Fall in allen Sprachen löschen?|Usunąć przypadek we wszystkich językach?
Start a translation using English as a draft? Replace all text before distribution.|用英文底稿开始翻译？发布前请替换所有文字。|英語の下書きから翻訳しますか？配布前に全て置き換えてください。|영어 초안으로 번역을 시작할까요? 배포 전에 모두 바꾸세요.|Englischen Entwurf verwenden? Vor Verteilung alle Texte ersetzen.|Zacząć od angielskiego szkicu? Przed publikacją zastąp treść.
Remove this information item from all translations?|删除所有语言中的此调查项？|全言語でこの項目を削除しますか？|모든 번역에서 항목을 삭제할까요?|Eintrag aus allen Übersetzungen löschen?|Usunąć element ze wszystkich tłumaczeń?
Remove this translation?|删除此译文？|この翻訳を削除しますか？|번역을 삭제할까요?|Übersetzung löschen?|Usunąć tłumaczenie?
Replace this draft? Export it first to keep a copy.|替换草稿？如要保留，请先导出。|下書きを置き換えますか？必要なら先に保存してください。|초안을 교체할까요? 필요하면 먼저 내보내세요.|Entwurf ersetzen? Bei Bedarf zuerst exportieren.|Zastąpić szkic? Najpierw zapisz kopię.
Replace the current draft?|替换当前草稿？|下書きを置き換えますか？|초안을 바꿀까요?|Entwurf ersetzen?|Zastąpić szkic?
Study limit 12 MB|在线实验包上限 12 MB|上限 12 MB|최대 12 MB|Maximal 12 MB|Limit 12 MB
Check dates and information sheet|请检查起止时间和参与者说明|日時と説明を確認|시간과 안내를 확인하세요|Zeitraum und Infoblatt prüfen|Sprawdź terminy i informację
Study unavailable|实验暂不可用|利用できません|이용할 수 없습니다|Studie nicht verfügbar|Badanie niedostępne
No rows to export.|没有可导出的行。|行がありません。|내보낼 행이 없습니다.|Keine Zeilen.|Brak danych.
Check study ID, title and version.|请核对实验编号、标题与版本。|実験 ID、名前、版を確認。|실험 ID, 제목, 버전을 확인하세요.|Studien-ID, Titel und Version prüfen.|Sprawdź ID, tytuł i wersję.
Local draft unavailable. Export your study before leaving.|无法保存本地草稿，请在离开前导出。|保存できません。終了前にエクスポート。|저장 실패. 종료 전에 내보내세요.|Vor dem Schließen exportieren. Lokales Speichern fehlgeschlagen.|Nie zapisano szkicu. Eksportuj przed wyjściem.
Demo only. No answers are saved or submitted.|仅供演示。不会保存或提交回答。|デモ専用。回答は保存・送信されません。|시연 전용입니다. 답변을 저장하거나 제출하지 않습니다.|Demo. Antworten werden weder gespeichert noch übermittelt.|Wersja demonstracyjna. Odpowiedzi nie są zapisywane ani przesyłane.
Check feedback timeline.|请检查结果演出时间轴。|演出時間を確認。|타임라인을 확인하세요.|Zeitachse prüfen.|Sprawdź oś czasu.
Designer|设计|デザイン|설계|Entwurf|Projekt
Analysis|分析|分析|분석|Analyse|Analiza
Publish|发布|公開|게시|Veröffentlichen|Publikacja
Run study|运行实验|実験を実行|실험 실행|Studie starten|Uruchom badanie
Study designer|实验设计|実験設計|실험 설계|Studienentwurf|Projekt badania
Import .htoj|导入 .htoj|.htoj を読込|.htoj 가져오기|.htoj importieren|Importuj .htoj
Export .htoj|导出 .htoj|.htoj を保存|.htoj 내보내기|.htoj exportieren|Eksportuj .htoj
Participant HTML|导出受试者网页|参加者用 HTML|참여자 HTML|Teilnahme-HTML|HTML dla uczestników
Cases|案例|事例|사례|Fälle|Przypadki
Case|案例|事例|사례|Fall|Przypadek
＋ Add case|＋ 新增案例|＋ 事例を追加|＋ 사례 추가|＋ Fall hinzufügen|＋ Dodaj przypadek
Study settings|实验设置|実験設定|실험 설정|Studieneinstellungen|Ustawienia badania
Study title|实验标题|実験名|실험 제목|Studientitel|Tytuł badania
Study ID|实验编号|実験 ID|실험 ID|Studien-ID|ID badania
Version|版本|バージョン|버전|Version|Wersja
Show portraits|显示立绘|立ち絵を表示|인물 표시|Figuren anzeigen|Pokaż postacie
New blank study|新建空白实验|新規実験|새 실험|Neue Studie|Nowe badanie
Restore example|恢复示例|例を復元|예제 복원|Beispiel laden|Przywróć przykład
Change the version before distributing edited material. Drafts stay on this browser.|发布修改后的材料前请更新版本。草稿保存在本浏览器。|配布前に版を更新してください。下書きはこのブラウザに保存されます。|배포 전 버전을 변경하세요. 초안은 브라우저에 저장됩니다.|Vor der Verteilung Version ändern. Entwürfe bleiben in diesem Browser.|Przed udostępnieniem zmień wersję. Szkice są zapisane w przeglądarce.
Portrait library|立绘素材库|立ち絵一覧|인물 자료실|Figurenbibliothek|Biblioteka postaci
Upload transparent PNG or WebP portraits. Alternate expressions use the alternate slot when available. Max 1.5 MB each. Export your project regularly.|上传透明 PNG 或 WebP，每张不超过 1.5 MB。可提供备用表情。请定期导出项目。|透過 PNG または WebP 各 1.5 MB まで。差分も登録できます。定期的に保存してください。|투명 PNG 또는 WebP와 대체 표정을 올리세요. 각 1.5 MB 이하. 자주 내보내세요.|Transparente PNG- oder WebP-Bilder mit optionaler Variante, je bis 1,5 MB. Regelmäßig exportieren.|Przezroczyste PNG lub WebP do 1,5 MB każde. Możesz dodać wariant. Regularnie eksportuj projekt.
Remove|移除|削除|삭제|Entfernen|Usuń
Translation|剧本语言|台本の言語|대본 언어|Textsprache|Język tekstu
Remove translation|删除该语言译文|翻訳を削除|번역 삭제|Übersetzung löschen|Usuń tłumaczenie
Mark translated|标记为已翻译|翻訳済みにする|번역 완료|Als übersetzt markieren|Oznacz jako przetłumaczone
English draft. Complete the translation and verify the scripted result before running.|英文底稿。请完成翻译并核对固定结果。|英語の下書き。翻訳と結果を確認してください。|영어 초안입니다. 번역 및 결과를 확인하세요.|Englischer Entwurf. Übersetzung und Ergebnis prüfen.|Angielski szkic. Sprawdź przekład i wynik.
Case ID|案例编号|事例 ID|사례 ID|Fall-ID|ID przypadku
Title|标题|タイトル|제목|Titel|Tytuł
Situation|情境对白|状況|상황|Situation|Sytuacja
Scene direction & sound|场景演出与声音|演出と音響|연출 및 음향|Regie und Ton|Reżyseria i dźwięk
Scene music|场景音乐|BGM|배경 음악|Szenenmusik|Muzyka sceny
Transition|转场|切替|전환|Übergang|Przejście
Opening speaker|开场发言者|最初の話者|첫 화자|Erste Stimme|Pierwszy głos
Stage side|站位|立ち位置|위치|Position|Pozycja
Text delay (ms)|逐字间隔（毫秒）|文字間隔 (ms)|글자 간격 (ms)|Zeichenabstand (ms)|Odstęp znaków (ms)
One line of text per beat. Below, direct each line of the selected translation. Cues follow line positions. Review them after inserting or moving lines.|每行一句，逐句设置当前语言的演出。插入或移动对白后请复核行号。|一行ずつ演出を設定します。行の移動後は設定を確認してください。|한 줄씩 연출합니다. 줄 순서를 바꾸면 설정을 확인하세요.|Regie je Zeile und Sprache. Nach Zeilenänderungen prüfen.|Ustawienia dotyczą wiersza danej wersji językowej. Sprawdź je po zmianie kolejności.
Repeat the last lines after investigation|调查后重播末尾几句|調査後の再表示行数|조사 후 반복할 끝 줄 수|Letzte Zeilen nach Prüfung wiederholen|Powtórz ostatnie wiersze po zbadaniu
Study opening & ending|实验开场与结束语|導入と終了|도입 및 마무리|Einleitung und Abschluss|Wstęp i zakończenie
Shown once in the interface language during Run study. Leave blank to skip. Review the number of cases when changing routes.|整场实验按界面语言各播放一次，留空跳过。更改路线后请核对案例总数。|表示言語で一度再生。空欄で省略。事例数を確認してください。|화면 언어로 한 번 재생합니다. 비우면 건너뜁니다. 사례 수를 확인하세요.|Einmal in der Oberflächensprache. Leer lassen zum Überspringen. Fallzahl prüfen.|Raz w języku interfejsu. Puste pole pomija tekst. Sprawdź liczbę przypadków.
Welcome|开场白|導入|시작|Einleitung|Powitanie
Closing|结束语|終了|마무리|Abschluss|Zakończenie
Outcome dialogue & routing|选择后对白与跳转|結果と分岐|결과 및 분기|Ergebnis und Pfad|Wynik i ścieżka
After a final decision, show localized lines, then follow a route shared by all languages. Leave text blank for the standard acknowledgement.|最终选择后播放本语言对白，然后按所有语言共用的路线跳转。留空显示标准确认。|選択後に台詞を表示し、共通の分岐へ。空欄は標準の確認文。|결정 후 대사를 표시하고 공통 경로로 이동합니다. 빈칸은 기본 확인문입니다.|Nach der Entscheidung lokaler Text und gemeinsamer Pfad. Leer für Standardtext.|Po decyzji pokaż tekst i przejdź wspólną ścieżką. Pusty tekst oznacza domyślne potwierdzenie.
After A|选择 A 后|A の後|A 선택 후|Nach A|Po A
After B|选择 B 后|B の後|B 선택 후|Nach B|Po B
Route A|A 跳转至|A の移動先|A 경로|Pfad A|Ścieżka A
Route B|B 跳转至|B の移動先|B 경로|Pfad B|Ścieżka B
Next case|下一案例|次の事例|다음 사례|Nächster Fall|Następny przypadek
End study|结束实验|実験終了|실험 종료|Studie beenden|Zakończ badanie
Illustration|情境插画|イラスト|삽화|Abbildung|Ilustracja
None|无|なし|없음|Keine|Brak
Trolley|电车|トロッコ|전차|Straßenbahn|Wagonik
Laboratory|实验室|研究室|실험실|Labor|Laboratorium
Convoy|车队|輸送隊|수송대|Konvoi|Konwój
Custom|自定义|カスタム|사용자 지정|Eigene|Własne
Upload artwork|上传插画|画像を追加|이미지 업로드|Bild hochladen|Prześlij ilustrację
Drag the numbered markers on the preview to place information items. Positions apply to every language.|拖动预览图中的编号放置调查点。所有语言共用坐标。|番号をドラッグして調査場所を指定。位置は全言語共通です。|번호를 끌어 조사 지점을 정하세요. 모든 언어에 적용됩니다.|Nummern im Bild verschieben. Positionen gelten für alle Sprachen.|Przeciągnij numery na ilustracji. Położenie jest wspólne dla wszystkich języków.
Information items|调查项目|調査項目|조사 항목|Hinweise|Informacje
Label|名称|ラベル|이름|Bezeichnung|Etykieta
Information|调查内容|情報|내용|Information|Opis
Remove item|删除调查项|項目を削除|항목 삭제|Eintrag löschen|Usuń element
＋ Add item|＋ 新增调查项|＋ 項目を追加|＋ 항목 추가|＋ Eintrag hinzufügen|＋ Dodaj element
Choice A|选项 A|選択肢 A|선택지 A|Option A|Wybór A
Choice B|选项 B|選択肢 B|선택지 B|Option B|Wybór B
Scripted coin|剧本硬币|指定したコイン結果|지정 동전 결과|Festgelegter Münzwurf|Ustalony rzut
Disabled|禁用|無効|비활성|Aus|Wyłączony
Heads → A|正面对应 A|表は A|앞면 A|Kopf für A|Orzeł oznacza A
Tails → B|反面对应 B|裏は B|뒷면 B|Zahl für B|Reszka oznacza B
Delegation option|委托选项|委任の選択肢|위임 선택지|Delegationsoption|Opcja delegowania
Rule and fixed result|规则与固定结果|規則と結果|규칙 및 결과|Regel und Ergebnis|Reguła i wynik
Accept → A|接受为 A|従う A|수락 A|Annehmen A|Akceptacja A
Accept → B|接受为 B|従う B|수락 B|Annehmen B|Akceptacja B
Reject → A|拒绝为 A|拒否 A|거부 A|Ablehnen A|Odrzucenie A
Reject → B|拒绝为 B|拒否 B|거부 B|Ablehnen B|Odrzucenie B
Keep the written result and both choices consistent in every translation.|请核对每种语言中的结果和两个选项是否一致。|各言語で結果と選択肢の一致を確認。|각 언어에서 결과와 선택지를 확인하세요.|Ergebnis und Optionen je Sprache prüfen.|Sprawdź zgodność wyniku i opcji we wszystkich językach.
Stage layout|场景布局|画面配置|장면 배치|Bühne|Układ sceny
▶ Play case|▶ 试玩案例|▶ 事例を再生|▶ 사례 재생|▶ Fall testen|▶ Przetestuj
Coin follow-up|硬币分支|コイン分岐|동전 분기|Münzpfad|Po rzucie
Initial decision|初次选择|最初の選択|첫 결정|Erste Wahl|Pierwszy wybór
Speaker|发言者|話者|화자|Sprecher|Mówiący
Position|位置|位置|위치|Position|Pozycja
Portrait|立绘|立ち絵|인물|Porträt|Portret
Speed (ms)|间隔（毫秒）|間隔 (ms)|간격 (ms)|Tempo (ms)|Tempo (ms)
Backdrop|背景|背景|배경|Hintergrund|Tło
Music cue|音乐|音楽|음악|Musik|Muzyka
Sound|音效|効果音|효과음|Klang|Dźwięk
▶ Preview line|▶ 单句试玩|▶ 台詞を試す|▶ 대사 재생|▶ Zeile testen|▶ Odtwórz wiersz
Use scene defaults|恢复场景设置|シーン設定に戻す|장면 설정 복원|Szenenvorgaben|Domyślne ustawienia
host|主持人|進行役|진행자|Leitung|Prowadzący
participant|参与者|参加者|참여자|Teilnehmer|Uczestnik
narrator|旁白|語り|해설|Erzähler|Narrator
aide|助理|助手|조수|Assistenz|Asystent
witness|目击者|目撃者|목격자|Zeuge|Świadek
clerk|记录员|書記|기록원|Protokoll|Sekretarz
none|无|なし|없음|Ohne|Brak
off|关闭|オフ|끄기|Aus|Wyłącz
left|左侧|左|왼쪽|Links|Lewa
right|右侧|右|오른쪽|Rechts|Prawa
cut|切换|カット|컷|Schnitt|Cięcie
slide|滑入|スライド|슬라이드|Schieben|Przesunięcie
dissolve|淡入|フェード|페이드|Überblenden|Przenikanie
default|默认|標準|기본|Standard|Domyślny
close|近景|寄り|근접|Nah|Zbliżenie
alternate|备用|差分|대체|Variante|Wariant
base|基础|基本|기본|Basis|Podstawa
blank|空白|空白|빈 배경|Leer|Puste
click|点击|クリック|클릭|Klick|Kliknięcie
bell|铃声|ベル|종|Glocke|Dzwonek
coin|硬币|コイン|동전|Münze|Moneta
Silence|静音|無音|무음|Stumm|Cisza
Continue|继续|続行|계속|Weiter|Dalej
Summary|汇总|集計|요약|Übersicht|Podsumowanie
Participants|参与者|参加者|참여자|Teilnehmer|Uczestnicy
Sessions|会话|セッション|세션|Sitzungen|Sesje
Trials|试次|試行|시행|Durchgänge|Próby
Events|事件|イベント|이벤트|Ereignisse|Zdarzenia
Issues|质量提示|確認事項|점검 항목|Hinweise|Problemy
Import CSV / JSON|导入 CSV / JSON|CSV / JSON 読込|CSV / JSON 가져오기|CSV / JSON laden|Import CSV / JSON
Sync local inbox|同步本地收件箱|ローカル同期|로컬 동기화|Lokale Daten laden|Synchronizuj lokalnie
Try simulated data|加载模拟数据|模擬データ|모의 데이터|Testdaten laden|Dane przykładowe
Connect Google Forms · read only|连接 Google 表单 · 只读|Google フォーム・閲覧のみ|Google 설문지 · 읽기 전용|Google Forms · nur lesen|Formularze Google · tylko odczyt
Authorize & refresh|授权并刷新|認証と更新|인증 및 새로고침|Anmelden und laden|Autoryzuj i odśwież
Form ID|表单编号|フォーム ID|양식 ID|Formular-ID|ID formularza
OAuth web client ID|OAuth 网页客户端 ID|OAuth クライアント ID|OAuth 클라이언트 ID|OAuth-Client-ID|ID klienta OAuth
Print report|打印报告|レポート印刷|보고서 인쇄|Bericht drucken|Drukuj raport
R analysis script|R 分析脚本|R スクリプト|R 분석 코드|R-Skript|Skrypt R
Clear view|清空视图|表示を消去|화면 지우기|Ansicht leeren|Wyczyść widok
All languages|所有语言|全言語|모든 언어|Alle Sprachen|Wszystkie języki
All cases|所有案例|全事例|모든 사례|Alle Fälle|Wszystkie przypadki
Download CSV|下载 CSV|CSV 保存|CSV 다운로드|CSV laden|Pobierz CSV
No rows in this view.|暂无数据。|データなし。|자료 없음.|Keine Daten.|Brak danych.
Final choice A · completed decisions|最终选择 A · 已完成决策|最終選択 A・回答済み|최종 선택 A · 완료|Endwahl A · beantwortet|Ostateczny wybór A
Simulated observations · for demonstration only. No participant data.|演示用模拟数据，不含真实回答。|デモ用の模擬データです。|시연용 모의 데이터입니다.|Nur simulierte Daten.|Tylko dane symulowane.
Imports replace the view. Each session ID is counted once. Tables retain interrupted and incomplete records for review. Inspect issues before analysis.|导入会替换视图，每个会话仅计一次。中断和未完成记录保留供检查，分析前请查看质量提示。|読込で表示を置換し、重複を除きます。中断・未完了記録も確認してください。|가져오면 화면이 바뀝니다. 중복을 제외하며 중단과 미완료 기록도 확인하세요.|Import ersetzt die Ansicht. Jede Sitzung zählt einmal. Unterbrechungen und Hinweise prüfen.|Import zastępuje widok. Sesje liczone raz. Sprawdź przerwane sesje i problemy.
Median primary latency in seconds excludes flagged interruptions. Counts include completed decisions in partial sessions. No automatic exclusion of flagged sessions.|初选时间中位数以秒计，排除中断试次。计数含未完成会话内的有效选择。标记会话需手动复核。|初回反応の中央値（秒）は中断を除外。未完了の選択も集計。要確認。|중단을 뺀 첫 응답 중앙값(초). 미완료 세션의 결정도 포함. 표시된 세션을 검토하세요.|Median in Sekunden ohne Unterbrechungen. Entscheidungen aus Teilsitzungen zählen mit. Hinweise prüfen.|Mediana w sekundach bez przerw. Uwzględniono decyzje z niepełnych sesji. Sprawdź uwagi.
Use your own Google OAuth web client ID and form ID. Authorize this origin in Google Cloud. Studio keeps the token in memory for this request. Each refresh replaces this view.|填写自己的 Google OAuth 网页客户端 ID 和表单 ID，在 Google Cloud 授权此来源。令牌仅在本次请求的内存中使用。刷新后替换视图。|Google Cloud でこのサイトを許可し、クライアントとフォームの ID を入力。トークンは一時利用。更新で表示を置換します。|Google Cloud에서 이 사이트를 허용하고 클라이언트 및 양식 ID를 입력하세요. 토큰은 일시 사용하며 새로고침하면 화면이 바뀝니다.|Ursprung in Google Cloud autorisieren, Client- und Formular-ID angeben. Token nur im Speicher. Aktualisierung ersetzt die Ansicht.|Zezwól na tę stronę w Google Cloud i wpisz ID klienta oraz formularza. Token tylko w pamięci. Odświeżenie zastępuje widok.
Publish & collect|发布与收集|公開と収集|게시 및 수집|Veröffentlichen und erfassen|Udostępnianie i zbieranie
Demo · no responses|演示 · 不保存答卷|デモ・記録なし|시연 · 저장 안 함|Demo · ohne Speicherung|Demo · bez zapisu
Local JSON|本地 JSON|端末内 JSON|로컬 JSON|Lokale JSON-Datei|Lokalny JSON
Study database|实验数据库|研究用データベース|연구 데이터베이스|Studiendatenbank|Baza badania
Response destination|数据去向|保存先|저장 위치|Speicherziel|Miejsce zapisu
Opens|开放时间|開始|시작|Beginn|Początek
Closes|截止时间|終了|종료|Ende|Koniec
Allow repeats on this browser|允许本浏览器重复参与|同じブラウザで再参加可|이 브라우저에서 재참여 허용|Wiederholung im Browser erlauben|Zezwól na powtórzenia w przeglądarce
Participant information|参与者说明|参加者への説明|참여 안내|Teilnahmeinformation|Informacja dla uczestnika
Create link|生成链接|リンク作成|링크 만들기|Link erstellen|Utwórz link
My releases|我的发布记录|公開履歴|게시 내역|Meine Studien|Moje publikacje
Copy link|复制链接|リンクをコピー|링크 복사|Link kopieren|Kopiuj link
Copied|已复制|コピー済み|복사됨|Kopiert|Skopiowano
Close study|停止投放|公開終了|게시 중지|Schließen|Zamknij
Closed|已关闭|終了済み|종료됨|Geschlossen|Zamknięte
View responses|查看回答|回答を見る|응답 보기|Antworten ansehen|Zobacz odpowiedzi
Open online Studio|打开在线编辑器|オンライン編集画面|온라인 편집기|Online-Studio öffnen|Otwórz Studio online
Sign in to publish|登录后发布|ログインして公開|로그인 후 게시|Zum Veröffentlichen anmelden|Zaloguj się, aby opublikować
Each link freezes this version. Anyone with the link can see the materials. Dates use your local time.|每次发布锁定一个版本。持链接者可查看实验材料。时间使用本地时区。|公開時の版を固定。リンクで教材を閲覧できます。時刻は現地時間です。|버전은 고정됩니다. 링크 소지자는 자료를 볼 수 있습니다. 현지 시간 기준입니다.|Version bleibt fest. Wer den Link hat, sieht das Material. Lokale Uhrzeit.|Wersja zostanie utrwalona. Każdy z linkiem zobaczy materiały. Czas lokalny.
Server collection requires an information sheet, including contact and retention details. Participants submit explicitly.|云端收集须填写研究说明、联系方式和保存期限。由参与者主动提交。|収集時は連絡先・保存期間を明記。送信は参加者が行います。|수집 시 연락처와 보관 기간을 명시하세요. 참여자가 직접 제출합니다.|Für die Datenbank Kontakt und Speicherdauer angeben. Teilnehmende senden selbst.|Podaj kontakt i okres przechowywania. Uczestnicy sami wysyłają dane.
Export .htoj here, then import it in online Studio to publish.|先导出 .htoj，再到在线编辑器导入并发布。|.htoj を保存しオンラインで読み込んで公開します。|.htoj를 내보내 온라인 편집기로 가져온 뒤 게시하세요.|.htoj exportieren, online importieren und veröffentlichen.|Eksportuj .htoj i zaimportuj w Studio online.
Feedback timeline|结果演出时间轴|結果のタイムライン|결과 타임라인|Zeitachse für Folgen|Oś czasu skutków
Presentation|反馈方式|演出|연출|Darstellung|Prezentacja
Neutral|中性确认|標準確認|기본 확인|Neutral|Neutralne
Visual|仅画面|映像のみ|화면만|Bild|Obraz
Audiovisual|画面与环境声|映像と効果音|화면 및 효과음|Bild und Ton|Obraz i dźwięk
Emotional|情绪反馈|感情表現|감정 표현|Emotional|Emocjonalne
Action|动作|動作|동작|Aktion|Akcja
Start (s)|开始（秒）|開始（秒）|시작(초)|Start (s)|Początek (s)
Length (s)|时长（秒）|長さ（秒）|길이(초)|Dauer (s)|Czas (s)
▶ Preview result|▶ 预览结果|▶ 結果を再生|▶ 결과 재생|▶ Ergebnis testen|▶ Odtwórz wynik
Add cue|添加动作|動作を追加|동작 추가|Aktion hinzufügen|Dodaj akcję
Reset timeline|重置时间轴|設定を戻す|초기화|Zurücksetzen|Resetuj
Exit preview|退出试玩|プレビュー終了|미리보기 종료|Vorschau beenden|Zakończ podgląd
Slide|滑动|移動|이동|Bewegen|Przesuń
Nod|点头|うなずく|끄덕임|Nicken|Skinienie
Step in|走近|近づく|다가오기|Nähertreten|Podejdź
Still|静止|静止|정지|Still|Bez ruchu
Motion|人物动作|動き|움직임|Bewegung|Ruch
`
    .trim()
    .split('\n')
    .map((row) => {
      const a = row.split('|');
      return [a[0], a];
    }),
);
function prefLang() {
  try {
    return localStorage.getItem('htoj.editorLang');
  } catch {
    return null;
  }
}
let editorLang = uiCodes.includes(prefLang()) ? prefLang() : 'EN';
const T = (s, l = editorLang) => lexicon.get(s)?.[uiCodes.indexOf(l)] || s;
function changeUI(code) {
  editorLang = code;
  save('ui', code);
  try {
    localStorage.setItem('htoj.editorLang', code);
  } catch {}
  go(page);
}
function translateUI(el) {
  if (!el || editorLang === 'EN' || el.closest('.stage,.run')) return;
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const p = n.parentElement;
    if (
      !p ||
      p.closest(
        'textarea,tbody,td,.story,.answer,#title,.side button.active,[data-literal],.cue p,.preview .card,#view .spread span',
      )
    )
      continue;
    let key = n.data.trim();
    if (!key) continue;
    if (['participants', 'sessions', 'trials', 'issues'].includes(key))
      key = key[0].toUpperCase() + key.slice(1);
    let out = T(key);
    if (out === key)
      out = key.replace(
        /^(Cases|Case|Stage layout|Study opening & ending|Label|Information items)(?= |\()/,
        (x) => T(x),
      );
    if (p.tagName === 'OPTION' && !p.hasAttribute('value')) continue;
    if (out !== key) n.data = n.data.replace(n.data.trim(), out);
  }
  for (const x of el.querySelectorAll('[aria-label]:not(.pin)'))
    x.setAttribute('aria-label', T(x.getAttribute('aria-label')));
}
