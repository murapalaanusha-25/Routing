function Contact(){
    return(
        <div>
            <h1>Contact Page</h1>
            <label>Email: </label>
            <input type="email" placeholder="Enter your email" />
            <br/><br/>
            <label>Message: </label>
            <textarea placeholder="Enter your message"></textarea>
            <br/><br/>
            <button>Submit</button>
        </div>
    )
}
export default Contact;