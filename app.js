const chapters = [
  {
    title: "Meet Your AI Super Helpers",
    age: "Start here",
    body: [
      "Imagine opening your computer and meeting a patient helper that can read your idea, ask questions, write code, explain confusing errors, and help you improve a project one small step at a time.",
      "Codex and Claude Code are AI coding assistants. They are not magic, and they are not the boss. They are power tools for thinking and building. You describe what you want in plain English, then the tool helps turn that idea into files, pages, apps, games, tests, and fixes.",
      "The most important rule is simple: you are always the captain. AI can help with the rowing, but you choose the destination.",
      "<div class=\"mini-callout\"><strong>Try this:</strong> Write one sentence that starts with \"I want to build...\" Keep it small enough to finish in one afternoon.</div>"
    ]
  },
  {
    title: "What Codex Is Good At",
    age: "Tool 1",
    body: [
      "Codex is OpenAI's coding agent. In the terminal, app, IDE, or cloud, it can inspect a project, suggest a plan, edit files, run commands, review code, and explain what changed.",
      "Think of Codex as a careful teammate for software work. It is especially useful when you give it a clear goal, context, constraints, and a finish line.",
      "<ul><li>Build a website from an idea.</li><li>Fix a bug after you describe what went wrong.</li><li>Review your changes before you share them.</li><li>Explain a codebase in language you understand.</li><li>Turn repeated work into a checklist or reusable workflow.</li></ul>",
      "Codex works best when your project is organized and you ask it to show its thinking before it changes important files."
    ]
  },
  {
    title: "What Claude Code Is Good At",
    age: "Tool 2",
    body: [
      "Claude Code is Anthropic's coding agent. It can read a codebase, edit files, run commands, use development tools, and help with larger projects that have many moving parts.",
      "It is useful when you want to understand a folder, refactor code, write tests, update documentation, or work through a bug step by step.",
      "<ul><li>Ask: \"what does this project do?\"</li><li>Ask: \"where is the main entry point?\"</li><li>Ask: \"add input validation to this form.\"</li><li>Ask: \"review my changes and suggest improvements.\"</li></ul>",
      "Claude Code asks permission before modifying files. That pause is valuable: it gives you a moment to read, think, and choose."
    ]
  },
  {
    title: "The Prompt Pizza Rule",
    age: "Core skill",
    body: [
      "A prompt is an instruction. Vague prompts get vague results. Clear prompts get better results.",
      "If you say, \"make me food,\" you might get anything. If you say, \"make a small cheese pizza with mushrooms, cut into six slices,\" the result is much closer to what you wanted.",
      "Use this formula: Goal, Context, Constraints, Done when.",
      "<ol><li><strong>Goal:</strong> what you want built or fixed.</li><li><strong>Context:</strong> what the project is for and what files matter.</li><li><strong>Constraints:</strong> rules like mobile friendly, no new packages, or keep it simple.</li><li><strong>Done when:</strong> how everyone knows the task is finished.</li></ol>"
    ]
  },
  {
    title: "Build Your First Website",
    age: "Project path",
    body: [
      "Websites are friendly first projects because you can see your work immediately. Start with a small page for a lemonade stand, a book club, a pet facts page, or a classroom project.",
      "Ask for version one first. Then improve it. Add a menu. Add colors. Add a contact section. Make it work on a phone. Ask for a bug fix if something looks wrong.",
      "<div class=\"mini-callout\"><strong>Starter prompt:</strong> Build a one-page website for my lemonade stand. Use HTML, CSS, and JavaScript. Make it cheerful, mobile friendly, and easy to edit. Done when I can open index.html and see a menu, prices, and a working button.</div>",
      "Small improvements are how real projects grow."
    ]
  },
  {
    title: "Build Your First Game",
    age: "Project path",
    body: [
      "Games are one of the best ways to learn logic. You can build a tiny game where a player collects stars, avoids asteroids, jumps over blocks, or answers multiplication questions.",
      "Do not begin with a giant online world. Begin with one screen, one player, one score, and one win or lose condition.",
      "<ul><li>Version 1: move the player.</li><li>Version 2: collect an item.</li><li>Version 3: add score.</li><li>Version 4: add restart.</li><li>Version 5: make it look better.</li></ul>",
      "The difference between beginners and experts is not magic talent. It is practice, testing, and improving."
    ]
  },
  {
    title: "Debug Like a Detective",
    age: "Fixing",
    body: [
      "A bug is something the project does that you did not expect. Good builders do not panic. They collect clues.",
      "Tell the AI what happened, what you expected, what file or page you were using, and any error message you saw. Screenshots help too.",
      "<div class=\"mini-callout\"><strong>Detective prompt:</strong> When I click the Start button, nothing happens. I expected the timer to begin. Please inspect the JavaScript, explain the likely cause, make the smallest fix, and tell me how to test it.</div>",
      "The goal is not just to make the error disappear. The goal is to understand enough that you become a better builder."
    ]
  },
  {
    title: "Share, Review, Improve",
    age: "Real workflow",
    body: [
      "Before you show a project to other people, ask for a review. Codex and Claude Code can look for unclear names, broken buttons, missing tests, accessibility problems, or confusing instructions.",
      "A review is not an insult. It is how builders make work stronger.",
      "<ul><li>Ask for bugs and risks first.</li><li>Ask for three concrete improvements.</li><li>Ask what should be tested.</li><li>Ask for a short explanation of every file changed.</li></ul>",
      "Then you decide which suggestions to keep. Remember: you are the captain."
    ]
  }
];

