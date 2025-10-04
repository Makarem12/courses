function ContactUs() {
  return (
    <>
    <h1 style={{ color: '#2e4878', textAlign: 'center', marginBottom: '20px' }}>
  Contact Our Team
</h1>

    <div className="contact-us" style={styles.container}>
      
      <form style={styles.form}>
      

        <div style={styles.row}>
          <div style={styles.field}>
            <label htmlFor="name" style={styles.label}>Your name*</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              placeholder="Julia William" 
              required 
              style={styles.input}
            />
          </div>
          <div style={styles.field}>
            <label htmlFor="email" style={styles.label}>Contact email*</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              placeholder="you@example.com" 
              required 
              style={styles.input}
            />
          </div>
        </div>

        <div style={styles.row}>
          <div style={styles.field}>
            <label htmlFor="phone" style={styles.label}>Phone Number*</label>
            <input 
              type="tel" 
              id="phone" 
              name="phone" 
              required 
              style={styles.input}
            />
          </div>
          <div style={styles.field}>
            <label htmlFor="issue" style={styles.label}>Issue Related to*</label>
            <select 
              id="issue" 
              name="issue" 
              required 
              style={styles.select}
            >
              <option value="">Select an option</option>
              <option value="Course Structure">Course Structure</option>
              <option value="Payment Failure">Payment Failure</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <label htmlFor="company" style={styles.label}>Company name</label>
        <input 
          type="text" 
          id="company" 
          name="company" 
          style={styles.input}
        />

        <label htmlFor="message" style={styles.label}>Your message*</label>
        <textarea 
          id="message" 
          name="message" 
          placeholder="Type your message..." 
          required 
          style={styles.textarea}
        />

        <div style={styles.terms}>
          <p style={styles.termsText}>
            By submitting this form you agree to our terms and conditions and our Privacy Policy which explains how we may collect, use and disclose your personal information including to third parties.
          </p>
        </div>

        <button type="submit" style={styles.button}>Send</button>
      </form>
    </div>
    </>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    color: '#2e4878',
  },
  row: {
    display: 'flex',
    gap: '20px',
  },
  field: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontWeight: 'bold',
    marginBottom: '5px',
    display: 'block',
  },
  input: {
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    width: '100%',
    boxSizing: 'border-box',
  },
  select: {
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    width: '100%',
    backgroundColor: 'white',
  },
  textarea: {
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    width: '100%',
    minHeight: '100px',
    resize: 'vertical',
  },
  terms: {
    margin: '15px 0',
    fontSize: '14px',
    color: '#666',
  },
  termsText: {
    margin: 0,
  },
button: {
  backgroundColor: '#2e4878',
  color: 'white',
  padding: '8px 16px',      // smaller padding
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '14px',          // smaller font size
  fontWeight: 'bold',
  alignSelf: 'flex-start',   // align left inside flex container
  marginTop: '10px',         // space from above
  width: 'auto',             // make button width shrink to fit content
},


};

export default ContactUs;
