import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import emailjs from 'emailjs-com';


export const Contact = () => {

    const [formData, setFormData] = useState({
        name:"",
        email:"",
        message:"",

    });

  

const SERVICE_ID = "service_sghdhaf";
const TEMPLATE_ID = "template_8z2mlfs";
const PUBLIC_KEY = "9_mAv5RsVBrfzeOJw";
const handleSubmit = (e) => {
    e.preventDefault()

emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, e.target, PUBLIC_KEY).then((result) => {
    alert("Message sent successfully! I will get back to you as soon as possible. Thank you for reaching out.");
    setFormData({name: "", email: "", message: ""});
}).catch(() => alert("Oops! Something went wrong. Please try again. "));

};



    return (
        <section id="contact" className="contact-form-section">
            <RevealOnScroll>
            <div className="contact-form-content">
                    <h2>Tell me about your project.</h2>
                    <form className="contact-form-fields" onSubmit={handleSubmit}>
                        <div className="contact-form-field">
                            <label htmlFor="name">YOUR NAME</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                className="contact-form-input"
                           placeholder="Your name"
                           onChange={(e) => setFormData({...formData, name: e.target.value})}
                           />
                        </div>

                        <div className="contact-form-field">
                            <label htmlFor="email">YOUR EMAIL</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formData.email}
                                className="contact-form-input"
                           placeholder="you@example.com"
                           onChange={(e) => setFormData({...formData, email: e.target.value})}
                           />
                        </div>

                        <div className="contact-form-field contact-form-message">
                            <label htmlFor="message">TELL ME A LITTLE ABOUT YOUR PROJECT</label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows={5}
                                value={formData.message}
                                className="contact-form-input"
                           placeholder="Goals, timeline, or anything that helps me understand the idea."
                           onChange={(e) => setFormData({...formData, message: e.target.value})}
                           />
                        </div>
<button type="submit" className="contact-form-submit">[ SEND MESSAGE ] <span>↗</span></button>
                    </form>
                </div>
            </RevealOnScroll>
        </section>
    );
};
