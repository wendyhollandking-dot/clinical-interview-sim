/* liam.js — Patient data for Liam Chen (Generalized Anxiety Disorder) */

PatientsData.registerPatientData('liam', {

  turns: [

    /* ============================================================
       TURN 1 — Opening: What brings him in today
       ============================================================ */
    {
      context: 'This is your first meeting with Liam Chen, a 31-year-old software engineer. Start by exploring what brought him in today.',
      options: [
        {
          question: 'I\'d like to get a sense of your mental health history. Have you ever been diagnosed with anything before?',
          quality: 'poor',
          response: 'No, never. I\'ve never actually seen anyone for mental health stuff before. My parents aren\'t really the therapy type -- they\'re more "just work harder and push through it." So this is all pretty new for me. I\'m not sure I even have a disorder, honestly. I think I\'m just stressed.',
          feedback: 'Jumping straight to diagnostic history skips rapport-building and can put a new patient on the defensive.',
          rapportImpact: -1,
          tags: ['premature-history'],
          symptomsRevealed: ['no prior treatment']
        },
        {
          question: 'Hi Liam, thanks for coming in. What brings you here today?',
          quality: 'excellent',
          response: 'Thanks. Honestly, I almost cancelled twice on the way over. My fiancee, Mei, she\'s been telling me for months that I need to talk to someone. I guess... I just can\'t stop worrying. About everything. Work, the wedding, my dad\'s health. It\'s like my brain has fifty tabs open all the time and I can\'t close any of them.',
          feedback: 'Open-ended openers let the patient frame the problem in their own words.',
          rapportImpact: 2,
          tags: ['open-start', 'presenting-concern'],
          symptomsRevealed: ['excessive worry', 'multiple worry domains']
        },
        {
          question: 'So Liam, are you feeling on edge right now?',
          quality: 'fair',
          response: 'I mean... a little? I wasn\'t sure what to expect from this. But yeah, I guess I\'m pretty much always at least a little keyed up. My shoulders are already up by my ears -- Mei always points that out. I just thought that was normal for someone in tech with a lot going on.',
          feedback: 'Closed questions narrow the conversation early -- an open-ended approach gives the patient more room.',
          rapportImpact: 0,
          tags: ['closed-start'],
          symptomsRevealed: ['muscle tension', 'chronic anxiety']
        },
        {
          question: 'Liam, I see from your intake form you checked a few boxes. Can you tell me more about what\'s been going on?',
          quality: 'good',
          response: 'Yeah, I wasn\'t sure which boxes to check. I don\'t know if any of them are exactly right, though. It\'s not like I\'m having panic attacks or anything dramatic. It\'s more like... a constant hum of stress? I worry about work deadlines, about whether I\'m a good enough team lead, about my parents. It\'s been a lot lately.',
          feedback: 'Referencing the intake form is practical, though letting the patient start fresh can yield a richer picture.',
          rapportImpact: 1,
          tags: ['intake-reference', 'presenting-concern'],
          symptomsRevealed: ['excessive worry', 'constant anxiety']
        }
      ]
    },

    /* ============================================================
       TURN 2 — Opening: How he's been feeling generally
       ============================================================ */
    {
      context: 'Liam has mentioned worry. Explore how he has been feeling more broadly -- his general state, day-to-day experience.',
      options: [
        {
          question: 'How would you say your mood has been overall these past few months?',
          quality: 'good',
          response: 'My mood? I wouldn\'t say I\'m down or anything. I still enjoy things -- I like coding, I love Mei, I\'m excited about the wedding in theory. But there\'s this constant undercurrent of worry that takes the edge off everything. Like I can\'t fully enjoy anything because part of my brain is always running threat scenarios. It\'s exhausting.',
          feedback: 'Broad mood questions are useful for screening, though they may not capture the full day-to-day picture.',
          rapportImpact: 1,
          tags: ['mood-screen', 'depression-ruled-out'],
          symptomsRevealed: ['persistent worry', 'fatigue from worry', 'intact pleasure']
        },
        {
          question: 'Are you having any thoughts of hurting yourself or ending your life?',
          quality: 'poor',
          response: 'What? No, no, nothing like that. I\'m not -- I mean, I\'m stressed, but I\'m not suicidal. I just worry too much. Is that... is that what you think is going on here?',
          feedback: 'Safety screening matters, but raising it this early without clinical cues can feel jarring and damage rapport.',
          rapportImpact: -2,
          tags: ['premature-safety-screen'],
          symptomsRevealed: ['no suicidal ideation']
        },
        {
          question: 'You mentioned your brain has a lot going on. Can you walk me through what a typical day looks like for you right now?',
          quality: 'excellent',
          response: 'Sure. I wake up -- well, first I lie in bed for an hour because my mind starts going the second I open my eyes. Did I forget to review that pull request? Is Dad taking his medication? Did I respond to the caterer? Then I drag myself up, pound a couple cups of coffee, and head to the office. I\'m running on tension the whole day. By the time I get home I\'m wound so tight that Mei asks if I\'m okay, and I snap at her, which I feel terrible about. Then I can\'t fall asleep because the whole cycle starts again.',
          feedback: 'Asking about a typical day lets the patient paint a naturalistic picture of their experience.',
          rapportImpact: 2,
          tags: ['daily-routine', 'thorough-exploration'],
          symptomsRevealed: ['sleep onset difficulty', 'morning rumination', 'irritability', 'caffeine use', 'tension throughout day']
        },
        {
          question: 'On a scale of 1 to 10, how stressed would you say you\'ve been?',
          quality: 'fair',
          response: 'Probably a 7 or 8 most days. Some days it spikes to a 9 when something goes wrong at work or my mom calls about Dad. I can\'t remember the last time I was below a 5, honestly. Maybe before the promotion? But even then I was worrying about whether I\'d get it.',
          feedback: 'Rating scales give you a number but not much texture -- open-ended questions reveal more.',
          rapportImpact: 0,
          tags: ['rating-scale'],
          symptomsRevealed: ['chronic elevated stress', 'worry pre-dates stressors']
        }
      ]
    },

    /* ============================================================
       TURN 3 — Opening: Work situation and promotion
       ============================================================ */
    {
      context: 'Liam has referenced work stress and a recent promotion. Explore the work domain to understand contributing factors and functional impact.',
      options: [
        {
          question: 'Has anyone at work noticed that you\'ve been having a tough time?',
          quality: 'fair',
          response: 'I don\'t think so. I\'m pretty good at keeping it together externally. Maybe my teammate Priya noticed I\'ve been more tense in code reviews. I got a little snappy with her last week and felt awful about it. But generally, I put on the competent face and save the falling apart for when I get home.',
          feedback: 'Focusing on others\' perceptions can reinforce self-monitoring -- asking about internal experience tends to be richer.',
          rapportImpact: 0,
          tags: ['external-perception'],
          symptomsRevealed: ['irritability', 'masking distress', 'high external functioning']
        },
        {
          question: 'How is the stress affecting your work? Are you able to keep up with your responsibilities?',
          quality: 'good',
          response: 'Honestly, yeah, I\'m still performing well -- my reviews are good. But it takes so much more effort than it should. I\'m putting in 50, 55-hour weeks just to feel like I\'m barely keeping up. My brain gets foggy sometimes from the tension, and I have to reread the same code block three or four times. I used to be sharper than this.',
          feedback: 'Asking about functional impact helps you understand the real-world consequences of what the patient describes.',
          rapportImpact: 1,
          tags: ['work-impact', 'functioning-assessed'],
          symptomsRevealed: ['concentration difficulty', 'cognitive fog', 'overcompensation', 'high-functioning presentation']
        },
        {
          question: 'You mentioned being a team lead. Tell me about what that transition has been like for you.',
          quality: 'excellent',
          response: 'It\'s been... a lot. I got promoted about eight months ago, and on paper it\'s great -- I worked really hard for it. But now I\'m responsible for six other engineers and I constantly second-guess myself. Am I giving the right feedback? Did I assign that project to the right person? I stay late reviewing everyone\'s code because I\'m afraid something will slip through. My manager says I\'m doing fine, but I can\'t shake the feeling that I\'m going to drop the ball in some catastrophic way.',
          feedback: 'Connecting to the patient\'s own words shows active listening and invites a deeper narrative.',
          rapportImpact: 2,
          tags: ['work-explored', 'timeline-established'],
          symptomsRevealed: ['catastrophic thinking', 'difficulty accepting reassurance', 'overworking', 'worry about performance', 'onset approximately 8 months']
        },
        {
          question: 'Do you enjoy your work, or has the promotion made you want to quit?',
          quality: 'fair',
          response: 'I do still like the work itself. Coding is like puzzle-solving, and I love that. The management side is harder, but I don\'t want to quit. I just wish I could do it without this constant knot in my stomach. Some days I sit in my car for ten minutes before going in, just trying to psych myself up. But I always go in.',
          feedback: 'Either/or questions can box the patient in -- most experiences don\'t fit neatly into two choices.',
          rapportImpact: 0,
          tags: ['work-basic'],
          symptomsRevealed: ['anticipatory anxiety', 'no avoidance behavior', 'somatic symptoms at work']
        }
      ]
    },

    /* ============================================================
       TURN 4 — Symptom deep-dive: Nature and scope of worry
       ============================================================ */
    {
      context: 'Now explore the nature of Liam\'s worry in more detail -- how broad it is, how often it happens, and whether he can control it.',
      options: [
        {
          question: 'Do you think the amount you worry is proportionate to the actual problems you\'re dealing with?',
          quality: 'fair',
          response: 'That\'s the thing -- part of me knows it\'s not. Like, rationally I know my team is solid and the wedding will be fine. But another part of my brain is like, "but what if?" And the what-if always wins. Mei says I catastrophize, and she\'s probably right. But knowing that doesn\'t help me stop.',
          feedback: 'This question can feel a bit confrontational and invites intellectualizing rather than emotional exploration.',
          rapportImpact: 0,
          tags: ['worry-proportionality'],
          symptomsRevealed: ['disproportionate worry', 'insight into excessiveness', 'catastrophizing']
        },
        {
          question: 'What happens when you try to stop worrying? Are you able to set it aside?',
          quality: 'excellent',
          response: 'I\'ve tried. Mei got me one of those meditation apps, and I tried it for like two weeks. But I\'d sit there trying to focus on my breath and my brain would just... spiral. I\'d end up more frustrated because now I was worrying and failing at meditation. I\'ve tried logic too -- I tell myself "the data shows your team is performing well, there\'s no evidence anything is wrong." But the worry doesn\'t care about evidence. Ten minutes later I\'m right back in it.',
          feedback: 'Asking about attempts to manage worry reveals both the controllability of the problem and coping strategies.',
          rapportImpact: 1,
          tags: ['worry-controllability', 'gad-criterion-b', 'coping-explored'],
          symptomsRevealed: ['difficulty controlling worry', 'failed coping attempts', 'intellectualization', 'worry resistant to evidence']
        },
        {
          question: 'Is there a particular worry that bothers you the most?',
          quality: 'good',
          response: 'It shifts around, honestly. Some weeks it\'s work that dominates. Then my mom will call about Dad and suddenly that\'s all I can think about. Right now the wedding is creeping up, so that\'s been layered on top of everything else. I guess if I had to pick one, it\'s this feeling that I\'m going to let everyone down -- my team, Mei, my parents. But it\'s not just one thing. It\'s everything.',
          feedback: 'Asking about the "main" worry can be useful, though a broader framing sometimes captures a fuller picture.',
          rapportImpact: 1,
          tags: ['worry-content'],
          symptomsRevealed: ['shifting worry focus', 'fear of letting others down', 'multi-domain worry']
        },
        {
          question: 'You\'ve mentioned worrying about work, your dad, and the wedding. When you think about a typical week, are there days when you\'re not worrying about something?',
          quality: 'excellent',
          response: 'Honestly? No. I can\'t think of a single day in the last... I don\'t know, six, seven months? There\'s always something. If work is quiet, my brain finds something else -- maybe I start worrying that the quiet means layoffs are coming. Or I\'ll worry about whether Mei and I are saving enough. It\'s like a hydra: cut off one worry, two more pop up. Even on our vacation last month, I was checking my work email and worrying about a project deadline.',
          feedback: 'Reflecting back the patient\'s own examples and then asking a targeted question is a strong combination.',
          rapportImpact: 1,
          tags: ['worry-frequency', 'worry-domains', 'gad-criterion-a'],
          symptomsRevealed: ['worry more days than not', 'worry shifts between domains', 'worry duration 6+ months', 'inability to disengage from worry']
        }
      ]
    },

    /* ============================================================
       TURN 5 — Symptom deep-dive: Physical symptoms
       ============================================================ */
    {
      context: 'Assess how Liam\'s experience is showing up physically. Explore somatic complaints like tension, sleep problems, and restlessness.',
      options: [
        {
          question: 'How has your sleep been?',
          quality: 'good',
          response: 'Not great. I can\'t fall asleep -- I lie there and my brain just keeps going. I usually don\'t drop off until midnight or one, even if I go to bed at ten-thirty. Once I\'m asleep I mostly stay asleep, but I wake up feeling like I didn\'t rest. Mei says I toss and turn a lot. I\'ve been drinking more coffee to compensate, which probably isn\'t helping.',
          feedback: 'Targeted questions about sleep are efficient and most patients find them easy to answer.',
          rapportImpact: 1,
          tags: ['sleep-assessed'],
          symptomsRevealed: ['sleep onset insomnia', 'restless sleep', 'non-restorative sleep', 'increased caffeine use']
        },
        {
          question: 'Have you ever had your heart race suddenly or felt like you couldn\'t breathe?',
          quality: 'fair',
          response: 'Not really like a sudden attack or anything. My heart rate is probably a little elevated most of the time -- like a constant low-level rev. But I haven\'t had those episodes where you feel like you\'re dying or having a heart attack. It\'s more of a slow burn than a sudden thing. Does that make sense?',
          feedback: 'This screens for a different pattern of symptoms -- make sure you\'ve explored the patient\'s primary complaints first.',
          rapportImpact: 0,
          tags: ['panic-screened'],
          symptomsRevealed: ['no discrete panic attacks', 'chronic low-level physiological arousal', 'slow-burn anxiety pattern']
        },
        {
          question: 'You mentioned earlier that your shoulders tense up. What other ways does all this show up in your body?',
          quality: 'excellent',
          response: 'Oh man, where do I start? My shoulders and neck are basically rocks -- I\'ve been getting these tension headaches two, three times a week. My dentist actually told me I\'m grinding my teeth at night. She said I might have TMJ because my jaw clicks now. And I get this thing where my stomach just knots up before meetings. I went to my doctor about the headaches and she said it was "stress-related." I guess she was right.',
          feedback: 'Building on the patient\'s earlier words shows active listening and invites a thorough response.',
          rapportImpact: 2,
          tags: ['physical-symptoms', 'somatic-inventory'],
          symptomsRevealed: ['tension headaches', 'jaw clenching', 'TMJ', 'teeth grinding', 'neck and shoulder tension', 'stomach distress', 'medical visit for symptoms']
        },
        {
          question: 'Have you noticed any changes in your appetite or weight recently?',
          quality: 'fair',
          response: 'Not really, actually. I eat pretty normally. If anything, I eat a little less when I\'m really stressed because my stomach is off, but it hasn\'t been a big change. My weight\'s been stable. I\'m still cooking dinner with Mei most nights -- that\'s actually one of the things that helps me decompress a little.',
          feedback: 'This is a reasonable screen, but this turn might be better spent exploring the symptoms the patient has already flagged.',
          rapportImpact: 0,
          tags: ['appetite-screened'],
          symptomsRevealed: ['appetite mostly normal', 'mild stress-related appetite decrease']
        }
      ]
    },

    /* ============================================================
       TURN 6 — Symptom deep-dive: Controllability, restlessness, concentration
       ============================================================ */
    {
      context: 'Continue exploring Liam\'s experience: feeling on edge, trouble concentrating, irritability, and restlessness.',
      options: [
        {
          question: 'You mentioned snapping at your fiancee. Has that kind of short fuse been showing up a lot?',
          quality: 'good',
          response: 'Yeah, and I hate it. I\'m not an angry person -- ask anyone who knows me. But lately I have this really short fuse. Little things set me off: Mei asking me the same question twice, a junior dev making a mistake that I would have caught, traffic. I blow up and then feel guilty about it for hours. Last week I raised my voice at Mei about something stupid and she got really quiet. That scared me more than anything, honestly.',
          feedback: 'Following up on something the patient already shared shows you are tracking what matters to them.',
          rapportImpact: 1,
          tags: ['irritability-explored', 'gad-criterion-c4', 'relationship-impact'],
          symptomsRevealed: ['irritability', 'short fuse', 'low frustration tolerance', 'guilt about irritability', 'impact on fiancee']
        },
        {
          question: 'You described being "wound tight." Can you tell me more about that feeling? What\'s it like moving through your day that way?',
          quality: 'excellent',
          response: 'It\'s like... imagine you\'re waiting for important test results, that on-edge feeling? I feel that all day. Every day. I can\'t sit still in meetings -- I\'m bouncing my leg, clicking my pen. At home I pace around the kitchen while Mei is trying to watch TV. I feel like I\'m bracing for something bad to happen but it never actually comes, and somehow that makes it worse because I can\'t point to the thing and deal with it. It\'s just this constant state of readiness for a disaster that hasn\'t arrived.',
          feedback: 'Using the patient\'s own language in your question invites them to elaborate on their subjective experience.',
          rapportImpact: 2,
          tags: ['restlessness-explored', 'gad-criterion-c1'],
          symptomsRevealed: ['restlessness', 'keyed up', 'on edge', 'psychomotor agitation', 'pacing', 'anticipatory anxiety without specific threat']
        },
        {
          question: 'Would you describe yourself as a perfectionist?',
          quality: 'fair',
          response: 'I mean, yeah, probably. I\'ve always been someone who holds themselves to a high standard. Is that a bad thing? In my field, attention to detail matters. But I guess... maybe it\'s gone too far lately. I spend an hour perfecting an email that should take five minutes. I review my team\'s code twice because I don\'t trust my first pass. So yeah, maybe perfectionism is part of it.',
          feedback: 'This touches on personality style but is a bit tangential -- staying closer to the presenting complaints is more efficient.',
          rapportImpact: 0,
          tags: ['perfectionism-explored'],
          symptomsRevealed: ['perfectionistic tendencies', 'excessive checking', 'overinvestment in tasks']
        },
        {
          question: 'Has all of this affected your ability to focus or think clearly?',
          quality: 'good',
          response: 'Yeah, definitely. At work, I used to be able to get into this flow state where I could code for hours. Now I\'m lucky if I get thirty minutes of deep focus before some worry intrudes. I find myself rereading Slack messages five times to make sure I didn\'t miss something important. And with wedding planning, I just zone out when Mei is talking about centerpieces because my brain is stuck on a work problem. She\'s noticed and she\'s not thrilled about it.',
          feedback: 'Direct questions about concentration are clear and easy for patients to answer with concrete examples.',
          rapportImpact: 1,
          tags: ['concentration-assessed', 'gad-criterion-c3'],
          symptomsRevealed: ['concentration difficulty', 'reduced flow state', 'worry intrudes on tasks', 'relationship impact from inattention']
        }
      ]
    },

    /* ============================================================
       TURN 7 — Differential diagnosis: Panic attacks, avoidance, depression
       ============================================================ */
    {
      context: 'It is time to ask questions that help you understand the specific pattern of Liam\'s experience -- what it is and what it isn\'t.',
      options: [
        {
          question: 'Are there specific situations you find yourself avoiding because of how you\'ve been feeling? Like social events, or meetings, or particular places?',
          quality: 'excellent',
          response: 'No, I don\'t really avoid things. That\'s what\'s frustrating -- I still do everything. I go to work, I go to Mei\'s family dinners, I go to team happy hours. I just feel on edge the entire time I\'m there. It\'s not like there\'s a specific thing I\'m scared of that I could just stop doing. I kind of wish there were, because then at least I\'d know what to fix. Instead, it\'s everything, all the time.',
          feedback: 'Asking about avoidance helps you understand whether the distress is tied to specific situations or is more pervasive.',
          rapportImpact: 1,
          tags: ['avoidance-ruled-out', 'differential-diagnosis'],
          symptomsRevealed: ['no behavioral avoidance', 'pervasive anxiety across situations', 'anxiety not situation-specific']
        },
        {
          question: 'Sometimes when people are under a lot of stress, they start to feel hopeless or lose interest in things they used to enjoy. Has anything like that been happening?',
          quality: 'good',
          response: 'I don\'t think so, not really. I still love coding, still look forward to date nights with Mei, still enjoy watching basketball. I wouldn\'t say I\'m hopeless -- I\'m more like perpetually on alert. Sometimes I feel worn out from all the worrying, and I can be a little flat after a really bad day. But it\'s not like the joy is gone. It\'s more like the joy has to compete with this background noise.',
          feedback: 'Normalizing the question ("sometimes when people...") makes it easier for patients to respond honestly.',
          rapportImpact: 1,
          tags: ['depression-screened', 'differential-diagnosis'],
          symptomsRevealed: ['no anhedonia', 'no hopelessness', 'fatigue from worry', 'intact interest in activities']
        },
        {
          question: 'Do you ever feel like you need to do certain things in a specific way or repeat behaviors to feel calmer?',
          quality: 'good',
          response: 'Hmm, not in a ritualistic way, no. I mean, I double-check my work a lot, but that feels more like perfectionism than compulsion. I don\'t have to flick the lights a certain number of times or anything. I did go through a phase of checking our door locks three times before bed, but Mei pointed it out and I was able to stop. It\'s not like the checking is what drives the worry.',
          feedback: 'Screening for repetitive behaviors helps clarify the pattern and rules out other possibilities.',
          rapportImpact: 0,
          tags: ['ocd-screened', 'differential-diagnosis'],
          symptomsRevealed: ['no compulsive rituals', 'checking behavior mild and controllable', 'anxiety independent of specific behaviors']
        },
        {
          question: 'I want to make sure I understand your experience clearly. Have you ever had sudden, intense episodes of fear that come on out of nowhere -- like a wave of panic with physical symptoms that peaks and then subsides?',
          quality: 'excellent',
          response: 'No, it\'s not like that. I don\'t get sudden attacks. It\'s more like the tension is just... always there. Some days it\'s louder, some days it\'s quieter, but it doesn\'t come in waves. My cousin has panic attacks and she describes it like a lightning bolt -- heart pounding, can\'t breathe, thinks she\'s dying. Mine isn\'t like that. Mine is more like a constant low hum. Like background noise that I can never fully tune out.',
          feedback: 'Describing a specific pattern and asking the patient to compare helps distinguish between different experiences.',
          rapportImpact: 1,
          tags: ['panic-ruled-out', 'differential-diagnosis'],
          symptomsRevealed: ['no panic attacks', 'constant background anxiety', 'no discrete fear episodes', 'anxiety does not peak and subside']
        }
      ]
    },

    /* ============================================================
       TURN 8 — Functional impact and relationship effects
       ============================================================ */
    {
      context: 'Assess the broader functional impact on Liam\'s relationships, daily life, and overall well-being.',
      options: [
        {
          question: 'Outside of work and your relationship, how is everything affecting other parts of your life?',
          quality: 'good',
          response: 'I\'ve pulled back from some things without really meaning to. I used to play in a recreational basketball league on Wednesdays, but I kept canceling because I felt like I should be working or planning the wedding. I haven\'t called my college friends in months. I told myself I\'m too busy, but honestly I think I\'m too drained. All my energy goes to keeping the plates spinning at work and home, and there\'s nothing left. My world has gotten smaller, and I didn\'t even notice it happening.',
          feedback: 'Broadening the scope beyond the main topics helps you see the full range of impact.',
          rapportImpact: 1,
          tags: ['broader-impact', 'social-withdrawal'],
          symptomsRevealed: ['social withdrawal from depletion', 'reduced recreational activities', 'narrowing of activities', 'energy depleted by worry']
        },
        {
          question: 'Do you feel like you\'re functioning at the level you want to be?',
          quality: 'fair',
          response: 'No. Not even close. I used to be the guy who had it all together -- organized, calm under pressure, efficient. Now I\'m running at like 60 percent and burning twice the fuel. I know something\'s wrong. That\'s why I\'m here, even though every part of my upbringing tells me I should just handle it myself.',
          feedback: 'This is somewhat leading -- a more open-ended question about daily life would invite a richer response.',
          rapportImpact: 0,
          tags: ['self-assessment'],
          symptomsRevealed: ['subjective sense of impairment', 'reduced efficiency', 'conflict about seeking help']
        },
        {
          question: 'You\'ve mentioned Mei a few times and it sounds like she\'s been concerned. How has all of this been affecting your relationship?',
          quality: 'excellent',
          response: 'That\'s honestly what finally got me here. Mei is incredibly patient, but even she has a limit. She told me a few weeks ago that she feels like she\'s walking on eggshells around me, and that really hit hard. We used to be the couple that talked about everything, and now she says I\'m either distracted or wound up. She asked me if I was having second thoughts about the wedding, which -- God, no. I just can\'t stop the worry machine long enough to actually be present with her. She said if I didn\'t talk to someone, she was going to be really worried about our future. That was the push I needed.',
          feedback: 'Reflecting back what the patient has shared and inviting elaboration builds trust and yields detailed information.',
          rapportImpact: 2,
          tags: ['relationship-impact-deep', 'functional-impairment', 'gad-criterion-d'],
          symptomsRevealed: ['relationship strain', 'emotional unavailability', 'partner expressing concern', 'impaired presence in relationship', 'treatment motivation from partner']
        },
        {
          question: 'How do you think all of this stress is affecting your physical health overall?',
          quality: 'good',
          response: 'I mean, the headaches, the jaw thing, the sleep -- it\'s all connected, right? My doctor told me my blood pressure was borderline high at my last physical, and I\'m only 31. I\'ve also lost some weight without trying because sometimes my stomach is too knotted up to eat a full meal. Plus the four or five cups of coffee a day probably aren\'t great. I feel like my body is keeping score of all this stress, and it\'s starting to show.',
          feedback: 'Linking psychological and physical experience helps patients see the connection between the two.',
          rapportImpact: 1,
          tags: ['health-impact'],
          symptomsRevealed: ['borderline high blood pressure', 'some weight loss', 'excessive caffeine consumption', 'somatic consequences of chronic stress']
        }
      ]
    },

    /* ============================================================
       TURN 9 — History, family, and cultural context
       ============================================================ */
    {
      context: 'Gather information about Liam\'s personal history, family background, and cultural context.',
      options: [
        {
          question: 'Have you always been a worrier, or is this something new?',
          quality: 'good',
          response: 'Both, kind of? I\'ve always been the responsible, cautious one. In school I\'d study way more than I needed to because I was terrified of getting a B. I\'d have stomachaches before exams. My sister calls me the "family worrier." But it was manageable before. What\'s happening now is different -- it\'s like the volume got turned way up. The promotion, the wedding, Dad\'s stroke... it\'s like the old worry engine got overloaded with fuel and now I can\'t turn it off.',
          feedback: 'Asking about developmental trajectory helps you understand whether this is a new problem or a longstanding pattern.',
          rapportImpact: 1,
          tags: ['developmental-history', 'timeline-clarified'],
          symptomsRevealed: ['lifelong anxious temperament', 'trait worry from childhood', 'recent acute worsening', 'stressor accumulation']
        },
        {
          question: 'You mentioned your parents have a particular view on therapy. Can you tell me more about your family and how you grew up?',
          quality: 'excellent',
          response: 'Yeah. My parents immigrated from Taiwan before I was born. They worked incredibly hard -- my dad ran a restaurant, my mom did bookkeeping. The message was always: work hard, don\'t complain, take care of the family. I\'m the oldest son, so there\'s this expectation that I hold everything together. When Dad had his stroke last year, I was the one coordinating doctors, handling insurance, translating for my mom. My younger sister helps, but everyone looks to me. Asking for help -- especially this kind of help -- feels like admitting I can\'t handle it. My mom would probably say "why do you need a stranger to talk to? You have family."',
          feedback: 'Culturally sensitive questions about family open up context that shapes how the patient experiences and copes with distress.',
          rapportImpact: 2,
          tags: ['cultural-context', 'family-history', 'eldest-son-role'],
          symptomsRevealed: ['cultural pressure as eldest son', 'caregiving burden', 'father\'s stroke', 'mental health stigma in family', 'difficulty asking for help']
        },
        {
          question: 'Do you drink alcohol or use any substances to take the edge off?',
          quality: 'fair',
          response: 'I have a beer or two on weekends, nothing crazy. I don\'t use any drugs. I know some people in tech use stuff to take the edge off, but that\'s not my thing. I guess caffeine is my vice -- I\'m at like four or five cups of coffee a day now. I know that\'s a lot. I tried CBD gummies for a while because someone at work recommended them, but I didn\'t notice a difference so I stopped.',
          feedback: 'Substance screening is important but weaving it into the conversation naturally tends to feel less like a checklist.',
          rapportImpact: 0,
          tags: ['substance-screened'],
          symptomsRevealed: ['minimal alcohol use', 'no drug use', 'high caffeine intake confirmed', 'substance-induced anxiety unlikely']
        },
        {
          question: 'Does anyone else in your family tend to be a worrier, or have similar struggles?',
          quality: 'good',
          response: 'We don\'t really talk about that stuff, so I\'m guessing a little here. But my mom -- she\'s a worrier too. She calls me three times a day to make sure I\'m eating, to make sure I\'m not working too late. I always thought that was just how she is, but maybe there\'s more to it. My uncle on my dad\'s side had some issues -- I think he drank a lot, and there was a period where he didn\'t leave his house for months. Nobody really talked about it. Mental health wasn\'t something our family acknowledged.',
          feedback: 'Asking about family patterns in everyday language makes the question feel natural and less clinical.',
          rapportImpact: 1,
          tags: ['family-psych-history'],
          symptomsRevealed: ['possible familial anxiety', 'mother shows anxiety traits', 'uncle with possible mental health history', 'family silence around mental health']
        }
      ]
    },

    /* ============================================================
       TURN 10 — Timeline confirmation, coping, and closing
       ============================================================ */
    {
      context: 'Wrap up the interview by confirming the timeline, exploring remaining coping strategies, and giving Liam space for anything you might have missed.',
      options: [
        {
          question: 'Looking back over everything we\'ve talked about, it sounds like the last eight months or so have been particularly hard. Would you say that\'s when things really shifted?',
          quality: 'good',
          response: 'Yeah, eight months is about right. The promotion was the first domino. Then Dad\'s stroke happened two months later, and the wedding planning ramped up around the same time. Each one by itself would have been manageable, maybe. But all of them together... it\'s like I hit some threshold and my brain just couldn\'t handle it anymore. The worry stopped being productive and started being constant. Before the promotion, I worried, sure, but I could set it down. Now I can\'t.',
          feedback: 'Summarizing what you\'ve heard and checking your understanding helps the patient feel heard.',
          rapportImpact: 1,
          tags: ['timeline-confirmed', 'duration-confirmed'],
          symptomsRevealed: ['duration confirmed 8 months', 'identifiable stressor cascade', 'shift from controllable to uncontrollable worry', 'exceeds 6-month GAD threshold']
        },
        {
          question: 'Have you considered trying medication for your stress?',
          quality: 'poor',
          response: 'I... hadn\'t really thought about that. Is that what you think I need? I was kind of hoping there was something I could do on my own first. My parents would definitely not be on board with medication. I\'m open to it if you really think it\'s necessary, but can we maybe explore other options too? I\'m an engineer -- I like to understand the whole system before making changes to it.',
          feedback: 'Treatment recommendations during an initial interview are premature and shift the focus away from understanding the patient.',
          rapportImpact: -1,
          tags: ['premature-treatment'],
          symptomsRevealed: ['openness to help with reservations', 'parental resistance to medication', 'preference for self-directed coping']
        },
        {
          question: 'What are you hoping to get out of coming here? What would "better" look like for you?',
          quality: 'good',
          response: 'I don\'t think I\'m ever going to be a totally chill person -- that\'s just not who I am. But I want to be able to come home from work and actually be present with Mei. I want to fall asleep without rehearsing tomorrow\'s meetings. I want to stop snapping at the people I care about. I don\'t need the worry to be zero. I just need it to be manageable again. And honestly, I want to feel like I made this decision for myself, not just because Mei pushed me. I want to be proactive about this.',
          feedback: 'Asking about goals in the patient\'s own terms gives you a clear picture of what matters most to them.',
          rapportImpact: 1,
          tags: ['treatment-goals', 'closing'],
          symptomsRevealed: ['realistic treatment expectations', 'desire for functional improvement', 'values autonomy in health decisions']
        },
        {
          question: 'Liam, I really appreciate you sharing all of this with me. Before we start wrapping up, is there anything else you think is important for me to understand about what you\'ve been going through?',
          quality: 'excellent',
          response: 'I think... the thing I want you to understand is that I know this isn\'t normal. I know people don\'t lie awake every night running disaster scenarios. I know it\'s not normal to clench your jaw so hard it clicks. I\'ve been telling myself it\'s "just stress" for months, but it\'s more than that. I\'m tired of white-knuckling through every day. I don\'t want to be the guy who has it all on paper but is falling apart inside. I want to actually enjoy the life I\'ve built, not just survive it. If there\'s something that can help, I\'m willing to try.',
          feedback: 'An open closing question honors the patient\'s autonomy and often surfaces what matters most to them.',
          rapportImpact: 2,
          tags: ['open-closing', 'treatment-readiness'],
          symptomsRevealed: ['insight into abnormality of symptoms', 'motivation for change', 'emotional openness']
        }
      ]
    }
  ],

  /* ============================================================
     SCORING AND DIAGNOSTIC DATA
     ============================================================ */

  correctDiagnosis: 'gad',

  correctCriteria: [
    'gad-a',   // Excessive anxiety and worry, more days than not, 6+ months, multiple domains
    'gad-b',   // Difficulty controlling the worry
    'gad-c1',  // Restlessness / feeling on edge
    'gad-c3',  // Difficulty concentrating
    'gad-c4',  // Irritability
    'gad-c5',  // Muscle tension
    'gad-c6',  // Sleep disturbance
    'gad-d'    // Clinically significant distress or impairment
  ],

  criteriaEvidence: {
    'gad-a': "Liam described worrying constantly across multiple unrelated domains — work performance, wedding planning, his father's health, and finances — and confirmed he cannot think of a single day in the past six or seven months without worry, comparing it to 'a hydra: cut off one worry, two more pop up.'",
    'gad-b': "Liam said he cannot control the worry despite trying meditation and logical self-talk, describing it as a 'spiral' where the worry 'doesn't care about evidence' and returns within ten minutes of any attempt to reason it away.",
    'gad-c1': "Liam described feeling 'wound tight' and 'bracing for something bad' all day every day, reporting that he bounces his leg in meetings, clicks his pen, and paces around the kitchen at home.",
    'gad-c2': "While Liam mentioned feeling 'exhausted' and 'drained' from the constant worry and described running at '60 percent and burning twice the fuel,' this fatigue appeared secondary to poor sleep and chronic tension rather than a primary, standalone complaint of being easily fatigued.",
    'gad-c3': "Liam reported losing the ability to enter a flow state at work, saying he rereads code blocks three or four times and gets only thirty minutes of deep focus before a worry intrudes, and zones out when Mei talks about wedding planning.",
    'gad-c4': "Liam described a 'really short fuse' that is uncharacteristic for him, snapping at his fiancee Mei over small things and raising his voice at her, as well as getting snappy with his teammate Priya during code reviews.",
    'gad-c5': "Liam reported his shoulders are 'basically rocks,' tension headaches two to three times a week, teeth grinding at night confirmed by his dentist, jaw clicking from possible TMJ, and stomach knots before meetings.",
    'gad-c6': "Liam described lying awake with racing thoughts until midnight or 1 AM despite going to bed at 10:30, saying 'my brain just keeps going,' with his fiancee confirming he tosses and turns throughout the night.",
    'gad-d': "Liam's worry has significantly strained his relationship with Mei, who said she feels like she is 'walking on eggshells,' and he has withdrawn from his basketball league and friendships, describing his world as having 'gotten smaller' without him noticing.",
    'gad-e': "Liam's minimal alcohol and no drug use make substance-induced anxiety unlikely, but his high caffeine intake (4-5 cups daily) is a complicating factor. While the anxiety pattern predates the increased coffee, a definitive substance rule-out requires more thorough assessment than this interview provided.",
    'gad-f': "Liam's presentation does not appear better explained by panic disorder, social anxiety, or depression based on the interview. However, fully establishing this exclusion criterion requires a comprehensive differential diagnosis that goes beyond what a single intake interview can confirm."
  },

  correctDimensions: {
    deviance: 'mild',
    dangerous: 'none',
    distress: 'moderate',
    dysfunction: 'moderate',
    duration: 'moderate',
    disturbance: 'mild'
  },

  commonMistakes: {
    'panic': 'Think about how Liam describes his anxiety. Does it come in sudden, discrete surges that peak within minutes, or is it more of a constant state? Panic disorder requires recurrent, unexpected episodes with abrupt onset. Consider what Liam said about his experience being a "slow burn" versus a sudden wave.',
    'social-anxiety': 'Liam worries about work performance, but does he avoid social situations? Is his anxiety limited to being observed or evaluated by others? Think about what he said about attending meetings, family dinners, and social events. Where does his anxiety show up?',
    'mdd': 'Consider Liam\'s relationship to pleasure and interest. Does he still enjoy things? What did he say about coding, date nights, and his hobbies? Think about whether his dominant experience is low mood and loss of interest, or something else.',
    'adjustment': 'Liam can point to specific stressors, but think about the duration and scope of his worry. How long has this been going on? Does his worry stay connected to those specific stressors, or does it spread across many domains? Adjustment disorder also cannot be diagnosed when criteria for a more specific disorder are met.',
    'acute-stress': 'Acute Stress Disorder requires exposure to a traumatic event involving actual or threatened death, serious injury, or sexual violence. Think about Liam\'s stressors. Do they meet that threshold? Does his presentation revolve around re-experiencing a single traumatic event?',
    'dysthymia': 'Persistent Depressive Disorder requires a chronically depressed mood lasting at least two years. Consider what Liam\'s primary complaint is and how long the current pattern has lasted. Is low mood his core experience, or is something else more prominent?'
  },

  diagnosticTip: 'Liam\'s presentation is a classic high-functioning GAD case. The key diagnostic features are: (1) excessive worry across multiple unrelated domains, (2) worry occurring more days than not for over 6 months, (3) difficulty controlling the worry despite insight and cognitive attempts, and (4) multiple associated somatic and cognitive symptoms. Students often confuse GAD with "normal stress" because the patient is still functioning. Remember that GAD does not require functional collapse -- the distress and effort required to maintain functioning are themselves clinically significant. Also note that Liam\'s intellectualizing style ("I know logically there\'s nothing wrong") is common in GAD and should not be mistaken for the worry being under control.'

});
