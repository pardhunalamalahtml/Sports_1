function validateForm()
{
  const name=document.getElementById("name").value;
  const email=document.getElementById("email").value;
  const subject=document.getElementById("subject").value;
  const message=document.getElementById("message").value;
  if (name==="" || email==="" || subject==="")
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
