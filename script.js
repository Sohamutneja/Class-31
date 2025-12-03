function validateForm() {
    var x = document.forms["myForm"]["fname"].value;
    if (x == "") {
        alert("Name must be filled out");
        return false;
    }
    else document.write("Name submitted");
}function myfun()
{
    var inp= document.getElementById("id1");
    if (!inp.checkValidity())
    {
        document.getElementById("res").innerHTML = inp.validationMessage;
    }
    else
    {
        document.getElementById("res").innerHTML = "input ok"; 
    }
}