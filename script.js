const studentForm=document.getElementById("student-form");
const studentName=document.getElementById("student-name");
const studentId=document.getElementById("student-id");
const studentGender=document.getElementById("gender");
const studentList=document.getElementById("student-list");
const studentSearch=document.getElementById("search");

const filter=document.getElementById("filter");
const clearAll=document.getElementById("clearBtn");

const totalStudent=document.getElementById("totalStudent");
const totalAbsent=document.getElementById("totalAbsent");
const totalPresent=document.getElementById("totalPresent");
const attendacePercentage=document.getElementById("attendencePercentage");


let students=JSON.parse(localStorage.getItem("myStudents")) || [];
studentForm.addEventListener("submit", function(event){
    event.preventDefault();
    
    const student={
        name:studentName.value,
        id:studentId.value,
        gender:studentGender.value,
        status:'Present'
    };
    students.push(student);
    console.log(student);
    showStudents();
    saveStudents();
    studentForm.reset();
});
function saveStudents(){
    localStorage.setItem("myStudents",JSON.stringify(students));
}

function showStudents(studentArray = students){
    studentList.innerHTML="";

    for(const student of studentArray){
       const div =document.createElement("div");
       if(student.gender === "Male"){
        div.textContent= `Name: ${student.name} || ID: ${student.id} || Male || attendace: ${student.status} `;
       }else{
        div.textContent= `Name: ${student.name} || ID: ${student.id} || Female || attendace: ${student.status} `;
       }
       
      const button =document.createElement("button");
      button.className="filterStatue";
      if(student.status==="Present"){
        button.textContent="Mark Absent";
      }else{
        button.textContent="Mark Present";
      }
      button.addEventListener("click",function(){
        if(student.status==="Present"){
            student.status="Absent";
        }else{
            student.status="Present";
        }
        showStudents(studentArray);
      });

    //Delete
      const deleted =document.createElement("button");
      deleted.textContent="Delete";
      deleted.className="deleteBtn";
      deleted.addEventListener("click",function(){
        const index=students.indexOf(student);
           students.splice(index,1);

           searchFilter();
           saveStudents();
      });

    //Edit
       const edit =document.createElement("button");
       edit.textContent="Edit";
       edit.className="editBtn";
       edit.addEventListener("click",function(){
        const newName=prompt("Enter new name:.", student.name);
        const newID=prompt("Enter new ID:.", student.id);
        const newSex=prompt("Enter new gender:.",student.gender);
        if(newName===null || newName.trim()===""){
            return;
        }
        if(newID===null || newID.trim()===""){
            return;

        }
        if(newSex===null || newSex.trim()===""){
            return;

        }
        student.name=newName.trim();
        student.id=newID.trim();
        student.gender=newSex.trim();

        searchFilter();
        saveStudents();
    });
       div.appendChild(edit);
       div.appendChild(deleted);
       div.appendChild(button);
       studentList.appendChild(div);
    }
    calculation();
}
function calculation(){
    console.log("Calculate Attendance is running");
    console.log("students:", students);
    const total=students.length;

    const present=students.filter(student =>{
        return student.status==="Present";
    }).length;

    const absent=students.filter(student =>{
        return student.status==="Absent";

    }).length;

    let percentage;

    if(total===0){
        percentage=0;
    }else{
        percentage=(present/total)*100;

    }
    totalStudent.textContent=total;
    totalPresent.textContent=present;
    totalAbsent.textContent=absent;
    attendacePercentage.textContent= percentage.toFixed(1)+"%"
}
function searchFilter(){
    const keyword=studentSearch.value.toLowerCase().trim();

    const sletecedStatus=filter.value;

    const result =students.filter(student =>{
         const matchSearch = student.name.toLowerCase().includes(keyword) || student.id.toLowerCase().includes(keyword);
         const matchStatus=sletecedStatus==="All" || student.status ===sletecedStatus;

         return matchSearch && matchStatus;
    });
    showStudents(result);
}
studentSearch.addEventListener("input",searchFilter);
filter.addEventListener("change", searchFilter);

clearAll.addEventListener("click",function(){
    const confirmDelete=confirm("Do you want to delete all !!");
    if(confirmDelete){
        students=[];
        showStudents();
        saveStudents();
    }
});

showStudents();