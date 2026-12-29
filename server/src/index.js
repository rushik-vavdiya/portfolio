import { app } from './app.js'
import { published } from './content.js'
import { env } from './env.js'
import { Admin, connect } from './models.js'

await connect()
console.log(`Connected to MongoDB database "${env.dbName}".`)
if (!(await Admin.exists({}))) console.log('No admin account yet. Run: npm run create-admin')
// Read the content before the first visitor asks for it.
published().catch((error) => console.error(error.message))
app.listen(env.port, () => console.log(`API ready on http://localhost:${env.port}`))
