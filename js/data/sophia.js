/**
 * Patient Data: Sophia Martinez
 * Diagnosis: Panic Disorder (DSM-5 300.01 / F41.0)
 *
 * 28-year-old Latina elementary school teacher referred from ER after
 * presenting with symptoms she believed were a heart attack. Has experienced
 * 4-5 discrete panic attacks over the past two months with developing
 * agoraphobic avoidance behavior.
 */

PatientsData.registerPatientData('sophia', {

    turns: [

        // =====================================================================
        // TURN 1 — Opening: Why she's here today
        // =====================================================================
        {
            context: "Sophia is sitting in the chair across from you, clutching her purse strap. She was referred by the ER after a visit two days ago. She looks tired but alert, and she's watching you carefully, trying to gauge whether you'll take her seriously.",
            options: [
                {
                    question: "The ER sent over your file. It says you came in thinking you were having a heart attack but your tests were normal. So what do you think is going on?",
                    quality: "poor",
                    response: "I mean... I don't know. That's kind of why I'm here, right? Look, I know the tests came back normal, but what I felt was real. My heart was going a million miles an hour and I couldn't breathe. I'm not making it up. I've never been so scared in my life. I just — I want someone to actually listen to me instead of telling me I'm fine, because I'm clearly not fine.",
                    feedback: "Leading with 'your tests were normal' puts the patient on the defensive rather than inviting her story.",
                    rapportImpact: -2,
                    tags: ["leading", "dismissive", "confrontational"],
                    symptomsRevealed: ["racing-heart", "shortness-of-breath"]
                },
                {
                    question: "Hi Sophia, thanks for coming in. I know you were referred from the emergency room. Can you tell me, in your own words, what brought you there?",
                    quality: "excellent",
                    response: "Yeah, um — okay. So two nights ago I was at the grocery store, just picking up stuff for dinner, and out of nowhere my heart started pounding. Like, really pounding. And then my chest got tight and I couldn't breathe, and my hands started tingling, and I just — I thought I was dying. I literally thought I was having a heart attack. I left my cart in the middle of the aisle and drove myself to the ER. Which, looking back, I probably shouldn't have been driving, but I was so scared I wasn't thinking straight. They ran all these tests and said my heart was fine, and then they gave me this referral. I guess they think it's... in my head? I don't know.",
                    feedback: "Open-ended questions that invite the patient's own narrative give her control over how she frames her experience.",
                    rapportImpact: 2,
                    tags: ["open-ended", "patient-centered", "rapport-building"],
                    symptomsRevealed: ["racing-heart", "chest-tightness", "shortness-of-breath", "tingling", "fear-of-dying", "er-visit"]
                },
                {
                    question: "Hello Sophia. I understand you had a frightening experience recently. I'd like to hear about what's been going on, whenever you're ready.",
                    quality: "good",
                    response: "Thank you. Yeah, it's been... a lot. So I ended up in the ER two days ago because I had this episode — I guess that's what you'd call it — where I felt like I was having a heart attack. My chest was so tight and my heart was racing and I couldn't catch my breath. They did an EKG and blood work and everything came back normal, which should be good news, I guess, but honestly it almost made it worse? Because if nothing is wrong with my heart, then what is happening to me? That's what scares me. I don't understand what's going on with my body.",
                    feedback: "Validating the experience and offering space is warm, though a more specific invitation can help patients know where to start.",
                    rapportImpact: 1,
                    tags: ["open-ended", "validating", "rapport-building"],
                    symptomsRevealed: ["chest-tightness", "racing-heart", "shortness-of-breath", "er-visit", "medical-clearance"]
                },
                {
                    question: "So Sophia, have you ever been diagnosed with an anxiety disorder before?",
                    quality: "poor",
                    response: "No... I mean, I get stressed like anyone, but no one's ever said I have anxiety. Why, is that what you think this is? I'm telling you, what I felt was physical. It wasn't just being nervous. I literally couldn't breathe and I thought my heart was going to stop. I'm a teacher — I deal with stress all day. This was completely different.",
                    feedback: "Jumping to a diagnostic label before the patient has shared her story feels invalidating and shuts down the narrative.",
                    rapportImpact: -2,
                    tags: ["premature", "closed-ended", "diagnostic-label"],
                    symptomsRevealed: ["shortness-of-breath", "racing-heart"]
                }
            ]
        },

        // =====================================================================
        // TURN 2 — What happened during the ER episode
        // =====================================================================
        {
            context: "Sophia has told you about the ER visit. She's leaning forward slightly, engaged but tense. She seems relieved to be talking about it. You want to understand the full picture of what she experienced.",
            options: [
                {
                    question: "How long did the whole thing last, and what were you doing right before it started?",
                    quality: "good",
                    response: "Maybe ten or fifteen minutes for the worst of it, but I felt shaky and weird for like an hour after. And I was literally just grocery shopping. Nothing stressful. I wasn't rushing, I wasn't upset about anything, I was just looking at cereal. That's what freaks me out — there was no reason for it. I wasn't even thinking about anything stressful. It just hit me like a wave.",
                    feedback: "Compound questions can split the patient's attention; try to ask one thing at a time.",
                    rapportImpact: 0,
                    tags: ["duration", "context", "compound-question"],
                    symptomsRevealed: ["discrete-episode", "no-obvious-trigger", "sudden-onset", "post-attack-shakiness"]
                },
                {
                    question: "When your heart was racing, were you also feeling dizzy, sweating, or nauseous?",
                    quality: "good",
                    response: "Sweating — oh my God, yes. I was drenched. And I felt a little lightheaded but not super dizzy. I don't think I was nauseous, but honestly everything was happening so fast it's hard to remember every detail. The main things were the heart pounding, the chest pressure, not being able to breathe, and my hands going tingly and numb. And this overwhelming feeling of dread. Like pure terror. I've never felt anything like it.",
                    feedback: "Closed-ended checklists get confirmations but may miss symptoms the patient would have volunteered on her own.",
                    rapportImpact: 0,
                    tags: ["closed-ended", "symptom-checklist", "targeted"],
                    symptomsRevealed: ["sweating", "lightheadedness", "racing-heart", "chest-tightness", "shortness-of-breath", "tingling", "numbness", "fear-dread"]
                },
                {
                    question: "You mentioned your heart racing and chest tightness. Can you walk me through what that experience was like from the very beginning? What was the first thing you noticed?",
                    quality: "excellent",
                    response: "Okay, so I was in the cereal aisle — I remember that so clearly, isn't that weird? — and the first thing I noticed was this wave of heat, like a hot flash, and then my heart just took off. Like boom-boom-boom-boom, so fast. And then the chest tightness, like someone was sitting on my chest. Then my hands started tingling and going numb, and everything around me started feeling... unreal? Like I was watching myself from outside my body, like the store wasn't real. And I couldn't get a full breath in. The whole thing probably lasted maybe ten, fifteen minutes, but it felt like an hour. I was sure I was going to collapse right there in the store. I thought, 'This is it. I'm going to die in a grocery store.'",
                    feedback: "Asking the patient to walk through the experience chronologically yields rich, spontaneous detail.",
                    rapportImpact: 2,
                    tags: ["open-ended", "chronological", "active-listening", "symptom-exploration"],
                    symptomsRevealed: ["hot-flash", "racing-heart", "chest-tightness", "tingling", "numbness", "derealization", "shortness-of-breath", "fear-of-dying", "sudden-onset", "discrete-episode"]
                }
            ]
        },

        // =====================================================================
        // TURN 3 — How she's feeling now / emotional state
        // =====================================================================
        {
            context: "Sophia has described the grocery store episode vividly. Her eyes got a little teary when she talked about thinking she was going to die. She's looking at you, waiting. This is a good moment to check in on her current emotional state.",
            options: [
                {
                    question: "Have you had any thoughts of hurting yourself or not wanting to be alive?",
                    quality: "fair",
                    response: "What? No! No, nothing like that. I mean, I've been miserable and scared, but I don't want to die — that's literally the problem, I'm terrified of dying. I want to live. I just want to stop feeling like this. I want to be normal again.",
                    feedback: "Safety screening matters, but an abrupt pivot right after a vulnerable moment can feel disconnecting.",
                    rapportImpact: -1,
                    tags: ["safety-assessment", "poor-timing", "abrupt-pivot"],
                    symptomsRevealed: ["no-suicidal-ideation"]
                },
                {
                    question: "I can see this has really shaken you. Before we go further, I want you to know that what you experienced is real — your symptoms are real — and we're going to figure this out together. Can you tell me how things have been for you since that ER visit?",
                    quality: "good",
                    response: "(Takes a shaky breath) Thank you for saying that. I really needed to hear that. Because I've been feeling like I'm crazy, honestly. Since the ER, I've been kind of on edge all the time. I keep checking my pulse — Miguel caught me doing it like five times yesterday and he was like, 'Sophia, stop.' And I've been avoiding going back to the grocery store. I ordered everything online this week. I know that sounds ridiculous, but I just can't go back there yet. I'm also worrying a lot about it happening at work. I teach second grade — I can't just run out of the classroom. What if I scare the kids?",
                    feedback: "Validating the patient's experience as real is especially important when she may feel dismissed by prior medical encounters.",
                    rapportImpact: 2,
                    tags: ["validating", "reassuring", "open-ended", "rapport-building"],
                    symptomsRevealed: ["pulse-checking", "avoidance-grocery-store", "anticipatory-anxiety", "fear-at-work", "hypervigilance-body", "safety-behavior"]
                },
                {
                    question: "That sounds like it was really terrifying. How have you been feeling since that night — emotionally, day to day?",
                    quality: "excellent",
                    response: "Honestly? I'm a mess. I keep waiting for it to happen again. Like, every little thing my body does — if my heart beats a little fast because I walked up the stairs, I freeze and think, 'Oh God, is it starting again?' I'm exhausted because I'm not sleeping well. I lie in bed and I can feel my heartbeat and it scares me. And I feel so stupid about it, because the doctors said I'm fine, so I should feel fine, right? But I don't. I feel like a ticking time bomb. My fiance Miguel keeps saying, 'You're okay, you're okay,' and I know he means well, but I don't feel okay. I feel like I'm losing my mind. And I'm scared because I have to go to work and be in charge of twenty-five kids and what if it happens when I'm teaching? What would I even do?",
                    feedback: "Naming the emotion ('terrifying') and asking an open-ended question about her current state invites the fullest picture.",
                    rapportImpact: 2,
                    tags: ["validating", "open-ended", "emotional-check-in", "current-functioning"],
                    symptomsRevealed: ["anticipatory-anxiety", "hypervigilance-body", "sleep-disruption", "fear-at-work", "worry-about-recurrence", "self-doubt", "impact-on-relationship"]
                },
                {
                    question: "On a scale of 1 to 10, how anxious would you say you've been feeling this week?",
                    quality: "fair",
                    response: "Um... like a 7? Maybe an 8? I don't know, it's hard to put a number on it. It's not like I'm anxious every single second, but it's always kind of there in the background. Like I'm just waiting for the other shoe to drop. And certain things make it spike — like yesterday I was at school and my heart rate went up a little because I was rushing between classes, and I had to stop in the hallway and just breathe for a minute because I was so scared it was going to turn into another one of those episodes.",
                    feedback: "Rating scales can feel reductive when a patient has a complex emotional experience to share.",
                    rapportImpact: 0,
                    tags: ["rating-scale", "closed-ended", "reductive"],
                    symptomsRevealed: ["anticipatory-anxiety", "hypervigilance-body", "background-anxiety"]
                }
            ]
        },

        // =====================================================================
        // TURN 4 — Detailed attack description: other attacks
        // =====================================================================
        {
            context: "Sophia has described the grocery store episode and her current emotional state. You now need to understand whether this is an isolated event or a pattern. Establishing frequency and recurrence is important.",
            options: [
                {
                    question: "When these episodes happen, do they always feel the same, or does each one feel different?",
                    quality: "good",
                    response: "They're mostly the same. The heart pounding is always there — that's always the worst part. Chest tightness, trouble breathing. The tingling in my hands happens most of the time. The one at the grocery store was the worst because I also had that really weird feeling like nothing was real, like I was in a dream or something. And the fear — every single time I'm convinced I'm dying or going crazy. Even though now I've been told my heart is fine, in the moment it doesn't matter. Your brain just goes to the worst place. The smaller one last week was different — I felt it coming on but it didn't fully hit. I went to the bathroom and did some deep breathing and it kind of faded.",
                    feedback: "Asking the patient to compare episodes helps you understand which features are consistent across events.",
                    rapportImpact: 0,
                    tags: ["symptom-comparison", "open-ended", "pattern-analysis"],
                    symptomsRevealed: ["consistent-symptoms", "derealization-worst-episodes", "fear-of-dying-every-time", "fear-of-going-crazy", "limited-symptom-attack", "emerging-coping"]
                },
                {
                    question: "Was there something specific going on in your life around two months ago when this started? Any major changes or stressors?",
                    quality: "good",
                    response: "That's what's so confusing — not really? I mean, things at work are always busy, and Miguel and I just got engaged in October, so there's wedding planning stuff, but that's all happy stress, you know? My mom has been a little more anxious lately and calling me more, which can be draining, but that's not new. Honestly, I keep trying to figure out what started it and I can't find a reason. The first time was at a staff meeting, just sitting there. Nothing bad was happening. That's part of what makes it so scary — if I can't figure out the cause, how do I stop it?",
                    feedback: "Exploring psychosocial context is valuable, though confirming recurrence and frequency is the more pressing priority at this stage.",
                    rapportImpact: 0,
                    tags: ["psychosocial", "stressors", "context", "slightly-premature"],
                    symptomsRevealed: ["no-clear-trigger", "engagement-stress", "mother-anxiety", "unpredictability-distress"]
                },
                {
                    question: "You've described what happened at the grocery store very clearly. Has anything like this happened before — other times where these kinds of intense physical symptoms came on suddenly?",
                    quality: "excellent",
                    response: "Yes. That's the thing — the grocery store wasn't even the first time. The first time was about two months ago at a staff meeting at school. I was just sitting there listening to my principal talk about testing schedules, and boom — my heart started hammering, I got this wave of heat, my chest got tight, and I felt like the walls were closing in. I had to excuse myself and go to the bathroom. I splashed water on my face and it passed after about ten minutes, but I was shaking for the rest of the day. I thought it was just stress — you know, teaching is intense. But then it happened again like two weeks later when I was driving home from my mom's house. And then again at home one evening when I was just watching TV with Miguel. That one really scared me because I wasn't doing anything at all. And then the grocery store. So that's... four? Maybe five if you count a smaller one I had at school last week where I felt it starting but I managed to — I don't know — talk myself down, I guess? So it's been getting more frequent.",
                    feedback: "Connecting to what she already shared and asking open-endedly about prior episodes invites the fullest account.",
                    rapportImpact: 1,
                    tags: ["open-ended", "pattern-identification", "frequency", "chronological"],
                    symptomsRevealed: ["recurrent-attacks", "first-attack-staff-meeting", "attack-while-driving", "attack-at-home", "varied-contexts", "increasing-frequency", "no-specific-trigger", "limited-symptom-attack"]
                },
                {
                    question: "How many times has this happened total, and when was the very first time?",
                    quality: "good",
                    response: "The first time was about two months ago at a staff meeting. Since then it's happened — let me think — four or five times? The staff meeting, once driving home, once at home watching TV, the grocery store, and then kind of a smaller one at school last week. So yeah, four big ones and one smaller one. They've been getting more frequent, which is what really scares me.",
                    feedback: "Direct and efficient, though a closed-ended format tends to yield list-like answers without the richer context an open question would draw out.",
                    rapportImpact: 0,
                    tags: ["closed-ended", "frequency", "timeline", "efficient"],
                    symptomsRevealed: ["recurrent-attacks", "first-attack-two-months-ago", "increasing-frequency", "four-five-attacks"]
                }
            ]
        },

        // =====================================================================
        // TURN 5 — Symptom deep dive: the attack experience
        // =====================================================================
        {
            context: "You've established that Sophia has had 4-5 episodes over 2 months. You need to get a more detailed picture of what happens during a typical episode.",
            options: [
                {
                    question: "You mentioned that during the grocery store episode, things felt 'unreal.' Can you say more about that? What did that feel like exactly?",
                    quality: "good",
                    response: "Yeah, that was probably the scariest part of that one. It's so hard to describe. It was like... the fluorescent lights in the store got really bright, and the sounds — people talking, the music — it all sounded like it was coming from really far away. And I looked at my hands and they didn't feel like my hands. Like I was watching someone else's hands. And the aisle felt like it was stretching, getting longer. I thought I was losing my mind. I've never done drugs or anything, but I imagine it's kind of like a bad trip? That feeling lasted maybe five minutes but it felt like forever. And even after the heart stuff calmed down, that unreal feeling was the last thing to go. It really scared me because I thought — what if I'm going psychotic or something? What if my brain is broken?",
                    feedback: "Following up on a specific detail the patient mentioned shows careful listening and invites deeper description.",
                    rapportImpact: 1,
                    tags: ["focused", "symptom-elaboration", "phenomenological", "differential"],
                    symptomsRevealed: ["derealization-detailed", "depersonalization", "perceptual-distortion", "fear-of-psychosis", "intact-reality-testing"]
                },
                {
                    question: "I'm going to list some symptoms, and I'd like you to tell me if you've experienced any of them during these episodes: trembling, choking sensation, nausea, dizziness, chills, feeling detached from yourself.",
                    quality: "fair",
                    response: "Um, okay. Trembling — yeah, I shake a lot during and after. Choking — not really choking, but like I can't swallow right? Nausea — a little, mostly just an upset stomach feeling. Dizziness — a little lightheaded but not spinning. Chills — no, it's more like heat. Detached from myself — yes, definitely that one. That's the unreal feeling I was talking about. Like I'm watching myself from outside.",
                    feedback: "Symptom checklists can introduce suggestion bias — patients may endorse things they wouldn't have reported spontaneously.",
                    rapportImpact: -1,
                    tags: ["checklist", "closed-ended", "suggestion-bias", "medical-style"],
                    symptomsRevealed: ["trembling", "swallowing-difficulty", "mild-nausea", "lightheadedness", "depersonalization", "no-chills"]
                },
                {
                    question: "I want to make sure I really understand what these episodes feel like for you. When you feel one coming on, can you describe everything that happens in your body and your mind — even the things that might sound strange?",
                    quality: "excellent",
                    response: "Okay. So usually the first thing is my heart — it just starts going really fast out of nowhere. And then almost right away I feel this pressure on my chest, like someone is squeezing me. Then I can't get a full breath — I'm trying to breathe but it feels like the air isn't going in all the way. My hands start tingling, like pins and needles, and sometimes they go kind of numb. I get really hot, like a wave of heat, and then I start sweating. And then — okay, this is the part that sounds crazy — everything around me starts feeling fake. Like I'm looking through a window at my own life. Like the room isn't real. And in my head, I'm just thinking, 'I'm dying, I'm dying, I'm having a heart attack, something is really wrong.' Or sometimes it's more like, 'I'm going to lose control, I'm going to pass out, I'm going crazy.' It's like pure, absolute terror. And it builds and builds and then after maybe ten or fifteen minutes it starts to come down, but even after, I feel shaky and exhausted for hours. Like I ran a marathon. And I'm scared for the rest of the day that it's going to come back.",
                    feedback: "Giving explicit permission to share 'even the things that might sound strange' normalizes the full range of symptoms and encourages completeness.",
                    rapportImpact: 2,
                    tags: ["open-ended", "normalizing", "comprehensive", "symptom-mapping"],
                    symptomsRevealed: ["palpitations", "chest-pressure", "shortness-of-breath", "paresthesias", "hot-flashes", "sweating", "derealization", "fear-of-dying", "fear-of-losing-control", "discrete-time-limited", "post-attack-exhaustion", "anticipatory-anxiety"]
                },
                {
                    question: "During the worst episode — the one at the grocery store — how quickly did the symptoms come on, and how quickly did they peak?",
                    quality: "good",
                    response: "Fast. Really fast. Like, one second I was reaching for a box of cereal and the next second my heart was going crazy. I'd say from the first sign to the worst point was maybe... two or three minutes? It went from zero to 'I'm going to die' in no time. And then the worst of it lasted maybe ten minutes. By the time I got to the ER — I drove there, which took maybe fifteen minutes — it was starting to ease up a little, but I was still shaking and my heart was still going fast. They saw me pretty quickly because I said chest pain, and by the time they did the EKG, it had calmed down a lot. Which was almost frustrating because I felt like they didn't see how bad it really was.",
                    feedback: "Asking about timing and speed of onset is a useful targeted follow-up that fills in the clinical picture.",
                    rapportImpact: 0,
                    tags: ["targeted", "onset-timing", "severity", "diagnostic-feature"],
                    symptomsRevealed: ["rapid-onset", "peaks-within-minutes", "resolves-within-minutes", "symptoms-before-er-arrival"]
                }
            ]
        },

        // =====================================================================
        // TURN 6 — Triggers and patterns
        // =====================================================================
        {
            context: "You now have a clear picture of the symptoms during episodes. You need to explore whether they are triggered by specific situations or seem to come out of nowhere.",
            options: [
                {
                    question: "Some people notice that these kinds of episodes happen when they're already physically keyed up — like after exercise, caffeine, or when they're already stressed. Have you noticed anything like that?",
                    quality: "good",
                    response: "Hmm, I do drink coffee — like two cups in the morning? But I've always done that. The staff meeting one was in the afternoon, way after my coffee. And I'm not really exercising much lately because — honestly, I've been kind of scared to get my heart rate up. Like, what if exercise triggers one? I went for a jog last week and I felt my heart speed up, which is normal for running, right? But I immediately panicked and stopped. I haven't gone running since. As for stress — maybe? But the one at home I was totally relaxed. So it doesn't fully track.",
                    feedback: "Exploring physiological contributors is useful and uncovered an important avoidance behavior around exercise.",
                    rapportImpact: 0,
                    tags: ["physiological-triggers", "substance-screen", "exercise-avoidance"],
                    symptomsRevealed: ["moderate-caffeine", "exercise-avoidance", "interoceptive-fear", "heart-rate-fear", "not-consistently-stress-triggered"]
                },
                {
                    question: "You've mentioned episodes happening at a staff meeting, while driving, at home, and at the grocery store. When you think about all of these, is there anything that connects them — any common thread or trigger you've noticed?",
                    quality: "excellent",
                    response: "That's what drives me crazy — no. There's no pattern I can find. The staff meeting, okay, maybe that was stress. But driving home from my mom's? I was in a good mood. And the one at home — I was literally on the couch watching a cooking show with Miguel. I was relaxed. And the grocery store — just shopping. If there was a pattern, if it was like, 'Oh, Sophia gets panicky in crowds,' I could at least avoid crowds. But it's everywhere. It's random. It's like my body just decides to freak out whenever it wants. And honestly, that's the worst part. If I can't predict it, I can't prevent it. I feel like I'm at the mercy of my own body.",
                    feedback: "Reflecting the varied contexts back to the patient and asking her to look for connections is a strong way to explore patterns collaboratively.",
                    rapportImpact: 1,
                    tags: ["open-ended", "pattern-exploration", "trigger-assessment", "diagnostic-key"],
                    symptomsRevealed: ["unexpected-attacks", "no-common-trigger", "varied-settings", "unpredictability-distress", "no-phobic-stimulus"]
                },
                {
                    question: "Are the episodes related to specific situations that make you anxious — like being around a lot of people, being evaluated, or being in enclosed spaces?",
                    quality: "good",
                    response: "No, not really. I mean, I'm not a huge fan of big crowds or anything, but the episodes don't only happen in crowds. The worst one was in a pretty empty grocery store on a Tuesday night. And the one at home — there's no crowd there, it's just me and Miguel. And I'm not claustrophobic or anything. They just happen wherever. I guess the staff meeting had other people, but I wasn't nervous about the meeting. I was just sitting there.",
                    feedback: "Screening for situational triggers is appropriate, though rapid-fire categories can make the conversation feel like a checklist.",
                    rapportImpact: 0,
                    tags: ["differential-diagnosis", "specific-triggers", "screening", "closed-ended"],
                    symptomsRevealed: ["not-crowd-specific", "not-claustrophobic", "not-social-anxiety-trigger", "unexpected-attacks"]
                }
            ]
        },

        // =====================================================================
        // TURN 7 — Avoidance behavior and daily life impact
        // =====================================================================
        {
            context: "You've established the recurrent, unexpected nature of the episodes. Now you need to explore the behavioral consequences — avoidance, safety behaviors, and functional impact.",
            options: [
                {
                    question: "How has this been affecting your work as a teacher?",
                    quality: "good",
                    response: "I'm still going to work every day — I have to, the kids need me. But I'm different. I moved my desk near the door, and I told the teacher next door that I have a 'medical condition' and she might need to watch my class if I step out. I haven't actually had a full episode at work since that first one at the staff meeting, but I've had a couple of moments where I felt it starting and I had to go to the bathroom. And I'm not present the way I used to be. I used to love teaching. Now half my brain is monitoring my body — like, 'Is my heart going fast? Am I dizzy? Is it starting?' It's exhausting. My students deserve better than a teacher who's distracted by her own body all day.",
                    feedback: "Focusing on occupational functioning reveals how the problem affects a domain central to her identity.",
                    rapportImpact: 1,
                    tags: ["functional-impact", "occupational", "focused"],
                    symptomsRevealed: ["safety-behaviors-work", "hypervigilance-body", "impaired-concentration", "work-functioning-impacted", "contingency-planning"]
                },
                {
                    question: "You mentioned avoiding the grocery store and stopping running. I'm wondering — have there been other changes in your behavior or your daily routine since these episodes started?",
                    quality: "excellent",
                    response: "Yeah, now that you're asking me to think about it... more than I realized. Okay, so the grocery store — I've been doing online ordering. And running — I stopped completely. But also... I've been turning down plans with friends. My friend Diana asked me to go to the mall last weekend and I said I was busy, but really I was scared of having an episode in the mall. And at school, I moved my desk closer to the door so I can get out fast if I need to. I always sit at the end of the row at church now, near the aisle. Oh, and I stopped going to the Saturday morning yoga class I used to love because it's in this small studio and I kept thinking, 'What if it happens here and I can't get out?' I didn't even realize I was doing all of this until right now. Miguel pointed out that I've been making excuses not to go anywhere, and I got defensive, but... he's right. I'm shrinking my life down. And that scares me almost as much as the episodes themselves.",
                    feedback: "Referencing specific behaviors she already mentioned and asking about additional changes helps her recognize a broader pattern she wasn't fully aware of.",
                    rapportImpact: 2,
                    tags: ["open-ended", "avoidance-exploration", "behavioral-change", "insight-promoting"],
                    symptomsRevealed: ["agoraphobic-avoidance", "safety-behaviors", "exit-seeking", "social-withdrawal", "exercise-avoidance", "life-restriction", "partner-noticing-changes", "emerging-insight"]
                },
                {
                    question: "Has your relationship with Miguel been affected by all of this?",
                    quality: "good",
                    response: "He's been amazing, honestly. Really patient. But... yeah, it's affecting us. We used to go out a lot — concerts, restaurants, just walking around the city — and now I keep wanting to stay home. He doesn't push me, but I can tell he's worried. And sometimes when I'm having a bad anxiety day, I ask him not to leave the house, and I can see that's hard for him. He keeps saying, 'Babe, you're safe,' and I know he believes that, but it's starting to feel like he doesn't get it. We got engaged three months ago and we should be so happy right now, and instead I feel like I'm ruining everything. I cried the other night because I thought, 'What if I can't even handle my own wedding?' I feel so guilty.",
                    feedback: "Exploring relational impact reveals both functional consequences and the emotional toll in a domain patients care deeply about.",
                    rapportImpact: 1,
                    tags: ["relational-impact", "social-functioning", "emotional-exploration"],
                    symptomsRevealed: ["relationship-impact", "social-restriction", "reassurance-seeking", "guilt", "future-event-worry", "stay-home-preference"]
                },
                {
                    question: "Are there specific places or situations you've been avoiding because you're worried about having another episode there?",
                    quality: "good",
                    response: "The grocery store, definitely. The mall — I won't go. My yoga studio. Anywhere I'd feel trapped, I guess? Like, I went to a restaurant with Miguel last week but I made sure we sat near the door, and honestly I didn't enjoy it because I spent the whole time thinking about what I'd do if it happened. I've been avoiding the highway too — I take side streets now because at least I can pull over quickly. It's not like there's one place I'm scared of. It's more like... I'm scared of being somewhere where I can't escape if it happens.",
                    feedback: "A direct inventory of avoided situations can be efficient, though an open-ended approach often uncovers behaviors the patient hasn't consciously cataloged.",
                    rapportImpact: 0,
                    tags: ["avoidance-inventory", "agoraphobia-screening", "direct"],
                    symptomsRevealed: ["grocery-avoidance", "mall-avoidance", "yoga-avoidance", "highway-avoidance", "escape-focused", "safety-behavior-restaurant", "generalized-avoidance-pattern"]
                }
            ]
        },

        // =====================================================================
        // TURN 8 — Differential diagnostic questions
        // =====================================================================
        {
            context: "You have a strong picture of recurrent episodes with developing avoidance. Now you need to rule out other conditions by exploring whether her worry is broad or focused, whether she's avoiding judgment, and whether there's trauma history.",
            options: [
                {
                    question: "I want to ask about a few other things to make sure I understand the full picture. Have you experienced any traumatic events — anything that was deeply frightening or life-threatening — before these episodes started?",
                    quality: "good",
                    response: "Traumatic? Um, not really. I mean, I had a car accident in college — a fender bender, nothing serious. Nobody was hurt. My grandmother passed away three years ago and that was hard, but it was expected — she was sick for a long time. No abuse or violence or anything like that. My childhood was pretty normal and loving. My parents are still together, I'm close with my family. The scariest thing that's ever happened to me, honestly, is these episodes. I know people go through so much worse. I feel bad even being here when other people have real trauma.",
                    feedback: "Screening for trauma history is important because some symptoms can overlap with post-traumatic responses.",
                    rapportImpact: 0,
                    tags: ["differential-diagnosis", "ptsd-screening", "trauma-history"],
                    symptomsRevealed: ["no-significant-trauma", "no-ptsd-symptoms", "minimizing-own-distress"]
                },
                {
                    question: "When you avoid situations like the grocery store or the mall, is it because you're afraid of the situation itself, or is it more because you're afraid of having another episode in that situation?",
                    quality: "excellent",
                    response: "Oh, it's definitely the episode. I love grocery shopping. I mean, loved — I used to find it relaxing, weirdly. And the mall is fine. I'm not afraid of stores or crowds or anything like that. It's the episode. It's always the episode. Like, I don't think, 'The grocery store is dangerous.' I think, 'What if I have another one in the grocery store and I can't get out and people see me falling apart?' It's not the place. It's what might happen to me in the place. Does that make sense?",
                    feedback: "This distinction — fearing the situation itself versus fearing what might happen to you there — is one of the most clarifying questions you can ask.",
                    rapportImpact: 1,
                    tags: ["differential-diagnosis", "avoidance-motivation", "phobia-screening", "key-distinction"],
                    symptomsRevealed: ["avoidance-panic-motivated", "not-situation-specific-fear", "escape-concern", "social-embarrassment-secondary"]
                },
                {
                    question: "Do you have any recurring, unwanted thoughts that get stuck in your head — things you can't stop thinking about even when you try — or any habits or rituals you feel compelled to do?",
                    quality: "good",
                    response: "You mean like OCD stuff? I don't think so. I mean, I check my pulse a lot — Miguel gets on me about it — but I don't think that's the same thing. I'm not checking the locks five times or washing my hands over and over. The pulse-checking is just because I'm scared my heart is going to start racing again. And I guess the thought 'What if I have another episode' gets stuck on a loop sometimes, but it's not like a random intrusive thought — it's directly about what's been happening to me. Does that count?",
                    feedback: "Screening for repetitive thoughts and rituals helps distinguish between different sources of avoidance and distress.",
                    rapportImpact: 0,
                    tags: ["differential-diagnosis", "ocd-screening", "safety-behavior-clarification"],
                    symptomsRevealed: ["pulse-checking-safety-behavior", "not-ocd-pattern", "anticipatory-anxiety-not-obsession", "good-insight"]
                },
                {
                    question: "Outside of the worry about these episodes, how's your general mood been? Are you someone who tends to worry a lot about things in general — work, relationships, finances, health — or is the worry mainly focused on these episodes?",
                    quality: "excellent",
                    response: "That's a good question. I mean, I've always been someone who cares a lot and wants things to go well — my mom calls me her 'responsible one' — but before all this started, I wouldn't say I was a worrier. Like, yeah, I'd stress about lesson plans or wedding stuff, but normal stress. Since the episodes started, though, the worry is mostly about the episodes. Like, 'When is the next one going to hit? What if I'm driving? What if I'm at school? What if it's worse next time?' That's the loop in my head. It's not like I'm worrying about everything under the sun. My finances are fine, my relationship is good — well, aside from the strain from this. Work was fine before all this started. The worry is really centered on these episodes and what they're going to do to my life.",
                    feedback: "Asking whether the worry is broad or focused on one thing is one of the most important questions for narrowing the clinical picture.",
                    rapportImpact: 1,
                    tags: ["differential-diagnosis", "gad-screening", "worry-content", "premorbid-functioning"],
                    symptomsRevealed: ["worry-attack-focused", "not-generalized-worry", "premorbid-normal-anxiety", "no-multi-domain-worry"]
                }
            ]
        },

        // =====================================================================
        // TURN 9 — Medical history, family history, substances
        // =====================================================================
        {
            context: "Your clinical picture is shaping up clearly. You now need to cover medical history, family history, and substance use to rule out medical and substance-induced causes, and to gather relevant background.",
            options: [
                {
                    question: "Can you tell me about your use of alcohol, caffeine, or any other substances?",
                    quality: "good",
                    response: "Sure. I drink coffee — two cups in the morning, sometimes a third if it's a long day. I've been drinking the same amount for years, though. Alcohol — I'll have wine with dinner maybe once or twice a week, sometimes a margarita on the weekend, but nothing heavy. I've never blacked out or anything. No drugs — I tried marijuana once in college and didn't like it. That's it. I don't smoke. I don't take any supplements or diet pills or anything like that. Oh, and I did look up online if coffee could cause this, and I know it can make anxiety worse, but I've been drinking coffee forever and this just started two months ago.",
                    feedback: "Substance-use screening is necessary since several substances can trigger or worsen the kinds of symptoms she describes.",
                    rapportImpact: 0,
                    tags: ["substance-screening", "caffeine", "alcohol", "rule-out-substance-induced"],
                    symptomsRevealed: ["moderate-caffeine-stable", "social-alcohol-use", "no-drug-use", "no-substance-induced"]
                },
                {
                    question: "Does anyone in your family have a history of anxiety, episodes like these, depression, or other mental health conditions?",
                    quality: "excellent",
                    response: "My mom. She's never been officially diagnosed with anything, but she's always been anxious. In our family we say she has 'nervios' — you know, nerves. She worries about everything and she's always been kind of jumpy. She doesn't like driving on the highway, she gets nervous in big stores, and she's had episodes where she says her heart races and she can't breathe. I always just thought that was how she was, but now that I'm going through this... I'm wondering if she has the same thing. She's never seen anyone for it. In our culture — I'm Mexican-American — you don't really go to therapy. You pray about it, you talk to your mom, you light a candle. My abuela used to say, 'No seas nerviosa, mija.' Just don't be nervous. Like it's that easy. (Laughs, but her eyes are sad.) My dad is pretty even-keeled. My brother is fine. It's really just my mom. And now me, I guess.",
                    feedback: "Family history questions often reveal both genetic patterns and cultural attitudes toward mental health that are essential for treatment planning.",
                    rapportImpact: 1,
                    tags: ["family-history", "cultural-context", "genetic-risk", "comprehensive"],
                    symptomsRevealed: ["mother-likely-anxiety", "nervios-cultural-framing", "family-history-positive", "cultural-therapy-stigma", "first-generation-treatment"]
                },
                {
                    question: "I'd like to ask about your medical history. You mentioned the ER cleared you — can you tell me what tests they ran, and do you have any ongoing health conditions or medications?",
                    quality: "excellent",
                    response: "Yeah, so at the ER they did an EKG, which was normal. They did blood work — I think a complete blood count and thyroid and something else? All normal. They checked my oxygen level, blood pressure — all fine. The doctor said my heart looked completely healthy. I don't have any ongoing health conditions — no asthma, no thyroid problems, no heart stuff. I take birth control and a daily multivitamin, that's it. No other medications. I've been healthy my whole life, which is part of why this is so confusing. I never go to the doctor. I haven't had a primary care visit in like two years, I think. The ER doctor said I should follow up with my regular doctor too, so I have an appointment next week.",
                    feedback: "Thoroughly covering the medical workup is essential for ruling out conditions that can produce similar symptoms.",
                    rapportImpact: 1,
                    tags: ["medical-history", "medication-review", "rule-out-medical", "thorough"],
                    symptomsRevealed: ["ekg-normal", "bloodwork-normal", "thyroid-normal", "no-chronic-conditions", "no-psychiatric-medication", "medically-cleared"]
                },
                {
                    question: "Have you ever seen a therapist or counselor before, or taken any psychiatric medication?",
                    quality: "fair",
                    response: "No, never. This is my first time doing anything like this. I mean, I went to see the school counselor once in college when I was stressed about finals, but that was just one time and it wasn't a big deal. I've never taken any psychiatric medication. I didn't grow up thinking of therapy as something you do — my family is more the 'handle it yourself, pray about it' type. But I'm here now because I'm desperate. Whatever this is, I can't keep living like this. I need help. I just hope it's fixable.",
                    feedback: "This is reasonable background, but a broader question about family history or medical workup would be more informative at this stage.",
                    rapportImpact: 0,
                    tags: ["treatment-history", "help-seeking", "narrow"],
                    symptomsRevealed: ["no-prior-therapy", "no-psychiatric-meds", "first-time-treatment", "high-treatment-motivation"]
                }
            ]
        },

        // =====================================================================
        // TURN 10 — Timeline confirmation, closing, and treatment discussion
        // =====================================================================
        {
            context: "You're nearing the end of the interview. You have a strong clinical picture. This final turn is your opportunity to confirm the timeline, check for anything you've missed, and close the interview in a way that's therapeutic and gives Sophia some hope.",
            options: [
                {
                    question: "I think we have a good picture of what's been going on. I want to take some time to review everything and then we can meet again to discuss what I think might be happening and talk about options. How does that sound?",
                    quality: "fair",
                    response: "Oh. Okay. Yeah, that's fine. I guess I was hoping... I don't know, that you'd be able to tell me something today. Like, what this is. But I understand — you need to be thorough. I just... the not knowing is really hard. Every day I wonder if something is seriously wrong with me. But yeah, I can wait. I'll be here. I just hope it's something fixable. (She looks a little deflated but nods.) Thank you for listening to me today. That actually helped, even without an answer. It felt good to have someone take me seriously.",
                    feedback: "Deferring entirely can leave a distressed patient in uncertainty longer than necessary when some preliminary reassurance could be offered responsibly.",
                    rapportImpact: 0,
                    tags: ["cautious", "deferred-diagnosis", "standard-practice", "missed-opportunity-for-reassurance"],
                    symptomsRevealed: ["distress-about-uncertainty", "validation-seeking"]
                },
                {
                    question: "Is there anything else you think I should know — anything we haven't talked about that feels important to you?",
                    quality: "good",
                    response: "I think we covered a lot. I guess the only thing is... I'm getting married in September. And I keep thinking about the wedding — the church, all those people, walking down the aisle, everyone looking at me — and instead of being excited, I'm terrified. Not of the marriage — I love Miguel, I want to marry him. But what if I have one of these episodes walking down the aisle? In front of everyone? It would be the worst moment of my life. That thought keeps me up at night. I want to be able to enjoy my own wedding. So whatever this is... I really need to get a handle on it. That's my biggest motivation. I want my life back.",
                    feedback: "Giving the patient a chance to add anything ensures you haven't missed something important to her.",
                    rapportImpact: 1,
                    tags: ["open-ending", "patient-directed", "comprehensive"],
                    symptomsRevealed: ["wedding-anxiety", "future-event-worry", "high-motivation", "anticipatory-anxiety-pervasive"]
                },
                {
                    question: "Sophia, I really appreciate how open you've been today. Before we wrap up, I want to make sure I have the timeline right. This all started about two months ago at the staff meeting — that was the first time anything like this happened. And since then, you've had four or five of these episodes, and you've been increasingly worried about having more and changing your routines to try to prevent them. Is that accurate, or is there anything I'm missing?",
                    quality: "excellent",
                    response: "Yeah, that's right. Two months ago, the staff meeting. Then it just snowballed from there. Four or five episodes — the staff meeting, driving, home, grocery store, and the smaller one at school. And now I'm basically reorganizing my entire life around trying not to have one, and it's still happening anyway. (Pauses.) You know, saying it all out loud like this... it's a lot. I didn't realize how much this has taken over. When it was just one or two episodes, I could tell myself it was nothing. But hearing it all summarized like that... this is a real problem, isn't it? I'm not just being dramatic?",
                    feedback: "Summarizing the clinical picture back to the patient confirms accuracy, shows you've been listening, and helps her see patterns in her own experience.",
                    rapportImpact: 2,
                    tags: ["summarizing", "timeline-confirmation", "collaborative", "therapeutic-closing"],
                    symptomsRevealed: ["timeline-confirmed", "pattern-recognition", "insight-deepening"]
                },
                {
                    question: "Based on what you've told me today, I think what you're experiencing has a name, and it's something a lot of people go through. It sounds like your body's alarm system is going off when there's no actual danger. The good news is this is very treatable. How does that land with you — hearing that there's a name for what's been happening?",
                    quality: "good",
                    response: "(Her eyes fill with tears.) It has a name? Like, this is a real thing? Other people have this? Oh my God. (She takes a moment.) I'm sorry, I just — I've been going around thinking something was horribly wrong with me, like I was broken or dying or going crazy, and you're telling me it has a name and it's treatable? I can't tell you what that means to me. My body's alarm system — that actually makes so much sense. Because it does feel like an alarm going off. I'm not dying. My body just thinks I am. (Pauses.) So what do we do? What's the treatment? Because I will do whatever it takes. I want to be myself again. I want to go to the grocery store. I want to plan my wedding and be happy about it. I want to stop being afraid of my own heartbeat.",
                    feedback: "Offering psychoeducation and hope at the close of an interview can be powerfully therapeutic, though be cautious about naming a condition before your full evaluation is complete.",
                    rapportImpact: 2,
                    tags: ["psychoeducation", "diagnosis-sharing", "metaphor", "hope-instilling"],
                    symptomsRevealed: ["relief-at-diagnosis", "high-treatment-readiness", "strong-motivation"]
                }
            ]
        }
    ],

    // =========================================================================
    // Correct Diagnosis
    // =========================================================================
    correctDiagnosis: 'panic',

    // =========================================================================
    // Correct DSM-5 Diagnostic Criteria
    // =========================================================================
    correctCriteria: [
        'panic-a',      // Recurrent unexpected panic attacks
        'panic-a1',     // Palpitations, pounding heart, accelerated heart rate
        'panic-a4',     // Sensations of shortness of breath or smothering
        'panic-a6',     // Chest pain or discomfort (chest tightness/pressure)
        'panic-a10',    // Paresthesias (tingling, numbness)
        'panic-a11',    // Derealization or depersonalization
        'panic-a13',    // Fear of dying
        'panic-b'       // At least one attack followed by persistent concern/worry about additional attacks or maladaptive behavioral change
    ],

    // =========================================================================
    // Criteria Evidence — maps each DSM criterion ID to interview-based evidence
    // =========================================================================
    criteriaEvidence: {
        'panic-a':   "Sophia described four to five discrete episodes over two months that came 'out of nowhere' in varied settings, peaking within minutes.",
        'panic-a1':  "Sophia said her heart was 'pounding so hard' she could feel it, describing it as 'boom-boom-boom-boom, so fast' in every episode.",
        'panic-a2':  "Sophia did not spontaneously report sweating as a prominent symptom during her episodes.",
        'panic-a3':  "Sophia did not spontaneously report trembling or shaking as a prominent symptom during her episodes.",
        'panic-a4':  "Sophia repeatedly described not being able to breathe, saying 'I couldn't get a full breath in' and 'it feels like the air isn't going in all the way.'",
        'panic-a5':  "Sophia did not report a choking sensation as part of her episodes.",
        'panic-a6':  "Sophia described chest tightness in every episode, saying it felt 'like someone was sitting on my chest' and 'like someone is squeezing me.'",
        'panic-a7':  "Sophia did not report nausea or abdominal distress as a notable feature of her episodes.",
        'panic-a8':  "Sophia mentioned only mild lightheadedness during episodes but did not describe significant dizziness, unsteadiness, or faintness. This symptom was not prominent enough to clearly meet the diagnostic threshold.",
        'panic-a9':  "Sophia mentioned only mild lightheadedness but denied significant dizziness, unsteadiness, or faintness during her episodes.",
        'panic-a10': "Sophia described 'pins and needles' tingling and numbness in her hands as a consistent symptom across episodes.",
        'panic-a11': "Sophia described 'a wave of heat, like a hot flash' at the onset of her episodes, noting it was heat rather than chills.",
        'panic-a12': "Sophia mentioned fears of 'going crazy' and 'losing control,' but these were intertwined with her fear of dying rather than a distinct, standalone symptom. While present, the fear of losing control was secondary to and less prominent than her fear of dying.",
        'panic-a13': "Sophia described being convinced she was dying during episodes, stating 'I thought, this is it, I'm going to die in a grocery store.'",
        'panic-b':   "Sophia described persistent worry about recurrence ('I keep waiting for it to happen again'), constant pulse-checking, and extensive avoidance of grocery stores, the mall, yoga, the highway, and exercise.",
        'panic-c':   "The ER workup was reassuring, but fully establishing that the episodes are not attributable to a substance or medical condition requires follow-up with her primary care provider, which had not yet occurred at the time of this interview.",
        'panic-d':   "Sophia's presentation is most consistent with panic disorder, but definitively ruling out all other mental disorders (such as GAD, specific phobia, or agoraphobia as primary diagnoses) requires a more comprehensive differential assessment than this single interview provides."
    },

    // =========================================================================
    // Correct Dimensional Assessment (Four Ds + Duration + Disturbance)
    // =========================================================================
    correctDimensions: {
        deviance: 'moderate',     // Panic attacks are statistically uncommon but not rare; her behavior changes are atypical for her baseline
        dangerous: 'none',        // No suicidal ideation, no self-harm, no dangerous behavior (though driving to ER during attack was risky)
        distress: 'severe',       // Significant subjective distress: fear of dying, terror during attacks, persistent dread, sleep disruption, tearfulness
        dysfunction: 'moderate',  // Avoiding grocery store, social events, exercise; impaired concentration at work; restricting life activities; relationship strain
        duration: 'moderate',     // Two months of recurrent attacks with escalating frequency and behavioral change
        disturbance: 'mild'       // Developing avoidance pattern but still functioning at work, maintaining relationship, seeking help
    },

    // =========================================================================
    // Common Diagnostic Mistakes
    // =========================================================================
    commonMistakes: {
        'gad': "Think about the content and scope of Sophia's worry. Is she worrying about many different life domains (work, finances, relationships, health in general), or is her worry focused on one specific thing? Also consider whether her most distressing experiences are a constant hum of worry, or something more sudden and intense.",

        'social-anxiety': "Sophia does worry about having an episode in front of people. But think carefully about what she's actually afraid of. Is she afraid of being judged or evaluated by others in social situations, or is she afraid of something happening to her body? Consider what she said about her core fear.",

        'mdd': "Consider Sophia's relationship to her daily life before the episodes started. Does she describe a loss of interest or pleasure in activities, persistent low mood, or feelings of worthlessness? Think about what changed for her and what her primary complaint is.",

        'ptsd': "PTSD requires exposure to a traumatic event involving actual or threatened death, serious injury, or sexual violence. Think about what Sophia shared about her history. Does she describe any such event? Are her episodes re-experiencing a past trauma, or are they something else entirely?",

        'adjustment': "Think about whether Sophia can identify a specific stressor that triggered her difficulties. She described looking for a cause — did she find one? Also consider whether her symptoms meet the criteria for a more specific disorder, which would take precedence over Adjustment Disorder.",

        'acute-stress': "Acute Stress Disorder requires exposure to a traumatic event and has a duration limit of 3 days to 1 month. Consider Sophia's history — does her presentation follow a traumatic event? Also think about how long her symptoms have been going on.",

        'dysthymia': "Persistent Depressive Disorder requires chronically depressed mood lasting at least two years. Think about what Sophia's core experience is. Is it persistent low mood, or is it something different? Consider the nature and duration of her symptoms."
    },

    // =========================================================================
    // Diagnostic Teaching Tip
    // =========================================================================
    diagnosticTip: "Panic Disorder is defined by recurrent, unexpected panic attacks — discrete episodes of intense fear that peak within minutes and include at least four somatic or cognitive symptoms. The key word is 'unexpected': the attacks are not consistently triggered by a specific situation or cue. Sophia's attacks occur across diverse, non-threatening settings (staff meeting, driving, home, grocery store), confirming their unexpected nature. The diagnosis also requires at least one month of persistent concern about future attacks, worry about their implications ('Am I going crazy? Am I dying?'), or significant behavioral change in response to attacks. Sophia meets all three: persistent worry about recurrence, catastrophic interpretation of attacks, and avoidance/safety behaviors. When differentiating from GAD, focus on the worry content — panic disorder worry is specifically about panic recurrence and its consequences, while GAD worry is broad and multi-domain. When differentiating from specific phobia, note that Sophia's avoidance is not tied to one stimulus — she avoids any situation where a panic attack would be difficult to manage. Cultural considerations are also important: in many Latino communities, 'nervios' is a culturally recognized idiom of distress that often maps onto anxiety and panic symptoms. Understanding this framework can improve therapeutic alliance and inform culturally sensitive treatment planning."

});
