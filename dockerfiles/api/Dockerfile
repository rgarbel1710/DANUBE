FROM rocigb/ciberseguridad:latest
ARG RUTA=dockerfiles/api

# Node.js para ejecutar la API
RUN apt-get update \
    && apt-get install -y --no-install-recommends nodejs npm \
    && rm -rf /var/lib/apt/lists/*

RUN mkdir -p /root/devops/api/admin /opt/api
COPY ${RUTA}/admin /root/devops/api/admin
RUN chmod u+x /root/devops/api/admin/*.sh

# primero las dependencias, luego el codigo
COPY ${RUTA}/app/package.json /opt/api/
RUN cd /opt/api && npm install --omit=dev
COPY ${RUTA}/app /opt/api

# si los tests fallan, la imagen NO se construye
RUN cd /opt/api && node --test

RUN echo "IMAGEN API NODE.JS" > /root/api.txt
EXPOSE 3000
ENTRYPOINT ["/root/devops/api/admin/start.sh"]
