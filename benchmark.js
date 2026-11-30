// Edit this file to update the benchmark website.
globalThis.benchmark = {
  name: "Physmind",
  description: "Explore the benchmark’s tasks, evaluation protocol, and results.",
  overview: "",
  team: [],
  resources: {
    paper: "",
    code: "",
    data: "",
  },
  tasks: [
    {
      name: "Metal Cube Mass Sorting",
      category: "Physical Reasoning",
      platform: "Simulation",
      description: "Arrange five metal cubes of different sizes and materials from heaviest to lightest, left to right.",
      url: "doc/sim-tasks/mass-sorting/",
    },
    {
      name: "Dual Counterweight Gates",
      category: "Physical Reasoning",
      platform: "Simulation",
      description: "Choose two of four unlabeled counterweights to open successive gates and retrieve the target block.",
      url: "doc/sim-tasks/dual-counterweight-gates/",
    },
    {
      name: "Limited-Grip Loading",
      category: "Physical Reasoning",
      platform: "Simulation",
      description: "Allocate two grip mats and orient three cargo blocks to keep them stable as the platform tilts.",
      url: "doc/sim-tasks/limited-grip-loading/",
    },
    {
      name: "Maximum Balanced Loading",
      category: "Physical Reasoning",
      platform: "Simulation",
      description: "Load as many of the 12 blocks as possible across both sides of a freely pivoting seesaw while keeping its tilt within 3°.",
      url: "doc/sim-tasks/maximum-balanced-loading/",
    },
    {
      name: "Tool Push",
      category: "Physical Reasoning",
      platform: "Simulation",
      description: "Grasp a stick and use it to push a block into a target beyond the robot’s reach.",
      url: "doc/sim-tasks/tool-push/",
    },
    {
      name: "Seesaw Weigh and Stack",
      category: "Physical Reasoning",
      platform: "Simulation",
      description: "Compare two identical-looking blocks on a seesaw, then stack the lighter block on the heavier one.",
      url: "doc/sim-tasks/seesaw-weigh-stack/",
    },
  ],
  evaluation: {
    description: "",
    protocolUrl: "",
    metric: "",
    higherIsBetter: true,
    results: [
      // { model: "Model name", score: 0, reference: "https://…" },
    ],
  },
  contact: "",
};
