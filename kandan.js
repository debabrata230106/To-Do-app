/* ℹ️ Future Enhancements for Kandan Task Manager

1. 🟰 Drag-and-Drop Task Movement
   - Enable drag-and-drop between sections using drag events for smoother UX.

2. ✏️ Inline Task Editing
   - Allow users to edit task title/body directly via contenteditable or modal.

3. 🔍 Task Filtering and Search
   - Add search bar to filter tasks by keyword, section, or creation date.

4. ⏰ Due Dates and Reminders
   - Let users assign due dates and highlight overdue tasks visually.

5. 🏷️ Custom Tags or Labels
   - Add color-coded labels like "urgent", "feature", "bug" for better categorization.

6. ↩️ Undo/Redo Functionality
   - Track task history and allow undo/redo for move, delete, and edit actions.

7. 🎨 Theme and Layout Customization
   - Add light/dark mode toggle and layout options (grid vs. list).

8. 📤 Export/Import JSON
   - Allow users to download/upload task data as JSON for backup or sharing.

9. 📱 Responsive Mobile UI
   - Optimize layout and touch interactions for mobile and tablet devices.

10. 🔐 User Authentication and Cloud Sync
    - Add login/signup and sync tasks to backend (Node.js, Firebase, etc.) for multi-device access.

*/



// make 4 array (database)
backlog = [
    {
        "id": 1,
        "title": "task1",
        "body": "task body"
    }
]
doing = [
    {
        "id": 1,
        "title": "task1",
        "body": "task body"
    }
]
review = [
    {
        "id": 1,
        "title": "task1",
        "body": "task body"
    }
]
done = [
    {
        "id": 1,
        "title": "task1",
        "body": "task body"
    }
]

// setup to persist data
// Save All Arrays to localStorage
function saveTasksToLocalStorage() {
  const data = {
    backlog,
    doing,
    review,
    done
  };
  localStorage.setItem("taskData", JSON.stringify(data));
}
// Load Arrays from localStorage on Page Load
function loadTasksFromLocalStorage() {
  const saved = localStorage.getItem("taskData");
  if (saved) {
    const data = JSON.parse(saved);
    backlog = data.backlog || [];
    doing = data.doing || [];
    review = data.review || [];
    done = data.done || [];
  }
}
loadTasksFromLocalStorage();



// the arrays shows in the html lists
const backlogList = document.querySelector('#backlog > ol');
const doingList = document.querySelector('#doing > ol');
const reviewList = document.querySelector('#review > ol');
const doneList = document.querySelector('#done > ol');

