import { useState } from "react";

export default function Botao({ cor, acao, children }) {
  return (
    <button
      style={{ color: cor || 'blue', fontSize: '18px', background: 'none' }}
      onClick={acao}
    >
      {children}
    </button>
  );
}
