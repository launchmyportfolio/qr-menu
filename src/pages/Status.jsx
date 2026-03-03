import { useState, useEffect } from "react";

export default function Status() {

  const [status, setStatus] = useState("received");

  // Demo status change simulation
  useEffect(() => {

    const preparingTimer = setTimeout(() => {
      setStatus("preparing");
    }, 4000);

    const readyTimer = setTimeout(() => {
      setStatus("ready");
    }, 8000);

    return () => {
      clearTimeout(preparingTimer);
      clearTimeout(readyTimer);
    };

  }, []);

  return (

    <section style={styles.section}>

      <div style={styles.overlay}></div>

      <div style={styles.container}>

        <h1 style={styles.heading}>Order Status</h1>

        <p style={styles.subtext}>
          Track the progress of your order
        </p>

        <div style={styles.statusContainer}>

          <div style={{
            ...styles.statusCard,
            ...(status === "received" ? styles.active : {})
          }}>
            Order Received
          </div>

          <div style={{
            ...styles.statusCard,
            ...(status === "preparing" ? styles.active : {})
          }}>
            Preparing
          </div>

          <div style={{
            ...styles.statusCard,
            ...(status === "ready" ? styles.active : {})
          }}>
            Ready to Serve
          </div>

        </div>

      </div>

    </section>
  );
}

const styles = {

  section:{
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
    textAlign:"center",
    color:"white",
    width:"90%",
    maxWidth:"900px"
  },

  heading:{
    fontSize:"42px",
    marginBottom:"10px"
  },

  subtext:{
    marginBottom:"40px",
    fontSize:"18px",
    opacity:"0.9"
  },

  statusContainer:{
    display:"flex",
    justifyContent:"center",
    gap:"25px",
    flexWrap:"wrap"
  },

  statusCard:{
    padding:"25px 35px",
    borderRadius:"10px",
    background:"rgba(255,255,255,0.15)",
    backdropFilter:"blur(6px)",
    fontSize:"18px",
    fontWeight:"600",
    transition:"0.3s"
  },

  active:{
    background:"#ff6b00",
    transform:"scale(1.08)"
  }

};