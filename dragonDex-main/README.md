# DragonDex - Examen Final

Catálogo de dragones usando PokéAPI.

## Instalación
1. Clonar el repositorio
2. `npm install`
3. `npm run dev`

## Estructura
El proyecto ya tiene la configuración base con Vite, React Router, Tailwind CSS y Font Awesome.
Debes implementar la lógica en los archivos existentes según las instrucciones del examen.

# Use of fontAwesome
```<i className="fas fa-thumbs-up fa-5x"></i>```
All icons: https://fontawesome.com/search?ic=free-collection 

# Use of react Icons
example usage

```
import { FaBeer } from "react-icons/fa";

function Question() {
  return (
    <h3>
      Lets go for a <FaBeer />?
    </h3>
  );
}
```
All icons: https://react-icons.github.io/react-icons/






porfa califica la rama final, por cierto soy julian Lopez ademad La PokéAPI en el endpoint /pokemon?limit=30 solo devuelve el nombre y la URL de cada pokémon, no la imagen ni los tipos. Para mostrar esa info en la card del catálogo necesitaba hacer una segunda petición por cada dragón.
Decidí hacer todas esas peticiones al mismo tiempo con Promise.all en vez de hacerlas una por una, así la carga es más rápida. El tradeoff es que al entrar a la app hace 30 peticiones de golpe, pero lo preferí antes de tener cards sin imagen o tener que hacer la petición al momento de abrir el detalle. En el contexto usé any en vez de una interfaz porque los generics de TypeScript me estaban dando error y preferí avanzar. En fetchDragons decidí traer el detalle completo de cada dragón desde el inicio con Promise.all para tener la imagen disponible en la card sin hacer otra petición después. Los campos los nombré en español (nombre, tipos, estadisticas) para que fuera consistente con el tema del proyecto. El tailwind.config.js lo tuve que agregar manualmente porque el repo base no lo traía y los estilos no cargaban. Me quedó un typo en imagene en el servicio de detalle que no afecta la navegación normal pero sí rompe la imagen cuando el dragón se agrega a favoritos desde el detalle.
