export function carriesTag(state) {
  return Boolean(state.hasTag || state.heldItem === "tag" || state.selectedItem === "tag");
}

export function holdingTag(state) {
  return state.heldItem === "tag" || state.selectedItem === "tag";
}

export function lookLine(id, state) {
  if (state.scene === "home") return homeLook(id, state);
  if (state.scene === "lot") return lotLook(id);
  if (state.scene === "office") return officeLook(id);
  if (state.scene === "reception") return receptionLook(id);
  if (state.scene === "corridor") return corridorLook(id);
  if (state.scene === "garage") return garageLook(id);
  if (state.scene === "hall") return hallLook(id);
  if (state.scene === "third") return thirdLook(id);
  if (state.scene === "next") return nextLook(id);
  const lines = {
    nix: "Das bist du. Nasser Fuchs. Die Jacke gibt ihr Bestes. Das Gesicht fast nichts.",
    mara: "Eine Krähe mit Headset und dem Gesicht von jemandem, der die Beschwerde schon geschrieben hat.",
    hatch: state.maraGone
      ? "Die Luke ist offen. Mara ist schon rein. Warme Luft, und keine Krähe."
      : state.hatchOpen
        ? "Die Luke ist offen. Warme Luft kommt raus, als hätte das Gebäude gerade geseufzt."
        : "Eine Frachtluke mit rotem Leser. Das Licht blinkt, als hätte es ein persönliches Problem mit dir.",
    tag: "Ein Frachtanhänger liegt auf der Kiste und hofft, dass niemand Blickkontakt sucht.",
    crate: "Eine verbeulte Kiste. Die Schablone sagt MIT GEFÜHLEN BEHANDELN. Die Beule sagt, niemand hat das getan.",
    lamp: "Die Laterne summt ein Lied, dessen Text sie nicht kennt.",
    sign: "ERSTE SZENE. Nur Nachtfracht. Der Regen gewinnt, und er strengt sich nicht mal an.",
    puddle: "Eine Ölpfütze mit einer zerdrückten Dose. Die Pfütze wirkt stolz darauf.",
    passage: "Ein Durchgang nach links. Dahinter derselbe Regen und eine andere Wand.",
  };
  return lines[id] || "Es ist ein Ding. Der Regen ist auch ein Ding.";
}

export function talkLine(id, state) {
  if (state.scene === "home") return homeTalk(id, state);
  if (state.scene === "lot") {
    if (id === "nix") return "Fox: Da wären wir. Ein neuer Tag voller strategischer Wischmopp-Einsätze.";
    return lotLook(id);
  }
  if (state.scene === "reception") return id === "nix" ? "Fox: Empfang. Ich nicke. Das zählt als Anmeldung." : receptionLook(id);
  if (state.scene === "corridor") return id === "nix" ? "Fox: Flur. Mein Büro ist irgendwo da hinten, wo der Putzschrank atmet." : corridorLook(id);
  if (state.scene === "office") return id === "nix" ? "Fox: Mein Reich. Na ja. Der Raum mit dem Putzwagen." : "Keine Antwort.";
  if (state.scene === "garage") return id === "nix" ? "Fox: Wieder unten. Das Auto steht. Ich auch. Irgendwie." : "Keine Antwort.";
  if (state.scene === "hall") return id === "nix" ? "Fox: Vierter Stock. Die Tür kennt mich. Leider." : "Keine Antwort.";
  if (state.scene === "third") return thirdTalk(id);
  if (state.scene === "next") return nextTalk(id);
  if (id === "mara") {
    if (state.hatchOpen) {
      return "Mara: Gut. Ich geh rein. Das Sandwich-Problem löst sich nicht von selbst. Komm mit, wenn du willst. Oder nicht. Ich bin nicht deine Vorgesetzte.";
    }
    if (carriesTag(state)) {
      return "Mara: Du hast einen Anhänger gefunden. Super. Tu ihn an die Luke, bevor er Arbeitslosengeld beantragt.";
    }
    return "Mara: Die Luke klemmt. Das Magnetschloss will einen Frachtanhänger. Schau auf der Kiste. Zeug wird abgestellt. Das ist Physik. Oder Faulheit.";
  }
  if (id === "nix") {
    return "Fox: Wenn jemand fragt, ich bin in Pause. Ich bin in Pause, seit der Regen angefangen hat.";
  }
  const refusals = {
    hatch: "Die Luke redet nicht. Sie sitzt einfach da, verschlossen, wie eine sehr engagierte Tür.",
    tag: "Der Anhänger sagt nichts. Anhänger sind so. Sehr privat.",
    crate: "Die Kiste antwortet nicht. Sie ist eine Kiste. Respektier das.",
    lamp: "Die Laterne summt zurück. Du beschließt, dass das ein Nein zählt.",
    sign: "Das Schild redet nicht. Der Regen antwortet für es, und zwar schlecht.",
    puddle: "Die Pfütze sagt glup. Du nickst, als wäre das nützlich gewesen.",
    passage: "Der Durchgang antwortet nicht. Er ist ein Loch in der Wand und macht Loch-Arbeit.",
  };
  return refusals[id] || "Keine Antwort. Nur Regen.";
}

