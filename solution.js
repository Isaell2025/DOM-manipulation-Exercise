document.addEventListener("DOMContentLoaded", function ()
{
	solveTask1();
	solveTask2();
	solveTask3();
	solveTask4();
	solveTask5();
	solveTask6();
	solveTask7();
	solveTask8();
	solveTask9();
});

function solveTask1 ()
{
	const element = document.getElementById("task1");
	element.innerText = "This content has been changed!";
}

function solveTask2 ()
{
	const element = document.getElementById("task2");
	element.innerHTML = "<button>Submit</button>";
}

function solveTask3 ()
{
	document.body.style.backgroundColor = "#232323";
}

function solveTask4 ()
{
	const items = document.querySelectorAll(".item");
	items.forEach(function (item)
	{
		item.style.border = "2px solid black";
	});
}

function solveTask5 ()
{
	const link = document.getElementById("task5");
	link.href = "https://www.springboard.com/";
}

function solveTask6 ()
{
	const input = document.getElementById("task6");
	input.value = "DOM Master";
}

function solveTask7 ()
{
	const element = document.getElementById("task7");
	element.classList.add("new-class");
}

function solveTask8 ()
{
	const container = document.getElementById("task8");
	const button = document.createElement("button");
	button.innerText = "Click Me";
	container.appendChild(button);
}

function solveTask9 ()
{
	const element = document.getElementById("task9");
	element.parentNode.removeChild(element);
}