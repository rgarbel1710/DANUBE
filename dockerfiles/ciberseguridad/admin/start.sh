#!/bin/bash
# Ruta del start.sh de la imagen base (comprobada con docker inspect)
BASE_START=/root/devops/base/admin/start.sh

mkdir -p /root/logs

# cargar las funciones del firewall
source /root/devops/ciber/admin/makefirewall.sh

main() {
    activar_puertos              # 1. pone las reglas del firewall
    bash "$BASE_START" &         # 2. llama a la capa de abajo: usuario + SSH (en 2º plano)
    sleep 5                      #    esperamos a que arranque el SSH

    # si el SSH no ha arrancado (fallo de la capa base), lo arrancamos aquí
    if ! pgrep -x sshd > /dev/null; then
        echo "SSH no arrancado por la base, lo arranco desde ciber" >> /root/logs/firewall.log
        mkdir -p /var/run/sshd
        /usr/sbin/sshd
    fi

    verificar_puertos            # 3. apunta en el log qué puertos quedan abiertos
}

main

# instrucción de ejecución INFINITA para mantener vivo el contenedor
tail -f /dev/null