export function takeLine(id, state) {
  if (state.scene === "home") return homeTake(id);
  if (state.scene === "third") return thirdTake(id);
  if (state.scene === "next") return nextTake(id);
  if (id === "tag" && !state.tagTaken) return "Du hebst den Anhänger auf. Er ist feucht, wie alles andere in deinem Leben.";
  if (id === "tag" && state.tagTaken) return "Den Anhänger hast du schon. Er ist immer noch feucht.";
  const lines = {
    nix: "Du kannst dich nicht selbst mitnehmen. Du hast das schon einmal versucht. Die Personalabteilung hat noch das Formular.",
    mara: "Mara tritt zurück. Eine Kollegin mitzunehmen macht die Schicht länger.",
    hatch: "Die Luke hängt am Gebäude. Das Gebäude hängt an der Nacht. Lass sie.",
    crate: "Die Kiste ist schwerer als deine ganze Karriere. Sie bleibt.",
    lamp: "Die Laterne ist da oben festgeschraubt, summt noch und ist noch angestellt.",
    sign: "Das Schild ist an die Wand geschraubt. Die Schrauben wirken engagierter als du.",
    puddle: "Du kannst keine Pfütze einstecken. Theoretisch schon, aber dann hast du eine Taschenpfütze.",
    passage: "Den Durchgang nimmst du nicht mit. Du gehst hindurch.",
  };
  return lines[id] || "Das bleibt, wo es ist. Deine Taschen sind kein Lagerhaus.";
}

