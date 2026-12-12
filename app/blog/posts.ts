export const posts = {
  "before-an-interview": {
    category: "Interviews",
    title: "What to check in the ten minutes before an interview",
    read: "2 minute read",
    intro: "When the interview is close, you can put the long prep list aside and focus on what helps you get through the door.",
    sections: [
      ["Check the handoff", "For a video interview, open the meeting link and check your microphone. In person, confirm the room or the name of the person you’re meeting."],
      ["Keep one story handy", "Choose one example you can use to describe your work. Put three words on a note: the situation, what you did, and what changed."],
      ["Know your first words", "A simple greeting and a thank-you are enough to begin. The rest can follow the conversation."],
    ],
  },
  "opening-a-speech": {
    category: "Public speaking",
    title: "Give yourself a clear first line",
    read: "2 minute read",
    intro: "When you’re about to speak, knowing how you want to begin gives you one concrete thing to return to.",
    sections: [
      ["Write it the way you speak", "Read your opening aloud. If it feels awkward in your own voice, shorten it or use a phrase you’d say in conversation."],
      ["Make it easy to find", "Put the opening at the top of your notes in a larger type size. If you’re using a lectern, check where your notes will sit."],
      ["Practice the transition", "Say the first line and the sentence after it. That gives you a way into the talk once you’ve started."],
    ],
  },
  "before-a-presentation": {
    category: "Presentations",
    title: "A short checklist before sharing your screen",
    read: "2 minute read",
    intro: "A few practical checks can clear the way for the start of a presentation.",
    sections: [
      ["Open what you need", "Have the slides, demo, and any links ready before the meeting. Close anything you don’t want to show and mute notifications if you can."],
      ["Decide where to begin", "Choose the first slide or window you’ll share, and try putting the main point of the presentation into one sentence."],
      ["Plan for a hiccup", "Keep a PDF or a short spoken summary handy. If the slides won’t load, you’ll have a way to continue."],
    ],
  },
} as const;

export type PostSlug = keyof typeof posts;
