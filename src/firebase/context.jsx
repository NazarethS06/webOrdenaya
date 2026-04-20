/* FirebaseContext es un contexto de React que se utiliza
para compartir y acceder a la instancia de Firebase en toda
la aplicación, lo que facilita la interacción con los servicios
de Firebase en diferentes componentes.*/

import { createContext } from 'react';

const FirebaseContext = createContext();

export default FirebaseContext;