/* dsm-criteria.js — DSM criteria sets per diagnosis */

const DSMCriteriaData = {
  _criteria: {
    mdd: [
      { id: 'mdd-a1', label: 'Depressed mood', description: 'Depressed mood most of the day, nearly every day, as indicated by subjective report or observation' },
      { id: 'mdd-a2', label: 'Diminished interest/pleasure', description: 'Markedly diminished interest or pleasure in all, or almost all, activities most of the day, nearly every day' },
      { id: 'mdd-a3', label: 'Weight/appetite change', description: 'Significant weight loss/gain or decrease/increase in appetite nearly every day' },
      { id: 'mdd-a4', label: 'Sleep disturbance', description: 'Insomnia or hypersomnia nearly every day' },
      { id: 'mdd-a5', label: 'Psychomotor changes', description: 'Psychomotor agitation or retardation nearly every day, observable by others' },
      { id: 'mdd-a6', label: 'Fatigue/loss of energy', description: 'Fatigue or loss of energy nearly every day' },
      { id: 'mdd-a7', label: 'Worthlessness/guilt', description: 'Feelings of worthlessness or excessive/inappropriate guilt nearly every day' },
      { id: 'mdd-a8', label: 'Concentration difficulty', description: 'Diminished ability to think or concentrate, or indecisiveness, nearly every day' },
      { id: 'mdd-a9', label: 'Suicidal ideation', description: 'Recurrent thoughts of death, recurrent suicidal ideation, or a suicide attempt' },
      { id: 'mdd-b', label: 'Clinically significant distress/impairment', description: 'Symptoms cause clinically significant distress or impairment in social, occupational, or other important areas of functioning' },
      { id: 'mdd-c', label: 'Not attributable to substances/medical', description: 'The episode is not attributable to the physiological effects of a substance or another medical condition' },
      { id: 'mdd-d', label: 'Not better explained by other disorders', description: 'The occurrence is not better explained by schizoaffective disorder, schizophrenia, or other psychotic disorders' }
    ],
    gad: [
      { id: 'gad-a', label: 'Excessive anxiety and worry', description: 'Excessive anxiety and worry occurring more days than not for at least 6 months, about a number of events or activities' },
      { id: 'gad-b', label: 'Difficulty controlling worry', description: 'The individual finds it difficult to control the worry' },
      { id: 'gad-c1', label: 'Restlessness', description: 'Restlessness or feeling keyed up or on edge' },
      { id: 'gad-c2', label: 'Easily fatigued', description: 'Being easily fatigued' },
      { id: 'gad-c3', label: 'Concentration difficulty', description: 'Difficulty concentrating or mind going blank' },
      { id: 'gad-c4', label: 'Irritability', description: 'Irritability' },
      { id: 'gad-c5', label: 'Muscle tension', description: 'Muscle tension' },
      { id: 'gad-c6', label: 'Sleep disturbance', description: 'Sleep disturbance (difficulty falling or staying asleep, or restless, unsatisfying sleep)' },
      { id: 'gad-d', label: 'Clinically significant distress/impairment', description: 'The anxiety, worry, or physical symptoms cause clinically significant distress or impairment in functioning' },
      { id: 'gad-e', label: 'Not attributable to substances/medical', description: 'The disturbance is not attributable to the physiological effects of a substance or another medical condition' },
      { id: 'gad-f', label: 'Not better explained by other disorders', description: 'The disturbance is not better explained by another mental disorder' }
    ],
    panic: [
      { id: 'panic-a', label: 'Recurrent unexpected panic attacks', description: 'Recurrent unexpected panic attacks—an abrupt surge of intense fear or discomfort reaching a peak within minutes' },
      { id: 'panic-a1', label: 'Palpitations/racing heart', description: 'Palpitations, pounding heart, or accelerated heart rate' },
      { id: 'panic-a2', label: 'Sweating', description: 'Sweating' },
      { id: 'panic-a3', label: 'Trembling/shaking', description: 'Trembling or shaking' },
      { id: 'panic-a4', label: 'Shortness of breath', description: 'Sensations of shortness of breath or smothering' },
      { id: 'panic-a5', label: 'Choking feelings', description: 'Feelings of choking' },
      { id: 'panic-a6', label: 'Chest pain/discomfort', description: 'Chest pain or discomfort' },
      { id: 'panic-a7', label: 'Nausea/abdominal distress', description: 'Nausea or abdominal distress' },
      { id: 'panic-a8', label: 'Dizziness/lightheadedness', description: 'Feeling dizzy, unsteady, light-headed, or faint' },
      { id: 'panic-a9', label: 'Chills or hot flashes', description: 'Chills or hot flushes' },
      { id: 'panic-a10', label: 'Numbness/tingling', description: 'Paresthesias (numbness or tingling sensations)' },
      { id: 'panic-a11', label: 'Derealization/depersonalization', description: 'Derealization or depersonalization (feeling detached from oneself)' },
      { id: 'panic-a12', label: 'Fear of losing control', description: 'Fear of losing control or "going crazy"' },
      { id: 'panic-a13', label: 'Fear of dying', description: 'Fear of dying' },
      { id: 'panic-b', label: 'Persistent concern or behavioral change', description: 'At least one attack followed by 1+ month of persistent concern about additional attacks or maladaptive behavioral change' },
      { id: 'panic-c', label: 'Not attributable to substances/medical', description: 'The disturbance is not attributable to the physiological effects of a substance or another medical condition' },
      { id: 'panic-d', label: 'Not better explained by other disorders', description: 'The disturbance is not better explained by another mental disorder' }
    ],
    ptsd: [
      { id: 'ptsd-a', label: 'Traumatic event exposure', description: 'Exposure to actual or threatened death, serious injury, or sexual violence (direct, witnessed, learned about, or repeated exposure to details)' },
      { id: 'ptsd-b1', label: 'Intrusive memories', description: 'Recurrent, involuntary, and intrusive distressing memories of the traumatic event' },
      { id: 'ptsd-b2', label: 'Distressing dreams', description: 'Recurrent distressing dreams related to the event' },
      { id: 'ptsd-b3', label: 'Flashbacks/dissociative reactions', description: 'Dissociative reactions (flashbacks) in which the individual feels or acts as if the event were recurring' },
      { id: 'ptsd-b4', label: 'Psychological distress at cues', description: 'Intense or prolonged psychological distress at exposure to cues resembling the event' },
      { id: 'ptsd-b5', label: 'Physiological reactions to cues', description: 'Marked physiological reactions to reminders of the event' },
      { id: 'ptsd-c1', label: 'Avoidance of memories/thoughts', description: 'Avoidance of distressing memories, thoughts, or feelings about or closely associated with the event' },
      { id: 'ptsd-c2', label: 'Avoidance of external reminders', description: 'Avoidance of external reminders (people, places, conversations, activities) that arouse distressing memories' },
      { id: 'ptsd-d1', label: 'Inability to remember aspects', description: 'Inability to remember an important aspect of the traumatic event (dissociative amnesia)' },
      { id: 'ptsd-d2', label: 'Negative beliefs about self/world', description: 'Persistent and exaggerated negative beliefs or expectations about oneself, others, or the world' },
      { id: 'ptsd-d3', label: 'Distorted blame', description: 'Persistent, distorted cognitions about the cause or consequences of the event, leading to self-blame or blame of others' },
      { id: 'ptsd-d4', label: 'Persistent negative emotional state', description: 'Persistent negative emotional state (fear, horror, anger, guilt, shame)' },
      { id: 'ptsd-d5', label: 'Diminished interest in activities', description: 'Markedly diminished interest or participation in significant activities' },
      { id: 'ptsd-d6', label: 'Feeling detached from others', description: 'Feelings of detachment or estrangement from others' },
      { id: 'ptsd-d7', label: 'Inability to experience positive emotions', description: 'Persistent inability to experience positive emotions' },
      { id: 'ptsd-e1', label: 'Irritable/aggressive behavior', description: 'Irritable behavior and angry outbursts with little or no provocation' },
      { id: 'ptsd-e2', label: 'Reckless/self-destructive behavior', description: 'Reckless or self-destructive behavior' },
      { id: 'ptsd-e3', label: 'Hypervigilance', description: 'Hypervigilance' },
      { id: 'ptsd-e4', label: 'Exaggerated startle response', description: 'Exaggerated startle response' },
      { id: 'ptsd-e5', label: 'Concentration problems', description: 'Problems with concentration' },
      { id: 'ptsd-e6', label: 'Sleep disturbance', description: 'Sleep disturbance' },
      { id: 'ptsd-f', label: 'Duration more than 1 month', description: 'Duration of the disturbance is more than 1 month' },
      { id: 'ptsd-g', label: 'Clinically significant distress/impairment', description: 'The disturbance causes clinically significant distress or impairment in functioning' },
      { id: 'ptsd-h', label: 'Not attributable to substances/medical', description: 'The disturbance is not attributable to the physiological effects of a substance or another medical condition' }
    ],
    bipolar: [
      { id: 'bp-a', label: 'Manic episode', description: 'A distinct period of abnormally elevated, expansive, or irritable mood and increased activity or energy lasting at least 1 week' },
      { id: 'bp-b1', label: 'Inflated self-esteem/grandiosity', description: 'Inflated self-esteem or grandiosity' },
      { id: 'bp-b2', label: 'Decreased need for sleep', description: 'Decreased need for sleep' },
      { id: 'bp-b3', label: 'More talkative/pressured speech', description: 'More talkative than usual or pressure to keep talking' },
      { id: 'bp-b4', label: 'Racing thoughts', description: 'Flight of ideas or subjective experience that thoughts are racing' },
      { id: 'bp-b5', label: 'Distractibility', description: 'Distractibility' },
      { id: 'bp-b6', label: 'Increased goal-directed activity', description: 'Increase in goal-directed activity or psychomotor agitation' },
      { id: 'bp-b7', label: 'Risky behavior', description: 'Excessive involvement in activities with high potential for painful consequences' },
      { id: 'bp-c', label: 'Marked impairment', description: 'The mood disturbance causes marked impairment in functioning or necessitates hospitalization' }
    ],
    adjustment: [
      { id: 'adj-a', label: 'Response to identifiable stressor', description: 'Development of emotional or behavioral symptoms in response to an identifiable stressor within 3 months of onset' },
      { id: 'adj-b1', label: 'Marked distress out of proportion', description: 'Marked distress that is out of proportion to the severity of the stressor' },
      { id: 'adj-b2', label: 'Significant impairment', description: 'Significant impairment in social, occupational, or other important areas of functioning' },
      { id: 'adj-c', label: 'Not meeting other disorder criteria', description: 'The disturbance does not meet criteria for another mental disorder' },
      { id: 'adj-d', label: 'Not normal bereavement', description: 'The symptoms do not represent normal bereavement' },
      { id: 'adj-e', label: 'Resolves within 6 months', description: 'Once the stressor has terminated, the symptoms do not persist for more than 6 months' }
    ],
    'social-anxiety': [
      { id: 'sa-a', label: 'Fear of social situations', description: 'Marked fear or anxiety about one or more social situations in which the individual is exposed to possible scrutiny by others' },
      { id: 'sa-b', label: 'Fears negative evaluation', description: 'The individual fears acting in a way that will be negatively evaluated' },
      { id: 'sa-c', label: 'Social situations provoke anxiety', description: 'The social situations almost always provoke fear or anxiety' },
      { id: 'sa-d', label: 'Avoidance or endured with distress', description: 'The social situations are avoided or endured with intense fear or anxiety' },
      { id: 'sa-e', label: 'Disproportionate fear', description: 'The fear or anxiety is out of proportion to the actual threat' },
      { id: 'sa-f', label: 'Duration 6+ months', description: 'The fear, anxiety, or avoidance is persistent, typically lasting 6 months or more' },
      { id: 'sa-g', label: 'Clinically significant distress', description: 'Clinically significant distress or impairment in functioning' }
    ],
    ocd: [
      { id: 'ocd-a1', label: 'Obsessions', description: 'Recurrent and persistent thoughts, urges, or images that are experienced as intrusive and unwanted' },
      { id: 'ocd-a2', label: 'Attempts to suppress obsessions', description: 'The individual attempts to ignore or suppress such thoughts, urges, or images, or to neutralize them' },
      { id: 'ocd-b1', label: 'Compulsions (repetitive behaviors)', description: 'Repetitive behaviors or mental acts that the individual feels driven to perform in response to an obsession' },
      { id: 'ocd-b2', label: 'Compulsions aimed at reducing distress', description: 'The behaviors or mental acts are aimed at preventing or reducing anxiety or distress' },
      { id: 'ocd-c', label: 'Time-consuming or impairing', description: 'The obsessions or compulsions are time-consuming or cause clinically significant distress or impairment' }
    ],
    dysthymia: [
      { id: 'dys-a', label: 'Depressed mood most days for 2+ years', description: 'Depressed mood for most of the day, for more days than not, for at least 2 years' },
      { id: 'dys-b1', label: 'Poor appetite or overeating', description: 'Poor appetite or overeating' },
      { id: 'dys-b2', label: 'Insomnia or hypersomnia', description: 'Insomnia or hypersomnia' },
      { id: 'dys-b3', label: 'Low energy or fatigue', description: 'Low energy or fatigue' },
      { id: 'dys-b4', label: 'Low self-esteem', description: 'Low self-esteem' },
      { id: 'dys-b5', label: 'Poor concentration', description: 'Poor concentration or difficulty making decisions' },
      { id: 'dys-b6', label: 'Feelings of hopelessness', description: 'Feelings of hopelessness' },
      { id: 'dys-c', label: 'Never without symptoms for 2+ months', description: 'During the 2-year period, never without symptoms for more than 2 months at a time' }
    ],
    'acute-stress': [
      { id: 'as-a', label: 'Traumatic event exposure', description: 'Exposure to actual or threatened death, serious injury, or sexual violence' },
      { id: 'as-b', label: '9+ symptoms from 5 categories', description: 'Presence of 9 or more symptoms from intrusion, negative mood, dissociative, avoidance, and arousal categories' },
      { id: 'as-c', label: 'Duration 3 days to 1 month', description: 'Duration of disturbance is 3 days to 1 month after trauma exposure' },
      { id: 'as-d', label: 'Clinically significant distress', description: 'Clinically significant distress or impairment in functioning' },
      { id: 'as-e', label: 'Not attributable to substances', description: 'The disturbance is not attributable to the physiological effects of a substance or another medical condition' }
    ]
  },

  getCriteriaFor(diagnosisId) {
    return this._criteria[diagnosisId] || [];
  }
};
