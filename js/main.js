var book_name =document.getElementById('book_name')
var url =document.getElementById('url')
var rowDate = document.getElementById('rowDate');
if(localStorage.getItem("protacts")!=null){
  var protactList=JSON.parse(localStorage.getItem("protacts"))
  dicplay() 
}
else{
  var protactList=[]
}
function isValidURL(str) {
  var pattern = new RegExp(
    '^(https?:\\/\\/)' +            
    '((([a-zA-Z0-9\\-]+)\\.)+[a-zA-Z]{2,})' + 
    '(\\:[0-9]{1,5})?' +        
    '(\\/.*)?$',                   
    'i'
  );
  return !!pattern.test(str);
}
function get(){
  if (book_name.value.length<3){
    alert("Site Name or Url is not valid, Please follow the rules below :      Site name must contain at least 3 characters  Site URL must be a valid one")
    return;
  }
  else{
  var protact = {
    name: book_name.value,
    URLl:url.value,
  }
  if (!isValidURL(protact.URLl)) {
    alert("Site Name or Url is not valid, Please follow the rules below :      Site name must contain at least 3 characters  Site URL must be a valid one");
    return;
  }
  protactList.push(protact)
  console.log(protact)
  book_name.value = ""
  url.value = ""
  localStorage.setItem("protacts",JSON.stringify(protactList))
  dicplay()
}
}
function deleteProtact(index){
  protactList.splice(index,1);
  localStorage.setItem("protacts", JSON.stringify(protactList));
  dicplay();
}
function dicplay(){
  var cartona = `
    <table class="table mt-4 ">
      <thead class="thead">
        <tr>
          <th style="width:17%;">Index</th>
          <th style="width:27%;">Website Name</th>
          <th style="width:25%;">Visit</th>
          <th style="width:25%;">Delete</th>
        </tr>
      </thead>
      <tbody class="tbody">
  `;

  for(var i=0; i<protactList.length; i++){
    cartona += `
      <tr class=" align-middle" >
        <td >${i+1}</td>
        <td >${protactList[i].name}</td>
        <td >
          <a href="${protactList[i].URLl}"  target="_blank" class="vis text-decoration-none mt-5">
            <i class="fa-solid fa-eye pe-2"></i> Visit
          </a>
        </td>
        <td >
          <button onclick="deleteProtact(${i})" class="del">
            <i class="fa-solid fa-trash-can pe-2"></i> Delete
          </button>
        </td>
      </tr>
    `;
  }

  cartona += `
      </tbody>
    </table>
  `;

  rowDate.innerHTML = cartona;
}

