import "./styles.css";
import { homeTab, menuTab, aboutTab } from "./content.js";

let content = document.getElementById("content");

const homeButton = document.getElementById("home");
homeButton.addEventListener("click", () => {
    content.innerText = "";
    homeTab(content)});

const menuButton = document.getElementById("menu");
menuButton.addEventListener("click", () => {
    content.innerText = "";
    menuTab(content)});

const aboutButton = document.getElementById("about");
aboutButton.addEventListener("click", () => {
    content.innerText = "";
    aboutTab(content)});