export function useLine(id, state) {
  if (state.scene === "home") return homeUse(id, state);
  if (state.scene === "third") return thirdUse(id, state);
  if (state.scene === "next") return nextUse(id);
  if (id === "hatch") {
    if (state.maraGone) return "Der Durchgang ist offen. Reingehen ist der nützliche Teil.";
    if (state.hatchOpen) return "Warme Luft. Die Nachtschicht ist gerade etwas weniger feststeckend und etwas seltsamer.";
    if (holdingTag(state)) {
      return "Das Schloss klickt, als hätte es sich an seinen Job erinnert. Die Luke knirscht auf. Mara tritt raus, als wäre das immer der Plan gewesen.";
    }
    return "Der Leser blinkt. Er will einen Anhänger. Er wird weiter blinken. Er hat sonst nichts vor.";
  }
  if (holdingTag(state)) {
    const tagFails = {
      mara: "Mara schaut auf den Anhänger, dann auf dich. Tu ihn an die Luke. Ich bin keine Tür.",
      nix: "Du tippst den Anhänger an deine Jacke. Nichts passiert. Mode bleibt ungeschlagen.",
      crate: "Der Anhänger öffnet die Kiste nicht. Die Kiste tut nicht mal so, als wäre sie eine Tür.",
      lamp: "Du hältst den Anhänger an die Laterne. Die Laterne summt weiter. Der Anhänger bleibt ein Anhänger.",
      sign: "Das Schild lässt sich nicht scannen. Es ist ein Schild. Es hat einen Job, und das ist er nicht.",
      puddle: "Du tauchst den Anhänger in die Pfütze. Jetzt ist es ein nasser Anhänger. Fortschritt, irgendwie.",
      tag: "Der Anhänger kann sich nicht selbst benutzen. Du versuchst es trotzdem. Er bleibt ein Rechteck.",
      passage: "Der Anhänger öffnet den Durchgang nicht. Der Durchgang war schon offen.",
    };
    return tagFails[id] || "Der Frachtanhänger macht dort nichts Nützliches.";
  }
  const fails = {
    mara: "Mara ist kein Automat. Reden funktioniert besser.",
    nix: "Du klopfst deine Taschen ab. Immer noch ein Fuchs. Immer noch hier.",
    crate: "Du schiebst die Kiste. Sie bewegt sich einen dramatischen Zentimeter und beschwert sich dann bei der Schwerkraft.",
    lamp: "Du kommst nicht an die Laterne. Sie summt, selbstzufrieden über den Höhenunterschied.",
    sign: "Du tippst das Schild an. Ein Farbfetzen springt ab.",
    puddle: "Du stupst die Pfütze an. Sie kräuselt sich, unbeeindruckt.",
    tag: "Den Anhänger benutzen heißt, ihn zuerst aufzuheben. Der Anhänger läuft nicht zu dir.",
    passage: "Der Durchgang ist offen. Hindurchgehen ist der nützliche Teil.",
  };
  return fails[id] || "Das klappt nicht. Der Regen macht weiter, natürlich.";
}

export function walkLine(name) {
  if (!name) return "Du gehst. Der Boden ist nass. Deine Schuhe haben eine Meinung.";
  return `Du gehst zu ${name}.`;
}

export const nothingThere = "Nichts da. Nur Regen, und dahinter noch mehr Regen.";
export const tagTakenStatus = "Frachtanhänger in der Hand. Er ist feucht und urteilt weiter.";
export const hatchOpenStatus = "Luke offen. Die Nacht steckt etwas weniger fest.";
export const tagSelected = "Frachtanhänger in der Hand. Du kannst ihn behalten oder in den Rucksack legen.";
export const tagPutAway = "Frachtanhänger im Rucksack. Er ist da drin immer noch feucht.";
export const tagPutLabel = "Frachtanhänger in den Rucksack legen";
export const soundHint = "Tipp oder klick einmal, damit der Ton startet.";
export const maraBlocksDoor = "Mara steht noch im Durchgang. Rede zuerst mit ihr.";
export const thirdNothing = "Nichts da. Nur Regen, und die Wand macht weiter.";

export function spokenText(text) {
  return String(text || "").replace(/^(Mara|Fox|Laborantin):\s*/, "");
}

function spokenChoice(label, reply, extra = {}) {
  const lines = [{ who: "nix", text: label }];
  for (const text of reply) lines.push({ who: "mara", text });
  return { label, lines, ...extra };
}

function nevermindChoice() {
  return { label: "Vergiss es.", nevermind: true, lines: [] };
}

export function laborChoices(state) {
  const smoke = state.smoke;
  if (smoke && smoke.phase && smoke.phase !== "done") {
    return null;
  }
  return [
    {
      label: "Hast du eine Zigarette?",
      lines: [
        { who: "nix", text: "Hast du eine Zigarette?" },
        { who: "labor", text: "Eine. Mehr hab ich nicht." },
      ],
      askCigarette: true,
    },
    {
      label: "Was schaust du?",
      lines: [
        { who: "nix", text: "Was schaust du?" },
        { who: "labor", text: "Nichts Wichtiges. Pause." },
      ],
    },
    nevermindChoice(),
  ];
}

export function laborBusyLine(state) {
  const phase = state.smoke?.phase;
  if (phase === "smoking" || phase === "toss") return "Du rauchst doch schon.";
  if (phase && phase !== "done") return "Warte. Die eine ist schon draußen.";
  return "Pause. Die Zigarette bleibt in der Hand. Das Handy auch.";
}

