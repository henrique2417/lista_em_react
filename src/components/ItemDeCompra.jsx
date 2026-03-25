export default function ItemDeCompra({ item, marcarComoComprado }) {
  return (
    <li>
      {item.nome}
      {item.comprado === false && (
        <button onClick={() => marcarComoComprado(item.id)}>
          Comprar
        </button>
      )}
    </li>
  );
}
