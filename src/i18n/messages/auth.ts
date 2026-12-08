// Mga salin para sa login, register, at mga mensahe ng validation at error ng account.

export const authEn = {
  "field.email": "Email",
  "field.password": "Password",
  "field.confirmPassword": "Confirm password",

  "login.title": "Log in",
  "login.subtitle": "Enter your account's email and password.",
  "login.submit": "Log in",
  "login.submitting": "Logging in...",
  "login.noAccount": "Don't have an account?",

  "register.title": "Create an account",
  "register.subtitle": "So you can keep track of your requests in one place.",
  "register.required": "Fields marked * are required.",
  "register.passwordHint": "At least 8 characters.",
  "register.submit": "Create account",
  "register.submitting": "Creating account...",
  "register.haveAccount": "Already have an account?",
  "register.confirm.title": "Check your email",
  "register.confirm.body":
    "We sent you a link to confirm your account. After confirming, you can log in.",
  "register.confirm.go": "Go to log in",

  "validation.email.required": "Please enter your email.",
  "validation.email.invalid":
    "The email format is not valid. Example: juan@email.com",
  "validation.password.required": "Please enter your password.",
  "validation.password.min": "Your password must be at least 8 characters.",
  "validation.confirm.required": "Please re-enter your password.",
  "validation.confirm.match": "The two passwords do not match.",

  "auth.error.invalid": "Incorrect email or password.",
  "auth.error.exists":
    "An account with this email already exists. Try logging in.",
  "auth.error.unconfirmed":
    "Your email is not confirmed yet. Check your inbox.",
  "auth.error.weak":
    "Your password is too weak. Use at least 8 characters.",
} as const;

export const authFil: Record<keyof typeof authEn, string> = {
  "field.email": "Email",
  "field.password": "Password",
  "field.confirmPassword": "Ulitin ang password",

  "login.title": "Mag-login",
  "login.subtitle": "Ilagay ang email at password ng account mo.",
  "login.submit": "Mag-login",
  "login.submitting": "Nagla-login...",
  "login.noAccount": "Wala ka pang account?",

  "register.title": "Gumawa ng account",
  "register.subtitle":
    "Para masubaybayan mo ang mga request mo sa isang lugar.",
  "register.required": "Ang may * ay kailangang sagutan.",
  "register.passwordHint": "Hindi bababa sa 8 karakter.",
  "register.submit": "Gumawa ng account",
  "register.submitting": "Gumagawa ng account...",
  "register.haveAccount": "May account ka na?",
  "register.confirm.title": "Tingnan ang email mo",
  "register.confirm.body":
    "Nagpadala kami ng link para i-confirm ang account mo. Pagkatapos mag-confirm, pwede ka nang mag-login.",
  "register.confirm.go": "Pumunta sa login",

  "validation.email.required": "Ilagay ang email mo.",
  "validation.email.invalid":
    "Mali ang format ng email. Halimbawa: juan@email.com",
  "validation.password.required": "Ilagay ang password mo.",
  "validation.password.min": "Dapat hindi bababa sa 8 karakter ang password.",
  "validation.confirm.required": "Ulitin ang password.",
  "validation.confirm.match": "Hindi magkapareho ang dalawang password.",

  "auth.error.invalid": "Mali ang email o password.",
  "auth.error.exists":
    "May account na gamit ang email na ito. Subukang mag-login.",
  "auth.error.unconfirmed": "Hindi pa na-confirm ang email mo. Tingnan ang inbox mo.",
  "auth.error.weak":
    "Masyadong mahina ang password. Gumamit ng hindi bababa sa 8 karakter.",
};
