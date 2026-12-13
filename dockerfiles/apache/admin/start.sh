#!/bin/bash
CIBER_START=/root/devops/ciber/admin/start.sh
mkdir -p /root/logs
load_entrypoint_ciber() {
    bash "$CIBER_START" &
}
config_apache() {
    echo "apache arrancado $(date)" >> /root/logs/apache.log
    exec apache2ctl -D FOREGROUND
}
main() {
    load_entrypoint_ciber
    sleep 8
    config_apache
}
main
