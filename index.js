function addingtask() {

    let taskinput = document.getElementById("taskInput").value;
    console.log(taskinput);

    if (taskinput == "") {
        alert("Please add task");
    }
    else{
        const li = document.createElement("li")
        li.innerText = taskinput;
        document.getElementById("taskList").appendChild(li)
        document.getElementById("taskInput").value = ""
    
    
        const deleteBtn = document.createElement("button");
        deleteBtn.innerText = "❌";
        deleteBtn.onclick = () => li.remove(); 
        li.appendChild(deleteBtn);
    


    }
}
