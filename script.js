/* ===== Variables ===== */
:root {
  --naranja: #ff6b00;
  --amarillo: #ffb703;
  --fondo: #0f172a;
  --fondo-2: #1e293b;
  --fondo-3: #334155;
  --texto-suave: #cbd5e1;
}

/* ===== Base ===== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: "Inter", Arial, sans-serif;
  background: var(--fondo);
  color: white;
  line-height: 1.6;
}

a {
  text-decoration: none;
  color: inherit;
}

h1, h2, h3, .logo, .numero {
  font-family: "Bebas Neue", Arial, sans-serif;
  letter-spacing: 1px;
  font-weight: 400;
}

/* ===== Botones ===== */
.boton {
  display: inline-block;
  padding: 12px 28px;
  border-radius: 30px;
  font-weight: 700;
  background: linear-gradient(90deg, var(--naranja), var(--amarillo));
  color: var(--fondo);
  border: 2px solid transparent;
  transition: 0.3s;
}

.boton:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(255, 107, 0, 0.4);
}

.boton-borde {
  background: transparent;
  color: white;
  border-color: var(--naranja);
}

.boton-borde:hover {
  background: var(--naranja);
}

.boton-oscuro {
  background: var(--fondo);
  color: white;
}

/* ===== Menú ===== */
.menu {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 6%;
  background: rgba(15, 23, 42, 0.9);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--fondo-2);
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 1.8rem;
}

.logo-icono {
  width: 30px;
  height: 30px;
  color: var(--naranja);
}

.logo span {
  color: var(--naranja);
}

.menu ul {
  display: flex;
  align-items: center;
  gap: 28px;
  list-style: none;
}

.menu a:hover {
  color: var(--amarillo);
}

.boton-menu {
  padding: 8px 20px;
  border-radius: 30px;
  background: var(--naranja);
  font-weight: 700;
}

.menu .boton-menu:hover {
  color: white;
  background: var(--amarillo);
  color: var(--fondo);
}

/* ===== Portada ===== */
.portada {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding: 80px 6% 60px;
  background:
    radial-gradient(circle at 80% 40%, rgba(255, 107, 0, 0.25), transparent 50%),
    linear-gradient(135deg, var(--fondo), var(--fondo-2));
}

.portada-texto {
  max-width: 600px;
}

.etiqueta {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 20px;
  background: rgba(255, 183, 3, 0.15);
  color: var(--amarillo);
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 16px;
}

.portada h1 {
  font-size: 4.5rem;
  line-height: 1;
  margin-bottom: 20px;
}

