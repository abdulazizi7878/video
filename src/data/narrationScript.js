/**
 * Frame-accurate script & SFX cue map for public/audio/narration.mp3 (39.471s @ 30fps).
 * Total composition duration: 1215 frames (40.5s), accounting for 5 x 15-frame fade transitions.
 */

export const NARRATION_SCRIPT = {
  fps: 30,
  audioSrc: 'audio/narration.mp3',
  transitionFrames: 15,
  totalFrames: 1230,

  scenes: {
    hook: {
      id: 'hook',
      // Global: 0..145 (Scene 2 starts at 130)
      durationInFrames: 145,
      caption1: {
        text: 'WHAT ACTUALLY HURTS THE MOST',
        highlightWords: ['HURTS'],
        start: 2,
        end: 78,
      },
      caption2: {
        text: 'NOT BEING ALONE',
        highlightWords: ['NOT', 'ALONE'],
        start: 82,
      },
      crowdEnterStart: 82,
    },

    weight: {
      id: 'weight',
      // Global: 130..330 (Scene 3 starts at 315)
      durationInFrames: 200,
      caption1: {
        text: 'THE PERSON EVERYONE LEANS ON',
        highlightWords: ['EVERYONE', 'LEANS'],
        start: 6,
        end: 94,
      },
      caption2: {
        text: 'NOWHERE TO PUT YOUR OWN WEIGHT',
        highlightWords: ['YOUR', 'WEIGHT'],
        start: 96,
      },
      leanBubbles: [
        { text: 'NEED YOU', x: 615, y: 490, tail: 'bottom-right', delay: 22 },
        { text: 'CAN YOU HELP?', x: 1300, y: 490, tail: 'bottom-left', delay: 42 },
      ],
      weightRevealFrame: 96,
    },

    strongMask: {
      id: 'strongMask',
      // Global: 315..520 (Scene 4 starts at 505)
      durationInFrames: 205,
      caption1: {
        text: 'PEOPLE CALL YOU STRONG',
        highlightWords: ['STRONG'],
        start: 6,
        end: 66,
      },
      caption2: {
        text: 'YOU ALWAYS FIGURE IT OUT',
        highlightWords: ['ALWAYS', 'FIGURE'],
        start: 70,
      },
      praiseBubbles: [
        { text: 'SO STRONG', x: 560, y: 465, tail: 'bottom-right', delay: 18 },
        {
          text: 'NEVER COMPLAINS',
          x: 1345,
          y: 455,
          tail: 'bottom-left',
          delay: 68,
          fadeOutStart: 104,
        },
        {
          text: 'ALWAYS FIGURES IT OUT',
          x: 1355,
          y: 465,
          tail: 'bottom-left',
          delay: 114,
        },
      ],
      innerEchoDelay: 120,
    },

    phoneNight: {
      id: 'phoneNight',
      // Global: 505..735 (Scene 5 starts at 720)
      durationInFrames: 230,
      caption1: {
        text: 'STARE AT YOUR PHONE AT NIGHT',
        highlightWords: ['STARE', 'PHONE'],
        start: 6,
        end: 136,
      },
      caption2: {
        text: 'DELETING EVERY SINGLE WORD',
        highlightWords: ['DELETING'],
        start: 140,
      },
      contactName: 'SOMEONE',
      message: "I'm not okay.",
      typingStartFrame: 48,
      typingEndFrame: 122,
      pauseEndFrame: 146,
      deletingEndFrame: 194,
    },

    hurtLesson: {
      id: 'hurtLesson',
      // Global: 720..885 (Scene 6 starts at 870)
      durationInFrames: 165,
      caption: {
        text: 'NEEDING PEOPLE ONLY GETS YOU HURT',
        highlightWords: ['ONLY', 'HURT'],
        start: 6,
      },
      cloudStart: 12,
      askLine: 'I NEED HELP',
      askDelay: 34,
      rejectLine: 'FIGURE IT OUT',
      rejectDelay: 62,
      wallDelay: 74,
    },

    justNotice: {
      id: 'justNotice',
      // Global: 870..1230 (total 1215 clipped cleanly at end)
      durationInFrames: 360,
      caption1: {
        text: 'SO YOU SMILE AND SAY "I\'M GOOD"',
        highlightWords: ['SMILE', '"I\'M', 'GOOD"'],
        start: 8,
        end: 92,
      },
      caption2: {
        text: "EVEN WHEN YOU'RE EXHAUSTED",
        highlightWords: ['EXHAUSTED'],
        start: 96,
        end: 158,
      },
      caption3: {
        text: 'QUIETLY BEGGING SOMEONE TO NOTICE',
        highlightWords: ['NOTICE'],
        start: 162,
        end: 248,
      },
      caption4: {
        text: 'WITHOUT YOU HAVING TO ASK',
        highlightWords: ['WITHOUT', 'ASK'],
        start: 252,
      },
      friendAsk: 'HOW ARE YOU?',
      friendAskDelay: 12,
      protagonistSmileLine: "I'M GOOD!",
      protagonistSmileDelay: 32,
      exhaustedFrame: 98,
      exhaustedThought: "I'M EXHAUSTED",
      noticeDelay: 175,
      noticeThought: 'PLEASE JUST NOTICE...',
      noticeFadeOut: 292,
    },
  },
};
