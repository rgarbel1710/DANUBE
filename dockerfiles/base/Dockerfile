FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y --no-install-recommends \
    nano tree curl wget git \
    iputils-ping net-tools \
    sudo openssh-server openssh-client \
    && rm -rf /var/lib/apt/lists/*

RUN mkdir -p /root/devops/logs \
    /root/devops/base/admin \
    /root/datos \
    /var/run/sshd \
    /root/logs

RUN ssh-keygen -A

# Copiar todo el contenido de admin desde el contexto /home/roci/DANUBE
COPY dockerfiles/base/admin/ /root/devops/base/admin/

# Copiar la clave pública si existe en esa ruta (asegúrate de que exista en el host)
COPY proyectos/appLibreria/devops/dockerfiles/base/admin/usuarios/datos/id_ed25519.pub /root/datos/id_ed25519.pub

RUN chmod -R a+rX /root/devops/base/admin \
    && find /root/devops/base/admin -type f -name "*.sh" -exec chmod +x {} +

EXPOSE 22

ENTRYPOINT ["/root/devops/base/admin/start.sh"]