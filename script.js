let task = JSON.parse(sessionStorage.getItem("task")) || [];

function showTask() {
    let output = "";

    for (let i = 0; i < task.length; i++) {
        output += `
            <div >
                <div class="card ">
                    <h5>${task[i].title}</h5>
                    <p>${task[i].description}</p>
                </div>
            </div>`;
    }

    document.getElementById("task").innerHTML = output;
}

function addTask() {
    let title = document.getElementById("title").value;
    let description = document.getElementById("description").value;

    task.push({ title: title, description: description });
    sessionStorage.setItem("task", JSON.stringify(task));

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    showTask();
}

document.getElementById("save").addEventListener("click", addTask);
showTask.apply();