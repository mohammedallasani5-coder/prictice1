// ======== Get Elements ========
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood = 'create';
let tmp;

// ======== Get Total ========
function getTotal() {
  if(price.value != ''){
    let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
    total.innerHTML = result;
    total.style.background = '#040';
  } else {
    total.innerHTML = '';
    total.style.background = '#a00d02';
  }
}

// ======== LocalStorage ========
let dataPro;
if(localStorage.prodect != null){
  dataPro = JSON.parse(localStorage.prodect);
} else {
  dataPro = [];
}

// ======== Create / Update ========
submit.onclick = function(){
  let newPro = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value.toLowerCase()
  }

  if(title.value != '' && price.value != '' && category.value != '' && +count.value <=100){
    if(mood === 'create'){
      if(+newPro.count > 1){
        for(let i=0;i<+newPro.count;i++){
          dataPro.push(newPro);
        }
      } else {
        dataPro.push(newPro);
      }
    } else {
      dataPro[tmp] = newPro;
      mood = 'create';
      submit.innerHTML = 'Create';
      count.style.display = 'block';
    }
  }

  localStorage.setItem('prodect', JSON.stringify(dataPro));
  clearData();
  showData();
}

// ======== Clear Data ========
function clearData(){
  title.value = '';
  price.value = '';
  taxes.value = '';
  ads.value = '';
  discount.value = '';
  total.innerHTML = '';
  count.value = '';
  category.value = '';
}

// ======== Read ========
function showData(){
  let table = '';
  for(let i=0;i<dataPro.length;i++){
    table += `<tr>
      <td>${i+1}</td>
      <td>${dataPro[i].title}</td>
      <td>${dataPro[i].price}</td>
      <td>${dataPro[i].taxes}</td>
      <td>${dataPro[i].ads}</td>
      <td>${dataPro[i].discount}</td>
      <td>${dataPro[i].total}</td>
      <td>${dataPro[i].category}</td>
      <td><button onclick="updateDate(${i})" id="update">update</button></td>
      <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
    </tr>`;
  }
  document.getElementById('tbody').innerHTML = table;
  let btndelete = document.getElementById('deleteAll');

  if(dataPro.length > 0){
    btndelete.innerHTML = `<button onclick="deleteAll()">Delete All (${dataPro.length})</button>`;
  } else { btndelete.innerHTML = ''; }
}
showData();

// ======== Delete ========
function deleteData(i){
  dataPro.splice(i,1);
  localStorage.setItem('prodect', JSON.stringify(dataPro));
  showData();
}

function deleteAll(){
  localStorage.removeItem('prodect');
  dataPro.splice(0);
  showData();
}

// ======== Update ========
function updateDate(i){
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  taxes.value = dataPro[i].taxes;
  ads.value = dataPro[i].ads;
  discount.value = dataPro[i].discount;
  getTotal();
  count.style.display = 'none';
  category.value = dataPro[i].category;
  submit.innerHTML = 'Update';
  mood = 'update';
  tmp = i;
  scroll({
top:0,
behavior:"smooth"
  });
}

// ======== Search ========
let searchMood = 'title';
const searchInput = document.getElementById('search');
document.getElementById('searchTitle').onclick = function(){
  searchMood = 'title';
  searchInput.placeholder = 'Search By Title';
  searchInput.focus();
}
document.getElementById('searchCategory').onclick = function(){
  searchMood = 'category';
  searchInput.placeholder = 'Search By Category';
  searchInput.focus();
}

searchInput.onkeyup = function(){
  let val = searchInput.value.toLowerCase();
  let table = '';
  for(let i=0;i<dataPro.length;i++){
    if(searchMood === 'title' && dataPro[i].title.includes(val) ||
       searchMood === 'category' && dataPro[i].category.includes(val)){
      table += `<tr>
        <td>${i+1}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
        <td><button onclick="updateDate(${i})" id="update">update</button></td>
        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
      </tr>`;
    }
  }
  document.getElementById('tbody').innerHTML = table;
}

// ======== Dark Mode + Fade-In ========
const modeBtn = document.getElementById('modeToggle');
let darkMode = localStorage.getItem('darkMode');
const enableDarkMode = () => {
  document.body.classList.add('dark');
  modeBtn.textContent = '☀️ Light Mode';
  localStorage.setItem('darkMode','enabled');
}
const disableDarkMode = () => {
  document.body.classList.remove('dark');
  modeBtn.textContent = '🌙 Dark Mode';
  localStorage.setItem('darkMode','disabled');
}
if(darkMode === 'enabled') enableDarkMode();
modeBtn.onclick = () => {
  darkMode = localStorage.getItem('darkMode');
  if(darkMode !== 'enabled') enableDarkMode();
  else disableDarkMode();
}
window.addEventListener('load', ()=> document.body.classList.add('loaded'));
