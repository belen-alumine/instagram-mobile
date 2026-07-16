/*
    Este componente existe debido a una limitación de Expo Router, 
    que requiere una pantalla asociada a cada Tabs.Screen.
    En este caso, la pestaña redirige a otra ruta mediante tabPress, 
    por lo que este componente nunca llega a renderizarse. 
    Se optó por mantener este "dummy" en lugar de duplicar la lógica de creación
    del post o mezclar responsabilidades entre componentes.
*/
export default function AddPostDummy() {
  return null;
}