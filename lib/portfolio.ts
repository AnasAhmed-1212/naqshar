export type PortfolioProject = {
  title: string;
  description: string;
  client?: string;
  scope: string;
  images: string[];
};

type ProjectCategory = {
  slug: string;
  title: string;
  searchTitle: string;
  description: string;
  cover: string;
  projects: PortfolioProject[];
};

export const portfolio: ProjectCategory[] = [
  {
    slug: "civic-projects",
    searchTitle: "Civic Architecture & Master Planning Projects",
    title: "Civic Projects",
    description: "Public buildings, institutional campuses, and master plans shaped around the communities they serve.",
    cover: "civic-8.jpg",
    projects: [
      {
        title: "K-VI Project & KWSB Office",
        client: "Techno-Consult International, WAPDA and KWSB",
        description: "A master plan for the 5.3-acre K-VI project office site in Karsaz, Karachi, bringing implementation and monitoring facilities together on one campus.",
        scope: "Architectural consultation, master planning, landscape and building design",
        images: ["civic-1.jpg", "civic-8.jpg", "civic-2.jpg", "civic-3.jpg", "civic-4.jpg", "civic-5.jpg", "civic-6.jpg", "civic-7.jpg"],
      },
    ],
  },
  {
    slug: "commercial",
    searchTitle: "Commercial Architecture & Workplace Projects",
    title: "Commercial",
    description: "Retail, workplace, and mixed-use spaces informed by the needs of the business and the people who use them.",
    cover: "comm-4.jpg",
    projects: [
      {
        title: "Pelle Classica Retail Outlet",
        client: "Pelle Classica",
        description: "A retail interior for a leather goods brand, designed around the display of shoes, bags, belts, and accessories.",
        scope: "Architectural consultation and interior design",
        images: ["comm-1.jpg", "comm-3.jpg", "com-2.jpg"],
      },
      {
        title: "Tapal Tea Sales Workplace",
        client: "Tapal Tea",
        description: "A sales facility in Nawabshah planned around comfortable workstations, an efficient layout, and everyday team use.",
        scope: "Architectural consultation, architecture and interior design",
        images: ["comm-4.jpg", "comm-5.jpg", "comm-6.jpg"],
      },
      {
        title: "900 sq ft Mixed-Use Unit",
        description: "Shops, an office, and a residence share a compact site. The building addresses the commercial street and the residential side with different façades.",
        scope: "Architectural consultation, design and construction",
        images: ["co-2.jpg", "co-3.jpg", "co-1.jpg"],
      },
      {
        title: "1,000 sq yd Commercial Development",
        description: "A mixed-use proposal with street-level retail and flexible commercial and office space above.",
        scope: "Architectural consultation, design and visualisation",
        images: ["mall-1.jpg", "mall-3.jpg", "mall-2.jpg"],
      },
    ],
  },
  {
    slug: "exhibitions",
    searchTitle: "Exhibition Stand & Display Design Portfolio",
    title: "Exhibitions",
    description: "Exhibition stands and product displays designed for trade shows in Karachi and Lahore.",
    cover: "ex-2.jpg",
    projects: [
      {
        title: "Stalls & Display Design",
        description: "A collection of exhibition concepts that consider how visitors approach a stand, see the products, and engage with the brand.",
        scope: "Exhibition planning and display design",
        images: ["ex-2.jpg", "ex-3.jpg", "ex-4.jpg", "ex-5.jpg", "ex-6.jpg", "ex-7.jpg"],
      },
    ],
  },
  {
    slug: "interior",
    searchTitle: "Interior Architecture & Design Projects",
    title: "Interiors",
    description: "Interior architecture for workplaces and homes, including bespoke furniture and details.",
    cover: "int-3.jpg",
    projects: [
      {
        title: "Savaira Foundation Corporate Interior",
        client: "Savaira Foundation by Soorty Foundation",
        description: "A corporate interior commission that brought space planning, bespoke furniture, fabrication, and execution together.",
        scope: "Architectural consultation, interior design, furniture and execution",
        images: ["int-1.jpg", "int-2.jpg", "int-3.jpg"],
      },
      {
        title: "Kitchen & Bath",
        description: "A residential interior focused on practical layouts, fixtures, and finishes in the kitchen and bathroom.",
        scope: "Architectural consultation, interior design and execution",
        images: ["int-4.jpg", "int-5.jpg", "int-6.jpg"],
      },
      {
        title: "Synergies Sourcing Global",
        client: "Synergies Sourcing Global",
        description: "An architecture and interior commission for a corporate workspace.",
        scope: "Architectural consultation, interior design and execution",
        images: ["int-8.jpg", "int-10.jpg", "int-9.jpg"],
      },
      {
        title: "Multigenerational Residence",
        description: "A home designed for three related households, balancing shared spaces with individual needs.",
        scope: "Architectural consultation and design",
        images: ["int-13.jpg", "int-12.jpg", "int-11.jpg"],
      },
    ],
  },
  {
    slug: "residential",
    searchTitle: "Residential Architecture Projects in Pakistan",
    title: "Residential",
    description: "Homes shaped by the site, the people who live there, and the routines they share.",
    cover: "res-3.jpg",
    projects: [
      {
        title: "1,000 sq yd Family Residence",
        description: "A home planned for three related households around shared family life and the needs of individual households.",
        scope: "Architectural consultation and design",
        images: ["res-1.jpg", "res-3.jpg", "res-2.jpg"],
      },
      {
        title: "300 sq yd Dwelling House",
        description: "The layout follows the site contours, creating split-level spaces around a sunken patio and a Zen-inspired garden.",
        scope: "Architectural consultation, landscape design and construction",
        images: ["res-6.jpg", "res-5.jpg", "res-7.jpg", "res-8.jpg", "res-10.jpg", "res-11.jpg", "res-12.jpg"],
      },
      {
        title: "240 sq yd Dwelling House",
        description: "A private home with architectural and interior design developed as part of the same commission.",
        scope: "Architecture, interior design and execution",
        images: ["res-16.jpg", "res-13.jpg", "res-19.jpg", "res-18.jpg", "res-17.jpg", "res-14.jpg", "res-15.jpg"],
      },
      {
        title: "1,080 sq ft Family Home",
        description: "An exploratory design on a compact plot for a household of six.",
        scope: "Architecture, interior design and execution",
        images: ["res-22.jpg", "res-23.jpg", "res-25.jpg", "res-21.jpg"],
      },
    ],
  },
  {
    slug: "urban-interventions",
    searchTitle: "Urban Design & Public Space Projects in Karachi",
    title: "Urban Interventions",
    description: "Public-space proposals that make streets easier to walk, easier to access, and more inviting.",
    cover: "urban-7.jpg",
    projects: [
      {
        title: "Tariq Road & Liberty Chowk",
        description: "A proposal for Karachi’s Tariq Road and Liberty Chowk to improve walkability, accessibility, and neighborhood green space.",
        scope: "Urban design, public landscape and pedestrian planning",
        images: ["urabn-1.jpg", "urban-4.jpg", "urban-12.jpg", "urban-11.jpg", "urban-10.jpg", "urban-9.jpg", "urban-8.jpg", "urban-7.jpg", "urban-6.jpg", "urban-5.jpg", "urban-3.jpg", "urban-2.jpg"],
      },
    ],
  },
];

export function getProjectCategory(slug: string) {
  return portfolio.find((category) => category.slug === slug);
}
