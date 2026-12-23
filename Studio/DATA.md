# HToJ 2 · Data dictionary

A study package contains authored content only. A response payload contains one profile and one session. Keep the exact study package with the response archive. Apart from choice text and identifiers, the response does not preserve the material shown. Time stamps are UTC. Duration fields are seconds.

## Package

`format` is htoj-2. The study holds an ID, version, title, host portrait flag and an ordered array of cases. Each case has a unique ID, an optional built-in illustration or embedded image, optional marker positions in percentages, an outcome (none, heads or tails) and translations indexed by EN, ZH, JP, KR, DE or PL. Each translation has a title, prompt, information items, option labels and optional coin text and follow-up labels. English is mandatory. The sequence of information IDs must agree across translations. Treat the wording and the option order as experimental material. The browser computes a SHA-256 fingerprint of the serialized package to distinguish revisions. This fingerprint does not cover external artwork or the client software.

## Response

| Field | Meaning |
|---|---|
| schema_version | 2 for new records. Older session/event data remain readable |
| profile.user_uuid | Random identifier generated per new Web run or per desktop installation |
| profile.subject_id | Browser-generated pseudonym or local Unity profile ID. Do not assume global uniqueness |
| profile.native_language | Declared native language. OTHER on the Web when unsupported |
| profile.secondary_languages | Declared additional languages |
| profile.is_multilingual | Whether the participant reported additional languages |
| profile.locked_game_language | Non-case interface language |
| current_session.session_id | Unique run key. Used to identify repeated imports |
| study_id, study_version | Authored study identity and version |
| study_hash, client | Web content revision and platform. Studio infers desktop for unmarked v2 records |
| session_start, session_end, status | UTC start and completion or interruption. An end timestamp alone does not establish completion |
| consent_version, collection | Web demo agreement version and local/server mode. No automatic proof of approved consent |
| dynamic_requested, pool | Web opt-in and allowed languages. Empty pool selects fixed mode |
| assignment | Ordered Web array of trial ID, assigned language, actual presented language and fallback flag |
| events | Ordered observations. Preserve sequence even when timestamps match |

## Event semantics

- **trial_start / trial_end** delimit one case. A repeated case receives a separate order index.
- **investigate_object** identifies the information item. Web duration is elapsed time since the current decision screen was drawn. It is cumulative across inspections. Desktop duration starts at the most recent choice display. Do not sum these values.
- **hover** is pointer residence in seconds. Web tracks mouse pointers on markers, information buttons and answer buttons. A move from one representation to another may produce two records. Unity tracks investigation objects. Touch interactions have no comparable hover measure.
- **info_visible** is the Web interval from opening an information panel until replacement, pause, exit or choice. Background time can be included. A sudden page close can leave the last interval unrecorded.
- **choice_made** stores target_id as the visible choice text for compatibility. Use choice_id for analysis. Direct choices a and b set final_choice immediately. The coin choice defers final_choice until accept or reject. On follow-up, coin_outcome records the authored result. The Web also emits coin_presented.
- **duration_sec** on Web decisions measures elapsed wall time from rendering the current stage to button activation. It includes scanning, scrolling and investigation. It is not pure reading, attention or hesitation time. Desktop timing starts when options reappear after dialogue. Do not pool clients for latency analyses.
- **pause, resume, blur, focus, resume_session, load_game** support timing review. Resume restarts the Web stage clock. Timings before and after interruptions should not be added without an explicit analysis policy. The recorded precision is not a calibration of display or input latency.

## Analysis tables

| Table | Unit | Interpretation |
|---|---|---|
| participants | profile tuple | Installation/run identifier plus local ID. Last profile metadata displayed. Web counts are profiles, not verified people |
| sessions | unique session ID | Run status, version, language settings, pool and consent marker |
| trials | case occurrence | Order, assigned and presented language, inspection sequence, summed hover and information visibility, primary and follow-up choices and times, final choice, interruption flag |
| events | ordered observation | Raw event identifiers and timings with participant, session and revision keys. Keep original JSON for fields omitted from this normalized view |
| issues | flag | Input record number and session ID when available. One record can raise several flags |
| Summary | study × version × revision × client × source × case × language | Completed decisions, final A count, delegations, latency denominator and median primary latency |

The median excludes marked interrupted trials and missing times. Choice counts include completed decisions in incomplete sessions. Duplicate IDs retain the first record. Other issues do not automatically remove rows. Keep original files, document exclusion rules and check conflicts before analysis. Browser profile IDs change on a new run, so repeated visits by the same person are not detectable from them alone.
