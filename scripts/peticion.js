async function main(){
    const response = await fetch("http://localhost:3000/tareas/1", {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            titulo: "Nuevo titulo asdfsadf",
            completada: true
        })
    })
    const data = await response.json();
    console.log(data);

    //  Registrar tarea 
    const resPost = await fetch("http://localhost:3000/tareas", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            titulo: "Tarea nueva"
        })
    })
    const dataPost = await resPost.json();
    console.log(dataPost);

    //  Consultar todas 
    const resGet = await fetch("http://localhost:3000/tareas");
    const dataGet = await resGet.json();
    console.log(dataGet);

    //Consultar por ID
    const resGetId = await fetch("http://localhost:3000/tareas/2");
    const dataGetId = await resGetId.json();
    console.log(dataGetId);

    // Eliminar tarea
    const resDelete = await fetch("http://localhost:3000/tareas/1", {
        method: "DELETE"
    })
    const dataDelete = await resDelete.json();
    console.log(dataDelete);
}      

main();