function signIn() {
	let username = document.getElementById("name").value.trim();
	let password1 = document.getElementById("password").value;

	if (username == "") {
		alert("Please enter your username.");
		return;
	}
	if (password1 == "") {
		alert("Please enter your password.");
		return;
	}

	localStorage.setItem("currentUser", username);
	window.location.href = "dashboard.html";
}

function registerUser()
{
	let regName = document.getElementById("regName").value;
	let regEmail = document.getElementById("regEmail").value;
	let regPhone = document.getElementById("regPhone").value;
	let regPassword = document.getElementById("regPassword").value;
	let regConfirm = document.getElementById("regConfirm").value;

	if (regName == "")
	{
		alert("Please enter your full name.");
		return;
	}
	if (regPassword == "")
	{
		alert("Please enter your password.");
		return;
	}
	if (regEmail == "")
	{
		alert("Please enter your email Id.");
		return;
	}
	if (regEmail.indexOf("@") == -1 || regEmail.indexOf(".com") == -1)
	{
		alert("Please enter a valid email address with '@' and '.com'.");
		return;
	}
	if (regPhone == "")
	{
		alert("Please enter your phone number.");
		return;
	}
	for (let i = 0; i < regPhone.length; i++)
	{
		if (regPhone[i] < "0" || regPhone[i] > "9")
		{
			alert("Phone number must contain numbers only.");
			return;
		}
	}
	if (regConfirm == "")
	{
		alert("Please make sure to confirm your password.");
		return;
	}
	if (regPassword !== regConfirm)
	{
		alert("Passwords do not match.");
		return;
	}

	let clients = JSON.parse(localStorage.getItem("clients")) || [];
	let newClient = {
		username: regName,
		email: regEmail,
		phone: regPhone,
		password: regPassword
	};
	clients.push(newClient);
	localStorage.setItem("clients", JSON.stringify(clients));

	alert("Registration successful! Please sign in.");
	window.location.href = "login.html";
}