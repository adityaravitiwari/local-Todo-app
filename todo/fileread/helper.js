const fs=require("fs").promises;
const path=require("path");

const paths=path.join(__dirname,"../data/tasks.json")

const read= async()=>{
    try{
    const data= await fs.readFile(paths,"utf-8");

    return data?JSON.parse(data):[];}
    catch(e){
        return [];

    }
};
const write=async(task)=>{
await fs.writeFile(
    paths, JSON.stringify(task,null,2),
    "utf-8"
);


}
module.exports={
    read,
    write
};