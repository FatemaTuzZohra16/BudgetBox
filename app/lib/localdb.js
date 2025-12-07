import localforage from "localforage";

localforage.config({
  name: "budgetbox",
  storeName: "budgetData",
});

export default localforage;