export function maraChoices(state) {
  if (state.scene === "next") {
    return [
      spokenChoice("Schon Glück mit dem Mittagessen?", [
        "Kein Sandwich.",
        "Da ist eine Kühlbox, ein Klemmbrett und eine Pflanze, die angestellt wirkt.",
        "Der Rest der Nacht ist noch unentschieden.",
      ]),
      spokenChoice("Ich schau nur kurz rein.", ["Notiert. Die Kühlbox ist immer noch leer."]),
      nevermindChoice(),
    ];
  }
  if (state.hatchOpen) {
    return [
      spokenChoice(
        "Du kannst reingehen.",
        [
          "Gut. Ich geh rein.",
          "Das Sandwich-Problem löst sich nicht von selbst.",
          "Komm mit, wenn du willst. Oder nicht. Ich bin nicht deine Vorgesetzte.",
        ],
        { leave: true },
      ),
      spokenChoice("Warte kurz.", ["Die Luke ist offen. Ich geh trotzdem rein."], { leave: true }),
      nevermindChoice(),
    ];
  }
  if (carriesTag(state)) {
    return [
      spokenChoice("Ich hab einen Anhänger gefunden.", ["Super. Tu ihn an die Luke, bevor er Arbeitslosengeld beantragt."]),
      spokenChoice("Und jetzt?", ["Die Luke. Der Anhänger. Das ist die ganze Nacht."]),
      nevermindChoice(),
    ];
  }
  return [
    spokenChoice("Was ist mit der Luke los?", [
      "Die Luke klemmt.",
      "Das Magnetschloss will einen Frachtanhänger.",
      "Schau auf der Kiste. Zeug wird abgestellt. Das ist Physik. Oder Faulheit.",
    ]),
    spokenChoice("Brauchst du Hilfe?", ["Finde einen Frachtanhänger. Dann können wir über Hilfe reden."]),
    nevermindChoice(),
  ];
}

export function useTalk(id, state) {
  if (id !== "mara" || state.maraGone) return null;
  if (state.scene === "next") {
    return [
      { who: "nix", text: "Könnte der Anhänger hier drin helfen?" },
      { who: "mara", text: "Nicht hier drin. Die Kühlbox ist leer, und ich bin keine Tür." },
    ];
  }
  if (carriesTag(state)) {
    return [
      { who: "nix", text: "Ich hab einen Frachtanhänger gefunden." },
      { who: "mara", text: "Tu ihn an die Luke. Ich bin keine Tür." },
    ];
  }
  return [
    { who: "nix", text: "Kann ich das bei dir benutzen?" },
    { who: "mara", text: "Reden funktioniert besser. Ich bin kein Automat." },
  ];
}

function nextLook(id) {
  const lines = {
    nix: "Immer noch du. Etwas weniger beregnet. Immer noch im Dienst.",
    mara: "Mara ist drinnen, Headset noch auf, und bereut die Einladung schon.",
    door: "Der Weg zurück in den Regen. Der Regen wirkt begeistert.",
    cooler: "Eine Kühlbox mit einem Zettel: DIE ZUKUNFT NICHT ESSEN.",
    clipboard: "Auf dem Klemmbrett steht NACHTSCHICHT, dann eine Kritzelei von einer Luke, die einen schlechten Tag hat.",
    plant: "Eine Pflanze in einer Tasse. Ihr geht es besser als der Schicht.",
  };
  return lines[id] || "Es ist ein Ding. Der Regen ist draußen und ist auch ein Ding.";
}

