function saveProfileChanges()
{
    let fullName =
        document.getElementById("fullName").value;
    let email =
        document.getElementById("email").value;
    let phone =
        document.getElementById("phone").value;
    let nid =
        document.getElementById("nid").value;
    let address =
        document.getElementById("address").value;
    if(fullName=="")
    {
        alert("Please fill up the full name.");
        return;
    }
    if (email=="")
    {
        alert("Please fill up the email address.");
        return;
    }
    if (email.indexOf("@")== -1||email.indexOf(".com")==-1)
    {
        alert("Please enter a valid email address with '@' and '.com'.");
        return;
    }
    if (phone=="")
    {
        alert("Please fill up the phone number.");
        return;
    }
    for (let i=0; i<phone.length; i++)
    {
        if (phone[i]<"0"||phone[i]>"9")
        {
            alert("Phone number must contain numbers only.");
            return;
        }
    }
    if (nid == "")
    {
        alert("Please fill up the NID number.");
        return;
    }
    for(let i=0; i<nid.length; i++)
    {
        if (nid[i]<"0"||nid[i]>"9")
        {
            alert("NID number must contain numbers only.");
            return;
        }
    }
    if(address=="")
    {
        alert("Please fill up the address.");
        return;
    }

    document.getElementById("output4").innerHTML =
        "<h3>Updated Profile Details</h3>" +
        "<b>Full Name:</b> " + fullName + "<br>" +
        "<b>Email Address:</b> " + email + "<br>" +
        "<b>Phone Number:</b> " + phone + "<br>" +
        "<b>NID No.:</b> " + nid + "<br>" +
        "<b>Address:</b> " + address + "<br>" +
        "<b>Status:</b> Profile details saved!";
}