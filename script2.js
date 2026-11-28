function checkProfile(name, specialization, experience, rating) 
{
            document.getElementById("output2").innerHTML =
                "<h3>Lawyer Profile Details</h3>" +
                    "<b>Name:</b>"+name+ "<br>"+
                    "<b>Specialization:</b>"+specialization+"<br>" +
                    "<b>Experience:</b>"+ experience+ "<br>" +
                    "<b>Client Rating:</b>"+rating+ "<br>";
}

function hireLawyer(name) 
{
    document.getElementById("output2").innerHTML =
        "<h2>Hire Request</h2><br>" +
        "Lawyer Name: " + name + "<br>" +
        "Status: Hire request sent!";
}


function bookLawyer(book) 
{
    document.getElementById("output2").innerHTML =
        "<h2>Appointment Booked</h2><br>" +
        "Lawyer Name: " + book + "<br>" +
        "Status: Appointment scheduled!";
}
function showReviews(lawyerName)
{
    if(lawyerName=="Barrister A.M. Mahbub Uddin")
    {
        document.getElementById("reviewModal1").style.display = "flex";
    }
    else if (lawyerName === "Adv.Tanjib-ul Alam")
    {
        document.getElementById("reviewModal2").style.display = "flex";
    }
    else if (lawyerName === "Adv. Mrs.Salma Sultanah")
    {
        document.getElementById("reviewModal3").style.display = "flex";
    }
}
function closeReviewModal(modalId)
{
    document.getElementById(modalId).style.display = "none";
}

function submitReview1()
{
    let rating=
      	document.getElementById("rating1").value;
    let comment= 
	    document.getElementById("comment1").value;

    if(comment=="")
    {
        alert("Please write a review comment.");
        return;
    }

    document.getElementById("reviews1").innerHTML =
        document.getElementById("reviews1").innerHTML +
        "<hr>" +
        "<h2>Adin Ahmed</h2>" +
        "<p>Rating: " + rating + "/5 —" + comment + "</p>";

    document.getElementById("comment1").value = "";
    document.getElementById("rating1").value = "5";
}

function submitReview2()
{
    let rating=
	    document.getElementById("rating2").value;
    let comment= 
	    document.getElementById("comment2").value;

    if(comment=="")
    {
        alert("Please write a review comment.");
        return;
    }

    document.getElementById("reviews2").innerHTML =
        document.getElementById("reviews2").innerHTML +
        "<hr>" +
        "<h2>Adin Ahmed</h2>" +
        "<p>Rating: " + rating + "/5 — " + comment + "</p>";

    document.getElementById("comment2").value = "";
    document.getElementById("rating2").value = "5";
}

function submitReview3()
{
    let rating= 
	    document.getElementById("rating3").value;
    let comment= 
	    document.getElementById("comment3").value;

    if(comment=="")
    {
        alert("Please write a review comment.");
        return;
    }

    document.getElementById("reviews3").innerHTML =
        document.getElementById("reviews3").innerHTML +
        "<hr>" +
        "<h2>Adin Ahmed</h2>" +
        "<p>Rating: " + rating + "/5 — " + comment + "</p>";

    document.getElementById("comment3").value = "";
    document.getElementById("rating3").value = "5";
}