const setupData = {
  codex: {
    title: "Codex setup with an adult",
    intro: "Codex CLI runs locally from your terminal. It can read, change, and run code in the selected directory, so use it first on a practice project.",
    steps: [
      {
        title: "Install on macOS or Linux",
        text: "Open a terminal and run the official standalone installer.",
        code: "curl -fsSL https://chatgpt.com/codex/install.sh | sh"
      },
      {
        title: "Start Codex",
        text: "Run Codex inside a project folder. The first run prompts you to sign in.",
        code: "cd your-project\ncodex"
      },
      {
        title: "Sign in safely",
        text: "Use a ChatGPT account or API key. Never paste keys into a public chat, screenshot, or school document.",
        code: "codex"
      }
    ],
    note: "OpenAI documents Codex access through ChatGPT plans and API-key based local workflows. Approval modes control how much Codex can do without stopping for confirmation."
  },
  claude: {
    title: "Claude Code setup with an adult",
    intro: "Claude Code is available in the terminal, IDE, desktop app, and browser. This 101 path starts with the terminal.",
    steps: [
      {
        title: "Install on macOS, Linux, or WSL",
        text: "Use Anthropic's native install command.",
        code: "curl -fsSL https://claude.ai/install.sh | bash"
      },
      {
        title: "Start Claude Code",
        text: "Open a project folder, run Claude Code, and follow the browser sign-in prompts.",
        code: "cd your-project\nclaude"
      },
      {
        title: "Ask a first question",
        text: "Begin by understanding the project before asking for edits.",
        code: "what does this project do?"
      }
    ],
    note: "Anthropic's quickstart also lists Windows PowerShell, CMD, Homebrew, WinGet, and Linux package-manager options. Check the official page for your computer."
  }
};

const missions = [
  {
    id: "adult",
    title: "Ask for adult setup help",
    text: "Installers, accounts, payments, and permissions should be handled with a parent, teacher, or older helper."
  },
  {
    id: "folder",
    title: "Create a practice folder",
    text: "Use a safe sandbox project so experiments cannot damage homework or family files."
  },
  {
    id: "prompt",
    title: "Write your first four-part prompt",
    text: "Include goal, context, constraints, and done when."
  },
  {
    id: "review",
    title: "Read the plan before edits",
    text: "Pause before approving file changes or commands."
  },
  {
    id: "test",
    title: "Test the project yourself",
    text: "Open the page or app and click the important parts."
  },
  {
    id: "share",
    title: "Explain what you built",
    text: "A builder can describe the problem, the solution, and the next improvement."
  }
];

