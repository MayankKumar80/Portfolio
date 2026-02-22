import emailjs from"emailjs-com"
import { useRef } from "react"

export default function Contact (){
    const form = useRef()
    const sendEmail = (e) => {
        e.preventDefault()

        emailjs.sendForm(
            
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            form.current,
            {
                publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
            }
        )
            .then(() => {
                alert("Message sent successfully!");
                e.target.reset();
            })
            .catch(() => {
                alert("Failed to send message");
            })
    }
    return (
        <section className="contact">
            <h1>Contact Me</h1>
            <form ref={form} onSubmit={sendEmail}>
                <input type="text" name="name" placeholder="Your Name" required></input>
                <input type="email" name="email" placeholder="Your Email" required></input>
                <textarea name="message" placeholder="Your Message" required></textarea>
                <button type="submit">Send message</button>
            </form>
        </section>
        
    )
}