.resaltado {
  background: linear-gradient(90deg, var(--naranja), var(--amarillo));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.portada p {
  color: var(--texto-suave);
  font-size: 1.1rem;
  margin-bottom: 30px;
}

.portada-botones {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.portada-foto {
  flex-shrink: 0;
  width: 420px;
  height: 480px;
  border-radius: 24px;
  overflow: hidden;
  border: 3px solid var(--naranja);
  box-shadow: 0 20px 60px rgba(255, 107, 0, 0.3);
  transform: rotate(2deg);
}

.portada-foto img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@keyframes flotar {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

/* ===== Beneficios ===== */
.beneficios {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 15px;
  padding: 25px 6%;
  background: linear-gradient(90deg, var(--naranja), var(--amarillo));
}

.beneficio::before {
  content: "";
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-right: 8px;
  border-radius: 50%;
  background: var(--naranja);
  vertical-align: middle;
}

.beneficio {
  background: var(--fondo);
  padding: 10px 22px;
  border-radius: 30px;
  font-weight: 700;
}

/* ===== Secciones ===== */
.seccion {
  max-width: 1200px;
  margin: auto;
  padding: 80px 20px 20px;
}

.titulo {
  font-size: 3rem;
  text-align: center;
}

.titulo span {
  color: var(--naranja);
}

.subtitulo {
  text-align: center;
  color: var(--texto-suave);
  margin-bottom: 40px;
}

/* ===== Tarjetas de servicios ===== */
.tarjetas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 25px;
}

.tarjeta {
  overflow: hidden;
  background: var(--fondo-2);
  border: 1px solid var(--fondo-3);
  border-radius: 18px;
  padding: 30px 25px;
  text-align: center;
  transition: 0.3s;
}

.tarjeta:hover {
  transform: translateY(-10px);
  border-color: var(--naranja);
  box-shadow: 0 10px 30px rgba(255, 107, 0, 0.2);
}

.tarjeta:hover .tarjeta-foto {
  transform: scale(1.05);
}

.tarjeta-foto {
  display: block;
  width: calc(100% + 50px);
  height: 190px;
  margin: -30px -25px 20px;
  object-fit: cover;
  border-radius: 18px 18px 0 0;
  transition: transform 0.4s;
}

.tarjeta h3 {
  font-size: 1.8rem;
  color: var(--amarillo);
  margin-bottom: 8px;
}

.tarjeta p {
  color: var(--texto-suave);
}

/* ===== Pasos ===== */
.pasos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
}

.paso {
  padding: 30px;
  border-left: 4px solid var(--naranja);
  background: var(--fondo-2);
  border-radius: 0 18px 18px 0;
}

.numero {
  font-size: 3rem;
  color: var(--naranja);
  line-height: 1;
}

.paso h3 {
  font-size: 1.7rem;
  margin: 5px 0;
}

.paso p {
  color: var(--texto-suave);
}

/* ===== Planes ===== */
.planes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 25px;
  align-items: center;
}

.plan {
  position: relative;
  background: var(--fondo-2);
  border: 1px solid var(--fondo-3);
  border-radius: 18px;
  padding: 35px 30px;
  text-align: center;
}

.plan h3 {
  font-size: 2.4rem;
}

.precio {
  font-family: "Bebas Neue", Arial, sans-serif;
  font-size: 2.8rem;
  line-height: 1;
  color: var(--amarillo);
  margin: 5px 0;
}

.precio span {
  font-family: "Inter", Arial, sans-serif;
  font-size: 0.9rem;
  color: var(--texto-suave);
}

.plan-descripcion {
  color: var(--texto-suave);
  margin-bottom: 20px;
}

.plan ul {
  list-style: none;
  margin: 0 auto 25px;
  text-align: left;
  width: fit-content;
}

.plan li {
  padding: 6px 0;
}

.plan.destacado {
  border: 2px solid var(--naranja);
  transform: scale(1.05);
  box-shadow: 0 10px 40px rgba(255, 107, 0, 0.25);
}

.popular {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--naranja);
  padding: 4px 14px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
}

/* ===== Contacto ===== */
.contacto {
  max-width: 1100px;
  margin: 80px auto 0;
  padding: 60px 20px;
  text-align: center;
  border-radius: 24px;
  background: linear-gradient(90deg, var(--naranja), var(--amarillo));
  color: var(--fondo);
}

.contacto h2 {
  font-size: 3rem;
  line-height: 1.1;
}

.contacto h2 span {
  color: white;
}

.contacto p {
  font-weight: 600;
  margin: 10px 0 25px;
}

/* ===== Pie de página ===== */
footer {
  margin-top: 80px;
  padding: 30px 6%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  border-top: 1px solid var(--fondo-2);
  color: var(--texto-suave);
}

/* ===== Interruptor mensual / anual ===== */
.periodo {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 14px;
  margin: -15px 0 40px;
  font-weight: 600;
  color: var(--texto-suave);
}

.periodo .activo {
  color: white;
}

.periodo em {
  font-style: normal;
  font-size: 0.75rem;
  background: var(--naranja);
  color: white;
  padding: 2px 8px;
  border-radius: 10px;
}

.interruptor {
  position: relative;
  width: 54px;
  height: 28px;
  cursor: pointer;
}

.interruptor input {
  display: none;
}

.deslizador {
  position: absolute;
  inset: 0;
  background: var(--fondo-3);
  border-radius: 30px;
  transition: 0.3s;
}

