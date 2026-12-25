# The first scene

First playable slice of a browser point-and-click adventure. One room, animal characters, art drawn in the game. The story is only a thin hook and can change later.

You are **Nix**, a fox courier on a rain-slick night shift in the first scene. A crow named **Mara** is stuck behind a jammed freight hatch. A freight tag on the wet concrete can change that.

This build runs entirely in the browser. There is no backend.

Play it in the browser: [https://juliusreischaur.github.io/point-and-click/](https://juliusreischaur.github.io/point-and-click/)

The asset inspector is at [https://juliusreischaur.github.io/point-and-click/inspector.html](https://juliusreischaur.github.io/point-and-click/inspector.html). The game also links to it from **Assets**.

On a phone held upright, the game waits and asks you to turn the phone to landscape. After the phone is sideways, the scene uses the full play area. Sound is a round icon in the top right, the three-dots menu holds Assets, and Inventory is an icon at the bottom center. Round Walk, Look, Talk, and Use icons sit along the bottom, with Inventory in the center. The layout keeps clear of the camera notch and the other screen edges in both portrait and landscape. The title and hint line are gone so that space goes back to the game. The scene keeps its shape, with black bars only if the shape still needs them. Dialogue stays visible. Turning back to portrait pauses the game and shows the turn message again. Desktop play stays the same.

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

- Pick Walk, Look, Talk, or Use, then tap a target. Only Walk moves Nix. Look, Talk, and Use act where he is standing. Walk is selected at the start. Tap the floor to walk.
- Open the inventory icon to see what you are carrying. Select the freight tag there, then use it on the hatch. The tag is spent when the hatch opens.
- The round icon toggles sound. The three-dots menu opens Assets.
- Mara can tell you the hatch is jammed. Looking around is enough to find the tag yourself.
- After the hatch opens, talk to Mara. She goes in through the door. Then walk into the open hatch to reach the next scene.
- Sound starts on. The first tap or click lets the browser play it. Rain and other night noise keep going. Walking, the hatch, picking things up, and using things make short sounds. Look and talk stay on screen as text. Use **Sound on / Sound off** to mute.

The next scene is one indoor room. Look around, talk to Mara, and leave the plot open. Walk back through the door if you want the rain again.
