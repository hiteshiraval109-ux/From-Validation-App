const form = document.getElementById("signuForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const mobileInput = document.getElementById("mobile");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmpassword");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const mobileError = document.getElementById("mobileError");
const confirmError = document.getElementById("confirmError");

const reqLength = document.getElementById("req-length");
const reqlower = document.getElementById("req-lower");
const reqUpper = document.getElementById("req-upper");
const reqnumber = document.getElementById("req-number");
const special = document.getElementById("req-special");

const togglepassword = document.getElementById("togglepassword");
const toggleconfirm = document.getElementById("toggleconfirm");

togglepassword.addEventListener("click",()=>{
    const type = passwordInput.getAnimations("type")=== "password" ? "text" : "password";
    passwordInput.setAttribute("type",type);
    togglepassword.classList.toggle("bi bi-eye-slash-fill");
    togglepassword.classList.toggle("bi bi-eye-fill");
});

passwordInput.addEventListener("input", () => {
  const val = passwordInput.value;
  reqLength.classList.toggle("text-danger", val.length < 8);
  reqLength.classList.toggle("text-success", val.length >= 8);

  reqLower.classList.toggle("text-danger", !/[a-z]/.test(val));
  reqLower.classList.toggle("text-success", /[a-z]/.test(val));

  reqUpper.classList.toggle("text-danger", !/[A-Z]/.test(val));
  reqUpper.classList.toggle("text-success", /[A-Z]/.test(val));

  reqNumber.classList.toggle("text-danger", !/[0-9]/.test(val));
  reqNumber.classList.toggle("text-success", /[0-9]/.test(val));

  reqSpecial.classList.toggle("text-danger", !/[!@#$?*&]/.test(val));
  reqSpecial.classList.toggle("text-success", /[!@#$?*&]/.test(val));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;
  //name
  const namePatten = /^[A-Za-z]+$/;
  if (nameInput.value.trim() === "") {
    nameError.textContent = "name is Requried! ";
    valid = false;
  } else if (!namePatten.test(nameInput.value.trim())) {
    nameError.textContent = "Only alphabetes allwoed!";
    valid = false;
  } else {
    nameError.textContent = "";
  }

  //email
  const emailPaten = /^\S+@\S+\.\S+$/;
  if (emailInput.value.trim() === "") {
    emailError.textContent = "email is Requried! ";
    valid = false;
  } else if (!emailPaten.test(emailInput.value.trim())) {
    emailError.textContent = "Invalid email formate!";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  //mobile
  const mobilePatten = /^\+?[1-9][0-9]{7,14}$/;
  if (mobileInput.value.trim() === "") {
    mobilError.textContent = "mobile number is Requried! ";
    valid = false;
  } else if (!mobilePatten.test(mobileInput.value.trim())) {
    mobilError.textContent = "Enter 10 digit Number!";
    valid = false;
  } else {
    mobilError.textContent = "";
  }
  //password
  const passval = passwordInput.value;
  const passvalid =
    passval.length >= 8 &&
    /[a-z]/.test(passval) &&
    /[A-Z]/.test(passval) &&
    /[0-9]/.test(passval) &&
    /[@!#$%&*?]/.test(passval);
  if (!passval) {
    passwordError.textContent =
      "password must be 8 Char,Include uppercase,lowercase,number& special Chae";
    valid = false;
  } else {
    passwordError.textContent = "";
  }
  if (confirmInput.value === "" || confirmInput.value !== passval) {
    confirmError.textContent = "Password is not match";
    valid = false;
  } else {
    confirmError.textContent = "";
  }
  if (valid) {
    const successAlert = document.getElementById("successAlert");
    successAlert.classList.add("show");

    setTimeout(() => {
      successAlert.classList.remove("show");
    }, 9000);
    form.reset();
    [reqLength, reqLower, reqNumber, reqSpecial, reqUpper].forEach((li) => {
      li.classList.remove("text-success");
      li.classList.add("text-danger");
    });
  }
});