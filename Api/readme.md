## Cómo probar 

/login

## 200
Para obtener el 200 se debe introducir un mail con formato válido, que esté registrado y su contraseña.
{
  "email": "jania@gmail.com",
  "password": "jania"
}

## 400
- formato inválido de mail (ej: "email": "holitas")
- password incorrecta 
- email no registrado en el sistema


/register

## 200
Se debe introducir un mail y una imagen con formatos válidos, y además el name y el email no deben encontrarse registrados
{
  "name": "rebeca",
  "email": "rebeca@gmail.com",
  "password": "string",
  "image": "https://robohash.org/quiquasinihil.jpg?size=50x50&set=set1"
}

## 400
- formato inválido para email o image.
- name o email registrados

/posts

## 200
{
    "id": "user_28",
    "username": "a",
    "email": "a@gmail.com",
    "name": "a"
}

## 400