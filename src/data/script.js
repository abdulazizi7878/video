/**
 * Central script & timing configuration for the Psychology Explainer template.
 * Edit captions, dialogue, timings (in frames at 30fps), and scene durations here
 * to generate new videos without touching component internals.
 */

export const SCRIPT_CONFIG = {
  fps: 30,
  transitionFrames: 15,

  scenes: {
    couch: {
      id: 'couch',
      durationInFrames: 210, // 7.0s
      caption: {
        text: 'WHEN SOMETHING UPSETS THEM',
        highlightWords: ['UPSETS'],
      },
      protagonist: {
        openingLine: 'SO THEN I TRIED TO—',
        openingStart: 12,
        openingEnd: 78,
        retractFrame: 86,
        unspokenLine: '...',
        unspokenStart: 120,
      },
      friends: [
        {
          id: 'friend-glasses',
          accessory: 'glasses',
          line: 'LOL',
          startFrame: 66,
          x: 760,
        },
        {
          id: 'friend-bun',
          accessory: 'hair-bun',
          line: 'WAIT, WHAT?',
          startFrame: 84,
          x: 1030,
        },
        {
          id: 'friend-plain',
          accessory: 'none',
          line: "UGH, YOU'RE SO DRAMATIC",
          startFrame: 102,
          x: 1300,
        },
      ],
    },

    replay: {
      id: 'replay',
      durationInFrames: 210, // 7.0s
      caption: {
        text: 'REPLAYING CONVERSATIONS',
        highlightWords: ['REPLAYING'],
      },
      cloudStartFrame: 14,
      replayLabel: 'REPLAY',
      amberLines: [
        {
          text: 'THAT ACTUALLY HURT.',
          startFrame: 48,
          endFrame: 128,
        },
        {
          text: "I WISH I'D SPOKEN UP.",
          startFrame: 122,
          endFrame: 205,
        },
      ],
      friendReaction: {
        text: 'OH... SORRY.',
        startFrame: 150,
      },
    },

    stairsChat: {
      id: 'stairsChat',
      durationInFrames: 210, // 7.0s
      caption: {
        text: 'THEY TYPE OUT HOW THEY FEEL',
        highlightWords: ['TYPE', 'OUT'],
      },
      secondaryCaption: {
        startFrame: 126,
        text: 'BEFORE PRESSING SEND',
        highlightWords: ['SEND'],
      },
      chatContact: 'FRIEND',
      message:
        "hey.. about earlier. when everyone laughed it off, it actually really hurt me and i didn't know what to say.",
      typingStartFrame: 24,
      typingEndFrame: 108,
      pauseEndFrame: 138,
      deletingEndFrame: 178,
      ribbonText: 'HOW TO SAY IT',
    },

    carSilence: {
      id: 'carSilence',
      durationInFrames: 180, // 6.0s
      caption: {
        text: 'THEY SIMPLY SAY NOTHING',
        highlightWords: ['NOTHING'],
      },
      driverLine: "WHAT'S WRONG?",
      driverStartFrame: 28,
      unspokenThought: 'I JUST WISH YOU NOTICED.',
      thoughtStartFrame: 78,
      thoughtEndFrame: 155,
    },
  },
};

export const getTotalExplainerDuration = (config = SCRIPT_CONFIG) => {
  const durations = [
    config.scenes.couch.durationInFrames,
    config.scenes.replay.durationInFrames,
    config.scenes.stairsChat.durationInFrames,
    config.scenes.carSilence.durationInFrames,
  ];
  const transitionOverlap = (durations.length - 1) * config.transitionFrames;
  return durations.reduce((sum, d) => sum + d, 0) - transitionOverlap;
};
