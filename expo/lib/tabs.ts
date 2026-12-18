// The app's places, defined once for the phone tab bar and Quick view's.
export const tabs = [
  { name: "index", title: "Packages", sf: { default: "music.note.list", selected: "music.note.list" }, md: "library_music" },
  { name: "reviews", title: "Reviews", sf: { default: "star", selected: "star.fill" }, md: "star" },
  { name: "contact", title: "Contact", sf: { default: "phone", selected: "phone.fill" }, md: "call" },
] as const;