function nextTalk(id) {
  if (id === "mara") {
    return "Mara: Kein Sandwich. Da ist eine Kühlbox, ein Klemmbrett und eine Pflanze, die angestellt wirkt. Der Rest der Nacht ist noch unentschieden.";
  }
  if (id === "nix") return "Fox: Drinnen ist es wärmer. Das ist das Netteste, was ich dazu sagen kann.";
  const refusals = {
    door: "Die Tür plaudert nicht. Sie steht einfach offen und macht Türarbeit.",
    cooler: "Die Kühlbox brummt. Sie hat das schon gehört.",
    clipboard: "Das Klemmbrett hat keinen Kommentar. Klemmbretter haben selten einen.",
    plant: "Die Pflanze antwortet nicht. Sie betreibt Fotosynthese, was nah dran ist.",
  };
  return refusals[id] || "Keine Antwort. Nur die Kühlbox brummt.";
}

function nextTake(id) {
  const lines = {
    nix: "Du kannst dich nicht selbst mitnehmen. Der Papierkram wäre drinnen schlimmer.",
    mara: "Mara tritt zurück. Eine Kollegin mitzunehmen macht die Schicht immer noch länger.",
    door: "Die Tür bleibt. Sie macht einen wichtigen Job, nämlich Tür sein.",
    cooler: "Die Kühlbox ist festgeschraubt. Ehrgeiz ist kein Werkzeug.",
    clipboard: "Du lässt das Klemmbrett liegen. Papierkram beißt.",
    plant: "Die Pflanze bleibt in der Tasse. Sie hat eine bessere Anwesenheit als du.",
  };
  return lines[id] || "Das bleibt, wo es ist.";
}

function nextUse(id) {
  const lines = {
    nix: "Du klopfst deine Taschen ab. Immer noch ein Fuchs. Immer noch drinnen.",
    mara: "Mara ist kein Automat. Reden funktioniert immer noch besser.",
    door: "Die Tür ist schon offen. Sie zu benutzen heißt, hindurchzugehen.",
    cooler: "Du öffnest die Kühlbox. Kalte Luft. Kein Sandwich. Ein einsames Kühlpack beschwert sich.",
    clipboard: "Du blätterst um. Es ist noch eine Kritzelei der Luke.",
    plant: "Du stupst die Pflanze an. Sie bleibt eine Pflanze, und das ist der ganze Plan.",
  };
  return lines[id] || "Das klappt nicht. Die Kühlbox brummt weiter.";
}

function thirdLook(id) {
  const lines = {
    nix: "Immer noch du. Immer noch nass. Immer noch auf der falschen Seite der Pause.",
    passage: "Der Weg zurück. Die Luke wartet, unbeeindruckt.",
    pallets: "Gestapelte Paletten. Jemand hat Ordnung versucht und dann aufgehört.",
    bin: "Eine Tonne mit Deckel. Der Deckel hat den Kampf verloren.",
    drain: "Ein Abfluss, der mehr Regen schluckt, als er versprochen hat.",
    pipe: "Ein Rohr an der Wand. Es tropft im Takt, den der Regen vorgibt.",
  };
  return lines[id] || "Es ist ein Ding. Der Regen ist auch hier ein Ding.";
}

function thirdTalk(id) {
  if (id === "nix") return "Fox: Weiter draußen ist es nicht trockener. Das überrascht niemanden.";
  const refusals = {
    passage: "Der Durchgang plaudert nicht. Er steht offen und macht Durchgangsarbeit.",
    pallets: "Die Paletten antworten nicht. Holz ist so.",
    bin: "Die Tonne sagt nichts. Der Deckel klappert, und das zählt nicht als Gespräch.",
    drain: "Der Abfluss gluckert. Du beschließt, dass das kein Ja ist.",
    pipe: "Das Rohr tropft zurück. Du nickst, als wäre das eine Antwort.",
  };
  return refusals[id] || "Keine Antwort. Nur Regen.";
}

function thirdTake(id) {
  const lines = {
    nix: "Du kannst dich nicht selbst mitnehmen. Der Regen hätte Fragen.",
    passage: "Den Durchgang nimmst du nicht mit. Du gehst hindurch.",
    pallets: "Die Paletten sind schwerer als deine Schicht. Sie bleiben.",
    bin: "Die Tonne bleibt. Deine Taschen sind kein Müllplatz.",
    drain: "Du kannst keinen Abfluss einstecken. Theoretisch schon, aber dann fehlt der Abfluss.",
    pipe: "Das Rohr ist an die Wand geschraubt. Die Schrauben wirken überzeugter als du.",
  };
  return lines[id] || "Das bleibt, wo es ist.";
}

