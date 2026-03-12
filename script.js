function addOrder(){

let dish=document.getElementById("dish").value
let price=document.getElementById("price").value

if(dish=="" || price==""){
alert("Enter dish and price")
return
}

let table=document.getElementById("orderTable")

let row=table.insertRow()

row.insertCell(0).innerHTML=dish
row.insertCell(1).innerHTML="₹"+price

let orders=document.getElementById("orders")
let sales=document.getElementById("sales")

orders.innerText = Number(orders.innerText)+1
sales.innerText = Number(sales.innerText)+Number(price)

document.getElementById("dish").value=""
document.getElementById("price").value=""

}