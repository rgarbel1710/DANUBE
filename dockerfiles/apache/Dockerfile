FROM rocigb/ciberseguridad:latest
ARG RUTA=dockerfiles/apache
RUN apt-get update \
    && apt-get install -y --no-install-recommends apache2 \
    && rm -rf /var/lib/apt/lists/*
RUN echo "ServerName localhost" >> /etc/apache2/apache2.conf
RUN chown -R www-data:www-data /var/www/html \
    && chmod -R 755 /var/www/html
RUN mkdir -p /root/devops/apache/admin
COPY ${RUTA}/admin /root/devops/apache/admin
RUN chmod u+x /root/devops/apache/admin/*.sh
RUN echo "IMAGEN SERVIDOR WEB APACHE" > /root/apache.txt
EXPOSE 80
ENTRYPOINT ["/root/devops/apache/admin/start.sh"]
