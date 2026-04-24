function validateForm()
{
  const name=document.getElementById("name").value;
  const email=document.getElementById("email").value;
  const password=document.getElementById("password").value;
  const confirmpassword=document.getElementById("confirmpassword").value;

  if (name===""||email===""||password===""||confirmpassword==="")
  {
    Swal.fire({
    title: "Error",
    text: "Please fill all fields",
    icon: "warning"
  });
    return false;
  }
  alert("Registered Successfully!");
  return true;
}
