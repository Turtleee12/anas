import React from "react";

export default function Contact() {
  return (
    <div className="contact">
      <div className="contact-header">
        <h1>Contact Me</h1>
      </div>

      <div className="contact-card">
        <p>Mari Terhubung Dengan Saya.</p>
        <form
          action="https://formsubmit.co/anonymouseee888@gmail.com"
          method="POST"
          autoComplete="off"
        >
          <div>
            <label htmlFor="fullname">Nama Lengkap</label>
            <input
              type="text"
              id="fullname"
              name="fullname"
              placeholder="Masukkan Nama Lengkap..."
              required
            />
          </div>

          <div>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Masukkan Email..."
              required
            />
          </div>

          <div>
            <label htmlFor="message">Pesan</label>
            <textarea
              id="message"
              name="message"
              placeholder="Masukkan Pesan..."
              required
            ></textarea>
          </div>

          <button type="submit">Kirim</button>
        </form>
      </div>

      <footer className="contact-footer">
        <p>Ikuti Sosial Media Saya Di Bawah Ini.</p>
        <div className="social-links">
          <a
            href="https://www.instagram.com/remas_darululum_amban?igsh=ajA3aXM1ejBsOXhq"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm8.5 3c.828 0 1.5.672 1.5 1.5S16.328 8 15.5 8 14 7.328 14 6.5 14.672 5 15.5 5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
            </svg>
            Instagram
          </a>
          <a
            href="https://wa.me/6282316016738"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.148-.672.149-.199.297-.767.967-.94 1.165-.173.199-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.173.199-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.672-1.612-.92-2.207-.242-.579-.487-.5-.672-.51l-.573-.01c-.199 0-.52.075-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.148.199 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.414-.074-.124-.273-.198-.57-.347z" />
            </svg>
            WhatsApp
          </a>
          <a
            href="https://www.facebook.com/remas.amban"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 12a10 10 0 10-11.5 9.95v-7.05h-2.3V12h2.3V9.8c0-2.27 1.35-3.52 3.42-3.52.99 0 2.03.18 2.03.18v2.26h-1.16c-1.14 0-1.5.71-1.5 1.44V12h2.56l-.41 2.9h-2.15v7.05A10 10 0 0022 12z" />
            </svg>
            Facebook
          </a>
          <a
            href="https://youtube.com/@remasduaofficial?si=Ldzpu5HWBdI411k3"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21.8 8.001a2.67 2.67 0 00-1.88-1.89C18.45 5.61 12 5.61 12 5.61s-6.45 0-7.92.501a2.67 2.67 0 00-1.88 1.89A27.84 27.84 0 002 12a27.84 27.84 0 00.3 3.999 2.67 2.67 0 001.88 1.89c1.47.5 7.92.5 7.92.5s6.45 0 7.92-.5a2.67 2.67 0 001.88-1.89A27.84 27.84 0 0022 12a27.84 27.84 0 00-.2-3.999zM10 15.5v-7l6 3.5-6 3.5z" />
            </svg>
            YouTube
          </a>
        </div>
      </footer>
    </div>
  );
}

