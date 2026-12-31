const img = (path) => `${import.meta.env.BASE_URL}images/${path}`

// "Behind the build" content. Each key matches a project id in projects.js.
export const stories = {
  '2d-blobs': {
    paragraphs: [
      'My first polished game, built entirely on a phone (a vivo Y23L with under 1 GB of RAM) while learning LÖVE2D and Lua.',
      'Without a PC, map editing, debugging, enemy AI and APK signing were real challenges. I finished it in two months, with my younger brother (Rampage) helping greatly with the art.',
    ],
    steps: [
      { image: img('2dBlobs/2d-Blobs_survivalDebug_screen_0.png'), caption: 'Fixing a camera-scaling bug that clipped the screen.' },
      { image: img('2dBlobs/2d-Blobs_survivalDebug_screen_2.png'), caption: 'Debugging with variables printed on screen.' },
      { image: img('2dBlobs/2d-Blobs_survivalDebug_screen_3.png'), caption: 'Fixing shooting issues.' },
      { image: img('PhoneSpec/phone1.jpg'), caption: 'The phone I built it on.' },
      { image: img('PhoneSpec/spec1.png'), caption: 'Its specifications.' },
    ],
  },

  'we-draw': {
    paragraphs: [
      'My second project, built over about a month after 2D Blobs. I used LÖVE2D networking and the sock library so several devices could draw on the same canvas.',
      'Each stroke is stored as a list of coordinates, sent to the server and passed on to every client, which redraws it. I drew the assets on my phone, with colour palettes from online sources.',
      'I later lost most of my files, including the server file. The client code survives.',
    ],
    steps: [
      { image: img('WeDraw/WeDraw_img1.jpg'), caption: 'An early version, using an inefficient dot drawing method.' },
      { image: img('WeDraw/WeDraw_img3.png'), caption: 'Setting up local networking with the sock library.' },
      { image: img('WeDraw/dummyDrawing9.png'), caption: 'Printing stroke values on screen to debug on mobile.' },
      { image: img('WeDraw/WeDraw_img8.png'), caption: 'Prototyping pinch zoom and pan by hand.' },
    ],
  },
  
  bio: {
    paragraphs: [
      'BIO mixes the shooting of 2D Blobs with the networking of WeDraw, plus a special sauce.',
      'It connects devices locally and has shooting, a shield, flying and jumping, respawning, a scoreboard and a day and night cycle my brother asked for. It is not complete, but I love its mechanics and want to rebuild it.',
    ],
    steps: [
      { image: img('BIO/bio_img0.1.png'), caption: 'Early days: darkness and two squares.' },
      { image: img('BIO/bio_img1.png'), caption: 'Admin joins the game.' },
      { image: img('BIO/bio_img3.png'), caption: 'Fixing a falling-through-the-ground bug.' },
      { image: img('BIO/bio_img6.png'), caption: 'Adding the health bar, points and scoreboard.' },
      { image: img('BIO/bio_img8.png'), caption: 'Admin in the lead.' },
    ],
  },
  
  pygame: {
    paragraphs: [
      'Pygame is a Python library for 2D games. I learned it on my phone with the Pydroid 3 app, and knowing LÖVE2D and Lua already helped me progress faster.',
      'Missile War was my first Pygame mini game: I followed a short blog tutorial, then added shooting and engine fire. It took 3 days, including drawing the assets.',
      'Squary took under 5 hours. To the tutorial I added touch and mouse movement, plus an enemy class so I could add enemies with different speeds and behaviour.',
    ],
    steps: [
      { image: img('Pygame/missleWar2.png'), caption: 'Missile War: a sky full of missiles.' },
      { image: img('Pygame/missleWar.png'), caption: 'Missile War: the ship, the score and incoming missiles.' },
      { image: img('Pygame/Squary.png'), caption: 'Squary: the blue square running from the red ones.' },
    ],
  },

  python: {
    paragraphs: [
      'I started using Python properly in the second semester of my first year at university, in early 2021.',
      'These are small class exercises and scripts from that period.',
    ],
    steps: [
      { image: img('Python/MyGPAcalculator.png'), caption: 'A GPA calculator.' },
      { image: img('Python/guessgame.png'), caption: 'A number guessing game.' },
      { image: img('Python/loginprob.png'), caption: 'A login exercise.' },
    ],
  },

  'love2d-prototypes': {
    paragraphs: [
      'Some of my first LÖVE2D prototypes and small experiments, written on my phone. Several fed into 2D Blobs.',
    ],
    steps: [
      { image: img('Love2D/mainj.png'), caption: 'Moving a cube with joysticks from the gooi library and printing the inputs.' },
      { image: img('Love2D/mainpt.png'), caption: 'Prototyping gun rotation for 2D Blobs.' },
      { image: img('Love2D/mainbars.png'), caption: 'Trying out gooi sliders.' },
      { image: img('Love2D/maingamee.png'), caption: 'A very early version of 2D Blobs.' },
      { image: img('Love2D/mainvers.png'), caption: 'A later 2D Blobs version, still full of on-screen debugging.' },
      { image: img('Love2D/mainpt3.png'), caption: 'Following a tutorial on tile-set maps.' },
      { image: img('Love2D/mainpt4.png'), caption: 'My prototype for map creation and movement.' },
      { image: img('Love2D/mainloveblast.png'), caption: 'Love blast: not entirely my own work, but worth showing.' },
      { image: img('Love2D/eyeball.png'), caption: 'One of the first tutorials I followed.' },
      { image: img('Love2D/Explosion.png'), caption: 'LÖVE2D\'s particle system: tap to move the explosion.' },
      { image: img('Love2D/particledfire.png'), caption: 'Particle fire that follows taps. A LÖVE2D update turned the flame white.' },
    ],
  },

  'react-todo-app': {
    paragraphs: [
      'A small task app built with React: add tasks, mark them done, delete them, and filter by all, open or completed. It is deployed on Netlify.',
    ],
    steps: [
      { image: img('ReactTodoApp/react-todo-app open.png'), caption: 'The open tasks view.' },
      { image: img('ReactTodoApp/react-todo-app completed.png'), caption: 'The completed tasks view.' },
    ],
  },

  'where-to': {
    paragraphs: [
      'A temple runner built on my phone, using the classic [MODE-7](https://en.wikipedia.org/wiki/Mode_7) perspective trick. It introduced me to shaders and GLSL, with help from libraries shared on the [LÖVE forum](https://love2d.org/forums/viewforum.php?f=5).',
      'It has saved progress and records, an in-game shop, character selection and a reward for completing the game. I also kept a local leaderboard in Python.',
      'Rampage drew the obstacles. The characters are online assets that I adjusted.',
    ],
    steps: [
      { image: img('WhereTo/whereTo_devlogImages 13.png'), caption: 'Early bug fixing.' },
      { image: img('WhereTo/whereTo_devlogImages 12.png'), caption: 'Setting up the MODE-7 code on my phone.' },
      { image: img('WhereTo/whereTo_devlogImages 11.png'), caption: "Cleaning up Rampage's assets." },
      { image: img('WhereTo/whereTo_devlogImages 10.png'), caption: 'Organising the obstacle sprites on the phone.' },
      { image: img('WhereTo/whereTo_devlogImages 7.png'), caption: 'Building the in-game shop.' },
      { image: img('WhereTo/whereTo_devlogImages 6.png'), caption: 'Adding more characters.' },
      { image: img('WhereTo/whereTo_devlogImages 4n5.png'), caption: 'A frustrating bug, traced to a misspelt word in an old library.' },
      { image: img('WhereTo/whereTo_devlogImages 3.png'), caption: 'More progress.' },
      { image: img('WhereTo/whereTo_devlogImages 1.png'), caption: 'The leaderboard.' },
      { image: img('WhereTo/whereto_img2.png'), caption: 'Testing the MODE-7 effect.' },
      { image: img('WhereTo/whereto_img22.png'), caption: 'Fixing a rotation bug in the Android manifest.' },
    ],
  },

  crossbot: {
    paragraphs: [
      'Built on an [Acer Chromebook](https://cdn.cs.1worldsync.com/ec/fb/ecfb0b4e-736a-4616-939d-73536006d426.jpg) with 2 GB RAM and 15 GB storage.',
      'The game brings together smaller tools I made first, including a [crossword layout generator](https://github.com/Rocket-007/Crossword-Layout-Generator-in-GDScript-better-verson-) and a system for [drawing lines through points](https://github.com/Rocket-007/Click-and-draw-line-through-many-points---GODOT).',
    ],
    steps: [
      { image: img('CrossBot/Screenshot 2022-10-28 12.15.58 AM.png'), caption: 'An early prototype: the letter wheel and crossword grid, with debug values on screen.' },
      { image: img('CrossBot/Screenshot 2022-10-31 5.18.34 PM.png'), caption: 'Adding letter tiles and the first artwork.' },
      { image: img('CrossBot/3.png'), caption: 'The level-cleared screen, running from the Godot editor.' },
      { image: img('CrossBot/4.png'), caption: 'Testing the line drawn between letters.' },
      { image: img('CrossBot/5.png'), caption: 'Building the main menu.' },
    ],
  },

  'afro-floor-runner': {
    paragraphs: [
      'Built on an [Acer Chromebook](https://cdn.cs.1worldsync.com/ec/fb/ecfb0b4e-736a-4616-939d-73536006d426.jpg) with 2 GB RAM and 15 GB storage, this endless runner took first place in the [2023 Maliyo Summer Game Jam](https://itch.io/jam/2023-maliyo-summer-game-jam/rate/2197174).',
    ],
  },

  somethingchat: {
    paragraphs: [
      "A chat app built in Godot on a 2 GB RAM [Acer Chromebook](https://cdn.cs.1worldsync.com/ec/fb/ecfb0b4e-736a-4616-939d-73536006d426.jpg), using Firebase's REST API.",
      'Version 2.0 added chat rooms.',
    ],
  },

  ballsbeat: {
    paragraphs: [
      'My first game jam: the 7-day [GameUp Africa Jam 2022](https://itch.io/jam/gameup-africa-jam-2022), hosted by [Maliyo Bootcamp](https://maliyo.itch.io/). I had been learning Godot for about a month.',
      'I built it on an [Acer Chromebook](https://cdn.cs.1worldsync.com/ec/fb/ecfb0b4e-736a-4616-939d-73536006d426.jpg) with 2 GB RAM and 15 GB storage.',
    ],
  },

  'blender-donut': {
    paragraphs: [
      'My first 3D project, completed in about two weeks.',
      'The 122-frame animation was rendered in Cycles at 10 samples, taking about 4 hours on a Ryzen 5 3500U laptop with 8 GB RAM.',
    ],
  },

  'rocket-logo': {
    paragraphs: [
      'I rendered this 160-frame intro with two engines to compare them.',
      'Cycles (10 samples) took about 1.2 minutes per frame, 3 hours in total. EEVEE (64 samples) took about 5 seconds per frame, around 10 minutes in total.',
    ],
  },

  yappi: {
    paragraphs: [
      "Exercises from Yappi's Post Production Course, including an art easel, a gnome, a plant pot and a sky walk cycle.",
      'Made on a Ryzen 5 3500U laptop with 8 GB RAM.',
    ],
  },
}