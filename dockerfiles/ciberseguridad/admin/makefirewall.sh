#!/bin/bash

activar_puertos() {
    echo "=== Configurando firewall $(date) ===" >> /root/logs/firewall.log
    ufw --force reset
    ufw default deny incoming        # por defecto, todo lo que entra se bloquea
    ufw default allow outgoing       # lo que sale, se permite

    for i in ${PUERTOS}; do          # PUERTOS viene del .env, ej: "22 80 443"
        ufw allow $i/tcp
        echo "Puerto $i abierto" >> /root/logs/firewall.log
    done

    ufw --force enable
}

verificar_puertos() {
    # Comprueba qué puertos están realmente escuchando (comando ss de iproute2)
    echo "--- Puertos escuchando ---" >> /root/logs/firewall.log
    ss -tulnp >> /root/logs/firewall.log 2>&1
    ufw status verbose >> /root/logs/firewall.log 2>&1
}