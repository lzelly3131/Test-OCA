/** Codigo a corregir */
function ListaClientes({ filtro }) {
  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    axios.get(`/api/clientes?filtro=${filtro}`).then((res) => {
      setClientes(res.data);
    });
  }, []);

  return (
    <ul>{clientes.map((c) => <li key={c.id}>{c.nombre}</li>)}</ul>
  );
}

/** Codigo corregido */
function ListaClientes({ filtro }) {
  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    axios.get(`/api/clientes?filtro=${filtro}`).then((res) => {
      setClientes(res.data);
    });
  }, [filtro]); // Bug corregido: Se agregó 'filtro' como dependencia del useEffect para que se ejecute cada vez que cambie el filtro.

  return (
    <ul>{clientes.map((c) => <li key={c.id}>{c.nombre}</li>)}</ul>
  );
}

