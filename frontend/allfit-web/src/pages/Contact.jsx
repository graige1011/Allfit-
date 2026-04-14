function Contact() {
  return (
    <div className="page">
      <h1>Contact</h1>
      <p>
        Heb je vragen of wil je een proefles aanvragen? Neem contact met ons op.
      </p>

      <form className="form">
        <label>
          Naam
          <input type="text" placeholder="Jouw naam" />
        </label>

        <label>
          E-mail
          <input type="email" placeholder="Jouw e-mail" />
        </label>

        <label>
          Bericht
          <textarea placeholder="Jouw bericht"></textarea>
        </label>

        <button type="submit">Versturen</button>
      </form>
    </div>
  );
}

export default Contact;