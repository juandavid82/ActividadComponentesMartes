import ComponenteTres from "./ComponenteTres";

export default function ComponenteDos() {
  return (
    <div className="componente-dos">
      <div className="contenedor-tres">
        <ComponenteTres />
        <ComponenteTres />
        <ComponenteTres />
        <ComponenteTres />
      </div>
      <p>COMPONENTE DOS</p>
    </div>
  );
}

