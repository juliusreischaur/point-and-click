export const opening = "Night shift. Rain. A hatch that thinks it is a bank vault.";

export function lookLine(id, state) {
  if (state.scene === "next") return nextLook(id);
  const lines = {
    nix: "That is you. Wet fox. Jacket doing its best. Face doing almost nothing.",
    mara: "A crow with a headset and the face of someone who already wrote the complaint.",
    hatch: state.maraGone
      ? "The hatch is open. Mara already went in. Warm air, and no crow."
      : state.hatchOpen
        ? "The hatch is open. Warm air comes out like the building just sighed."
        : "A freight hatch with a red reader. The light is blinking like it has a personal problem with you.",
    tag: "A freight tag lying face-down in the runoff, hoping nobody makes eye contact.",
    crate: "A dented crate. The stencil says HANDLE WITH FEELINGS. The dent says nobody did.",
    lamp: "The lamp is buzzing a song it does not know the words to.",
    sign: "FIRST SCENE. Night freight only. The rain is winning, and it is not even trying.",
    puddle: "An oil puddle with a crushed tin in it. The puddle looks proud of this.",
  };
  return lines[id] || "It is a thing. The rain is also a thing.";
}

export function talkLine(id, state) {
  if (state.scene === "next") return nextTalk(id);
  if (id === "mara") {
    if (state.hatchOpen) {
      return "Mara: Fine. I am going in. The sandwich situation will not solve itself. Follow if you want. Or do not. I am not your supervisor.";
    }
    if (state.hasTag) {
      return "Mara: You found a tag. Great. Put it on the hatch before it files for unemployment.";
    }
    return "Mara: Hatch is stuck. Mag-lock wants a freight tag. Check the runoff. Stuff falls. That is physics. Or laziness.";
  }
  if (id === "nix") {
    return "Nix: If anyone asks, I am on break. I have been on break since the rain started.";
  }
  const refusals = {
    hatch: "The hatch does not talk. It just sits there, locked, like a very committed door.",
    tag: "The tag says nothing. Tags are like that. Very private.",
    crate: "The crate does not reply. It is a crate. Respect that.",
    lamp: "The lamp buzzes back. You decide that counts as a no.",
    sign: "The sign does not talk. The rain answers for it, badly.",
    puddle: "The puddle says glup. You nod like that was useful.",
  };
  return refusals[id] || "No answer. Just rain.";
}

export function takeLine(id, state) {
  if (state.scene === "next") return nextTake(id);
  if (id === "tag" && !state.tagTaken) return "You pocket the tag. It is damp, like everything else in your life.";
  if (id === "tag" && state.tagTaken) return "The tag is already in your pocket, being damp on purpose.";
  const lines = {
    nix: "You cannot take yourself. You already tried that once. HR still has the form.",
    mara: "Mara steps back. Taking a coworker is how shifts get longer.",
    hatch: "The hatch is attached to the building. The building is attached to the night. Leave it.",
    crate: "The crate is heavier than your whole career. It stays.",
    lamp: "The lamp is bolted up there, still buzzing, still employed.",
    sign: "The sign is screwed to the wall. The screws look more committed than you are.",
    puddle: "You cannot pocket a puddle. You can, technically, but then you have a pocket puddle.",
  };
  return lines[id] || "That stays where it is. Your pockets are not a warehouse.";
}

export function useLine(id, state) {
  if (state.scene === "next") return nextUse(id);
  if (id === "hatch") {
    if (state.maraGone) return "The doorway is open. Walking in is the useful part.";
    if (state.hatchOpen) return "Warm air. The night shift just got a little less stuck, and a little more weird.";
    if (state.hasTag || state.selectedItem === "tag") {
      return "The lock clicks like it just remembered its job. The hatch grinds open. Mara steps out like this was always the plan.";
    }
    return "The reader blinks. It wants a tag. It will keep blinking. It has nothing else going on.";
  }
  if (state.selectedItem === "tag") {
    const tagFails = {
      mara: "Mara looks at the tag, then at you. Put it on the hatch. I am not a door.",
      nix: "You tap the tag on your jacket. Nothing happens. Fashion remains undefeated.",
      crate: "The tag does not open the crate. The crate is not even pretending to be a door.",
      lamp: "You hold the tag up to the lamp. The lamp keeps buzzing. The tag remains a tag.",
      sign: "The sign does not scan. It is a sign. It has one job, and this is not it.",
      puddle: "You dip the tag in the puddle. Now it is a wet tag. Progress, sort of.",
      tag: "The tag cannot use itself. You try anyway. It stays a rectangle.",
    };
    return tagFails[id] || "The freight tag does not do anything useful there.";
  }
  const fails = {
    mara: "Mara is not a vending machine. Talking works better.",
    nix: "You pat your pockets. Still a fox. Still here.",
    crate: "You shove the crate. It moves one dramatic inch and then files a complaint with gravity.",
    lamp: "You cannot reach the lamp. It buzzes, smug about the height difference.",
    sign: "You tap the sign. A flake of paint jumps ship.",
    puddle: "You poke the puddle. It ripples, unimpressed.",
    tag: "Using the tag means picking it up first. The tag is not going to walk over.",
  };
  return fails[id] || "That does not work. The rain keeps going, because of course it does.";
}

export function walkLine(name) {
  if (!name) return "Walking. The floor is wet. Your shoes have opinions.";
  return `Walking to ${name}.`;
}

