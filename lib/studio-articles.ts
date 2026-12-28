export const studioArticles = [
  {
    slug: "workplace-design-tapal-tea",
    title: "Planning a workplace around everyday use",
    description: "What the Tapal Tea sales facility in Nawabshah can teach us about layouts, comfort, and team routines.",
    cover: "comm-4.jpg",
    coverAlt: "Interior of the Tapal Tea sales workplace",
    related: { href: "/projects/commercial", label: "Explore commercial projects" },
    sections: [
      {
        heading: "Start with the work",
        body: "For Tapal Tea’s new sales facility in Nawabshah, the brief called for an efficient, comfortable workplace. Before deciding where desks should go, it helps to understand how people move through an ordinary day, which teams need to work together, and where visitors should arrive.",
      },
      {
        heading: "Test the layout against daily routines",
        body: "A plan can look orderly on paper and still create awkward crossings or noisy work areas. Tracing a few common routes through the layout makes those problems visible while it is still easy to adjust the position of a door, a passage, or a workstation.",
      },
      {
        heading: "Consider comfort at the scale of a desk",
        body: "Lighting, reach, storage, and space to move all shape how a desk feels over a full working day. A useful review looks at these details alongside circulation and the furniture plan.",
      },
    ],
  },
  {
    slug: "designing-a-home-for-three-households",
    title: "Designing a home for three households",
    description: "How a shared family brief can guide the layout of a multigenerational home.",
    cover: "res-3.jpg",
    coverAlt: "Exterior rendering of a Naqshar residential project",
    related: { href: "/projects/residential", label: "Explore residential projects" },
    sections: [
      {
        heading: "Decide what the household wants to share",
        body: "One of Naqshar’s residential commissions brought three related households together. Their mother was central to the design brief. In a home like this, early discussions about meals, guests, and daily routines help identify the spaces that should sit at the heart of the plan.",
      },
      {
        heading: "Give each household room to develop its own routines",
        body: "As the layout takes shape, a useful exercise is to trace the route from each entrance to shared rooms and quieter parts of the home. That can reveal where privacy, acoustic separation, or a more direct path will make the house easier to live in.",
      },
      {
        heading: "Use visualisations to review the plan together",
        body: "Plans are essential for comparing dimensions, while sections and renders make room heights, thresholds, and views easier to discuss. Reviewing them together gives family members a concrete way to raise different needs before decisions reach the site.",
      },
    ],
  },
  {
    slug: "making-streets-more-walkable",
    title: "What makes a street easier to walk?",
    description: "A closer look at pedestrian access and green space through Naqshar’s proposal for Tariq Road and Liberty Chowk.",
    cover: "urban-7.jpg",
    coverAlt: "Rendering from the Liberty Chowk urban design proposal",
    related: { href: "/projects/urban-interventions", label: "Explore urban interventions" },
    sections: [
      {
        heading: "Look at the full journey",
        body: "A street may have a good footpath for part of its length, but an awkward crossing or an inaccessible kerb can cut that route short. Naqshar’s proposal for Tariq Road and Liberty Chowk considers walking, access, and public green space together.",
      },
      {
        heading: "Make space for people to pause",
        body: "Walking routes serve people making different trips at different speeds. Shade and places to sit let people wait, meet, or rest along the way. The layout has to place those amenities where they can be reached while keeping the main route clear.",
      },
      {
        heading: "Plan for day-to-day maintenance",
        body: "The design of planting beds, surface materials, and drainage affects how a street performs long after opening. Those choices are part of the public-space brief from the outset, especially on a busy commercial street.",
      },
    ],
  },
];

export function getStudioArticle(slug: string) {
  return studioArticles.find((article) => article.slug === slug);
}
