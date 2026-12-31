# The first scene

A browser point-and-click adventure with animal characters and art drawn in the game. The story is only a thin hook and can change later.

You are **Fox**, a fox who works as a janitor at a large corporation and would like to be seen as a smart fox. The game is set in 2030 and opens with a short cutscene of Fox waking up to his phone alarm in his bedroom. He gets up tired and indifferent in boxer shorts. It is 6:30 and still dark, so turn on the lamp on the dresser. Tap it again to turn it off. Drink coffee from the machine, look around, check the mirror, pick up the smartphone and the work badge, get dressed for work at the clothes cupboard, and open the door toward work. Once he is ready, Fox takes the elevator down to the underground garage and gets into his self-driving car. On the center display, choose **Arbeit** and then **Fahrt starten**. The car drives out of the garage, weaves through traffic, and parks itself at the corporation, where Fox steps out and you can walk around the parking lot. A lab worker is already there on a cigarette break. The cigarette stays in hand between drags, the phone stays in the other hand, and answers come only when clicked. Fox can ask her for a cigarette. After five drags Fox tosses it away, and you can still walk around while Fox smokes. From the lot he goes in through the main entrance, past the reception, and along the wing corridor to his office, then back out the same way. He can also get back into the car, choose **Zuhause**, press **Fahrt starten**, and ride home to the apartment garage, then take the elevator up to the hallway and go back into the bedroom.

After Fox finishes his coffee he looks a bit more awake, walks at a normal pace, and no longer yawns or scratches. In the car, tapping the destination or **Fahrt starten** shows his hand pressing the screen, and the button reacts as soon as the hand touches it.

At the start you can choose **Normal** or **Playtester**. Normal plays the wake-up and a fresh morning. Playtester starts Fox already dressed, with coffee drunk, the badge and the phone taken, and ready to leave for work. In Playtester, starting the car trip skips the drive: Fox arrives at the corporation lot or back in the apartment garage, ready to keep testing. Normal still plays the drive to work and the drive home.

The earlier outdoor and indoor scenes are still in the game. Open [https://juliusreischaur.github.io/point-and-click/?start=draussen](https://juliusreischaur.github.io/point-and-click/?start=draussen) to play them. There, a crow named **Mara** is stuck behind a jammed freight hatch, and a freight tag on the wet concrete can change that.

This build runs entirely in the browser. There is no backend.

Play it in the browser: [https://juliusreischaur.github.io/point-and-click/](https://juliusreischaur.github.io/point-and-click/)

The asset inspector is at [https://juliusreischaur.github.io/point-and-click/inspector.html](https://juliusreischaur.github.io/point-and-click/inspector.html). The game also links to it from **Assets**.

On a phone held upright, the game waits and shows “Turn phone to play.” After the phone is sideways, the scene uses the full play area. Sound, the three-dots menu, and Inventory float over the scene. The layout keeps clear of the camera notch and the other screen edges in both portrait and landscape. The title and hint line are gone so that space goes back to the game. The scene keeps its shape, with black bars only if the shape still needs them. Dialogue stays visible. Turning back to portrait pauses the game and shows the turn message again. On a computer, the game rectangle fills the browser window by default, keeps its shape, and uses black bars where needed. The backpack and the other floating buttons sit on that rectangle.

On an iPhone or iPad in the browser, a prominent guide shows the Share button and Add to Home Screen, then asks you to open the game from that icon. On Android, the guide shows the browser menu and Add to Home screen or Install app, then asks you to open the game from that icon. The guide is the first screen when the game is not already running from the Home Screen, including before the rotate prompt. After it is dismissed, an upright phone still asks you to turn to landscape. The guide stays hidden when the game is already running from the Home Screen.

Opening Assets stops the game sounds. The inspector stays silent until Play, and Play stops the previous sound before the next one starts.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://127.0.0.1:5173`).

Production build:

```bash
npm run build
npm run preview
```

## How to play

- Tap a character to talk. Tap notes, a puddle, or other scenery to look. Tap the freight tag on the ground to pick it up. Tap the floor to walk. If the target is far away, Fox walks up to it first, then talks, looks, or picks it up. On a computer, hovering highlights the silhouette of the object or character under the mouse. On a phone, press and hold, then slide, to highlight the silhouette under the finger. A click or tap plays a small ring. If the pointer is pressed, held, and dragged, the ring and the action happen when the pointer is released, at that final position.
- The three-dots menu has Assets and a game speed of 1x or 2x. The default is 1x, and the choice is remembered. Walking, animation, rain, and sound all follow that speed, and the pace matches on a computer and a phone.
- Talking to Mara shows short choice bubbles at the bottom. After a choice, Fox says that line, then Mara answers. Each speech bubble points at the character who is talking. Mara turns toward Fox when the talk starts and turns back when it ends. Every choice set includes Vergiss es, which ends the talk immediately and leaves the story where it was. Tap to advance a speech bubble. Inspecting, pickups, and other narration appear in a rectangular box at the top that sizes to the text. The box stays up long enough to read, including while Fox walks or interacts, and then goes away on its own. At 2x it stays up half as long as at 1x.
- Highlighting an object or character does not change who stands in front. Using the freight tag on Mara starts a normal conversation. If the tag does nothing useful on something else, a short note appears in the top box.
- Picking up an item puts it in Fox's hand. Open the backpack to put it away, or keep holding it. The backpack stays closed while speech bubbles or choice bubbles are up, and it works again after the talk ends. Tap a stored item to pull it back out. If a target is far away, Fox walks there first. The freight tag is spent when the hatch opens.
- The round icon toggles sound. The three-dots menu opens Assets and sets the game speed.
- Mara can tell you the hatch is jammed. Looking around is enough to find the tag yourself.
- After the hatch opens, tap it to walk through into the next scene. If Fox is far away, he walks up first, then goes in. Talking to Mara is optional. Inside, tap the door to walk back out to the rain.
- Sound starts on. The first tap or click lets the browser play it. Rain and other night noise keep going. Walking, the hatch, picking things up, and using things make short sounds. Talk stays in speech bubbles, and narration stays in the top box, with no voice-over. Characters move their mouths and gesture while they talk. Use **Sound on / Sound off** to mute.

The next scene is one indoor room. Look around, talk to Mara, and leave the plot open. Walk back through the door if you want the rain again.