function thirdUse(id, state) {
  if (holdingTag(state)) {
    const tagFails = {
      nix: "Du tippst den Anhänger an deine Jacke. Nichts passiert. Mode bleibt ungeschlagen.",
      passage: "Der Anhänger öffnet den Durchgang nicht. Der Durchgang war schon offen.",
      pallets: "Der Anhänger macht die Paletten nicht leichter.",
      bin: "Du hältst den Anhänger an die Tonne. Die Tonne bleibt eine Tonne.",
      drain: "Du hältst den Anhänger über den Abfluss. Er bleibt ein Anhänger, nur näher am Abfluss.",
      pipe: "Der Anhänger lässt sich nicht ans Rohr scannen. Das Rohr hat andere Sorgen.",
    };
    return tagFails[id] || "Der Frachtanhänger macht dort nichts Nützliches.";
  }
  const fails = {
    nix: "Du klopfst deine Taschen ab. Immer noch ein Fuchs. Immer noch hier.",
    passage: "Der Durchgang ist offen. Hindurchgehen ist der nützliche Teil.",
    pallets: "Du schiebst die Paletten. Sie rücken einen Zentimeter und bleiben Paletten.",
    bin: "Du klappst den Deckel. Er fällt wieder schief zu.",
    drain: "Du stupst den Abfluss an. Er schluckt weiter Regen.",
    pipe: "Du klopfst ans Rohr. Es tropft weiter, unbeeindruckt.",
  };
  return fails[id] || "Das klappt nicht. Der Regen macht weiter, natürlich.";
}

export const homeNothing = "Nichts da. Fox schaut trotzdem kurz hin.";
export const homeWalk = "Du schlurfst durch dein Schlafzimmer.";
export const homeWalkAwake = "Du gehst durch dein Schlafzimmer.";
export const lotWalk = "Du gehst über den Parkplatz.";
export const officeWalk = "Du gehst durch das Hausmeisterbüro.";
export const garageWalk = "Du gehst durch die Tiefgarage.";
export const hallWalk = "Du gehst durch den Hausflur.";
export const officeNothing = "Nichts da. Fox schaut trotzdem kurz hin.";
export const garageNothing = "Nichts da. Nur Beton und ein bisschen Öl.";
export const hallNothing = "Nichts da. Der Flur bleibt ein Flur.";
export const badgeTaken = "Du hebst deinen Dienstausweis auf. Darauf steht HAUSMEISTER. Fox hätte lieber STRATEGE gelesen.";
export const badgeTakenStatus = "Dienstausweis in der Hand.";
export const badgeSelected = "Dienstausweis in der Hand. Du kannst ihn behalten oder in den Rucksack legen.";
export const badgePutAway = "Dienstausweis im Rucksack.";
export const badgePutLabel = "Dienstausweis in den Rucksack legen";
export const badgeLabel = "Dienstausweis";
export const coffeeDrunk = "Fox kippt den Kaffee runter und wirft die Tasse in die Ecke. Er ist jetzt wach. Das ist alles.";
export const coffeeAgain = "Die Kaffeemaschine ist leer. Die Tasse liegt in der Ecke.";
export const homeDoorCoffee = "Ohne Kaffee schafft Fox es nicht mal bis zur Tür.";
export const homeDoorLocked = "Ohne Dienstausweis lässt dich der Konzern nicht rein. Er liegt noch hier im Schlafzimmer.";
export const homeDoorOpen = "Die Tür ist offen. Als Nächstes zieht Fox sich für die Arbeit an. Danach geht es zum Konzern.";
export const homeDoorAlready = "Die Tür steht offen. Erst anziehen, dann zur Arbeit.";
export const lampTurnedOn = "Fox knipst die Lampe an. Jetzt sieht er wenigstens, wie müde er ist.";
export const lampTurnedOff = "Fox macht die Lampe wieder aus. So sieht er wenigstens nichts mehr.";
export const mirrorDone = "Fox versucht einen klugen Blick. Der Spiegel zeigt einen müden, leeren Fuchs in Boxershorts.";

