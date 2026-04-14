export const get404 = (req, res) => {
  res.send(
    `Error 404 page!\nThe page you are looking for doesnt exists!\nPlease go back to home page!`,
  );
};
