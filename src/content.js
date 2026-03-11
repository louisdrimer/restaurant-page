import pizza from "./pizza.jpg";

// Home tab
function homeTab(element) {
    const imgPizza = document.createElement("img");
    imgPizza.src = pizza;

    const title = document.createElement("h1");
    title.innerText = "Welcome to my restaurant!";

    element.appendChild(title);
    element.appendChild(imgPizza);
};

// Menu tab
function menuTab(element) {
    const listHeading = document.createElement("h2");
    listHeading.innerText = "We serve:"

    const menuList = document.createElement("ul");

    const menuText = ["Pizza", "Pasta", "Lasagna"];

    menuText.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.innerText = item;
        menuList.appendChild(listItem);
    });

    element.appendChild(listHeading);
    element.appendChild(menuList);
};

// About tab
function aboutTab(element) {
    const aboutText = document.createElement("p");
    aboutText.innerText = "This page is brought to you by professional chefs."

    element.appendChild(aboutText);
};

export { homeTab, menuTab, aboutTab };