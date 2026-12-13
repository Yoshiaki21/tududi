# 例: 次のパッチが出たら --build-arg だけで切り替え可能
podman build --no-cache \
    -t registry.gskraft.com/tududi:2.1.7 -f Dockerfile .
podman push registry.gskraft.com/tududi:2.1.7