function renderTasks(ollist, taskArr) {
    ollist.innerHTML = ""; // Clear existing items


    let sectionname = "";
    if (taskArr == backlog) {sectionname = "backlog";}
    else if (taskArr == doing) {sectionname = "doing";}
    else if (taskArr == review) {sectionname = "review";}
    else if (taskArr == done) {sectionname = "done";}
    else {return;}
    
    document.querySelector('#backlog .total-task').textContent = `${taskArr.length} tasks`;
    document.querySelector('#doing .total-task').textContent = `${taskArr.length} tasks`;
    document.querySelector('#review .total-task').textContent = `${taskArr.length} tasks`;
    document.querySelector('#done .total-task').textContent = `${taskArr.length} tasks`;

    taskArr.forEach(task => {
        const li = document.createElement("li");

        // Create task container
        const taskDiv = document.createElement("div");
        taskDiv.id = `taskdiv-${sectionname}-${task.id}`;

        // Short view button
        const shortBtn = document.createElement("button");
        shortBtn.className = "short-view";
        const shortP = document.createElement("p");
        shortP.textContent = task.title;
        shortBtn.appendChild(shortP);

        // Detail view
        const detailDiv = document.createElement("div");
        detailDiv.className = "detail-view";
        detailDiv.hidden = true;
        const detailH3 = document.createElement("h3");
        const detailP = document.createElement("p");
        detailH3.textContent = task.title;
        detailP.textContent = task.body;
        detailDiv.appendChild(detailH3);
        detailDiv.appendChild(detailP);

        // Date
        const dateH5 = document.createElement("h5");
        dateH5.className = "date";
        // automatically detect current date.
        const today = new Date();
        const formattedDate = today.toISOString().split("T")[0]; // "2025-11-04"
        dateH5.textContent = `Date created: ${formattedDate}`;

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "del-btn";
        deleteBtn.textContent = "delete";

        // Move button
        const moveBtn = document.createElement("button");
        moveBtn.className = "move-btn";
        moveBtn.textContent = "move";

        // Move options
        const moveBtnsDiv = document.createElement("div");
        moveBtnsDiv.className = "move-btns";
        moveBtnsDiv.hidden = true;
        const movePrompt = document.createElement("p");
        movePrompt.textContent = "Where to move ?";
        moveBtnsDiv.appendChild(movePrompt);

        // move options set up
        if (sectionname == "backlog") {
            ["Doing", "Review", "Done"].forEach(section => {
            const moveOption = document.createElement("button");
            moveOption.className = `move-to-${section.toLowerCase()}`;
            moveOption.textContent = `${section}`;
            moveBtnsDiv.appendChild(moveOption);
            });
        }
        else if (sectionname == "doing") {
            ["Backlog", "Review", "Done"].forEach(section => {
            const moveOption = document.createElement("button");
            moveOption.className = `move-to-${section.toLowerCase()}`;
            moveOption.textContent = `${section}`;
            moveBtnsDiv.appendChild(moveOption);
            });
        }
        else if (sectionname == "review") {
            ["Doing", "Backlog", "Done"].forEach(section => {
            const moveOption = document.createElement("button");
            moveOption.className = `move-to-${section.toLowerCase()}`;
            moveOption.textContent = `${section}`;
            moveBtnsDiv.appendChild(moveOption);
            });
        }
        else {
            ["Doing", "Review", "Backlog"].forEach(section => {
            const moveOption = document.createElement("button");
            moveOption.className = `move-to-${section.toLowerCase()}`;
            moveOption.textContent = `${section}`;
            moveBtnsDiv.appendChild(moveOption);
            });
        }


        // Assemble taskDiv
        taskDiv.appendChild(shortBtn);
        taskDiv.appendChild(detailDiv);
        taskDiv.appendChild(dateH5);
        taskDiv.appendChild(deleteBtn);
        taskDiv.appendChild(moveBtn);
        taskDiv.appendChild(moveBtnsDiv);

        // Add to list
        li.appendChild(taskDiv);
        ollist.appendChild(li);
    });
}

// call for each
renderTasks(backlogList, backlog);
renderTasks(doingList, doing);
renderTasks(reviewList, review);
renderTasks(doneList, done);


