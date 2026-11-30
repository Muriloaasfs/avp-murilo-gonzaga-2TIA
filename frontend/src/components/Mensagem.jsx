import React from "react";

export default function Mensagem({ tipo = "informacao", children, carregando = false }) {
  if (!children && !carregando) return null;

  return (
    <div className={`mensagem mensagem--${tipo}`} role={tipo === "erro" ? "alert" : "status"}>
      {carregando && <span className="indicador" aria-hidden="true" />}
      <span>{children || "Carregando..."}</span>
    </div>
  );
}
