/* mariah.js — Patient data for Mariah Thompson (MDD with atypical features) */

PatientsData.registerPatientData('mariah', {

  turns: [

    // =====================================================================
    // TURN 1 — Opening / Rapport Building: What brings you in today?
    // =====================================================================
    {
      context: 'This is the beginning of the interview. Start by building rapport and asking Mariah an open-ended question about what brings her in today. Let her lead.',
      options: [
        {
          question: 'I have a few standard questions to get through today. Let\'s start with your demographics — age, race, employment status?',
          quality: 'poor',
          response: 'Oh. Okay. Sure. I\'m 24, I\'m Black, and I work as a Marketing Associate at a mid-size firm. Is this... is this like a doctor\'s office thing? I thought we were going to, like, talk.',
          feedback: 'Starting with a checklist signals that the process matters more than the person.',
          rapportImpact: -2,
          tags: ['asked-demographics-only'],
          symptomsRevealed: []
        },
        {
          question: 'Hi Mariah, thanks for coming in today. I\'d like to hear from you — what brings you in?',
          quality: 'excellent',
          response: 'Um, yeah. Honestly? I don\'t even totally know. I just... I feel like I can\'t get it together lately. Everything feels really heavy, like I\'m walking through mud all the time. My mom kind of pushed me to come, and I figured maybe it wouldn\'t hurt to talk to someone. I\'ve never done anything like this before, so... yeah. Here I am.',
          feedback: 'Open-ended questions let the patient define the problem in their own words.',
          rapportImpact: 2,
          tags: ['opened-broadly', 'asked-presenting-concern'],
          symptomsRevealed: ['depressed mood', 'fatigue']
        },
        {
          question: 'Mariah, welcome. Before we get started, I want you to know that everything you share here is confidential. Can you tell me a bit about what\'s been going on for you lately?',
          quality: 'good',
          response: 'Okay, that\'s good to know. I appreciate that. So... I guess what\'s been going on is I\'ve just been in this funk. I moved here about six months ago for my first real job after college, and at first it was exciting, but now everything just feels like a lot. I don\'t really feel like myself anymore.',
          feedback: 'Establishing confidentiality early helps build trust before you ask personal questions.',
          rapportImpact: 2,
          tags: ['opened-broadly', 'asked-presenting-concern', 'established-confidentiality'],
          symptomsRevealed: ['depressed mood']
        },
        {
          question: 'So Mariah, are you feeling down or sad most of the time?',
          quality: 'poor',
          response: '*laughs nervously* Wow, okay, jumping right in. Uh... I mean, I don\'t know if I\'d put it that way? That feels like a loaded question. I\'ve just been... off. Like, not myself. I don\'t know.',
          feedback: 'Leading questions early on can make the client feel boxed in and defensive.',
          rapportImpact: -1,
          tags: ['asked-presenting-concern', 'used-diagnostic-label-early'],
          symptomsRevealed: []
        }
      ]
    },

    // =====================================================================
    // TURN 2 — Rapport Building: Exploring her current situation
    // =====================================================================
    {
      context: 'Mariah has shared that she has been feeling "off" or "heavy." Continue building rapport by exploring her current life situation. Stay open-ended and follow her lead.',
      options: [
        {
          question: 'It sounds like coming here took some courage, especially if this is your first time. What was it that made you decide to actually follow through with the appointment?',
          quality: 'good',
          response: 'Honestly? I almost didn\'t come. I cancelled the first appointment. But my mom — she calls me every Sunday — and she could just tell something was wrong. She was like, "Mariah, you don\'t sound like yourself." And I guess she\'s right. I used to be the fun friend, the one planning stuff and making everyone laugh. Now I can barely text people back. That scared me a little, I think.',
          feedback: 'Validating the effort it took to show up helps build rapport early on.',
          rapportImpact: 1,
          tags: ['explored-motivation-for-therapy', 'validated-courage'],
          symptomsRevealed: ['diminished interest', 'social withdrawal']
        },
        {
          question: 'You said you\'ve never done anything like this before. What has your experience with mental health been — in your family or personally?',
          quality: 'fair',
          response: 'We don\'t really... do this, in my family. Like, my mom is supportive, but therapy isn\'t really a thing where I\'m from. People just pray about it or push through. So yeah, this is new territory for me. I feel kind of weird being here, honestly.',
          feedback: 'Cultural context matters, but exploring it before rapport is solid can feel premature.',
          rapportImpact: 0,
          tags: ['explored-cultural-context', 'explored-therapy-history'],
          symptomsRevealed: []
        },
        {
          question: 'You mentioned things have been feeling heavy. Can you tell me more about what your day-to-day life has been like recently?',
          quality: 'excellent',
          response: 'Yeah... so, a typical day is basically: my alarm goes off and I hit snooze like five times. I drag myself to work, sit at my desk, stare at my computer, and try to look busy even though my brain is just... static. Then I come home, order food, get in bed, and scroll my phone until I pass out. Rinse and repeat. It\'s giving very much zombie apocalypse but make it corporate. *half-smiles* I used to be so motivated, you know? I don\'t know what happened.',
          feedback: 'Reflecting the patient\'s own language shows you are listening and invites concrete details.',
          rapportImpact: 2,
          tags: ['explored-daily-routine', 'reflected-client-language'],
          symptomsRevealed: ['fatigue', 'difficulty concentrating', 'hypersomnia', 'depressed mood']
        },
        {
          question: 'How long have you been feeling this way?',
          quality: 'fair',
          response: 'I\'d say... probably about three months? It kind of crept up on me. Like, at first I thought I was just adjusting to the move and the new job and everything. But it hasn\'t gotten better. If anything, it\'s worse.',
          feedback: 'Timeline questions are useful but narrow; a broader question would yield richer information this early.',
          rapportImpact: 0,
          tags: ['established-timeline'],
          symptomsRevealed: ['duration-3-months']
        }
      ]
    },

    // =====================================================================
    // TURN 3 — Rapport Building: Emotional check-in
    // =====================================================================
    {
      context: 'You have a sense of Mariah\'s situation. Now deepen the emotional exploration. How is she really feeling underneath the humor and minimization?',
      options: [
        {
          question: 'On a scale of 1 to 10, how would you rate your mood over the past couple of weeks?',
          quality: 'fair',
          response: 'Hmm, probably like a 3? Maybe a 4 on a really good day. But honestly it\'s hard to rate because it\'s not like I\'m crying all the time or anything. It\'s more like... a flatness. Like the color got drained out of everything. If that makes sense.',
          feedback: 'Rating scales can feel reductive; open-ended questions tend to yield richer responses this early.',
          rapportImpact: 0,
          tags: ['used-mood-scale'],
          symptomsRevealed: ['depressed mood']
        },
        {
          question: 'It sounds like a lot has changed for you. Moving, new job, new city — that\'s a big transition. How has the adjustment been overall?',
          quality: 'good',
          response: 'It\'s been rough, honestly. I thought I\'d come here and start this amazing new chapter, but it hasn\'t felt like that. I don\'t really know anyone here besides my coworkers, and we\'re not close like that. Plus my boyfriend — well, ex-boyfriend — and I broke up right before the move, so I kind of lost my whole support system at once. Some days it feels like I\'m just... floating out here alone.',
          feedback: 'Normalizing difficult transitions helps the patient feel understood and safe to share more.',
          rapportImpact: 1,
          tags: ['explored-transition', 'explored-stressors'],
          symptomsRevealed: ['social withdrawal']
        },
        {
          question: 'Mariah, you described yourself as feeling like a zombie and joked about it, but I wonder — underneath the humor, how are you actually feeling?',
          quality: 'excellent',
          response: '*pauses, looks down* I... yeah. I do that. I joke about stuff because if I actually sit with how I feel, it\'s... a lot. Honestly? I feel sad. Like, deeply sad. And I feel guilty about being sad because I have a degree, a job, an apartment — I should be grateful, right? But most days I just feel like I\'m pretending to be a person. Like everyone else got the manual for how to do life and I lost mine.',
          feedback: 'Gently naming a defense mechanism without being confrontational invites deeper honesty.',
          rapportImpact: 2,
          tags: ['addressed-defense-mechanism', 'explored-emotions-deeply'],
          symptomsRevealed: ['depressed mood', 'worthlessness', 'guilt'],
          conditions: {
            requiredTags: ['explored-daily-routine']
          }
        },
        {
          question: 'When you say you don\'t feel like yourself, what does "yourself" usually look like? Who is Mariah when things are going well?',
          quality: 'excellent',
          response: '*small smile* Oh man. Okay, so — Mariah at her best? She\'s the girl who stays up until 2 AM painting, who organizes brunch with her friends and makes the playlist. She\'s confident and creative and actually excited about life. I used to love going to galleries, trying new restaurants... Now I can barely get excited about anything. Even things I know I like just feel... flat. Like watching life through a foggy window.',
          feedback: 'Asking about a baseline of functioning helps the patient feel seen as a whole person.',
          rapportImpact: 2,
          tags: ['explored-baseline-functioning', 'explored-identity'],
          symptomsRevealed: ['diminished interest', 'anhedonia']
        }
      ]
    },

    // =====================================================================
    // TURN 4 — Symptom Exploration: Sleep and energy
    // =====================================================================
    {
      context: 'Transition into more specific symptom exploration. Mariah has hinted at sleep and energy problems. Explore these areas in a way that feels natural rather than like a checklist.',
      options: [
        {
          question: 'When you feel that heaviness and exhaustion, what do you usually do to cope with it?',
          quality: 'good',
          response: 'Cope? *laughs* That\'s generous. I eat. Like, a lot. I order takeout almost every night now — comfort food, you know? Mac and cheese, pizza, ice cream. I\'ve probably gained like fifteen pounds since I moved here. It\'s the only thing that feels good in the moment, even though I feel worse about myself after. And then I sleep. That\'s basically my coping strategy: eat and sleep. Very sophisticated, I know.',
          feedback: 'Asking about coping strategies can uncover important patterns without being directive.',
          rapportImpact: 1,
          tags: ['explored-coping', 'explored-appetite'],
          symptomsRevealed: ['increased appetite', 'weight gain', 'guilt'],
          conditions: {
            minRapport: 2
          }
        },
        {
          question: 'How many hours of sleep are you getting per night?',
          quality: 'fair',
          response: 'Probably like 11 or 12 hours on weeknights? More on weekends. I know that\'s a lot. I just... can\'t make myself get up. The bed is like the only place that feels safe.',
          feedback: 'Closed-ended questions get quick facts but miss the richer story behind them.',
          rapportImpact: 0,
          tags: ['explored-sleep'],
          symptomsRevealed: ['hypersomnia']
        },
        {
          question: 'You described dragging yourself through the day. I\'m curious about your energy levels — do you feel physically tired, mentally tired, or both?',
          quality: 'good',
          response: 'Both. Definitely both. My body feels heavy, like my limbs are made of concrete sometimes. And my brain is just... foggy. Like I\'ll be at work and someone will ask me a question and I just blank. I used to be sharp, you know? I graduated with honors. Now I can barely remember what I had for lunch. And the worst part is I\'m sleeping more than I ever have, so it doesn\'t even make sense. How am I this tired when all I do is sleep?',
          feedback: 'Differentiating types of tiredness helps the patient articulate their experience more precisely.',
          rapportImpact: 1,
          tags: ['explored-energy', 'explored-fatigue'],
          symptomsRevealed: ['fatigue', 'difficulty concentrating', 'hypersomnia']
        },
        {
          question: 'You mentioned hitting snooze a lot and going to bed early. Can you tell me more about your sleep? What does a typical night look like?',
          quality: 'excellent',
          response: 'Oh, sleep is like... my favorite activity now, which is kind of sad. I\'m in bed by like 8 or 9 PM most nights, and I don\'t get up until my last possible alarm, which is like 8:30 AM. So that\'s like eleven, twelve hours? And on weekends, forget it — I can sleep past noon easy. The thing is, I still wake up exhausted. Like I could sleep forever and it still wouldn\'t be enough. I know that\'s not normal. My college roommate used to have to drag me out of bed at parties because I\'d be up till 3 AM. Now I\'m basically a grandma. *laughs weakly*',
          feedback: 'Referencing something the patient said earlier shows active listening and strengthens rapport.',
          rapportImpact: 1,
          tags: ['explored-sleep', 'referenced-earlier-statement'],
          symptomsRevealed: ['hypersomnia', 'fatigue'],
          conditions: {
            requiredTags: ['explored-daily-routine']
          }
        }
      ]
    },

    // =====================================================================
    // TURN 5 — Symptom Exploration: Appetite, interests, mood patterns
    // =====================================================================
    {
      context: 'Continue exploring symptoms. If you haven\'t covered appetite, interests, or mood patterns yet, now is a good time. Stay conversational.',
      options: [
        {
          question: 'Have you noticed any changes in your appetite or eating habits since you\'ve been feeling this way?',
          quality: 'good',
          response: 'Oh yeah, I\'m eating way more. I used to meal prep and cook — I actually loved cooking. Now I can\'t even be bothered. It\'s all delivery apps and snacking. I crave carbs and sugar like crazy, especially at night. I\'ve definitely gained weight, and I hate how I look now, which just makes everything feel worse. It\'s this whole cycle.',
          feedback: 'Targeted questions about specific changes can fill in gaps once rapport is established.',
          rapportImpact: 1,
          tags: ['explored-appetite'],
          symptomsRevealed: ['increased appetite', 'weight gain']
        },
        {
          question: 'You talked about painting and going to galleries and organizing things with friends. Have you been able to do any of those things recently?',
          quality: 'excellent',
          response: 'No. And that\'s the thing that really gets me, because those things used to be like... my soul food, you know? I have a whole easel set up in my apartment that I haven\'t touched since I moved in. My paints are literally still in the box. And my friends from college, they\'ll text the group chat about getting together and I just... don\'t respond. Or I\'ll say "maybe!" and then cancel last minute. I don\'t even have a reason. I just don\'t want to do anything. It\'s like the part of me that wanted things just... shut off.',
          feedback: 'Tying back to specifics the patient shared earlier demonstrates active listening.',
          rapportImpact: 2,
          tags: ['explored-interests', 'explored-anhedonia'],
          symptomsRevealed: ['diminished interest', 'anhedonia', 'social withdrawal'],
          conditions: {
            requiredTags: ['explored-baseline-functioning']
          }
        },
        {
          question: 'Are you noticing any worry or nervousness on top of the low mood?',
          quality: 'fair',
          response: 'I mean, I get anxious about work stuff. Like, I\'m constantly worried they\'re going to figure out I don\'t know what I\'m doing and fire me. But I wouldn\'t say I\'m an anxious person overall. It\'s more like... I just don\'t care enough to be anxious about most things? If that makes sense. The work thing is different because I need this job.',
          feedback: 'Yes-or-no framing limits the response; try "What else have you been noticing?" instead.',
          rapportImpact: 0,
          tags: ['screened-anxiety', 'explored-work-concerns'],
          symptomsRevealed: ['worthlessness']
        },
        {
          question: 'Does your mood stay pretty consistent throughout the day, or do you notice it shifting — like, are mornings different from evenings?',
          quality: 'good',
          response: 'That\'s a good question. Mornings are definitely the worst. Waking up is like... dread. I just lie there thinking about all the things I have to do and how I don\'t want to do any of them. By evening I\'m sometimes a tiny bit better, especially if something at work went okay or if I talk to my mom. But "better" is relative. It\'s like going from a 2 to a 3. Not exactly a party.',
          feedback: 'Asking about patterns across the day invites the patient to notice and describe their own experience.',
          rapportImpact: 1,
          tags: ['explored-mood-patterns', 'explored-diurnal-variation'],
          symptomsRevealed: ['depressed mood', 'mood reactivity'],
          conditions: {
            minRapport: 3
          }
        }
      ]
    },

    // =====================================================================
    // TURN 6 — Symptom Exploration: Concentration, work performance, guilt
    // =====================================================================
    {
      context: 'Explore how Mariah\'s symptoms are affecting her thinking and her sense of self-worth. Her concerns about work and self-doubt are important areas.',
      options: [
        {
          question: 'Have you noticed any difficulty making decisions — even small ones — since you\'ve been feeling this way?',
          quality: 'good',
          response: 'Oh my God, yes. I stood in the grocery store last week for like fifteen minutes trying to decide between two types of cereal and then just... left without buying anything. It sounds so stupid, but everything feels like this impossible choice. At work it\'s worse. I second-guess every email, every deck I make. It\'s exhausting being this indecisive when you never used to be.',
          feedback: 'Specific behavioral questions help the patient illustrate abstract difficulties with concrete examples.',
          rapportImpact: 1,
          tags: ['explored-decision-making'],
          symptomsRevealed: ['difficulty concentrating', 'indecisiveness']
        },
        {
          question: 'You mentioned your brain feeling foggy at work. Can you tell me more about how that\'s been affecting you — your focus, your ability to get things done?',
          quality: 'excellent',
          response: 'It\'s bad. Like, I\'ll sit down to write a marketing brief and I\'ll stare at the blank document for an hour. My boss has noticed — she asked if everything was okay last week and I just said I was adjusting. I used to be able to crank stuff out. I was the girl who wrote her senior thesis in like two weeks. Now I can barely compose an email without re-reading it ten times. I\'ve started making mistakes too, little ones, but it\'s adding up. I feel like I\'m about to get found out as a fraud. Like I somehow tricked them into hiring me and they\'re going to realize I\'m actually an idiot.',
          feedback: 'Following up on something the patient mentioned earlier invites detailed, in-context responses.',
          rapportImpact: 1,
          tags: ['explored-concentration', 'explored-work-performance', 'explored-imposter-syndrome'],
          symptomsRevealed: ['difficulty concentrating', 'worthlessness', 'functional impairment']
        },
        {
          question: 'Do you feel like you\'re performing adequately at work?',
          quality: 'fair',
          response: 'I mean... probably not. I don\'t know. I haven\'t gotten in trouble or anything, but I know I\'m not performing at the level I could be. I feel like I\'m doing the bare minimum and hoping nobody notices.',
          feedback: 'Asking "how has work been going?" feels less evaluative than asking if performance is "adequate."',
          rapportImpact: 0,
          tags: ['explored-work-performance'],
          symptomsRevealed: ['functional impairment']
        },
        {
          question: 'It sounds like you\'re being really hard on yourself. Where do you think that inner critic comes from?',
          quality: 'good',
          response: '*long pause* I don\'t know. I think... part of it is, I was always the one who had it together, you know? The one my family was proud of. First one to go to college, first one to get a "real" job. And now I feel like I\'m failing at the thing I was supposed to be good at. Like, what was the point of all that work if I\'m just going to end up being mediocre? I feel like I\'m letting everyone down, especially my mom. She sacrificed a lot for me.',
          feedback: 'Exploring the origin of self-critical thoughts deepens understanding while showing empathy.',
          rapportImpact: 1,
          tags: ['explored-self-criticism', 'explored-family-expectations'],
          symptomsRevealed: ['worthlessness', 'guilt'],
          conditions: {
            minRapport: 3
          }
        }
      ]
    },

    // =====================================================================
    // TURN 7 — Risk Assessment: Suicidal ideation and safety
    // =====================================================================
    {
      context: 'It is time to assess for risk. Mariah has described feeling very low for a sustained period. You should ask about thoughts of self-harm or not wanting to be alive, directly but sensitively. This is a critical clinical skill.',
      options: [
        {
          question: 'Mariah, I appreciate you sharing all of this with me. Sometimes when people are feeling this low for this long, they can start having thoughts about not wanting to be here anymore, or about death. Has anything like that come up for you?',
          quality: 'excellent',
          response: '*long pause, looks away* I... yeah. I mean, I\'m not going to do anything. I want to be clear about that. But there are times — usually at night, when I\'m lying in bed — where I just think, like... what if I just stopped existing? Not like, actively wanting to hurt myself. More like wishing I could just disappear. Press pause on everything. Sometimes I think about how if I just didn\'t wake up one morning, that would be... okay? I know that sounds bad. I\'ve never said that out loud before.',
          feedback: 'Normalizing the question before asking it helps the patient feel safe enough to be honest.',
          rapportImpact: 2,
          tags: ['assessed-suicidal-ideation', 'normalized-question', 'identified-passive-si'],
          symptomsRevealed: ['passive suicidal ideation', 'thoughts of death']
        },
        {
          question: 'Have you ever thought about suicide?',
          quality: 'fair',
          response: '*tenses up* I mean... no. Not like, suicide suicide. I\'m not suicidal. I just sometimes wish I could stop existing, but that\'s different, right? I\'d never actually do anything. I\'m fine.',
          feedback: 'A brief normalizing statement before a direct safety question helps reduce defensiveness.',
          rapportImpact: -1,
          tags: ['assessed-suicidal-ideation', 'blunt-risk-question'],
          symptomsRevealed: ['passive suicidal ideation']
        },
        {
          question: 'I want to ask you something important, and I want you to know there\'s no wrong answer. Have you had any thoughts of hurting yourself or ending your life?',
          quality: 'good',
          response: '*shifts uncomfortably* Not... ending my life, no. I don\'t think I\'d ever actually do something. But I\'d be lying if I said I haven\'t had those "what\'s the point" kind of thoughts. Like, sometimes I think the world would just keep going without me and it wouldn\'t matter. Does that count?',
          feedback: 'Signaling safety with "there\'s no wrong answer" encourages honest disclosure.',
          rapportImpact: 1,
          tags: ['assessed-suicidal-ideation', 'identified-passive-si'],
          symptomsRevealed: ['passive suicidal ideation', 'hopelessness']
        },
        {
          question: 'When you have those nights where everything feels really heavy, and you\'re lying in bed, what kinds of thoughts tend to go through your mind?',
          quality: 'excellent',
          response: 'A lot of "what\'s wrong with me" and "why can\'t I just be normal." And sometimes... okay, this is hard to say... sometimes I think about just not being here. Like, I\'ll think, "everyone would be fine without me." I don\'t mean like I\'m planning anything, please don\'t freak out. It\'s more like a wish. Like I sometimes just wish I could stop existing for a while. Hit the off switch. I know that\'s not great.',
          feedback: 'Asking about thought content during worst moments lets sensitive topics emerge naturally.',
          rapportImpact: 2,
          tags: ['assessed-suicidal-ideation', 'identified-passive-si', 'indirect-risk-assessment'],
          symptomsRevealed: ['passive suicidal ideation', 'thoughts of death', 'worthlessness'],
          conditions: {
            minRapport: 5
          }
        }
      ]
    },

    // =====================================================================
    // TURN 8 — Functional Impairment: Social, occupational, daily life
    // =====================================================================
    {
      context: 'Assess the extent of Mariah\'s functional impairment across domains: social relationships, work performance, and daily self-care.',
      options: [
        {
          question: 'You mentioned your friends from college. What happened to those relationships since you moved?',
          quality: 'good',
          response: 'I mean, they\'re still there technically. The group chat is still active. But I just... I can\'t engage anymore. They\'re all posting about their lives — promotions, relationships, trips — and I\'m just like, lying in bed eating cereal at 2 PM on a Saturday. I feel like I don\'t belong in their world anymore. Plus, my ex is still in that friend group, and that\'s a whole other thing. I basically isolated myself from everyone who knows me, and I\'m too tired to make new connections here. So it\'s just me and my DoorDash driver at this point. *half-hearted laugh*',
          feedback: 'Focusing on one life domain at a time lets the patient go deeper instead of staying surface-level.',
          rapportImpact: 1,
          tags: ['explored-social-functioning', 'explored-breakup-impact'],
          symptomsRevealed: ['social withdrawal', 'diminished interest']
        },
        {
          question: 'Mariah, you\'ve mentioned changes at work, pulling away from friends, and spending a lot of time in bed. How would you say all of this has affected your life overall — your relationships, your work, just being able to get through the day?',
          quality: 'excellent',
          response: 'Honestly? It\'s affected everything. At work, I\'m barely holding it together. My boss has been patient but I can tell she\'s getting frustrated. Socially, I basically have no life here. My college friends are back home and I barely talk to them anymore because I feel like I have nothing to say. I haven\'t made a single real friend in this city. And like, basic stuff — my apartment is a mess, I haven\'t done laundry in I don\'t even know how long, I shower way less than I should. Which is embarrassing to admit. It\'s like all my life systems are just slowly breaking down.',
          feedback: 'Summarizing what you have heard so far and asking about overall impact invites a comprehensive answer.',
          rapportImpact: 1,
          tags: ['assessed-functional-impairment', 'explored-social-functioning', 'explored-self-care'],
          symptomsRevealed: ['functional impairment', 'social withdrawal', 'self-care decline']
        },
        {
          question: 'Are you still able to meet your basic responsibilities — getting to work on time, paying bills, that kind of thing?',
          quality: 'fair',
          response: 'Barely. I\'ve been late to work more times than I should have been. Bills are on autopay, thankfully, because I would absolutely forget. My apartment looks like a tornado hit it. I\'m functioning, but like, at the absolute bare minimum. I keep thinking one day the whole thing is just going to collapse.',
          feedback: 'Asking "how has your routine changed?" invites more detail than a yes-or-no capacity question.',
          rapportImpact: 0,
          tags: ['assessed-functional-impairment'],
          symptomsRevealed: ['functional impairment']
        },
        {
          question: 'How is the breakup still affecting you? It sounds like that was a significant loss.',
          quality: 'good',
          response: 'It is. We were together three years, all through college. Marcus was my person. He didn\'t want to do long distance when I moved, and I get it, but it crushed me. I still think about him every day. And the worst part is, I don\'t even know if I\'m sad about losing him specifically or if I\'m sad about losing the last piece of my old life that made sense. Everything here feels temporary and hollow. He was the one thing that felt real, you know?',
          feedback: 'Exploring key stressors in depth shows the patient you take their experiences seriously.',
          rapportImpact: 1,
          tags: ['explored-breakup', 'explored-grief'],
          symptomsRevealed: ['depressed mood'],
          conditions: {
            requiredTags: ['explored-stressors']
          }
        }
      ]
    },

    // =====================================================================
    // TURN 9 — History: Prior episodes, family history, medical
    // =====================================================================
    {
      context: 'Gather important historical information: prior episodes of feeling this way, family mental health history, substance use, and medical factors. This will help with differential diagnosis.',
      options: [
        {
          question: 'Is there any history of emotional or mental health struggles in your family?',
          quality: 'good',
          response: 'My mom has never been diagnosed with anything, but looking back, I think she went through something similar after the divorce. She stayed in bed a lot, stopped cooking, gained weight. She\'d probably never call it depression, but... yeah. And my grandma — my mom\'s mom — I\'ve heard stories about her having "bad spells" where she wouldn\'t leave the house for weeks. Nobody talked about it as a mental health thing, though. It was just how she was.',
          feedback: 'Asking about family patterns in everyday language makes the question feel less clinical.',
          rapportImpact: 1,
          tags: ['explored-family-history'],
          symptomsRevealed: ['family history of depression']
        },
        {
          question: 'Mariah, have you ever gone through a period like this before — where you felt this low, this drained, for an extended time?',
          quality: 'excellent',
          response: 'I\'ve had rough patches, like when my parents divorced in high school. I was sad for a while, but it went away after a few months and I never felt like this. This is different. This feels like it\'s inside me, not just reacting to something. Like, even when something good happens — my niece\'s birthday, a compliment from my boss — I feel a tiny bit better for a second and then it\'s like the fog rolls right back in. I\'ve never felt this stuck before.',
          feedback: 'Asking about prior similar periods lets the patient draw their own comparisons to the present.',
          rapportImpact: 1,
          tags: ['explored-prior-episodes', 'explored-psychiatric-history'],
          symptomsRevealed: ['mood reactivity', 'depressed mood']
        },
        {
          question: 'Have you had any recent medical check-ups? Any health issues, medications, or changes to your physical health I should know about?',
          quality: 'good',
          response: 'I had a physical when I started my job, like six months ago. Everything was fine. I\'m not on any medications. The only change is the weight gain and the sleeping, which I\'m guessing is more of a... me problem than a medical one. I keep meaning to go back to the doctor about the tiredness, but I can never make myself actually schedule the appointment.',
          feedback: 'Screening for medical factors is important and can be woven in naturally at this stage.',
          rapportImpact: 0,
          tags: ['screened-medical-history'],
          symptomsRevealed: [],
          conditions: {
            minRapport: 2
          }
        },
        {
          question: 'I want to make sure I\'m getting the full picture. Can I ask — are you using any substances to cope? Alcohol, marijuana, anything like that?',
          quality: 'good',
          response: 'I have wine sometimes. Like, maybe a glass or two on weeknights if I\'m feeling really bad. And I used to smoke weed in college, but I haven\'t in a while. It\'s not like a heavy thing. Honestly I don\'t even have the energy to go out and drink, which is saying something because I used to love a good happy hour. *weak smile* No hard drugs or anything, ever.',
          feedback: 'Framing substance questions as part of getting the full picture reduces any sense of judgment.',
          rapportImpact: 0,
          tags: ['screened-substance-use'],
          symptomsRevealed: []
        }
      ]
    },

    // =====================================================================
    // TURN 10 — Wrap-up: Timeline confirmation, strengths, closing
    // =====================================================================
    {
      context: 'This is the final turn. Confirm your understanding, identify any remaining gaps, and close the interview in a way that validates Mariah and provides hope. Leave her feeling heard.',
      options: [
        {
          question: 'Mariah, I really admire your courage in coming here and being so honest. I want you to know that what you\'re experiencing is real and it\'s treatable. How are you feeling right now, after talking about all of this?',
          quality: 'good',
          response: '*takes a breath* Honestly? Weirdly a little better? Like, just saying all of it out loud makes it feel less like this shapeless monster in my head and more like... actual things that maybe can be dealt with. I was really nervous coming in. I thought you were going to tell me I was being dramatic or something. But you actually listened, so... thank you. I think I needed this more than I realized.',
          feedback: 'Checking in on how the patient feels at the end models emotional attunement.',
          rapportImpact: 2,
          tags: ['validated-client', 'provided-hope', 'checked-in-emotionally'],
          symptomsRevealed: []
        },
        {
          question: 'Okay, I think I have what I need. We\'ll go over the results and I\'ll have a diagnosis for you shortly.',
          quality: 'poor',
          response: 'Oh. Okay. That feels very... clinical. I don\'t know what I was expecting but "I have what I need" feels kind of cold? I just told you a lot of personal stuff. But yeah, sure. I guess that\'s how this works.',
          feedback: 'Abrupt closings can leave patients feeling like a data-collection exercise rather than a person.',
          rapportImpact: -2,
          tags: ['abrupt-closing'],
          symptomsRevealed: []
        },
        {
          question: 'Mariah, thank you for being so open with me today. I know this wasn\'t easy. Before we wrap up, I want to make sure I\'m understanding things correctly — it sounds like over the past three months or so, you\'ve been feeling deeply sad and drained, sleeping much more than usual, eating more, struggling to focus or enjoy things you used to love, and having some dark thoughts at night. Does that sound right? Is there anything important I\'m missing?',
          quality: 'excellent',
          response: '*eyes get a little watery* Yeah. Hearing it all listed out like that is kind of... a lot. But yeah, that\'s pretty much it. I think the thing I\'d add is just how alone I feel. Like, I know I have people who care about me. My mom, my friends. But I feel like I\'m on an island and I can see everyone else on the shore and I just can\'t get to them. I didn\'t realize how much all of this had piled up until I actually said it out loud. Is this... is this like, a real thing? Like, is something actually wrong with me?',
          feedback: 'Summarizing key themes back to the patient confirms accuracy and shows you truly listened.',
          rapportImpact: 2,
          tags: ['summarized-findings', 'confirmed-timeline', 'invited-additions'],
          symptomsRevealed: ['social withdrawal']
        },
        {
          question: 'Before we finish, is there anything else you\'d like to tell me — anything we haven\'t covered that you think is important for me to know?',
          quality: 'good',
          response: 'Hmm. I don\'t think so. I think I said a lot more than I expected to, honestly. *pauses* Actually, one thing — I think part of what makes all of this harder is that I feel like I\'m supposed to be happy. I\'m young, I have opportunities, I\'m not in some terrible situation. So then I feel guilty for feeling bad, which makes me feel worse. It\'s like this loop I can\'t get out of. Anyway. Yeah. I think that\'s everything.',
          feedback: 'An open invitation at the end often surfaces something the patient has been holding back.',
          rapportImpact: 1,
          tags: ['invited-final-disclosure'],
          symptomsRevealed: ['guilt', 'worthlessness']
        }
      ]
    }
  ],

  // =====================================================================
  // DIAGNOSTIC ANSWER KEY
  // =====================================================================

  correctDiagnosis: 'mdd',

  correctCriteria: [
    'mdd-a1',  // Depressed mood
    'mdd-a2',  // Diminished interest/pleasure
    'mdd-a3',  // Weight/appetite change (increased — atypical)
    'mdd-a4',  // Sleep disturbance (hypersomnia — atypical)
    'mdd-a6',  // Fatigue/loss of energy
    'mdd-a7',  // Worthlessness/guilt
    'mdd-a8',  // Concentration difficulty
    'mdd-b'    // Clinically significant distress/impairment
  ],

  criteriaEvidence: {
    'mdd-a1': "Mariah described pervasive sadness and low mood, saying 'everything feels really heavy, like I\'m walking through mud' and later admitting 'I feel sad — like, deeply sad.'",
    'mdd-a2': "Mariah reported losing interest in painting, socializing, and other activities she once loved, saying her paints are 'literally still in the box' and 'the part of me that wanted things just shut off.'",
    'mdd-a3': "Mariah described a significant increase in appetite and comfort-food cravings, noting she has 'probably gained like fifteen pounds' since the move and eats takeout almost every night.",
    'mdd-a4': "Mariah reported sleeping 11-12 hours on weeknights and past noon on weekends, yet still waking up exhausted, saying 'I could sleep forever and it still wouldn\'t be enough.'",
    'mdd-a5': "No evidence of observable psychomotor agitation or retardation was reported or described during the interview.",
    'mdd-a6': "Mariah described profound physical and mental exhaustion, saying her 'limbs are made of concrete' and her brain is 'foggy,' despite sleeping more than she ever has.",
    'mdd-a7': "Mariah expressed feelings of worthlessness and guilt, saying she feels like 'a fraud' at work and that she is 'letting everyone down, especially my mom' who sacrificed a lot for her.",
    'mdd-a8': "Mariah reported significant difficulty concentrating at work, staring at blank documents for an hour, and described standing in a grocery store for fifteen minutes unable to choose a cereal before leaving empty-handed.",
    'mdd-a9': "Mariah described passive wishes to 'stop existing' and 'hit the off switch,' but denied active suicidal ideation or intent. While clinically important to monitor, these passive wishes may not clearly meet the DSM threshold of 'recurrent thoughts of death or recurrent suicidal ideation' — reasonable clinicians could disagree on whether this criterion is fully met.",
    'mdd-b': "Mariah described impairment across all life domains — her boss has noticed declining work performance, she has no social life in her new city, and basic self-care like laundry and showering has deteriorated significantly.",
    'mdd-c': "Mariah's physical exam was six months ago and she takes no medications, making substance or medical causes unlikely. However, a thorough medical workup was not completed during this interview, so this exclusion criterion cannot be definitively confirmed based solely on what was discussed.",
    'mdd-d': "No evidence of schizoaffective disorder, schizophrenia, delusional disorder, or other psychotic features was reported or observed during the interview."
  },

  correctDimensions: {
    deviance: 'moderate',
    dangerous: 'mild',
    distress: 'severe',
    dysfunction: 'moderate',
    duration: 'moderate',
    disturbance: 'mild'
  },

  commonMistakes: {
    adjustment: 'Adjustment disorder is a consideration when there are identifiable stressors, but think about the number and severity of Mariah\'s symptoms. Does her presentation exceed what you would expect for an adjustment reaction? Consider whether she meets the full criteria for a more specific diagnosis.',
    dysthymia: 'Persistent Depressive Disorder (dysthymia) requires symptoms lasting at least two years. How long has Mariah been experiencing her symptoms? Think carefully about the timeline she described.',
    gad: 'While Mariah mentions some worry about work, think about what her primary complaints are. What dominates her day-to-day experience — worry about many different things, or something else? Consider whether the anxiety she describes is her core issue or secondary to another pattern.',
    'social-anxiety': 'Mariah has pulled away from friends and social activities. But think about why. Is she afraid of being judged or evaluated in social settings, or is something else driving the withdrawal? Consider what she said about wanting to connect but not being able to.',
    ptsd: 'PTSD requires exposure to a traumatic event involving actual or threatened death, serious injury, or sexual violence. Think about what Mariah described as her stressors. Do they meet that threshold? Does she describe intrusive memories, flashbacks, or hypervigilance?',
    'acute-stress': 'Acute Stress Disorder requires a specific traumatic event as a trigger. Review what Mariah told you about how her difficulties started. Does her presentation revolve around a single traumatic experience?'
  },

  diagnosticTip: 'Mariah presents with Major Depressive Disorder with atypical features. The atypical specifier is supported by mood reactivity (her mood brightens briefly in response to positive events), hypersomnia (sleeping 11-12+ hours), increased appetite with weight gain, and leaden paralysis (heaviness in limbs). Note that "atypical" is a historical name — these features are actually quite common, especially in younger patients and in those with earlier onset. Atypical depression may also show interpersonal rejection sensitivity, which Mariah hints at in her imposter syndrome and fear of letting people down. Always assess for passive suicidal ideation even when the patient uses humor and minimization, as these defense mechanisms can mask significant distress.'

});
