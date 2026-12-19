# Mischief

A hand-drawn interactive internet playground featuring rotating mini-games, living doodles, virtual pets, customizable avatars, collectible stickers, daily challenges, and unexpected surprises. Explore a playful world that changes from day to night, earn Ink, and discover what happens when you press DON'T CLICK.

✨ Features
- 🎮 Daily Playground — Six rotating games and creative activities every day.
- 🎨 Doodle Alive — Draw anything and watch it come alive with animated facial expressions.
- 🏎️ Beat Me — A cartoon-style 3D racing game with powerful boosts.
- 🌩️ Don't Blink — Navigate an invisible maze through darkness and lightning.
- 🐾 Virtual Pets — Adopt eight different pets, build friendships and decorate their rooms.
- 👕 Avatar Creator — Customize characters with clothing, accessories and saved outfits.
- 🛍️ Ink Shop — Earn and spend virtual currency on cosmetic items.
- 🏆 Daily Challenges — 24 rotating challenges testing memory, reflexes and patience.
- ⭐ Sticker Collection — Collect all 34 stickers to unlock a special reward.
- 🌍 Dynamic Day & Night — Rotate an interactive Earth to change the world's time.
- 🏝️ Mischief Island — Explore six unique character homes.
- 🌪️ Chaos Mode — Break the rules of physics and unleash madness.
- 🎡 Lucky Spin — Spin daily for surprise rewards.
- 🥚 Easter Eggs — Hidden interactions, unexpected visitors and secret discoveries.


## Play

Use Node.js 20 or newer with npm. From the project folder, run

```sh
npm ci --ignore-scripts
npm run build
```

Open **`dist/index.html`** in your browser. The build embeds the fonts, artwork, audio, and game code in one file. You can also serve that file from a static site, including a project subdirectory. Run the build again after changing the source.

## Explore

- **Doodle Alive** opens on every page load. Try Gobble or draw your own creature. Press **Bring to life** to add an animated face. Use × or Escape to close.
- **Playground** rotates six activities daily. Race along the coast in Beat Me, navigate a storm in Don’t Blink, or test your reflexes in Quick Draw. Some games vary by device.
- **My Pet** lets you adopt a companion, care for it, and decorate its room.
- **Avatar Maker**, the wardrobe, and the Ink Shop let you build and save outfits.
- **Daily challenges**, Lucky Spin, a sticker album, and hidden surprises reward exploration.

Beat Me uses WebGL. Audio may start after your first interaction. Don’t Blink includes brief flashes. The surprise visitor settings let you switch individual cameos off.

## How progress works

This edition runs in the browser without sign-in, a server, or configuration files. Game progress is stored locally on the current browser and device. Clearing site data clears that progress. If storage is blocked, saves may only last until you close or refresh the page. Ink and rewards are local game mechanics.

The build includes a content security policy that limits scripts to the bundled app and blocks remote connections. Edit the source and rebuild to update the script hash.

## Project guide

| File | Purpose |
| --- | --- |
| `main.jsx` | App, game selection, menus, and launch popup |
| `mischief-hero.js` | Drawing canvas, Gobble, and animated faces |
| `style.css` | Site layout, responsive styles, and animations |
| `blink.jsx`, `race.jsx`, `impossible.jsx` | Individual mini-games |
| `pet.jsx`, `avatar.jsx`, `wardrobe.jsx` | Companions, characters, and outfits |
| `store.js`, `navigation.js` | Browser saves and static-site navigation |
| `build.cjs` | Portable HTML builder |

## Credits

Built with React, Three.js, Matter.js, and esbuild. Dependency notices and the Balsamiq Sans font license are in [licenses](licenses/).

The crew design builds on Doodle Crew Footer by kedhareswer on 21st.dev. The globe uses Natural Earth land data. The vacuum effect uses an excerpt from [Vacuum Cleaner by Gabby's Soundz](https://www.youtube.com/shorts/rjKC3d3c6OI). Character artwork, recordings, and other third-party assets retain their respective owners’ rights.
