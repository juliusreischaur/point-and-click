export const opening = "Night shift. Rain. A hatch that thinks it is a bank vault.";

export function lookLine(id, state) {
  const lines = {
    nix: "That is you. Wet fox. Jacket doing its best. Face doing almost nothing.",
    mara: "A crow with a headset and the face of someone who already wrote the complaint.",
    hatch: state.hatchOpen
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
  if (id === "mara") {
    if (state.hatchOpen) {
      return "Mara: Hatch works. Do not clap. Do not make this a thing. I still have a sandwich to find.";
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
  if (id === "hatch") {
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
    mara: "Mara is not a vending machine. Talking is the better button.",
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
