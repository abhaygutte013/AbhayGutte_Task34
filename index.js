const express=require("express");

const app=express();
const PORT=6969;

app.use(express.json());

let tasks=[];
let id=1;
app.post("/tasks",(req,res)=>{
    const {title,description,status}=req.body;
    const task={
        id:id++,
        title,
        description,
        status
    };
    tasks.push(task);
    res.status(201).json({
        message:"task added successfully",
        task
    });
});
app.get("/tasks",(req,res)=> {
    res.json(tasks);
});
app.get("/tasks/:id",(req,res)=>{
    const task=tasks.find(t=>t.id===parseInt(req.params.id));
    if(!task){
        return res.status(404).json({message:"task not found"});
    }   
    res.json(task);
});                                                                             app.put("/tasks/:id",(req,res)=>{
    const task=tasks.find(t=>t.id===parseInt(req.params.id));   
    if(!task){
        return res.status(404).json({
            message:"task not found"
        });
    }
    task.title=req.body.title;
    task.description=req.body.description;
    task.status=req.body.status;
    res.json({
        message:"task updated succcessfully",
        task
    });
    });

    app.patch("/tasks/:id",(req,res)=>{
        const task=tasks.find(t=>t.id==req.params.id);
        if(!task){
            return res.status(404).json({
                message:"task not found"
            });
        }
        task.status=req.body.status;
        res.json({
            message:"task status updated",
            task
        });
    });

    app.delete("/tasks/:id",(req,res)=>{
        const index=tasks.findIndex(t=>t.id==req.params.id);
        if(index===-1){
            return res.status(404).json({
                message:"task not found"
            });
        }
        tasks.splice(index,1);
        res.json({
            message:"task deleted successfully"
        });
    });

    app.listen(PORT,()=>{
        console.log(`Server running on http://localhost:${PORT}`);
    });