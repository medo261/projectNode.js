const express = require('express')
const app = express()
app.use(express.json())
const port = 3000
const users=[]

app.get('/users', (req, res) => {
  if(users.length ==0){
    res.send("user is not found")
    return
  }
  
    res.send(users)
})
app.get('/two', (req, res) => {
  res.send('Hello World!')
})

app.post('/3', (req, res) => { 
const user=req.body
const findUser=users.find((x)=>x.id === user.id)
if(findUser){
    res.status(201).send('Already find the user')
    return
}
    users.push(user)

  res.status(201).send('create Api')
})
app.delete("/users/:id",(req,res)=>{
    const {id}=req.params
    const findUserIndex=users.findIndex((x)=> x.id === id)
    if(findUserIndex==-1){
res.status(400).send("user not found")
    }
    users.splice(findUserIndex,1)
        res.status(200).send("delete users successfully")
    
})


app.listen(port, () => {
  console.log(` create server${port}`)
})