### Screenshot
<img src="preview.jpg" width=400>

### Pour tester
http://angekode.fr/casse-brique

*Impossible à tester uniquement en téléchargeant le zip à partir de GitHub.com (voir CORS)*.


### CORS

A cause de l'utilisation de modules ES (mot clé ``import`` par exemple), si le fichier *index.html* est lancé à partir du sytème de fichier, *script.js* sera bloqué par la politique CORS (Cross Origin Request Sharing) des navigateurs.

Par défaut le mécanisme CORS interdit les requêtes d'une origine différente que celle du fichier d'origine (ici *index.html*). Hors avec le protocole ``file://`` chaque fichier a une origine différente. C'est beaucoup moins permissif que pour les noms de domaine web.

Il faut donc utiliser un serveur web (nginx, apache, ``npx http-server``, extension Live Server pour VS Code...).



