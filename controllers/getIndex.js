export const getIndex = async (req, res) => {
  res.render("index", {
    title: "Inventory Application",
    h1: "Grocery Inventory",
    infoText:
      "Add, View, delete, update any products or categories to your Inventory!",
  });
};