.deslizador::before {
  content: "";
  position: absolute;
  width: 22px;
  height: 22px;
  left: 3px;
  top: 3px;
  background: white;
  border-radius: 50%;
  transition: 0.3s;
}

.interruptor input:checked + .deslizador {
  background: var(--naranja);
}

.interruptor input:checked + .deslizador::before {
  transform: translateX(26px);
}

.precio-anual {
  font-size: 0.85rem;
  color: var(--amarillo);
  min-height: 1.3em;
}

.precio.cambio {
  animation: aparecer 0.35s ease-out;
}

@keyframes aparecer {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ===== Campos de formulario ===== */
.campo {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
}

.campo label {
  font-size: 0.85rem;
  font-weight: 600;
}

.campo input,
.campo select {
  font-family: inherit;
  font-size: 1rem;
  padding: 12px 14px;
  border-radius: 12px;
  border: 2px solid var(--fondo-3);
  background: var(--fondo);
  color: white;
  outline: none;
  transition: 0.2s;
}

.campo input:focus,
.campo select:focus {
  border-color: var(--naranja);
}

.campo .invalido {
  border-color: #ef4444;
}

.error {
  color: #ef4444;
  font-size: 0.8rem;
  min-height: 1em;
}

/* ===== Calculadora de IMC ===== */
.imc-caja {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  background: var(--fondo-2);
  border: 1px solid var(--fondo-3);
  border-radius: 18px;
  padding: 35px;
}

.imc-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.imc-form .boton {
  border: none;
  cursor: pointer;
  font-size: 1rem;
  font-family: inherit;
}

.imc-resultado {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  background: var(--fondo);
  border-radius: 14px;
  padding: 25px;
}

.imc-numero {
  font-family: "Bebas Neue", Arial, sans-serif;
  font-size: 4.5rem;
  line-height: 1;
}

.imc-categoria {
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 18px;
}

.imc-barra {
  position: relative;
  width: 100%;
  height: 10px;
  border-radius: 10px;
  background: linear-gradient(90deg, #38bdf8 0%, #38bdf8 14%, #22c55e 14%, #22c55e 40%, #ffb703 40%, #ffb703 60%, #ef4444 60%);
}

.imc-barra span {
  position: absolute;
  top: -6px;
  width: 6px;
  height: 22px;
  margin-left: -3px;
  background: white;
  border-radius: 4px;
  opacity: 0;
  transition: left 0.5s ease, opacity 0.3s;
}

.imc-nota {
  margin-top: 16px;
  font-size: 0.8rem;
  color: var(--texto-suave);
}

/* ===== Formulario de contacto ===== */
.form-contacto {
  max-width: 700px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 18px;
}

.form-contacto .campo label {
  color: var(--fondo);
}

.form-contacto input,
.form-contacto select {
  background: rgba(15, 23, 42, 0.9);
  border-color: transparent;
}

.form-contacto .error {
  color: #7f1d1d;
  font-weight: 600;
}

.form-contacto button {
  grid-column: 1 / -1;
  justify-self: center;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  font-family: inherit;
  margin-top: 8px;
}

@media (max-width: 800px) {
  .imc-caja,
  .form-contacto {
    grid-template-columns: 1fr;
  }

  .imc-caja {
    padding: 22px;
  }
}

/* ===== Celulares ===== */
@media (max-width: 800px) {
  .menu ul li:not(:last-child) {
    display: none;
  }

  .portada {
    flex-direction: column;
    text-align: center;
    padding-top: 50px;
  }

  .portada h1 {
    font-size: 3.2rem;
  }

  .portada-botones {
    justify-content: center;
  }

  .portada-foto {
    width: 100%;
    max-width: 380px;
    height: 300px;
    transform: none;
  }

  .plan.destacado {
    transform: none;
  }

  .contacto {
    margin: 60px 20px 0;
  }

  footer {
    justify-content: center;
    text-align: center;
  }
}
