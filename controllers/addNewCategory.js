export const addNewCategoryForm = (req, res) => {
  res.render("newCategoryForm", {
    title: "Inventory Application",
    h1: "Add New Category",
  });
};
