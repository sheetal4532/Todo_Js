document.querySelector('#push').onclick = function() {
    var input = document.querySelector('#newtask input');
    if(input.value.length == 0) {
        alert("Please enter a task");
    } 
    else {
        document.querySelector('#tasks').innerHTML += `
        <div class="task">
            <span class="taskname">
                ${input.value}
            </span>
            <div class="btns">
                <button class="edit"><i class="far fa-edit"></i></button>
                <button class="delete"><i class="far fa-trash-alt"></i></button>
            </div>
        </div>
        `;
        
        // Input box clear
        input.value = "";

        // Delete Function
        var delete_tasks = document.querySelectorAll(".delete");
        delete_tasks.forEach(function(button){
            button.onclick = function(){
                this.parentNode.parentNode.remove();
            }
        });

        // Complete Toggle
        var tasks = document.querySelectorAll(".task");
        tasks.forEach(function(task){
            task.onclick = function(e){
                if(!e.target.closest("button")){
                    this.classList.toggle('completed');
                }
            }
        });

        // Edit Function
       var edit_tasks = document.querySelectorAll(".edit");
			edit_tasks.forEach(function(button){
				button.onclick = function(e){
					e.stopPropagation();

					var taskSpan = this.parentNode.parentNode.querySelector(".taskname");

					taskSpan.contentEditable = true;
					taskSpan.focus();
				}
		});
	}
}
