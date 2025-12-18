import { StoryNode, PlayerStats } from './types';

export const INITIAL_STATS: PlayerStats = {
  obedience: 0,
  knowledge: 0,
  hasBloodiedKey: false,
  befriendedPianoTuner: false,
  calledMother: false,
};

export const STORY_NODES: Record<string, StoryNode> = {
  'intro': {
    id: 'intro',
    baseText: "The castle of the Marquis is a jagged basalt island, accessible only by a causeway that vanishes with the tide. My mother's pistol and her fierce spirit are far away now. I am seventeen, sold for a necklace of rubies like congealed blood. The iron gates clang shut, locking out the world. I stand in the hall of my new master. Do I turn back and flee now, or enter the labyrinth?",
    contextDescription: "The protagonist arrives at the isolated castle. Cold basalt, salt spray, the feeling of being trapped in a predatory home.",
    options: [
      { 
        label: "Escape", 
        nextStepId: 'end_escape', 
        description: "Return to the causeway before the tide seals it.",
        action: (s) => ({ ...s }) 
      },
      { 
        label: "Enter", 
        nextStepId: 'bed_scene', 
        description: "Step into the heart of the castle.",
        action: (s) => ({ ...s, obedience: s.obedience + 1, knowledge: s.knowledge + 1 }) 
      },
    ]
  },
  'bed_scene': {
    id: 'bed_scene',
    baseText: "The bridal chamber is a vault of crimson silk and lilies that smell of death. My husband, the Marquis, watches me from the mirrors. He is heavy, smelling of leather and cigars, a man of many secrets and even more wives. He begins to undress, his eyes like dark, polished stones. He does not see a wife; he sees a new specimen. Do I obey his silent demand or resist his touch?",
    contextDescription: "The wedding night. Oppressive silk, cloying lilies, and the clinical gaze of the Marquis.",
    options: [
      { 
        label: "Obey", 
        nextStepId: 'quote_husbands_brides',
        description: "Submit to the weight of his expectations.",
        action: (s) => ({ ...s, obedience: s.obedience + 1 }) 
      },
      { 
        label: "Resist", 
        nextStepId: 'end_resist', 
        description: "Refuse the monster in the mirrors.",
        action: (s) => ({ ...s }) 
      },
    ]
  },
  'quote_husbands_brides': {
    id: 'quote_husbands_brides',
    baseText: "\"A dozen husbands impaled a dozen brides while the mewing gulls swung on invisible trapezes in the empty air outside.\"\n\nThe morning finds me cold and hollow. The Marquis has already risen, preparing for a journey that will leave me alone in this echoing mausoleum.",
    contextDescription: "Aftermath of the night. A quote about the cycle of violence and the indifference of the world.",
    options: [
      {
        label: "Continue",
        nextStepId: 'morning_scene',
        description: "The sun rises over the grey Atlantic."
      }
    ]
  },
  'morning_scene': {
    id: 'morning_scene',
    baseText: "The Marquis stands by the great oak doors. He hands me a ring of heavy keys. 'Everything is yours,' he says, his voice a low growl. 'Except for the small room at the end of the corridor. Leave that door locked, or you will regret the day you met me.' He departs, leaving me with the run of the castle. Do I explore the dark corners or remain obediently in my room?",
    contextDescription: "The Marquis leaves. The prohibition of the key. The test of the bride's curiosity.",
    options: [
      { 
        label: "Explore", 
        nextStepId: 'piano_tuner_scene', 
        description: "Let the keys guide me through the forbidden halls.",
        action: (s) => ({ ...s, knowledge: s.knowledge + 1 }) 
      },
      { 
        label: "Stay", 
        nextStepId: 'end_wait_obedient', 
        description: "Wait quietly for his return.",
        action: (s) => ({ ...s, obedience: s.obedience + 1 }) 
      },
    ]
  },
  'piano_tuner_scene': {
    id: 'piano_tuner_scene',
    baseText: "In the music room, I find Jean-Yves, the blind piano tuner. He pauses at the sound of my footsteps. 'Madame,' he says, turning his sightless eyes toward the grand piano. 'I have heard you are a player of great skill. Would you... would you play something for me? This house has forgotten the sound of a human heart.' Do I sit at the bench, or dismiss him?",
    contextDescription: "Meeting the blind piano tuner. He asks the player, a skilled pianist, to play for him.",
    options: [
      {
        label: "Play for him",
        nextStepId: 'piano_play_scene',
        description: "Let my fingers find the keys.",
        action: (s) => ({ ...s, befriendedPianoTuner: true, knowledge: s.knowledge + 1 })
      },
      {
        label: "Dismiss him",
        nextStepId: 'piano_tuner_refused',
        description: "Send him away in silence.",
        action: (s) => ({ ...s, obedience: s.obedience + 1 })
      }
    ]
  },
  'piano_play_scene': {
    id: 'piano_play_scene',
    baseText: "I play a piece by Bach, the notes clear and sharp like breaking glass in the vaulted room. Jean-Yves stands perfectly still, his head tilted as if catching a scent. For a moment, the castle's shadows recede. When I finish, he bows deeply. 'Thank you, Madame. You play like one who knows the price of a soul.' He quietly exits the room.",
    contextDescription: "The protagonist plays the piano for the blind youth. A moment of shared humanity.",
    options: [
      {
        label: "Continue",
        nextStepId: 'call_mother_choice',
        description: "Watch him leave."
      }
    ]
  },
  'piano_tuner_refused': {
    id: 'piano_tuner_refused',
    baseText: "I shake my head, though he cannot see it. 'Not today,' I say. Jean-Yves bows his head, his face a mask of disappointment. He gathers his tools and retreats into the shadows of the gallery. The silence that follows is heavier than before, tasting of dust and missed chances.",
    contextDescription: "The protagonist refuses to play. The tuner leaves.",
    options: [
      {
        label: "Continue",
        nextStepId: 'call_mother_choice',
        description: "Move on toward the library."
      }
    ]
  },
  'call_mother_choice': {
    id: 'call_mother_choice',
    baseText: "The black telephone in the library stares at me like an unblinking eye. I think of my mother, far away in the city with her antique pistol and her fierce heart. I feel a sudden, sharp coldness in my chest. Should I call her? Should I tell her I am afraid of the man I married?",
    contextDescription: "Contemplating calling for help. The realization of danger.",
    options: [
      {
        label: "Call mother",
        nextStepId: 'next_morning_wait_choice',
        description: "Reach out across the miles.",
        action: (s) => ({ ...s, calledMother: true, knowledge: s.knowledge + 1 })
      },
      {
        label: "Stay silent",
        nextStepId: 'next_morning_wait_choice',
        description: "Keep my fears to myself.",
        action: (s) => ({ ...s, obedience: s.obedience + 1 })
      }
    ]
  },
  'next_morning_wait_choice': {
    id: 'next_morning_wait_choice',
    baseText: "The next morning, the castle is held in a grey, salt-crusted grip. The Marquis is still gone, but the weight of the keys in my pocket is constant. I feel the pull of the forbidden corridor, yet the safety of my room beckons. Do I stay within the confines of my obedience, or do I explore the heart of this stone beast?",
    contextDescription: "A choice after the long night. Staying in the room versus exploring the castle's depths.",
    options: [
      {
        label: "Stay",
        nextStepId: 'end_plaything',
        description: "Wait in silence for his return.",
        action: (s) => ({ ...s, obedience: s.obedience + 2 })
      },
      {
        label: "Explore",
        nextStepId: 'explore_rooms_detail',
        description: "Walk the echoing galleries.",
        action: (s) => ({ ...s, knowledge: s.knowledge + 1 })
      }
    ]
  },
  'explore_rooms_detail': {
    id: 'explore_rooms_detail',
    baseText: "I wander through the gallery of mirrors, where my own pale reflection follows me like a ghost. I find the library, filled with the Marquis's rare, dark texts—manuals of anatomy and journals of hunts. I pass the armor room, where the metal suits stand like hollow sentinels of a violent past. Every room is a testament to his wealth and his hunger. Finally, I stand before the iron-bound door at the end of the corridor.",
    contextDescription: "Exploring the castle's thematic rooms: mirrors, library of dark books, and hollow armor.",
    options: [
      {
        label: "Continue",
        nextStepId: 'forbidden_choice',
        description: "Approach the forbidden door."
      }
    ]
  },
  'forbidden_choice': {
    id: 'forbidden_choice',
    baseText: "The door is small, bound in iron. The air here is freezing, smelling of copper and ancient dust. The silver key feels like a frozen coal in my palm. My heartbeat thunders in the narrow hall. One turn of the lock and the truth will be mine. Do I enter the forbidden room?",
    contextDescription: "The threshold of the bloody chamber. Dread and the smell of blood.",
    options: [
      { 
        label: "Unlock", 
        nextStepId: 'chamber_revealed', 
        description: "Cross the threshold into the dark.",
        action: (s) => ({ ...s, knowledge: s.knowledge + 1, hasBloodiedKey: true }) 
      },
      { 
        label: "Retreat", 
        nextStepId: 'end_avoid_room', 
        description: "Turn back and preserve my ignorance.",
        action: (s) => ({ ...s, obedience: s.obedience + 1 }) 
      },
    ]
  },
  'chamber_revealed': {
    id: 'chamber_revealed',
    baseText: "The room is a gallery of slaughter. The opera singer is there, hung by her hair from a hook. Another is coiled in the Iron Maiden, her blood a dry crust on the floor. I drop the key into a fresh pool of red. No matter how I scrub at it, the blood-stain remains on the silver—a permanent mark of my curiosity. Do I escape now or stay?",
    contextDescription: "The discovery of the dead wives and the torture chamber. The stained key.",
    options: [
      {
        label: "Escape",
        nextStepId: 'check_escape_possibility',
        description: "Flee the charnel house before the tide rises."
      },
      {
        label: "Stay",
        nextStepId: 'marquis_return_demand',
        description: "Wait in the silence for the monster's return.",
        action: (s) => ({ ...s, knowledge: s.knowledge + 1 })
      }
    ]
  },
  'marquis_return_demand': {
    id: 'marquis_return_demand',
    baseText: "The front gates crash open. The Marquis has returned early. His roar echoes up the stairs, demanding to see me and the keys immediately. I can hear his heavy boots crossing the stone. Do I run away or stay to face my executioner?",
    contextDescription: "The Marquis returns. Terror and the demand for the keys.",
    options: [
      {
        label: "Run",
        nextStepId: 'check_escape_possibility',
        description: "Try to vanish into the village."
      },
      {
        label: "Stay",
        nextStepId: 'final_choice',
        description: "Face him in the hall.",
        action: (s) => ({ ...s, obedience: s.obedience + 1 })
      }
    ]
  },
  'villager_capture': {
    id: 'villager_capture',
    baseText: "I run to the village, but the peasants turn their backs. He owns the land, the stones, and their souls. They seize me and drag me back to the castle gates. The Marquis waits in the hall, his face a mask of disappointment and cold fury. 'The price of knowledge,' he whispers, 'is always blood.'",
    contextDescription: "Captured by the villagers and returned to the Marquis.",
    options: [
      {
        label: "Confront",
        nextStepId: 'final_choice',
        description: "The end has come."
      }
    ]
  },
  'final_choice': {
    id: 'final_choice',
    baseText: "He takes the key and sees the stain. Slowly, he presses the cold, bloodied silver against my forehead, marking me with a heart of red that will never wash away. 'You are my own now,' he says. He raises the heavy sword, its blade gleaming in the torchlight. Do I try to kill him or accept my fate?",
    contextDescription: "The final confrontation. The forehead marking and the raised sword.",
    options: [
      { 
        label: "Attack", 
        nextStepId: 'end_fight_fail', 
        description: "Strike at him with a hidden blade.",
        action: (s) => ({ ...s }) 
      },
      { 
        label: "Wait", 
        nextStepId: 'check_win_condition', 
        description: "Close my eyes and wait for the blow.",
        action: (s) => ({ ...s, knowledge: s.knowledge + 1 }) 
      },
    ]
  },
  'end_plaything': { id: 'end_plaything', baseText: "You chose to stay. The Marquis returns sooner than expected. He finds you exactly where he left you, a perfect, unseeing doll. He smiles, but there is no warmth in it. You have become his favorite plaything—beautiful, obedient, and utterly hollow. You live out your days in the red chamber, a living ghost.", contextDescription: "The 'Stay' ending. The Marquis returns and the player becomes his submissive possession.", options: [], isEnding: true },
  'end_escape': { id: 'end_escape', baseText: "You flee the castle. The sea washes away your footprints, but the smell of lilies and blood never leaves your mind. You are safe, but you are a ghost of the girl you once were.", contextDescription: "", options: [], isEnding: true },
  'end_resist': { id: 'end_resist', baseText: "Your defiance was short-lived. He breaks your neck with a clinical precision. You are buried in the lilies before the moon rises.", contextDescription: "", options: [], isEnding: true },
  'end_wait_obedient': { id: 'end_wait_obedient', baseText: "The Marquis returns and finds you waiting. He smiles, but it is the smile of a predator. He adds you to his collection anyway—a perfect, silent doll.", contextDescription: "", options: [], isEnding: true },
  'end_avoid_room': { id: 'end_avoid_room', baseText: "You never open the door. You live a long, comfortable life in a gilded cage, forever wondering why the wives before you never came home.", contextDescription: "", options: [], isEnding: true },
  'end_win': { id: 'end_win', baseText: "The sword swings. The doors burst open. My mother rides in on her great mare, a pistol in her steady hand. One shot, and the Marquis is dead. I am free, but the mark on my forehead remains.", contextDescription: "", options: [], isEnding: true },
  'end_lose_mother_pov': { id: 'end_lose_mother_pov', baseText: "The sword falls. I rode like the wind, but the gates were locked. I found my daughter in the chamber of the dead. The Marquis is dead now, but I could not save her spirit.", contextDescription: "", options: [], isEnding: true },
  'end_fight_fail': { id: 'end_fight_fail', baseText: "You try to kill him, but he is a master of the blade. He cuts you down with a single, elegant stroke. Your blood joins the pool on the stone.", contextDescription: "", options: [], isEnding: true },
  'end_lose_final': { id: 'end_lose_final', baseText: "The sword falls. Darkness takes you. You have become another trophy in his secret collection.", contextDescription: "", options: [], isEnding: true },
};
