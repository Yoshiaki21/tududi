'use strict';

const fs = require('fs');
const path = require('path');
const {
    MatrixClient,
    SimpleFsStorageProvider,
    RustSdkCryptoStorageProvider,
} = require('@vector-im/matrix-bot-sdk');
// SDK の RustSdkCryptoStoreType は const enum の型だけの再エクスポートで実行時は
// undefined になるため、crypto-nodejs から直接取る。package.json で SDK と同じ
// バージョン範囲を直接依存にしてある
const { StoreType } = require('@matrix-org/matrix-sdk-crypto-nodejs');

// Resolve to backend root (modules/matrix → modules → backend)
const BACKEND_ROOT = path.join(__dirname, '..', '..');

// yoshiaki21: v2 で DB_FILE（SQLite）が無くなったため、暗号ストアの場所は
// MATRIX_STORE_DIR で指定する。Docker では /app/matrix-store（ボリューム）。
// ストアが消えるとデバイス鍵が失われ E2EE が壊れるので、必ず永続化すること
function getStoreBaseDir() {
    return process.env.MATRIX_STORE_DIR
        ? path.resolve(BACKEND_ROOT, process.env.MATRIX_STORE_DIR)
        : path.join(BACKEND_ROOT, 'db', 'matrix-store');
}

function getStorageDir(userId) {
    return path.join(getStoreBaseDir(), String(userId));
}

function createMatrixClient(homeserverUrl, accessToken, userId) {
    const storageDir = getStorageDir(userId);
    if (!fs.existsSync(storageDir)) {
        fs.mkdirSync(storageDir, { recursive: true });
    }

    const storage = new SimpleFsStorageProvider(
        path.join(storageDir, 'sync.json')
    );

    const cryptoDir = path.join(storageDir, 'crypto');
    if (!fs.existsSync(cryptoDir)) {
        fs.mkdirSync(cryptoDir, { recursive: true });
    }
    // Explicit StoreType.Sqlite avoids a Rust panic in the NAPI Tokio runtime
    // shutdown path that occurs when storeType is undefined.
    const cryptoStorage = new RustSdkCryptoStorageProvider(
        cryptoDir,
        StoreType.Sqlite
    );

    return new MatrixClient(homeserverUrl, accessToken, storage, cryptoStorage);
}

module.exports = { createMatrixClient };
