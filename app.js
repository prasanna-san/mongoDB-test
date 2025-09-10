const express = require('express')
const app = express()
const cors = require('cors')
const port = 4000
const mongoose = require('mongoose')
require('dotenv').config()

app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello World!')
})


// databases files
require("./modals/test")


app.use(express.json())


app.use(require("./routes/activity"))


// mongo connection
mongoose.connect(process.env.MONGO_URL)
mongoose.connection.on("connected", async () => {
    console.log("DB sahi hai");
    try{
        const collection = mongoose.connection.db.collection('tests')
        await collection.dropIndex('email_1')
        console.log('Dropped stale index email_1 from tests')
    }catch(err){
        if(err && err.codeName === 'IndexNotFound'){
            console.log('Index email_1 not found; nothing to drop')
        }else{
            // ignore other errors to avoid blocking app startup
        }
    }
})
mongoose.connection.on("error", (err) => {
    console.log("DB galat hai", err);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
