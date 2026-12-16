import styles from "@/styles/ContactForm.module.scss"

export default function ContactForm() {
  return (
    <form
      className={styles.cf}
      name="contact"
      action="/success"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Don’t fill this out if you’re human: <input name="bot-field" />
        </label>
      </p>
      {/* <div className={`${styles.half} ${styles.left} ${styles.cf}`}>
        <input type="email" id="input-email" placeholder="Email address" />
        <input type="text" id="input-subject" placeholder="Subject" />
      </div> */}
      <div className="half right cf">
        <input type="email" id="input-email" name="email" placeholder="Email address" required />
        <textarea
          name="message"
          id="input-message"
          placeholder="Message"
        ></textarea>
      </div>
      <input type="submit" value="Submit" id="input-submit" />
    </form>
  )
}
