const readline = require('readline');
// Emit 'keypress' events on process.stdin
readline.emitKeypressEvents(process.stdin);
// Enable raw mode so keys are captured immediately without pressing Enter
if (process.stdin.isTTY) process.stdin.setRawMode(true);

export class Input {
    onKeyUp(input_key, callback) {
        process.stdin.on('keypress', (str, key) => {
            switch (input_key) {
                case 'ctrl':
                    if (key.ctrl) callback();
                    break;
                default:
                    if (input_key === key.name) callback();
                    break;
            }
        });
    }
}