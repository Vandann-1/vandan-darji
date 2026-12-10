export interface ClientLogo {
  id: string;
  name: string;
  src: string;
  shape: "circle" | "square" | "wide";
}

export const clientsData = {
  label: "Clients I've worked with",
  periodBadge: "(9 brands · in 6 months)",
  items: [
    {
      id: "prince-collection",
      name: "Prince Collection",
      src: "/images/clients/prince-collection.jpg",
      shape: "square",
    },
    {
      id: "client-w",
      name: "Web Studio Partner",
      src: "/images/clients/client-w.jpg",
      shape: "circle",
    },
    {
      id: "allure",
      name: "Allure Salon Mahim",
      src: "/images/clients/allure.jpg",
      shape: "circle",
    },
    {
      id: "watchera",
      name: "WatchEra",
      src: "/images/clients/watchera.jpg",
      shape: "circle",
    },
    {
      id: "haridra",
      name: "Haridra Food Safety Assurance",
      src: "/images/clients/haridra.jpg",
      shape: "circle",
    },
    {
      id: "client-g",
      name: "G Growth Partner",
      src: "/images/clients/client-g.jpg",
      shape: "circle",
    },
    {
      id: "thinknshop",
      name: "Thinknshop",
      src: "/images/clients/thinknshop.jpg",
      shape: "circle",
    },
    {
      id: "placfy",
      name: "PLACFY",
      src: "/images/clients/placfy.jpg",
      shape: "square",
    },
    {
      id: "freelancewala",
      name: "Freelance Wala",
      src: "/images/clients/freelancewala.jpg",
      shape: "wide",
    },
  ] as ClientLogo[],
};
