import { useState } from "react";
import ItemDeCompra from "./ItemDeCompra";

export default function Compras() {
  const [novoItem, setNovoItem] = useState("");
  
  const [lista, setLista] = useState([]);

  function adicionarItem() {
    const item = {
      id: Date.now(), 
      nome: novoItem,
      comprado: false
    };

    setLista([...lista, item]);
    
    setNovoItem(""); 
  }

  function comprarItem(idDoItem) {
    const listaAtualizada = lista.map((item) => {
      if (item.id === idDoItem) {
        return { ...item, comprado: true };
      }
      return item;
    });

    setLista(listaAtualizada);
  }

  const itensParaCompra = lista.filter((item) => item.comprado === false);
  const itensComprados = lista.filter((item) => item.comprado === true);

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Digite o item"
          value={novoItem}
          onChange={(event) => setNovoItem(event.target.value)}
        />
        <button onClick={adicionarItem}>Adicionar item</button>
      </div>

      <h2>Itens para compra</h2>
      <ul>
        {itensParaCompra.map((item) => (
          <ItemDeCompra 
            key={item.id} 
            item={item} 
            marcarComoComprado={comprarItem} 
          />
        ))}
      </ul>

      <h2>Itens comprados</h2>
      <ul>
        {itensComprados.map((item) => (
          <ItemDeCompra 
            key={item.id} 
            item={item} 
          />
        ))}
      </ul>
    </div>
  );
}