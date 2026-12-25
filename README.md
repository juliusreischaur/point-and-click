# The first scene

First playable slice of a browser point-and-click adventure. One room, animal characters, art drawn in the game. The story is only a thin hook and can change later.

You are **Nix**, a fox courier on a rain-slick night shift in the first scene. A crow named **Mara** is stuck behind a jammed freight hatch. A freight tag on the wet concrete can change that.

This build runs entirely in the browser. There is no backend.

Play it in the browser: [https://juliusreischaur.github.io/point-and-click/](https://juliusreischaur.github.io/point-and-click/)

On a phone, turn the screen sideways. Landscape is the play size. Use **Fill screen** to make the scene art grow across the window, and **Exit fill** to leave that view. Walk, Look, Talk, Use, Take, Pockets, dialogue, and Sound stay on screen.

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

- **Walk**: click or tap the floor, or click a person or object.
- **Look / Talk / Use / Take**: pick a verb, then click a target.
- Click the **freight tag** in Pockets, then click the hatch. You can also choose **Use** and click the hatch while the tag is in Pockets. The tag is spent when the hatch opens.
- Mara can tell you the hatch is jammed. Looking around is enough to find the tag yourself.
- After the hatch opens, talk to Mara. She goes in through the door. Then walk into the open hatch to reach the next scene.
- Sound starts after the first tap or click. Rain and other night noise keep going. Look and talk lines are spoken out loud. Use **Sound on / Sound off** to mute.
- **Fill screen** expands the first scene to the window. The verbs, Pockets, dialogue, and sound button stay usable. **Exit fill** returns to the normal size.

The next scene is one indoor room. Look around, talk to Mara, and leave the plot open. Walk back through the door if you want the rain again.
