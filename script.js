const lecturerForm=document.getElementById("lecturerForm");
const lecturerTable=document.getElementById("lecturerTable").getElementsByTagName("tbody")[0];

let editIndex=-1;
lecturerForm.addEventListener("submit",function(event){

    event.preventDefault();
    const name=document.getElementById("lecturerName").value;
    const gender=document.getElementById("lecturerGender").value;
    const date=document.getElementById("dateBirth").value;
    const phone=document.getElementById("phoneNumber").value;
    const rate=document.getElementById("lecturerRate").value;

    if(editIndex===-1){
       addLecturer(name, gender, date, phone, rate);

    }else{
        updateLecturer(name, gender, date, phone, rate);
    }
    lecturerForm.reset();
});
function addLecturer(name, gender, date, phone, rate){
    const newRow = lecturerTable.insertRow();
    newRow.innerHTML=`<td>${name}</td>
            <td>${gender}</td>
            <td>${date}</td>
            <td>${phone}</td>
            <td>${rate}</td>
            <td>
                <button onclick="editLecturer(this)">Edit</button>
                <button onclick="deleteLecturer(this)">Delete</button>
                
            </td>  `;
}
function editLecturer(button){
    const row=button.parentElement.parentElement;
    document.getElementById("lecturerName").value=row.cells[0].textContent;
    document.getElementById("lecturerGender").value=row.cells[1].textContent;
    document.getElementById("dateBirth").value=row.cells[2].textContent;
    document.getElementById("phoneNumber").value=row.cells[3].textContent;
    document.getElementById("lecturerRate").value=row.cells[4].textContent;
    editIndex=row.rowIndx;
    document.getElementById("addLecturer").textContent="Update Lecturer";

}
function updateLecturer(name, gender, date, phone, rate){
    const row=lecturerTable.rows[editIndex-1];
    row.cells[0].textContent=name;
    row.cells[1].textContent=gender;
    row.cells[2].textContent=date;
    row.cells[3].textContent=phone;
    row.cells[4].textContent=rate;
    editIndex=-1;
    document.getElementById("addLecturer").textContent="Add Lecturer";

}
function deleteLecturer(button){
    const row=button.parentElement.parentElement;
    lecturerTable.deleteRow(row.rowIndex-1);
}