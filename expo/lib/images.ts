
// Jake's own event photos, the same ones the website uses for each kind of event.
const images: Record<string, number> = {
  weddings: require("../assets/categories/weddings.jpg"),
  corporate: require("../assets/categories/corporate.jpg"),
  schools: require("../assets/categories/schools.jpg"),
  private: require("../assets/categories/private.jpg"),
  edm: require("../assets/categories/edm.jpg"),
  karaoke: require("../assets/categories/karaoke.jpg"),
  av: require("../assets/categories/av.jpg"),
};

export const categoryImage = (id: string): number | undefined => images[id];
export const jakePhoto: number = require("../assets/categories/jake.jpg");
