 function addStudent() {
               // Get form values
               const name = document.getElementById("name").value;
               const fatherName = document.getElementById("fatherName").value;
               const age = document.getElementById("age").value;
               const cnic = document.getElementById("cnic").value;
               const education = document.getElementById("Education").value;
            

               // Create a new student object
               const student = {
                   name,
                   fatherName,
                   age,
                   cnic,
                   education
               };

        
               console.log("Student added:", student);
           }

//on click of submit button
    function submitForm() {
               // Get form values
               const name = document.getElementById("name").value;
               const fatherName = document.getElementById("fatherName").value;
               const age = document.getElementById("age").value;
               const cnic = document.getElementById("cnic").value;
               const education = document.getElementById("Education").value;

               // Create a new student object
               const student = {
                   name,
                   fatherName,
                   age,
                   cnic,
                   education
               };

               console.log("Student added:", student);
               document.getElementById("studentForm").reset();

           }

           function previewStudent() {
               // Get form values
               const name = document.getElementById("name").value;
               const fatherName = document.getElementById("fatherName").value;
               const age = document.getElementById("age").value;
               const cnic = document.getElementById("cnic").value;
               const education = document.getElementById("Education").value;

               // Display the preview after pressing the Preview button
               const previewDiv = document.getElementById("studentPreview");
               previewDiv.innerHTML = `
                   <h3>Student Preview</h3>
                   <p><strong>Name:</strong> ${name}</p>
                   <p><strong>Father's Name:</strong> ${fatherName}</p>
                   <p><strong>Age:</strong> ${age}</p>
                   <p><strong>Cnic:</strong> ${cnic}</p>
                   <p><strong>Education:</strong> ${education}</p>
               `;
           }

           