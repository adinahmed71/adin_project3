function submitCaseDetails() 
{
    let category=
	    document.getElementById("caseCategory").value;
    let lawyer= 
	    document.getElementById("preferredLawyer").value;
    let title= 
	    document.getElementById("Title").value;
    let opposing= 
	    document.getElementById("opposingParty").value;
    let description= 
	    document.getElementById("Description").value;
    let documentFile= 
	    document.getElementById("Document").value;

    if(category=="") 
    {
        alert("Please select the case category");
		return;
    }
	if(lawyer=="") 
    {
        alert("Please select the preferred lawyer.");
		return;
    }
	if(title=="") 
    {
        alert("Please fill up the opposing party name or organization.");
		return;
    }
    if(opposing=="") 
    {
        alert("Please fill up the opposing party name or organization.");
		return;
    }
	if(description=="") 
    {
        alert("Please fill up the description.");
		return;
    }
    document.getElementById("output3").innerHTML =
        "<h3>Submitted Case Details</h3>" +
        "<b>Case Category:</b>"+ category+"<br>"+
        "<b>Preferred Lawyer:</b>"+lawyer+"<br>"+
        "<b>Case Title:</b>"+ title +"<br>" +
        "<b>Opposing Party:</b>"+opposing+ "<br>" +
        "<b>Detailed Case Description:</b> " + description + "<br>" +
        "<b>Uploaded Document:</b> " + documentFile + "<br>" +
        "<b>Status:</b> Case details submitted!";
}