/**
 * LOMAS Gym — validación del formulario de registro / contacto
 */
(function () {
  const form = document.getElementById("registro-form");
  if (!form) return;

  const status = document.getElementById("form-status");

  const fields = {
    nombre: {
      el: form.querySelector("#nombre"),
      validate: function (value) {
        if (!value.trim()) return "El nombre es obligatorio.";
        if (value.trim().length < 3) return "Ingresa al menos 3 caracteres.";
        if (!/^[a-záéíóúñüA-ZÁÉÍÓÚÑÜ\s'-]+$/.test(value.trim())) {
          return "El nombre solo puede contener letras y espacios.";
        }
        return "";
      },
    },
    email: {
      el: form.querySelector("#email"),
      validate: function (value) {
        if (!value.trim()) return "El correo electrónico es obligatorio.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
          return "Ingresa un correo electrónico válido.";
        }
        return "";
      },
    },
    telefono: {
      el: form.querySelector("#telefono"),
      validate: function (value) {
        if (!value.trim()) return "El teléfono es obligatorio.";
        const digits = value.replace(/\D/g, "");
        if (digits.length < 8 || digits.length > 15) {
          return "Ingresa un teléfono de 8 a 15 dígitos.";
        }
        return "";
      },
    },
    plan: {
      el: form.querySelector("#plan"),
      validate: function (value) {
        if (!value) return "Selecciona un plan de interés.";
        return "";
      },
    },
    mensaje: {
      el: form.querySelector("#mensaje"),
      validate: function (value) {
        if (value.trim() && value.trim().length < 10) {
          return "El mensaje debe tener al menos 10 caracteres.";
        }
        if (value.trim().length > 500) {
          return "El mensaje no puede superar 500 caracteres.";
        }
        return "";
      },
    },
    terminos: {
      el: form.querySelector("#terminos"),
      validate: function () {
        if (!form.querySelector("#terminos").checked) {
          return "Debes aceptar los términos para continuar.";
        }
        return "";
      },
    },
  };

  function setError(group, message) {
    if (!group) return;
    if (message) {
      group.classList.add("error");
      const msg = group.querySelector(".error-msg");
      if (msg) msg.textContent = message;
    } else {
      group.classList.remove("error");
    }
  }

  function validateField(key) {
    const field = fields[key];
    if (!field || !field.el) return true;
    const group = field.el.closest(".form-group") || field.el.closest(".checkbox-group")?.parentElement;
    const value = field.el.type === "checkbox" ? field.el.checked : field.el.value;
    const message = field.validate(value);
    setError(group, message);
    return !message;
  }

  Object.keys(fields).forEach(function (key) {
    const field = fields[key];
    if (!field.el) return;
    const eventName = field.el.type === "checkbox" || field.el.tagName === "SELECT" ? "change" : "blur";
    field.el.addEventListener(eventName, function () {
      validateField(key);
    });
    if (field.el.tagName !== "SELECT" && field.el.type !== "checkbox") {
      field.el.addEventListener("input", function () {
        const group = field.el.closest(".form-group");
        if (group && group.classList.contains("error")) {
          validateField(key);
        }
      });
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let valid = true;
    Object.keys(fields).forEach(function (key) {
      if (!validateField(key)) valid = false;
    });

    if (!status) return;

    if (!valid) {
      status.className = "form-status error";
      status.textContent = "Revisa los campos marcados e intenta de nuevo.";
      const firstError = form.querySelector(".form-group.error, .form-group:has(.checkbox-group) .error-msg");
      const firstInvalid = form.querySelector(".form-group.error input, .form-group.error select, .form-group.error textarea, #terminos");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    status.className = "form-status success";
    status.textContent =
      "¡Registro enviado! Nos pondremos en contacto contigo en menos de 24 horas.";
    form.reset();
    Object.keys(fields).forEach(function (key) {
      const field = fields[key];
      if (!field.el) return;
      const group = field.el.closest(".form-group") || field.el.closest(".checkbox-group")?.parentElement;
      setError(group, "");
    });
  });
})();
