/*******************************************
* LoginForm.jsx 
* CJ 12/30/2026
* LoginForm Component
* email and password fields
* button to submit 
********************************************/

function LoginForm() {
    return (
        <form>
            <h2>Sign In</h2>

            <div>
                <label htmlFor="email">
                    Email Address
                </label>

                <input 
                  id="email"
                  type="email"
                  placeholder="abc@gmail.com"
                />
            </div>

            <div>
                <label htmlFor="password">
                  Password
                </label>

                <input 
                  id="password"
                  type="password"
                  placeholder="Enter password"
                />
            </div>

            <button type="submit">
              Sign In
            </button>
        </form>
    )
}

//Makes the component available elsewhere
export default LoginForm
