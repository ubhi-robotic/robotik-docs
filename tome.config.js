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
      pages: ["meetings/schedule", "meetings/template", "meetings/pertemuan_1"],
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
        "sop/submitting-projects",
        "sop/competition-preparation",
        "sop/publishing-documentation",
        "sop/git-workflow",
        "sop/hardware-safety",
        "sop/electrical-safety",
        "sop/laboratory-cleanliness",
      ],
    }
  ],
  socialLinks: [
    { platform: "github", url: "https://github.com/ubhi-robotic/robo-docs" },
  ],
};