const projects = [
  {
    title: "Pet Facts Website",
    tag: "Website",
    text: "A colorful page with sections for animal facts, photos, and a tiny quiz.",
    prompt: "Build a one-page pet facts website with HTML, CSS, and JavaScript. Include three animals, fun facts, and a simple quiz. Done when index.html opens locally and the quiz gives feedback."
  },
  {
    title: "Water Reminder App",
    tag: "App",
    text: "A simple tracker that counts cups of water and celebrates daily progress.",
    prompt: "Create a simple water reminder app using HTML, CSS, and JavaScript. Add buttons to add or remove cups and save progress in localStorage. Done when the count stays after refresh."
  },
  {
    title: "Star Collector Game",
    tag: "Game",
    text: "Move a player, collect stars, avoid danger, and restart after game over.",
    prompt: "Build a tiny browser game where a player moves with arrow keys, collects stars, and avoids asteroids. Use canvas. Done when there is a score, game over state, and restart button."
  },
  {
    title: "Homework Planner",
    tag: "School",
    text: "A list app for assignments, due dates, and small next steps.",
    prompt: "Create a homework planner with task names, due dates, and checkboxes. Use localStorage. Done when I can add, complete, and delete tasks."
  },
  {
    title: "Multiplication Coach",
    tag: "Learning",
    text: "A practice tool that asks math questions and explains wrong answers kindly.",
    prompt: "Build a multiplication practice app for numbers 1 through 12. Give instant feedback and keep score. Done when the app shows a new question after each answer."
  },
  {
    title: "Mini Business Page",
    tag: "Business",
    text: "A one-page site for a lemonade stand, art shop, or tutoring idea.",
    prompt: "Build a one-page business website for a kid-run lemonade stand. Include menu, prices, opening hours, and a friendly call-to-action button. Done when it looks good on a phone."
  },
  {
    title: "Interactive Story",
    tag: "Story",
    text: "A choose-your-path adventure where each button changes the next scene.",
    prompt: "Create an interactive story game with at least six scenes and two choices per scene. Use simple JavaScript data. Done when every choice moves to a new scene."
  },
  {
    title: "Bug Fix Practice",
    tag: "Debugging",
    text: "Give the AI a broken button and ask it to explain the smallest fix.",
    prompt: "This button does not update the score. Inspect the code, explain the cause in beginner language, make the smallest fix, and tell me how to test it."
  },
  {
    title: "AI Safety Poster",
    tag: "Safety",
    text: "A printable page with rules for private information and careful approvals.",
    prompt: "Design a printable one-page AI safety poster for kids. Include rules about privacy, adult help, checking work, and kind use. Use HTML and CSS for printing."
  },
  {
    title: "Portfolio Launchpad",
    tag: "Portfolio",
    text: "A page that collects your best projects and what each one taught you.",
    prompt: "Build a simple portfolio page for a young builder. Include project cards, what I learned, and what I want to build next. Done when it is easy to add a new project."
  }
];

const quiz = [
  {
    question: "What should you do before approving an AI tool to change files?",
    options: ["Read the plan and ask if it makes sense", "Click yes as fast as possible", "Paste your password so it works better"],
    answer: 0
  },
  {
    question: "Which prompt is strongest?",
    options: ["Make a thing", "Build a mobile-friendly lemonade website with menu, prices, and a working button", "Do code"],
    answer: 1
  },
  {
    question: "What is a safe first project?",
    options: ["A practice folder with a simple website", "A family bank account app", "Changing system files you do not understand"],
    answer: 0
  },
  {
    question: "Who is the captain when you use AI?",
    options: ["The AI", "A random error message", "You, with adult help when needed"],
    answer: 2
  }
];

const glossary = [
  ["Prompt", "An instruction you give to an AI tool."],
  ["Repository", "A project folder that is often tracked with Git."],
  ["Terminal", "A text window where you run commands."],
  ["CLI", "Command-line interface, a tool you use from the terminal."],
  ["Bug", "Something the project does that you did not expect."],
  ["Debug", "Find and fix the cause of a bug."],
  ["Commit", "A saved checkpoint in Git."],
  ["Deploy", "Put a website online so other people can visit it."],
  ["Local", "Running on your own computer."],
  ["Review", "Check code for mistakes, risks, and improvements."],
  ["Context", "The important files, goals, and facts the AI needs."],
  ["Constraint", "A rule the AI should follow while helping."]
];

const state = {
  chapterIndex: 0,
  tool: "codex",
  missions: JSON.parse(localStorage.getItem("cdccKidsMissions") || "{}"),
  quizAnswers: {}
};

const chapterButtons = document.querySelector("#chapterButtons");
const chapterNumber = document.querySelector("#chapterNumber");
const chapterTitle = document.querySelector("#chapterTitle");
const chapterBody = document.querySelector("#chapterBody");
const setupPanel = document.querySelector("#setupPanel");
const missionGrid = document.querySelector("#missionGrid");
const progressCount = document.querySelector("#progressCount");
const progressBar = document.querySelector("#progressBar");
const promptForm = document.querySelector("#promptForm");
const generatedPrompt = document.querySelector("#generatedPrompt");
const copyPrompt = document.querySelector("#copyPrompt");
const projectGrid = document.querySelector("#projectGrid");
const quizBox = document.querySelector("#quizBox");
const glossaryGrid = document.querySelector("#glossaryGrid");

function renderChapters() {
  chapterButtons.innerHTML = chapters
    .map((chapter, index) => {
      const active = index === state.chapterIndex ? " active" : "";
      return `
        <button class="chapter-button${active}" type="button" data-chapter="${index}" aria-pressed="${index === state.chapterIndex}">
          <span>${index + 1}</span>
          <span><strong>${chapter.title}</strong><small>${chapter.age}</small></span>
        </button>
      `;
    })
    .join("");

  const chapter = chapters[state.chapterIndex];
  chapterNumber.textContent = `Chapter ${state.chapterIndex + 1}`;
  chapterTitle.textContent = chapter.title;
  chapterBody.innerHTML = chapter.body
    .map((block) => (block.trim().startsWith("<") ? block : `<p>${block}</p>`))
    .join("");
}

