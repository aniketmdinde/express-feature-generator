export function createUser(req, res) {
  res.send("createUser controller working");
}

export function getUsers(req, res) {
  res.send("getUsers controller working");
}

export function getUser(req, res) {
  const {id} = req.params;
  res.send("getUser controller with id " + id + " working");
}

export function updateUser(req, res) {
  const {id} = req.params;
  res.send("updateUser controller with id " + id + " working");
}

export function deleteUser(req, res) {
  const {id} = req.params;
  res.send("deleteUser controller with id " + id + " working");
}