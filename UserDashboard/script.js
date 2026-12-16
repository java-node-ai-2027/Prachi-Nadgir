let tableBody = document.getElementById("table-body")
let totalUsers = document.querySelector(".card1")
let activeUsers = document.querySelector(".card2")
let inactiveUsers = document.querySelector(".card3")
let aIp = document.querySelector(".card4")
let MaleFemale = document.querySelector(".card5")
let Search = document.querySelector('#search')
let DropBox = document.querySelector('#dropb')

function display(userList) {
 if (!userList || userList.length === 0) {
    tableBody.innerHTML = `
      <tr class="table-row">
        <td colspan="5" style="text-align: center;">No user found</td>
      </tr>`;
    return;
  }

  let rows = '';
  userList.forEach((user) => {
    rows += `
      <tr class="table-row">
        <td colspan="2">${user.id}</td>
        <td colspan="2">${user.name}</td>
        <td colspan="2">${user.email}</td>
        <td colspan="2">${user.gender}</td>
        <td colspan="2">${user.status}</td>
      </tr>`;
  });
  tableBody.innerHTML = rows;
}

async function fetchUsers(){
    try{
           let response= await fetch('https://gorest.co.in/public/v2/users')
           if(!response.ok){
               throw new Error(`HTTP error! Status: ${response.status}`);
             }

            const allusers = await response.json();
            display(allusers)

             const total = allusers.length;
             const activeCount = allusers.filter(user => user.status === "active").length;
             const inactiveCount = allusers.filter(user => user.status === "inactive").length;
             const maleCount = allusers.filter(user => user.gender === "male").length;
             const femaleCount = allusers.filter(user => user.gender === "female").length;
             
             const activeP = total > 0 ? Math.round((activeCount/total)*100) : 0
             const inactiveP = total > 0 ? Math.round((inactiveCount/total)*100) : 0


              totalUsers.innerHTML = `Total Users <p>${total}</p>`;
              activeUsers.innerHTML = `Active Users <p>${activeCount}</p>`;
              inactiveUsers.innerHTML = `Inactive Users <p>${inactiveCount}</p>`;
              aIp.innerHTML = `Active% and Inactive% <p>${activeP}% and ${inactiveP}%</p>`;
              MaleFemale.innerHTML = `Male and Female <p>${maleCount} and ${femaleCount}</p>`;
       
  function filterUsers() {
  const searchTerm = Search.value.trim().toLowerCase();
  const selectedStatus = DropBox.value.toLowerCase(); 

  const filteredUsers = allusers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm);

    const matchesStatus =
      selectedStatus === "" ||
      selectedStatus === "all status" ||
      user.status.toLowerCase() === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  display(filteredUsers);
}

Search.addEventListener("input", filterUsers);
DropBox.addEventListener("change", filterUsers);

}
   catch(error){
        console.error("Failed to fetch users", error)
   }
   
}
fetchUsers();