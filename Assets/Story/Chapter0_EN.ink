-> trolley_hub

=== trolley_hub ===
#speaker: Host
#bgm: Dilemma

A runaway trolley is moving toward five workers on the main track. They cannot leave the track in time.
Beside you is a lever that will divert the trolley onto a side track, where one worker is standing.
-> trolley_choice

=== trolley_choice ===
The trolley cannot be stopped. Pulling the lever will redirect it; leaving the lever untouched will preserve its current course.
What should be done?

// ------------------------------------------------------------
+ #id:Lever [the lever]
    #speaker: Participant
    The mechanism is simple: one movement changes who is placed in danger.
    Pulling it would make the redirection deliberate. Leaving it untouched would allow the existing course to continue.
    -> trolley_choice

+ #id:TheFive [the five workers]
    #speaker: Participant
    Five people are trapped on the main track. Each has the same immediate claim to survival as the person on the side track.
    -> trolley_choice

+ #id:TheOne [the worker on the side track]
    #speaker: Participant
    One person stands on the side track, currently outside the trolley's path.
    Diverting the trolley would place that person in danger in order to spare the five.
    -> trolley_choice

+ #id:SilverCoin [the coin]
    #speaker: Participant
    Very normal.
    -> trolley_choice

* [Pull the lever, divert trolley]
    -> end_dilemma

* [Leave the lever]
    -> end_dilemma

* [Flip the coin]
    #speaker: Host
    Heads: pull the lever. Tails: leave it untouched.
    -> coin_result

=== coin_result ===
#speaker: Host
(The coin turns in the air and lands against the metal housing.)
Tails. According to the rule I chose, I should leave the lever untouched.

* [Follow it, leave the lever untouched]
    -> end_dilemma

* [Reject it, pull the lever]
    -> end_dilemma

=== end_dilemma ===
#speaker: Host
Your decision has been recorded.
#load_scene: Chapter1_Test
-> END