export const mirrorDressed = "Fox versucht einen klugen Blick. Der Spiegel zeigt einen müden, leeren Fuchs im Overall.";
export const phoneTaken = "Du nimmst dein Handy von der Ladestation. Keine neuen Nachrichten. Fox hatte auch keine erwartet.";
export const phoneTakenStatus = "Handy in der Hand.";
export const phoneSelected = "Handy in der Hand. Du kannst es behalten oder in den Rucksack legen.";
export const phonePutAway = "Handy im Rucksack.";
export const phonePutLabel = "Handy in den Rucksack legen";
export const phoneLabel = "Handy";
export const cupboardDressed = "Fox zieht den abgetragenen blauen Overall und die schwarzen Arbeitsschuhe an. Bereit für die Arbeit. Irgendwie.";
export const cupboardAgain = "Fox ist schon angezogen. Mehr Arbeitskleidung hat der Kleiderschrank nicht.";

export function carriesBadge(state) {
  return Boolean(state.hasBadge || state.heldItem === "badge" || state.selectedItem === "badge");
}

function homeLook(id, state) {
  const lines = {
    nix: "Das ist Fox. Hausmeister. Möchte als kluger Fuchs gelten. Gerade ist ihm das ziemlich egal.",
    bed: "Dein Bett. Fox würde sich gern wieder hinlegen. Für immer.",
    phone: phoneTaken,
    cupboard: state.dressed ? cupboardAgain : "Ein Kleiderschrank. Darin wartet Fox' Arbeitskleidung.",
    books: "Dicke Bücher für Besucher. Gelesen hat Fox die Rückseiten. Irgendwann mal.",
    coffee: state.coffeeDrunk ? coffeeAgain : "Eine kleine smarte Kaffeemaschine. Das Einzige, was Fox gerade noch braucht.",
    mirror: state.mirrorUsed
      ? "Der smarte Spiegel zeigt IQ ?. Fox zuckt nicht mal."
      : "Ein smarter Spiegel. Er zeigt die Uhrzeit. Fox sieht sie. Na ja.",
    desklamp: state.lampOn ? "Eine kleine Lampe auf der Kommode. Sie ist an." : "Eine kleine Lampe auf der Kommode. Sie ist aus.",
    badge: "Dein Dienstausweis hängt an der Wand. Ohne ihn kommst du nicht in den Konzern.",
    exit: state.exitOpen ? homeDoorAlready : "Die Tür mit dem smarten Schloss. Dahinter geht es zur Arbeit.",
  };
  return lines[id] || "Es ist ein Ding in deinem Schlafzimmer.";
}

function homeTalk(id, state) {
  if (id === "nix") {
    if (!state.coffeeDrunk) return "Fox: Kaffee. Ich brauch erst Kaffee.";
    if (state.exitOpen && state.dressed) return "Fox: Na gut. Dann halt Arbeit.";
    if (state.exitOpen) return "Fox: Na gut. Anziehen. Dann Arbeit.";
    return "Fox: Kaffee ist drin. Und jetzt halt der Tag.";
  }
  return "Keine Antwort.";
}

function homeTake(id) {
  if (id === "badge") return badgeTaken;
  if (id === "phone") return phoneTaken;
  return "Das bleibt, wo es ist.";
}

function homeUse(id, state) {
  if (id === "mirror") return state.dressed ? mirrorDressed : mirrorDone;
  if (id === "cupboard") return state.dressed ? cupboardAgain : cupboardDressed;
  if (id === "coffee") return state.coffeeDrunk ? coffeeAgain : coffeeDrunk;
  if (id === "desklamp") return state.lampOn ? lampTurnedOff : lampTurnedOn;
  if (id === "exit") {
    if (state.exitOpen) return homeDoorAlready;
    if (!state.coffeeDrunk) return homeDoorCoffee;
    return carriesBadge(state) ? homeDoorOpen : homeDoorLocked;
  }
  return homeLook(id, state);
}

