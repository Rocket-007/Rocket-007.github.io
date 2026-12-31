const img = (path) => `${import.meta.env.BASE_URL}images/${path}`

// Add new work here. The cards and project viewer are generated from this list.
export const projects = [
  {
    id: 'somethingchat', number: '03', title: 'SomethingChat', category: 'Software & apps', year: '2023', featured: false,
    description: 'A lightweight chat application built with Godot and Firebase REST APIs, including rooms and public conversations.',
    role: 'App development', tools: ['Godot', 'GDScript', 'Firebase REST API'], cover: img('somethingChat_img.png'),
    gallery: ['SomethingChat/register.png','SomethingChat/login.png','SomethingChat/public_chat.png','SomethingChat/public_chat_2.png','SomethingChat/rooms.png','SomethingChat/rooms_braintrust.png'].map(img),
    videos: ['4GK0-CyN26I', '-M2kGyBO2YI'], links: [{label:'Play / download',url:'https://rocket-007.itch.io/somethingchat'}], github: 'https://github.com/Rocket-007/SomethingChat'
  },
  {
    id: 'python', number: '12', title: 'Python Experiments', category: 'Software & apps', year: '2021', featured: false,
    description: 'First-year college programming exercises and other small scripts, including a GPA calculator and a guessing game.',
    role: 'Programming practice', tools: ['Python'], cover: img('dummy_thumbnail_python_img.png'),
    gallery: ['Python/MyGPAcalculator.png','Python/guessgame.png','Python/loginprob.png'].map(img),
    github: 'https://github.com/Rocket-007/First-year-College-Class-Projects-2021-', links: [{label:'More Python scripts',url:'https://github.com/Rocket-007/Random-Python'}]
  },
  {
    id: 'afro-floor-runner', number: '01', title: 'Afro Floor Runner', category: 'Game development', year: '2023', featured: false,
    description: 'A side-scrolling endless runner created for the Maliyo Game Jam, where it earned a first-place finish.',
    role: 'Game development', tools: ['Godot', 'GDScript'], cover: img('AfroFloorRunner_img.png'),
    gallery: [img('AfroFloorRunner/game.png'), img('AfroFloorRunner/mainMenu.png'), img('AfroFloorRunner/gameOver.png')],
    links: [{ label: 'Game jam entry', url: 'https://itch.io/jam/2023-maliyo-summer-game-jam/rate/2197174' }, {label:'Play / download',url:'https://rocket-007.itch.io/afro-floor-runner'}],
    github: 'https://github.com/Rocket-007/Afro-Floor-Runner', note: 'A first-place winning entry for the 2023 Maliyo Summer Game Jam.'
  },
  {
    id: 'crossbot', number: '02', title: 'CrossBot', category: 'Game development', year: '2022', featured: false,
    description: 'A crossword puzzle game with more than 100 levels, designed to keep players solving for hours.',
    role: 'Game design & development', tools: ['Godot', 'GDScript'], cover: img('crossbot_img.png'),
    gallery: ['CrossBot/crossbot_mainMenu_screen.png','CrossBot/crossbot_levelSelect_screen.png','CrossBot/crossbot_game_screen.png','CrossBot/crossbot_game_levelComplete_screen.png','CrossBot/1.png','CrossBot/2.png'].map(img),
    videos: ['BuEh-Dv1lKU', 'SSEEDVf5458'], links: [{label:'Play / download',url:'https://rocket-007.itch.io/word-bot'}], github: 'https://github.com/Rocket-007/Crossword-Game-Project---Godot'
  },
  {
    id: 'where-to', number: '04', title: 'Where To?', category: 'Game development', year: '2020', featured: false,
    description: 'A temple-runner-inspired game experiment using a MODE-7 perspective effect.',
    role: 'Game development', tools: ['LÖVE2D', 'Lua', 'GLSL'], cover: img('whereTo_img.gif'),
    gallery: ['WhereTo/gameHome.png','WhereTo/gameMain1.gif','WhereTo/gameMain3.png','WhereTo/gameCharacterSelect.png','WhereTo/gameCredits.png'].map(img),
    videos: ['rHXhzfQLOZI'], github: 'https://github.com/Rocket-007/WhereTo', links: [{label:'Play / download',url:'https://rocket-007.itch.io/whereto'}, {label:'Download APK',url:'https://github.com/Rocket-007/WhereTo/releases/download/v1.3/Whereto.apk'}]
  },
  {
    id: 'ballsbeat', number: '06', title: 'BallsBeat', category: 'Game development', year: '2022', featured: false,
    description: 'A game jam project made after roughly one month of learning the Godot engine.',
    role: 'Game development', tools: ['Godot', 'GDScript'], cover: img('ballsbeat_img.png'),
    gallery: ['Ballsbeat/mainMenu.png','Ballsbeat/options.png','Ballsbeat/gameover.png'].map(img), videos: ['E72rzse0YwY'], github: 'https://github.com/Rocket-007/BALLSBEAT-first-game-jam-',
    links: [{label:'Game jam',url:'https://itch.io/jam/gameup-africa-jam-2022'}, {label:'Play / download',url:'https://rocket-007.itch.io/ballsbeat-first-jam-2022-godot'}]
  },
  {
    id: 'we-draw', number: '07', title: 'WeDraw', category: 'Game development', year: '2020', featured: false,
    description: 'A local multiplayer drawing app where two or more devices share one canvas in real time.',
    role: 'Programming & art', tools: ['LÖVE2D', 'Lua'], cover: img('WeDraw/cover.png'),
    gallery: ['WeDraw/dummyDrawing14.png','WeDraw/dummyDrawing16.png','WeDraw/dummyDrawing9.png','WeDraw/dummyDrawing12.png','WeDraw/dummyDrawing3.png','WeDraw/dummyDrawing13.png','WeDraw/dummyDrawing19.png','WeDraw/dummyDrawing23.png','WeDraw/WeDraw_img8.png'].map(img),
    github: 'https://github.com/Rocket-007/WeDraw'
  },
  {
    id: 'bio', number: '08', title: 'BIO — Battle It Out', category: 'Game development', year: '2020', featured: false,
    description: 'A local multiplayer 2D platform shooter with shields, flying, scoreboards and a day and night cycle.',
    role: 'Game development', tools: ['LÖVE2D', 'Lua'], cover: img('BIO/cover.png'),
    gallery: ['BIO/bio_img6.png','BIO/bio_img8.png','BIO/bio_img1.png','BIO/bio_img3.png','BIO/bio_img5.png','BIO/bio_img0.1.png'].map(img),
    github: 'https://github.com/Rocket-007/BIO-Battle-It-Out'
  },
  {
    id: '2d-blobs', number: '05', title: '2D Blobs', category: 'Game development', year: '2020', featured: false,
    description: 'A colourful 2D platform shooter and an early game project made while learning LÖVE2D and programming on a phone.',
    role: 'Programming & design (art with Rampage)', tools: ['LÖVE2D', 'Lua'], cover: img('2d-Blobs_img.png'),
    gallery: ['2dBlobs/2d-Blobs_mainMenu_screen.png','2dBlobs/2d-Blobs_singleplayerModes_screen.png','2dBlobs/2d-Blobs_characterSelect_screen.png','2dBlobs/2d-Blobs_survivalGame_screen.png','2dBlobs/2d-Blobs_credits_screen.png','2dBlobs/2d-Blobs_survivalDebug_screen_0.png','2dBlobs/2d-Blobs_DroidEditCode_screen.png'].map(img),
    github: 'https://github.com/Rocket-007/2d-Blobs', links: [{label:'Download APK',url:'https://github.com/Rocket-007/2d-Blobs/releases/download/v1.0/2D_Blobs.apk'}]
  },
  {
    id: 'blender-donut', number: '09', title: 'The Blender Donut', category: '3D & motion', year: '2024', featured: false,
    description: 'My first 3D project: completing the classic Blender donut journey, from modelling to a finished render.',
    role: '3D modelling & rendering', tools: ['Blender'], cover: img('blenderDonut_img.png'),
    gallery: ['blenderDonut/blenderDonut_img.png','blenderDonut/Screenshot (20).png','blenderDonut/Screenshot (29).png','blenderDonut/Screenshot (38).png','blenderDonut/Screenshot (45).png'].map(img),
    videos: ['9fsaKzdshHw']
  },
  {
    id: 'rocket-logo', number: '10', title: 'Rocket007 Logo Intro', category: '3D & motion', year: '2025', featured: false,
    description: 'An early Blender logo animation and motion-design experiment.',
    role: '3D design & animation', tools: ['Blender'], cover: img('BlenderRocket007_img.jpg'), gallery: [img('BlenderRocket007_img.jpg')],
    videos: ['BVAqUBrvhd8','ZUwU2kBfAKk','E2WqwCHC2TU']
  },
  {
    id: 'yappi', number: '11', title: 'Yappi Course Projects', category: '3D & motion', year: '2025', featured: false,
    description: 'A collection of modelling and animation exercises from Yappi’s post-production course.',
    role: '3D modelling & animation', tools: ['Blender'], cover: img('YappiProjects/Art Easel Yappi.gif'),
    gallery: ['YappiProjects/Art Easel Yappi.gif','YappiProjects/Gnome.gif','YappiProjects/Plant Pot Yappi.gif','YappiProjects/Sky Walk Cycle.gif','YappiProjects/Art Easel Yappi.png','YappiProjects/Gnome.png'].map(img),
    videos: ['2oAG8zTst6A','Oqf9e1d2TeY','hGScMlX66kI','0xd21RmUu1s']
  },
  {
    id: 'pygame', number: '13', title: 'Pygame Projects', category: 'Game development', year: '2021', featured: false,
    description: 'Missile War, my first Pygame mini game, and Squary, a touch-controlled chase game, both made on a phone.',
    role: 'Game development', tools: ['Python', 'Pygame'], cover: img('dummy_thumbnail_pygame_img_xl.png'),
    gallery: ['Pygame/missleWar2.png','Pygame/missleWar.png','Pygame/Squary.png'].map(img),
    github: 'https://github.com/Rocket-007/PyGAME'
  },
  {
    id: 'love2d-prototypes', number: '15', title: 'LÖVE2D Prototypes', category: 'Game development', year: '2020', featured: false,
    description: 'Early experiments with joysticks, sliders, tile maps and particle effects, including first versions of 2D Blobs.',
    role: 'Programming practice', tools: ['LÖVE2D', 'Lua'], cover: img('Love2D/cover.png'),
    gallery: ['Love2D/maingamee.png','Love2D/mainvers.png','Love2D/mainpt3.png','Love2D/mainpt4.png','Love2D/mainpt.png','Love2D/mainj.png','Love2D/mainbars.png','Love2D/Explosion.png','Love2D/particledfire.png','Love2D/mainloveblast.png','Love2D/eyeball.png'].map(img),
    github: 'https://github.com/Rocket-007/Love2D-Prototypes-and-Code'
  },
  {
    id: 'react-todo-app', number: '14', title: 'React Todo App', category: 'Web development', year: '2026', featured: true,
    description: 'Responsive and functional Todo app built with React-JS.',
    role: 'Web development', tools: ['React', 'HTML', 'Javascript', 'CSS'], cover: img('react-todo-app.gif'), gallery: [img('react-todo-app.gif'), img('react-todo-app.png'), img('ReactTodoApp/react-todo-app open.png'), img('ReactTodoApp/react-todo-app completed.png')],
    github: 'https://github.com/Rocket-007/todo-app', links: [{label:'Live site',url:'https://todo-app-rocket007.netlify.app'}]
  }
]
