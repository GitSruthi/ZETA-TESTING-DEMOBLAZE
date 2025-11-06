class HomePage {
    // Sign Up elements
    get signUp() { return $('#signin2'); }
    get userName() { return $('#sign-username'); }
    get password() { return $('#sign-password'); }
    get signUpCta() { return $('//button[text()="Sign up"]'); }
     // Login elements
    get logIn() { return $('#login2'); }
    get logInUserName() { return $('#loginusername'); }
    get logInPassword() { return $('#loginpassword'); }
    get logInCta() { return $('//button[text()="Log in"]'); }

}
  
export default new HomePage ();