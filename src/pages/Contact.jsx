import { useState } from "react";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  function handleChange(e){
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e){
    e.preventDefault();
    alert("Message sent successfully!");
  }

  return (

    <section style={styles.contactSection}>

      <div style={styles.overlay}></div>

      <div style={styles.container}>

        <h1 style={styles.heading}>Contact Us</h1>

        <p style={styles.subtext}>
          Have questions about your order or menu? Reach out to us.
        </p>

        <div style={styles.grid}>

          {/* Contact Info */}

          <div style={styles.infoBox}>

            <h2>Restaurant Info</h2>

            <p>📍 Bangalore, India</p>
            <p>📞 +91 98765 43210</p>
            <p>📧 support@restaurant.com</p>

            <p style={{marginTop:"20px"}}>
              Scan the QR at your table to order food directly from your phone.
            </p>

          </div>


          {/* Contact Form */}

          <form style={styles.form} onSubmit={handleSubmit}>

            <input
              style={styles.input}
              type="text"
              name="name"
              placeholder="Your Name"
              onChange={handleChange}
              required
            />

            <input
              style={styles.input}
              type="email"
              name="email"
              placeholder="Your Email"
              onChange={handleChange}
              required
            />

            <textarea
              style={styles.textarea}
              name="message"
              placeholder="Your Message"
              rows="5"
              onChange={handleChange}
              required
            />

            <button style={styles.button}>
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}


const styles = {

  contactSection:{
    height:"100vh",
    backgroundImage:"url('/images/restaurant-bg.jpg')",
    backgroundSize:"cover",
    backgroundPosition:"center",
    position:"relative",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
  },

  overlay:{
    position:"absolute",
    width:"100%",
    height:"100%",
    background:"rgba(0,0,0,0.65)"
  },

  container:{
    position:"relative",
    color:"white",
    width:"90%",
    maxWidth:"1100px",
    textAlign:"center"
  },

  heading:{
    fontSize:"40px",
    marginBottom:"10px"
  },

  subtext:{
    marginBottom:"40px",
    fontSize:"18px",
    opacity:"0.9"
  },

  grid:{
    display:"grid",
    gridTemplateColumns:"1fr 1fr",
    gap:"40px",
    alignItems:"center"
  },

  infoBox:{
    textAlign:"left",
    background:"rgba(255,255,255,0.1)",
    padding:"30px",
    borderRadius:"10px",
    backdropFilter:"blur(6px)"
  },

  form:{
    display:"flex",
    flexDirection:"column",
    gap:"15px"
  },

  input:{
    padding:"12px",
    border:"none",
    borderRadius:"6px",
    outline:"none",
    fontSize:"15px"
  },

  textarea:{
    padding:"12px",
    border:"none",
    borderRadius:"6px",
    outline:"none",
    fontSize:"15px"
  },

  button:{
    padding:"12px",
    border:"none",
    borderRadius:"6px",
    background:"#ff6b00",
    color:"white",
    fontSize:"16px",
    cursor:"pointer",
    fontWeight:"600"
  }

};