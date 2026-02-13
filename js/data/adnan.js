/* adnan.js — Adnan Hassan, 35, Paramedic — Posttraumatic Stress Disorder (PTSD) */

PatientsData.registerPatientData('adnan', {

  turns: [

    // =====================================================================
    // TURN 1 — Opening: First Impressions (Resistant, guarded)
    // =====================================================================
    {
      context: 'Adnan sits rigidly in the chair across from you, arms crossed. He glances around the office, jaw tight. He hasn\'t made eye contact yet. His supervisor referred him after a critical incident four months ago. He clearly does not want to be here.',
      options: [
        {
          question: 'I see from the referral that something happened about four months ago. Can you walk me through it?',
          quality: 'poor',
          response: '*His jaw tightens visibly and his hands grip the armrests.* You\'ve got the file. You already know what happened. *He stares at the wall.* I\'m not going to sit here and relive it so you can check a box.',
          feedback: 'Diving into the difficult material before establishing any safety or rapport will shut most reluctant clients down.',
          rapportImpact: -2,
          tags: ['premature-trauma-probe'],
          symptomsRevealed: ['resistance-to-treatment'],
          conditions: null
        },
        {
          question: 'Thanks for coming in today, Adnan. I know this wasn\'t your idea. Can you tell me a bit about what brought you here?',
          quality: 'excellent',
          response: '*He shifts in his seat and exhales sharply.* My captain told me I had to come. HR said I need a "clearance" before I can go back on the rig. So here I am. *He gestures vaguely at the room.* Look, I\'ve been doing this job for twelve years. I\'ve seen a lot. I don\'t need someone to tell me how I\'m feeling.',
          feedback: 'Acknowledging that this wasn\'t his choice reduces defensiveness and builds early trust.',
          rapportImpact: 2,
          tags: ['acknowledged-resistance', 'opening-rapport'],
          symptomsRevealed: ['resistance-to-treatment', 'occupational-impairment'],
          conditions: null
        },
        {
          question: 'Before we get into anything, I want you to know that what we talk about stays in this room. My job isn\'t to report back to your captain. How does that land with you?',
          quality: 'good',
          response: '*He looks at you for the first time, a flicker of something — maybe surprise.* Yeah? Because that\'s not what it feels like. It feels like this whole thing is just paperwork so they can decide if I\'m fit for duty. *He uncrosses his arms slightly.* But... okay. I\'m listening.',
          feedback: 'Addressing confidentiality early shows respect for a mandated client\'s autonomy.',
          rapportImpact: 1,
          tags: ['confidentiality-addressed', 'opening-rapport'],
          symptomsRevealed: ['resistance-to-treatment'],
          conditions: null
        },
        {
          question: 'Good afternoon. I\'d like to start by understanding what\'s been going on with you. What are you experiencing?',
          quality: 'fair',
          response: '*He looks at you flatly.* Experiencing? I\'m experiencing being forced to sit in this chair instead of doing my job. *A pause.* My supervisor thinks I need to "talk to someone." I think I need to get back to work.',
          feedback: 'Jumping straight to "what are you experiencing" assumes willingness that a mandated client may not have yet.',
          rapportImpact: 0,
          tags: ['opening-neutral'],
          symptomsRevealed: ['resistance-to-treatment'],
          conditions: null
        }
      ]
    },

    // =====================================================================
    // TURN 2 — Opening: Understanding His World
    // =====================================================================
    {
      context: 'Adnan is still guarded but has settled slightly. He seems to be sizing you up — deciding whether you\'re worth his time. He keeps glancing at the clock.',
      options: [
        {
          question: 'How has your mood been over the past few weeks?',
          quality: 'fair',
          response: '*He shrugs.* Fine. I mean, I\'m not thrilled about being here, but my mood is fine. I\'m not depressed or anything, if that\'s what you\'re getting at. *He pauses.* I\'m just... tired. I haven\'t been sleeping great. But that\'s normal in this line of work.',
          feedback: 'Clinical phrasing too early can feel like a screening test and push guarded clients further behind their defenses.',
          rapportImpact: 0,
          tags: ['mood-screened'],
          symptomsRevealed: ['sleep-disturbance', 'minimization'],
          conditions: null
        },
        {
          question: 'I imagine being on desk duty is a big adjustment. What\'s that been like for you?',
          quality: 'good',
          response: '*He lets out a frustrated breath.* Honestly? It\'s humiliating. Guys on my crew are running calls, and I\'m sitting behind a desk like I can\'t handle it. *He clenches his jaw.* I\'ve run thousands of calls. I\'ve worked codes on kids, pulled people out of wrecks. And now they think one bad call and I\'m broken? *He catches himself.* I\'m not broken.',
          feedback: 'Asking about a concrete change in his life lets him talk without feeling like he\'s being evaluated.',
          rapportImpact: 1,
          tags: ['desk-duty-explored', 'role-loss'],
          symptomsRevealed: ['occupational-impairment', 'negative-self-cognition', 'professional-identity-threat'],
          conditions: null
        },
        {
          question: 'Tell me about your work as a paramedic. What does a typical shift look like for you — or what did it look like before you were moved to desk duty?',
          quality: 'excellent',
          response: '*Something shifts in his posture — this is territory he\'s comfortable with.* I\'ve been a medic for twelve years. Started right out of the military — Army, 68W, combat medic. Came home, got my certs, been on a rig ever since. *He leans forward slightly.* A typical shift? Twelve hours. Could be anything — cardiac arrests, car accidents, overdoses, falls. You learn to move fast, stay calm. That\'s the job. *His voice drops.* Desk duty... that\'s not the job. I\'m answering phones and filing reports. It\'s like being benched.',
          feedback: 'Asking about his professional identity gives him a domain where he feels competent, which naturally lowers his guard.',
          rapportImpact: 2,
          tags: ['explored-professional-identity', 'military-history'],
          symptomsRevealed: ['occupational-impairment', 'professional-identity-threat'],
          conditions: null
        },
        {
          question: 'Have you ever seen a therapist or counselor before?',
          quality: 'fair',
          response: '*He shakes his head.* No. Never needed to. *He crosses his arms again.* Look, where I come from — both in the military and in my family — you handle your problems. My father raised five kids, worked two jobs, never complained once. That\'s how I was raised.',
          feedback: 'Treatment history questions can reinforce stigma when asked before rapport is established.',
          rapportImpact: -1,
          tags: ['therapy-history-asked', 'cultural-stoicism'],
          symptomsRevealed: ['resistance-to-treatment', 'cultural-stigma'],
          conditions: null
        }
      ]
    },

    // =====================================================================
    // TURN 3 — Opening: Rapport Deepening / Family Context
    // =====================================================================
    {
      context: 'Adnan has been most engaged when talking about his work and identity. He seems to relax slightly when he\'s describing things he\'s good at, but tenses up around anything that implies vulnerability.',
      options: [
        {
          question: 'When you say you\'re not broken — who are you trying to convince? Me, or yourself?',
          quality: 'poor',
          response: '*His eyes snap to yours, hard and cold.* I don\'t need to convince anyone. I know who I am. *He leans back, arms crossed tight.* Is this what therapy is? Someone trying to get in your head and tell you what you\'re really thinking? Because I\'ll be honest — this isn\'t helping.',
          feedback: 'Challenging a client\'s defenses before trust is built comes across as adversarial, not insightful.',
          rapportImpact: -3,
          tags: ['premature-confrontation'],
          symptomsRevealed: [],
          conditions: null
        },
        {
          question: 'It sounds like your identity is really tied to being a paramedic. What happens when that gets taken away?',
          quality: 'good',
          response: '*He\'s quiet for a long moment.* You feel useless. *His voice is low.* I\'m the guy who shows up when everything goes wrong. That\'s who I am. Without that... I don\'t know who I am. Just some guy sitting behind a desk, going home, and— *He stops himself.* It\'s fine. I just need to get back to work.',
          feedback: 'Naming what you\'re hearing and inviting him to go deeper shows you\'re paying attention.',
          rapportImpact: 1,
          tags: ['identity-disruption-explored'],
          symptomsRevealed: ['professional-identity-threat', 'emotional-avoidance'],
          conditions: null
        },
        {
          question: 'You mentioned handling thousands of calls over twelve years. That takes a real toll on a person, even the strong ones. What does life look like outside of work — family, things you do to unwind?',
          quality: 'excellent',
          response: '*He softens noticeably at the mention of family.* I\'ve got a wife, Sara. She\'s... she\'s been patient. More patient than I deserve, probably. And my son, Khalil. He\'s four. *A faint smile crosses his face, then fades.* He\'s the best thing I\'ve ever done. *He looks down at his hands.* We used to go to the park every weekend. Haven\'t done that in a while. Sara keeps asking me to, but... I don\'t know. I just don\'t feel like it anymore.',
          feedback: 'Normalizing the toll of the work without pathologizing him opens the door to personal life naturally.',
          rapportImpact: 2,
          tags: ['family-explored', 'son-mentioned', 'activity-withdrawal'],
          symptomsRevealed: ['diminished-interest', 'social-withdrawal', 'emotional-numbness', 'family-strain'],
          conditions: null
        },
        {
          question: 'Are you currently taking any medications? Any medical issues I should know about?',
          quality: 'fair',
          response: 'No medications. Physically I\'m fine — passed my last physical, no problems. *He pauses.* I mean, my back\'s always sore and I get headaches now, but that\'s just the job. Nothing medical.',
          feedback: 'Medical screening is necessary but interrupts the rapport-building momentum at this stage.',
          rapportImpact: 0,
          tags: ['medical-screened'],
          symptomsRevealed: ['somatic-complaints'],
          conditions: null
        }
      ]
    },

    // =====================================================================
    // TURN 4 — Trauma Exploration: Approaching the Incident
    // =====================================================================
    {
      context: 'Adnan has shared some about his family and his work. There\'s a natural opening to move toward the incident that led to his referral, but he hasn\'t brought it up himself. His guard is still partially up.',
      options: [
        {
          question: 'Your supervisor\'s referral mentioned a call that was different from the others. I\'d like to hear about it from you, whenever you\'re ready.',
          quality: 'good',
          response: '*He nods slowly.* Yeah. There was a call. Pediatric. Four months ago. *His words come out clipped, mechanical — like a report.* Arrived on scene, found unresponsive male child, age four. Initiated CPR, followed protocol. Patient did not survive. *He stops, jaw tight.* That\'s the call. That\'s what the referral is about.',
          feedback: 'Giving him agency over when and how he shares shows respect for his pace.',
          rapportImpact: 1,
          tags: ['trauma-disclosed', 'clinical-distancing'],
          symptomsRevealed: ['traumatic-exposure', 'emotional-numbing', 'avoidance-of-thoughts'],
          conditions: null
        },
        {
          question: 'I\'d like to ask about the call that led to your referral. Can you tell me exactly what happened, step by step?',
          quality: 'fair',
          response: '*He tenses.* Step by step? I gave my statement to my captain. I gave it to HR. I don\'t really feel like giving it again. *He pauses.* It was a pediatric call. The kid didn\'t make it. That\'s the short version.',
          feedback: 'Asking for a step-by-step account can feel like another formal debriefing rather than a conversation.',
          rapportImpact: -1,
          tags: ['trauma-disclosed-minimal'],
          symptomsRevealed: ['traumatic-exposure', 'avoidance-of-thoughts'],
          conditions: null
        },
        {
          question: 'You\'ve told me a lot about who you are as a paramedic and a father. At some point, something shifted. You don\'t have to give me every detail — but can you tell me what changed, about four months ago?',
          quality: 'excellent',
          response: '*He\'s quiet for a long time. When he speaks, his voice is lower.* We got a call. Pediatric emergency, residential neighborhood. Kid was... *He swallows hard.* Four years old. Same age as Khalil. When we got there, the mother was screaming. I did everything I could. Ran the protocol, did compressions — I did everything right. *His voice cracks slightly.* But the kid didn\'t make it. And when I looked at him... I saw my son\'s face. *He looks away.* That\'s what changed.',
          feedback: 'Giving him control over how much to share and framing it as a shift rather than a breakdown honors his dignity.',
          rapportImpact: 2,
          tags: ['trauma-disclosed', 'child-fatality', 'index-trauma-explored'],
          symptomsRevealed: ['traumatic-exposure', 'intrusive-identification', 'psychological-distress-at-cues'],
          conditions: null
        }
      ]
    },

    // =====================================================================
    // TURN 5 — Trauma Exploration: Nightmares, Flashbacks, Intrusions
    // =====================================================================
    {
      context: 'Adnan has acknowledged the incident, though the depth of detail varies based on the rapport you\'ve built. He\'s sitting forward slightly now, his hands clasped between his knees.',
      options: [
        {
          question: 'You said you saw your son\'s face when you looked at that child. Does that image still come to you?',
          quality: 'good',
          response: '*His eyes get glassy and he looks at the ceiling.* Yeah. Every day. I\'ll be sitting at my desk and suddenly it\'s there — the kid\'s face, but it\'s Khalil\'s face. I can\'t make it stop. I\'ve tried. I\'ll try to think about something else, or I\'ll go get coffee, walk around — but it comes back. *His voice is rough.* I can\'t unsee it.',
          feedback: 'Building on the client\'s own words makes the question feel like a natural continuation, not an interrogation.',
          rapportImpact: 1,
          tags: ['intrusive-images-disclosed'],
          symptomsRevealed: ['intrusive-memories', 'intrusive-images', 'avoidance-of-thoughts'],
          conditions: {
            requiredTags: ['trauma-disclosed']
          }
        },
        {
          question: 'Since that call, have you noticed the memory showing up when you don\'t want it to — during the day, at night, or at unexpected moments?',
          quality: 'excellent',
          response: '*He nods slowly, not looking at you.* Every night. I have this dream where I\'m back on scene, doing compressions, and I look down and it\'s Khalil. It\'s my son on the ground. I wake up drenched in sweat, heart going like I just ran a code. *He rubs his face.* And during the day — if I see a kid around that age at the grocery store, on the street — it hits me. Like a wave. My chest gets tight, my hands shake. Last week Sara had the news on and there was a story about a car accident with a kid. I had to leave the room. I couldn\'t breathe.',
          feedback: 'Using everyday language like "showing up when you don\'t want it to" makes it safe for him to describe his experience openly.',
          rapportImpact: 1,
          tags: ['intrusions-explored', 'nightmares-disclosed', 'flashbacks-disclosed'],
          symptomsRevealed: ['recurrent-nightmares', 'flashbacks', 'distress-at-cues', 'physiological-reactivity', 'intrusive-memories'],
          conditions: null
        },
        {
          question: 'Do you ever have flashbacks — moments where it feels like you\'re back on that call?',
          quality: 'fair',
          response: '*He frowns.* Flashbacks? I don\'t zone out or anything, if that\'s what you mean. I\'m not— *He stops.* Sometimes I\'ll see something, a kid the right age, and for a second it\'s like I\'m back there. My hands start going, like I\'m doing compressions. But that\'s just my brain replaying it. It\'s not like I lose touch with reality.',
          feedback: 'Loaded terms like "flashbacks" can trigger defensiveness because people associate them with more severe presentations.',
          rapportImpact: 0,
          tags: ['flashbacks-explored'],
          symptomsRevealed: ['flashbacks', 'distress-at-cues', 'minimization'],
          conditions: null
        },
        {
          question: 'How has your sleep been since the call?',
          quality: 'good',
          response: '*He exhales.* Bad. I can\'t fall asleep, and when I do, I wake up from these— *He hesitates.* Bad dreams. About the call. I wake up and I can\'t go back to sleep. So I just... lie there, or I go check on Khalil. Make sure he\'s breathing. Sometimes I check on him three, four times a night. Sara keeps telling me to stop, but I can\'t.',
          feedback: 'Sleep is a comfortable entry point that lets the client describe his nights without feeling clinically probed.',
          rapportImpact: 1,
          tags: ['sleep-explored', 'nightmares-disclosed', 'hypervigilance-disclosed'],
          symptomsRevealed: ['sleep-disturbance', 'recurrent-nightmares', 'hypervigilance', 'checking-behavior'],
          conditions: null
        }
      ]
    },

    // =====================================================================
    // TURN 6 — Trauma Exploration: Avoidance Behaviors
    // =====================================================================
    {
      context: 'Adnan has opened up about his nightmares and intrusive experiences. He\'s leaning forward, elbows on his knees. His voice has dropped lower and he seems less guarded, though there\'s a tension in his shoulders.',
      options: [
        {
          question: 'Do people at work know what happened? Have you talked to anyone on your crew about the call?',
          quality: 'fair',
          response: '*He shakes his head firmly.* No. And I\'m not going to. The guys on the crew — we don\'t do that. You run the call, you go home, you move on. That\'s how it works. *His voice gets harder.* If word got around that I was in here talking about my feelings, I\'d never hear the end of it. That\'s just how it is.',
          feedback: 'This shifts the focus to workplace dynamics rather than his internal experience, which can stall momentum.',
          rapportImpact: 0,
          tags: ['workplace-stigma-explored'],
          symptomsRevealed: ['avoidance-of-thoughts', 'cultural-stigma', 'emotional-avoidance'],
          conditions: null
        },
        {
          question: 'Have you noticed yourself steering clear of that neighborhood, or other places and situations that remind you of the call?',
          quality: 'good',
          response: '*He nods.* I changed my route to work so I don\'t have to drive through there. I used to take that street every day — it was the fastest way. Now I go twenty minutes out of my way. *He pauses.* And it\'s not just that. I don\'t really go out much anymore. I used to take Khalil to the park down the street from there. We haven\'t been in months.',
          feedback: 'A specific question targets concrete behavior, though a more open version might uncover things you hadn\'t anticipated.',
          rapportImpact: 1,
          tags: ['avoidance-explored', 'route-change-disclosed'],
          symptomsRevealed: ['avoidance-of-external-cues', 'behavioral-avoidance', 'diminished-interest'],
          conditions: null
        },
        {
          question: 'It sounds like certain things — seeing a kid, the news — can bring it all rushing back. Have you found yourself changing your routines or steering clear of certain things to keep that from happening?',
          quality: 'excellent',
          response: '*He nods, rubbing the back of his neck.* Yeah. I changed my route to work. I used to drive through that neighborhood — the one where the call was. I can\'t anymore. I tried once, a few weeks after, and I had to pull over. My heart was pounding, I couldn\'t think straight. *He stares at the floor.* I don\'t watch the news anymore. Sara doesn\'t understand why. I told her I just don\'t care about the news, but... it\'s not that. I can\'t handle seeing anything about kids getting hurt. I scroll past articles online. I leave the room if something comes on TV. *Quietly.* I even avoided my nephew\'s birthday party last month. My sister was upset. I told her I was sick.',
          feedback: 'Linking your question to what he already shared and using his own language invites a fuller, more honest answer.',
          rapportImpact: 1,
          tags: ['avoidance-explored', 'route-change-disclosed', 'social-avoidance-disclosed'],
          symptomsRevealed: ['avoidance-of-reminders', 'avoidance-of-external-cues', 'behavioral-avoidance', 'social-withdrawal'],
          conditions: null
        }
      ]
    },

    // =====================================================================
    // TURN 7 — Impact: Alcohol Use and Coping
    // =====================================================================
    {
      context: 'Adnan has shared significant details about the unwanted memories, bad dreams, and the things he\'s been avoiding. There\'s a natural opening to explore how he\'s been coping. His body language has opened up somewhat, though he still occasionally retreats into short, clipped answers.',
      options: [
        {
          question: 'When you can\'t sleep and the bad dreams come — walk me through a typical night. What does that look like from the time you get into bed?',
          quality: 'good',
          response: '*He sighs.* I put Khalil to bed. Read him a story, check his window locks. Then I\'ll sit on the couch and have a few beers — maybe four or five — until I feel tired enough. Sara goes to bed around ten. I come to bed around midnight, sometimes later. Fall asleep okay if I\'ve had enough to drink, but I wake up around two or three from the dream. Then I\'m up. I go check on Khalil — make sure he\'s still breathing. Sometimes I check two, three times. Then I just sit in the living room until it\'s time to get up. *He looks exhausted.* That\'s most nights.',
          feedback: 'Asking for a behavioral walkthrough gives you a naturalistic picture without leading toward any particular answer.',
          rapportImpact: 1,
          tags: ['nightly-routine-explored', 'alcohol-use-disclosed', 'hypervigilance-disclosed'],
          symptomsRevealed: ['increased-alcohol-use', 'sleep-disturbance', 'recurrent-nightmares', 'hypervigilance', 'checking-behavior'],
          conditions: null
        },
        {
          question: 'Have you been using alcohol or any other substances to cope?',
          quality: 'fair',
          response: '*His expression hardens slightly.* I\'m not an alcoholic, if that\'s what you\'re asking. *A pause.* I have a few beers at night. It helps me sleep. That\'s it. I\'m not popping pills or anything.',
          feedback: 'Direct substance-use questions can feel like an accusation and trigger minimizing.',
          rapportImpact: -1,
          tags: ['alcohol-asked-directly', 'substance-screened'],
          symptomsRevealed: ['increased-alcohol-use', 'minimization'],
          conditions: null
        },
        {
          question: 'With the bad dreams and everything else you\'ve described, I\'m wondering how you\'ve been managing. Some people find their own ways to get through — what\'s been helping you get through the nights?',
          quality: 'excellent',
          response: '*He hesitates, then looks at his hands.* Honestly? Beer. I\'ve been having a few beers before bed. It\'s the only way I can fall asleep. *He shifts uncomfortably.* I used to be a social drinker — a beer or two on the weekend with the guys. Now it\'s four, five beers a night, every night. Sara\'s noticed. She doesn\'t say much, but I can see her counting. *He rubs his jaw.* I know it\'s not great. But it\'s either that or I lie there staring at the ceiling until 3 AM, and then the dreams come anyway.',
          feedback: 'Normalizing that people find ways to cope — without endorsing any one method — invites honest disclosure.',
          rapportImpact: 1,
          tags: ['alcohol-use-disclosed', 'coping-explored', 'self-medication'],
          symptomsRevealed: ['increased-alcohol-use', 'self-destructive-behavior', 'sleep-disturbance', 'self-medication'],
          conditions: null
        }
      ]
    },

    // =====================================================================
    // TURN 8 — Impact: Relationships, Emotional Numbing, Suicidal Ideation
    // =====================================================================
    {
      context: 'Adnan has revealed a great deal. He\'s more open now than at the start, though each disclosure seems to cost him effort. He mentioned his wife Sara has noticed changes. This is a critical turn for assessing interpersonal impact, emotional numbing, and safety.',
      options: [
        {
          question: 'You described not feeling like going to the park anymore, snapping at Sara, pulling away. When you\'re with Khalil — with your son — can you feel the joy that used to be there?',
          quality: 'excellent',
          response: '*His face crumbles for just a moment before he controls it.* No. *His voice is barely above a whisper.* That\'s the worst part. He\'ll come running up to me — "Baba, Baba!" — and I feel... nothing. I go through the motions. I pick him up, I smile, I read him the story. But inside it\'s like there\'s a wall. I can\'t feel it anymore. *His eyes are red.* I used to be so happy just sitting with him. Now I look at him and all I can see is that other kid. And I feel guilty for even making that comparison. He\'s my son. He deserves a father who can actually feel something.',
          feedback: 'Anchoring to the relationship that matters most to him reaches the emotional core without forcing it.',
          rapportImpact: 2,
          tags: ['emotional-numbness-with-son', 'guilt-disclosed', 'anhedonia-disclosed'],
          symptomsRevealed: ['inability-to-feel-positive-emotions', 'emotional-numbness', 'guilt', 'intrusive-identification', 'negative-self-cognition'],
          conditions: null
        },
        {
          question: 'Have you had any thoughts of hurting yourself or not wanting to be around anymore?',
          quality: 'fair',
          response: '*He stiffens.* No. I\'m not suicidal. *His tone is clipped and final.* I have a son. I would never do that to him.',
          feedback: 'Blunt safety questions without context often produce defensive denials you can\'t fully trust.',
          rapportImpact: -1,
          tags: ['suicidal-ideation-asked-bluntly', 'si-denied'],
          symptomsRevealed: [],
          conditions: null
        },
        {
          question: 'You mentioned Sara\'s been noticing changes. How have things been between the two of you since all this started?',
          quality: 'good',
          response: '*He\'s quiet for a moment.* Not good. We fight more than we ever have. She wants to talk, and I just... can\'t. She\'ll ask me how I\'m doing and I snap at her. Last week she tried to hold my hand and I pulled away. I didn\'t mean to — I just didn\'t want to be touched. *His voice is tight.* She thinks I\'m pushing her away. She\'s probably right. She told me last week that she doesn\'t recognize me anymore. *He stares at the wall.* That one stuck.',
          feedback: 'Building on information he already provided keeps the conversation flowing naturally.',
          rapportImpact: 1,
          tags: ['marital-strain-explored', 'emotional-numbing-disclosed'],
          symptomsRevealed: ['irritability', 'emotional-detachment', 'family-strain', 'emotional-numbness'],
          conditions: null
        },
        {
          question: 'Adnan, I need to ask you something directly, and I want you to know it comes from a place of care, not judgment. With everything you\'ve been carrying — the sleepless nights, feeling numb, feeling like you\'re not the father or husband you want to be — have you had thoughts that your family might be better off without you?',
          quality: 'excellent',
          response: '*A long silence. He doesn\'t look at you. When he speaks, his voice is flat.* I\'m not going to do anything. I want to be clear about that. I\'m not going to hurt myself. *Another pause.* But... yeah. Sometimes, late at night, when I\'m sitting there and I can\'t sleep and I can\'t feel anything — I think maybe they\'d be better off. Sara could find someone who actually shows up for her. Khalil could have a father who doesn\'t check his room four times a night like a lunatic. *He swallows hard.* I don\'t have a plan or anything. It\'s just... the thought is there. And I hate that it\'s there.',
          feedback: 'Contextualizing a safety question within his own words makes it feel like care, not a checklist.',
          rapportImpact: 1,
          tags: ['suicidal-ideation-assessed', 'passive-si-disclosed', 'safety-assessed'],
          symptomsRevealed: ['passive-suicidal-ideation', 'perceived-burdensomeness', 'guilt', 'hopelessness'],
          conditions: {
            minRapport: 6
          }
        }
      ]
    },

    // =====================================================================
    // TURN 9 — History, Timeline, Cognitions
    // =====================================================================
    {
      context: 'Adnan has disclosed a significant amount. The interview has moved into later stages. He\'s more emotionally present than when he arrived, though visibly tired. It\'s important to gather timeline details and prior history to fill in the picture.',
      options: [
        {
          question: 'Before this call, had you ever gone through something like this — after a difficult shift or during your time in the military?',
          quality: 'good',
          response: '*He shakes his head.* I\'ve had bad calls before. A lot of them. There was a multi-car pileup three years ago — lost two patients. A teenager who overdosed last year. Those were hard, but I processed them. I went home, I slept, I went back to work. *He\'s quiet.* Military... I saw some things overseas. I don\'t like to talk about that. But I dealt with it. This one is different. This one won\'t let go of me.',
          feedback: 'Asking about prior experiences helps you understand what makes this time different for him.',
          rapportImpact: 0,
          tags: ['prior-history-explored', 'military-trauma-flagged'],
          symptomsRevealed: ['no-prior-ptsd-episodes', 'military-exposure-history'],
          conditions: null
        },
        {
          question: 'You\'ve shared a lot with me today, and I want you to know that takes real courage. I need to understand the timeline a bit better. When did the bad dreams, the avoiding things, the changes in how you feel — when did all of that start in relation to the call?',
          quality: 'excellent',
          response: '*He thinks.* The nightmares started that first night. I came home from the call, tried to sleep, and there it was. The avoiding stuff — that came on over the first few weeks. I tried to go back to normal, but I couldn\'t. I drove past that neighborhood about a week later and had to pull over. *He counts on his fingers.* So everything really started right after and it\'s been... four months now? It hasn\'t gotten better. If anything, the last month has been worse. The drinking picked up. Sara and I are fighting more. I\'m more on edge. *Quietly.* It\'s like it\'s getting heavier, not lighter.',
          feedback: 'Acknowledging his openness before asking for details rewards his trust and keeps him engaged.',
          rapportImpact: 1,
          tags: ['timeline-established', 'duration-confirmed', 'worsening-trajectory'],
          symptomsRevealed: ['duration-over-one-month', 'symptom-escalation'],
          conditions: null
        },
        {
          question: 'How has all of this affected your ability to do your job? Not just the desk duty — but your confidence, your focus, your sense of yourself as a paramedic?',
          quality: 'good',
          response: '*He leans back heavily.* I can\'t concentrate at work. I sit at that desk and I read the same report three times and nothing sticks. My captain asked me to help train new recruits last month and I couldn\'t do it — I kept imagining sending them to a call like that one. *His voice is strained.* And honestly? I don\'t know if I can go back on a rig. The thought of running another pediatric call... *He shakes his head.* I used to be the guy who stayed calm no matter what. Now I don\'t trust myself.',
          feedback: 'Asking about work impact in his own terms connects the conversation to something concrete he cares about.',
          rapportImpact: 1,
          tags: ['occupational-impact-explored', 'concentration-issues', 'confidence-loss'],
          symptomsRevealed: ['concentration-problems', 'occupational-impairment', 'negative-self-beliefs', 'anticipatory-anxiety'],
          conditions: null
        },
        {
          question: 'You mentioned feeling like you should have done more on that call. Can you tell me more about that thought? What do you believe you could have done differently?',
          quality: 'good',
          response: '*His jaw works.* I know, logically, that I did everything by the book. My partner told me that. My captain told me that. The QA review said the same thing. *His voice drops.* But I keep thinking — what if I\'d been faster? What if I\'d tried a different approach? What if I\'d gotten there two minutes earlier? *He looks at you, and there\'s something raw in his expression.* I save people. That\'s what I do. And I couldn\'t save that kid. So what does that make me?',
          feedback: 'Following up on his own words shows you\'re listening and invites him to examine a belief more closely.',
          rapportImpact: 1,
          tags: ['guilt-explored', 'cognitive-distortion-explored', 'moral-injury'],
          symptomsRevealed: ['distorted-self-blame', 'negative-self-beliefs', 'guilt', 'moral-injury'],
          conditions: null
        }
      ]
    },

    // =====================================================================
    // TURN 10 — Closing: Startle, Hyperarousal, and Wrapping Up
    // =====================================================================
    {
      context: 'The interview is nearing its end. Adnan looks different from when he walked in — less rigid, more tired, but also more present. There\'s still important information to gather about how on-edge he\'s been, and the interview needs a respectful close.',
      options: [
        {
          question: 'Based on everything you\'ve told me today, I think there\'s a lot we can work on together. Would you be open to coming back?',
          quality: 'fair',
          response: '*He hesitates.* I don\'t know. I mean, I have to come back anyway, right? For the clearance? *He rubs his face.* But... I\'ll think about it. Today wasn\'t as bad as I thought it would be. Don\'t tell anyone I said that. *The faintest hint of a smile.* I\'ll come back. But I\'m not promising anything.',
          feedback: 'Asking about follow-up is appropriate but uses the final turn without gathering remaining information.',
          rapportImpact: 1,
          tags: ['follow-up-discussed', 'treatment-buy-in-partial'],
          symptomsRevealed: [],
          conditions: null
        },
        {
          question: 'I want to circle back to something. You said sometimes you think your family would be better off without you. I want to make sure we have a plan for those moments. If that thought gets louder, or if it ever shifts from a thought to something more — who would you reach out to?',
          quality: 'excellent',
          response: '*He nods slowly.* My partner — my work partner, Danny. He\'s the one person I\'d call. He\'s been checking in on me, even though I keep telling him I\'m fine. He knows I\'m not fine. *He takes a breath.* And Sara. She\'d want to know. I just... haven\'t been able to tell her how bad it\'s gotten. *He meets your eyes.* I\'m not going to do anything. But yeah. If it gets worse, I\'ll call Danny. Or I\'ll call here. Is that... is that something I can do?',
          feedback: 'Returning to a safety concern and building a concrete plan together is responsible and collaborative.',
          rapportImpact: 2,
          tags: ['safety-plan-created', 'protective-factors-identified', 'closing-strong'],
          symptomsRevealed: ['protective-factors-present'],
          conditions: {
            requiredTags: ['suicidal-ideation-assessed']
          }
        },
        {
          question: 'A couple more things I want to understand. You\'ve described being on edge, checking on Khalil at night. Have you noticed being more jumpy than usual — startling easily, or feeling like you\'re always watching your surroundings?',
          quality: 'excellent',
          response: '*He nods.* Yeah. Sara dropped a pan in the kitchen last week and I about came out of my skin. My heart was racing for ten minutes after. *He looks embarrassed.* At the store, I\'m watching everyone. Every exit, every person who comes in. I know it\'s not rational — it\'s a grocery store, not a hot zone. But my body doesn\'t care. *He rubs the back of his neck.* And the driving — I\'m white-knuckling it every time I\'m behind the wheel now. I never used to be like this. I used to be the calmest person in any room. Now I feel like a live wire all the time.',
          feedback: 'Using his own language — "on edge," "checking on Khalil" — to introduce a new area keeps the conversation cohesive.',
          rapportImpact: 1,
          tags: ['startle-response-disclosed', 'hypervigilance-confirmed', 'hyperarousal-explored'],
          symptomsRevealed: ['exaggerated-startle', 'hypervigilance', 'physiological-arousal', 'irritability'],
          conditions: null
        },
        {
          question: 'Adnan, I want to thank you for being honest with me today. I know this wasn\'t easy, and I know you didn\'t want to be here. Before we wrap up, is there anything else you think I should know — anything we haven\'t covered that\'s been weighing on you?',
          quality: 'good',
          response: '*He\'s quiet for a long moment, looking at his hands.* I don\'t know if this matters, but... I\'ve been praying less. I used to pray five times a day — never missed. It was part of who I am. Now I can barely get through one. I sit down on the mat and my mind goes straight back to that call. I can\'t focus. I can\'t feel... connected to anything. Not to God, not to Sara, not to Khalil. *He looks up.* I didn\'t think I\'d say this much today. I thought I\'d come in, sit through the hour, and leave. *A long pause.* Maybe I needed this more than I thought.',
          feedback: 'An open-ended closing gives him autonomy and often surfaces things you wouldn\'t have thought to ask about.',
          rapportImpact: 2,
          tags: ['spiritual-disruption-disclosed', 'closing-reflection', 'openness-shift'],
          symptomsRevealed: ['spiritual-disruption', 'concentration-problems', 'emotional-detachment', 'diminished-interest'],
          conditions: null
        }
      ]
    }
  ],

  // =====================================================================
  // DIAGNOSTIC ANSWERS
  // =====================================================================

  correctDiagnosis: 'ptsd',

  correctCriteria: [
    'ptsd-a',     // Traumatic event exposure — direct exposure to child fatality on duty
    'ptsd-b2',    // Distressing dreams — recurring nightmares of the call with son's face
    'ptsd-c2',    // Avoidance of external reminders — changed route, avoids neighborhood, skipped nephew's party
    'ptsd-d4',    // Persistent negative emotional state — guilt, shame, anger, numbness
    'ptsd-d7',    // Inability to experience positive emotions — can't feel joy with son
    'ptsd-e3',    // Hypervigilance — constantly checking on son, scanning in public
    'ptsd-f',     // Duration more than 1 month — 4 months and worsening
    'ptsd-g'      // Clinically significant impairment — desk duty, marital strain, functional decline
  ],

  criteriaEvidence: {
    'ptsd-a': 'Adnan responded to a pediatric emergency involving a four-year-old child and performed CPR, but the child did not survive — constituting direct exposure to death.',
    'ptsd-b1': 'Adnan described intrusive images of the child\'s face merging with Khalil\'s, but these overlap significantly with his distressing dreams (B2) and distress at cues (B4). In a focused assessment, the nightmares are the most clearly distinct intrusion symptom.',
    'ptsd-b2': 'Adnan reported recurring nightmares two to three times a week in which he is doing compressions and looks down to see his own son on the ground, waking drenched in sweat.',
    'ptsd-b3': 'Adnan described brief moments of feeling he is "back there" when seeing young children, but these were fleeting and he maintained awareness of his surroundings. Whether these constitute full dissociative flashbacks versus vivid cue-triggered memories is debatable.',
    'ptsd-b4': 'Adnan showed distress at trauma-related cues (seeing children, news stories), but this overlaps with and is better captured by his avoidance of external reminders (C2) and his physiological reactivity (B5). These are related but not independently the strongest criterion to select.',
    'ptsd-b5': 'Adnan described physiological reactions (chest tightness, shaking, racing heart) to trauma cues, but these overlap with his hypervigilance (E3) and startle response (E4). The arousal cluster criteria capture these physiological responses more precisely.',
    'ptsd-c1': 'Adnan avoids discussing the call and avoids trauma-related media, but these internal avoidance behaviors overlap significantly with his avoidance of external reminders (C2). The behavioral avoidance (changed route, skipped party, stopped going to the park) is the more clearly distinct and observable criterion.',
    'ptsd-c2': 'Adnan changed his driving route to avoid the neighborhood where the call occurred, stopped taking Khalil to their usual park, and skipped his nephew\'s birthday party.',
    'ptsd-d1': 'No evidence of dissociative amnesia — Adnan remembers the traumatic event in vivid detail including the mother screaming, performing compressions, and seeing the child\'s face.',
    'ptsd-d2': 'Adnan expressed negative self-beliefs ("I\'m broken," "What does that make me?"), but these overlap with his distorted blame (D3) and persistent negative emotional state (D4). The broader negative emotional state criterion better captures the full scope of his mood changes.',
    'ptsd-d3': 'Adnan described self-blame about the call despite following protocol, but this distorted cognition is closely tied to and captured within his persistent negative emotional state (D4), which encompasses the guilt, shame, and anger he described.',
    'ptsd-d4': 'Adnan presented with a persistent negative emotional state dominated by guilt, shame, numbness, and anger that pervades his daily life since the incident.',
    'ptsd-d5': 'Adnan has withdrawn from activities he previously valued, but this overlaps considerably with his inability to experience positive emotions (D7) and his detachment from others (D6). The inability to feel joy with his son is the more distinctive and clearly articulated criterion.',
    'ptsd-d6': 'Adnan has become emotionally detached from Sara, but this detachment overlaps with his inability to experience positive emotions (D7) and his irritability (E1). The most distinctive expression of this cluster is his inability to feel joy with Khalil.',
    'ptsd-d7': 'Adnan said that when Khalil runs to him calling "Baba," he feels nothing — "inside it\'s like there\'s a wall" — and cannot access the joy he once felt with his son.',
    'ptsd-e1': 'Adnan described irritability and snapping at Sara, but this overlaps with his general negative emotional state (D4) and emotional detachment (D6). While present, it is less distinctive than his hypervigilance and startle response in establishing the arousal cluster.',
    'ptsd-e2': 'Adnan\'s nightly drinking (4-5 beers) represents a concerning increase, but whether this meets the threshold for "reckless or self-destructive behavior" versus maladaptive coping is a clinical judgment call. It is important to monitor but may not clearly meet this specific criterion.',
    'ptsd-e3': 'Adnan described checking on Khalil\'s breathing three to four times a night and constantly scanning every exit and person when in public places like grocery stores.',
    'ptsd-e4': 'Adnan described a severe startle to a dropped pan and constant tension while driving. While clearly present, the exaggerated startle overlaps with his general hypervigilance (E3), which is the broader and more consistently described arousal criterion.',
    'ptsd-e5': 'While concentration problems were implied by Adnan reading the same report three times at work, he did not specifically describe this as a prominent or distressing standalone symptom.',
    'ptsd-e6': 'Adnan\'s sleep disturbance is significant but is largely captured by and overlapping with his distressing dreams (B2) and his self-medication with alcohol (E2). The nightmares are the more specific and diagnostically distinct symptom.',
    'ptsd-f': 'Adnan\'s symptoms began immediately after the call four months ago, have persisted continuously, and he reported they have been worsening over the last month.',
    'ptsd-g': 'Adnan was placed on desk duty due to functional impairment, his marriage is strained with increasing conflict, and he has withdrawn from his son and social activities.',
    'ptsd-h': 'Adnan\'s increased alcohol use appears secondary to his other symptoms rather than a cause. However, his nightly drinking is significant enough that fully ruling out substance contribution to his presentation would require more thorough assessment.'
  },

  correctDimensions: {
    deviance: 'moderate',
    dangerous: 'moderate',
    distress: 'severe',
    dysfunction: 'severe',
    duration: 'moderate',
    disturbance: 'moderate'
  },

  // =====================================================================
  // COMMON DIAGNOSTIC MISTAKES
  // =====================================================================

  commonMistakes: {
    'mdd': 'Adnan does show some features that overlap with Major Depressive Disorder — low mood, reduced interest, sleep disturbance, guilt. But think about what connects all of these symptoms. Are they free-standing, or are they anchored to a specific event? Also consider whether there are other symptom clusters present — like intrusive re-experiencing and avoidance — that point toward a different pattern.',

    'acute-stress': 'This diagnosis shares many of the same symptom clusters as what you may be considering. The critical question is: how long have Adnan\'s symptoms been present? Review what he told you about the timeline. There is a specific duration threshold that distinguishes between these two closely related diagnoses.',

    'adjustment': 'Adjustment Disorder is a residual category — it\'s used when a stress-related response does not meet the threshold for a more specific diagnosis. Think about the range and specificity of Adnan\'s symptoms. Does his presentation include symptom clusters (intrusions, avoidance, negative cognitions, hyperarousal) that would meet criteria for something more specific?',

    'gad': 'Adnan is clearly anxious, hypervigilant, and on edge. But think about whether his anxiety is free-floating and spread across many unrelated domains, or whether it\'s anchored to something specific. What is he hypervigilant about? What triggers his physiological arousal? Consider whether the pattern is generalized or focused.',

    'panic': 'Adnan does describe physiological arousal — racing heart, chest tightness, shaking. But are these episodes unexpected, or are they consistently triggered by specific reminders? Think about what sets off these reactions for him. Panic Disorder requires unexpected attacks that come out of nowhere.',

    'dysthymia': 'Persistent Depressive Disorder requires chronically low mood lasting at least two years. Consider the timeline of Adnan\'s difficulties and whether low mood is truly his primary complaint, or whether other experiences — like the nightmares, the startle responses, and the avoidance — are more central to his presentation.'
  },

  // =====================================================================
  // DIAGNOSTIC TEACHING TIP
  // =====================================================================

  diagnosticTip: 'Adnan\'s presentation is a textbook case of PTSD following occupational trauma in a first responder. The diagnostic key is recognizing how all four symptom clusters (B: intrusions, C: avoidance, D: negative cognitions/mood, E: arousal/reactivity) connect back to a single Criterion A event. Students often get pulled toward MDD because of the prominent guilt, anhedonia, and passive suicidal ideation — but in PTSD, these are part of the Criterion D cluster and are trauma-anchored. Pay special attention to the increased alcohol use: it functions as self-medication for insomnia and avoidance, representing reckless/self-destructive behavior (E2) rather than a primary substance use disorder. The passive suicidal ideation warrants ongoing safety monitoring but is driven by perceived burdensomeness and guilt — core PTSD cognitions — rather than the pervasive hopelessness more typical of MDD. Finally, cultural competence matters here: Adnan\'s resistance is not pathological. It reflects the intersection of first-responder culture, military norms, and his role as eldest son in an Arab American family. Recognizing and respecting these cultural frameworks is essential for accurate assessment and effective engagement.'

});
