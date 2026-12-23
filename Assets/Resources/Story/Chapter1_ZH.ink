-> chapter1_intro

=== chapter1_intro ===
#speaker: Host
#bgm: Dilemma
一名女子罹患罕见癌症，生命垂危。目前只有一剂新研发的药物，医生认为它很可能救她一命。
研发药物的药剂师多年自费投入研究，实验室、设备与失败试验的成本至今尚未收回。
制作一剂药的材料成本约为20美元，而药剂师的售价是2000美元。
女子的丈夫海因茨无力支付。药剂师解释说，实验室仍负有债务，而这款新药的收益也能支持后续研究，帮助更多病人。
在女子死亡之前，法律申诉和其他治疗都不太可能及时出现。
海因茨是否应该闯入实验室，偷走这剂药？


-> hub

=== hub ===
你可以先查看相关信息，再做出选择。

+ #id:TheDrug [查看现有药剂]
    #speaker: Participant
    目前只有一剂成药。海因茨取走后，他的妻子就可以用药，药剂师则收不到药款。
    -> hub

+ #id:TheChemist [了解药剂师的处境]
    #speaker: Participant
    实验室账目列有未偿贷款、设备费用和前期试验支出。材料成本仅包括一剂药的原料。
    -> hub

+ #id:TheWife [查看医疗报告]
    #speaker: Participant
    她的病情正在恶化。医生认为，其他治疗很可能来不及。
    -> hub

+ #id:TheAgreement [查看海因茨提出的条件]
    #speaker: Participant
    海因茨提出先支付目前能筹到的金额，余款日后补齐。能否还清尚无保证。
    -> hub

* [为妻子取走药物]
    -> end_dilemma

* [把药留给药剂师]
    -> end_dilemma

* [掷硬币决定]
    #speaker: Host
    正面：取走药物。反面：把药留给药剂师。
    -> coin_result

=== coin_result ===
#speaker: Host
（硬币在玻璃柜台上旋转，最后停了下来。）
反面。按照我选择的规则，海因茨应该空手离开。

* [遵守结果，把药留下]
    -> end_dilemma

* [拒绝结果，取走药物]
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
已记录你的选择。
#load_scene: Chapter2_Test
-> END
