const fs = require('fs');
const path = require('path');

describe('docker-entrypoint.sh privilege drop', () => {
    const script = fs.readFileSync(
        path.join(__dirname, '../../../../scripts/docker-entrypoint.sh'),
        'utf8'
    );

    // yoshiaki21: Debian 版のイメージは su-exec の代わりに gosu を使う
    it('passes the target group to gosu so PGID is applied, not the user primary group', () => {
        const gosuLine = script
            .split('\n')
            .find((line) => line.trim().startsWith('exec gosu'));

        expect(gosuLine).toBeDefined();
        expect(gosuLine).toContain('gosu "$TARGET_USER:$TARGET_GROUP"');
    });
});
