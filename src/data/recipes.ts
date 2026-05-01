// src/data/recipes.js

export const recipes = [
  {
    id: "mini_printer",
    name: "Mini Printer",
    category: "Printer",
    source: "EVE Frontier Base Building Guide",
    lastVerified: "2026-05-01",

    outputs: [
      {
        itemId: 0, // TODO: replace with Mini Printer item/type ID
        quantity: 1
      }
    ],

    inputs: [
      {
        itemId: 0, // TODO: replace with Reinforced Alloys item/type ID
        name: "Reinforced Alloys",
        quantity: 15
      },
      {
        itemId: 0, // TODO: replace with Printed Circuits item/type ID
        name: "Printed Circuits",
        quantity: 15
      }
    ]
  },

  {
    id: "refinery",
    name: "Refinery",
    category: "Refinery",
    source: "EVE Frontier Base Building Guide",
    lastVerified: "2026-05-01",

    outputs: [
      {
        itemId: 0, // TODO: replace with Refinery item/type ID
        quantity: 1
      }
    ],

    inputs: [
      {
        itemId: 0, // TODO: replace with Refined Alloys item/type ID
        name: "Refined Alloys",
        quantity: 15
      },
      {
        itemId: 0, // TODO: replace with Thermal Composites item/type ID
        name: "Thermal Composites",
        quantity: 15
      }
    ]
  },

  {
    id: "assembler",
    name: "Assembler",
    category: "Advanced Manufacturing",
    source: "EVE Frontier Base Building Guide",
    lastVerified: "2026-05-01",

    outputs: [
      {
        itemId: 0, // TODO: replace with Assembler item/type ID
        quantity: 1
      }
    ],

    inputs: [
      {
        itemId: 0, // TODO: replace with Refined Alloys item/type ID
        name: "Refined Alloys",
        quantity: 20
      },
      {
        itemId: 0, // TODO: replace with Carbon Weave item/type ID
        name: "Carbon Weave",
        quantity: 10
      },
      {
        itemId: 0, // TODO: replace with Printed Circuits item/type ID
        name: "Printed Circuits",
        quantity: 5
      }
    ]
  },

  {
    id: "mini_berth",
    name: "Mini Berth",
    category: "Ship Production",
    source: "EVE Frontier Base Building Guide",
    lastVerified: "2026-05-01",

    outputs: [
      {
        itemId: 0, // TODO: replace with Mini Berth item/type ID
        quantity: 1
      }
    ],

    inputs: [
      {
        itemId: 0, // TODO: replace with Reinforced Alloys item/type ID
        name: "Reinforced Alloys",
        quantity: 20
      },
      {
        itemId: 0, // TODO: replace with Carbon Weave item/type ID
        name: "Carbon Weave",
        quantity: 10
      },
      {
        itemId: 0, // TODO: replace with Printed Circuits item/type ID
        name: "Printed Circuits",
        quantity: 5
      }
    ]
  }
];