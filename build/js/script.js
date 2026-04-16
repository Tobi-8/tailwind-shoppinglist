// const { is } = require("express/lib/request");

const itemForm = document.getElementById("item-form");
const itemInput = document.getElementById("item-input");
const itemList = document.getElementById("item-list");
const clearBtn = document.getElementById("clear");
const itemFilter = document.getElementById("filter");
const formBtn = itemForm.querySelector("button");
let isEditMode = false;

const displayItems = () => {
  const itemsFromStorage = getItemsFromStorage();

  itemsFromStorage.forEach((item) => addItemToDOM(item));
  // console.log(itemsFromStorage);

  checkUI();
};

const onAddItemSubmit = (e) => {
  e.preventDefault();

  const newItem = itemInput.value;
  // console.log(newItem);
  //Validate Input
  if (newItem === "") {
    alert("please add an item");
    return; //basically tells the function to stop
  }

  //check for edit mode
  if (isEditMode) {
    const itemToEdit = itemList.querySelector(
      ".border-gray-900.text-blue-500.bg-black"
    );
    removeItemFromStorage(itemToEdit.textContent);
    itemToEdit.classList.remove("border-gray-900", "text-blue-500", "bg-black");
    itemToEdit.remove();
    isEditMode = false;
  } else {
    if (checkIfItemExists(newItem)) {
      alert('that item already exists');
      itemInput.value = "";
      return;
    }

  }

  //Create item DOM element
  addItemToDOM(newItem);

  //Add item to local storage
  addItemToStorage(newItem);

  checkUI();

  itemInput.value = ""; //it clears the input everytime the function runs, to avoid manually clearing it yourself
};

const addItemToDOM = (item) => {
  //Create list item
  const li = document.createElement("li");
  li.className =
    "w-full  p-2 border border-gray-400 rounded-lg flex justify-between font-bold";
  li.appendChild(document.createTextNode(item));

  // console.log(li);

  //basically creates a text inside the li and appends it(add it inside the child)

  // basically appendChild adds a element to the back of the previously exisiting onemptied, but it would stil be inside
  // the parent element

  const button = createButton();
  li.appendChild(button);

  //Add li to the DOM
  itemList.appendChild(li);
};

const createButton = (classes) => {
  const button = document.createElement("button");
  button.className = "remove-item";
  button.appendChild(
    createIcon("fa-solid fa-xmark  text-red-500 cursor-pointer"),
  );
  return button;
};

const createIcon = (classes) => {
  const icon = document.createElement("i");
  icon.className = classes;
  return icon;
};

const addItemToStorage = (item) => {
  const itemsFromStorage = getItemsFromStorage();

  //Add new item to array
  itemsFromStorage.push(item);

  //Convert to JSON string and set to local storage
  localStorage.setItem("items", JSON.stringify(itemsFromStorage));
};

const getItemsFromStorage = (item) => {
  let itemsFromStorage;
  if (localStorage.getItem("items") === null) {
    itemsFromStorage = [];
  } else {
    itemsFromStorage = JSON.parse(localStorage.getItem("items"));
  }
  return itemsFromStorage;
};

const onCLickItem = (e) => {
  if (e.target.parentElement.classList.contains("remove-item")) {
    removeItem(e.target.parentElement.parentElement);
  } else {
    setItemToEdit(e.target);
  }
};

const checkIfItemExists = (item) => {
  const itemsFromStorage = getItemsFromStorage();
    return itemsFromStorage.includes(item);
}



const setItemToEdit = (item) => {
  isEditMode = true;

  itemList
    .querySelectorAll("li")
    .forEach((li) =>
      li.classList.remove("border-gray-900", "text-blue-500", "bg-black"),
    );

  item.classList.add("border-gray-900", "text-blue-500", "bg-black");
  formBtn.innerHTML = '<i class="fa-solid fa-pen"></i> Update Item';
  formBtn.classList.add("bg-green-700");
  itemInput.value = item.textContent;
};

const removeItem = (item) => {
  // console.log(item);

  if (confirm("are you sure you want to delete this item?")) {
    //Remove item from DOM
    item.remove();

    //Remove item from storage
    removeItemFromStorage(item.textContent);

    checkUI();
  }
};

const removeItemFromStorage = (item) => {
  let itemsFromStorage = getItemsFromStorage();
  // console.log(itemsFromStorage);

  //Filter out items to be removed
  itemsFromStorage = itemsFromStorage.filter((i) => i !== item);   //creates an array for each item, and when the condition isn't met, it filters out the specific item that didn't pass the condition

    console.log(itemsFromStorage);

  //Re-set to localstorage
  localStorage.setItem("items", JSON.stringify(itemsFromStorage));
};

const clearItems = () => {
  if (confirm("are you sure you want to delete all i91tems")) {
    while (itemList.firstChild) {
      itemList.removeChild(itemList.firstChild);
    }

    //Clear from localStorage
    localStorage.removeItem("items");

    checkUI();
  }

  //basically saying that as long as there is an li, in the item list, keep on deleting it

  // How it works
  // It checks if the list has a first child (an item inside it).
  // While there is still an item:
  // it removes the first item
  // It keeps repeating until the list is completely empty.
};

const filterItems = (e) => {
  const items = document.querySelectorAll("li");
  const text = e.target.value.toLowerCase();
  // console.log(text);

  items.forEach((item) => {
    const itemName = item.textContent.toLowerCase();

    if (itemName.indexOf(text) != -1) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
};

const checkUI = () => {
  itemInput.value = "";

  const items = document.querySelectorAll("li");

  // console.log(items);

  if (items.length === 0) {
    clearBtn.style.display = "none";
    itemFilter.style.display = "none";
  } else {
    clearBtn.style.display = "block";
    itemFilter.style.display = "block";
  }

  formBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Add Item';

  formBtn.classList.remove("bg-green-700");

  isEditMode = false;
};
//Initailize app

const init = () => {
  //Event Listeners
  itemForm.addEventListener("submit", onAddItemSubmit);

  itemList.addEventListener("click", onCLickItem);

  clearBtn.addEventListener("click", clearItems);
  itemFilter.addEventListener("input", filterItems);
  document.addEventListener("DOMContentLoaded", displayItems);

  checkUI();
};
init();

//Crashcourse on local storage
// NOTE:
// YOU CAN ONLY STORE STRINGS IN LOCAL STORAGE AS KEY :VALUE PAIRS

// localStorage.setItem('name', 'brad');
// console.log(localStorage.getItem('name')); localStorage.removeItem('name');
// localStorage.clear();