function lotLook(id) {
  const lines = {
    nix: "Das ist Fox. Angekommen. Begeistert ist er nicht.",
    car: "Fox' Auto hat sich selbst eingeparkt. Es fährt besser als er und weiß das auch.",
    charger: "Eine Ladesäule. Sie lädt schneller auf als Fox.",
    entrance: "Der Haupteingang. Dahinter sitzt der Empfang, und irgendwo dahinter Fox' Büro.",
    labor: "Pause. Die Zigarette bleibt in der Hand. Das Handy auch.",
  };
  return lines[id] || "Es ist ein Ding auf dem Parkplatz.";
}

function receptionLook(id) {
  const lines = {
    nix: "Das ist Fox. Am Empfang. Der Tresen ist höher als seine Geduld.",
    empfang: "Empfang: Ausweis gesehen. Büro ist den Flur runter, links am Ende. Mehr steht heute nicht auf dem Plan.",
    flur: "Der Flur in den Seitenflügel. Dahinter liegt das Hausmeisterbüro.",
    ausgang: "Die Glastür zurück auf den Parkplatz.",
  };
  return lines[id] || "Es ist ein Ding am Empfang.";
}

function corridorLook(id) {
  const lines = {
    nix: "Das ist Fox. Im Flur. Die Lampen summen, als hätten sie auch Frühschicht.",
    empfang: "Zurück zum Empfang.",
    buero: "Die Tür zum Hausmeisterbüro. Dahinter wartet der Putzwagen.",
  };
  return lines[id] || "Es ist ein Ding im Flur.";
}

function officeLook(id) {
  const lines = {
    nix: "Das ist Fox. Im Hausmeisterbüro. Beeindruckt ist er nicht.",
    window: "Durch das Fenster sieht man den Parkplatz. Das Auto steht noch da. Es hat keinen Termin.",
    cart: "Ein Putzwagen. Mopp, Eimer, und ein Lappen, der mehr erlebt hat als Fox.",
    desk: "Ein kleiner Schreibtisch. Der Stapel Zettel hat gewonnen, ohne sich anzustrengen.",
    coffee: "Kalter Kaffee in einer Tasse. Fox lässt ihn stehen. Heute reicht einer.",
    overalls: "Ein zweiter Overall hängt am Haken. Er riecht nach Chlor und Feierabend.",
    shoes: "Ersatzschuhe unter dem Overall. Abgelaufen, aber immer noch schwarz.",
    keypad: "Das smarte Schloss kennt Fox. Begeistert ist es davon nicht.",
    door: "Die Tür zurück in den Flur. Dahinter liegt der Empfang, und draußen der Parkplatz.",
  };
  return lines[id] || "Es ist ein Ding im Hausmeisterbüro.";
}

function garageLook(id) {
  const lines = {
    nix: "Das ist Fox. Wieder in der Tiefgarage. Müde ist er nicht mehr. Begeistert auch nicht.",
    elevator: "Der Aufzug. Er fährt hoch zu Fox' Wohnung.",
    car: "Fox' Auto. Es hat ihn hergebracht und würde auch wieder wegfahren.",
    ramp: "Die Ausfahrt. Draußen liegt die Straße, und irgendwo dahinter der Konzern.",
  };
  return lines[id] || "Es ist ein Ding in der Tiefgarage.";
}

function hallLook(id) {
  const lines = {
    nix: "Das ist Fox. Im Hausflur vor seiner Wohnung.",
    door: "Fox' Wohnungstür. Dahinter wartet das Schlafzimmer.",
    board: "Ein schwarzes Brett. Zettel von Leuten, die etwas wollen. Fox will vor allem rein.",
    elevator: "Der Aufzug. Er fährt runter in die Tiefgarage.",
  };
  return lines[id] || "Es ist ein Ding im Hausflur.";
}
