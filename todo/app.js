const express = require("express");
const {read, write}=require("./fileread/helper.js");


const app = express();
app.use(express.json());

const PORT = 3000;

app.get("/todo", async (req, res) => {
    const task=await read();
    res.json(task);

});
app.post("/todo" ,async (req,res)=>{
const task=await read();
const newtask={
    id: Date.now().toString(),
    ...req.body
};
task.push(newtask);
await write(task);
res.json(newtask);


});

app.put("/todo/:id", async (req, res)=>{
const task=await read();
const ind=task.findIndex(t=> t.id===req.params.id);
if(ind===-1){
    return res.status(404).json({
        message: "Not found This id"
    });}


    task[ind]={
        ...task[ind],
        ...req.body
    }
    await write(task);
    res.json(task[ind]);
}
);

app.delete("/todo/:id", async (req, res) => {
  const task = await read();
  const filtered = task.filter(t => t.id !== req.params.id);

  if (task.length === filtered.length) {
    return res.status(404).json({ message: "this id not found" });
  }

  await write(filtered);
  res.json({ message: "Deleted" });
});
app.get("/todo/:id", async (req, res) => {
  const task = await read();
  const find = task.find(t => t.id === req.params.id);

  if (!find) {
    return res.status(404).json({
      message: "This id not found"
    });
  } res.json(find);
});


app.listen(PORT, () => {
 console.log(`Server running on http://localhost:${PORT}`)
;
});
