# @aniketmdinde/express-feature-generator

This is a learning project which is a CLI using inquirer. It is an attempt to learn how multi-step CLIs work and are made. In this project, I have implement "add" command for my CLI.

This is one of the projects which will help me creating a bigger project (my first npm package).

Since I am a learner and I have no prior knowledge of creating packages, I focused on learning through documentation having ChatGPT as a mentor. 

Note:
>None of the code written is produced or copied from ChatGPT, it was just used to create a roadmap of the entire project by creating milestones defining what to achieve and evaluate my code which I have written giving me feedback on improving my code.

## CLI Commands
Note:
>The example directory inside the project contains an express app which was used for testing the add command

Usage:
```
caramex add featureName [optional flags: --crud --force --dry-run --service --middleware]
```

Commands
```
add        Add a feature
```

### Add feature:
```
caramex add auth 
```
Output
```                
Created:
✔ src/routes/auth.routes.js
✔ src/controllers/auth.controller.js
✔ Registered and connected authRoutes in src/app.js
```

src/controllers/auth.controller.js
```
export function testAuth(req, res) {
  res.send("auth controller working");
}
```

src/routes/auth.routes.js
```
import { Router } from "express";
import { testAuth } from "../controllers/auth.controller.js";

const router = Router();

router.get("/test", testAuth);

export default router;
```

src/app.js
```
import express from "express";
import authRoutes from "./routes/auth.routes.js"

const app = express();

app.use(express.json());

// ROUTES
app.use("/auth", authRoutes)

export {app};
```

If again the command is used to create the same feature
```
❌ Feature "auth" already exists.
Use --force to overwrite or --dry-run to preview changes.
```

### Flags

1. CRUD - creates a crud template
```
caramex add user --crud
```
src/controllers/auth.controllers.js
```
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
```

src/routes/auth.routes.js
```
import { Router } from "express";
import { 
    createUser,
    getUsers,
    getUser,
    updateUser,
    deleteUser
} from "../controllers/user.controller.js";

const router = Router();

router.post("/", createUser);
router.get("/", getUsers);
router.get("/:id", getUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
```

2. FORCE - overwrite the existing feature
```
caramex add user --force
```

Output
```
Created:
✔ src/routes/auth.routes.js
✔ src/controllers/auth.controller.js
auth is already registered in src/app.js
```

3. DRY RUN - Simulates the behaviour but doesn't create files
```
caramex add user --dry-run
```

Output
```
🔍 DRY RUN — no files will be created
✔ src/routes/auth.routes.js
✔ src/controllers/auth.controller.js
✔ Registered and connected authRoutes in src/app.js
```

4. SERVICE and MIDDLEWARE

These are experimental and have not been implemented

### Additional features
These flags can be chained to get desired behaviours

## My learnings
This project helped me to learn core library features of `Node.js` for making add feature.

The following are my learnings:
- how CLI parses and implements flags
- how to change behaviour based on flags and decide the final output
- how to auto register these routes in the file
- how to structure multiple conditions
- how to make the CLI interactive using basic DX and improve user experience
- how to throw proper errors wherever required
