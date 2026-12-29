# APEIRON website source

The published page is `../index.html`. Do not edit it by hand: it is built from this folder.

    npm install
    npm run build

The result is `dist/index.html`. Copy it over the `index.html` in the repository root.

- `src/template.html`: page structure, English text, styles
- `src/app.js`: Greek text, scrolling, pause button
- `src/scene.js`: the four worlds, camera shots and movement
- `src/rover.js`: 3D model of the robot
