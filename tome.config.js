/** @type {import('@tomehq/core').TomeConfig} */
export default {
  name: "Robo-Docs",
  theme: {
    preset: "amber",
    mode: "auto",
  },
  navigation: [
    {
      group: "Beranda",
      pages: ["index"],
    },
    {
      group: "Komunitas",
      pages: ["community/rules", "community/cash"],
    },
    {
      group: "Pertemuan",
      pages: [
        "meetings/schedule",
        "meetings/template",
        {
          group: "2026-2027",
          pages: ["meetings/2026-2027/pertemuan_1"],
        },
        {
          group: "2025-2026",
          pages: ["meetings/2025-2026/pertemuan_1"],
        },
      ],
    },
    {
      group: "Kompetisi",
      pages: ["competitions/calendar"],
    },
    {
      group: "SOP",
      pages: [
        "sop/index",
        "sop/meeting",
        "sop/borrowing-equipment",
        "sop/competition-preparation",
        "sop/publishing-documentation",
        "sop/electrical-safety",
        "sop/laboratory-cleanliness",
      ],
    }
  ],
  socialLinks: [
    { platform: "github", url: "https://github.com/ubhi-robotic/robo-docs" },
  ],
};
