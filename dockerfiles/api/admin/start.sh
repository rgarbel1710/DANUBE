#!/bin/bash
CIBER_START=/root/devops/ciber/admin/start.sh
mkdir -p /root/logs

load_entrypoint_ciber() {
    bash "$CIBER_START" &
}

main() {
    load_entrypoint_ciber
    sleep 8
    echo "api arrancada $(date)" >> /root/logs/api.log
    cd /opt/api
    exec node server.js    # PRIMER PLANO: mantiene vivo el contenedor
}

main