function renderSetup() {
  const tool = setupData[state.tool];
  setupPanel.innerHTML = `
    <div class="section-heading">
      <p class="section-kicker">${state.tool === "codex" ? "OpenAI" : "Anthropic"}</p>
      <h3>${tool.title}</h3>
      <p>${tool.intro}</p>
    </div>
    <div class="setup-grid">
      ${tool.steps
        .map(
          (step, index) => `
          <div class="setup-step">
            <strong>${index + 1}. ${step.title}</strong>
            <p>${step.text}</p>
            <code>${step.code}</code>
          </div>
        `
        )
        .join("")}
    </div>
    <p class="source-note">${tool.note}</p>
  `;
}

function renderMissions() {
  missionGrid.innerHTML = missions
    .map((mission) => {
      const checked = Boolean(state.missions[mission.id]);
      return `
        <div class="mission-card${checked ? " complete" : ""}">
          <label>
            <input type="checkbox" data-mission="${mission.id}" ${checked ? "checked" : ""}>
            <span>${mission.title}</span>
          </label>
          <p>${mission.text}</p>
        </div>
      `;
    })
    .join("");

  const done = missions.filter((mission) => state.missions[mission.id]).length;
  progressCount.textContent = `${done} of ${missions.length} missions done`;
  progressBar.style.width = `${(done / missions.length) * 100}%`;
}

function renderPrompt() {
  const formData = new FormData(promptForm);
  const prompt = [
    `Goal: ${formData.get("goal")}`,
    `Context: ${formData.get("context")}`,
    `Constraints: ${formData.get("constraints")}`,
    `Done when: ${formData.get("done")}`,
    "",
    "Please make a short plan first. Then create or edit the smallest set of files needed. Explain how I can test the result."
  ].join("\n");
  generatedPrompt.textContent = prompt;
}

function renderProjects() {
  projectGrid.innerHTML = projects
    .map(
      (project) => `
      <article class="project-card">
        <span class="tag">${project.tag}</span>
        <h3>${project.title}</h3>
        <p>${project.text}</p>
        <code>${project.prompt}</code>
      </article>
    `
    )
    .join("");
}

function renderQuiz() {
  const score = quiz.reduce((total, item, index) => total + (state.quizAnswers[index] === item.answer ? 1 : 0), 0);
  quizBox.innerHTML = `
    <p class="quiz-score">Score: ${score} of ${quiz.length}</p>
    ${quiz
      .map(
        (item, questionIndex) => `
        <div class="quiz-question">
          <strong>${questionIndex + 1}. ${item.question}</strong>
          <div class="quiz-options">
            ${item.options
              .map((option, optionIndex) => {
                const selected = state.quizAnswers[questionIndex] === optionIndex;
                const className = selected ? (optionIndex === item.answer ? " correct" : " wrong") : "";
                return `<button class="quiz-option${className}" type="button" data-question="${questionIndex}" data-option="${optionIndex}">${option}</button>`;
              })
              .join("")}
          </div>
        </div>
      `
      )
      .join("")}
  `;
}

function renderGlossary() {
  glossaryGrid.innerHTML = glossary
    .map(
      ([term, definition]) => `
      <div class="glossary-card">
        <strong>${term}</strong>
        <p>${definition}</p>
      </div>
    `
    )
    .join("");
}

chapterButtons.addEventListener("click", (event) => {
  const button = event.target.closest("[data-chapter]");
  if (!button) return;
  state.chapterIndex = Number(button.dataset.chapter);
  renderChapters();
});

document.querySelectorAll(".tab-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.tool = button.dataset.tool;
    document.querySelectorAll(".tab-button").forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    renderSetup();
  });
});

missionGrid.addEventListener("change", (event) => {
  const checkbox = event.target.closest("[data-mission]");
  if (!checkbox) return;
  state.missions[checkbox.dataset.mission] = checkbox.checked;
  localStorage.setItem("cdccKidsMissions", JSON.stringify(state.missions));
  renderMissions();
});

promptForm.addEventListener("input", renderPrompt);

copyPrompt.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(generatedPrompt.textContent);
    copyPrompt.textContent = "Copied";
    window.setTimeout(() => {
      copyPrompt.textContent = "Copy";
    }, 1200);
  } catch {
    copyPrompt.textContent = "Select text";
  }
});

quizBox.addEventListener("click", (event) => {
  const button = event.target.closest("[data-question]");
  if (!button) return;
  state.quizAnswers[Number(button.dataset.question)] = Number(button.dataset.option);
  renderQuiz();
});

renderChapters();
renderSetup();
renderMissions();
renderPrompt();
renderProjects();
renderQuiz();
renderGlossary();
