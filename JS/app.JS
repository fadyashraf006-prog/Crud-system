var form = document.getElementById('productsDataForm')
var titleInput = document.getElementById('exampleInputTitle')
var priceInput = document.getElementById('exampleInputPrice')
var categoryInput = document.getElementById('exampleInputCategory')

var productsList = [];
var tableBody = document.querySelector('.table tbody')

editIndex= -1;
form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.dataset.role==="store") {
        creatProductList();
    }else{
        updataListIndex();
    }

    
    clearFormtInput();
    readListData();

})

function creatProductList() {
    productsList.push({ title: titleInput.value, price: priceInput.value, category: categoryInput.value })


}

function clearFormtInput() {
    titleInput.value = '';
    priceInput.value = '';
    categoryInput.value = '';

}

function readListData() {
    tableBody.innerHTML = ''
    for (var index = 0; index <productsList.length; index++) {
        var element = productsList[index];
        var htmlCode = `<tr>
        <th scope="row">${index}</th>
        <td>${element.title}</td>
        <td>${element.price}</td>
        <td>${element.category}</td>
        <td>
            <button onclick="deleteListProduct(${index})" class="btn btn-danger">Delete</button>
            <button onclick="editListElement(${index})" class="btn btn-warning">Edit</button>
        </td>
    </tr>`
        tableBody.insertAdjacentHTML('afterbegin', htmlCode)
    }

}
function deleteListProduct(index){
    productsList.splice(index,1)
      readListData();
  
}
function editListElement(index) {
    editIndex=index;
    var element=productsList[index]
    titleInput.value=element.title
    priceInput.value=element.price
    categoryInput.value=element.category  
    form.dataset.role='update'  
}
function updataListIndex(){
productsList.splice(editIndex,1,{title: titleInput.value, price: priceInput.value, category: categoryInput.value
})
form.dataset.role='store'

}


