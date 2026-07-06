const parent = document.getElementById("parent");
const child = document.getElementById("child");

// -------- Capturing --------

parent.addEventListener("click", () => {
    console.log("Parent Capturing");
}, true);

child.addEventListener("click", () => {
    console.log("Child Capturing");
}, true);


// -------- Bubbling --------

parent.addEventListener("click", () => {
    console.log("Parent Bubbling");
});

child.addEventListener("click", () => {
    console.log("Child Bubbling");
});
