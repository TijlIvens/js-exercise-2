const adventList = document.getElementById("advent_list");

const adventPresents = [
  { day: 1, name: "Chocolate Bar" },
  { day: 2, name: "Mini Puzzle" },
  { day: 3, name: "Pair Of Festive Socks" },
  { day: 4, name: "Coloring Book With Crayons" },
  { day: 5, name: "Bag Of Holiday Cookies" },
  { day: 6, name: "Mini Christmas Ornament" },
  { day: 7, name: "Lip Balm" },
  { day: 8, name: "Deck Of Cards" },
  { day: 9, name: "Candy Cane" },
  { day: 10, name: "Holiday Stickers" },
  { day: 11, name: "Pair Of Gloves" },
  { day: 12, name: "Pack Of Hot Cocoa Mix" },
  { day: 13, name: "DIY Ornament Kit" },
  { day: 14, name: "Mini Hand Cream" },
  { day: 15, name: "Wind-Up Snowman Toy" },
  { day: 16, name: "Small Bag Of Popcorn" },
  { day: 17, name: "Holiday-Themed Notepad" },
  { day: 18, name: "Knitted Scarf" },
  { day: 19, name: "Gingerbread Cookie" },
  { day: 20, name: "Mini Board Game" },
  { day: 21, name: "Holiday Craft Supplies" },
  { day: 22, name: "Festive Nail Polish" },
  { day: 23, name: "Customizable Photo Ornament" },
  { day: 24, name: "Small Gift Card" },
];

const getRandomColor = () => {
  const randomColor = Math.floor(Math.random() * 16777215).toString(16);
  return `#${randomColor}`;
};

const hasOpenedAdventItem = (item) => {
  const openedItemsString = localStorage.getItem("opened-items");
  const openedItems = openedItemsString ? openedItemsString.split(",") : [];

  return openedItems.includes(item.day.toString());
};

const onClickAdventItem = (item) => {
  const adventDate = getDateOfAdventItem(item);
  const currentDate = new Date();

  if (adventDate > currentDate) {
    alert("This advent item has not been unlocked yet!");
  } else {
    alert(`You have unlocked: ${item.name}!`);

    const hasOpened = hasOpenedAdventItem(item);

    if (!hasOpened) {
      const openedItemsString = localStorage.getItem("opened-items");
      const openedItems = openedItemsString ? openedItemsString.split(",") : [];

      openedItems.push(item.day.toString());

      localStorage.setItem("opened-items", openedItems.join(","));

      displayItems();
    }
  }
};

const getDateOfAdventItem = (item) => {
  const currentDate = new Date();

  const adventDate = new Date(currentDate.getFullYear(), 11, item.day);

  return adventDate;
};

const addAdventItem = (item, isOpened) => {
  const itemBoxButton = document.createElement("button");
  itemBoxButton.classList.add("advent_box_item");
  itemBoxButton.style.opacity = isOpened ? 1 : 0.5;
  itemBoxButton.addEventListener("click", () => onClickAdventItem(item));

  const dayNumberBox = document.createElement("div");
  dayNumberBox.classList.add("day_number_box");
  dayNumberBox.style.backgroundColor = getRandomColor();
  const dayNumber = document.createElement("h1");
  dayNumber.innerText = item.day;
  dayNumberBox.appendChild(dayNumber);

  const adventItemContentBox = document.createElement("div");
  adventItemContentBox.classList.add("advent_content");
  const adventItemName = document.createElement("p");
  adventItemName.innerText = isOpened ? item.name : "locked";
  adventItemContentBox.appendChild(adventItemName);

  itemBoxButton.appendChild(dayNumberBox);
  itemBoxButton.appendChild(adventItemContentBox);

  adventList.appendChild(itemBoxButton);
};

const displayItems = () => {
  adventList.innerHTML = "";

  const mappedAdventItems = adventPresents.map((item) => {
    const isOpened = hasOpenedAdventItem(item);
    return { item, isOpened };
  });

  mappedAdventItems.forEach(({ item, isOpened }) =>
    addAdventItem(item, isOpened)
  );
};

displayItems();