// move options , short & detail view and del btn set up
document.querySelector('#list-container').addEventListener("click", event => {
  const target = event.target;

  // 🔹 SHORT VIEW toggle
  if (target.matches(".short-view") || target.closest(".short-view")) {
    const btn = target.closest(".short-view");
    const taskDiv = btn.closest("div[id^='taskdiv-']");
    const detailView = taskDiv.querySelector(".detail-view");
    if (detailView) detailView.hidden = !detailView.hidden;
    return;
  }

  // 🔹 MOVE BUTTON toggle
  if (target.matches(".move-btn") || target.closest(".move-btn")) {
    const btn = target.closest(".move-btn");
    const taskDiv = btn.closest("div[id^='taskdiv-']");
    const moveBtns = taskDiv.querySelector(".move-btns");
    if (moveBtns) moveBtns.hidden = !moveBtns.hidden;
    return;
  }

  // 🔹 DELETE TASK
  if (target.matches(".del-btn") || target.closest(".del-btn")) {
    const btn = target.closest(".del-btn");
    const taskDiv = btn.closest("div[id^='taskdiv-']");
    if (!taskDiv) return;

    const li = taskDiv.closest("li");
    const ol = li.closest("ol");
    
    // Extract task ID and section name from ID like "taskdiv-backlog-1"
    const parts = taskDiv.id.split("-");
    const sectionName = parts[1]; // "backlog"
    const taskId = parseInt(parts[2]); // "1"
    console.log(sectionName, taskId);

    // Get correct array
    let sectionArray;
    switch (sectionName) {
      case "backlog": sectionArray = backlog; break;
      case "doing": sectionArray = doing; break;
      case "review": sectionArray = review; break;
      case "done": sectionArray = done; break;
      default: return;
    }
    console.log(sectionArray); // it's ok

    // Remove task from array
    const index = sectionArray.findIndex(task => task.id === taskId);
    console.log(index); // it's ok
    if (index !== -1) {
        sectionArray.splice(index, 1);
        renderTasks(ol, sectionArray); // re-render this section
        saveTasksToLocalStorage(); // load to localstorage
    }
    return;
  }

  // 🔹 MOVE options task
  if (target.matches(".move-to-backlog") || target.closest(".move-to-backlog") || target.matches(".move-to-doing") || target.closest(".move-to-doing") || target.matches(".move-to-review") || target.closest(".move-to-review") || target.matches(".move-to-done") || target.closest(".move-to-done")) {
    // first add to backlog array then delete from that array from where it's called.

    // destination section finding
    const btn = target.closest("button[class^='move-to-']");
    const destinationParts = btn.className.split("-");
    const destinationSectionName = destinationParts[2]; // "doing"
    if (!destinationSectionName) return;
    console.log(destinationSectionName);
    
    // Get correct destination array & destinationOl
    const destinationOl = document.querySelector(`#${destinationSectionName} ol`);

    let destinationArray;
    switch (destinationSectionName) {
      case "backlog": destinationArray = backlog; break;
      case "doing": destinationArray = doing; break;
      case "review": destinationArray = review; break;
      case "done": destinationArray = done; break;
      default: return;
    }
    console.log("destination array: ", destinationArray); // doing

    // calling section finding
    const taskDiv = btn.closest("div[id^='taskdiv-']");
    if (!taskDiv) return;

    const li = taskDiv.closest("li");
    const ol = li.closest("ol");
    
    // Extract task ID and section name from ID like "taskdiv-backlog-1"
    const parts = taskDiv.id.split("-");
    const sectionName = parts[1]; // "backlog"
    const taskId = parseInt(parts[2]); // "1"
    console.log(sectionName, taskId);

    // Get correct array
    let sectionArray;
    switch (sectionName) {
      case "backlog": sectionArray = backlog; break;
      case "doing": sectionArray = doing; break;
      case "review": sectionArray = review; break;
      case "done": sectionArray = done; break;
      default: return;
    }
    console.log(`calling array: ${sectionArray}`); // backlog

    // add task to destinationArray & Remove task from Sectionarray
    const index = sectionArray.findIndex(task => task.id === taskId);
    console.log(index); // it's ok
    if (index !== -1) {
        destinationArray.push(sectionArray[index]);
        renderTasks(destinationOl, destinationArray); // render destination section
        saveTasksToLocalStorage(); // load to localstorage
        sectionArray.splice(index, 1);
        renderTasks(ol, sectionArray); // re-render calling section
        saveTasksToLocalStorage(); // load to localstorage
    }

    return;
  }
});




// working of add task buttons
const backlogAddBtn = document.querySelector('#backlog-add-btn');
const doingAddBtn = document.querySelector('#doing-add-btn');
const reviewAddBtn = document.querySelector('#review-add-btn');
const doneAddBtn = document.querySelector('#done-add-btn');

function takeNewTask() {
    let title = prompt(`Enter the title of the task --`);
    let body = prompt(`Enter the body of the task --`);
    let ID = parseInt(prompt(`Enter id --`));

    if (!title || !body || isNaN(ID)) {
        alert("Invalid input. Please try again.");
        return null;
    }

    return {"id": ID, "title": title, "body": body};
}

backlogAddBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const newTask = takeNewTask();
    if (newTask == null) return;
    backlog.push(newTask);
    renderTasks(backlogList, backlog);
    saveTasksToLocalStorage();
});

doingAddBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const newTask = takeNewTask();
    if (newTask == null) return;
    doing.push(newTask);
    renderTasks(doingList, doing);
    saveTasksToLocalStorage();
});

reviewAddBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const newTask = takeNewTask();
    if (newTask == null) return;
    review.push(newTask);
    renderTasks(reviewList, review);
    saveTasksToLocalStorage();
});

doneAddBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const newTask = takeNewTask();
    if (newTask == null) return;
    done.push(newTask);
    renderTasks(doneList, done);
    saveTasksToLocalStorage();
});