export const nothingThere = "Nothing there. Just rain, and more rain behind it.";
export const tagTakenStatus = "Freight tag taken. It is still judging you from the pocket.";
export const hatchOpenStatus = "Hatch opened. The night is slightly less stuck.";
export const tagSelected = "Freight tag selected. Click the hatch, unless you want to bother a puddle.";
export const tagPutAway = "Freight tag put away. It is still damp in there.";
export const soundHint = "Tap or click once to start sound.";
export const maraGoneLine = "Mara goes through the hatch. The doorway stays open.";
export const maraBlocksDoor = "Mara is still in the doorway. Talk to her first.";
export const nextOpening = "Inside. The rain is outside now, which is a promotion for the rain.";
export const backOutside = "Back in the rain. The night shift did not get shorter.";

export function spokenText(text) {
  return String(text || "").replace(/^(Mara|Nix):\s*/, "");
}

function spokenChoice(label, reply, extra = {}) {
  const lines = [{ who: "nix", text: label }];
  for (const text of reply) lines.push({ who: "mara", text });
  return { label, lines, ...extra };
}

export function maraChoices(state) {
  if (state.scene === "next") {
    return [
      spokenChoice("Any luck with lunch?", [
        "No sandwich.",
        "There is a cooler, a clipboard, and a plant that looks employed.",
        "The rest of the night is still undecided.",
      ]),
      spokenChoice("Just checking in.", ["Noted. The cooler is still empty."]),
    ];
  }
  if (state.hatchOpen) {
    return [
      spokenChoice(
        "You can go in.",
        [
          "Fine. I am going in.",
          "The sandwich situation will not solve itself.",
          "Follow if you want. Or do not. I am not your supervisor.",
        ],
        { leave: true },
      ),
      spokenChoice("Wait a second.", ["The hatch is open. I am still going in."], { leave: true }),
    ];
  }
  if (state.hasTag) {
    return [
      spokenChoice("I found a tag.", ["Great. Put it on the hatch before it files for unemployment."]),
      spokenChoice("What now?", ["The hatch. The tag. That is the whole night."]),
    ];
  }
  return [
    spokenChoice("What is wrong with the hatch?", [
      "Hatch is stuck.",
      "Mag-lock wants a freight tag.",
      "Check the runoff. Stuff falls. That is physics. Or laziness.",
    ]),
    spokenChoice("Need a hand?", ["Find a freight tag. Then we can talk about hands."]),
    spokenChoice("Never mind.", ["Suit yourself. The hatch is still stuck."]),
  ];
}

export function useTalk(id, state) {
  if (id !== "mara" || state.maraGone) return null;
  if (state.scene === "next") {
    return [
      { who: "nix", text: "Could this tag help in here?" },
      { who: "mara", text: "Not in here. The cooler is empty, and I am not a door." },
    ];
  }
  if (state.selectedItem === "tag" || state.hasTag) {
    return [
      { who: "nix", text: "I found a freight tag." },
      { who: "mara", text: "Put it on the hatch. I am not a door." },
    ];
  }
  return [
    { who: "nix", text: "Can I use this on you?" },
    { who: "mara", text: "Talking works better. I am not a vending machine." },
  ];
}

function nextLook(id) {
  const lines = {
    nix: "Still you. Slightly less rained on. Still on the clock.",
    mara: "Mara is inside, headset still on, already regretting the invitation.",
    door: "The way back to the rain. The rain looks thrilled.",
    cooler: "A cooler with a sticky note: DO NOT EAT THE FUTURE.",
    clipboard: "The clipboard says NIGHT SHIFT, then a doodle of a hatch having a bad day.",
    plant: "A plant in a mug. It is doing better than the shift.",
  };
  return lines[id] || "It is a thing. The rain is outside being a thing.";
}

function nextTalk(id) {
  if (id === "mara") {
    return "Mara: No sandwich. There is a cooler, a clipboard, and a plant that looks employed. The rest of the night is still undecided.";
  }
  if (id === "nix") return "Nix: Inside is warmer. That is the nicest thing I can say about it.";
  const refusals = {
    door: "The door does not chat. It just stands open, doing door work.",
    cooler: "The cooler hums. It has heard this before.",
    clipboard: "The clipboard has no comment. Clipboards rarely do.",
    plant: "The plant does not answer. It photosynthesizes, which is close.",
  };
  return refusals[id] || "No answer. Just the cooler humming.";
}

function nextTake(id) {
  const lines = {
    nix: "You cannot take yourself. The paperwork would be worse indoors.",
    mara: "Mara steps back. Taking a coworker is still how shifts get longer.",
    door: "The door stays. It is doing an important job, which is being a door.",
    cooler: "The cooler is bolted down. Ambition is not a tool.",
    clipboard: "You leave the clipboard. Paperwork bites.",
    plant: "The plant stays in the mug. It has a better attendance record than you.",
  };
  return lines[id] || "That stays where it is.";
}

function nextUse(id) {
  const lines = {
    nix: "You pat your pockets. Still a fox. Still indoors.",
    mara: "Mara is not a vending machine. Talking still works better.",
    door: "The door is already open. Using it means walking through it.",
    cooler: "You open the cooler. Cold air. No sandwich. One lonely ice pack files a complaint.",
    clipboard: "You flip a page. It is another doodle of the hatch.",
    plant: "You poke the plant. It remains a plant, which is the whole plan.",
  };
  return lines[id] || "That does not work. The cooler keeps humming.";
}
