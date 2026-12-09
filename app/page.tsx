"use client"; // 1. Казваме на Next.js, че това е Client Component

import React, { useState, useEffect } from "react";
import Script from "next/script";
import emailjs from "@emailjs/browser";
import econtOffices from "./data/econt.json";
import speedyOffices from "./data/speedy.json";
// Премахнахме отделната async функция getCurrentYear, за да не чупим пререндеринга

export default function BookLandingPage() {
  const [selectedCity, setSelectedCity] = useState("");
  const [isCustomOffice, setIsCustomOffice] = useState(false);
  const [agreedGDPR, setAgreedGDPR] = useState(false);

  // Състояние за годината на копирайта
  const [currentYear, setCurrentYear] = useState(2026); // базова стойност

  // Състояние за формата
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    courier: "",
    office_name: "",
    office_code: "",
  });
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  {
    formData.courier === "Econt" && !formData.office_name && (
      <div className="border border-primary rounded overflow-hidden mb-3 bg-dark">
        <iframe
          src="https://econt.com"
          width="100%"
          height="450px"
          style={{ border: "none" }}
          title="Офиси на Еконт"
        ></iframe>
        <div className="p-3 bg-black border-top border-secondary text-start">
          <label className="form-label text-white small mb-1">
            Копирайте или напишете избрания от картата офис:
          </label>
          <input
            type="text"
            className="form-control bg-dark border-secondary text-white"
            placeholder="Напр. гр. София, офис Люлин 3"
            value={formData.office_name}
            onChange={(e) =>
              setFormData({
                ...formData,
                office_name: e.target.value,
                office_code: "ECONT",
              })
            }
            required
          />
        </div>
      </div>
    );
  }

  // Инициализация на EmailJS и безопасно взимане на текущата година в браузъра
  useEffect(() => {
    // Инициализираме EmailJS
    emailjs.init("_4tTnZoJe-Ig8Nz99");

    // Взимаме годината безопасно на клиента, без да застрашаваме Prerendering-а на Next.js
    setCurrentYear(new Date().getFullYear());
  }, []);

  // Изпращане на формата през EmailJS
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.office_name) {
      alert("Моля, изберете офис на Еконт или Спиди от бутоните!");
      return;
    }
    setAgreedGDPR(false);
    setLoading(true);
    try {
      await emailjs.send("service_kj8li9v", "template_7qwdcw7", formData);
      setStatusMsg(
        "Поръчката ви е приета успешно! Ще се свържем с вас за потвърждение.",
      );
      setFormData({
        name: "",
        phone: "",
        courier: "",
        office_name: "",
        office_code: "",
      });
    } catch (error) {
      console.error(error);
      setStatusMsg(
        "Възникна грешка при изпращането. Моля, опитайте по телефона.",
      );
    } finally {
      setLoading(false);
    }
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["Book", "Product"],
    name: "КЕЛЕШ",
    alternateName: "КЕЛЕШ – Мариян Маринов",
    description:
      "Една брутално откровена изповед за паданията, поуките и новото начало. Автобиографичен роман от Мариян Маринов.",
    image: "https://kelesh.bg",
    url: "https://kelesh.bg",
    inLanguage: "bg",
    genre: "Автобиографичен роман",
    author: {
      "@type": "Person",
      name: "Мариян Маринов",
    },
    offers: {
      "@type": "Offer",
      url: "https://kelesh.bg",
      priceCurrency: "EUR",
      price: "12.00",
      availability: "https://schema.org",
      itemCondition: "https://schema.org",
      seller: {
        "@type": "Person",
        name: "Мариян Маринов",
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "BG",
        },
      },
    },
  };
  const currentOffices = (
    formData.courier === "Econt" ? econtOffices : speedyOffices
  ) as Record<string, string[]>;

  return (
    <div className="bg-black text-light min-vh-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* 1. НАВИГАЦИЯ */}
      <header className="navbar navbar-expand-md navbar-dark bg-dark bg-opacity-75 border-bottom border-secondary sticky-top backdrop-blur">
        <div className="container py-2">
          <div className="d-flex align-items-center gap-3">
            <a
              className="navbar-brand fw-bold text-danger tracking-wider text-uppercase"
              href="#"
            >
              Мариян Маринов
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61595109503073&mibextid=wwXIfr&rdid=rPQKrMcwMCLqoLHL&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1ChYKJ3zQn%2F%3Fmibextid%3DwwXIfr#"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/assets/facebook-icon-2.1b.jpg"
                alt="facebook"
                style={{ width: "70%", maxWidth: "50px" }}
                className="img-fluid"
              />
            </a>
          </div>
          <div className="d-flex align-items-center gap-3">
            <nav className="d-none d-md-flex gap-4 me-3">
              <a
                href="#about-book"
                className="text-decoration-none text-secondary hover-text-white transition"
              >
                За книгата
              </a>
              <a
                href="#about-author"
                className="text-decoration-none text-secondary hover-text-white transition"
              >
                За автора
              </a>
              <a
                href="#quotes"
                className="text-decoration-none text-secondary hover-text-white transition"
              >
                Цитати
              </a>
            </nav>
            <a
              href="#buy-now"
              className="btn btn-danger btn-sm fw-bold px-4 py-2 text-uppercase"
            >
              Купи Сега
            </a>
          </div>
        </div>
      </header>

      {/* 2. ГЛАВНА СЕКЦИЯ (HERO) */}
      <section className="container py-5 my-5">
        <div className="row align-items-center g-lg-5">
          {/* Текст */}
          <div className="col-lg-7 col-12 text-center text-lg-start">
            <span className="badge bg-danger text-uppercase mb-3 px-3 py-2 tracking-wider">
              Автобиографичен роман
            </span>
            <h1 className="display-3 fw-black text-white text-uppercase tracking-tight mb-3">
              КЕЛЕШ
            </h1>
            <p
              className="lead text-secondary mb-4 fs-4"
              style={{ maxWidth: "600px" }}
            >
              „Мислиш, че животът ти е труден? Прочети моята история.“ 一 Една
              брутално откровена изповед за паданията, поуките и новото начало.
            </p>
            <div className="d-flex flex-col flex-sm-row justify-content-center justify-content-lg-start gap-3 pt-2">
              <a
                href="#buy-now"
                className="btn btn-danger btn-lg fw-bold px-5 py-3 text-uppercase shadow"
              >
                Поръчай книгата
              </a>
              <a
                href="#about-book"
                className="btn btn-outline-light btn-lg px-5 py-3 text-uppercase"
              >
                Запознай се с историята
              </a>
            </div>
          </div>

          {/* Визуализация на Корицата */}
          <div className="col-lg-5 d-flex justify-content-center py-5 py-lg-0">
            <div
              className="card bg-dark border-secondary shadow-lg overflow-hidden"
              style={{ maxWidth: "360px", borderRadius: "12px" }}
            >
              {/* Понеже все още нямате файл, тук слагаме временен контейнер с цвят, напомнящ корицата */}
              <div
                className="bg-gradient text-center d-flex flex-column justify-content-center align-items-center text-muted border-start border-dark"
                style={{
                  aspectRatio: "3/4",
                  width: "340px",
                  background:
                    "linear-gradient(135deg, #1c0505 0%, #080808 100%)",
                  boxShadow: "inset -10px 0px 30px rgba(0,0,0,0.8)",
                }}
              >
                <span className="text-white-50 fw-bold tracking-widest text-uppercase pt-2">
                  Корица: КЕЛЕШ
                </span>
                <small className="text-danger mt-2">
                  <img
                    src="/assets/cover-jivota-na-edin-kelesh.png"
                    alt="Корица на книгата"
                    className="img-fluid"
                  />
                </small>
              </div>
            </div>
          </div>

          {/* Анимирана версия на корицата */}
        </div>
      </section>

      {/* 3. ОКОЛО КНИГАТА / АКЦЕНТИ */}
      <section
        id="about-book"
        className="bg-dark bg-opacity-50 border-top border-bottom border-secondary py-5"
      >
        <div className="container py-4">
          <div className="text-center max-w-2xl mx-auto mb-5">
            <h2 className="fw-bold text-white text-uppercase">
              Падането не е краят
            </h2>
            <p className="text-secondary">
              Някои хора пишат книги, за да разкажат история. Аз написах своята,
              защото имах нужда да я оставя някъде.
            </p>
          </div>

          <div className="row g-4">
            {[
              {
                title: "Реалност",
                desc: "Без спестени истини и без фалшив героизъм. Историята на един човек, преминал през истинските предизвикателства на живота.",
              },
              {
                title: "Поука",
                desc: "Ако книгата ми вече е в ръцете ти и имаш какво да добавиш – давай. Продължаваме напред заедно.",
              },
              {
                title: "Трансформация",
                desc: "Няма да ти казвам, че тази книга ще ти промени живота. Прочети я и реши сам за себе си.",
              },
            ].map((item, i) => (
              <div key={i} className="col-md-4">
                <div className="card bg-dark border-secondary h-100 p-4">
                  <div className="text-danger fw-bold fs-3 mb-2">0{i + 1}</div>
                  <h4 className="text-white fw-bold mb-3">{item.title}</h4>
                  <p className="text-secondary small lh-base mb-0">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ЦИТАТИ ОТ КНИГАТА (ОТ ГЪРБА НА КОРИЦАТА) */}
      <section id="quotes" className="container py-5 my-5">
        <h2 className="text-center fw-bold text-white text-uppercase mb-5 tracking-wide">
          Мисли от книгата
        </h2>
        <div className="row g-4 justify-content-center">
          <div className="col-md-8">
            <div className="border-start border-danger border-4 ps-4 py-2 mb-4 bg-dark bg-opacity-20 rounded-end">
              <p className="fst-italic text-light fs-5 mb-0">
                „Някои истории е по-добре да останат забравени. Аз реших да не
                забравям своята.“
              </p>
            </div>
            <div className="border-start border-danger border-4 ps-4 py-2 bg-dark bg-opacity-20 rounded-end">
              <p className="fst-italic text-light fs-5 mb-0">
                „Не търси герой в тази книга. Ще намериш един келеш.“
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ФОРМА ЗА ПОКУПКА */}
      <section
        id="buy-now"
        className="bg-dark bg-opacity-50 border-top border-secondary py-5 text-center"
      >
        <div className="text-center  d-flex justify-content-center align-items-center">
          <a
            href="https://www.facebook.com/profile.php?id=61595109503073&mibextid=wwXIfr&rdid=rPQKrMcwMCLqoLHL&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1ChYKJ3zQn%2F%3Fmibextid%3DwwXIfr#"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/assets/facebook-icon-4.jpg"
              alt="facebook"
              style={{
                width: "100%",
                maxWidth: "80px",
                border: "solid 3px #ed7f2b",
                borderRadius: "50%",
              }}
              className="img-fluid"
            />
          </a>
        </div>

        <div className="container py-4">
          <h2 className="fw-extrabold text-white text-uppercase mb-3">
            Вземи своето копие
          </h2>
          <p
            className="text-secondary mx-auto mb-5"
            style={{ maxWidth: "500px" }}
          >
            Поръчайте директно от автора чрез Еконт или Спиди с преглед преди
            плащане.
          </p>

          <div
            className="card bg-black border-danger mx-auto p-4 p-sm-5 shadow-lg"
            style={{ maxWidth: "550px", borderRadius: "16px" }}
          >
            <div className="display-6 fw-black text-danger mb-4">12€</div>

            <form onSubmit={handleSubmit} className="text-start">
              <div className="mb-3">
                <label className="form-label text-secondary small">
                  Име и Фамилия
                </label>
                <input
                  type="text"
                  className="form-control bg-dark border-secondary text-white"
                  placeholder="Иван Иванов"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label text-secondary small">
                  Телефон за връзка
                </label>
                <input
                  type="tel"
                  className="form-control bg-dark border-secondary text-white"
                  placeholder="0888 XXXXXX"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label text-secondary small">
                  1. Изберете куриер
                </label>
                <div className="d-flex gap-2 mb-3">
                  <button
                    type="button"
                    className={`btn flex-fill fw-bold py-2 ${
                      formData.courier === "Econt"
                        ? "btn-primary"
                        : "btn-outline-primary"
                    }`}
                    onClick={() => {
                      setFormData({
                        ...formData,
                        courier: "Econt",
                        office_name: "",
                        office_code: "ECONT",
                      });
                      setSelectedCity("");
                      setIsCustomOffice(true);
                      setStatusMsg("");
                    }}
                  >
                    🔵 Еконт
                  </button>
                  <button
                    type="button"
                    className={`btn flex-fill fw-bold py-2 ${
                      formData.courier === "Speedy"
                        ? "btn-danger"
                        : "btn-outline-danger"
                    }`}
                    onClick={() => {
                      setFormData({
                        ...formData,
                        courier: "Speedy",
                        office_name: "",
                        office_code: "SPEEDY",
                      });
                      setSelectedCity("");
                      setIsCustomOffice(true);
                      setStatusMsg("");
                    }}
                  >
                    🟢 Спиди
                  </button>
                </div>

                {/* 2. ИЗБОР НА ГРАД */}
                {/* {formData.courier && (
                  <div className="mb-3 text-start">
                    <label className="form-label text-secondary small">
                      2. Изберете град
                    </label>
                    <select
                      className="form-select bg-dark border-secondary text-white"
                      value={selectedCity}
                      onChange={(e) => {
                        const city = e.target.value;
                        setSelectedCity(city);
                        setFormData({ ...formData, office_name: "" });
                        setIsCustomOffice(city === "OTHER");
                      }}
                      required
                    >
                      <option value="OTHER">
                        Друго населено място (въведи ръчно)
                      </option>
                      <option value="">-- Изберете град --</option>
                      {Object.keys(currentOffices).map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                )} */}

                {/* 3. ИЗБОР НА ОФИС ОТ СПИСЪКА */}
                {/* {formData.courier && selectedCity && !isCustomOffice && (
                  <div className="mb-3 text-start">
                    <label className="form-label text-secondary small">
                      3. Изберете офис на{" "}
                      {formData.courier === "Econt" ? "Еконт" : "Спиди"}
                    </label>
                    <select
                      className="form-select bg-dark border-secondary text-white"
                      value={formData.office_name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          office_name: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="">-- Изберете офис --</option>
                      {currentOffices[selectedCity]?.map((office: string) => (
                        <option
                          key={office}
                          value={`${selectedCity} - ${office}`}
                        >
                          {office}
                        </option>
                      ))}
                    </select>
                  </div>
                )} */}

                {/* АКО Е ИЗБРАНО "ДРУГО НАСЕЛЕНО МЯСТО" */}
                {formData.courier && isCustomOffice && (
                  <div className="mb-3 text-start">
                    <label className="form-label text-secondary small">
                      2. Напишете град и офис на{" "}
                      {formData.courier === "Econt" ? "Еконт" : "Спиди"}
                    </label>
                    <input
                      type="text"
                      className="form-control bg-dark border-secondary text-white"
                      placeholder="Напр. гр. Велико Търново, офис Център"
                      value={formData.office_name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          office_name: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                )}

                {/* ПОТВЪРЖДЕНИЕ НА ИЗБРАНИЯ ОФИС */}
                {formData.office_name && (
                  <div className="alert alert-success border-0 bg-success bg-opacity-20 text-white p-2 small rounded">
                    <strong>Избрана доставка:</strong> {formData.office_name}
                  </div>
                )}
              </div>

              {statusMsg && (
                <div className="alert alert-info bg-dark border-secondary text-info text-center small py-2 mb-3">
                  {statusMsg}
                </div>
              )}
              <div className="form-check text-start mb-3">
                <input
                  className="form-check-input bg-dark border-secondary"
                  type="checkbox"
                  id="gdprCheck"
                  checked={agreedGDPR}
                  onChange={(e) => setAgreedGDPR(e.target.checked)}
                  required
                />
                <label
                  className="form-check-label text-secondary small"
                  htmlFor="gdprCheck"
                >
                  Съгласен съм личните ми данни (име и телефон) да бъдат
                  използвани единствено за обработка и доставка на поръчката ми
                  чрез куриер, съгласно{" "}
                  <a
                    href="#privacy-info"
                    className="text-info text-decoration-underline"
                    onClick={(e) => {
                      e.preventDefault();
                      alert(
                        "Политика за поверителност (GDPR):\n\nВашите данни (име, телефон и избран офис) се използват единствено за изпращане на поръчаната книга чрез Еконт или Спиди. Данните не се съхраняват в база данни на сайта, не се използват за маркетинг и не се предоставят на трети лица извън избрания куриер.",
                      );
                    }}
                  >
                    Политиката за поверителност
                  </a>
                  .
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-danger btn-lg w-100 fw-bold text-uppercase py-3"
              >
                {loading ? "Изпраща се..." : "Потвърди поръчката"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-4 text-center text-secondary small border-top border-secondary bg-black">
        <p className="mb-0">
          © {currentYear} КЕЛЕШ - Мариян Маринов. Всички права запазени.
        </p>
      </footer>
    </div>
  );
}
