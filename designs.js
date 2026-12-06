/*
  DESIGNS: the list of designs shown on the site.

  To add a design (M1, M3, ...):
    1. Export it from Blender as a .glb and put the file in the "models" folder.
    2. Copy the whole { ... } block below, paste it after the last one (with a comma between them),
       and change the id, name, model file, spec text and colors.
  The design switcher appears on the page by itself once there are two or more designs.

  Fields
    id          short name used in the web address, for example  yoursite/#m2
    name        label on the switcher button
    model       path to the .glb file (the name must match the file exactly, capital letters included)
    variants    optional, instead of model: a list of builds of the same design, each { id, label, model }.
                The page then shows a button per build under the 3D view (for example Basic and Thread).
    spec        line shown under the page title (Ø = diameter sign, · = dot)
    boardNote   small text under "Board" in the part list
    nailNote    small text under "Nails" in the part list
    original    the design's own colors: board, nails and one color per thread layer, in order
    layerInfo   optional, one entry per thread layer: x = mm from the center, z = mm above the board
    fixedLayers optional, layer positions that keep their original color when a colorway is picked,
                such as white separators. Counting starts at 0, so [0, 2] means the 1st and 3rd layers.
                The colorway is spread across the remaining layers.
    parts       patterns that find the parts inside the .glb by their Blender names
                (board, nails, and thread; the thread pattern's brackets capture the layer number)
    woodBoard   true when the board's UV map is top-down (the updated Blender script does this).
                It lets the tree-ring wood boards show on this design.
*/
window.DESIGNS = [
  {
    id: "m2",
    name: "M2",
    variants: [
      { id: "basic",  label: "Basic",  model: "models/m2.glb" },
      { id: "thread", label: "Thread", model: "models/m2_thread.glb" }
    ],
    spec: "Ø 40 cm board · 180 nails · 8 thread layers",
    boardNote: "40 cm x 1.6 cm",
    nailNote: "51 mm, 180 nails",
    original: {
      board: "#080808",
      nails: "#080808",
      layers: ["#000C22", "#001F5B", "#0E329E", "#0066CC", "#2196F3", "#72BCF7", "#C2E2FC", "#FFFFFF"]
    },
    layerInfo: [
      { x: 90.0, z: 3.9 }, { x: 101, z: 7.9 }, { x: 111, z: 12.5 }, { x: 123, z: 17.0 },
      { x: 134, z: 21.4 }, { x: 146, z: 25.8 }, { x: 158, z: 30.0 }, { x: 169, z: 34.6 }
    ],
    parts: { board: "^Board", nails: "^Nail", thread: "^Thread_3_(\\d+)" },
    woodBoard: true
  },
  {
    id: "m2b",
    name: "M2-B",
    model: "models/M2_B.glb",
    spec: "Ø 40 cm board · 180 nails · 15 thread layers",
    boardNote: "40 cm x 1.6 cm",
    nailNote: "51 mm, 180 nails",
    original: {
      board: "#080808",
      nails: "#080808",
      layers: [
        "#FFFFFF", "#000C22", "#FFFFFF", "#001F5B", "#FFFFFF", "#0E329E", "#FFFFFF", "#0066CC",
        "#FFFFFF", "#2196F3", "#FFFFFF", "#72BCF7", "#FFFFFF", "#C2E2FC", "#FFFFFF"
      ]
    },
    layerInfo: [
      { x: 89, z: 3.4 },  { x: 90, z: 3.9 },   { x: 100, z: 7.4 },  { x: 101, z: 7.9 },
      { x: 110, z: 12.0 }, { x: 111, z: 12.5 }, { x: 122, z: 16.5 }, { x: 123, z: 17.0 },
      { x: 133, z: 20.9 }, { x: 134, z: 21.4 }, { x: 145, z: 25.3 }, { x: 146, z: 25.8 },
      { x: 157, z: 29.5 }, { x: 158, z: 30.0 }, { x: 169, z: 34.05 }
    ],
    // The white separator layers (1st, 3rd, 5th ... 13th) stay white; colorways recolor the other 8 layers.
    fixedLayers: [0, 2, 4, 6, 8, 10, 12],
    parts: { board: "^Board", nails: "^Nail", thread: "^Thread_3_(\\d+)" },
    woodBoard: true
  },
  {
    id: "m4",
    name: "M4",
    // Two builds of the same design: solid shapes ("Basic") and individual threads ("Thread").
    // The colors carry across both because they use the same layer names.
    variants: [
      { id: "basic",  label: "Basic",  model: "models/m4.glb" },
      { id: "thread", label: "Thread", model: "models/m4_thread.glb" }
    ],
    spec: "Ø 60 cm board · 192 nails · 16 thread layers",
    boardNote: "60 cm x 1.6 cm",
    nailNote: "96 black ring + 96 spike nails",
    original: {
      board: "#080808",
      nails: "#0A0A0A",
      layers: [
        "#A90004", "#A90004", "#FFEDD4", "#FFEDD4", "#FF8C00", "#FF8C00", "#FFF600", "#FFF600",
        "#FFF600", "#FFF600", "#FF8C00", "#FF8C00", "#FFEDD4", "#FFEDD4", "#A90004", "#A90004"
      ]
    },
    parts: { board: "^Board", nails: "^Nail", thread: "^Thread_3_(\\d+)" },
    woodBoard: true
  }
];
