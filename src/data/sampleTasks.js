export const sampleTasksJson = JSON.stringify(
  [
    {
      task_id: "v1",
      video_url:
        "https://storage.googleapis.com/amd-hackathon-clips/1860079-uhd_2560_1440_25fps.mp4",
      styles: ["formal", "sarcastic", "humorous_tech", "humorous_non_tech"],
    },
  ],
  null,
  2
);

// shown cycling in the hero's caption bar -- illustrative, not live model output
export const heroCycle = [
  {
    style: "formal",
    text: "A tree-lined urban boulevard shows moderate vehicle traffic beneath autumn foliage.",
  },
  {
    style: "sarcastic",
    text: "Wow, trees changing color in autumn. Groundbreaking stuff, boulevard.",
  },
  {
    style: "humorous_tech",
    text: "The trees just pushed an update to fall_colors_v2 and it's a breaking change.",
  },
  {
    style: "humorous_non_tech",
    text: "Even the trees decided to dress up nice for the traffic jam today.",
  },
];