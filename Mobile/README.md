# ACLARACIONES SOBRE LOS CAMBIOS HECHOS A LA API DEL TP1

## postController.js 
En el controller de los post, se cambió:

updateComment y updateLike 
```js 
res.json(getPost(post, currentUser)); 
```
Por
```js
res.json(getPost(post, post.user)); 
```
Este error generaba que se cambie el usuario dueño del post cuando comentabas o dabas like a una publicacion.

## index.js
El index se refactorizó de la siguiente forma:

```js
const app = express();
const port = 7070;

app.use(cors({
  origin: "*",
  exposedHeaders: ['Authorization', 'authorization'],
  credentials: true
}));

```
Se cambiaron algunos parametros para que se puedan levantar las aplicaciones en celular.

### CAMBIOS EN LA API PARA EL TP3-MOBILE

[Ver cambio ]
(https://github.com/unq-ui/2026s1-Grupo02/blob/main/Api/src/Controllers/postController.js.c#L104)
(https://github.com/unq-ui/2026s1-Grupo02/blob/main/Api/src/Controllers/postController.js.c#L122)


(https://github.com/unq-ui/2026s1-Grupo02/blob/main/Api/index.js.c#9)