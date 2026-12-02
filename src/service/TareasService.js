import { Router } from "express";
const TareasRouter = Router();

const tareas=[
    {
    id:1,
    titulo:"tarea 1",
    completada:false
    }
]

let contadorId = 1; //para evitar duplicacion de id

TareasRouter.get("/",(req,res)=>{
    //res para modificar el status code de la respuesta
    //json para enviar información en el body de la respuesta
res.status(200).json(tareas)
})

//Consultar una tarea por ID
TareasRouter.get("/:id",(req,res)=>{
    const id = req.params.id;
    if(id==undefined || isNaN(parseInt(id))){
        return res.status(400).json({error:"Id inválido"})
    }
    const tarea = tareas.find(tarea=>tarea.id==parseInt(id))
    if(!tarea){
        return res.status(404).json({error:"Tarea no encontrada"})
    }
    res.status(200).json(tarea)
})

//Registrar una tarea
TareasRouter.post("/",(req,res)=>{
    const {titulo} = req.body;
    if(titulo==undefined || typeof titulo !== "string" || titulo.trim()==""){
        return res.status(400).json({error:"El titulo es obligatorio"})
    }
    contadorId++;
    const nuevaTarea = {
        id: contadorId,
        titulo: titulo,
        completada: false
    }
    tareas.push(nuevaTarea)
    res.status(201).json({message:"Tarea registrada correctamente", tarea: nuevaTarea})
})

TareasRouter.patch("/:id",(req,res)=>{
    //obtener el id de la ruta
    const id = req.params.id;
    //obtener la informacion del body
    const {titulo,completada}=req.body;
    console.log(id,titulo,completada);
    //Validaciones
    if(titulo==undefined || typeof titulo !== "string" || titulo.trim()==""){
      return res.status(400).json({error:"El titulo es obligatorio"})
    }
    if(completada==undefined || typeof completada !== "boolean"){
        return res.status(400).json({error:"Completada es un dato obligatorio"})
    }
    if(id==undefined || isNaN(parseInt(id))){
        return res.status(400).json({error:"Id es un dato obligatorio"})
    }
   
    //find para buscar una tarea en array de tareas
    const tarea=tareas.find(tarea=>tarea.id==parseInt(id))
    //GUARDAR LA TAREA ENCONTRADA
  if(!tarea){
    return res.status(404).json({error:"Tarea no encontrada"})
  }
  //actualizar tarea
  tarea.titulo=titulo;
  tarea.completada=completada;
  //mandar respuesta
  res.json({message:"Tarea actualizada correctamente"})
})

//Eliminar tarea
TareasRouter.delete("/:id",(req,res)=>{
    const id = req.params.id;
    if(id==undefined || isNaN(parseInt(id))){
        return res.status(400).json({error:"Id inválido"})
    }
    const index = tareas.findIndex(tarea=>tarea.id==parseInt(id))
    if(index == -1){
        return res.status(404).json({error:"Tarea no encontrada"})
    }
    tareas.splice(index, 1)
    res.json({message:"Tarea eliminada correctamente"})
})

export default TareasRouter; //ocupar esta constante en otros arhivos