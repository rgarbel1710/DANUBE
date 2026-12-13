FROM rocigb/nginx:latest

# la web va DENTRO de la imagen: un cambio en la web = una imagen nueva
COPY proyectos/danube/web/sitio/ /var/www/html/
COPY proyectos/danube/web/nginx.conf /etc/nginx/sites-available/default
RUN chown -R www-data:www-data /var/www/html
