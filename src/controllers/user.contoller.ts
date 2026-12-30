import {request, response} from "express";

import { getUserbyId, createUser } from "../services/user.service.js";

function getUser(req: typeof request, res: typeof response) {
  res.send("Get User");
}
function createUser(req: typeof request, res: typeof response) {
  res.send("Create User");
}

export { getUser };
